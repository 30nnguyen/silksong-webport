import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { lstat, mkdir, open, readFile, readdir, copyFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MANIFEST_SCOPE = 'shell-and-engine-bootstrap';
const CONTENT_MANIFEST_SCOPE = 'engine-and-streaming-content';

// Tier 1 bootstrap shell precached before launch (~690 KB).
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

// These additional files ship in the ZIP alongside Tier 1 bootstrap files.
const REQUIRED_STAGED_FILES = Object.freeze([
  ...BOOTSTRAP_FILES,
  'sw.js',
  ...ENGINE_CONTENT_FILES,
  'mods/README.md',
  'mods/example-mod.js',
]);

const OPTIONAL_SERVER_FILES = [
  'gate_server.py',
  '404.html',
  'google23f0b005c6f469cd.html',
  'BingSiteAuth.xml',
];
const RUNTIME_EXTENSIONS = new Set(['.bin', '.hash', '.json', '.bundle', '.webm']);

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

async function checkRegularFile(sourceDir, relativePath) {
  let current = sourceDir;
  const components = relativePath.split('/');

  for (let i = 0; i < components.length; i++) {
    current = path.join(current, components[i]);
    const info = await lstat(current);
    if (info.isSymbolicLink()) {
      throw new Error(`Symbolic link rejected: ${relativePath}`);
    }
    if (i < components.length - 1 && !info.isDirectory()) {
      throw new Error(`Required parent is not a directory: ${relativePath}`);
    }
    if (i === components.length - 1 && !info.isFile()) {
      throw new Error(`Required path is not a regular file: ${relativePath}`);
    }
  }

  // Read only the prefix, including for the large engine files.
  const handle = await open(current, 'r');
  try {
    const prefix = Buffer.alloc(200);
    const { bytesRead } = await handle.read(prefix, 0, prefix.length, 0);
    const text = prefix.subarray(0, bytesRead).toString('utf8');
    if (/^version https:\/\/git-lfs\.github\.com\/spec\/v1\r?\n/.test(text)) {
      throw new Error(`Git LFS pointer detected: ${relativePath}`);
    }
  } finally {
    await handle.close();
  }

  return lstat(current);
}

function normalizedAssetBase(value) {
  if (typeof value !== 'string' || !value ||
      /[\s\\?#%]/.test(value)) {
    throw new Error('assetBase must be a clean HTTPS URL without query, hash, or escapes');
  }

  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('Invalid assetBase URL');
  }

  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if ((url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) || !url.hostname ||
      url.username || url.password || url.search || url.hash ||
      url.href !== value || url.pathname.includes('//')) {
    throw new Error('assetBase must be a normalized HTTPS URL without credentials');
  }

  if (!url.pathname.endsWith('/StreamingAssets') &&
      !url.pathname.endsWith('/StreamingAssets/')) {
    throw new Error('assetBase must end with /StreamingAssets or /StreamingAssets/');
  }

  return value.endsWith('/') ? value : `${value}/`;
}

function transformStyleCss(css) {
  return css
    .replace(
      /background:\s*url\(['"]?unity-logo-dark\.png['"]?\)[^;}]*/g,
      'background: none'
    )
    .replace(
      /background:\s*url\(['"]?progress-bar-empty-dark\.png['"]?\)[^;}]*/g,
      'background: #333'
    )
    .replace(
      /background:\s*url\(['"]?progress-bar-full-dark\.png['"]?\)[^;}]*/g,
      'background: #8fe3dc'
    )
    .replace(/url\([^)]*\.png[^)]*\)/gi, 'none');
}

function transformSaveUI(js) {
  return js.replace(
    /@import\s+url\(['"][^'"]*fonts\.googleapis\.com[^'"]*['"]\);?\r?\n?/g,
    ''
  );
}

function replaceOnce(text, expression, replacement, label) {
  const matches = [...text.matchAll(expression)];
  if (matches.length !== 1) {
    throw new Error(`Expected exactly one ${label}; found ${matches.length}`);
  }
  return text.replace(expression, () => replacement);
}

function backupName(name) {
  const low = name.toLowerCase();
  return low.includes('.orig') || low.includes('.pre_extrasafe');
}

function checkRuntimeName(name) {
  if (name.startsWith('.') || name.includes('..') ||
      /[#?%\\:<>"|*\s\u0000-\u001f\u007f-\u009f]/u.test(name)) {
    throw new Error(`Unsafe StreamingAssets path component: ${name}`);
  }
}

export async function prepareOffline({
  source,
  out,
  assetBase,
  renderScale,
  skipStreamingAssetsCopy = false,
} = {}) {
  const sourceDir = path.resolve(
    source || path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
  );

  if (typeof out !== 'string' || !out) {
    throw new Error('Missing required output directory');
  }
  if (typeof skipStreamingAssetsCopy !== 'boolean') {
    throw new Error('skipStreamingAssetsCopy must be boolean');
  }

  const outDir = path.resolve(out);
  const base = assetBase === undefined ? undefined : normalizedAssetBase(assetBase);

  if (skipStreamingAssetsCopy && !base) {
    throw new Error('--skip-streaming-assets-copy requires --asset-base');
  }
  if (within(outDir, sourceDir)) {
    throw new Error('Output cannot be the source directory or an ancestor of it');
  }
  for (const tree of ['Build', 'TemplateData', 'StreamingAssets']) {
    if (within(path.join(sourceDir, tree), outDir)) {
      throw new Error(`Output cannot be inside source ${tree}`);
    }
  }

  await rejectSymlinkAncestors(sourceDir);
  await rejectSymlinkAncestors(outDir);

  if (!(await lstat(sourceDir)).isDirectory()) {
    throw new Error('Source is not a directory');
  }

  const priorOutput = await optionalLstat(outDir);
  if (priorOutput &&
      (!priorOutput.isDirectory() || (await readdir(outDir)).length !== 0)) {
    throw new Error('Output must be absent or an empty directory');
  }

  for (const rel of REQUIRED_STAGED_FILES) {
    await checkRegularFile(sourceDir, rel);
  }

  const optionalFiles = [];
  for (const rel of OPTIONAL_SERVER_FILES) {
    if (await optionalLstat(path.join(sourceDir, rel))) {
      await checkRegularFile(sourceDir, rel);
      optionalFiles.push(rel);
    }
  }

  const streamingDir = path.join(sourceDir, 'StreamingAssets');
  const streamingInfo = await lstat(streamingDir);
  if (streamingInfo.isSymbolicLink() || !streamingInfo.isDirectory()) {
    throw new Error('StreamingAssets must be a real directory');
  }

  const runtimeFiles = [];
  let runtimeBytes = 0;

  async function scanDirectory(directory, prefix = '') {
    const items = await readdir(directory, { withFileTypes: true });
    items.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);

    for (const item of items) {
      const full = path.join(directory, item.name);
      const info = await lstat(full);
      if (info.isSymbolicLink()) {
        throw new Error(`Symbolic link rejected in StreamingAssets: ${full}`);
      }
      if (backupName(item.name)) continue;
      checkRuntimeName(item.name);

      const relative = prefix ? `${prefix}/${item.name}` : item.name;
      if (info.isDirectory()) {
        await scanDirectory(full, relative);
      } else if (info.isFile()) {
        if (!RUNTIME_EXTENSIONS.has(path.extname(item.name).toLowerCase())) continue;
        const rel = `StreamingAssets/${relative}`;
        await checkRegularFile(sourceDir, rel);
        runtimeFiles.push(rel);
        runtimeBytes += info.size;
        if (!Number.isSafeInteger(runtimeBytes)) {
          throw new Error('Runtime byte total exceeds the safe integer range');
        }
      } else {
        throw new Error(`Unsupported filesystem entry: ${full}`);
      }
    }
  }

  await scanDirectory(streamingDir);
  runtimeFiles.sort();

  let stagedIndex = await readFile(path.join(sourceDir, 'index.html'), 'utf8');
  if (base) {
    const literal = JSON.stringify(base.slice(0, -1)).replace(/</g, '\\u003c');
    stagedIndex = replaceOnce(
      stagedIndex,
      /\bconst\s+STREAMING_ASSETS_URL\s*=\s*(["'])StreamingAssets\1\s*;/g,
      `const STREAMING_ASSETS_URL = ${literal};`,
      'relative STREAMING_ASSETS_URL declaration'
    );
  }

  if (renderScale !== undefined) {
    if (!['number', 'string'].includes(typeof renderScale)) {
      throw new Error('renderScale must be numeric');
    }
    const scale = Number(renderScale);
    if (!Number.isFinite(scale) || scale <= 0 || scale > 4) {
      throw new Error('renderScale must be greater than 0 and at most 4');
    }
    stagedIndex = replaceOnce(
      stagedIndex,
      /\bconst\s+RENDER_SCALE\s*=\s*(?:\d+(?:\.\d+)?|\.\d+)\s*;/g,
      `const RENDER_SCALE = ${scale};`,
      'RENDER_SCALE declaration'
    );
  }

  const shellDir = base ? path.join(outDir, 'shell') : outDir;
  const assetsDir = skipStreamingAssetsCopy
    ? null
    : base ? path.join(outDir, 'assets') : outDir;

  await mkdir(shellDir, { recursive: true });

  for (const rel of [...REQUIRED_STAGED_FILES, ...optionalFiles]) {
    const sourcePath = path.join(sourceDir, rel);
    const target = path.join(shellDir, rel);
    await mkdir(path.dirname(target), { recursive: true });

    if (rel === 'index.html') {
      await writeFile(target, stagedIndex, 'utf8');
    } else if (rel === 'TemplateData/style.css') {
      await writeFile(
        target,
        transformStyleCss(await readFile(sourcePath, 'utf8')),
        'utf8'
      );
    } else if (rel === 'save-ui.js') {
      await writeFile(
        target,
        transformSaveUI(await readFile(sourcePath, 'utf8')),
        'utf8'
      );
    } else {
      await copyFile(sourcePath, target);
    }
  }

  if (assetsDir !== null) {
    await mkdir(assetsDir, { recursive: true });
    for (const rel of runtimeFiles) {
      const target = path.join(assetsDir, rel);
      await mkdir(path.dirname(target), { recursive: true });
      await copyFile(path.join(sourceDir, rel), target);
    }
  }

  // Hash only the completed staged representations, after every transform.
  const entries = [];
  for (const rel of BOOTSTRAP_FILES) {
    const bytes = await readFile(path.join(shellDir, rel));
    entries.push({
      path: rel,
      url: rel,
      bytes: bytes.length,
      sha256: createHash('sha256').update(bytes).digest('hex'),
      mime: mimeFor(rel),
    });
  }

  const totalBytes = entries.reduce((sum, entry) => sum + entry.bytes, 0);
  const version = createHash('sha256')
    .update(JSON.stringify({ scope: MANIFEST_SCOPE, entries }))
    .digest('hex');

  const manifest = {
    schema: 1,
    scope: MANIFEST_SCOPE,
    version,
    totalBytes,
    entries,
  };

  await writeFile(
    path.join(shellDir, 'offline-manifest.json'),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8'
  );

  async function streamHashEntry(fullPath, rel, resolvedUrl) {
    const info = await lstat(fullPath);
    const hash = createHash('sha256');
    for await (const chunk of createReadStream(fullPath, { highWaterMark: 1024 * 1024 })) {
      hash.update(chunk);
    }
    return {
      path: rel,
      url: resolvedUrl,
      bytes: info.size,
      sha256: hash.digest('hex'),
      mime: mimeFor(rel),
    };
  }

  const contentSpecs = [
    ...ENGINE_CONTENT_FILES.map(rel => ({
      fullPath: path.join(shellDir, rel),
      rel,
      resolvedUrl: rel,
    })),
    ...runtimeFiles.map(rel => ({
      fullPath: path.join(assetsDir ?? sourceDir, rel),
      rel,
      resolvedUrl: base ? `${base}${rel.slice('StreamingAssets/'.length)}` : rel,
    })),
  ];

  const contentEntries = new Array(contentSpecs.length);
  let nextSpecIndex = 0;
  const hashWorkerCount = Math.min(8, contentSpecs.length);
  await Promise.all(Array.from({ length: hashWorkerCount }, async () => {
    for (;;) {
      const idx = nextSpecIndex++;
      if (idx >= contentSpecs.length) return;
      const spec = contentSpecs[idx];
      contentEntries[idx] = await streamHashEntry(spec.fullPath, spec.rel, spec.resolvedUrl);
    }
  }));

  const contentTotalBytes = contentEntries.reduce((sum, entry) => sum + entry.bytes, 0);
  if (!Number.isSafeInteger(contentTotalBytes)) {
    throw new Error('Content manifest byte total exceeds the safe integer range');
  }
  const contentVersion = createHash('sha256')
    .update(JSON.stringify({ scope: CONTENT_MANIFEST_SCOPE, entries: contentEntries }))
    .digest('hex');

  const contentManifest = {
    schema: 1,
    scope: CONTENT_MANIFEST_SCOPE,
    version: contentVersion,
    totalBytes: contentTotalBytes,
    entries: contentEntries,
  };

  await writeFile(
    path.join(shellDir, 'offline-content-manifest.json'),
    `${JSON.stringify(contentManifest, null, 2)}\n`,
    'utf8'
  );

  let shellBytes = 0;
  for (const rel of [
    ...REQUIRED_STAGED_FILES,
    ...optionalFiles,
    'offline-manifest.json',
    'offline-content-manifest.json',
  ]) {
    shellBytes += (await lstat(path.join(shellDir, rel))).size;
  }

  return {
    manifest,
    contentManifest,
    count: entries.length,
    bytes: totalBytes,
    version,
    contentCount: contentEntries.length,
    contentBytes: contentTotalBytes,
    contentVersion,
    sourceDir,
    shellDir,
    assetsDir,
    shellBytes,
    runtimeCount: runtimeFiles.length,
    runtimeBytes,
    streamingAssetsSource: streamingDir,
    streamingAssetsCopied: !skipStreamingAssetsCopy,
  };
}

function parseArgs(args) {
  const options = {};
  const seen = new Set();
  const values = {
    '--source': 'source',
    '--out': 'out',
    '--asset-base': 'assetBase',
    '--render-scale': 'renderScale',
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (seen.has(arg)) throw new Error(`Duplicate argument: ${arg}`);
    seen.add(arg);

    if (arg === '--skip-streaming-assets-copy') {
      options.skipStreamingAssetsCopy = true;
    } else if (Object.hasOwn(values, arg)) {
      if (i + 1 >= args.length || args[i + 1].startsWith('--')) {
        throw new Error(`Missing value for ${arg}`);
      }
      options[values[arg]] = args[++i];
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  if (!options.out) throw new Error('Missing required argument: --out');
  return options;
}

if (process.argv[1] &&
    path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const result = await prepareOffline(parseArgs(process.argv.slice(2)));
    const { manifest, contentManifest, ...summary } = result;
    process.stdout.write(`${JSON.stringify(summary)}\n`);
  } catch (error) {
    process.stderr.write(`${error?.message || String(error)}\n`);
    process.exitCode = 1;
  }
}
