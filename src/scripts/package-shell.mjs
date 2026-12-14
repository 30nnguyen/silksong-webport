import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { lstat, mkdir, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_ZIP_BYTES = 100_000_000;
const MANIFEST_SCOPE = 'shell-and-engine-bootstrap';
const CONTENT_MANIFEST_SCOPE = 'engine-and-streaming-content';

const BOOTSTRAP_FILES = Object.freeze([
  'index.html',
  'favicon.ico',
  'TemplateData/favicon.ico',
  'TemplateData/style.css',
  'crashtrack.js',
  'anim-trace.js',
  'mod-api.js',
  'save-tools.js',
  'save-ui.js',
  'ss-save-autocopy.js',
  'offline-core.js',
  'offline.js',
  'pause-on-blur.js',
  'Build/w-pt.loader.js',
  'Build/w-pt.framework.js.unityweb',
]);

const ENGINE_CONTENT_FILES = Object.freeze([
  'Build/w-pt.data.unityweb',
  'Build/w-pt.wasm.unityweb',
]);

const REQUIRED_FILES = new Set([
  ...BOOTSTRAP_FILES,
  'sw.js',
  'offline-manifest.json',
  'offline-content-manifest.json',
  ...ENGINE_CONTENT_FILES,
  'mods/README.md',
  'mods/example-mod.js',
]);

const ALLOWED_FILES = new Set([
  ...REQUIRED_FILES,
  'gate_server.py',
  '404.html',
  'google23f0b005c6f469cd.html',
  'BingSiteAuth.xml',
  'mods/README.md',
  'mods/example-mod.js',
]);

const ALLOWED_DIRECTORIES = new Set(['Build', 'TemplateData', 'mods']);

function mimeFor(filePath) {
  switch (path.extname(filePath).toLowerCase()) {
    case '.html': return 'text/html';
    case '.css': return 'text/css';
    case '.ico': return 'image/x-icon';
    case '.js': return 'application/javascript';
    case '.json': return 'application/json';
    case '.webm': return 'video/webm';
    default: return 'application/octet-stream';
  }
}

async function optionalLstat(target) {
  try {
    return await lstat(target);
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function rejectSymlinkAncestors(target) {
  let current = path.resolve(target);
  for (;;) {
    const info = await optionalLstat(current);
    if (info?.isSymbolicLink()) {
      throw new Error(`Symbolic link rejected: ${current}`);
    }
    const parent = path.dirname(current);
    if (parent === current) return;
    current = parent;
  }
}

function within(parent, target) {
  const rel = path.relative(parent, target);
  return rel === '' ||
    (!path.isAbsolute(rel) && rel !== '..' && !rel.startsWith(`..${path.sep}`));
}

async function sha256File(full) {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(full)) hash.update(chunk);
  return hash.digest('hex');
}

async function collectFiles(directory, prefix = '') {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const full = path.join(directory, entry.name);
    const info = await lstat(full);

    if (info.isSymbolicLink()) {
      throw new Error(`Symbolic link rejected in shell: ${rel}`);
    }
    if (info.isDirectory()) {
      if (!ALLOWED_DIRECTORIES.has(rel)) {
        throw new Error(`Unexpected shell directory: ${rel}`);
      }
      files.push(...await collectFiles(full, rel));
    } else if (info.isFile()) {
      if (!ALLOWED_FILES.has(rel)) {
        throw new Error(`Unexpected shell file: ${rel}`);
      }
      if (!Number.isSafeInteger(info.size) || info.size < 0) {
        throw new Error(`Invalid file size: ${rel}`);
      }
      files.push({ rel, full, bytes: info.size });
    } else {
      throw new Error(`Unsupported shell filesystem entry: ${rel}`);
    }
  }
  return files;
}

async function verifyManifest(shellDir, files) {
  const fileMap = new Map(files.map(file => [file.rel, file]));
  const manifestFile = fileMap.get('offline-manifest.json');

  if (manifestFile.bytes > 1024 * 1024) {
    throw new Error('Bootstrap manifest exceeds the 1 MiB validation limit');
  }

  const manifest = JSON.parse(
    await readFile(path.join(shellDir, 'offline-manifest.json'), 'utf8')
  );

  if (manifest.schema !== 1 ||
      manifest.scope !== MANIFEST_SCOPE ||
      !Array.isArray(manifest.entries) ||
      manifest.entries.length !== BOOTSTRAP_FILES.length ||
      !/^[a-f0-9]{64}$/.test(manifest.version || '')) {
    throw new Error('Invalid bootstrap manifest schema, scope, count, or version');
  }

  const expected = new Set(BOOTSTRAP_FILES);
  let totalBytes = 0;

  for (const entry of manifest.entries) {
    if (!entry || !expected.delete(entry.path) ||
        entry.url !== entry.path ||
        entry.mime !== mimeFor(entry.path) ||
        !Number.isSafeInteger(entry.bytes) || entry.bytes < 0 ||
        !/^[a-f0-9]{64}$/.test(entry.sha256 || '')) {
      throw new Error('Invalid, duplicate, or unexpected bootstrap entry');
    }

    const file = fileMap.get(entry.path);
    if (!file || entry.bytes !== file.bytes || entry.sha256 !== file.sha256) {
      throw new Error(`Staged bytes do not match manifest: ${entry.path}`);
    }
    totalBytes += entry.bytes;
  }

  if (expected.size || !Number.isSafeInteger(totalBytes) ||
      totalBytes !== manifest.totalBytes) {
    throw new Error('Bootstrap manifest entries or totalBytes are inconsistent');
  }

  const version = createHash('sha256')
    .update(JSON.stringify({ scope: MANIFEST_SCOPE, entries: manifest.entries }))
    .digest('hex');

  if (version !== manifest.version) {
    throw new Error('Bootstrap manifest version does not match its entries');
  }

  return manifest;
}

async function verifyContentManifest(shellDir, files) {
  const fileMap = new Map(files.map(file => [file.rel, file]));
  const manifestFile = fileMap.get('offline-content-manifest.json');

  if (!manifestFile || manifestFile.bytes > 4 * 1024 * 1024) {
    throw new Error('Content manifest missing or exceeds the 4 MiB validation limit');
  }

  const contentManifest = JSON.parse(
    await readFile(path.join(shellDir, 'offline-content-manifest.json'), 'utf8')
  );

  if (contentManifest.schema !== 1 ||
      contentManifest.scope !== CONTENT_MANIFEST_SCOPE ||
      !Array.isArray(contentManifest.entries) ||
      contentManifest.entries.length < ENGINE_CONTENT_FILES.length + 1 ||
      !/^[a-f0-9]{64}$/.test(contentManifest.version || '')) {
    throw new Error('Invalid content manifest schema, scope, count, or version');
  }

  const seenPaths = new Set();
  const seenUrls = new Set();
  const engineExpected = new Set(ENGINE_CONTENT_FILES);
  let totalBytes = 0;

  for (const entry of contentManifest.entries) {
    if (!entry || typeof entry.path !== 'string' || typeof entry.url !== 'string' ||
        seenPaths.has(entry.path) || seenUrls.has(entry.url) ||
        entry.mime !== mimeFor(entry.path) ||
        !Number.isSafeInteger(entry.bytes) || entry.bytes < 0 ||
        !/^[a-f0-9]{64}$/.test(entry.sha256 || '')) {
      throw new Error('Invalid or duplicate content manifest entry');
    }
    seenPaths.add(entry.path);
    seenUrls.add(entry.url);

    if (engineExpected.delete(entry.path)) {
      if (entry.url !== entry.path) {
        throw new Error(`Engine content entry must use relative URL: ${entry.path}`);
      }
      const stagedFile = fileMap.get(entry.path);
      if (!stagedFile || entry.bytes !== stagedFile.bytes || entry.sha256 !== stagedFile.sha256) {
        throw new Error(`Staged engine bytes do not match content manifest: ${entry.path}`);
      }
    } else if (entry.path.startsWith('StreamingAssets/')) {
      const subPath = entry.path.slice('StreamingAssets/'.length);
      if (!subPath || subPath.includes('..') || /[?#\\\u0000-\u0020]/.test(subPath)) {
        throw new Error(`Unsafe StreamingAssets path in content manifest: ${entry.path}`);
      }
      if (entry.url !== entry.path) {
        const parsed = new URL(entry.url);
        const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname);
        if ((parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && loopback)) ||
            parsed.username || parsed.password || parsed.search || parsed.hash ||
            !entry.url.endsWith(`/StreamingAssets/${subPath}`)) {
          throw new Error(`Invalid split-origin URL in content manifest: ${entry.url}`);
        }
      }
    } else {
      throw new Error(`Unexpected content manifest path: ${entry.path}`);
    }

    totalBytes += entry.bytes;
    if (!Number.isSafeInteger(totalBytes)) {
      throw new Error('Content manifest totalBytes exceeds safe integer range');
    }
  }

  if (engineExpected.size || totalBytes !== contentManifest.totalBytes) {
    throw new Error('Content manifest entries or totalBytes are inconsistent');
  }

  const expectedVersion = createHash('sha256')
    .update(JSON.stringify({ scope: CONTENT_MANIFEST_SCOPE, entries: contentManifest.entries }))
    .digest('hex');

  if (expectedVersion !== contentManifest.version) {
    throw new Error('Content manifest version does not match its entries');
  }

  return contentManifest;
}

const PYTHON_PACKAGER = String.raw`
import hashlib
import json
import os
import stat
import sys
import tempfile
import time
import zipfile

spec = json.load(sys.stdin)
shell = spec["shellDir"]
output = spec["outZip"]
limit = spec["maxBytes"]
parent = os.path.dirname(output)
now_utc = time.gmtime()
zip_date_time = (max(1980, now_utc.tm_year), now_utc.tm_mon, now_utc.tm_mday, now_utc.tm_hour, now_utc.tm_min, min(59, now_utc.tm_sec))

fd, temporary = tempfile.mkstemp(
    prefix=".silksong-shell-", suffix=".zip", dir=parent
)
os.close(fd)

def reject_reparse(info):
    return stat.S_ISLNK(info.st_mode) or bool(
        getattr(info, "st_file_attributes", 0) & 0x400
    )

try:
    with zipfile.ZipFile(
        temporary, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6
    ) as archive:
        for item in spec["files"]:
            rel = item["rel"]
            parts = rel.split("/")
            if any(not part or part in (".", "..") for part in parts):
                raise RuntimeError("Unsafe archive path")

            current = shell
            for index, part in enumerate(parts):
                current = os.path.join(current, part)
                info = os.lstat(current)
                if reject_reparse(info):
                    raise RuntimeError("Reparse point encountered: " + rel)
                if index < len(parts) - 1 and not stat.S_ISDIR(info.st_mode):
                    raise RuntimeError("Non-directory parent: " + rel)

            flags = (
                os.O_RDONLY |
                getattr(os, "O_BINARY", 0) |
                getattr(os, "O_NOFOLLOW", 0)
            )
            descriptor = os.open(current, flags)
            with os.fdopen(descriptor, "rb") as source:
                info = os.fstat(source.fileno())
                if not stat.S_ISREG(info.st_mode) or reject_reparse(info):
                    raise RuntimeError("Non-regular input: " + rel)
                if info.st_size != item["bytes"]:
                    raise RuntimeError("Input size changed: " + rel)

                # Use current UTC build timestamp so Kudu/rsync never skips
                # updated files whose byte length happens to remain identical
                # across deployments (e.g. SHA-256 hex swaps in manifests).
                member = zipfile.ZipInfo(rel, zip_date_time)
                member.create_system = 3
                member.external_attr = 0o100644 << 16
                member.file_size = item["bytes"]
                member.compress_type = (
                    zipfile.ZIP_STORED if rel.endswith(".unityweb")
                    else zipfile.ZIP_DEFLATED
                )

                digest = hashlib.sha256()
                count = 0
                with archive.open(member, "w") as destination:
                    while True:
                        chunk = source.read(1024 * 1024)
                        if not chunk:
                            break
                        count += len(chunk)
                        digest.update(chunk)
                        destination.write(chunk)

                if count != item["bytes"] or digest.hexdigest() != item["sha256"]:
                    raise RuntimeError("Input changed while packaging: " + rel)

    size = os.path.getsize(temporary)
    if size > limit:
        raise RuntimeError(
            "ZIP exceeds limit: %d bytes > %d bytes" % (size, limit)
        )

    with zipfile.ZipFile(temporary, "r") as archive:
        broken = archive.testzip()
        if broken is not None:
            raise RuntimeError("ZIP CRC verification failed: " + broken)

    # Preserve any previous output unless the complete new ZIP passed.
    os.replace(temporary, output)
finally:
    if os.path.exists(temporary):
        os.unlink(temporary)
`;

export async function packageShell({ shellDir, outZip } = {}) {
  if (typeof shellDir !== 'string' || !shellDir ||
      typeof outZip !== 'string' || !outZip) {
    throw new Error('shellDir and outZip are required');
  }

  const resolvedShell = path.resolve(shellDir);
  const resolvedOutput = path.resolve(outZip);

  if (within(resolvedShell, resolvedOutput)) {
    throw new Error('Output ZIP must be outside shellDir');
  }
  if (path.extname(resolvedOutput).toLowerCase() !== '.zip') {
    throw new Error('Output must have a .zip extension');
  }

  await rejectSymlinkAncestors(resolvedShell);
  await rejectSymlinkAncestors(resolvedOutput);

  const shellInfo = await lstat(resolvedShell);
  if (!shellInfo.isDirectory()) throw new Error('shellDir is not a directory');

  const existingOutput = await optionalLstat(resolvedOutput);
  if (existingOutput && !existingOutput.isFile()) {
    throw new Error('Existing ZIP output is not a regular file');
  }

  const files = await collectFiles(resolvedShell);
  files.sort((a, b) => a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0);

  const present = new Set(files.map(file => file.rel));
  for (const required of REQUIRED_FILES) {
    if (!present.has(required)) throw new Error(`Missing shell file: ${required}`);
  }

  for (const file of files) file.sha256 = await sha256File(file.full);
  const manifest = await verifyManifest(resolvedShell, files);
  const contentManifest = await verifyContentManifest(resolvedShell, files);

  await mkdir(path.dirname(resolvedOutput), { recursive: true });
  await rejectSymlinkAncestors(path.dirname(resolvedOutput));

  const specification = {
    shellDir: resolvedShell,
    outZip: resolvedOutput,
    maxBytes: MAX_ZIP_BYTES,
    files: files.map(({ rel, bytes, sha256 }) => ({ rel, bytes, sha256 })),
  };

  await new Promise((resolve, reject) => {
    const child = spawn('python', ['-c', PYTHON_PACKAGER], {
      windowsHide: true,
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    let stderr = '';
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill();
    }, 180_000);

    child.stdout.resume();
    child.stderr.on('data', chunk => {
      stderr = (stderr + chunk.toString()).slice(-16_384);
    });
    child.stdin.on('error', () => {});
    child.once('error', error => {
      clearTimeout(timer);
      reject(error);
    });
    child.once('close', (code, signal) => {
      clearTimeout(timer);
      if (timedOut) {
        reject(new Error('ZIP packaging exceeded 180 seconds'));
      } else if (code !== 0) {
        reject(new Error(
          `ZIP packaging failed (${code ?? signal}): ${stderr.trim()}`
        ));
      } else {
        resolve();
      }
    });

    child.stdin.end(JSON.stringify(specification));
  });

  const zipInfo = await lstat(resolvedOutput);
  if (!zipInfo.isFile() || zipInfo.isSymbolicLink() ||
      zipInfo.size > MAX_ZIP_BYTES) {
    throw new Error('Final ZIP failed its type or size check');
  }

  return {
    zipPath: resolvedOutput,
    fileCount: files.length,
    bytes: zipInfo.size,
    decimalMB: zipInfo.size / 1_000_000,
    miB: zipInfo.size / 1_048_576,
    maxBytes: MAX_ZIP_BYTES,
    uncompressedBytes: files.reduce((sum, file) => sum + file.bytes, 0),
    bootstrapVersion: manifest.version,
    contentVersion: contentManifest.version,
    contentCount: contentManifest.entries.length,
    contentBytes: contentManifest.totalBytes,
    entries: files.map(file => file.rel),
  };
}

function parseArgs(args) {
  const options = {};
  const names = {
    '--shell-dir': 'shellDir',
    '--out-zip': 'outZip',
  };

  for (let i = 0; i < args.length; i++) {
    const key = names[args[i]];
    if (!key) throw new Error(`Unknown argument: ${args[i]}`);
    if (options[key] !== undefined) {
      throw new Error(`Duplicate argument: ${args[i]}`);
    }
    if (i + 1 >= args.length || args[i + 1].startsWith('--')) {
      throw new Error(`Missing value for ${args[i]}`);
    }
    options[key] = args[++i];
  }
  return options;
}

if (process.argv[1] &&
    path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const result = await packageShell(parseArgs(process.argv.slice(2)));
    process.stdout.write(`${JSON.stringify(result)}\n`);
  } catch (error) {
    process.stderr.write(`${error?.message || String(error)}\n`);
    process.exitCode = 1;
  }
}
