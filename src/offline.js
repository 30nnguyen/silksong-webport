/* Two-tier offline cache coordinator (Shell Tier 1 + Engine/StreamingAssets Tier 2)
 * + real-time OOM Left % & offline HUD pill.
 */
(function () {
  'use strict';

  const META_CACHE = 'ss-offline-meta';
  const CONTENT_CACHE = 'ss-offline-content-v1';
  const AUTO_FULL_KEY = 'ss_offline_autofull';
  const HUD_MODE_KEY = 'ss_hud_mode';
  const VERSION = /^[a-f0-9]+$/i;

  const state = {
    supported: false,
    online: typeof navigator !== 'undefined' ? navigator.onLine !== false : true,
    shellCached: false,
    engineCached: false,
    fullCached: false,
    syncing: false,
    paused: false,
    error: null,
    activePath: null,
    shellVersion: null,
    contentVersion: null,
    shellBytes: 0,
    shellFiles: 0,
    contentCachedBytes: 0,
    contentTotalBytes: 0,
    contentCachedFiles: 0,
    contentTotalFiles: 0,
    totalCachedBytes: 0,
    totalGameBytes: 0,
    cachedFiles: 0,
    totalFiles: 0,
    pct: 0,
    storageQuotaBytes: null,
    storageUsageBytes: null,
    persistedStorage: false,
    autoFullSync: false,
    hudMode: 'compact',
  };

  try {
    state.autoFullSync = localStorage.getItem(AUTO_FULL_KEY) === '1';
    const savedHud = localStorage.getItem(HUD_MODE_KEY);
    if (savedHud === 'compact' || savedHud === 'detailed' || savedHud === 'warnings' || savedHud === 'hidden') {
      state.hudMode = savedHud;
    }
  } catch {}

  const listeners = new Set();
  let scopeHref = null;
  let shellManifestRef = null;
  let contentManifestRef = null;
  let contentBinding = null;
  let contentAddressed = false;
  let contentReclaimAvailable = false;
  let activeSyncAbort = null;
  let warmupAbort = null;
  let syncPromise = null;
  let badgeEl = null;
  let badgeDotEl = null;
  let badgeTextEl = null;

  function fmtBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 MB';
    if (bytes >= 1073741824) return (bytes / 1073741824).toFixed(2) + ' GB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }

  function recomputeTotals(downloadedContentBytes) {
    const contentDone = Number.isFinite(downloadedContentBytes)
      ? downloadedContentBytes : state.contentCachedBytes;
    const shellDone = state.shellCached ? state.shellBytes : 0;
    state.totalGameBytes = state.shellBytes + state.contentTotalBytes;
    state.totalCachedBytes = Math.min(state.totalGameBytes, shellDone + contentDone);
    state.totalFiles = state.shellFiles + state.contentTotalFiles;
    state.cachedFiles = (state.shellCached ? state.shellFiles : 0) + state.contentCachedFiles;
    state.pct = state.totalGameBytes > 0
      ? Math.min(100, Math.round((state.totalCachedBytes / state.totalGameBytes) * 1000) / 10)
      : (state.shellCached ? 100 : 0);
    state.fullCached = Boolean(
      state.shellCached &&
      state.contentTotalFiles > 0 &&
      state.contentCachedFiles >= state.contentTotalFiles &&
      state.contentCachedBytes >= state.contentTotalBytes
    );
  }

  function emitState() {
    renderHudBadge();
    const snapshot = Object.assign({}, state);
    listeners.forEach(fn => {
      try { fn(snapshot); } catch {}
    });
  }

  async function refreshStorageEstimate() {
    try {
      if (navigator.storage && navigator.storage.estimate) {
        const est = await navigator.storage.estimate();
        if (Number.isFinite(est.quota)) state.storageQuotaBytes = est.quota;
        if (Number.isFinite(est.usage)) state.storageUsageBytes = est.usage;
      }
      if (navigator.storage && navigator.storage.persisted) {
        state.persistedStorage = Boolean(await navigator.storage.persisted());
      }
    } catch {}
  }

  function updateLoadingUI(text, percent) {
    const scaled = percent !== undefined ? Math.min(15, Math.max(0, percent * 0.15)) : undefined;
    if (typeof window.__ssUpdateBootUI === 'function') {
      try {
        window.__ssUpdateBootUI(scaled, text !== undefined ? 'Preparing cache…' : undefined, text);
      } catch {}
    } else {
      const loadingText = document.querySelector('#loading-text');
      if (loadingText && text !== undefined) loadingText.textContent = text;
      const progress = document.querySelector('#unity-progress-bar-full');
      if (progress && percent !== undefined) {
        progress.style.width = Math.min(100, Math.max(0, percent)) + '%';
      }
      const loadingBar = document.querySelector('#unity-loading-bar');
      if (loadingBar) loadingBar.style.display = 'block';
    }
  }

  function focusCanvas() {
    const canvas = document.getElementById('unity-canvas');
    if (!canvas || typeof canvas.focus !== 'function') return;
    try { canvas.focus({ preventScroll: true }); }
    catch { try { canvas.focus(); } catch {} }
  }

  let cornerNear = false;
  let cornerTrackerBound = false;

  function isPanelOpen() {
    const p = document.getElementById('ss-save-panel');
    return Boolean(p && p.classList.contains('ss-show'));
  }

  function bindCornerTracker() {
    if (cornerTrackerBound) return;
    cornerTrackerBound = true;
    const onMove = ev => {
      const w = window.innerWidth || 0;
      const h = window.innerHeight || 0;
      const near = (w - ev.clientX) <= 180 && (h - ev.clientY) <= 76;
      if (near !== cornerNear) {
        cornerNear = near;
        renderHudBadge();
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', ev => {
      if (ev.pointerType !== 'touch') return;
      const w = window.innerWidth || 0;
      const h = window.innerHeight || 0;
      if ((w - ev.clientX) <= 84 && (h - ev.clientY) <= 64) {
        cornerNear = true;
        renderHudBadge();
      }
    }, { passive: true });
    document.addEventListener('mouseleave', () => {
      if (cornerNear) {
        cornerNear = false;
        renderHudBadge();
      }
    });
  }

  function ensureBadge() {
    if (badgeEl) return badgeEl;
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', () => renderHudBadge(), { once: true });
      return null;
    }
    bindCornerTracker();
    badgeEl = document.querySelector('#ss-offline-badge');
    if (!badgeEl) {
      badgeEl = document.createElement('button');
      badgeEl.type = 'button';
      badgeEl.id = 'ss-offline-badge';
      badgeEl.tabIndex = -1;
      badgeEl.setAttribute('aria-controls', 'ss-save-panel');
      badgeEl.setAttribute('aria-expanded', 'false');
      badgeEl.setAttribute('aria-label', 'Open settings');
      Object.assign(badgeEl.style, {
        position: 'fixed',
        bottom: '10px',
        right: '12px',
        zIndex: '100001',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: 'rgba(15, 18, 24, 0.92)',
        color: '#e6edf3',
        border: '1px solid #262e3a',
        borderRadius: '6px',
        padding: '4px 10px',
        font: '11px/1.35 ui-monospace, "Cascadia Code", "JetBrains Mono", Consolas, monospace',
        fontVariantNumeric: 'tabular-nums',
        cursor: 'pointer',
        opacity: '0.46',
        transition: 'opacity 0.16s ease, border-color 0.15s ease, color 0.15s ease',
        userSelect: 'none',
      });
      badgeDotEl = document.createElement('span');
      Object.assign(badgeDotEl.style, {
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        background: '#58d5c9',
        flex: '0 0 auto',
      });
      badgeTextEl = document.createElement('span');
      badgeEl.appendChild(badgeDotEl);
      badgeEl.appendChild(badgeTextEl);

      const stopOnly = ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'wheel', 'keydown', 'keypress'];
      stopOnly.forEach(type => {
        badgeEl.addEventListener(type, ev => {
          ev.stopPropagation();
        });
      });
      badgeEl.addEventListener('mouseenter', () => {
        badgeEl.dataset.hovered = '1';
        renderHudBadge();
      });
      badgeEl.addEventListener('mouseleave', () => {
        delete badgeEl.dataset.hovered;
        renderHudBadge();
      });
      badgeEl.addEventListener('click', ev => {
        ev.preventDefault();
        ev.stopPropagation();
        if (typeof window.ssToggleSavePanel === 'function') {
          window.ssToggleSavePanel();
        }
        renderHudBadge();
        if (!isPanelOpen()) focusCanvas();
      });
      document.body.appendChild(badgeEl);
    } else if (!badgeTextEl) {
      badgeEl.textContent = '';
      badgeDotEl = document.createElement('span');
      badgeTextEl = document.createElement('span');
      badgeEl.appendChild(badgeDotEl);
      badgeEl.appendChild(badgeTextEl);
    }
    window.__ssRefreshHudBadge = renderHudBadge;
    return badgeEl;
  }

  function renderHudBadge() {
    const badge = ensureBadge();
    if (!badge || !badgeTextEl || !badgeDotEl) return;

    const oom = (window.__ssOomMetrics && typeof window.__ssOomMetrics.latest === 'function')
      ? window.__ssOomMetrics.latest() : null;
    const oomReady = Boolean(oom && oom.ready && Number.isFinite(oom.oomLeftPct));
    const level = oomReady ? oom.level : 'ok';
    const panelOpen = isPanelOpen();
    badge.setAttribute('aria-expanded', String(panelOpen));
    badge.style.display = 'inline-flex';

    let offlineLabel;
    if (!state.online) {
      offlineLabel = (state.fullCached || (state.shellCached && state.contentTotalBytes === 0))
        ? 'Ready offline'
        : `Offline (${Math.round(state.pct)}%)`;
    } else if (state.syncing) {
      offlineLabel = `Caching ${state.pct.toFixed(0)}% (${fmtBytes(state.totalCachedBytes)}/${fmtBytes(state.totalGameBytes)})`;
    } else if (state.fullCached) {
      offlineLabel = 'Ready offline';
    } else if (state.contentTotalBytes > 0) {
      offlineLabel = state.pct >= 1
        ? `Cached ${Math.round(state.pct)}%`
        : 'Shell cached';
    } else {
      offlineLabel = state.shellCached ? 'Ready offline' : 'Online';
    }

    let oomLabel = '';
    if (oomReady) {
      const bn = (oom.level !== 'ok' && oom.bottleneck) ? ` (${oom.bottleneck})` : '';
      if (state.hudMode === 'detailed') {
        const totG = Number.isFinite(oom.estChromeTotalMB) ? `~${(oom.estChromeTotalMB / 1024).toFixed(1)}G tot` : `${oom.reusableFreeMB.toFixed(0)}M free`;
        const gpuPart = (Number.isFinite(oom.gpuTexMB) && oom.gpuTexMB > 0) ? ` · GPU ${(oom.gpuTexMB / 1024).toFixed(2)}G` : '';
        oomLabel = `OOM Left ${oom.oomLeftPct.toFixed(1)}%${bn} (${totG} · WASM ${(oom.committedMB / 1024).toFixed(2)}G${gpuPart} · ${oom.fps}fps)`;
      } else {
        oomLabel = `OOM Left ${oom.oomLeftPct.toFixed(1)}%${bn}`;
      }
    }

    badgeTextEl.textContent = oomLabel ? `${offlineLabel} · ${oomLabel}` : offlineLabel;

    let accent = state.fullCached ? '#3fb950' : '#58d5c9';
    let border = '#262e3a';
    let restOpacity = '0.46';
    if (level === 'critical' || state.error) {
      accent = '#f85149';
      border = 'rgba(248, 81, 73, 0.6)';
      restOpacity = '0.94';
    } else if (level === 'warn') {
      accent = '#e3b341';
      border = 'rgba(227, 179, 65, 0.55)';
      restOpacity = '0.84';
    } else if (state.syncing) {
      accent = '#58d5c9';
      border = 'rgba(88, 213, 201, 0.5)';
      restOpacity = '0.88';
    }
    badgeDotEl.style.background = accent;
    badgeDotEl.style.boxShadow = 'none';
    const hovered = Boolean(badge.dataset.hovered);
    const hiddenAtRest = state.hudMode === 'hidden' ||
      (state.hudMode === 'warnings' && level === 'ok' && !state.syncing && !state.error);
    if (hiddenAtRest && !cornerNear && !hovered && !panelOpen) {
      badge.style.opacity = '0';
      badge.style.pointerEvents = 'none';
      badge.style.borderColor = border;
    } else {
      badge.style.pointerEvents = 'auto';
      badge.style.opacity = (hovered || panelOpen || (hiddenAtRest && cornerNear)) ? '0.96' : restOpacity;
      badge.style.borderColor = (hovered || panelOpen) ? 'rgba(88, 213, 201, 0.45)' : border;
    }

    if (badge.hasAttribute('title')) badge.removeAttribute('title');
  }

  window.addEventListener('online', () => {
    state.online = true;
    emitState();
    if (state.autoFullSync && !state.fullCached && !state.syncing) {
      startFullSync({ background: true }).catch(() => {});
    }
  });
  window.addEventListener('offline', () => {
    state.online = false;
    emitState();
  });

  if (window.__ssOomMetrics && typeof window.__ssOomMetrics.subscribe === 'function') {
    window.__ssOomMetrics.subscribe(() => renderHudBadge());
  } else {
    setInterval(renderHudBadge, 1000);
  }

  function networkLoading(reason, error) {
    console.warn('[offline] ' + reason + ' Continuing with network loading.', error || '');
    return null;
  }

  async function ensureWorkerControl() {
    const reg = await navigator.serviceWorker.register('./sw.js', {
      scope: './',
      updateViaCache: 'none',
    });
    // Promote any waiting SW immediately during boot (before Unity starts) so returning users
    // never stay pinned on an older SW cohort.
    function promoteWaiting(worker) {
      if (!worker) return;
      try { worker.postMessage({ type: 'SKIP_WAITING' }); } catch {}
    }
    if (reg.waiting) promoteWaiting(reg.waiting);
    try {
      reg.addEventListener('updatefound', () => {
        const inst = reg.installing;
        if (!inst) return;
        inst.addEventListener('statechange', () => {
          if (inst.state === 'installed' && !window.unityInstance) {
            promoteWaiting(reg.waiting || inst);
          }
        });
      });
      if (navigator.onLine !== false) {
        reg.update().catch(() => {});
      }
    } catch {}
    const needControllerWait = !navigator.serviceWorker.controller || Boolean(reg.waiting);
    if (needControllerWait) {
      const prevCtrl = navigator.serviceWorker.controller;
      await new Promise(resolve => {
        let timer;
        let settled = false;
        function finish() {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          navigator.serviceWorker.removeEventListener('controllerchange', onController);
          resolve();
        }
        function onController() {
          if (navigator.serviceWorker.controller && navigator.serviceWorker.controller !== prevCtrl) finish();
          else if (!prevCtrl && navigator.serviceWorker.controller) finish();
        }
        navigator.serviceWorker.addEventListener('controllerchange', onController);
        timer = setTimeout(finish, 2500);
        if (!prevCtrl && navigator.serviceWorker.controller) {
          finish();
        } else if (reg.waiting) {
          promoteWaiting(reg.waiting);
        } else if (!prevCtrl && reg.active) {
          try { reg.active.postMessage({ type: 'CLAIM_CLIENT' }); } catch { finish(); }
        }
      });
    }
    return reg;
  }

  function metaURL(scope, path) {
    return new URL('meta/' + path, scope).href;
  }

  async function checkedManifest(response, expectedVersion) {
    if (!response) return null;
    const manifest = SSOfflineCore.validateManifest(await response.json(), window.location.href);
    if (expectedVersion !== undefined && manifest.version !== expectedVersion) {
      throw new Error('Cached manifest version is inconsistent');
    }
    return manifest;
  }

  async function fetchManifestWithDeadline(url, externalSignal, deadlineMs = 8000) {
    const ctrl = new AbortController();
    const onExternalAbort = () => {
      try { ctrl.abort(externalSignal.reason); } catch { ctrl.abort(); }
    };
    if (externalSignal) {
      if (externalSignal.aborted) onExternalAbort();
      else externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
    const timer = setTimeout(() => {
      try { ctrl.abort(new DOMException('Manifest fetch timeout', 'TimeoutError')); } catch { ctrl.abort(); }
    }, deadlineMs);
    try {
      const response = await fetch(url, {
        cache: 'reload',
        redirect: 'error',
        credentials: 'same-origin',
        headers: { 'X-SS-Offline-Bypass': '1' },
        signal: ctrl.signal,
      });
      if (response.status !== 200) {
        if (response.body) await response.body.cancel().catch(() => {});
        throw new Error('Manifest HTTP status ' + response.status);
      }
      return await checkedManifest(response);
    } finally {
      clearTimeout(timer);
      if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }

  async function loadManifest(scope) {
    let networkError;
    try {
      return await fetchManifestWithDeadline('offline-manifest.json', null, 8000);
    } catch (error) {
      networkError = error;
    }

    try {
      const meta = await caches.open(META_CACHE);
      const activeResponse = await meta.match(metaURL(scope, 'active-version'));
      if (activeResponse) {
        const active = await activeResponse.json();
        if (active && typeof active.version === 'string' && VERSION.test(active.version)) {
          const manifest = await checkedManifest(
            await meta.match(metaURL(scope, 'manifests/' + active.version)),
            active.version
          );
          if (manifest) return manifest;
        }
      }
    } catch {}

    try {
      const manifestURL = new URL('offline-manifest.json', scope).href;
      for (const name of await caches.keys()) {
        const match = /^ss-offline-([a-f0-9]+)$/i.exec(name);
        if (!match) continue;
        try {
          const cache = await caches.open(name);
          const manifest = await checkedManifest(await cache.match(manifestURL), match[1]);
          if (manifest) return manifest;
        } catch {}
      }
    } catch {}

    const error = new Error('Unable to load a shell manifest from network or cache.');
    error.cause = networkError;
    throw error;
  }

  async function loadContentManifest(scope, signal) {
    try {
      const manifest = await fetchManifestWithDeadline('offline-content-manifest.json', signal || null, 8000);
      if (manifest && manifest.scope === 'engine-and-streaming-content') {
        return manifest;
      }
    } catch (err) {
      if (signal && signal.aborted) throw err;
    }

    try {
      const meta = await caches.open(META_CACHE);
      const cached = await meta.match(metaURL(scope, 'content-manifest'));
      if (cached) {
        const manifest = await checkedManifest(cached);
        if (manifest && manifest.scope === 'engine-and-streaming-content') return manifest;
      }
    } catch {}
    return null;
  }

  function postWorkerWithAck(message, ackType, expectedVersion, timeoutMs = 3000) {
    const worker = navigator.serviceWorker && navigator.serviceWorker.controller;
    if (!worker) {
      return Promise.resolve({ persisted: false, cohortChanged: false, priorServedVersion: null });
    }
    return new Promise(resolve => {
      let timer;
      let settled = false;
      function finish(result) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        navigator.serviceWorker.removeEventListener('message', onMessage);
        resolve(result);
      }
      function onMessage(event) {
        if (event.source && event.source !== worker) return;
        const data = event.data;
        if (data && data.type === ackType && data.version === expectedVersion) {
          finish({
            persisted: data.persisted === true,
            contentAddressed: data.contentAddressed === true,
            reclaimsRetiredContent: data.reclaimsRetiredContent === true,
            reason: data.reason || null,
            timedOut: false,
            cohortChanged: data.cohortChanged === true,
            priorServedVersion: data.priorServedVersion || null,
          });
        }
      }
      navigator.serviceWorker.addEventListener('message', onMessage);
      timer = setTimeout(
        () => finish({ persisted: false, reason: 'timeout', timedOut: true, cohortChanged: false, priorServedVersion: null }),
        timeoutMs
      );
      try {
        worker.postMessage(message);
      } catch {
        finish({ persisted: false, cohortChanged: false, priorServedVersion: null });
      }
    });
  }

  function renderRetryUI(onRetry) {
    let container = document.querySelector('#ss-retry-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'ss-retry-container';
      container.style.marginTop = '12px';
      container.style.textAlign = 'center';
      (document.querySelector('#ss-boot-screen') || document.querySelector('#unity-loading-bar') || document.body).appendChild(container);
    }
    container.textContent = '';
    const button = document.createElement('button');
    button.id = 'ss-retry-btn';
    button.textContent = 'Retry Shell Cache';
    Object.assign(button.style, {
      padding: '7px 14px',
      font: '12px ui-monospace, "Cascadia Code", Consolas, monospace',
      background: 'rgba(88, 213, 201, 0.16)',
      color: '#e6edf3',
      border: '1px solid rgba(88, 213, 201, 0.5)',
      borderRadius: '6px',
      cursor: 'pointer',
    });
    button.onclick = () => {
      button.disabled = true;
      container.textContent = '';
      onRetry();
    };
    container.appendChild(button);
  }

  async function inspectContentState() {
    if (!state.supported || !contentManifestRef) return state;
    const contentCache = await caches.open(CONTENT_CACHE);
    const check = await SSOfflineCore.verifyCache({
      cache: contentCache,
      entries: contentManifestRef.entries,
      baseURL: window.location.href,
      contentAddressed,
    });
    const missingPaths = new Set(check.missing.map(e => e.path));
    state.engineCached = !missingPaths.has('Build/w-pt.data.unityweb') &&
      !missingPaths.has('Build/w-pt.wasm.unityweb');
    state.contentCachedBytes = check.completedBytes;
    state.contentTotalBytes = contentManifestRef.totalBytes;
    state.contentCachedFiles = check.completedCount;
    state.contentTotalFiles = contentManifestRef.entries.length;
    recomputeTotals();
    await refreshStorageEstimate();
    emitState();
    return state;
  }

  async function ensureEnginePayloadsCached() {
    if (!state.supported || !contentManifestRef || state.online === false || syncPromise || state.paused) return;
    const engineEntries = contentManifestRef.entries.filter(
      e => e.path === 'Build/w-pt.data.unityweb' || e.path === 'Build/w-pt.wasm.unityweb'
    );
    if (!engineEntries.length) return;
    const abort = new AbortController();
    warmupAbort = abort;
    try {
      const contentCache = await caches.open(CONTENT_CACHE);
      const check = await SSOfflineCore.verifyCache({
        cache: contentCache,
        entries: engineEntries,
        baseURL: window.location.href,
        contentAddressed,
      });
      if (check.missing.length && !abort.signal.aborted && !syncPromise) {
        await SSOfflineCore.cacheAssets({
          cache: contentCache,
          entries: engineEntries,
          baseURL: window.location.href,
          contentAddressed,
          concurrency: 2,
          maxRetries: 3,
          signal: abort.signal,
        });
      }
      if (!abort.signal.aborted) await inspectContentState();
    } catch (error) {
      if (!abort.signal.aborted) {
        console.warn('[offline] Post-boot engine cache warmup deferred:', error);
      }
    } finally {
      if (warmupAbort === abort) warmupAbort = null;
    }
  }

  function startFullSync({ background = false, concurrency } = {}) {
    if (!state.supported) {
      return Promise.reject(new Error('Offline CacheStorage is not available in this browser.'));
    }
    if (syncPromise) return syncPromise;
    if (warmupAbort) {
      try { warmupAbort.abort(new DOMException('Superseded by full sync', 'AbortError')); } catch {}
      warmupAbort = null;
    }

    const abort = new AbortController();
    activeSyncAbort = abort;
    state.autoFullSync = true;
    state.paused = false;
    state.error = null;
    state.syncing = true;
    try { localStorage.setItem(AUTO_FULL_KEY, '1'); } catch {}
    emitState();

    const lanes = concurrency || (background ? 2 : (window.unityInstance ? 3 : 4));
    let currentJob = null;
    currentJob = (async () => {
      try {
        if (!await bindContentManifest(scopeHref)) throw new Error('Content manifest is unavailable.');
        if (abort.signal.aborted) {
          const abortErr = new Error('Aborted');
          abortErr.name = 'AbortError';
          throw abortErr;
        }

        await refreshStorageEstimate();
        if (Number.isFinite(state.storageQuotaBytes) && Number.isFinite(state.storageUsageBytes)) {
          const remainingNeed = Math.max(0, contentManifestRef.totalBytes - state.contentCachedBytes);
          const freeQuota = Math.max(0, state.storageQuotaBytes - state.storageUsageBytes);
          if (freeQuota < remainingNeed) {
            // Worker and other-tab writes may be newer than this page's cached byte count.
            await inspectContentState();
            const verifiedNeed = Math.max(0, contentManifestRef.totalBytes - state.contentCachedBytes);
            let refreshedQuota = Math.max(0, state.storageQuotaBytes - state.storageUsageBytes);
            if (refreshedQuota < verifiedNeed && contentReclaimAvailable && !abort.signal.aborted) {
              const version = contentManifestRef.version;
              const reclaimed = await postWorkerWithAck({type: 'PRUNE_RETIRED_CONTENT', version},
                'PRUNE_RETIRED_CONTENT_ACK', version);
              if (reclaimed.persisted) {
                await refreshStorageEstimate();
                refreshedQuota = Math.max(0, state.storageQuotaBytes - state.storageUsageBytes);
              }
            }
            if (refreshedQuota < verifiedNeed) {
              throw new Error(`Insufficient browser storage quota (${fmtBytes(refreshedQuota)} free, need ${fmtBytes(verifiedNeed)}).`);
            }
          }
        }

        const contentCache = await caches.open(CONTENT_CACHE);
        let nextProgressUpdate = 0;
        await SSOfflineCore.cacheAssets({
          cache: contentCache,
          entries: contentManifestRef.entries,
          baseURL: window.location.href,
          contentAddressed,
          concurrency: lanes,
          maxRetries: 3,
          signal: abort.signal,
          onProgress({ completedBytes, downloadedBytes, completedCount, totalCount, path }) {
            state.contentCachedBytes = completedBytes;
            state.contentCachedFiles = completedCount;
            state.contentTotalFiles = totalCount;
            state.activePath = path;
            recomputeTotals(downloadedBytes);
            // Keep polled counts current and batch HUD and tools-panel updates.
            const now = performance.now();
            if (now >= nextProgressUpdate) {
              nextProgressUpdate = now + 100;
              emitState();
            }
          },
        });
        state.activePath = null;
        await inspectContentState();
        return Object.assign({}, state);
      } catch (error) {
        const aborted = abort.signal.aborted || (error && error.name === 'AbortError');
        if (aborted) {
          state.paused = true;
          state.error = null;
        } else {
          state.error = String((error && error.message) || error || 'Offline sync failed');
          console.warn('[offline] Full content sync stopped:', error);
        }
        await inspectContentState().catch(() => {});
        if (!aborted) throw error;
        return Object.assign({}, state);
      } finally {
        if (activeSyncAbort === abort) activeSyncAbort = null;
        if (syncPromise === currentJob) {
          state.syncing = false;
          state.activePath = null;
          syncPromise = null;
        }
        emitState();
      }
    })();
    syncPromise = currentJob;
    return currentJob;
  }

  function pauseFullSync() {
    state.autoFullSync = false;
    state.paused = true;
    try { localStorage.removeItem(AUTO_FULL_KEY); } catch {}
    if (warmupAbort) {
      try { warmupAbort.abort(new DOMException('Paused by user', 'AbortError')); } catch {}
      warmupAbort = null;
    }
    if (activeSyncAbort) {
      try { activeSyncAbort.abort(new DOMException('Paused by user', 'AbortError')); } catch {}
    }
    emitState();
  }

  async function verifyAll() {
    if (!state.supported) return Object.assign({}, state);
    state.error = null;
    if (shellManifestRef) {
      const shellCache = await caches.open(`ss-offline-${shellManifestRef.version}`);
      const shellCheck = await SSOfflineCore.verifyCache({
        cache: shellCache,
        entries: shellManifestRef.entries,
        baseURL: window.location.href,
      });
      state.shellCached = shellCheck.missing.length === 0;
    }
    await inspectContentState();
    return Object.assign({}, state);
  }

  async function reloadCache({ forceShell = false } = {}) {
    if (!state.supported) {
      throw new Error('Offline CacheStorage is not available in this browser.');
    }
    if (navigator.onLine === false) {
      throw new Error('Cannot reload cache while offline.');
    }
    // Pause any active sync/warmup so cache handles never collide.
    if (warmupAbort) {
      try { warmupAbort.abort(new DOMException('Superseded by cache reload', 'AbortError')); } catch {}
      warmupAbort = null;
    }
    if (activeSyncAbort) {
      try { activeSyncAbort.abort(new DOMException('Superseded by cache reload', 'AbortError')); } catch {}
    }
    if (syncPromise) {
      try { await syncPromise; } catch {}
    }

    state.error = null;
    let swUpdated = false;
    try {
      const reg = await navigator.serviceWorker.getRegistration('./');
      if (reg) {
        await reg.update();
        swUpdated = Boolean(reg.installing || reg.waiting);
        if (!scopeHref && reg.scope) scopeHref = reg.scope;
      }
    } catch (swErr) {
      console.warn('[offline] Service worker update check warning:', swErr);
    }

    const scope = scopeHref || SSOfflineCore.pageDirectoryURL(window.location.href).href;
    scopeHref = scope;

    // 1. Fetch fresh shell manifest bypassing HTTP & SW cache
    const prevShellVersion = state.shellVersion;
    const freshShell = await fetchManifestWithDeadline('offline-manifest.json', null, 12000);
    const shellCache = await caches.open(`ss-offline-${freshShell.version}`);
    if (forceShell) {
      for (const req of await shellCache.keys()) {
        await shellCache.delete(req).catch(() => {});
      }
    }
    const shellCheck = await SSOfflineCore.verifyCache({
      cache: shellCache,
      entries: freshShell.entries,
      baseURL: window.location.href,
    });
    if (shellCheck.missing.length) {
      await SSOfflineCore.cacheAssets({
        cache: shellCache,
        entries: freshShell.entries,
        baseURL: window.location.href,
        concurrency: 4,
        maxRetries: 3,
      });
    }
    const manifestURL = new URL('offline-manifest.json', scope).href;
    await shellCache.put(new Request(manifestURL), new Response(JSON.stringify(freshShell), {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    }));
    await postWorkerWithAck(
      { type: 'PIN_RELEASE', version: freshShell.version, manifest: freshShell },
      'PIN_ACK',
      freshShell.version,
      5000
    );
    shellManifestRef = freshShell;
    state.shellVersion = freshShell.version;
    state.shellBytes = freshShell.totalBytes;
    state.shellFiles = freshShell.entries.length;
    state.shellCached = true;

    // 2. Fetch fresh content manifest, re-pin in SW, and prune retired/stale content entries
    const prevContentVersion = state.contentVersion;
    let contentChanged = false;
    try {
      const freshContent = await fetchManifestWithDeadline('offline-content-manifest.json', null, 12000);
      if (freshContent && freshContent.scope === 'engine-and-streaming-content') {
        contentBinding = null;
        await bindContentManifest(scope, Promise.resolve(freshContent));
        contentChanged = prevContentVersion !== freshContent.version;
        if (contentReclaimAvailable) {
          await postWorkerWithAck(
            { type: 'PRUNE_RETIRED_CONTENT', version: freshContent.version },
            'PRUNE_RETIRED_CONTENT_ACK',
            freshContent.version,
            5000
          );
        }
      }
    } catch (contentErr) {
      console.warn('[offline] Content manifest reload warning:', contentErr);
    }

    await inspectContentState();
    return Object.assign({}, state, {
      swUpdated,
      shellChanged: prevShellVersion !== freshShell.version,
      contentChanged,
    });
  }

  async function clearCache() {
    if (!state.supported) {
      throw new Error('Offline CacheStorage is not available in this browser.');
    }
    pauseFullSync();
    if (syncPromise) {
      try { await syncPromise; } catch {}
    }
    state.error = null;
    let deletedCaches = 0;
    const names = await caches.keys();
    for (const name of names) {
      if (name === META_CACHE || name === CONTENT_CACHE || name === 'ss-paged-bundles-v1' || /^ss-offline-[a-f0-9]+$/i.test(name)) {
        if (await caches.delete(name)) deletedCaches++;
      }
    }
    contentBinding = null;
    state.shellCached = false;
    state.engineCached = false;
    state.fullCached = false;
    state.contentCachedBytes = 0;
    state.contentCachedFiles = 0;
    recomputeTotals(0);
    await refreshStorageEstimate();
    emitState();

    // Re-bind fresh manifests in-place while online so SW stays coherent without reloading the tab.
    if (navigator.onLine !== false) {
      try {
        await reloadCache({ forceShell: false });
      } catch (e) {
        console.warn('[offline] Post-clear shell re-pin skipped:', e);
      }
    }
    return Object.assign({}, state, { deletedCaches });
  }

  function setHudMode(mode) {
    if (!['compact', 'detailed', 'warnings', 'hidden'].includes(mode)) return;
    state.hudMode = mode;
    try { localStorage.setItem(HUD_MODE_KEY, mode); } catch {}
    emitState();
  }

  window.ssOffline = {
    getState: () => Object.assign({}, state, {
      swControlling: Boolean(typeof navigator !== 'undefined' && navigator.serviceWorker && navigator.serviceWorker.controller),
      bootstrapVersion: state.shellVersion,
      mode: state.fullCached ? 'full' : (state.shellCached ? 'shell' : (state.supported ? 'online' : 'unsupported')),
    }),
    startFullSync: opts => startFullSync(opts || {}),
    pauseFullSync,
    verifyAll,
    reloadCache: opts => reloadCache(opts || {}),
    clearCache,
    setHudMode,
    subscribe(fn) {
      if (typeof fn !== 'function') return () => {};
      listeners.add(fn);
      try { fn(Object.assign({}, state)); } catch {}
      return () => listeners.delete(fn);
    },
  };

  function bindContentManifest(scope, prefetched) {
    if (contentBinding) return contentBinding;
    if (!scope) return Promise.resolve(null);
    contentBinding = (async () => {
      const manifest = await (prefetched || loadContentManifest(scope));
      if (!manifest) return null;
      const ack = await postWorkerWithAck(
        { type: 'PIN_CONTENT_MANIFEST', version: manifest.version, manifest },
        'PIN_CONTENT_ACK', manifest.version, 5000
      );
      contentAddressed = ack.persisted && ack.contentAddressed;
      contentReclaimAvailable = ack.persisted && ack.reclaimsRetiredContent;
      contentManifestRef = manifest;
      state.contentVersion = manifest.version;
      state.contentTotalBytes = manifest.totalBytes;
      state.contentTotalFiles = manifest.entries.length;
      recomputeTotals();
      emitState();
      return manifest;
    })().catch(error => {
      console.warn('[offline] Content manifest binding failed:', error);
      return null;
    }).then(manifest => {
      if (!manifest) contentBinding = null;
      return manifest;
    });
    return contentBinding;
  }

  async function initContentTierInBackground() {
    try {
      if (!contentManifestRef) return;
      await inspectContentState();

      // Wait until Unity finishes booting so background caching never competes with initial boot.
      let waited = 0;
      while (!window.unityInstance && waited < 90000) {
        await new Promise(r => setTimeout(r, 1000));
        waited += 1000;
      }
      await new Promise(r => setTimeout(r, 2500));
      await ensureEnginePayloadsCached();

      // Periodically refresh opportunistic read-through cache counts while playing.
      setInterval(() => {
        if (!state.syncing && !state.fullCached) {
          inspectContentState().catch(() => {});
        }
      }, 12000);

      if (state.autoFullSync && !state.fullCached && state.online) {
        startFullSync({ background: true }).catch(() => {});
      }
    } catch (error) {
      console.warn('[offline] Content-tier initialization warning:', error);
    }
  }

  window.ssOfflineReady = (async function init() {
    if (window.__ssZombieCohortHealing) return window.__ssZombieCohortHealing;
    try {
      const qs = new URLSearchParams(window.location.search);
      if (window.location.pathname.toLowerCase().endsWith('/local.html') ||
          qs.get('offline') === '0' || qs.get('sw') === '0') {
        return networkLoading('Offline caching disabled for this page.');
      }
    } catch {}

    updateLoadingUI('CHECKING SHELL CACHE…', 0);

    try {
      if (!('serviceWorker' in navigator) || !('caches' in window) ||
          !navigator.serviceWorker || !window.caches) {
        return networkLoading('Service Worker or CacheStorage support is unavailable.');
      }
    } catch (error) {
      return networkLoading('Browser storage or Service Worker access is restricted.', error);
    }

    let reg;
    try {
      reg = await ensureWorkerControl();
    } catch (error) {
      if (navigator.onLine !== false) {
        return networkLoading('Service Worker registration failed.', error);
      }
      updateLoadingUI('SHELL CACHE UNAVAILABLE', undefined);
      throw error;
    }

    state.supported = true;

    try {
      if (navigator.storage && navigator.storage.persist) {
        state.persistedStorage = Boolean(await navigator.storage.persist());
      }
    } catch {}

    const scope = reg.scope || SSOfflineCore.pageDirectoryURL(window.location.href).href;
    scopeHref = scope;
    const contentPrefetch = loadContentManifest(scope).catch(() => null);
    let manifest;
    try {
      manifest = await loadManifest(scope);
    } catch (error) {
      if (navigator.onLine !== false) {
        return networkLoading('No usable network or cached shell manifest is available.', error);
      }
      updateLoadingUI('SHELL MANIFEST UNAVAILABLE', undefined);
      throw error;
    }

    shellManifestRef = manifest;
    state.shellVersion = manifest.version;
    state.shellBytes = manifest.totalBytes;
    state.shellFiles = manifest.entries.length;
    await refreshStorageEstimate();

    let cache;
    try {
      cache = await caches.open(`ss-offline-${manifest.version}`);
    } catch (error) {
      if (navigator.onLine !== false) {
        return networkLoading('The shell cache cannot be opened.', error);
      }
      updateLoadingUI('SHELL CACHE UNAVAILABLE', undefined);
      throw error;
    }

    const manifestURL = new URL('offline-manifest.json', scope).href;
    while (true) {
      try {
        const check = await SSOfflineCore.verifyCache({
          cache,
          entries: manifest.entries,
          baseURL: window.location.href,
        });
        if (check.missing.length) {
          await SSOfflineCore.cacheAssets({
            cache,
            entries: manifest.entries,
            baseURL: window.location.href,
            concurrency: 4,
            maxRetries: 3,
            onProgress: ({ downloadedBytes, totalBytes }) => {
              const percent = totalBytes ? downloadedBytes / totalBytes * 100 : 100;
              const done = (downloadedBytes / 1048576).toFixed(1);
              const total = (totalBytes / 1048576).toFixed(1);
              updateLoadingUI(
                `PREPARING SHELL CACHE… ${percent.toFixed(0)}% (${done} / ${total} MB)`,
                percent
              );
            },
          });
          continue;
        }
        await cache.put(new Request(manifestURL), new Response(JSON.stringify(manifest), {
          headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
        }));
        break;
      } catch (error) {
        const errText = String((error && error.message) || error || '');
        const isIntegrityError = /SHA-256 mismatch|incorrect byte length|exceeds expected size|HTML received for a non-HTML|Invalid asset response/i.test(errText);
        if (!isIntegrityError && navigator.onLine !== false) {
          return networkLoading('Shell cache storage failed while online.', error);
        }
        console.warn('[offline] Shell caching paused or failed:', error);
        updateLoadingUI(isIntegrityError ? 'SHELL INTEGRITY CHECK FAILED' : 'SHELL CACHE PAUSED / FAILED', undefined);
        await new Promise(resolve => renderRetryUI(resolve));
      }
    }

    const pinResult = await postWorkerWithAck(
      { type: 'PIN_RELEASE', version: manifest.version, manifest },
      'PIN_ACK',
      manifest.version,
      3000
    );
    const reloadGuardKey = 'ss-offline-cohort-reload';
    if (pinResult.cohortChanged && !window.unityInstance) {
      let alreadyReloadedForVersion = false;
      try {
        alreadyReloadedForVersion = sessionStorage.getItem(reloadGuardKey) === manifest.version;
        if (!alreadyReloadedForVersion) sessionStorage.setItem(reloadGuardKey, manifest.version);
      } catch {}
      if (!alreadyReloadedForVersion) {
        updateLoadingUI('UPDATING SHELL RELEASE — RELOADING…', 100);
        try { window.__ssAllowUnload = true; } catch (_) {}
        window.location.reload();
        return await new Promise(() => {});
      }
    }
    try { sessionStorage.removeItem(reloadGuardKey); } catch {}
    if (!pinResult.persisted) {
      console.warn('[offline] Shell files are cached, but durable worker pinning was not confirmed.');
      if (navigator.onLine !== false && pinResult.reason === 'incomplete-or-unverified-shell') {
        try { await caches.delete(`ss-offline-${manifest.version}`); } catch {}
      }
    }

    state.shellCached = true;
    recomputeTotals();
    emitState();
    await bindContentManifest(scope, contentPrefetch);
    initContentTierInBackground();
    updateLoadingUI('SHELL CACHED — LAUNCHING…', 100);
    return manifest;
  })();
})();
