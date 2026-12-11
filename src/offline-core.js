(function () {
  'use strict';

  const BYTE_HEADER = 'X-SS-Offline-Bytes';
  const DIGEST_HEADER = 'X-SS-Offline-Manifest-SHA256';
  const VERIFIED_HEADER = 'X-SS-Offline-Verified';
  const VERIFIED_VALUE = 'sha256-v1';
  const STREAMING_ASSETS_FALLBACK_URL = "";
  const STREAMING_ASSETS_TERTIARY_PATH = "";
  const SHELL_EPOCH = 4;
  const AA_META_RE = /^aa\/(settings\.json|catalog\.bin|catalog\.hash)$/i;
  const ENGINE_BUILD_RE = /(?:^|\/)(Build\/w-pt\.(?:data|wasm)\.unityweb)$/i;
  const MIME = /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/i;
  const LARGE_SINGLE_LANE_BYTES = 36 * 1024 * 1024;
  const RETRYABLE_HTTP_STATUS = new Set([403, 407, 408, 425, 429, 451, 500, 502, 503, 504]);
  const BLOCKED_HTTP_STATUS = new Set([403, 407, 451]);
  const NON_HTML_ASSET_RE = /\.(?:json|bin|hash|bundle|webm|unityweb|wasm|data|mp4|ogg|wav)$/i;

  function decodeEscapes(value) {
    let decoded = value;
    for (let depth = 0; decoded.includes('%'); depth++) {
      if (depth === 8 || /%(?:2f|5c)/i.test(decoded)) {
        throw new TypeError('Unsafe encoded path');
      }
      decoded = decodeURIComponent(decoded);
    }
    return decoded;
  }

  function cleanReference(value) {
    if (typeof value !== 'string' || !value || value.trim() !== value) {
      throw new TypeError('Expected a nonempty clean URL or path');
    }
    const decoded = decodeEscapes(value);
    if (/[?#\\\u0000-\u0020\u007f-\u009f]/.test(decoded) ||
        decoded.split('/').includes('..')) {
      throw new TypeError('Queries, fragments, traversal, and unsafe characters are forbidden');
    }
    return decoded;
  }

  function checkOrigin(url) {
    const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    if (url.username || url.password ||
        (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback))) {
      throw new TypeError('Only HTTPS or localhost HTTP URLs without credentials are allowed');
    }
  }

  function checkPagePath(value) {
    const decoded = decodeEscapes(value);
    if (/[\\\u0000-\u001f\u007f-\u009f]/.test(decoded) ||
        decoded.split('/').includes('..')) {
      throw new TypeError('Unsafe page pathname');
    }
  }

  function pageDirectoryURL(baseURL) {
    const url = new URL(baseURL);
    checkOrigin(url);
    url.search = '';
    url.hash = '';
    checkPagePath(url.pathname);
    checkPagePath(String(baseURL).split(/[?#]/, 1)[0]);
    return new URL('.', url);
  }

  function resolveAsset(reference, base, relativeOnly = false) {
    const decoded = cleanReference(reference);
    const absolute = /^https?:\/\//i.test(decoded);
    if (decoded.startsWith('/') || (relativeOnly && absolute) ||
        (!absolute && decoded.includes(':'))) {
      throw new TypeError('Expected a relative runtime path or explicit approved URL');
    }
    const url = new URL(decoded, base);
    checkOrigin(url);
    if (!absolute && (url.origin !== base.origin || !url.pathname.startsWith(base.pathname))) {
      throw new TypeError('Relative asset escapes the base directory');
    }
    return url.href;
  }

  function prepareEntries(entries, baseURL) {
    const base = pageDirectoryURL(baseURL);
    if (!Array.isArray(entries)) throw new TypeError('Manifest entries must be an array');
    const paths = new Set();
    const urls = new Set();
    let totalBytes = 0;
    const prepared = entries.map(entry => {
      if (!entry || !Number.isSafeInteger(entry.bytes) || entry.bytes < 0 ||
          typeof entry.sha256 !== 'string' || !/^[a-f0-9]{64}$/i.test(entry.sha256) ||
          typeof entry.mime !== 'string' || !MIME.test(entry.mime)) {
        throw new TypeError('Invalid asset size, SHA-256 field, or MIME type');
      }
      const path = resolveAsset(entry.path, base, true);
      const url = resolveAsset(entry.url, base);
      if (paths.has(path) || urls.has(url)) throw new TypeError('Duplicate asset path or URL');
      paths.add(path);
      urls.add(url);
      totalBytes += entry.bytes;
      if (!Number.isSafeInteger(totalBytes)) {
        throw new TypeError('Asset total exceeds safe integer range');
      }
      const crossOrigin = new URL(url).origin !== base.origin;
      return { entry, url, crossOrigin };
    });
    return { prepared, totalBytes, base };
  }

  function validateManifest(manifest, baseURL) {
    if (!manifest || manifest.schema !== 1 || typeof manifest.version !== 'string' ||
        !/^[a-f0-9]+$/i.test(manifest.version) ||
        !Number.isSafeInteger(manifest.totalBytes) || manifest.totalBytes < 0) {
      throw new TypeError('Invalid manifest schema, version, or totalBytes');
    }
    if (manifest.scope !== undefined &&
        (typeof manifest.scope !== 'string' || !manifest.scope ||
         manifest.scope.trim() !== manifest.scope)) {
      throw new TypeError('Invalid optional manifest scope');
    }
    const { totalBytes } = prepareEntries(manifest.entries, baseURL);
    if (totalBytes !== manifest.totalBytes) {
      throw new TypeError('Manifest totalBytes is inconsistent');
    }
    return manifest;
  }

  // Incremental SHA-256: fixed-size state, schedule and partial block only.
  const SHA_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const rotate = (x, n) => (x >>> n) | (x << (32 - n));
  class SHA256 {
    constructor() {
      this.h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
        0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
      this.buffer = new Uint8Array(64);
      this.w = new Uint32Array(64);
      this.length = 0;
      this.used = 0;
    }
    compress(data, offset = 0) {
      const w = this.w;
      for (let i = 0; i < 16; i++) {
        const p = offset + i * 4;
        w[i] = (data[p] << 24) | (data[p + 1] << 16) | (data[p + 2] << 8) | data[p + 3];
      }
      for (let i = 16; i < 64; i++) {
        const x = w[i - 15], y = w[i - 2];
        w[i] = (w[i - 16] + (rotate(x, 7) ^ rotate(x, 18) ^ (x >>> 3)) +
          w[i - 7] + (rotate(y, 17) ^ rotate(y, 19) ^ (y >>> 10))) >>> 0;
      }
      const state = this.h;
      let a = state[0], b = state[1], c = state[2], d = state[3];
      let e = state[4], f = state[5], g = state[6], h = state[7];
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25)) +
          ((e & f) ^ (~e & g)) + SHA_K[i] + w[i]) >>> 0;
        const t2 = ((rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22)) +
          ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      this.h[0] = (this.h[0] + a) >>> 0; this.h[1] = (this.h[1] + b) >>> 0;
      this.h[2] = (this.h[2] + c) >>> 0; this.h[3] = (this.h[3] + d) >>> 0;
      this.h[4] = (this.h[4] + e) >>> 0; this.h[5] = (this.h[5] + f) >>> 0;
      this.h[6] = (this.h[6] + g) >>> 0; this.h[7] = (this.h[7] + h) >>> 0;
    }
    update(data) {
      this.length += data.byteLength;
      for (let offset = 0; offset < data.byteLength;) {
        if (this.used === 0 && offset + 64 <= data.byteLength) {
          this.compress(data, offset); offset += 64;
        } else {
          const count = Math.min(64 - this.used, data.byteLength - offset);
          this.buffer.set(data.subarray(offset, offset + count), this.used);
          this.used += count; offset += count;
          if (this.used === 64) { this.compress(this.buffer); this.used = 0; }
        }
      }
    }
    digestHex() {
      let used = this.used;
      this.buffer[used++] = 0x80;
      if (used > 56) { this.buffer.fill(0, used); this.compress(this.buffer); used = 0; }
      this.buffer.fill(0, used, 56);
      const view = new DataView(this.buffer.buffer);
      view.setUint32(56, Math.floor(this.length / 0x20000000), false);
      view.setUint32(60, (this.length * 8) >>> 0, false);
      this.compress(this.buffer);
      return Array.from(this.h, value => value.toString(16).padStart(8, '0')).join('');
    }
  }

  function readable(response, allowRedirect = false) {
    return response && response.status === 200 && (allowRedirect || !response.redirected) &&
      !['opaque', 'opaqueredirect', 'error'].includes(response.type) &&
      response.body && !response.bodyUsed && !response.body.locked;
  }

  function normalizeMIME(mime) {
    const m = String(mime || '').split(';')[0].trim().toLowerCase();
    if (m === 'image/vnd.microsoft.icon') return 'image/x-icon';
    if (m === 'text/javascript') return 'application/javascript';
    if (m === 'application/vnd.unity') return 'application/octet-stream';
    return m;
  }

  function matchesMIME(response, entry, crossOrigin = false) {
    const actual = normalizeMIME(response.headers.get('Content-Type'));
    const expected = normalizeMIME(entry.mime);
    if (actual === expected) return true;
    const isStreamingEntry = Boolean(entry && typeof entry.path === 'string' && entry.path.startsWith('StreamingAssets/'));
    if ((crossOrigin || isStreamingEntry) && expected !== 'text/html' && expected !== 'application/xhtml+xml' &&
        (actual === 'application/octet-stream' || actual === 'text/plain' || actual === '')) {
      return true;
    }
    return false;
  }

  async function discardBody(response) {
    if (response && response.body && !response.body.locked) {
      try { await response.body.cancel(); } catch { /* Preserve the original failure. */ }
    }
  }

  function verifiedEntry(response, entry) {
    return Boolean(readable(response) && matchesMIME(response, entry) &&
      response.headers.get(BYTE_HEADER) === String(entry.bytes) &&
      response.headers.get(DIGEST_HEADER) === entry.sha256.toLowerCase() &&
      response.headers.get(VERIFIED_HEADER) === VERIFIED_VALUE &&
      response.headers.get('Content-Length') === String(entry.bytes));
  }

  async function savedEntryComplete(response, entry) {
    const complete = verifiedEntry(response, entry);
    await discardBody(response);
    return complete;
  }

  function contentKey(url, entry) {
    const key = new URL(url);
    key.searchParams.set('__ss_cache_sha256', entry.sha256.toLowerCase());
    return key.href;
  }

  function extractStreamingSuffix(url, entry) {
    try {
      if (entry && typeof entry.path === 'string' && entry.path.startsWith('StreamingAssets/')) {
        return entry.path.slice('StreamingAssets/'.length);
      }
      if (!url) return null;
      const baseHref = (typeof self !== 'undefined' && self.location && self.location.href) || 'https://localhost/';
      const parsed = new URL(url, baseHref);
      const idx = parsed.pathname.indexOf('/StreamingAssets/');
      if (idx >= 0) return parsed.pathname.slice(idx + '/StreamingAssets/'.length);
      return null;
    } catch {
      return null;
    }
  }

  function isAaMetaSuffix(suffix) {
    return Boolean(suffix && AA_META_RE.test(suffix));
  }

  function extractEngineBuildSuffix(url, entry) {
    try {
      if (entry && typeof entry.path === 'string') {
        const m = entry.path.match(ENGINE_BUILD_RE);
        if (m) return m[1];
      }
      if (!url) return null;
      const baseHref = (typeof self !== 'undefined' && self.location && self.location.href) || 'https://localhost/';
      const parsed = new URL(url, baseHref);
      const m = parsed.pathname.match(ENGINE_BUILD_RE);
      return m ? m[1] : null;
    } catch {
      return null;
    }
  }

  function engineRootFromStreamingBase(base) {
    if (typeof base !== 'string' || !base) return '';
    return base.replace(/\/+$/, '').replace(/\/StreamingAssets$/i, '');
  }

  function fallbackEngineUrl(url, entry) {
    const engRel = extractEngineBuildSuffix(url, entry);
    const fbRoot = engineRootFromStreamingBase(STREAMING_ASSETS_FALLBACK_URL);
    if (!engRel || !fbRoot) return null;
    const alt = fbRoot + '/' + engRel;
    return alt !== url ? alt : null;
  }

  function fallbackAssetUrl(url, entry) {
    if (!STREAMING_ASSETS_FALLBACK_URL) return null;
    try {
      const suffix = extractStreamingSuffix(url, entry);
      if (!suffix) return null;
      const alt = STREAMING_ASSETS_FALLBACK_URL.replace(/\/+$/, '') + '/' + suffix;
      return alt !== url ? alt : null;
    } catch {
      return null;
    }
  }

  function cfMetaAssetUrl(url, entry, baseURL) {
    try {
      const suffix = extractStreamingSuffix(url, entry);
      if (!isAaMetaSuffix(suffix)) return null;
      const originBase = baseURL || (typeof self !== 'undefined' && self.location && self.location.href) || '';
      if (!originBase || !/^https?:\/\//i.test(originBase)) return null;
      const dir = pageDirectoryURL(originBase);
      const metaFile = suffix.slice(3); // strip 'aa/'
      const alt = new URL('aa-meta/' + metaFile, dir).href;
      return alt !== url ? alt : null;
    } catch {
      return null;
    }
  }

  function cfFallbackAssetUrl(url, entry, baseURL) {
    if (!STREAMING_ASSETS_TERTIARY_PATH) return null;
    try {
      const suffix = extractStreamingSuffix(url, entry);
      if (!suffix) return null;
      if (/^https?:\/\//i.test(STREAMING_ASSETS_TERTIARY_PATH)) {
        const alt = STREAMING_ASSETS_TERTIARY_PATH.replace(/\/+$/, '') + '/' + suffix;
        return alt !== url ? alt : null;
      }
      const originBase = baseURL || (typeof self !== 'undefined' && self.location && self.location.href) || '';
      if (!originBase || !/^https?:\/\//i.test(originBase)) return null;
      const dir = pageDirectoryURL(originBase);
      const tPath = STREAMING_ASSETS_TERTIARY_PATH.replace(/^\/+|\/+$/g, '');
      if (!tPath) return null;
      const alt = new URL(tPath + '/' + suffix, dir).href;
      return alt !== url ? alt : null;
    } catch {
      return null;
    }
  }

  function hostTagFromUrl(rawUrl) {
    try {
      const parsed = new URL(rawUrl, (typeof self !== 'undefined' && self.location && self.location.href) || 'https://localhost/');
      const h = parsed.hostname.toLowerCase();
      const p = parsed.pathname || '';
      if (p.includes('/sa-fb/')) return 'cf-fb';
      if (p.includes('/aa-meta/')) return 'cf-meta';
      if (h.includes('workers.dev')) return 'r2';
      if (h.includes('oraclecloud.com')) return 'oci';
      if (h.includes('huggingface.co') || h.endsWith('.hf.co')) return 'cf-fb';
      if (h.includes('cloudfront.net')) return 'cf';
      return h || 'origin';
    } catch {
      return 'unknown';
    }
  }

  function isHtmlBytes(u8) {
    if (!u8 || !u8.byteLength) return false;
    const len = Math.min(256, u8.byteLength);
    let prefix = '';
    for (let i = 0; i < len; i++) prefix += String.fromCharCode(u8[i]);
    return /^\s*(?:<!doctype\s+html\b|<html\b|<head\b|<title\b|<script\b)/i.test(prefix);
  }

  function isBlockedOrInvalidResponse(response, pathOrUrl) {
    if (!response) return 'no_response';
    if (['opaque', 'opaqueredirect', 'error'].includes(response.type)) {
      return 'opaque_' + response.type;
    }
    const st = Number(response.status || 0);
    if (BLOCKED_HTTP_STATUS.has(st)) return 'http_' + st;
    if (st >= 500 || st === 408 || st === 425 || st === 429) return 'http_' + st;
    if (st < 200 || st >= 400) return 'http_' + st;
    const ct = normalizeMIME(response.headers && response.headers.get ? response.headers.get('Content-Type') : '');
    const expectNonHtml = NON_HTML_ASSET_RE.test(String(pathOrUrl || ''));
    if (expectNonHtml && (ct === 'text/html' || ct === 'application/xhtml+xml')) {
      return 'html_block_page';
    }
    return null;
  }

  // Unified Asset Host & Failover Controller shared across page, loader, framework, offline sync, and SW.
  const assetHost = (function createAssetHostController() {
    let primaryBase = '';
    const failedTiers = { primary: false, oci: false };
    let preferFallback = false;
    let primaryFailedAt = 0;
    let failoverCount = 0;
    let lastFailReason = null;
    let activeTier = 'primary';
    let lastWorkingUrl = '';
    const STICKY_MS = 10 * 60 * 1000;

    function fallbackBase() {
      return STREAMING_ASSETS_FALLBACK_URL ? STREAMING_ASSETS_FALLBACK_URL.replace(/\/+$/, '') : '';
    }

    function tertiaryBase(baseURL) {
      if (!STREAMING_ASSETS_TERTIARY_PATH) return '';
      if (/^https?:\/\//i.test(STREAMING_ASSETS_TERTIARY_PATH)) {
        return STREAMING_ASSETS_TERTIARY_PATH.replace(/\/+$/, '');
      }
      try {
        const originBase = baseURL || (typeof self !== 'undefined' && self.location && self.location.href) || '';
        if (!originBase || !/^https?:\/\//i.test(originBase)) return '';
        const dir = pageDirectoryURL(originBase);
        const tPath = STREAMING_ASSETS_TERTIARY_PATH.replace(/^\/+|\/+$/g, '');
        if (!tPath) return '';
        return new URL(tPath, dir).href.replace(/\/+$/, '');
      } catch {
        return '';
      }
    }

    function applySessionTier(tier) {
      if (tier === 'cf-fb' && tertiaryBase()) {
        failedTiers.primary = true;
        failedTiers.oci = true;
        preferFallback = true;
        activeTier = 'cf-fb';
        return true;
      }
      if (tier === 'oci' && fallbackBase()) {
        failedTiers.primary = true;
        preferFallback = true;
        if (activeTier !== 'cf-fb') activeTier = 'oci';
        return true;
      }
      return false;
    }

    try {
      if (typeof sessionStorage !== 'undefined') {
        const savedTier = sessionStorage.getItem('ss_asset_host_tier');
        if (!applySessionTier(savedTier) && sessionStorage.getItem('ss_asset_host_fb') === '1') {
          applySessionTier('oci');
        }
        if (activeTier !== 'primary') {
          primaryFailedAt = Date.now();
          const b = activeTier === 'cf-fb' ? tertiaryBase() : fallbackBase();
          if (b && typeof globalThis !== 'undefined') globalThis.__ssActiveAssetBase = b;
        }
      }
    } catch {}

    function setPrimaryBase(base) {
      if (typeof base === 'string' && /^https?:\/\//i.test(base)) {
        primaryBase = base.replace(/\/+$/, '');
        if (activeTier === 'primary' && typeof globalThis !== 'undefined' && !globalThis.__ssActiveAssetBase) {
          globalThis.__ssActiveAssetBase = primaryBase;
        }
      }
    }

    function syncActiveGlobals(nextBase) {
      try {
        if (typeof globalThis !== 'undefined' && nextBase) {
          globalThis.__ssActiveAssetBase = nextBase;
          const mod = (globalThis.unityInstance && globalThis.unityInstance.Module) || globalThis.Module;
          if (mod) {
            if (typeof mod.streamingAssetsUrl === 'string' && mod.streamingAssetsUrl !== nextBase) {
              mod.streamingAssetsUrl = nextBase;
            }
            if (typeof mod.sceneArchiveUrl === 'string') {
              const sfx = extractStreamingSuffix(mod.sceneArchiveUrl);
              if (sfx) mod.sceneArchiveUrl = nextBase + '/' + sfx;
            }
          }
        }
      } catch {}
    }

    function isPreferringFallback() {
      return activeTier !== 'primary';
    }

    function markTierFailed(tier, reason) {
      const fb = fallbackBase();
      const tb = tertiaryBase();
      if (tier === 'oci') {
        failedTiers.primary = true;
        failedTiers.oci = true;
        preferFallback = true;
        primaryFailedAt = Date.now();
        failoverCount++;
        lastFailReason = String(reason || 'oci_failed').slice(0, 120);
        if (tb) activeTier = 'cf-fb';
        else if (fb) activeTier = 'oci';
        const nextBase = activeTier === 'cf-fb' ? tb : fb;
        syncActiveGlobals(nextBase);
        try {
          if (typeof sessionStorage !== 'undefined') {
            sessionStorage.setItem('ss_asset_host_tier', activeTier);
            sessionStorage.setItem('ss_asset_host_fb', '1');
          }
        } catch {}
        try {
          if (typeof navigator !== 'undefined' && navigator.serviceWorker && navigator.serviceWorker.controller && typeof window !== 'undefined') {
            navigator.serviceWorker.controller.postMessage({
              type: 'ASSET_HOST_FAILOVER',
              tier: activeTier,
              failedTier: 'oci',
              reason: lastFailReason,
            });
          }
        } catch {}
        return Boolean(tb);
      }
      if (!fb && !tb) return false;
      failedTiers.primary = true;
      preferFallback = true;
      primaryFailedAt = Date.now();
      failoverCount++;
      lastFailReason = String(reason || 'primary_failed').slice(0, 120);
      if (activeTier === 'primary') {
        activeTier = fb ? 'oci' : 'cf-fb';
      }
      const nextBase = activeTier === 'cf-fb' ? tb : (fb || tb);
      syncActiveGlobals(nextBase);
      try {
        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.setItem('ss_asset_host_tier', activeTier);
          sessionStorage.setItem('ss_asset_host_fb', '1');
        }
      } catch {}
      try {
        if (typeof navigator !== 'undefined' && navigator.serviceWorker && navigator.serviceWorker.controller && typeof window !== 'undefined') {
          navigator.serviceWorker.controller.postMessage({
            type: 'ASSET_HOST_FAILOVER',
            tier: activeTier,
            failedTier: 'primary',
            reason: lastFailReason,
          });
        }
      } catch {}
      return true;
    }

    function markPrimaryFailed(reason) {
      return markTierFailed('primary', reason);
    }

    function markPrimaryHealthy(base) {
      if (base) setPrimaryBase(base);
      failedTiers.primary = false;
      failedTiers.oci = false;
      preferFallback = false;
      activeTier = 'primary';
      try {
        if (typeof globalThis !== 'undefined' && primaryBase) {
          globalThis.__ssActiveAssetBase = primaryBase;
        }
      } catch {}
    }

    function markTierSuccess(tier, url) {
      if (!tier || tier === 'direct') return;
      if (url) lastWorkingUrl = url;
      if (tier === 'cf-fb') {
        if (activeTier !== 'cf-fb') markTierFailed('oci', 'fallback_cf_fb_succeeded');
        else { failedTiers.primary = true; failedTiers.oci = true; preferFallback = true; }
      } else if (tier === 'oci') {
        if (activeTier === 'primary') markTierFailed('primary', 'fallback_oci_succeeded');
        else if (activeTier !== 'cf-fb') activeTier = 'oci';
      } else if (tier === 'primary' && activeTier === 'primary') {
        activeTier = 'primary';
      }
    }

    function resolveUrl(rawUrl, entry, baseURL) {
      if (!rawUrl) return rawUrl;
      const suffix = extractStreamingSuffix(rawUrl, entry);
      if (!suffix) {
        const engRel = extractEngineBuildSuffix(rawUrl, entry);
        if (!engRel) return rawUrl;
        const originBase = baseURL || (typeof self !== 'undefined' && self.location && self.location.href) || '';
        const sameOriginRoot = (/^https?:\/\//i.test(originBase))
          ? pageDirectoryURL(originBase).href.replace(/\/+$/, '') : '';
        if ((activeTier === 'cf-fb' || failedTiers.oci) && sameOriginRoot) {
          return sameOriginRoot + '/' + engRel;
        }
        const fbRoot = engineRootFromStreamingBase(fallbackBase());
        if ((activeTier === 'oci' || preferFallback) && fbRoot && !failedTiers.oci) {
          return fbRoot + '/' + engRel;
        }
        const priRoot = engineRootFromStreamingBase(primaryBase);
        if (priRoot && !failedTiers.primary) {
          return priRoot + '/' + engRel;
        }
        return rawUrl;
      }
      if (activeTier === 'cf-fb') {
        const tb = tertiaryBase(baseURL);
        if (tb) return tb + '/' + suffix;
      }
      const fb = fallbackBase();
      if ((activeTier === 'oci' || preferFallback) && fb && !failedTiers.oci) {
        return fb + '/' + suffix;
      }
      try {
        if (primaryBase && typeof self !== 'undefined' && self.location) {
          const parsed = new URL(rawUrl, self.location.href);
          if (parsed.origin === self.location.origin && !failedTiers.primary) {
            return primaryBase + '/' + suffix;
          }
        }
      } catch {}
      return rawUrl;
    }

    function candidateUrls(rawUrl, entry, baseURL) {
      const out = [];
      const seen = new Set();
      const baseHref = baseURL || (typeof self !== 'undefined' && self.location && self.location.href) || 'https://localhost/';
      let origin = '';
      try { origin = new URL(baseHref).origin; } catch {}

      function push(u, tier) {
        if (!u || seen.has(u)) return;
        seen.add(u);
        let crossOrigin = false;
        try { crossOrigin = origin ? (new URL(u, baseHref).origin !== origin) : /^https?:\/\//i.test(u); } catch {}
        out.push({ url: u, tier, crossOrigin });
      }

      const suffix = extractStreamingSuffix(rawUrl, entry);
      if (!suffix) {
        const engRel = extractEngineBuildSuffix(rawUrl, entry);
        if (engRel) {
          const priRoot = engineRootFromStreamingBase(primaryBase);
          const priEngUrl = priRoot ? (priRoot + '/' + engRel) : null;
          const fbRoot = engineRootFromStreamingBase(fallbackBase());
          const ociEngUrl = fbRoot ? (fbRoot + '/' + engRel) : null;
          const sameRoot = (origin && /^https?:\/\//i.test(baseHref))
            ? pageDirectoryURL(baseHref).href.replace(/\/+$/, '') : '';
          const cfEngUrl = sameRoot ? (sameRoot + '/' + engRel) : null;
          const rawIsR2 = hostTagFromUrl(rawUrl) === 'r2';
          const r2EngUrl = priEngUrl || (rawIsR2 ? rawUrl : null);
          if (r2EngUrl || ociEngUrl) {
            if (activeTier === 'cf-fb' || failedTiers.oci) {
              if (cfEngUrl) push(cfEngUrl, 'cf-fb');
              if (ociEngUrl) push(ociEngUrl, 'oci');
              if (r2EngUrl) push(r2EngUrl, 'primary');
            } else if (activeTier === 'oci' || failedTiers.primary) {
              if (ociEngUrl) push(ociEngUrl, 'oci');
              if (cfEngUrl) push(cfEngUrl, 'cf-fb');
              if (r2EngUrl) push(r2EngUrl, 'primary');
            } else {
              if (r2EngUrl) push(r2EngUrl, 'primary');
              if (ociEngUrl) push(ociEngUrl, 'oci');
              if (cfEngUrl) push(cfEngUrl, 'cf-fb');
            }
            push(rawUrl, 'direct');
            return out;
          }
        }
        push(rawUrl, 'direct');
        return out;
      }
      const fb = fallbackBase();
      const fbUrl = fb ? (fb + '/' + suffix) : null;
      const primaryUrl = primaryBase ? (primaryBase + '/' + suffix) : null;
      const tb = tertiaryBase(baseHref);
      const cfFbUrl = tb ? (tb + '/' + suffix) : null;
      const metaUrl = cfMetaAssetUrl(rawUrl, entry, baseHref);

      const rawTag = hostTagFromUrl(rawUrl);
      const rawIsSameOrigin = Boolean(origin && (() => { try { return new URL(rawUrl, baseHref).origin === origin; } catch { return false; } })());
      const rawPrimaryUrl = (rawTag === 'r2' || (!rawIsSameOrigin && rawTag !== 'oci' && rawTag !== 'cf-fb' && rawTag !== 'cf-meta')) ? rawUrl : null;

      if (activeTier === 'cf-fb' || failedTiers.oci || rawTag === 'cf-fb') {
        if (cfFbUrl) push(cfFbUrl, 'cf-fb');
        if (metaUrl) push(metaUrl, 'cf-meta');
        if (fbUrl) push(fbUrl, 'oci');
        if (primaryUrl) push(primaryUrl, 'primary');
        if (rawPrimaryUrl) push(rawPrimaryUrl, 'primary');
      } else if (activeTier === 'oci' || failedTiers.primary) {
        if (fbUrl) push(fbUrl, 'oci');
        if (cfFbUrl) push(cfFbUrl, 'cf-fb');
        if (metaUrl) push(metaUrl, 'cf-meta');
        if (primaryUrl) push(primaryUrl, 'primary');
        if (rawPrimaryUrl) push(rawPrimaryUrl, 'primary');
      } else {
        if (rawPrimaryUrl) push(rawPrimaryUrl, 'primary');
        if (primaryUrl) push(primaryUrl, 'primary');
        if (fbUrl) push(fbUrl, 'oci');
        if (cfFbUrl) push(cfFbUrl, 'cf-fb');
        if (metaUrl) push(metaUrl, 'cf-meta');
        if (rawIsSameOrigin && rawTag === 'cf-fb') push(rawUrl, 'cf-fb');
        else if (rawIsSameOrigin) push(rawUrl, 'same-origin');
      }
      return out;
    }

    function getState() {
      const tb = tertiaryBase();
      const fb = fallbackBase();
      const actBase = activeTier === 'cf-fb' ? (tb || fb || primaryBase) : (activeTier === 'oci' ? (fb || primaryBase) : (primaryBase || ''));
      return {
        primaryBase,
        fallbackBase: fb,
        tertiaryBase: tb,
        activeBase: actBase,
        activeTier,
        failedTiers: { primary: failedTiers.primary, oci: failedTiers.oci },
        preferFallback: isPreferringFallback(),
        failoverCount,
        lastFailReason,
        lastWorkingUrl,
      };
    }

    try {
      if (typeof window !== 'undefined' && typeof navigator !== 'undefined' && navigator.serviceWorker &&
          typeof navigator.serviceWorker.addEventListener === 'function') {
        navigator.serviceWorker.addEventListener('controllerchange', function () {
          try {
            if (activeTier !== 'primary' && navigator.serviceWorker.controller) {
              navigator.serviceWorker.controller.postMessage({
                type: 'ASSET_HOST_FAILOVER',
                tier: activeTier,
                failedTier: activeTier === 'cf-fb' ? 'oci' : 'primary',
                reason: 'controllerchange_sync',
              });
            }
          } catch {}
        });
      }
    } catch {}

    return {
      setPrimaryBase,
      fallbackBase,
      tertiaryBase,
      isPreferringFallback,
      markTierFailed,
      markPrimaryFailed,
      markPrimaryHealthy,
      markTierSuccess,
      resolveUrl,
      candidateUrls,
      extractStreamingSuffix,
      extractEngineBuildSuffix,
      isAaMetaSuffix,
      cfFallbackAssetUrl,
      cfMetaAssetUrl,
      isBlockedOrInvalidResponse,
      isHtmlBytes,
      hostTagFromUrl,
      getState,
    };
  })();

  try {
    if (typeof globalThis !== 'undefined') globalThis.__ssAssetHost = assetHost;
  } catch {}

  function contentCandidateUrls(url, entry, baseURL) {
    const out = [url];
    try {
      const originBase = baseURL || (typeof self !== 'undefined' && self.location ? self.location.href : '');
      if (originBase) {
        const parsed = new URL(url, originBase);
        const relPath = entry && entry.path ? entry.path : parsed.pathname.replace(/^\/+/, '');
        const sameOriginUrl = new URL(relPath, originBase).href;
        if (sameOriginUrl !== url) out.push(sameOriginUrl);
      }
      const fb = fallbackAssetUrl(url, entry);
      if (fb && !out.includes(fb)) out.push(fb);
      const fbEng = fallbackEngineUrl(url, entry);
      if (fbEng && !out.includes(fbEng)) out.push(fbEng);
      const cfb = cfFallbackAssetUrl(url, entry, originBase);
      if (cfb && !out.includes(cfb)) out.push(cfb);
      const meta = cfMetaAssetUrl(url, entry, originBase);
      if (meta && !out.includes(meta)) out.push(meta);
    } catch {}
    return out;
  }

  async function matchContentEntry(cache, url, entry, baseURL) {
    const candidates = contentCandidateUrls(url, entry, baseURL);
    for (const cand of candidates) {
      for (const key of [contentKey(cand, entry), cand]) {
        const response = await cache.match(key, { ignoreVary: true });
        if (verifiedEntry(response, entry)) return response;
        await discardBody(response);
      }
    }
    return null;
  }

  async function inspectCache(cache, prepared, contentAddressed, baseURL) {
    const missing = [];
    let completedBytes = 0;
    let completedCount = 0;
    const checkConcurrency = Math.min(16, Math.max(1, prepared.length));
    const results = new Array(prepared.length);
    let nextIdx = 0;
    await Promise.all(Array.from({ length: checkConcurrency }, async () => {
      for (;;) {
        const idx = nextIdx++;
        if (idx >= prepared.length) return;
        const item = prepared[idx];
        const matched = contentAddressed
          ? await matchContentEntry(cache, item.url, item.entry, baseURL)
          : await cache.match(new Request(item.url), { ignoreVary: true });
        results[idx] = await savedEntryComplete(matched, item.entry);
      }
    }));
    for (let i = 0; i < prepared.length; i++) {
      if (results[i]) {
        completedBytes += prepared[i].entry.bytes;
        completedCount++;
      } else {
        missing.push(prepared[i].entry);
      }
    }
    return { missing, completedBytes, completedCount, totalCount: prepared.length };
  }

  async function verifyCache({ cache, entries, baseURL, contentAddressed = false }) {
    const { prepared, totalBytes } = prepareEntries(entries, baseURL);
    const inspected = await inspectCache(cache, prepared, contentAddressed, baseURL);
    return { ...inspected, totalBytes };
  }

  function representationHeaders(response, { crossOrigin = false } = {}) {
    const headers = new Headers();
    for (const name of [
      'Content-Type', 'Content-Language', 'ETag', 'Last-Modified', 'Cache-Control', 'Expires',
      'Accept-Ranges', 'Access-Control-Allow-Origin', 'Access-Control-Expose-Headers',
      'Timing-Allow-Origin', 'Content-Security-Policy', 'Cross-Origin-Opener-Policy',
      'Cross-Origin-Embedder-Policy', 'Cross-Origin-Resource-Policy', 'Referrer-Policy',
      'X-Content-Type-Options',
    ]) {
      if (response.headers.has(name)) headers.set(name, response.headers.get(name));
    }
    if (crossOrigin) {
      if (!headers.has('Access-Control-Allow-Origin')) {
        headers.set('Access-Control-Allow-Origin', '*');
      }
      const requiredExpose = ['Content-Range', 'Content-Length', 'Accept-Ranges', 'ETag', 'Last-Modified'];
      const existingExpose = (headers.get('Access-Control-Expose-Headers') || '')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
      if (!existingExpose.includes('*')) {
        const merged = Array.from(new Set([...existingExpose, ...requiredExpose]));
        headers.set('Access-Control-Expose-Headers', merged.join(', '));
      }
    }
    headers.set('Accept-Ranges', 'bytes');
    // Fetch exposes decoded bytes and normalized URL keys; omit wire encoding and Vary.
    return headers;
  }

  async function putVerifiedResponse({
    cache,
    entry,
    url,
    response,
    crossOrigin = false,
    contentAddressed = false,
    signal,
    onChunkBytes,
  }) {
    if (!readable(response, crossOrigin) || !matchesMIME(response, entry, crossOrigin)) {
      await discardBody(response);
      throw new Error(`Invalid asset response: ${entry.path}`);
    }

    let bytes = 0;
    let prefix = '';
    const hash = new SHA256();
    let mainThreadHashMs = 0;
    const isHTML = ['text/html', 'application/xhtml+xml'].includes(entry.mime.toLowerCase());
    const counter = new TransformStream({
      async transform(chunk, controller) {
        if (signal && signal.aborted) {
          throw signal.reason || new DOMException('Aborted', 'AbortError');
        }
        bytes += chunk.byteLength;
        if (bytes > entry.bytes) throw new Error(`Asset exceeds expected size: ${entry.path}`);
        if (!isHTML && prefix.length < 256) {
          prefix += String.fromCharCode(...chunk.subarray(0, 256 - prefix.length));
          if (/^\s*(?:<!doctype\s+html\b|<html\b)/i.test(prefix)) {
            throw new Error(`HTML received for a non-HTML asset: ${entry.path}`);
          }
        }
        if (typeof window === 'undefined') {
          hash.update(chunk);
        } else {
          // Large stream chunks must not monopolize the game/UI thread.
          // Service Workers keep the uninterrupted streaming fast path above.
          for (let offset = 0; offset < chunk.byteLength; offset += 65536) {
            if (signal && signal.aborted) {
              throw signal.reason || new DOMException('Aborted', 'AbortError');
            }
            const sliceStarted = performance.now();
            hash.update(chunk.subarray(offset, offset + 65536));
            mainThreadHashMs += performance.now() - sliceStarted;
            if (mainThreadHashMs >= 4) {
              await new Promise(resolve => setTimeout(resolve, 0));
              mainThreadHashMs = 0;
            }
          }
        }
        if (onChunkBytes) onChunkBytes(bytes);
        controller.enqueue(chunk);
      },
      flush() {
        if (bytes !== entry.bytes) {
          throw new Error(`Asset has incorrect byte length: ${entry.path}`);
        }
        if (hash.digestHex() !== entry.sha256.toLowerCase()) {
          throw new Error('Asset SHA-256 mismatch: ' + entry.path);
        }
      },
    });

    const headers = representationHeaders(response, { crossOrigin });
    headers.set('Content-Type', entry.mime);
    headers.set('Content-Length', String(entry.bytes));
    headers.set(BYTE_HEADER, String(entry.bytes));
    headers.set(DIGEST_HEADER, entry.sha256.toLowerCase());
    headers.set(VERIFIED_HEADER, VERIFIED_VALUE);

    const abort = new AbortController();
    const onExternalAbort = () => abort.abort(signal.reason || new DOMException('Aborted', 'AbortError'));
    if (signal) {
      if (signal.aborted) onExternalAbort();
      else signal.addEventListener('abort', onExternalAbort, { once: true });
    }

    const cacheKey = new Request(contentAddressed ? contentKey(url, entry) : url);
    const transfer = response.body.pipeTo(counter.writable, { signal: abort.signal });
    const write = Promise.resolve().then(() =>
      cache.put(cacheKey, new Response(counter.readable, { headers })));
    try {
      await Promise.all([transfer, write]);
    } catch (error) {
      abort.abort(error);
      if (!counter.readable.locked) {
        await counter.readable.cancel(error).catch(() => {});
      }
      await Promise.allSettled([transfer, write]);
      throw error;
    } finally {
      if (signal) signal.removeEventListener('abort', onExternalAbort);
    }
  }

  function buildNetworkBypassRequest(url, crossOrigin) {
    if (crossOrigin) {
      // Avoid custom headers on cross-origin Blob URLs so zero CORS preflight OPTIONS occur,
      // while cache: 'no-store' still instructs sw.js to bypass cache lookup.
      return new Request(url, {
        cache: 'no-store',
        redirect: 'follow',
        mode: 'cors',
        credentials: 'omit',
      });
    }
    return new Request(url, {
      cache: 'no-store',
      redirect: 'error',
      mode: 'cors',
      credentials: 'same-origin',
      headers: { 'X-SS-Offline-Bypass': '1' },
    });
  }

  function sleepAbortable(ms, signal) {
    if (!ms || ms <= 0) return Promise.resolve();
    return new Promise((resolve, reject) => {
      if (signal && signal.aborted) {
        reject(signal.reason || new DOMException('Aborted', 'AbortError'));
        return;
      }
      const onAbort = () => {
        clearTimeout(timer);
        reject(signal.reason || new DOMException('Aborted', 'AbortError'));
      };
      const timer = setTimeout(() => {
        if (signal) signal.removeEventListener('abort', onAbort);
        resolve();
      }, ms);
      if (signal) signal.addEventListener('abort', onAbort, { once: true });
    });
  }

  function isTransientAssetError(error) {
    if (!error) return false;
    if (error.name === 'QuotaExceededError') return false;
    if (error.name === 'AbortError' && !error.isStallTimeout) return false;
    if (error.retryable === true || error.isStallTimeout === true) return true;
    if (error instanceof TypeError) return true;
    const msg = String(error.message || '');
    return /Failed to fetch|network|fetch|reset|interrupted|incorrect byte length|terminated|Invalid asset response|HTML received for a non-HTML|Asset HTTP (?:403|407|408|425|429|451|5\d\d)|timeout|stalled/i.test(msg);
  }

  function formatAssetFailure(entry, activeUrl, error, attempts, triedHosts) {
    if (!error || (error.name === 'AbortError' && !error.isStallTimeout) || error.name === 'QuotaExceededError' || attempts <= 1) {
      return error;
    }
    const baseName = String(entry && entry.path ? entry.path : activeUrl).split('/').pop() || 'asset';
    const rawMsg = String((error && error.message) || error || 'Network error');
    const hostList = Array.isArray(triedHosts) && triedHosts.length
      ? triedHosts.join(', ')
      : (() => { try { return new URL(activeUrl).host; } catch { return ''; } })();
    if (error instanceof TypeError || /Failed to fetch|Invalid asset response|HTML received|Asset HTTP|timeout|stalled/i.test(rawMsg)) {
      const hostHint = hostList ? ` (tried ${hostList})` : '';
      const wrapped = new Error(
        `Failed to fetch ${baseName}${hostHint} after ${attempts} attempts: ${rawMsg}`
      );
      wrapped.cause = error;
      return wrapped;
    }
    return error;
  }

  async function cacheAssets({
    cache,
    entries,
    baseURL,
    contentAddressed = false,
    fetcher = globalThis.fetch,
    concurrency = 1,
    maxRetries = 0,
    retryDelaysMs = [600, 1600, 3600],
    signal,
    onProgress,
  }) {
    const { prepared, totalBytes } = prepareEntries(entries, baseURL);
    const existing = await inspectCache(cache, prepared, contentAddressed, baseURL);
    const missingSet = new Set(existing.missing);
    const pending = prepared.filter(item => missingSet.has(item.entry));
    const totalCount = prepared.length;
    let completedCount = existing.completedCount;
    let completedBytes = existing.completedBytes;
    const inFlightBytes = new Map();

    const currentDownloaded = () => {
      let partial = 0;
      for (const val of inFlightBytes.values()) partial += val;
      return Math.min(totalBytes, completedBytes + partial);
    };

    const emitProgress = path => {
      if (onProgress) {
        onProgress({
          completedBytes,
          downloadedBytes: currentDownloaded(),
          totalBytes,
          completedCount,
          totalCount,
          path,
        });
      }
    };

    emitProgress(null);
    if (!pending.length) return;
    if (signal && signal.aborted) {
      throw signal.reason || new DOMException('Aborted', 'AbortError');
    }

    const laneCount = Math.min(
      Math.max(1, Math.trunc(Number(concurrency) || 1)),
      pending.length
    );
    const retryLimit = Math.max(0, Math.min(6, Math.trunc(Number(maxRetries) || 0)));
    const smallQueue = pending.filter(item => item.entry.bytes < LARGE_SINGLE_LANE_BYTES);
    const largeQueue = pending.filter(item => item.entry.bytes >= LARGE_SINGLE_LANE_BYTES);
    let largeInFlight = false;
    let firstError = null;
    const runAbort = new AbortController();
    const onCallerAbort = () => runAbort.abort(signal.reason || new DOMException('Aborted', 'AbortError'));
    if (signal) signal.addEventListener('abort', onCallerAbort, { once: true });

    function nextItem() {
      if (!largeInFlight && largeQueue.length && (!smallQueue.length || laneCount === 1)) {
        largeInFlight = true;
        return { item: largeQueue.shift(), isLarge: true };
      }
      if (smallQueue.length) {
        return { item: smallQueue.shift(), isLarge: false };
      }
      if (!largeInFlight && largeQueue.length) {
        largeInFlight = true;
        return { item: largeQueue.shift(), isLarge: true };
      }
      return null;
    }

    let wakeWaiters = [];
    function notifyWaiters() {
      const list = wakeWaiters;
      wakeWaiters = [];
      for (const fn of list) fn();
    }

    async function workerLoop() {
      for (;;) {
        if (firstError) return;
        if (runAbort.signal.aborted) {
          firstError = runAbort.signal.reason || new DOMException('Aborted', 'AbortError');
          return;
        }
        const picked = nextItem();
        if (!picked) {
          if (!smallQueue.length && !largeQueue.length) return;
          await new Promise(resolve => wakeWaiters.push(resolve));
          continue;
        }

        const { item, isLarge } = picked;
        const { entry, url, crossOrigin } = item;
        const candidates = assetHost.candidateUrls(url, entry, baseURL);
        let candIdx = 0;
        let attempts = 0;
        const triedHosts = [];
        const totalMaxAttempts = Math.max(retryLimit + 1, candidates.length + retryLimit);
        try {
          for (;;) {
            attempts++;
            const cand = candidates[Math.min(candIdx, candidates.length - 1)] || { url, tier: 'primary', crossOrigin };
            const activeUrl = cand.url;
            const activeCross = cand.crossOrigin;
            try {
              const h = new URL(activeUrl, baseURL).host;
              if (h && !triedHosts.includes(h)) triedHosts.push(h);
            } catch {}
            const stallCtrl = new AbortController();
            const STALL_MS = 30000;
            let stallTimer = null;
            let stalledOut = false;
            const armStall = () => {
              if (stallTimer) clearTimeout(stallTimer);
              stallTimer = setTimeout(() => {
                stalledOut = true;
                const sErr = new Error(`Download stalled for ${STALL_MS / 1000}s: ${entry.path}`);
                sErr.isStallTimeout = true;
                sErr.retryable = true;
                try { stallCtrl.abort(sErr); } catch {}
              }, STALL_MS);
            };
            const onRunAbort = () => {
              try { stallCtrl.abort(runAbort.signal.reason || new DOMException('Aborted', 'AbortError')); } catch {}
            };
            if (runAbort.signal.aborted) onRunAbort();
            else runAbort.signal.addEventListener('abort', onRunAbort, { once: true });
            armStall();
            try {
              const request = buildNetworkBypassRequest(activeUrl, activeCross);
              const response = await fetcher(request, { signal: stallCtrl.signal });
              const blockedReason = isBlockedOrInvalidResponse(response, entry.path);
              if (blockedReason) {
                const statusErr = new Error(`Asset ${blockedReason}: ${entry.path}`);
                statusErr.retryable = true;
                await discardBody(response);
                throw statusErr;
              }
              await putVerifiedResponse({
                cache,
                entry,
                url,
                response,
                crossOrigin: activeCross,
                contentAddressed,
                signal: stallCtrl.signal,
                onChunkBytes(bytesSoFar) {
                  armStall();
                  inFlightBytes.set(url, bytesSoFar);
                  emitProgress(entry.path);
                },
              });
              assetHost.markTierSuccess(cand.tier, activeUrl);
              break;
            } catch (attemptErr) {
              inFlightBytes.delete(url);
              if (stalledOut && (!attemptErr || attemptErr.name === 'AbortError')) {
                const se = new Error(`Download stalled for ${STALL_MS / 1000}s: ${entry.path}`);
                se.isStallTimeout = true;
                se.retryable = true;
                attemptErr = se;
              }
              const callerAborted = Boolean(runAbort.signal.aborted || (signal && signal.aborted));
              if (!callerAborted && isTransientAssetError(attemptErr)) {
                if (candIdx + 1 < candidates.length) {
                  if (cand.tier === 'primary' || cand.tier === 'oci') {
                    assetHost.markTierFailed(cand.tier, attemptErr && attemptErr.message ? attemptErr.message : (cand.tier + '_err'));
                  }
                  candIdx++;
                  continue;
                }
                if (attempts < totalMaxAttempts) {
                  try { emitProgress(entry.path); } catch {}
                  const delay = Array.isArray(retryDelaysMs) && retryDelaysMs.length
                    ? retryDelaysMs[Math.min(attempts - 1, retryDelaysMs.length - 1)]
                    : 1000 * attempts;
                  await sleepAbortable(delay, runAbort.signal);
                  continue;
                }
              }
              throw formatAssetFailure(entry, activeUrl, attemptErr, attempts, triedHosts);
            } finally {
              if (stallTimer) clearTimeout(stallTimer);
              runAbort.signal.removeEventListener('abort', onRunAbort);
            }
          }
          inFlightBytes.delete(url);
          completedBytes += entry.bytes;
          completedCount++;
          emitProgress(entry.path);
        } catch (error) {
          inFlightBytes.delete(url);
          if (!firstError) {
            firstError = error;
            runAbort.abort(error);
          }
          try { emitProgress(entry.path); } catch { /* Keep original error. */ }
          return;
        } finally {
          if (isLarge) {
            largeInFlight = false;
            notifyWaiters();
          }
        }
      }
    }

    try {
      await Promise.all(Array.from({ length: laneCount }, () => workerLoop()));
    } finally {
      if (signal) signal.removeEventListener('abort', onCallerAbort);
      notifyWaiters();
    }
    if (firstError) throw firstError;
  }

  async function pruneContentCache({ cache, entries, baseURL, retained = [] }) {
    const approved = new Set();
    for (const manifestEntries of [entries, ...retained]) {
      const { prepared } = prepareEntries(manifestEntries, baseURL);
      for (const {url, entry} of prepared) {
        for (const cand of contentCandidateUrls(url, entry, baseURL)) {
          approved.add(cand);
          approved.add(contentKey(cand, entry));
        }
      }
    }
    let removed = 0;
    for (const req of await cache.keys()) {
      // Reads verify approved entries. Concurrent sync may replace a bad response at an approved key.
      if (!approved.has(req.url) && await cache.delete(req)) removed++;
    }
    return removed;
  }

  // The caller must restrict this helper to complete cached representations.
  // HEAD can use counted cache metadata without reading the cached file body.
  async function rangeResponse(response, rangeHeader, { head = false } = {}) {
    if (rangeHeader == null) return response;
    if (!readable(response)) {
      throw new TypeError('Ranges require a complete readable 200 response');
    }

    const marker = response.headers.get(BYTE_HEADER);
    const markedSize = marker !== null && /^(?:0|[1-9]\d*)$/.test(marker)
      ? Number(marker) : NaN;
    let blob = null;
    let size;
    if (head && Number.isSafeInteger(markedSize) && markedSize >= 0) {
      size = markedSize;
      await discardBody(response);
    } else {
      blob = await response.blob();
      size = blob.size;
    }

    const crossOrigin = response.headers.has('Access-Control-Allow-Origin');
    const headers = representationHeaders(response, { crossOrigin });
    headers.set('Accept-Ranges', 'bytes');
    const match = typeof rangeHeader === 'string' && /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader);
    let start;
    let end;
    if (match && (match[1] || match[2])) {
      if (match[1]) {
        start = Number(match[1]);
        end = match[2] ? Number(match[2]) : size - 1;
      } else {
        const suffix = Number(match[2]);
        if (Number.isSafeInteger(suffix) && suffix > 0) {
          start = Math.max(0, size - suffix);
          end = size - 1;
        }
      }
    }
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) ||
        start < 0 || start >= size || end < start) {
      headers.set('Content-Range', `bytes */${size}`);
      headers.set('Content-Length', '0');
      return new Response(null, { status: 416, headers });
    }

    end = Math.min(end, size - 1);
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    headers.set('Content-Length', String(end - start + 1));
    return new Response(head ? null : blob.slice(start, end + 1, blob.type), {
      status: 206,
      headers,
    });
  }

  const api = {
    cacheAssets,
    verifyCache,
    putVerifiedResponse,
    pruneContentCache,
    matchContentEntry,
    savedEntryComplete,
    prepareEntries,
    rangeResponse,
    validateManifest,
    pageDirectoryURL,
    assetHost,
    isBlockedOrInvalidResponse,
    isHtmlBytes,
    extractStreamingSuffix,
    extractEngineBuildSuffix,
    isAaMetaSuffix,
    cfFallbackAssetUrl,
    cfMetaAssetUrl,
    hostTagFromUrl,
  };
  Object.defineProperty(api, 'schemaVersion', { value: 2, enumerable: false });
  Object.defineProperty(api, 'shellEpoch', { value: SHELL_EPOCH, enumerable: false });
  globalThis.SSOfflineCore = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
