/* Service Worker for the Silksong bootstrap shell + content cache. */
self.importScripts('offline-core.js');

const META_CACHE = 'ss-offline-meta';
const CONTENT_CACHE = 'ss-offline-content-v1';
const STREAMING_ASSETS_FALLBACK_URL = "";
const STREAMING_ASSETS_TERTIARY_PATH = "";
const VERSION = /^[a-f0-9]+$/i;
const SCOPE = self.registration.scope;
const SCOPE_PATH = new URL(SCOPE).pathname;
const INDEX_PATH = new URL('index.html', SCOPE).pathname;
const OPPORTUNISTIC_MAX_BYTES = 64 * 1024 * 1024;
const SHELL_NAVIGATION_GRACE_MS = 60000;
const RETRYABLE_STATUS = new Set([408, 425, 429, 500, 502, 503, 504]);
const SERVER_FAILURE_STATUS = new Set([500, 502, 503, 504]);
const clientPins = new Map();
const servedShellVersions = new Map();
const shellNavigations = new Map();
const inFlightOpportunistic = new Set();
const contentClientPins = new Map();
const contentGenerations = new Map();

function rememberShellNavigation(clientId, navigation) {
  shellNavigations.delete(clientId);
  shellNavigations.set(clientId, navigation);
  while (shellNavigations.size > 64) {
    shellNavigations.delete(shellNavigations.keys().next().value);
  }
}

async function recordShellNavigation(clientId, version) {
  if (!clientId) return;
  const navigation = { version, time: Date.now() };
  rememberShellNavigation(clientId, navigation);
  try {
    const meta = await caches.open(META_CACHE);
    await meta.put(metaURL('shell-navigation/' + encodeURIComponent(clientId)),
      new Response(JSON.stringify(navigation), { headers: { 'Content-Type': 'application/json' } }));
  } catch (error) {
    console.warn('[sw] Shell navigation metadata unavailable:', error);
  }
}

async function getShellNavigation(clientId) {
  if (!clientId || clientPins.has(clientId)) return null;
  if (shellNavigations.has(clientId)) return shellNavigations.get(clientId);
  try {
    const meta = await caches.open(META_CACHE);
    const response = await meta.match(metaURL('shell-navigation/' + encodeURIComponent(clientId)));
    const navigation = response && await response.json();
    if (navigation && (navigation.version === null || validVersion(navigation.version))) {
      if (clientPins.has(clientId)) return null;
      rememberShellNavigation(clientId, navigation);
      return navigation;
    }
  } catch (error) {
    console.warn('[sw] Unable to restore shell navigation:', error);
  }
  return null;
}
let approvedContent = null;
let approvedContentVersion = null;
let contentHydratePromise = null;
let metadataQueue = Promise.resolve();
let pruningContent = false;

function validVersion(value) {
  return typeof value === 'string' && VERSION.test(value);
}

function metaURL(path) {
  return new URL('meta/' + path, self.registration.scope).href;
}

function localURL(value) {
  try {
    const parsed = new URL(value);
    if (parsed.pathname.toLowerCase().endsWith('/local.html')) return true;
    if (parsed.searchParams.get('offline') === '0' || parsed.searchParams.get('sw') === '0') {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function serializeMetadata(operation) {
  const next = metadataQueue.then(operation);
  metadataQueue = next.catch(() => {});
  return next;
}

function parseContentManifest(manifest) {
  SSOfflineCore.validateManifest(manifest, SCOPE);
  const { prepared } = SSOfflineCore.prepareEntries(manifest.entries, SCOPE);
  const map = new Map();
  for (const item of prepared) {
    if (item.crossOrigin && item.entry && typeof item.entry.path === 'string' &&
        item.entry.path.startsWith('StreamingAssets/') && SSOfflineCore.assetHost) {
      const idx = item.url.indexOf('/StreamingAssets/');
      if (idx > 0) SSOfflineCore.assetHost.setPrimaryBase(item.url.slice(0, idx + '/StreamingAssets'.length));
    }
    map.set(item.url, { entry: item.entry, crossOrigin: item.crossOrigin, canonicalUrl: item.url });
  }
  return map;
}

function isEngineBuildPathname(p) {
  return /(?:^|\/)Build\/w-pt\.(?:data|wasm)\.unityweb$/i.test(String(p || ''));
}

function lookupContentEntry(map, reqUrl) {
  if (!map || !reqUrl) return null;
  const direct = map.get(reqUrl);
  if (direct) return direct;
  try {
    const parsed = new URL(reqUrl);
    const saIdx = parsed.pathname.indexOf('/StreamingAssets/');
    if (saIdx >= 0) {
      const suffix = parsed.pathname.slice(saIdx);
      for (const [kUrl, info] of map.entries()) {
        try {
          if (new URL(kUrl).pathname.endsWith(suffix)) return info;
        } catch {}
      }
      return null;
    }
    const engMatch = parsed.pathname.match(/\/Build\/w-pt\.(?:data|wasm)\.unityweb$/i);
    if (engMatch) {
      const engSuffix = engMatch[0].toLowerCase();
      for (const [kUrl, info] of map.entries()) {
        try {
          if (new URL(kUrl).pathname.toLowerCase().endsWith(engSuffix)) return info;
        } catch {}
      }
    }
  } catch {}
  return null;
}

function rememberContent(manifest) {
  const generation = { version: manifest.version, entries: manifest.entries, map: parseContentManifest(manifest) };
  contentGenerations.set(generation.version, generation);
  return generation;
}

async function hydrateApprovedContent(meta) {
  if (approvedContent) return approvedContent;
  const response = await meta.match(metaURL('content-manifest'));
  if (!response) return null;
  const manifest = await response.json();
  if (!approvedContent) {
    approvedContent = rememberContent(manifest).map;
    approvedContentVersion = manifest.version;
  }
  return approvedContent;
}

async function ensureApprovedContent() {
  if (approvedContent) return approvedContent;
  if (contentHydratePromise) return contentHydratePromise;
  contentHydratePromise = serializeMetadata(async () => {
    if (approvedContent) return approvedContent;
    try {
      return await hydrateApprovedContent(await caches.open(META_CACHE));
    } catch (error) {
      console.warn('[sw] Unable to hydrate content manifest from metadata:', error);
    }
    return approvedContent;
  });
  try {
    return await contentHydratePromise;
  } finally {
    contentHydratePromise = null;
  }
}

async function contentGeneration(meta, version) {
  if (contentGenerations.has(version)) return contentGenerations.get(version);
  const response = await meta.match(metaURL('content-versions/' + version));
  const manifest = response && await response.json();
  if (!manifest || manifest.version !== version) return null;
  return rememberContent(manifest);
}

async function contentForClient(clientId) {
  if (clientId && !contentClientPins.has(clientId)) {
    try {
      const meta = await caches.open(META_CACHE);
      const response = await meta.match(metaURL('content-pins/' + encodeURIComponent(clientId)));
      const pin = response && await response.json();
      if (!contentClientPins.has(clientId)) {
        contentClientPins.set(clientId, validVersion(pin?.version) ? pin.version : null);
      }
    } catch (error) {
      console.warn('[sw] Content pin metadata unavailable:', error);
    }
  }
  const version = contentClientPins.get(clientId);
  if (version) {
    if (contentGenerations.has(version)) return contentGenerations.get(version);
    return await contentGeneration(await caches.open(META_CACHE), version);
  }
  const map = await ensureApprovedContent();
  return map ? { version: approvedContentVersion, map } : null;
}

async function contentPruningInputs(meta, activeVersion) {
  const clients = await self.clients.matchAll({ type: 'all', includeUncontrolled: true });
  const live = new Set(clients.map(client => client.id));
  const keep = new Set([activeVersion]);
  const durablePins = new Set();
  const pinPrefix = metaURL('content-pins/');
  const versionPrefix = metaURL('content-versions/');
  const keys = await meta.keys();
  for (const request of keys.filter(r => r.url.startsWith(pinPrefix))) {
    const id = decodeURIComponent(request.url.slice(pinPrefix.length));
    if (!live.has(id)) {
      contentClientPins.delete(id);
      await meta.delete(request);
      continue;
    }
    const record = await (await meta.match(request))?.json();
    if (!validVersion(record?.version)) throw new Error('A live content pin is unreadable');
    const recordedVersion = contentClientPins.get(id);
    if (recordedVersion && recordedVersion !== record.version) throw new Error('A live content pin is inconsistent');
    durablePins.add(id);
    keep.add(record.version);
  }
  if (clients.some(client => client.type === 'window' && client.url.startsWith(SCOPE) &&
      !localURL(client.url) && !durablePins.has(client.id))) {
    throw new Error('A live page has not bound its content manifest');
  }
  for (const id of contentClientPins.keys()) {
    if (!live.has(id)) contentClientPins.delete(id);
    else if (contentClientPins.get(id) && !durablePins.has(id)) throw new Error('A live content pin is missing');
  }
  const retained = [];
  for (const version of keep) {
    if (version === activeVersion) continue;
    const generation = await contentGeneration(meta, version);
    if (!generation) throw new Error('A live content pin has no manifest');
    retained.push(generation.entries);
  }
  for (const request of keys.filter(r => r.url.startsWith(versionPrefix))) {
    const version = request.url.slice(versionPrefix.length);
    if (!keep.has(version)) {
      contentGenerations.delete(version);
      await meta.delete(request);
    }
  }
  return retained;
}

async function pruneRetiredContent(meta, generation) {
  if (inFlightOpportunistic.size || approvedContentVersion !== generation.version) return false;
  pruningContent = true;
  try {
    const retained = await contentPruningInputs(meta, generation.version);
    await SSOfflineCore.pruneContentCache({cache: await caches.open(CONTENT_CACHE),
      entries: generation.entries, baseURL: SCOPE, retained});
    return true;
  } finally {
    pruningContent = false;
  }
}

async function reclaimRetiredContent(event, version) {
  const source = event.source;
  let persisted = false;
  try {
    if (!source?.id || !source.url?.startsWith(SCOPE) || localURL(source.url) || !validVersion(version)) return;
    const meta = await caches.open(META_CACHE);
    await hydrateApprovedContent(meta);
    if (approvedContentVersion !== version) return;
    const pin = await (await meta.match(metaURL('content-pins/' + encodeURIComponent(source.id))))?.json();
    if (pin?.version !== version) return;
    const generation = await contentGeneration(meta, version);
    if (generation) persisted = await pruneRetiredContent(meta, generation);
  } catch (error) {
    console.warn('[sw] Content cache reclamation deferred:', error);
  } finally {
    try { source?.postMessage({type: 'PRUNE_RETIRED_CONTENT_ACK', version, persisted}); } catch {}
  }
}

self.addEventListener('install', event => {
  // Safe immediate activation: shell & content caches are version-pinned per clientId in META_CACHE,
  // so activating the new SW immediately unblocks stale-SW cohorts without breaking existing tabs.
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

async function pruneUnpinnedCaches(meta, activeVersion) {
  const clients = await self.clients.matchAll({ type: 'all', includeUncontrolled: true });
  const live = new Set(clients.map(client => client.id));
  const keep = new Set([activeVersion]);

  for (const [clientId, version] of clientPins) {
    if (live.has(clientId)) keep.add(version);
    else clientPins.delete(clientId);
  }
  for (const [clientId, version] of servedShellVersions) {
    if (live.has(clientId)) keep.add(version);
    else servedShellVersions.delete(clientId);
  }
  const ownPinPrefix = metaURL('pins/');
  const navigationPrefix = metaURL('shell-navigation/');
  for (const [clientId, navigation] of shellNavigations) {
    if (!live.has(clientId) && Date.now() - navigation.time > SHELL_NAVIGATION_GRACE_MS) shellNavigations.delete(clientId);
  }
  for (const request of await meta.keys()) {
    if (request.url.startsWith(navigationPrefix)) {
      const id = decodeURIComponent(request.url.slice(navigationPrefix.length));
      const navigation = await (await meta.match(request))?.json();
      // A navigation already has a resulting ID before it appears in clients.matchAll().
      if (!navigation || clientPins.has(id) ||
          (!live.has(id) && Date.now() - navigation.time > SHELL_NAVIGATION_GRACE_MS)) {
        shellNavigations.delete(id);
        await meta.delete(request);
      } else if (validVersion(navigation.version)) {
        keep.add(navigation.version);
      }
      continue;
    }
    const path = new URL(request.url).pathname;
    const ownPin = request.url.startsWith(ownPinPrefix);
    const foreignPin = !ownPin && /\/meta\/pins\/[^/]+$/.test(path);
    const active = /\/meta\/active-version$/.test(path);
    if (!ownPin && !foreignPin && !active) continue;

    if (ownPin) {
      const clientId = decodeURIComponent(request.url.slice(ownPinPrefix.length));
      if (!live.has(clientId)) {
        await meta.delete(request);
        continue;
      }
    }

    const response = await meta.match(request);
    if (!response) continue;
    const record = await response.json();
    if (!record || !validVersion(record.version)) {
      throw new Error('Invalid pin metadata; cache pruning deferred');
    }
    keep.add(record.version);
  }

  for (const name of await caches.keys()) {
    const match = /^ss-offline-([a-f0-9]+)$/i.exec(name);
    if (match && !keep.has(match[1])) await caches.delete(name);
  }
}

async function pinRelease(event, data) {
  const source = event.source;
  const clientId = source && source.id;
  const { version, manifest } = data;
  const priorServedVersion = clientId
    ? (servedShellVersions.get(clientId) || (await getShellNavigation(clientId))?.version || null)
    : null;
  let persisted = false;
  let rejectReason = null;
  let meta;

  try {
    if (!clientId || !validVersion(version)) throw new Error('Invalid release pin source or version');
    if (source.url && (!source.url.startsWith(SCOPE) || localURL(source.url))) {
      throw new Error('Release pin source is outside the release-page scope');
    }
    SSOfflineCore.validateManifest(manifest, SCOPE);
    if (manifest.version !== version) throw new Error('Release pin version mismatch');

    const cache = await caches.open(`ss-offline-${version}`);
    const check = await SSOfflineCore.verifyCache({
      cache,
      entries: manifest.entries,
      baseURL: SCOPE,
    });
    if (check.missing.length) {
      rejectReason = 'incomplete-or-unverified-shell';
      throw new Error('Cannot pin an incomplete or unverified shell cache');
    }

    meta = await caches.open(META_CACHE);
    const jsonResponse = value => new Response(JSON.stringify(value), {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
    await meta.put(metaURL('manifests/' + version), jsonResponse(manifest));
    await meta.put(
      metaURL('pins/' + encodeURIComponent(clientId)),
      jsonResponse({ version, time: Date.now() })
    );
    await meta.put(metaURL('active-version'), jsonResponse({ version }));
    clientPins.set(clientId, version);
    servedShellVersions.set(clientId, version);
    shellNavigations.delete(clientId);
    persisted = true;
  } catch (error) {
    console.warn('[sw] Failed to persist release pin:', error);
  }

  const cohortChanged = Boolean(persisted && priorServedVersion && priorServedVersion !== version);
  if (source && typeof source.postMessage === 'function') {
    try {
      source.postMessage({
        type: 'PIN_ACK',
        version,
        persisted,
        reason: rejectReason,
        priorServedVersion,
        cohortChanged,
      });
    } catch {}
  }
  if (persisted) {
    try {
      await pruneUnpinnedCaches(meta, version);
    } catch (error) {
      console.warn('[sw] Old-cache pruning deferred:', error);
    }
  }
}

async function pinContentManifest(event, data) {
  const source = event.source;
  const clientId = source && source.id;
  const { version, manifest } = data;
  let persisted = false;
  let prune = null;

  try {
    if (!clientId || !validVersion(version)) {
      throw new Error('Invalid content manifest source or version');
    }
    if (source.url && (!source.url.startsWith(SCOPE) || localURL(source.url))) {
      throw new Error('Content manifest source is outside the release-page scope');
    }
    if (!manifest || manifest.version !== version) {
      throw new Error('Content manifest version mismatch');
    }
    const generation = rememberContent(manifest);
    const meta = await caches.open(META_CACHE);
    await hydrateApprovedContent(meta);
    const pinURL = metaURL('content-pins/' + encodeURIComponent(clientId));
    const oldPin = await (await meta.match(pinURL))?.json();
    const jsonResponse = value => new Response(JSON.stringify(value), {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
    await meta.put(metaURL('content-versions/' + version), jsonResponse(manifest));
    await meta.put(pinURL, jsonResponse({ version }));
    contentClientPins.set(clientId, version);
    const clientShell = await getPinnedVersion(clientId);
    const activeShell = await getPinnedVersion(null);
    const existingRetiredPin = oldPin?.version === version && version !== approvedContentVersion;
    if (!approvedContentVersion || (clientShell === activeShell && !existingRetiredPin)) {
      await meta.put(metaURL('content-manifest'), jsonResponse(manifest));
      approvedContent = generation.map;
      approvedContentVersion = version;
    }
    persisted = true;
    if (inFlightOpportunistic.size === 0 && approvedContentVersion === version) {
      prune = () => pruneRetiredContent(meta, generation);
    }
  } catch (error) {
    console.warn('[sw] Failed to persist content manifest:', error);
  }

  if (source && typeof source.postMessage === 'function') {
    try {
      source.postMessage({
        type: 'PIN_CONTENT_ACK',
        version,
        persisted,
        contentAddressed: true,
        reclaimsRetiredContent: true,
      });
    } catch {}
  }
  if (prune) {
    try { await prune(); }
    catch (error) { console.warn('[sw] Content cache pruning deferred:', error); }
  }
}

self.addEventListener('message', event => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  if (data.type === 'SKIP_WAITING') {
    event.waitUntil(self.skipWaiting());
  } else if (data.type === 'ASSET_HOST_FAILOVER' && SSOfflineCore && SSOfflineCore.assetHost) {
    const failTier = (data.failedTier === 'oci' || data.tier === 'cf-fb') ? 'oci' : 'primary';
    if (typeof SSOfflineCore.assetHost.markTierFailed === 'function') {
      SSOfflineCore.assetHost.markTierFailed(failTier, data.reason || 'client_signal');
    } else {
      SSOfflineCore.assetHost.markPrimaryFailed(data.reason || 'client_signal');
    }
  } else if (data.type === 'CLAIM_CLIENT') {
    event.waitUntil(self.clients.claim());
  } else if (data.type === 'PIN_RELEASE') {
    event.waitUntil(serializeMetadata(() => pinRelease(event, data)));
  } else if (data.type === 'PIN_CONTENT_MANIFEST') {
    event.waitUntil(serializeMetadata(() => pinContentManifest(event, data)));
  } else if (data.type === 'PRUNE_RETIRED_CONTENT') {
    event.waitUntil(serializeMetadata(() => reclaimRetiredContent(event, data.version)));
  }
});

async function getPinnedVersion(clientId) {
  if (clientId && clientPins.has(clientId)) return clientPins.get(clientId);
  try {
    const meta = await caches.open(META_CACHE);
    if (clientId) {
      const response = await meta.match(metaURL('pins/' + encodeURIComponent(clientId)));
      if (response) {
        const pin = await response.json();
        if (pin && validVersion(pin.version)) {
          clientPins.set(clientId, pin.version);
          return pin.version;
        }
      }
    }
    const response = await meta.match(metaURL('active-version'));
    if (response) {
      const active = await response.json();
      if (active && validVersion(active.version)) {
        return active.version;
      }
    }
  } catch { /* No usable durable pin. */ }
  return null;
}

async function isLocalClient(event) {
  let local = localURL(event.request.referrer);
  if (event.clientId) {
    try {
      const client = await self.clients.get(event.clientId);
      if (client && localURL(client.url)) local = true;
    } catch {
      return true;
    }
  }
  return local;
}

async function discardBody(response) {
  if (response && response.body && !response.body.locked) {
    try { await response.body.cancel(); } catch {}
  }
}

async function headResponse(response, method) {
  if (method !== 'HEAD' || !response.body) return response;
  const result = new Response(null, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
  await discardBody(response);
  return result;
}

async function serveCachedRepresentation(cached, request) {
  const range = request.headers.get('Range');
  if (range !== null) {
    if (cached.headers.get('X-SS-Offline-Bytes') === null) {
      await discardBody(cached);
      return null;
    }
    return await SSOfflineCore.rangeResponse(cached, range, {
      head: request.method === 'HEAD',
    });
  }
  return await headResponse(cached, request.method);
}

async function pinnedShellResponse(event, sameOrigin, navigationVersion) {
  if (!sameOrigin) return null;
  const request = event.request;
  try {
    const version = navigationVersion ?? await getPinnedVersion(event.clientId);
    if (!version) return null;
    const cache = await caches.open(`ss-offline-${version}`);
    let cached;
    if (request.mode === 'navigate') {
      if (!request.url.startsWith(SCOPE)) return null;
      cached = await cache.match(new URL('index.html', SCOPE).href, { ignoreVary: true });
    } else {
      cached = await cache.match(request.url, { ignoreMethod: true, ignoreVary: true });
    }
    if (!cached) return null;
    if (request.mode !== 'navigate' && event.clientId && !servedShellVersions.has(event.clientId)) {
      servedShellVersions.set(event.clientId, version);
    }
    return await serveCachedRepresentation(cached, request);
  } catch (error) {
    console.warn('[sw] Pinned shell cache unavailable:', error);
    return null;
  }
}

async function pinnedContentResponse(request, contentInfo) {
  if (!contentInfo) return null;
  try {
    const cache = await caches.open(CONTENT_CACHE);
    const cached = await SSOfflineCore.matchContentEntry(cache, request.url, contentInfo.entry, SCOPE);
    if (!cached) return null;
    return await serveCachedRepresentation(cached, request);
  } catch (error) {
    console.warn('[sw] Content cache read failed:', error);
    return null;
  }
}

async function cachedNavigationResponse(event, sameOrigin) {
  const navigation = await getShellNavigation(event.clientId);
  const version = navigation?.version ?? await getPinnedVersion(event.clientId);
  const cached = await pinnedShellResponse(event, sameOrigin, version);
  if (cached) await recordShellNavigation(event.resultingClientId, version);
  return cached;
}

function scheduleOpportunisticSave(event, request, netResponse, contentInfo) {
  if (pruningContent) return;
  if (!contentInfo || request.method !== 'GET' || request.headers.get('Range') !== null) return;
  if (!netResponse || netResponse.status !== 200 || (netResponse.redirected && !contentInfo.crossOrigin)) return;
  if (contentInfo.entry.bytes > OPPORTUNISTIC_MAX_BYTES) return;
  const saveUrl = contentInfo.canonicalUrl || request.url;
  const key = saveUrl + ' ' + contentInfo.entry.sha256;
  if (inFlightOpportunistic.has(key)) return;

  let cloned;
  try {
    cloned = netResponse.clone();
  } catch {
    return;
  }

  inFlightOpportunistic.add(key);
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CONTENT_CACHE);
      const existing = await SSOfflineCore.matchContentEntry(cache, saveUrl, contentInfo.entry, SCOPE);
      if (existing) {
        await discardBody(existing);
        await discardBody(cloned);
        return;
      }
      await SSOfflineCore.putVerifiedResponse({
        cache,
        entry: contentInfo.entry,
        url: saveUrl,
        response: cloned,
        crossOrigin: contentInfo.crossOrigin,
        contentAddressed: true,
      });
    } catch {
      await discardBody(cloned);
    } finally {
      inFlightOpportunistic.delete(key);
    }
  })());
}

function isImmutableStreamingAsset(rawUrl) {
  return /\.(?:bundle|webm)(?:\?|$)/i.test(String(rawUrl || ''));
}

async function fetchStreamingWithFailover(rawUrl, baseInit, contentInfo) {
  const assetHost = SSOfflineCore && SSOfflineCore.assetHost;
  const entry = contentInfo ? contentInfo.entry : null;
  const candidates = assetHost
    ? assetHost.candidateUrls(rawUrl, entry, SCOPE)
    : [{ url: rawUrl, tier: 'primary', crossOrigin: true }];
  const delays = [300, 900];
  let lastError = null;
  const pathHint = (entry && entry.path) || rawUrl;

  for (let cIdx = 0; cIdx < candidates.length; cIdx++) {
    const cand = candidates[cIdx];
    const hasMoreTiers = cIdx + 1 < candidates.length;
    const maxTries = (hasMoreTiers && (cand.tier === 'primary' || cand.tier === 'oci')) ? 1 : (delays.length + 1);
    for (let attempt = 0; attempt < maxTries; attempt++) {
      try {
        const reqInit = {
          method: baseInit.method || 'GET',
          mode: cand.crossOrigin ? 'cors' : 'same-origin',
          credentials: cand.crossOrigin ? 'omit' : 'same-origin',
          cache: baseInit.cache || (isImmutableStreamingAsset(cand.url) ? 'default' : 'no-store'),
          redirect: 'follow',
        };
        if (baseInit.headers) reqInit.headers = baseInit.headers;
        const response = await fetch(cand.url, reqInit);
        const blocked = SSOfflineCore.isBlockedOrInvalidResponse(response, pathHint);
        if (blocked) {
          await discardBody(response);
          if ((cand.tier === 'primary' || cand.tier === 'oci') && assetHost) {
            assetHost.markTierFailed(cand.tier, 'sw_' + blocked);
          }
          const bErr = new Error('SW asset ' + blocked);
          lastError = bErr;
          if (attempt + 1 < maxTries && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
            await new Promise(resolve => setTimeout(resolve, delays[Math.min(attempt, delays.length - 1)]));
            continue;
          }
          break;
        }
        if (assetHost) assetHost.markTierSuccess(cand.tier, cand.url);
        return response;
      } catch (error) {
        lastError = error;
        if ((cand.tier === 'primary' || cand.tier === 'oci') && assetHost) {
          assetHost.markTierFailed(cand.tier, 'sw_' + String((error && error.message) || 'fetch_err'));
        }
        if (attempt + 1 < maxTries && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
          await new Promise(resolve => setTimeout(resolve, delays[Math.min(attempt, delays.length - 1)]));
          continue;
        }
        break;
      }
    }
  }
  throw lastError || new TypeError('Failed to fetch');
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' && request.method !== 'HEAD') return;
  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const isStreamingPath = url.pathname.includes('/StreamingAssets/');
  const isEngineBuildPath = isEngineBuildPathname(url.pathname);
  if (!sameOrigin && !isStreamingPath && !isEngineBuildPath) return;

  for (const name of url.searchParams.keys()) {
    if (/^(?:token|__auth|__gate|sig|cookie)$/i.test(name)) return;
  }
  if (sameOrigin && localURL(request.url)) return;

  // Let explicit network-bypass fetches (such as full 2.6 GB offline sync) execute
  // directly in the browser network stack instead of piping through FetchEvent,
  // avoiding Service Worker lifetime kills and IPC stream overhead.
  const bypass = request.headers.get('X-SS-Offline-Bypass') === '1' ||
    request.cache === 'no-store' || request.cache === 'reload';
  if (bypass) return;

  event.respondWith((async () => {
    if (await isLocalClient(event)) return fetch(request);

    if (request.mode === 'navigate') {
      try {
        const navResponse = await headResponse(await fetch(request), request.method);
        if ((url.pathname === SCOPE_PATH || url.pathname === INDEX_PATH) &&
            SERVER_FAILURE_STATUS.has(navResponse.status)) {
          const cached = await cachedNavigationResponse(event, sameOrigin);
          if (cached) {
            await discardBody(navResponse);
            return cached;
          }
        }
        await recordShellNavigation(event.resultingClientId, null);
        return navResponse;
      } catch (networkError) {
        const cached = await cachedNavigationResponse(event, sameOrigin);
        if (cached) return cached;
        throw networkError;
      }
    }

    const isStreamingPath = url.pathname.includes('/StreamingAssets/');
    const isEngineBuildPath = isEngineBuildPathname(url.pathname);
    if (sameOrigin && !isStreamingPath && !isEngineBuildPath) {
      const navigation = await getShellNavigation(event.clientId);
      if (navigation?.version === null) {
        try {
          return await headResponse(await fetch(request), request.method);
        } catch {
          const fallbackCached = await pinnedShellResponse(event, true);
          if (fallbackCached) return fallbackCached;
        }
      } else {
        const shellCached = await pinnedShellResponse(event, true, navigation?.version);
        if (shellCached) return shellCached;
      }
    }

    const generation = await contentForClient(event.clientId);
    const contentInfo = lookupContentEntry(generation?.map, request.url);
    if (!sameOrigin && !contentInfo && !isStreamingPath && !isEngineBuildPath) {
      return fetch(request);
    }

    if (contentInfo) {
      const contentCached = await pinnedContentResponse(request, contentInfo);
      if (contentCached) return contentCached;
      const active = await ensureApprovedContent();
      const latest = lookupContentEntry(active, request.url);
      if (active && generation.version !== approvedContentVersion &&
          (!latest || latest.entry.sha256 !== contentInfo.entry.sha256 ||
           latest.entry.bytes !== contentInfo.entry.bytes || latest.entry.mime !== contentInfo.entry.mime)) {
        return new Response('This game release needs an older asset. Save and reload the page to update.',
          { status: 409, headers: { 'Content-Type': 'text/plain', 'Cache-Control': 'no-store' } });
      }
    }

    let netResponse;
    if (isStreamingPath || isEngineBuildPath || (!sameOrigin && contentInfo)) {
      const rawRange = request.headers.get('Range');
      const safelistedRange = rawRange && rawRange.length <= 128 && /^bytes=\d+-\d*$/i.test(rawRange.trim())
        ? rawRange.trim() : null;
      if (rawRange && !safelistedRange) {
        const fullResp = await fetchStreamingWithFailover(request.url, {
          method: 'GET',
        }, contentInfo);
        return await SSOfflineCore.rangeResponse(fullResp, rawRange, {
          head: request.method === 'HEAD',
        });
      }
      const streamInit = {
        method: request.method === 'HEAD' ? 'HEAD' : 'GET',
      };
      if (safelistedRange) streamInit.headers = { Range: safelistedRange };
      netResponse = await fetchStreamingWithFailover(request.url, streamInit, contentInfo);
    } else {
      netResponse = await fetch(request);
    }
    if (contentInfo) {
      scheduleOpportunisticSave(event, request, netResponse, contentInfo);
    }
    return headResponse(netResponse, request.method);
  })());
});
