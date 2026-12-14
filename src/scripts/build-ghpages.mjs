#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';
import vm from 'node:vm';
import JavaScriptObfuscator from 'javascript-obfuscator';
import { minify as terserMinify } from 'terser';
import CleanCSS from 'clean-css';
import { minify as htmlMinify } from 'html-minifier-terser';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const DEFAULT_ASSET_BASE =
  'https://huggingface.co/datasets/namborghini/silksong-webport-assets/resolve/main/StreamingAssets/';
const DEFAULT_DOMAINS = ['30nnguyen.github.io'];

const MANIFEST_SCOPE = 'shell-and-engine-bootstrap';
const CONTENT_MANIFEST_SCOPE = 'engine-and-streaming-content';

const BOOTSTRAP_FILES = [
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
];

const ENGINE_CONTENT_FILES = [
  'Build/w-pt.data.unityweb',
  'Build/w-pt.wasm.unityweb',
];

function parseArgs(argv) {
  const opts = {
    out: path.join(ROOT, 'dist', 'ghpages'),
    assetBase: DEFAULT_ASSET_BASE,
    engineAssetBase: '',
    fallbackAssetBase: '',
    tertiaryAssetPath: '',
    aaMetaDir: '',
    domains: DEFAULT_DOMAINS,
    obfuscate: true,
    seed: 20261122,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out') opts.out = path.resolve(argv[++i]);
    else if (a === '--asset-base') opts.assetBase = argv[++i];
    else if (a === '--engine-asset-base') opts.engineAssetBase = argv[++i];
    else if (a === '--fallback-asset-base') opts.fallbackAssetBase = argv[++i];
    else if (a === '--tertiary-asset-path') opts.tertiaryAssetPath = argv[++i];
    else if (a === '--aa-meta-dir') opts.aaMetaDir = path.resolve(argv[++i]);
    else if (a === '--domains') {
      opts.domains = argv[++i]
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    } else if (a === '--no-obfuscate') opts.obfuscate = false;
    else if (a === '--seed') opts.seed = Number(argv[++i]) || 20261122;
    else throw new Error(`Unknown option: ${a}`);
  }
  if (!opts.assetBase.endsWith('/')) opts.assetBase += '/';
  if (!/^https:\/\/.+\/StreamingAssets\/$/i.test(opts.assetBase)) {
    throw new Error(`Invalid --asset-base (must be HTTPS ending with /StreamingAssets/): ${opts.assetBase}`);
  }
  if (opts.engineAssetBase) {
    if (!opts.engineAssetBase.endsWith('/')) opts.engineAssetBase += '/';
    if (!/^https:\/\/.+\/Build\/$/i.test(opts.engineAssetBase)) {
      throw new Error(`Invalid --engine-asset-base (must be HTTPS ending with /Build/): ${opts.engineAssetBase}`);
    }
  }
  if (opts.fallbackAssetBase) {
    if (!opts.fallbackAssetBase.endsWith('/')) opts.fallbackAssetBase += '/';
    if (!/^https:\/\/.+\/StreamingAssets\/$/i.test(opts.fallbackAssetBase)) {
      throw new Error(`Invalid --fallback-asset-base: ${opts.fallbackAssetBase}`);
    }
  }
  if (opts.tertiaryAssetPath) {
    opts.tertiaryAssetPath = /^https?:\/\//i.test(opts.tertiaryAssetPath)
      ? opts.tertiaryAssetPath.replace(/\/+$/, '')
      : opts.tertiaryAssetPath.replace(/^\/+|\/+$/g, '');
  }
  if (!opts.domains.length) throw new Error('--domains must contain at least one hostname');
  return opts;
}

function injectFallbackAssetBase(src, opts) {
  let out = src;
  if (opts.fallbackAssetBase) {
    const fbNoSlash = opts.fallbackAssetBase.replace(/\/+$/, '');
    out = out.replace(
      /\b(const|var)\s+STREAMING_ASSETS_FALLBACK_URL\s*=\s*(["'])\2\s*;/g,
      `$1 STREAMING_ASSETS_FALLBACK_URL = ${JSON.stringify(fbNoSlash)};`
    );
  }
  if (opts.tertiaryAssetPath) {
    out = out.replace(
      /\b(const|var)\s+STREAMING_ASSETS_TERTIARY_PATH\s*=\s*(["'])\2\s*;/g,
      `$1 STREAMING_ASSETS_TERTIARY_PATH = ${JSON.stringify(opts.tertiaryAssetPath)};`
    );
  }
  return out;
}

function mimeFor(rel) {
  switch (path.extname(rel).toLowerCase()) {
    case '.html': return 'text/html';
    case '.css': return 'text/css';
    case '.ico': return 'image/x-icon';
    case '.js': return 'application/javascript';
    case '.json': return 'application/json';
    case '.webm': return 'video/webm';
    default: return 'application/octet-stream';
  }
}

function domainGuardSnippet(domains) {
  const arr = JSON.stringify(domains);
  return (
    '(function(){' +
    'var h=(typeof self!=="undefined"&&self.location&&self.location.hostname?String(self.location.hostname):"").toLowerCase();' +
    'var ok=' + arr + ';' +
    'if(!h||ok.indexOf(h)===-1){' +
    'try{if(typeof document!=="undefined"&&document.documentElement)document.documentElement.innerHTML="";}catch(e){}' +
    'throw new Error("Blocked");' +
    '}' +
    '})();\n'
  );
}

function makeObfOpts(profile, seed) {
  const base = {
    compact: true,
    controlFlowFlattening: profile === 'strong',
    controlFlowFlatteningThreshold: profile === 'strong' ? 0.35 : 0,
    deadCodeInjection: false,
    debugProtection: false,
    disableConsoleOutput: false,
    identifierNamesGenerator: 'hexadecimal',
    numbersToExpressions: true,
    renameGlobals: false,
    renameProperties: false,
    seed,
    selfDefending: false,
    simplify: true,
    splitStrings: true,
    splitStringsChunkLength: 8,
    stringArray: true,
    stringArrayCallsTransform: true,
    stringArrayCallsTransformThreshold: 0.85,
    stringArrayEncoding: ['rc4'],
    stringArrayIndexShift: true,
    stringArrayRotate: true,
    stringArrayShuffle: true,
    stringArrayWrappersCount: 2,
    stringArrayWrappersChainedCalls: true,
    stringArrayWrappersParametersMaxCount: 4,
    stringArrayWrappersType: 'function',
    stringArrayThreshold: 0.9,
    target: 'browser',
    transformObjectKeys: false,
    unicodeEscapeSequence: false,
  };
  return base;
}

function obfuscateJs(code, profile, domains, seed, addGuard = true) {
  const src = addGuard ? domainGuardSnippet(domains) + code : code;
  const result = JavaScriptObfuscator.obfuscate(src, makeObfOpts(profile, seed));
  return result.getObfuscatedCode();
}

async function processLoader(rawLoader, opts) {
  const marker = '/* [L4_886_BUNDLE_851_START] */';
  const idx = rawLoader.indexOf(marker);
  if (idx < 1000) {
    throw new Error('Could not find loader split marker /* [L4_886_BUNDLE_851_START] */');
  }
  const part1Raw = rawLoader.slice(0, idx);
  const part2Raw = rawLoader.slice(idx);

  // Inject domain check right inside createUnityInstance in Part 1 (outside Blob Worker functions)
  const createAnchor = 'function createUnityInstance(t, n, l) {';
  const cIdx = part1Raw.indexOf(createAnchor);
  if (cIdx === -1) throw new Error('Could not find createUnityInstance in loader Part 1');
  const part1Guarded =
    part1Raw.slice(0, cIdx + createAnchor.length) +
    '\n' + domainGuardSnippet(opts.domains) +
    part1Raw.slice(cIdx + createAnchor.length);

  // Minify Part 1 with Terser only (keeps Unity's Blob Worker r.require.toString() / r.decompress.toString() self-contained)
  const p1Min = await terserMinify(part1Guarded, {
    compress: { dead_code: true, drop_debugger: true, passes: 1 },
    mangle: { reserved: ['createUnityInstance'] },
    format: { comments: false },
  });
  if (!p1Min || !p1Min.code) throw new Error('Terser failed on loader Part 1');

  // Obfuscate Part 2 (all 9,100+ lines of custom Silksong WASM hooks) using fast-strong profile
  let p2Out;
  if (opts.obfuscate) {
    p2Out = obfuscateJs(part2Raw, 'fast-strong', opts.domains, opts.seed + 101, true);
  } else {
    const p2Min = await terserMinify(domainGuardSnippet(opts.domains) + part2Raw, {
      compress: false,
      mangle: false,
      format: { comments: false },
    });
    p2Out = p2Min.code;
  }

  return p1Min.code + '\n' + p2Out;
}

async function processFrameworkUnityweb(rawGzBytes) {
  const plain = gunzipSync(rawGzBytes).toString('utf8');
  // Strip comments & unnecessary whitespace only — zero identifier mangling or AST rewrites on Emscripten runtime
  const min = await terserMinify(plain, {
    compress: false,
    mangle: false,
    format: { comments: false, beautify: false },
  });
  if (!min || !min.code) throw new Error('Terser comment-strip failed on framework.js.unityweb');
  return gzipSync(Buffer.from(min.code, 'utf8'), { level: 9 });
}

async function processIndexHtml(rawHtml, opts) {
  const assetUrlNoSlash = opts.assetBase.replace(/\/+$/, '');
  let replaced = rawHtml.replace(
    /\bconst\s+STREAMING_ASSETS_URL\s*=\s*(["'])StreamingAssets\1\s*;/,
    `const STREAMING_ASSETS_URL = ${JSON.stringify(assetUrlNoSlash)};`
  );
  if (replaced === rawHtml) {
    throw new Error('Failed to rewrite STREAMING_ASSETS_URL in index.html');
  }
  replaced = injectFallbackAssetBase(replaced, opts);
  if (opts.engineAssetBase) {
    const engNoSlash = opts.engineAssetBase.replace(/\/+$/, '');
    const withEng = replaced.replace(
      /\bconst\s+ENGINE_BUILD_URL\s*=\s*(["'])Build\1\s*;/,
      `const ENGINE_BUILD_URL = ${JSON.stringify(engNoSlash)};`
    );
    if (withEng === replaced) {
      throw new Error('Failed to rewrite ENGINE_BUILD_URL in index.html');
    }
    replaced = withEng;
  }

  // Terser-only minify for hot pixel-loop inline scripts marked data-ss-fast-minify="1"
  // (avoids control-flow flattening inside 200M-pixel texture downsampler inner loops)
  const fastMatches = [...replaced.matchAll(/<script\s+data-ss-fast-minify="1">([\s\S]*?)<\/script>/gi)];
  for (const fm of fastMatches) {
    const body = fm[1];
    if (!opts.obfuscate) {
      replaced = replaced.replace(fm[0], `<script>${body}</script>`);
    } else {
      const fastMin = await terserMinify(domainGuardSnippet(opts.domains) + body, {
        compress: { passes: 2 },
        mangle: true,
        format: { comments: false },
      });
      if (!fastMin || !fastMin.code) throw new Error('Terser failed on fast-minify inline script');
      replaced = replaced.replace(fm[0], `<script>${fastMin.code}</script>`);
    }
  }

  // Obfuscate remaining inline <script>...</script> blocks (skipping external <script src=...>)
  let blockIdx = 0;
  const withObfScripts = replaced.replace(
    /<script>([\s\S]*?)<\/script>/gi,
    (_m, body) => {
      blockIdx++;
      if (!opts.obfuscate) return `<script>${body}</script>`;
      if (body.includes('__ssNonS3tcDownsample')) return `<script>${body}</script>`;
      const obf = obfuscateJs(body, 'strong', opts.domains, opts.seed + 200 + blockIdx, true);
      return `<script>${obf}</script>`;
    }
  );
  if (blockIdx < 2) {
    throw new Error(`Expected >= 2 inline <script> blocks in index.html, found ${blockIdx}`);
  }

  return await htmlMinify(withObfScripts, {
    collapseWhitespace: true,
    conservativeCollapse: false,
    minifyCSS: true,
    minifyJS: false,
    removeComments: true,
    removeOptionalTags: false,
    removeRedundantAttributes: false,
  });
}

function validateManifestWithOfflineCore(offlineCoreRaw, manifest, scopeUrl) {
  const ctx = {
    self: {},
    URL,
    TextEncoder,
    Uint8Array,
    ArrayBuffer,
    DataView,
    Response,
    Headers,
    Request,
    crypto: globalThis.crypto,
    console,
  };
  ctx.self = ctx;
  vm.runInNewContext(offlineCoreRaw, ctx);
  ctx.SSOfflineCore.validateManifest(manifest, scopeUrl);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const t0 = Date.now();
  console.log(`[build-ghpages] out=${opts.out}`);
  console.log(`[build-ghpages] assetBase=${opts.assetBase}`);
  if (opts.engineAssetBase) console.log(`[build-ghpages] engineAssetBase=${opts.engineAssetBase}`);
  if (opts.fallbackAssetBase) console.log(`[build-ghpages] fallbackAssetBase=${opts.fallbackAssetBase}`);
  if (opts.tertiaryAssetPath) console.log(`[build-ghpages] tertiaryAssetPath=${opts.tertiaryAssetPath}`);
  console.log(`[build-ghpages] domains=${opts.domains.join(',')}`);
  console.log(`[build-ghpages] obfuscate=${opts.obfuscate}`);

  await rm(opts.out, { recursive: true, force: true });
  await mkdir(path.join(opts.out, 'Build'), { recursive: true });
  await mkdir(path.join(opts.out, 'TemplateData'), { recursive: true });

  // 1. Copy binary assets unchanged
  await copyFile(path.join(ROOT, 'favicon.ico'), path.join(opts.out, 'favicon.ico'));
  await copyFile(path.join(ROOT, 'TemplateData', 'favicon.ico'), path.join(opts.out, 'TemplateData', 'favicon.ico'));
  await copyFile(path.join(ROOT, 'Build', 'w-pt.data.unityweb'), path.join(opts.out, 'Build', 'w-pt.data.unityweb'));
  await copyFile(path.join(ROOT, 'Build', 'w-pt.wasm.unityweb'), path.join(opts.out, 'Build', 'w-pt.wasm.unityweb'));

  // 1b. Copy tiny Addressables metadata (~4.8 MB) to aa-meta/ as same-origin tertiary emergency fallback (Option B)
  const aaMetaFiles = ['settings.json', 'catalog.bin', 'catalog.hash'];
  const aaMetaCandidates = [
    opts.aaMetaDir,
    path.join(ROOT, 'StreamingAssets', 'aa'),
    path.resolve(ROOT, '..', '..', 'silksong-candidate', 'StreamingAssets', 'aa'),
  ].filter(Boolean);
  let resolvedMetaDir = null;
  for (const dir of aaMetaCandidates) {
    try {
      await readFile(path.join(dir, 'settings.json'));
      resolvedMetaDir = dir;
      break;
    } catch {}
  }
  if (resolvedMetaDir) {
    await mkdir(path.join(opts.out, 'aa-meta'), { recursive: true });
    const saHashesMeta = JSON.parse(await readFile(path.join(ROOT, 'streaming-assets-hashes.json'), 'utf8'));
    const hashByPath = new Map(saHashesMeta.entries.map((e) => [e.path, e.sha256]));
    for (const mf of aaMetaFiles) {
      const srcPath = path.join(resolvedMetaDir, mf);
      const data = await readFile(srcPath);
      const sha = createHash('sha256').update(data).digest('hex');
      const expectedSha = hashByPath.get('StreamingAssets/aa/' + mf);
      if (expectedSha && sha !== expectedSha) {
        throw new Error(`aa-meta/${mf} SHA-256 mismatch (${sha} != ${expectedSha})`);
      }
      await writeFile(path.join(opts.out, 'aa-meta', mf), data);
    }
    console.log(`[build-ghpages] aa-meta/: copied ${aaMetaFiles.join(', ')} from ${resolvedMetaDir} (SHA-256 verified)`);
  } else {
    console.warn('[build-ghpages] WARNING: aa-meta source dir not found; skipping tertiary aa-meta/ copy');
  }

  // 2. Minify CSS
  const rawCss = await readFile(path.join(ROOT, 'TemplateData', 'style.css'), 'utf8');
  const cssOut = new CleanCSS({ level: 2 }).minify(rawCss);
  if (cssOut.errors && cssOut.errors.length) {
    throw new Error(`CleanCSS errors: ${cssOut.errors.join('; ')}`);
  }
  await writeFile(path.join(opts.out, 'TemplateData', 'style.css'), cssOut.styles, 'utf8');

  // 3. Process JS files
  const jsSpecs = [
    { rel: 'crashtrack.js', profile: 'strong', seedOff: 1 },
    { rel: 'anim-trace.js', profile: 'strong', seedOff: 2 },
    { rel: 'mod-api.js', profile: 'fast-strong', seedOff: 8 },
    { rel: 'save-tools.js', profile: 'fast-strong', seedOff: 3 },
    { rel: 'save-ui.js', profile: 'strong', seedOff: 4 },
    { rel: 'ss-save-autocopy.js', profile: 'fast-strong', seedOff: 5 },
    { rel: 'offline-core.js', profile: 'fast-strong', seedOff: 6 },
    { rel: 'offline.js', profile: 'strong', seedOff: 7 },
    { rel: 'pause-on-blur.js', profile: 'strong', seedOff: 8 },
    { rel: 'sw.js', profile: 'strong', seedOff: 9 },
  ];

  const offlineCoreRaw = await readFile(path.join(ROOT, 'offline-core.js'), 'utf8');

  for (const spec of jsSpecs) {
    const raw = injectFallbackAssetBase(await readFile(path.join(ROOT, spec.rel), 'utf8'), opts);
    let outJs;
    if (opts.obfuscate) {
      outJs = obfuscateJs(raw, spec.profile, opts.domains, opts.seed + spec.seedOff, true);
    } else {
      const m = await terserMinify(domainGuardSnippet(opts.domains) + raw, { format: { comments: false } });
      outJs = m.code;
    }
    await writeFile(path.join(opts.out, spec.rel), outJs, 'utf8');
    console.log(`[build-ghpages] ${spec.rel}: ${raw.length} -> ${outJs.length} B (${spec.profile})`);
  }

  // 4. Process Build/w-pt.loader.js
  const rawLoader = injectFallbackAssetBase(await readFile(path.join(ROOT, 'Build', 'w-pt.loader.js'), 'utf8'), opts);
  const outLoader = await processLoader(rawLoader, opts);
  await writeFile(path.join(opts.out, 'Build', 'w-pt.loader.js'), outLoader, 'utf8');
  console.log(`[build-ghpages] Build/w-pt.loader.js: ${rawLoader.length} -> ${outLoader.length} B`);

  // 5. Process Build/w-pt.framework.js.unityweb
  const rawFw = await readFile(path.join(ROOT, 'Build', 'w-pt.framework.js.unityweb'));
  const outFw = await processFrameworkUnityweb(rawFw);
  await writeFile(path.join(opts.out, 'Build', 'w-pt.framework.js.unityweb'), outFw);
  console.log(`[build-ghpages] Build/w-pt.framework.js.unityweb: ${rawFw.length} -> ${outFw.length} B`);

  // 6. Process index.html & 404.html & .nojekyll
  const rawIndex = await readFile(path.join(ROOT, 'index.html'), 'utf8');
  const outIndex = await processIndexHtml(rawIndex, opts);
  await writeFile(path.join(opts.out, 'index.html'), outIndex, 'utf8');
  console.log(`[build-ghpages] index.html: ${rawIndex.length} -> ${outIndex.length} B`);

  const raw404 = await readFile(path.join(ROOT, '404.html'), 'utf8');
  const out404 = await htmlMinify(raw404, { collapseWhitespace: true, removeComments: true, minifyCSS: true });
  await writeFile(path.join(opts.out, '404.html'), out404, 'utf8');
  await writeFile(path.join(opts.out, '.nojekyll'), '', 'utf8');

  // 7. Recompute offline-manifest.json over FINAL built bootstrap files
  const bootstrapEntries = [];
  for (const rel of BOOTSTRAP_FILES) {
    const bytes = await readFile(path.join(opts.out, rel));
    bootstrapEntries.push({
      path: rel,
      url: rel,
      bytes: bytes.length,
      sha256: createHash('sha256').update(bytes).digest('hex'),
      mime: mimeFor(rel),
    });
  }
  const bootstrapTotalBytes = bootstrapEntries.reduce((s, e) => s + e.bytes, 0);
  const bootstrapVersion = createHash('sha256')
    .update(JSON.stringify({ scope: MANIFEST_SCOPE, entries: bootstrapEntries }))
    .digest('hex');
  const bootstrapManifest = {
    schema: 1,
    scope: MANIFEST_SCOPE,
    version: bootstrapVersion,
    totalBytes: bootstrapTotalBytes,
    entries: bootstrapEntries,
  };
  await writeFile(
    path.join(opts.out, 'offline-manifest.json'),
    `${JSON.stringify(bootstrapManifest, null, 2)}\n`,
    'utf8'
  );

  // 8. Recompute offline-content-manifest.json (Build engine files + 194 StreamingAssets from streaming-assets-hashes.json)
  const saHashes = JSON.parse(await readFile(path.join(ROOT, 'streaming-assets-hashes.json'), 'utf8'));
  const contentEntries = [];
  for (const rel of ENGINE_CONTENT_FILES) {
    const bytes = await readFile(path.join(opts.out, rel));
    const engSuffix = rel.slice('Build/'.length);
    contentEntries.push({
      path: rel,
      url: opts.engineAssetBase ? (opts.engineAssetBase + engSuffix) : rel,
      bytes: bytes.length,
      sha256: createHash('sha256').update(bytes).digest('hex'),
      mime: mimeFor(rel),
    });
  }
  for (const entry of saHashes.entries) {
    const relSuffix = entry.path.slice('StreamingAssets/'.length);
    contentEntries.push({
      path: entry.path,
      url: opts.assetBase + relSuffix,
      bytes: entry.bytes,
      sha256: entry.sha256,
      mime: entry.mime,
    });
  }
  const contentTotalBytes = contentEntries.reduce((s, e) => s + e.bytes, 0);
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
    path.join(opts.out, 'offline-content-manifest.json'),
    `${JSON.stringify(contentManifest, null, 2)}\n`,
    'utf8'
  );

  // 9. Validate both manifests using SSOfflineCore.validateManifest()
  const testScope = 'https://30nnguyen.github.io/silksong-webport/';
  validateManifestWithOfflineCore(offlineCoreRaw, bootstrapManifest, testScope);
  validateManifestWithOfflineCore(offlineCoreRaw, contentManifest, testScope);

  // 10. Static leakage check on built JS/HTML/CSS
  const forbidden = ['azurewebsites', 'silksongassets42', 'gn-math', 'truffled.lol', 'edurocks.org', 'Stage 1004', 'L4_886_BUNDLE_851'];
  for (const rel of ['index.html', 'TemplateData/style.css', 'sw.js', 'save-ui.js', 'save-tools.js', 'crashtrack.js', 'Build/w-pt.loader.js']) {
    const txt = await readFile(path.join(opts.out, rel), 'utf8');
    for (const tok of forbidden) {
      if (txt.toLowerCase().includes(tok.toLowerCase())) {
        throw new Error(`Forbidden plaintext token "${tok}" leaked in ${rel}`);
      }
    }
  }

  console.log(`[build-ghpages] DONE in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  console.log(`[build-ghpages] bootstrapVersion=${bootstrapVersion} (${bootstrapEntries.length} files, ${bootstrapTotalBytes} B)`);
  console.log(`[build-ghpages] contentVersion=${contentVersion} (${contentEntries.length} files, ${(contentTotalBytes / 1048576).toFixed(2)} MiB)`);
}

main().catch((err) => {
  console.error('[build-ghpages] FAILED:', err);
  process.exit(1);
});
