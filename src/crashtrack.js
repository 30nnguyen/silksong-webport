// crashtrack.js v4 — Persistent crash/OOM/GPU/scene/network telemetry,
// native WASM dlmalloc + MEMFS total-RAM estimator, automatic root-cause classifier,
// persistent last-crash archive, and 1-click prefilled GitHub bug reporting.
(function () {
  "use strict";

  if (window.__ssCrashtrackInstalled) return;
  window.__ssCrashtrackInstalled = true;

  const VERSION = "v5-1018";
  const HEAP_MAX = 4278190080; // 4080.0 MiB hard ceiling in w-pt.framework.js.unityweb
  const WASM_TRANSITION_RESERVE = 256 * 1048576; // 256 MiB contiguous spike reserve (Bell Beast / area swaps)
  const JS_HEAP_RESERVE = 128 * 1048576;
  const GL_2GB_LIMIT = 2147483648;
  const KEY = "ss_crashtrack_v2";
  const LAST_CRASH_KEY = "ss_last_crash_v1";
  const OWNER_LOCK_PREFIX = KEY + ":active:";
  const GITHUB_REPO = "https://github.com/30nnguyen/silksong-webport";
  const ISSUES_BASE = GITHUB_REPO + "/issues/new";
  const ISSUES_CHOOSE = ISSUES_BASE + "/choose";
  const MAX_ISSUE_URL_LEN = 6200;

  const RING = 300;
  const HIRES_RING = 120;
  const EVENT_RING = 120;
  const ERROR_RING = 40;
  const NET_ERROR_RING = 25;
  const SCENE_RING = 30;
  const SAVE_EVENT_RING = 32;
  const SAVE_EVERY_MS = 1000;
  const SAVE_WINDOW_MS = 1500;
  const LAST_CRASH_AUTO_ATTACH_MS = 2 * 60 * 60 * 1000; // 2 hours

  // Pinned Stage-954 Build/w-pt.wasm.unityweb static addresses (verified dynamically before use):
  const ADDR_SBRK = 8472564;
  const ADDR_DLMALLOC_DVSIZE = 10109112;
  const ADDR_DLMALLOC_TOPSIZE = 10109116;
  const ADDR_DLMALLOC_TOP = 10109128;
  const ADDR_DLMALLOC_TREEBINS = 10109408;
  const ADDR_DLMALLOC_FOOTPRINT = 10109536;
  const ADDR_UNITY_MEMMGR = 10430724;
  const ADDR_BOEHM_HEAP = 10463492;
  const ADDR_BOEHM_FREE = 10463508;
  const SLOT_UNITY_UNUSED_RESERVED = 22158;
  const SLOT_UNITY_TOTAL_RESERVED = 22159;
  const MIN_VALID_SBRK = 11572960;

  const NOISE_RE = /FMOD returns error code \d+|Cannot create FMOD::Sound instance|Trying to get length of sound which is not loaded yet|SendMessage:\s.*not found|Only custom filters can be played|Converting Vertex Colors from Color32|MenuButton missing flashEffect|Couldn't find a Game Manager|Manual synchronization of Unity Application\.persistentDataPath|Config option "(?:companyName|productName)" is missing/i;
  const WARN_INTEREST_RE = /CRC Mismatch|Failed to load|WebGPU.*(?:error|fail|lost)|WebGL.*(?:error|fail|lost)|device lost|context lost|Out of memory|abort\(|Invalid UnityFS|Exception|offline.*fail|QuotaExceeded|Cannot enlarge/i;
  const FATAL_TEXT_RE = /Cannot enlarge memory|Out of memory|memory access out of bounds|RuntimeError:|unreachable|Aborted\(|WebAssembly\.Memory\.grow|GPUDevice.*lost|Device lost|webglcontextlost/i;
  const ASSET_URL_RE = /StreamingAssets\/|Build\/|\.(?:wasm|data|bundle|webm|unityweb)(?:\?|$)|offline-manifest\.json/i;

  function mb(bytes) { return Math.round((bytes / 1048576) * 10) / 10; }
  function pct1(num, den) { return den > 0 ? Math.round((num / den) * 1000) / 10 : 0; }
  function now() { return Math.round(performance.now()); }
  function shortUrl(u) {
    try {
      const s = String(u || "");
      const q = s.indexOf("?");
      const clean = q >= 0 ? s.slice(0, q) : s;
      const parts = clean.split("/");
      if (parts.length >= 2) return parts.slice(-2).join("/").slice(0, 140);
      return clean.slice(0, 140);
    } catch (_) {
      return String(u || "").slice(0, 140);
    }
  }
  function sanitizeStack(stack) {
    if (!stack) return "";
    return String(stack).split("\n").slice(0, 4).map(function (line) {
      return line.trim().replace(/https?:\/\/[^/\s]+/g, "").slice(0, 180);
    }).join(" | ");
  }
  function parseOsLabel(ua) {
    const s = String(ua || "");
    if (/CrOS/i.test(s)) {
      const arch = /aarch64|arm/i.test(s) ? "ARM" : "x86_64";
      return "ChromeOS (" + arch + ")";
    }
    if (/Windows NT 10/i.test(s)) return "Windows 10/11";
    if (/Windows/i.test(s)) return "Windows";
    if (/Mac OS X/i.test(s)) return "macOS";
    if (/Android/i.test(s)) return "Android";
    if (/iPhone|iPad/i.test(s)) return "iOS";
    if (/Linux/i.test(s)) return "Linux";
    return "Unknown OS";
  }
  function mapRendererDropdown(ua, backend) {
    const s = String(ua || "");
    const b = String(backend || "");
    const isGpu = b === "WebGPU";
    if (/Edg\//i.test(s)) return isGpu ? "Microsoft Edge (WebGPU)" : "Microsoft Edge (WebGL 2)";
    if (/Firefox\//i.test(s)) return "Firefox (WebGL 2)";
    if (/Safari\//i.test(s) && !/Chrome|Chromium|Edg|OPR/i.test(s)) return "Safari";
    if (/OPR\/|Brave|Vivaldi/i.test(s)) return "Brave / Opera / Arc / Other Chromium";
    if (/Chrome|Chromium/i.test(s)) return isGpu ? "Chrome / Chromium (WebGPU)" : "Chrome / Chromium (WebGL 2)";
    return "Other (mention below)";
  }

  let store = null;
  try { store = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (_) { store = null; }
  let savedLastCrash = null;
  try { savedLastCrash = JSON.parse(localStorage.getItem(LAST_CRASH_KEY) || "null"); } catch (_) { savedLastCrash = null; }

  const fresh = {
    version: VERSION,
    startedAtIso: new Date().toISOString(),
    startedEpochMs: Date.now(),
    origin: (typeof location !== "undefined" && location.origin) || "",
    href: (typeof location !== "undefined" && (location.origin + location.pathname)) || "",
    isIframe: (function () { try { return window.self !== window.top; } catch (_) { return true; } })(),
    ua: navigator.userAgent,
    osLabel: parseOsLabel(navigator.userAgent),
    deviceMemoryGB: navigator.deviceMemory || null,
    cores: navigator.hardwareConcurrency || null,
    screen: (typeof screen !== "undefined") ? (screen.width + "x" + screen.height) : null,
    nativeDpr: window.devicePixelRatio || 1,
    renderScale: null,
    canvasSize: null,
    heapMaxMB: mb(HEAP_MAX),
    build: { bootstrap: null, content: null, offlineMode: null, cached: null, total: null, sw: null, assetTier: null, assetFailovers: 0, assetFailReason: null, storageCaps: null, gfxReason: null, s3tc: null },
    gpu: {
      backend: "unknown",
      vendor: null,
      architecture: null,
      device: null,
      description: null,
      renderer: null,
      isFallback: null,
      maxBufferMB: null,
      deviceLost: null,
      webglLost: null,
      uncapturedCount: 0,
      oomErrorCount: 0,
      liveTexMB: 0,
      peakTexMB: 0,
      liveTexCount: 0,
      liveBufMB: 0,
    },
    bootPhase: "init",
    visibility: (typeof document !== "undefined" && document.visibilityState) || "visible",
    frozenCount: 0,
    maxForegroundStallMs: 0,
    lastStallT: 0,
    lastScene: null,
    prevScene: null,
    gameState: -1,
    inMenu: true,
    profileId: 0,
    sceneTrail: [],
    lastFetch: null,
    memfs: { totalMB: 0, peakMB: 0, bundles: 0, inFlight: [], failed: 0, errors: [] },
    sceneArchive: { state: null, mb: 0 },
    samples: [],
    hires: [],
    saveEvents: [],
    events: [],
    errors: [],
    netErrors: [],
    peakMB: 0,
    peakEstTotalMB: 0,
    minOomLeftPct: null,
    minMaxSpanMB: null,
    fatal: null,
    endedReason: null,
    endedEpochMs: null,
    sessionId: Math.random().toString(36).slice(2) + "-" + Date.now(),
  };

  let priorCrash = null;
  if (store && (store.endedReason == null || store.fatal) &&
      ((store.samples || []).length > 0 || (store.errors || []).length > 0 || store.fatal)) {
    priorCrash = store;
  }

  const S = fresh;
  const locks = navigator.locks;
  let releaseOwnerLock = null;
  let ownerGeneration = 0;
  let peakHeap = 0;
  let minOomLeftPct = null;
  let lastSave = 0;
  let curFps = 0;
  let lastOomSnapshot = null;
  let liveCrashShown = false;
  let liveCrashTimer = null;
  let inConsoleHook = false;

  function acquireOwnerLock() {
    if (!locks || releaseOwnerLock) return;
    const generation = ++ownerGeneration;
    locks.request(OWNER_LOCK_PREFIX + S.sessionId, function () {
      if (generation !== ownerGeneration || S.endedReason) return;
      return new Promise(function (resolve) { releaseOwnerLock = resolve; });
    }).catch(function () {});
  }

  function releaseOwner() {
    ownerGeneration++;
    if (!releaseOwnerLock) return;
    const release = releaseOwnerLock;
    releaseOwnerLock = null;
    release();
  }

  function getUnityModule() {
    try {
      return (window.unityInstance && window.unityInstance.Module) || window.Module || null;
    } catch (_) {
      return null;
    }
  }

  function getLinearBuffer(module) {
    try {
      if (!module) return null;
      if (module.wasmMemory && module.wasmMemory.buffer && module.wasmMemory.buffer.byteLength > 0) {
        return module.wasmMemory.buffer;
      }
      if (module.HEAPU8 && module.HEAPU8.buffer && module.HEAPU8.buffer.byteLength > 0) {
        return module.HEAPU8.buffer;
      }
    } catch (_) {}
    return null;
  }

  function moduleHeap() {
    const buf = getLinearBuffer(getUnityModule());
    return buf ? buf.byteLength : 0;
  }

  function persistToKey(storageKey, obj) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(obj));
      return true;
    } catch (_) {
      // Trim oldest samples/hires if localStorage is tight and retry once.
      try {
        const trimmed = Object.assign({}, obj, {
          samples: (obj.samples || []).slice(-60),
          hires: (obj.hires || []).slice(-30),
          events: (obj.events || []).slice(-50),
        });
        localStorage.setItem(storageKey, JSON.stringify(trimmed));
        return true;
      } catch (_2) {
        return false;
      }
    }
  }

  function persist() {
    S.ownerTracked = releaseOwnerLock !== null;
    S.peakMB = mb(peakHeap);
    S.minOomLeftPct = minOomLeftPct;
    if (S.samples.length > RING) S.samples.splice(0, S.samples.length - RING);
    if (S.hires.length > HIRES_RING) S.hires.splice(0, S.hires.length - HIRES_RING);
    if (S.events.length > EVENT_RING) S.events.splice(0, S.events.length - EVENT_RING);
    if (S.errors.length > ERROR_RING) S.errors.splice(0, S.errors.length - ERROR_RING);
    if (S.netErrors.length > NET_ERROR_RING) S.netErrors.splice(0, S.netErrors.length - NET_ERROR_RING);
    if (S.sceneTrail.length > SCENE_RING) S.sceneTrail.splice(0, S.sceneTrail.length - SCENE_RING);
    if (S.saveEvents.length > SAVE_EVENT_RING) S.saveEvents.splice(0, S.saveEvents.length - SAVE_EVENT_RING);
    persistToKey(KEY, S);
  }

  function logEvent(kind, message) {
    const msgStr = String(message == null ? "" : message).slice(0, 420);
    const prev = S.events[S.events.length - 1];
    if (prev && prev.kind === kind && prev.msg === msgStr) {
      prev.count = (prev.count || 1) + 1;
      prev.lastT = now();
      return;
    }
    S.events.push({ t: now(), kind: kind, msg: msgStr });
    if (S.events.length > EVENT_RING) S.events.splice(0, S.events.length - EVENT_RING);
    persist();
  }

  function logError(kind, message, stack) {
    const msgStr = String(message == null ? "" : message).slice(0, 480);
    const stStr = stack ? sanitizeStack(stack) : "";
    const prev = S.errors[S.errors.length - 1];
    if (prev && prev.kind === kind && prev.msg === msgStr) {
      prev.count = (prev.count || 1) + 1;
      prev.lastT = now();
      return;
    }
    const entry = { t: now(), kind: kind, msg: msgStr, scene: S.lastScene || S.bootPhase };
    if (stStr) entry.stack = stStr;
    S.errors.push(entry);
    if (S.errors.length > ERROR_RING) S.errors.splice(0, S.errors.length - ERROR_RING);
    persist();
  }

  function recordFatal(kind, message, extra) {
    const msgStr = String(message == null ? "" : message).slice(0, 500);
    if (!S.fatal) {
      S.fatal = {
        kind: kind,
        msg: msgStr,
        scene: S.lastScene || S.bootPhase,
        t: now(),
        epochMs: Date.now(),
        extra: extra || null,
      };
    }
    S.endedEpochMs = Date.now();
    logError(kind, msgStr, extra && extra.stack);
    try { sampleOomMetrics(false); } catch (_) {}
    persist();
    savedLastCrash = JSON.parse(JSON.stringify(S));
    persistToKey(LAST_CRASH_KEY, savedLastCrash);

    if (!liveCrashShown && !liveCrashTimer) {
      liveCrashTimer = setTimeout(function () {
        liveCrashTimer = null;
        if (liveCrashShown || S.endedReason) return;
        liveCrashShown = true;
        try {
          if (document.body) showCrashBanner(S, false);
        } catch (_) {}
      }, 350);
    }
  }

  // ---- 1. WebGPU & WebGL GPU / Device-Lost Instrumentation ----
  (function installGpuHooks() {
    const observedAdapters = typeof WeakSet === "function" ? new WeakSet() : null;

    function captureAdapterInfo(info) {
      if (!info) return;
      if (info.vendor) S.gpu.vendor = String(info.vendor).slice(0, 80);
      if (info.architecture) S.gpu.architecture = String(info.architecture).slice(0, 80);
      if (info.device) S.gpu.device = String(info.device).slice(0, 100);
      if (info.description) S.gpu.description = String(info.description).slice(0, 140);
      persist();
    }

    let liveGpuTexBytes = 0;
    let peakGpuTexBytes = 0;
    let liveGpuTexCount = 0;
    let liveGpuBufBytes = 0;

    function glInternalFormatBpp(fmt, type) {
      // Compressed formats (BC/DXT, ETC2, ASTC)
      if (fmt === 0x83F0 || fmt === 0x83F1 || fmt === 0x8C4C || fmt === 0x8C4D || fmt === 0x8DBB || fmt === 0x8DBC || fmt === 0x9274 || fmt === 0x9275) return 0.5;
      if (fmt === 0x83F2 || fmt === 0x83F3 || fmt === 0x8C4E || fmt === 0x8C4F || fmt === 0x8DBD || fmt === 0x8DBE || fmt === 0x8E8C || fmt === 0x8E8D || fmt === 0x8E8E || fmt === 0x8E8F || fmt === 0x9278 || fmt === 0x9279 || fmt === 0x93B0 || fmt === 0x93D0) return 1;
      if (fmt === 0x93B4 || fmt === 0x93D4) return 0.45;
      if (fmt === 0x93B7 || fmt === 0x93D7) return 0.25;
      // Uncompressed / depth / float formats
      if (fmt === 0x8814 || fmt === 0x8D70 || fmt === 0x8D82) return 16; // RGBA32F / RGBA32UI / RGBA32I
      if (fmt === 0x8815) return 12; // RGB32F
      if (fmt === 0x881A || fmt === 0x8D76 || fmt === 0x8D88 || fmt === 0x8230) return 8; // RGBA16F / RG32F
      if (fmt === 0x881B) return 6; // RGB16F
      if (fmt === 0x8229 || fmt === 0x1903 || fmt === 0x1906 || fmt === 0x1909) return 1; // R8 / RED / ALPHA / LUMINANCE
      if (fmt === 0x822B || fmt === 0x822D || fmt === 0x8056 || fmt === 0x8057 || fmt === 0x8D62 || fmt === 0x81A5 || fmt === 0x190A) return 2; // RG8 / R16F / RGBA4 / RGB5_A1 / RGB565 / DEPTH16
      if (fmt === 0x1907 || fmt === 0x8051) return 3; // RGB / RGB8
      if (type === 0x1406) return 16; // FLOAT
      if (type === 0x140B || type === 0x8D61) return 8; // HALF_FLOAT
      if (type === 0x8033 || type === 0x8034 || type === 0x8363) return 2; // UNSIGNED_SHORT_*
      return 4; // RGBA8 / SRGB8_ALPHA8 / DEPTH24_STENCIL8 / R32F / RG16F
    }

    function hookWebGL2Memory(gl) {
      if (!gl || gl.__ssGlMemTracked) return;
      gl.__ssGlMemTracked = true;
      try {
        S.build.s3tc = Boolean(gl.getExtension("WEBGL_compressed_texture_s3tc") || gl.getExtension("WEBGL_compressed_texture_s3tc_srgb"));
      } catch (_) {}
      const texSizes = typeof WeakMap === "function" ? new WeakMap() : null;
      const rbSizes = typeof WeakMap === "function" ? new WeakMap() : null;
      if (!texSizes || !rbSizes) return;

      function setTexBytes(tex, bytes) {
        if (!tex) return;
        const prev = texSizes.get(tex) || 0;
        const next = Math.max(0, Math.round(bytes || 0));
        if (prev === next) return;
        if (prev === 0 && next > 0) liveGpuTexCount++;
        else if (prev > 0 && next === 0) liveGpuTexCount = Math.max(0, liveGpuTexCount - 1);
        texSizes.set(tex, next);
        liveGpuTexBytes = Math.max(0, liveGpuTexBytes - prev + next);
        if (liveGpuTexBytes > peakGpuTexBytes) peakGpuTexBytes = liveGpuTexBytes;
        syncGpuMemStats();
      }
      function setRbBytes(rb, bytes) {
        if (!rb) return;
        const prev = rbSizes.get(rb) || 0;
        const next = Math.max(0, Math.round(bytes || 0));
        if (prev === next) return;
        rbSizes.set(rb, next);
        liveGpuTexBytes = Math.max(0, liveGpuTexBytes - prev + next);
        if (liveGpuTexBytes > peakGpuTexBytes) peakGpuTexBytes = liveGpuTexBytes;
        syncGpuMemStats();
      }
      function boundTex(target) {
        try {
          if (target === gl.TEXTURE_2D || (target >= gl.TEXTURE_CUBE_MAP_POSITIVE_X && target <= gl.TEXTURE_CUBE_MAP_NEGATIVE_Z)) {
            return gl.getParameter(target === gl.TEXTURE_2D ? gl.TEXTURE_BINDING_2D : gl.TEXTURE_BINDING_CUBE_MAP);
          }
          if (target === gl.TEXTURE_2D_ARRAY) return gl.getParameter(gl.TEXTURE_BINDING_2D_ARRAY);
          if (target === gl.TEXTURE_3D) return gl.getParameter(gl.TEXTURE_BINDING_3D);
        } catch (_) {}
        return null;
      }

      if (typeof gl.texStorage2D === "function") {
        const origTS2 = gl.texStorage2D.bind(gl);
        gl.texStorage2D = function (target, levels, internalformat, width, height) {
          const r = origTS2.apply(gl, arguments);
          try {
            const t = boundTex(target);
            const faces = target === gl.TEXTURE_CUBE_MAP ? 6 : 1;
            const mips = levels > 1 ? 1.33 : 1;
            setTexBytes(t, (width || 0) * (height || 0) * faces * glInternalFormatBpp(internalformat, 0) * mips);
          } catch (_) {}
          return r;
        };
      }
      if (typeof gl.texStorage3D === "function") {
        const origTS3 = gl.texStorage3D.bind(gl);
        gl.texStorage3D = function (target, levels, internalformat, width, height, depth) {
          const r = origTS3.apply(gl, arguments);
          try {
            const t = boundTex(target);
            const mips = levels > 1 ? 1.33 : 1;
            setTexBytes(t, (width || 0) * (height || 0) * (depth || 1) * glInternalFormatBpp(internalformat, 0) * mips);
          } catch (_) {}
          return r;
        };
      }
      if (typeof gl.texImage2D === "function") {
        const origTI2 = gl.texImage2D.bind(gl);
        gl.texImage2D = function (target, level, internalformat) {
          const r = origTI2.apply(gl, arguments);
          try {
            if (level === 0) {
              const t = boundTex(target);
              let w = 0, h = 0, type = 0;
              if (arguments.length >= 9) {
                w = Number(arguments[3]) || 0;
                h = Number(arguments[4]) || 0;
                type = Number(arguments[7]) || 0;
              } else if (arguments.length >= 6 && arguments[5]) {
                const src = arguments[5];
                w = src.videoWidth || src.naturalWidth || src.width || 0;
                h = src.videoHeight || src.naturalHeight || src.height || 0;
                type = Number(arguments[4]) || 0;
              }
              if (w > 0 && h > 0) {
                const faces = (target >= gl.TEXTURE_CUBE_MAP_POSITIVE_X && target <= gl.TEXTURE_CUBE_MAP_NEGATIVE_Z) ? 6 : 1;
                setTexBytes(t, w * h * faces * glInternalFormatBpp(internalformat, type));
              }
            }
          } catch (_) {}
          return r;
        };
      }
      if (typeof gl.compressedTexImage2D === "function") {
        const origCTI2 = gl.compressedTexImage2D.bind(gl);
        gl.compressedTexImage2D = function (target, level, internalformat, width, height, border, dataOrLen) {
          const r = origCTI2.apply(gl, arguments);
          try {
            if (level === 0) {
              const t = boundTex(target);
              const bytes = (dataOrLen && dataOrLen.byteLength)
                ? dataOrLen.byteLength
                : ((width || 0) * (height || 0) * glInternalFormatBpp(internalformat, 0));
              const faces = (target >= gl.TEXTURE_CUBE_MAP_POSITIVE_X && target <= gl.TEXTURE_CUBE_MAP_NEGATIVE_Z) ? 6 : 1;
              setTexBytes(t, bytes * faces);
            }
          } catch (_) {}
          return r;
        };
      }
      if (typeof gl.generateMipmap === "function") {
        const origGM = gl.generateMipmap.bind(gl);
        gl.generateMipmap = function (target) {
          const r = origGM.apply(gl, arguments);
          try {
            const t = boundTex(target);
            const cur = t ? (texSizes.get(t) || 0) : 0;
            if (cur > 0 && !t.__ssHasMipCount) {
              t.__ssHasMipCount = true;
              setTexBytes(t, cur * 1.33);
            }
          } catch (_) {}
          return r;
        };
      }
      if (typeof gl.deleteTexture === "function") {
        const origDT = gl.deleteTexture.bind(gl);
        gl.deleteTexture = function (tex) {
          try { setTexBytes(tex, 0); } catch (_) {}
          return origDT.apply(gl, arguments);
        };
      }
      if (typeof gl.renderbufferStorage === "function") {
        const origRBS = gl.renderbufferStorage.bind(gl);
        gl.renderbufferStorage = function (target, internalformat, width, height) {
          const r = origRBS.apply(gl, arguments);
          try {
            const rb = gl.getParameter(gl.RENDERBUFFER_BINDING);
            setRbBytes(rb, (width || 0) * (height || 0) * glInternalFormatBpp(internalformat, 0));
          } catch (_) {}
          return r;
        };
      }
      if (typeof gl.renderbufferStorageMultisample === "function") {
        const origRBSM = gl.renderbufferStorageMultisample.bind(gl);
        gl.renderbufferStorageMultisample = function (target, samples, internalformat, width, height) {
          const r = origRBSM.apply(gl, arguments);
          try {
            const rb = gl.getParameter(gl.RENDERBUFFER_BINDING);
            setRbBytes(rb, Math.max(1, samples || 1) * (width || 0) * (height || 0) * glInternalFormatBpp(internalformat, 0));
          } catch (_) {}
          return r;
        };
      }
      if (typeof gl.deleteRenderbuffer === "function") {
        const origDRB = gl.deleteRenderbuffer.bind(gl);
        gl.deleteRenderbuffer = function (rb) {
          try { setRbBytes(rb, 0); } catch (_) {}
          return origDRB.apply(gl, arguments);
        };
      }
    }

    function texBpp(fmt) {
      if (!fmt) return 4;
      const f = String(fmt).toLowerCase();
      if (f.startsWith("bc1") || f.startsWith("bc4") || f.startsWith("etc2-rgb8") || f.startsWith("eac-r11")) return 0.5;
      if (f.startsWith("bc2") || f.startsWith("bc3") || f.startsWith("bc5") || f.startsWith("bc6") || f.startsWith("bc7") || f.startsWith("etc2-rgba") || f.startsWith("astc-4x4")) return 1;
      if (f.includes("astc-6x6")) return 0.45;
      if (f.includes("astc-8x8")) return 0.25;
      if (f.includes("rgba16")) return 8;
      if (f.includes("rgba32")) return 16;
      if (f.includes("r8")) return 1;
      if (f.includes("rg8") || f.includes("r16")) return 2;
      return 4;
    }

    function syncGpuMemStats() {
      S.gpu.liveTexMB = mb(liveGpuTexBytes);
      S.gpu.peakTexMB = mb(peakGpuTexBytes);
      S.gpu.liveTexCount = liveGpuTexCount;
      S.gpu.liveBufMB = mb(liveGpuBufBytes);
    }

    function observeDevice(device) {
      if (!device) return;
      try {
        if (device.limits && Number.isFinite(device.limits.maxBufferSize)) {
          S.gpu.maxBufferMB = mb(device.limits.maxBufferSize);
        }
      } catch (_) {}
      try {
        if (typeof device.createTexture === "function" && !device.__ssTexTracked) {
          device.__ssTexTracked = true;
          const origCT = device.createTexture.bind(device);
          device.createTexture = function (desc) {
            const tex = origCT.apply(device, arguments);
            try {
              let w = 1, h = 1, d = 1;
              if (desc && desc.size) {
                if (Array.isArray(desc.size)) { w = desc.size[0] || 1; h = desc.size[1] || 1; d = desc.size[2] || 1; }
                else { w = desc.size.width || 1; h = desc.size.height || 1; d = desc.size.depthOrArrayLayers || 1; }
              }
              const mips = (desc && desc.mipLevelCount > 1) ? 1.33 : 1;
              const sz = Math.round(w * h * d * texBpp(desc && desc.format) * mips);
              let alive = true;
              liveGpuTexBytes += sz;
              liveGpuTexCount++;
              if (liveGpuTexBytes > peakGpuTexBytes) peakGpuTexBytes = liveGpuTexBytes;
              syncGpuMemStats();
              if (tex && typeof tex.destroy === "function") {
                const origTD = tex.destroy.bind(tex);
                tex.destroy = function () {
                  if (alive) {
                    alive = false;
                    liveGpuTexBytes = Math.max(0, liveGpuTexBytes - sz);
                    liveGpuTexCount = Math.max(0, liveGpuTexCount - 1);
                    syncGpuMemStats();
                  }
                  return origTD();
                };
              }
            } catch (_) {}
            return tex;
          };
        }
        if (typeof device.createBuffer === "function" && !device.__ssBufTracked) {
          device.__ssBufTracked = true;
          const origCB = device.createBuffer.bind(device);
          device.createBuffer = function (desc) {
            const bufObj = origCB.apply(device, arguments);
            try {
              const sz = (desc && Number(desc.size)) || 0;
              let alive = true;
              liveGpuBufBytes += sz;
              syncGpuMemStats();
              if (bufObj && typeof bufObj.destroy === "function") {
                const origBD = bufObj.destroy.bind(bufObj);
                bufObj.destroy = function () {
                  if (alive) {
                    alive = false;
                    liveGpuBufBytes = Math.max(0, liveGpuBufBytes - sz);
                    syncGpuMemStats();
                  }
                  return origBD();
                };
              }
            } catch (_) {}
            return bufObj;
          };
        }
      } catch (_) {}
      try {
        if (typeof device.addEventListener === "function") {
          device.addEventListener("uncapturederror", function (ev) {
            S.gpu.uncapturedCount = (S.gpu.uncapturedCount || 0) + 1;
            const err = ev && ev.error;
            const name = (err && err.constructor && err.constructor.name) || "GPUError";
            const emsg = (err && err.message) || String(err || "uncaptured WebGPU error");
            if (/out-of-memory|OutOfMemory/i.test(name + " " + emsg)) {
              S.gpu.oomErrorCount = (S.gpu.oomErrorCount || 0) + 1;
            }
            if (S.gpu.uncapturedCount <= 15) {
              logError("gpu:uncaptured", name + ": " + emsg);
            }
          });
        }
      } catch (_) {}
      try {
        if (device.lost && typeof device.lost.then === "function") {
          device.lost.then(function (info) {
            const reason = (info && info.reason) || "unknown";
            const lmsg = (info && info.message) || "";
            S.gpu.deviceLost = { t: now(), reason: reason, msg: String(lmsg).slice(0, 300) };
            logEvent("gpu:device_lost", "reason=" + reason + (lmsg ? " msg=" + lmsg : ""));
            if (!S.endedReason && reason !== "destroyed") {
              let explicitWebgpu = false;
              try {
                const qs = new URLSearchParams(window.location.search);
                explicitWebgpu = qs.get("webgpu") === "1" || localStorage.getItem("ss_gfx_backend") === "webgpu";
                if (!explicitWebgpu) localStorage.setItem("ss_webgpu_fallback", "gpu_lost");
              } catch (_) {}
              const isBooting = !S.lastScene && S.bootPhase !== "running";
              let alreadyReloaded = false;
              try { alreadyReloaded = sessionStorage.getItem("ss_webgl2_autoreload") === "1"; } catch (_) {}
              if (!explicitWebgpu && isBooting && !alreadyReloaded) {
                try { sessionStorage.setItem("ss_webgl2_autoreload", "1"); } catch (_) {}
                S.endedReason = "AUTO_WEBGL2_FALLBACK";
                releaseOwner();
                try { localStorage.removeItem(KEY); } catch (_) {}
                try {
                  const lt = document.getElementById("loading-text");
                  if (lt) lt.textContent = "GPU lost on WebGPU — switching to WebGL 2.0…";
                } catch (_) {}
                setTimeout(function () {
                  try { window.__ssAllowUnload = true; } catch (_) {}
                  try { window.location.reload(); } catch (_) {}
                }, 600);
                return;
              }
              recordFatal("GPU_WEBGPU_DEVICE_LOST", "WebGPU device lost (" + reason + ")" + (lmsg ? ": " + lmsg : ""), { reason: reason });
            } else {
              persist();
            }
          }).catch(function () {});
        }
      } catch (_) {}
    }

    function observeAdapter(adapter) {
      if (!adapter) return;
      if (observedAdapters) {
        if (observedAdapters.has(adapter)) return;
        observedAdapters.add(adapter);
      }
      S.gpu.backend = "WebGPU";
      try {
        if (typeof adapter.isFallbackAdapter === "boolean") S.gpu.isFallback = adapter.isFallbackAdapter;
        if (adapter.info) captureAdapterInfo(adapter.info);
        else if (typeof adapter.requestAdapterInfo === "function") {
          Promise.resolve(adapter.requestAdapterInfo()).then(captureAdapterInfo).catch(function () {});
        }
      } catch (_) {}

      if (typeof adapter.requestDevice === "function") {
        const origReqDev = adapter.requestDevice.bind(adapter);
        try {
          adapter.requestDevice = function () {
            const p = origReqDev.apply(adapter, arguments);
            if (p && typeof p.then === "function") {
              return p.then(function (dev) {
                try { observeDevice(dev); } catch (_) {}
                return dev;
              }, function (err) {
                logError("gpu:device_req_err", err && err.message ? err.message : String(err));
                throw err;
              });
            }
            return p;
          };
        } catch (_) {}
      }
      persist();
    }

    try {
      if (navigator.gpu && typeof navigator.gpu.requestAdapter === "function") {
        const origReqAdapter = navigator.gpu.requestAdapter.bind(navigator.gpu);
        navigator.gpu.requestAdapter = function () {
          const p = origReqAdapter.apply(navigator.gpu, arguments);
          if (p && typeof p.then === "function") {
            return p.then(function (adapter) {
              try { observeAdapter(adapter); } catch (_) {}
              return adapter;
            }, function (err) {
              logError("gpu:adapter_req_err", err && err.message ? err.message : String(err));
              throw err;
            });
          }
          return p;
        };
      }
    } catch (_) {}

    try {
      if (typeof HTMLCanvasElement !== "undefined" && HTMLCanvasElement.prototype &&
          typeof HTMLCanvasElement.prototype.getContext === "function") {
        const origGetContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type) {
          const ctx = origGetContext.apply(this, arguments);
          try {
            const kind = String(type || "").toLowerCase();
            if (ctx && (this.id === "unity-canvas" || S.gpu.backend === "unknown")) {
              if (kind === "webgpu") {
                S.gpu.backend = "WebGPU";
              } else if (kind === "webgl2" || kind === "webgl" || kind === "experimental-webgl") {
                if (S.gpu.backend === "unknown") {
                  S.gpu.backend = kind === "webgl2" ? "WebGL 2" : "WebGL 1";
                }
                if (!S.gpu.renderer && typeof ctx.getExtension === "function") {
                  const dbg = ctx.getExtension("WEBGL_debug_renderer_info");
                  if (dbg) {
                    const r = ctx.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
                    const v = ctx.getParameter(dbg.UNMASKED_VENDOR_WEBGL);
                    if (r) S.gpu.renderer = String(r).slice(0, 140);
                    if (v && !S.gpu.vendor) S.gpu.vendor = String(v).slice(0, 80);
                  } else {
                    const r2 = ctx.getParameter(ctx.RENDERER);
                    if (r2) S.gpu.renderer = String(r2).slice(0, 140);
                  }
                }
                if (this.id === "unity-canvas") {
                  hookWebGL2Memory(ctx);
                }
                if (this.id === "unity-canvas" && !this.__ssGlLostHooked) {
                  this.__ssGlLostHooked = true;
                  this.addEventListener("webglcontextlost", function (ev) {
                    S.gpu.webglLost = { t: now(), status: (ev && ev.statusMessage) || "lost" };
                    logEvent("gpu:webgl_lost", S.gpu.webglLost.status);
                    setTimeout(function () {
                      if (S.gpu.webglLost && !S.gpu.webglLost.restored && !S.endedReason) {
                        recordFatal("GPU_WEBGL_CONTEXT_LOST", "WebGL context lost and did not restore", null);
                      }
                    }, 2500);
                  });
                  this.addEventListener("webglcontextrestored", function () {
                    if (S.gpu.webglLost) S.gpu.webglLost.restored = now();
                    logEvent("gpu:webgl_restored", "restored");
                  });
                }
              }
            }
          } catch (_) {}
          return ctx;
        };
      }
    } catch (_) {}
  })();

  // ---- 2. Console Error / Critical Warn Capture ----
  (function installConsoleHooks() {
    function formatArgs(args) {
      let out = "";
      const len = Math.min(args ? args.length : 0, 8);
      for (let i = 0; i < len; i++) {
        if (i) out += " ";
        const a = args[i];
        if (a instanceof Error) out += (a.stack || (a.name + ": " + a.message));
        else if (typeof a === "string") out += a;
        else if (a === null || a === undefined || typeof a === "number" || typeof a === "boolean") out += String(a);
        else {
          try { out += String(a); } catch (_) { out += "[Object]"; }
        }
        if (out.length >= 480) break;
      }
      return out.slice(0, 480);
    }

    const origErr = console.error ? console.error.bind(console) : null;
    const origWarn = console.warn ? console.warn.bind(console) : null;

    if (origErr) {
      console.error = function () {
        if (!inConsoleHook) {
          inConsoleHook = true;
          try {
            const text = formatArgs(arguments);
            if (text && !NOISE_RE.test(text)) {
              logError("console:error", text);
              if (FATAL_TEXT_RE.test(text)) {
                const fKind = /Cannot enlarge|Out of memory|WebAssembly\.Memory\.grow/i.test(text)
                  ? "WASM_OOM_OR_FRAGMENTATION" : "WASM_TRAP_OR_CSHARP_ABORT";
                recordFatal(fKind, text);
              }
            }
          } catch (_) {} finally {
            inConsoleHook = false;
          }
        }
        return origErr.apply(console, arguments);
      };
    }

    if (origWarn) {
      console.warn = function () {
        if (!inConsoleHook) {
          inConsoleHook = true;
          try {
            const text = formatArgs(arguments);
            if (text && !NOISE_RE.test(text) && WARN_INTEREST_RE.test(text)) {
              logError("console:warn", text);
            }
          } catch (_) {} finally {
            inConsoleHook = false;
          }
        }
        return origWarn.apply(console, arguments);
      };
    }
  })();

  // ---- 3. Network Fetch & Video Element Error Observer ----
  (function installNetAndVideoHooks() {
    if (typeof window.fetch === "function") {
      const origFetch = window.fetch;
      window.fetch = function (input, init) {
        const isProbe = Boolean(init && typeof init === "object" && init.__ssHostProbe);
        const url = typeof input === "string" ? input : (input && input.url) || "";
        const track = ASSET_URL_RE.test(url);
        const tStart = track ? now() : 0;
        let p;
        if (isProbe) {
          const cleanInit = Object.assign({}, init);
          delete cleanInit.__ssHostProbe;
          p = origFetch.call(this, input, cleanInit);
        } else {
          p = origFetch.apply(this, arguments);
        }
        if (track && p && typeof p.then === "function") {
          const hostTag = (window.__ssAssetHost && typeof window.__ssAssetHost.hostTagFromUrl === "function")
            ? window.__ssAssetHost.hostTagFromUrl(url) : "";
          const su = (hostTag ? ("[" + hostTag + "] ") : "") + shortUrl(url);
          if (!isProbe && /\.bundle|\.webm/i.test(su)) {
            S.lastFetch = { t: tStart, url: su, status: "pending" };
          }
          p.then(function (res) {
            const st = res ? res.status : 0;
            if (!isProbe && S.lastFetch && S.lastFetch.url === su) S.lastFetch.status = st;
            if (!res || !res.ok) {
              if (isProbe) {
                logEvent("host:probe_fail", su + " http_" + st + " (" + (now() - tStart) + "ms)");
              } else {
                S.netErrors.push({ t: now(), url: su, status: st, ms: now() - tStart });
                if (S.netErrors.length > NET_ERROR_RING) S.netErrors.shift();
                logEvent("net:http_" + st, su + " (" + (now() - tStart) + "ms)");
              }
            }
          }, function (err) {
            const emsg = (err && err.message) || String(err || "fetch failed");
            if (/AbortError|aborted/i.test(emsg)) return;
            if (isProbe) {
              logEvent("host:probe_fail", su + ": " + emsg + " (" + (now() - tStart) + "ms)");
              return;
            }
            if (S.lastFetch && S.lastFetch.url === su) S.lastFetch.status = "ERR";
            S.netErrors.push({ t: now(), url: su, status: 0, ms: now() - tStart, err: emsg.slice(0, 160) });
            if (S.netErrors.length > NET_ERROR_RING) S.netErrors.shift();
            logEvent("net:err", su + ": " + emsg);
          });
        }
        return p;
      };
    }

    if (typeof document !== "undefined") {
      document.addEventListener("error", function (ev) {
        const el = ev && ev.target;
        if (!el || el.tagName !== "VIDEO") return;
        const ve = el.error;
        const info = "src=" + shortUrl(el.currentSrc || el.src) +
          " code=" + (ve ? ve.code : "?") +
          (ve && ve.message ? " msg=" + ve.message : "") +
          " rs=" + el.readyState + " ns=" + el.networkState;
        logError("video:error", info);
      }, true);

      document.addEventListener("freeze", function () {
        S.frozenCount = (S.frozenCount || 0) + 1;
        logEvent("lifecycle:freeze", "browser froze tab (count=" + S.frozenCount + ")");
      });
      document.addEventListener("resume", function () {
        logEvent("lifecycle:resume", "browser resumed tab");
      });
      document.addEventListener("visibilitychange", function () {
        S.visibility = document.visibilityState;
      });
    }

    try {
      if (typeof ReportingObserver === "function") {
        const ro = new ReportingObserver(function (reports) {
          reports.forEach(function (r) {
            const body = r && r.body;
            const msg = (body && (body.message || body.reason || body.id)) || JSON.stringify(body || {});
            logEvent("report:" + (r.type || "obs"), String(msg).slice(0, 260));
          });
        }, { types: ["intervention", "crash"], buffered: true });
        ro.observe();
      }
    } catch (_) {}
  })();

  // ---- 4. Native WASM + MEMFS + Total RAM Sampler ----
  function walkTreebinsStats(dv, upperBreak) {
    let largest = 0;
    let totalFree = 0;
    const visited = new Set();
    const stack = [];
    for (let i = 0; i < 32; i++) {
      const root = dv.getUint32(ADDR_DLMALLOC_TREEBINS + (i * 4), true);
      if (root !== 0) stack.push(root);
    }
    let steps = 0;
    while (stack.length > 0 && steps < 256) {
      const ptr = stack.pop() >>> 0;
      steps++;
      if (ptr < MIN_VALID_SBRK || (ptr & 3) !== 0 || ptr + 24 > upperBreak) continue;
      if (visited.has(ptr)) continue;
      visited.add(ptr);
      const head = dv.getUint32(ptr + 4, true);
      if ((head & 2) !== 0) continue;
      const chunkBytes = (head & 0xfffffff8) >>> 0;
      if (chunkBytes < 256 || ptr + chunkBytes > upperBreak) continue;
      totalFree += chunkBytes;
      if (chunkBytes > largest) largest = chunkBytes;
      const left = dv.getUint32(ptr + 16, true);
      const right = dv.getUint32(ptr + 20, true);
      if (left !== 0 && !visited.has(left)) stack.push(left);
      if (right !== 0 && !visited.has(right)) stack.push(right);
    }
    return { largest, totalFree: Math.min(upperBreak, totalFree) };
  }

  function readAuxMemory() {
    let memfsMB = 0;
    let memfsBundles = 0;
    let memfsInFlight = [];
    let memfsFailed = 0;
    let memfsErrors = [];
    let diskBackedMB = 0;
    try {
      const bc = window.__ssBundleCache1004;
      if (bc) {
        memfsMB = mb(bc.totalBytes || 0);
        diskBackedMB = mb(bc.diskBackedBytes || 0);
        memfsBundles = bc.materialized ? Object.keys(bc.materialized).length : 0;
        memfsInFlight = bc.inFlight ? Object.keys(bc.inFlight).slice(0, 8) : [];
        memfsFailed = bc.failed || 0;
        memfsErrors = Array.isArray(bc.errors) ? bc.errors.slice(-10) : [];
      }
    } catch (_) {}

    let sceneArchiveMB = 0;
    let sceneArchiveDiskMB = 0;
    let sceneArchiveState = null;
    try {
      const mod = getUnityModule();
      const sa = (mod && mod.__ssSceneArchiveStatus) || window.__ssSceneArchiveStatus;
      if (sa) {
        sceneArchiveState = sa.state || null;
        if (sa.bytes > 0) sceneArchiveMB = mb(sa.bytes);
        if (sa.diskBytes > 0) sceneArchiveDiskMB = mb(sa.diskBytes);
      }
    } catch (_) {}

    let pagedCacheMB = 0;
    let pagedMaxMB = 0;
    try {
      const pc = window.__ssPagedCache || (getUnityModule() && getUnityModule().__ssPagedCache);
      if (pc && typeof pc.getStats === "function") {
        const ps = pc.getStats();
        pagedCacheMB = mb(ps.usedBytes || 0);
        pagedMaxMB = mb(ps.maxBytes || 0);
        if (ps.diskBackedBytes > 0) diskBackedMB = mb(ps.diskBackedBytes);
      }
    } catch (_) {}

    let audioPcmMB = 0;
    let evictablePcmMB = 0;
    let audioCompMB = 0;
    let audioDecodedCount = 0;
    try {
      const mod = getUnityModule();
      if (mod && typeof mod.__ssGetAudioStats === "function") {
        const as = mod.__ssGetAudioStats();
        audioPcmMB = mb(as.livePcmBytes || 0);
        evictablePcmMB = mb(as.evictablePcmBytes != null ? as.evictablePcmBytes : (as.livePcmBytes || 0));
        audioCompMB = mb(as.compressedBytes || 0);
        audioDecodedCount = as.decodedCount || 0;
      }
    } catch (_) {}

    const gpuTexMB = S.gpu.liveTexMB || 0;
    const gpuBufMB = S.gpu.liveBufMB || 0;

    S.memfs.totalMB = Math.round((memfsMB + pagedCacheMB) * 10) / 10;
    if (S.memfs.totalMB > S.memfs.peakMB) S.memfs.peakMB = S.memfs.totalMB;
    S.memfs.bundles = memfsBundles;
    S.memfs.inFlight = memfsInFlight;
    S.memfs.failed = memfsFailed;
    S.memfs.errors = memfsErrors;
    S.memfs.pagedCacheMB = pagedCacheMB;
    S.memfs.diskBackedMB = Math.round(Math.max(diskBackedMB, sceneArchiveDiskMB) * 10) / 10;
    S.sceneArchive.state = sceneArchiveState;
    S.sceneArchive.mb = sceneArchiveMB;
    S.sceneArchive.diskMB = sceneArchiveDiskMB;
    return {
      memfsMB,
      memfsBundles,
      memfsFailed,
      sceneArchiveMB,
      sceneArchiveState,
      pagedCacheMB,
      pagedMaxMB,
      diskBackedMB: S.memfs.diskBackedMB,
      audioPcmMB,
      evictablePcmMB,
      audioCompMB,
      audioDecodedCount,
      gpuTexMB,
      gpuBufMB,
    };
  }

  function refreshRuntimeMeta() {
    try {
      if (window.__ssAppliedRenderScale != null) S.renderScale = window.__ssAppliedRenderScale;
      if (window.__ssNativeDevicePixelRatio != null) S.nativeDpr = window.__ssNativeDevicePixelRatio;
      const cv = document.getElementById("unity-canvas");
      if (cv && cv.width && cv.height) S.canvasSize = cv.width + "x" + cv.height;
      const bootEl = document.getElementById("ss-boot-screen");
      const lt = document.getElementById("loading-text");
      const dt = document.getElementById("ss-boot-detail");
      if (bootEl && bootEl.classList.contains("ss-boot-hidden")) {
        S.bootPhase = "running";
      } else if (lt) {
        S.bootPhase = (lt.textContent || "booting").slice(0, 60) + (dt && dt.textContent ? " (" + dt.textContent.slice(0, 40) + ")" : "");
      }
    } catch (_) {}

    try {
      if (window.ssOffline && typeof window.ssOffline.getState === "function") {
        const ost = window.ssOffline.getState();
        if (ost) {
          const bootVer = ost.bootstrapVersion || ost.shellVersion;
          if (bootVer) S.build.bootstrap = String(bootVer).slice(0, 12);
          if (ost.contentVersion) S.build.content = String(ost.contentVersion).slice(0, 12);
          const offMode = ost.mode || (ost.fullCached ? "full" : (ost.shellCached ? "shell" : (ost.supported ? "online" : "unsupported")));
          if (offMode) S.build.offlineMode = offMode;
          if (ost.cachedFiles != null) S.build.cached = ost.cachedFiles;
          if (ost.totalFiles != null) S.build.total = ost.totalFiles;
          S.build.sw = typeof ost.swControlling === "boolean"
            ? ost.swControlling
            : Boolean(typeof navigator !== "undefined" && navigator.serviceWorker && navigator.serviceWorker.controller);
        }
      } else {
        S.build.sw = Boolean(typeof navigator !== "undefined" && navigator.serviceWorker && navigator.serviceWorker.controller);
      }
    } catch (_) {}

    try {
      const hm = window.__ssAssetHost || (window.SSOfflineCore && window.SSOfflineCore.assetHost);
      if (hm && typeof hm.getState === "function") {
        const hs = hm.getState();
        S.build.assetTier = hs.activeTier || (hs.preferFallback ? "oci" : "primary");
        S.build.assetFailovers = hs.failoverCount || 0;
        S.build.assetFailReason = hs.lastFailReason || null;
      }
      if (window.__ssGfxBackend && window.__ssGfxBackend.reason) {
        S.build.gfxReason = window.__ssGfxBackend.reason;
      }
      if (window.__ssNonS3tcDownsample) {
        const ds = window.__ssNonS3tcDownsample;
        S.gpu.dsActive = Boolean(ds.active);
        if (ds.active) {
          S.gpu.dsCount = ds.downsampled || 0;
          S.gpu.dsSavedMB = mb(ds.liveSavedBytes || 0);
        }
      }
      if (window.__ssStorageCaps) {
        const sc = window.__ssStorageCaps;
        S.build.storageCaps = "caches=" + (sc.caches ? "ok" : "no") + ",sw=" + (sc.sw ? "ok" : "no") + ",ls=" + (sc.localStorage ? "ok" : "no");
      }
    } catch (_) {}

    try {
      if (window.__ssEngineBridge && typeof window.__ssEngineBridge.getState === "function") {
        const gs = window.__ssEngineBridge.getState();
        if (gs && gs.ready && gs.gmPtr) {
          const sn = gs.sceneName || null;
          const stChanged = (sn && sn !== S.lastScene) || (gs.gameState !== S.gameState && gs.gameState >= 0);
          if (sn && sn !== S.lastScene) {
            if (S.lastScene) S.prevScene = S.lastScene;
            S.lastScene = sn;
          }
          if (typeof gs.gameState === "number") S.gameState = gs.gameState;
          if (typeof gs.inMenu === "boolean") S.inMenu = gs.inMenu;
          if (typeof gs.profileId === "number") S.profileId = gs.profileId;
          if (stChanged && sn) {
            const snap = lastOomSnapshot;
            S.sceneTrail.push({
              t: now(),
              scene: sn,
              gs: gs.gameState,
              inMenu: gs.inMenu ? 1 : 0,
              wasmMB: snap ? snap.committedMB : mb(moduleHeap()),
              memfsMB: S.memfs.totalMB,
              oomPct: snap ? snap.oomLeftPct : null,
            });
            if (S.sceneTrail.length > SCENE_RING) S.sceneTrail.shift();
            persist();
          }
        }
      }
    } catch (_) {}
  }

  function sampleOomMetrics(exact = true) {
    const inst = window.unityInstance || null;
    const M = getUnityModule();
    let buf = getLinearBuffer(M);
    const committedInitial = buf ? buf.byteLength : 0;
    const aux = readAuxMemory();

    if (!committedInitial) {
      const booting = {
        ready: false,
        status: "booting",
        level: "ok",
        sampledAtMs: now(),
        oomLeftPct: null,
        committedLeftPct: 100,
        heapMaxBytes: HEAP_MAX,
        heapMaxMB: mb(HEAP_MAX),
        committedBytes: 0,
        committedMB: 0,
        reusableFreeBytes: HEAP_MAX,
        reusableFreeMB: mb(HEAP_MAX),
        chargedBytes: 0,
        chargedMB: 0,
        linearAboveBreakBytes: HEAP_MAX,
        linearAboveBreakMB: mb(HEAP_MAX),
        dlmallocFreeBytes: 0,
        dlmallocFreeMB: 0,
        unityUnusedReservedBytes: 0,
        unityUnusedReservedMB: 0,
        unityTotalReservedMB: 0,
        boehmHeapMB: null,
        boehmFreeMB: null,
        largestContiguousBytes: HEAP_MAX,
        largestContiguousMB: mb(HEAP_MAX),
        memfsMB: aux.memfsMB,
        memfsBundles: aux.memfsBundles,
        sceneArchiveMB: aux.sceneArchiveMB,
        estTotalMB: Math.round((aux.memfsMB + aux.sceneArchiveMB) * 10) / 10,
        jsUsedMB: null,
        jsLimitMB: null,
        jsHeadroomPct: null,
        fps: curFps,
        layoutVerified: false,
        accountingSource: "pre-boot",
      };
      lastOomSnapshot = booting;
      return booting;
    }

    let metrics = null;
    if (exact && inst && typeof inst.GetMetricsInfo === "function") {
      try { metrics = inst.GetMetricsInfo(); } catch (_) { metrics = null; }
    }

    const hasMetrics = Boolean(
      metrics &&
      Number.isFinite(metrics.totalWASMHeapSize) &&
      Number.isFinite(metrics.usedWASMHeapSize) &&
      metrics.totalWASMHeapSize > 0 &&
      metrics.usedWASMHeapSize >= 0 &&
      metrics.usedWASMHeapSize <= metrics.totalWASMHeapSize &&
      metrics.totalWASMHeapSize <= HEAP_MAX
    );

    buf = getLinearBuffer(M);
    const C = buf ? buf.byteLength : committedInitial;
    let layoutVerified = false;
    let boehmValid = false;
    let rawSbrk = 0, rawDvSize = 0, rawTopSize = 0, rawTopAddr = 0, rawFootprint = 0;
    let rawMemMgrPtr = 0, rawBoehmHeap = 0, rawBoehmFree = 0;
    let dv = null;

    if (buf && C >= 10500000 && C <= HEAP_MAX) {
      try {
        dv = new DataView(buf);
        rawSbrk = dv.getUint32(ADDR_SBRK, true);
        rawDvSize = dv.getUint32(ADDR_DLMALLOC_DVSIZE, true);
        rawTopSize = dv.getUint32(ADDR_DLMALLOC_TOPSIZE, true);
        rawTopAddr = dv.getUint32(ADDR_DLMALLOC_TOP, true);
        rawFootprint = dv.getUint32(ADDR_DLMALLOC_FOOTPRINT, true);
        rawMemMgrPtr = dv.getUint32(ADDR_UNITY_MEMMGR, true);
        rawBoehmHeap = dv.getUint32(ADDR_BOEHM_HEAP, true);
        rawBoehmFree = dv.getUint32(ADDR_BOEHM_FREE, true);

        const metricsConsistent = !hasMetrics || (
          Math.abs(metrics.totalWASMHeapSize - C) <= 67108864 &&
          metrics.usedWASMHeapSize <= rawSbrk + 65536 &&
          (rawSbrk - metrics.usedWASMHeapSize + 65536) >= rawTopSize
        );
        const topValid = rawTopSize === 0 || (
          rawTopAddr >= MIN_VALID_SBRK &&
          (rawTopAddr & 3) === 0 &&
          rawTopAddr + rawTopSize <= rawSbrk
        );
        layoutVerified = (
          rawSbrk >= MIN_VALID_SBRK &&
          rawSbrk <= C &&
          topValid &&
          rawDvSize <= rawSbrk &&
          rawFootprint <= C &&
          metricsConsistent
        );
        boehmValid = layoutVerified && rawBoehmHeap <= rawSbrk && rawBoehmFree <= rawBoehmHeap;
      } catch (_) {
        layoutVerified = false;
        boehmValid = false;
      }
    }

    let B, D, accountingSource;
    if (hasMetrics && layoutVerified) {
      B = rawSbrk;
      D = Math.min(B, Math.max(0, rawSbrk - metrics.usedWASMHeapSize));
      accountingSource = "dlmalloc+unity-profiler";
    } else if (hasMetrics && metrics.totalWASMHeapSize <= C) {
      B = metrics.totalWASMHeapSize;
      D = Math.min(B, Math.max(0, metrics.totalWASMHeapSize - metrics.usedWASMHeapSize));
      accountingSource = "unity-metrics";
    } else if (layoutVerified) {
      B = rawSbrk;
      const fastTree = dv ? walkTreebinsStats(dv, B) : { largest: 0, totalFree: 0 };
      D = Math.min(B, rawTopSize + rawDvSize + fastTree.totalFree);
      accountingSource = "dlmalloc-globals";
    } else {
      B = Math.min(HEAP_MAX, C);
      D = 0;
      accountingSource = "linear-ceiling-only";
    }

    const G = Math.max(0, HEAP_MAX - B);
    let U = 0;
    let unityTotalReservedBytes = 0;
    if (layoutVerified && boehmValid &&
        rawMemMgrPtr >= 1024 && rawMemMgrPtr + 64 <= rawSbrk &&
        M && M.asm && M.asm.kl && typeof M.asm.kl.get === "function") {
      try {
        const fnTotal = M.asm.kl.get(SLOT_UNITY_TOTAL_RESERVED);
        const fnUnused = M.asm.kl.get(SLOT_UNITY_UNUSED_RESERVED);
        if (typeof fnTotal === "function" && typeof fnUnused === "function") {
          const rTotal = fnTotal();
          const rUnused = fnUnused();
          if (typeof rTotal === "bigint" && typeof rUnused === "bigint" &&
              rUnused >= 0n && rTotal >= rUnused && rTotal <= BigInt(B)) {
            unityTotalReservedBytes = Number(rTotal);
            const usedBelowBreak = Math.max(0, B - D);
            const boehmDeduction = Math.min(usedBelowBreak, rawBoehmHeap);
            const maxPoolCredit = Math.max(0, usedBelowBreak - boehmDeduction);
            U = Math.min(Number(rUnused), maxPoolCredit);
          }
        }
      } catch (_) { U = 0; }
    }

    let largestContiguousBytes = G;
    if (layoutVerified) {
      const latestBuf = getLinearBuffer(M);
      if (latestBuf && latestBuf.byteLength >= B) {
        try {
          const latestDv = latestBuf === buf && dv ? dv : new DataView(latestBuf);
          const sbrkAfter = latestDv.getUint32(ADDR_SBRK, true);
          if (sbrkAfter === B) {
            const largestTree = walkTreebinsStats(latestDv, B).largest;
            const topAbutsBreak = rawTopAddr >= MIN_VALID_SBRK &&
              rawTopAddr + rawTopSize <= B &&
              (B - (rawTopAddr + rawTopSize)) <= 128;
            const topSpan = topAbutsBreak ? (G + rawTopSize) : Math.max(G, rawTopSize);
            largestContiguousBytes = Math.min(HEAP_MAX, Math.max(topSpan, largestTree, rawDvSize));
          }
        } catch (_) {}
      }
    }

    const F = Math.min(HEAP_MAX, Math.max(0, G + D + U));
    const chargedBytes = Math.max(0, HEAP_MAX - F);
    const rawWasmOomLeftPct = pct1(F, HEAP_MAX);
    const committedLeftPct = pct1(Math.max(0, HEAP_MAX - C), HEAP_MAX);

    // Honest WASM headroom: credit 100% of untouched linear space G, 50% of fragmented dlmalloc bins D,
    // 0% of bucket-locked Unity pools U, and reserve 256 MiB for Bell Beast / biome transition spikes.
    const usableWasmFreeBytes = Math.min(HEAP_MAX, Math.max(0, G + Math.round(D * 0.5)));
    const wasmHeadroomPct = pct1(
      Math.max(0, usableWasmFreeBytes - WASM_TRANSITION_RESERVE),
      HEAP_MAX - WASM_TRANSITION_RESERVE
    );

    // Contiguous span headroom: surfaces fragmentation risk before large scene/texture loads fail.
    const spanHeadroomPct = largestContiguousBytes < (768 * 1048576)
      ? pct1(Math.max(0, largestContiguousBytes - 128 * 1048576), 640 * 1048576)
      : 100;

    const perfMem = (typeof performance !== "undefined" && performance.memory) || null;
    const jsUsed = perfMem && Number.isFinite(perfMem.usedJSHeapSize) ? perfMem.usedJSHeapSize : null;
    const jsLimit = perfMem && Number.isFinite(perfMem.jsHeapSizeLimit) && perfMem.jsHeapSizeLimit > 0
      ? perfMem.jsHeapSizeLimit : null;
    const jsHeadroomPct = (jsUsed !== null && jsLimit !== null)
      ? pct1(Math.max(0, (jsLimit - jsUsed) - JS_HEAP_RESERVE), Math.max(1, jsLimit - JS_HEAP_RESERVE))
      : null;

    const committedMB = mb(C);
    const chargedMBVal = mb(chargedBytes);
    const jsUsedMB = jsUsed !== null ? mb(jsUsed) : null;
    // Chrome's usedJSHeapSize overlaps with MEMFS/PagedCache/Audio compressed Uint8Arrays; take max() to avoid double-counting.
    const jsAndCacheMB = Math.round(Math.max(jsUsedMB || 0, aux.memfsMB + aux.sceneArchiveMB + aux.pagedCacheMB + aux.audioCompMB) * 10) / 10;
    // Calibrated against real OS process measurements (Dawn/D3D11 GPU process overhead ~1.32x raw texture size + ~520MB Chromium/JIT/browser baseline).
    const gpuProcessEstMB = aux.gpuTexMB > 0 ? Math.round((aux.gpuTexMB * 1.32 + aux.gpuBufMB) * 10) / 10 : 0;
    const estTotalMB = Math.round((committedMB + jsAndCacheMB + aux.audioPcmMB) * 10) / 10;
    const estChromeTotalMB = Math.round((estTotalMB + gpuProcessEstMB + 520) * 10) / 10;
    const estRssMB = Math.round((chargedMBVal + jsAndCacheMB + aux.audioPcmMB) * 10) / 10;
    if (estChromeTotalMB > S.peakEstTotalMB) S.peakEstTotalMB = estChromeTotalMB;

    // Confirmed low-RAM device ceiling (deviceMemory <= 4 is uncapped; on ChromeOS <= 8 also guard against 8GB OOM kills).
    let sysRamHeadroomPct = null;
    const isCrOS = /CrOS/i.test(S.ua || "");
    if (S.deviceMemoryGB && S.deviceMemoryGB <= 4) {
      const ramBudgetMB = Math.max(2400, S.deviceMemoryGB * 1024 * 0.78);
      sysRamHeadroomPct = pct1(Math.max(0, ramBudgetMB - estChromeTotalMB), ramBudgetMB);
    } else if (isCrOS && S.deviceMemoryGB && S.deviceMemoryGB <= 8) {
      const crosBudgetMB = 5200;
      sysRamHeadroomPct = pct1(Math.max(0, crosBudgetMB - estChromeTotalMB), crosBudgetMB);
    }

    // Effective OOM Left % = true tightest bottleneck across WASM, Contiguous Span, V8 JS Heap, and Low-RAM Device Ceiling.
    let oomLeftPct = wasmHeadroomPct;
    let bottleneck = "WASM";
    if (spanHeadroomPct < oomLeftPct) {
      oomLeftPct = spanHeadroomPct;
      bottleneck = "Span";
    }
    if (jsHeadroomPct !== null && jsHeadroomPct < oomLeftPct) {
      oomLeftPct = jsHeadroomPct;
      bottleneck = "JS";
    }
    if (sysRamHeadroomPct !== null && sysRamHeadroomPct < oomLeftPct) {
      oomLeftPct = sysRamHeadroomPct;
      bottleneck = "RAM";
    }

    let oomHarness = null;
    try {
      if (window.__ssOom851 && typeof window.__ssOom851.getState === "function") {
        oomHarness = window.__ssOom851.getState();
      } else if (window.__ssOom851 && typeof window.__ssOom851 === "object") {
        oomHarness = {
          releasedCount: window.__ssOom851.releasedCount ?? null,
          trackedCount: window.__ssOom851.trackedCount ?? null,
        };
      }
    } catch (_) {}

    let level = "ok";
    let warning = null;
    if (oomLeftPct < 15 || largestContiguousBytes < 140 * 1048576) {
      level = "critical";
      warning = bottleneck === "JS"
        ? "JS heap critical (" + oomLeftPct.toFixed(1) + "% left)"
        : bottleneck === "RAM"
          ? (oomLeftPct < 10
              ? "Device RAM low (~" + (estChromeTotalMB / 1024).toFixed(1) + " GB) — save at bench & reload tab soon"
              : "Device RAM critical (~" + (estChromeTotalMB / 1024).toFixed(1) + " GB used)")
          : largestContiguousBytes < 140 * 1048576
            ? "Contiguous WASM span critical (" + mb(largestContiguousBytes) + " MiB)"
            : "WASM headroom critical (" + oomLeftPct.toFixed(1) + "% left)";
    } else if (oomLeftPct < 28 || largestContiguousBytes < 260 * 1048576) {
      level = "warn";
      warning = bottleneck === "JS"
        ? "JS heap pressure (" + oomLeftPct.toFixed(1) + "% left)"
        : bottleneck === "RAM"
          ? "Device RAM pressure (~" + (estChromeTotalMB / 1024).toFixed(1) + " GB used)"
          : largestContiguousBytes < 260 * 1048576
            ? "Fragmented heap (max span " + mb(largestContiguousBytes) + " MiB)"
            : "Elevated memory pressure (" + oomLeftPct.toFixed(1) + "% left)";
    }

    if (minOomLeftPct === null || oomLeftPct < minOomLeftPct) {
      minOomLeftPct = oomLeftPct;
      S.minOomLeftPct = minOomLeftPct;
    }
    const spanMB = mb(largestContiguousBytes);
    if (S.minMaxSpanMB === null || spanMB < S.minMaxSpanMB) {
      S.minMaxSpanMB = spanMB;
    }

    const snap = {
      ready: true,
      status: level,
      level: level,
      warning: warning,
      bottleneck: bottleneck,
      sampledAtMs: now(),
      oomLeftPct: oomLeftPct,
      wasmHeadroomPct: wasmHeadroomPct,
      rawWasmOomLeftPct: rawWasmOomLeftPct,
      minOomLeftPct: minOomLeftPct,
      committedLeftPct: committedLeftPct,
      heapMaxBytes: HEAP_MAX,
      heapMaxMB: mb(HEAP_MAX),
      committedBytes: C,
      committedMB: committedMB,
      sbrkBytes: B,
      sbrkMB: mb(B),
      reusableFreeBytes: F,
      reusableFreeMB: mb(F),
      usableWasmFreeMB: mb(usableWasmFreeBytes),
      chargedBytes: chargedBytes,
      chargedMB: mb(chargedBytes),
      linearAboveBreakBytes: G,
      linearAboveBreakMB: mb(G),
      dlmallocFreeBytes: D,
      dlmallocFreeMB: mb(D),
      unityUnusedReservedBytes: U,
      unityUnusedReservedMB: mb(U),
      unityTotalReservedMB: mb(unityTotalReservedBytes),
      boehmHeapMB: boehmValid ? mb(rawBoehmHeap) : null,
      boehmFreeMB: boehmValid ? mb(rawBoehmFree) : null,
      largestContiguousBytes: largestContiguousBytes,
      largestContiguousMB: spanMB,
      memfsMB: aux.memfsMB,
      pagedCacheMB: aux.pagedCacheMB,
      diskBackedMB: aux.diskBackedMB,
      memfsBundles: aux.memfsBundles,
      sceneArchiveMB: aux.sceneArchiveMB,
      audioPcmMB: aux.audioPcmMB,
      evictablePcmMB: aux.evictablePcmMB,
      audioCompMB: aux.audioCompMB,
      gpuTexMB: aux.gpuTexMB,
      gpuProcessEstMB: gpuProcessEstMB,
      estTotalMB: estTotalMB,
      estChromeTotalMB: estChromeTotalMB,
      estRssMB: estRssMB,
      jsUsedMB: jsUsedMB,
      jsLimitMB: jsLimit !== null ? mb(jsLimit) : null,
      jsHeadroomPct: jsHeadroomPct,
      sysRamHeadroomPct: sysRamHeadroomPct,
      fps: curFps,
      layoutVerified: layoutVerified,
      accountingSource: accountingSource,
      conservative: !hasMetrics,
      oomHarness: oomHarness,
    };
    lastOomSnapshot = snap;
    return snap;
  }

  function savePersisting() {
    try {
      const module = getUnityModule();
      const state = module && module.__unityIdbfsMount && module.__unityIdbfsMount.mount &&
        module.__unityIdbfsMount.mount.idbPersistState;
      return Boolean(state);
    } catch (_) {
      return false;
    }
  }

  let lastGameFrames = null;
  let lastFrameTime = performance.now();
  let lastRafTime = performance.now();
  let prevPersisting = false;
  let saveActive = null;
  let lastPeakPersistMB = 0;

  (function frameTick() {
    const time = performance.now();
    const rafGap = time - lastRafTime;
    lastRafTime = time;
    if (rafGap >= 2000 && S.lastScene && S.visibility === "visible" &&
        (typeof document === "undefined" || !document.hasFocus || document.hasFocus())) {
      const gapMs = Math.round(rafGap);
      if (gapMs > S.maxForegroundStallMs) S.maxForegroundStallMs = gapMs;
      if (gapMs >= 3000) {
        S.lastStallT = now();
        logEvent("stall", "main thread stalled " + gapMs + "ms in " + S.lastScene);
      }
    }

    if (time - lastFrameTime >= 500) {
      const frames = getUnityModule()?.__ssGameFrames;
      curFps = Number.isSafeInteger(frames) && lastGameFrames !== null && frames >= lastGameFrames
        ? Math.round(((frames - lastGameFrames) * 1000) / (time - lastFrameTime)) : 0;
      lastGameFrames = Number.isSafeInteger(frames) ? frames : null;
      lastFrameTime = time;
    }

    const heap = moduleHeap();
    if (heap) {
      if (heap > peakHeap) {
        peakHeap = heap;
        if (mb(peakHeap) >= lastPeakPersistMB + 2) {
          lastPeakPersistMB = mb(peakHeap);
          persist();
        }
      }
      S.hires.push({ t: now(), heap: mb(heap) });
      if (S.hires.length > HIRES_RING) S.hires.shift();

      const persisting = savePersisting();
      if (persisting && !prevPersisting) {
        saveActive = { heapBefore: heap, heapPeak: heap, startT: now() };
        logEvent("save", "flush begin heap=" + mb(heap) + "MB scene=" + (S.lastScene || "?"));
      }
      if (saveActive) {
        if (heap > saveActive.heapPeak) saveActive.heapPeak = heap;
        if (now() - saveActive.startT >= SAVE_WINDOW_MS || (!persisting && prevPersisting)) {
          const record = {
            t: saveActive.startT,
            scene: S.lastScene || null,
            heapBefore: mb(saveActive.heapBefore),
            heapPeak: mb(saveActive.heapPeak),
            delta: mb(saveActive.heapPeak - saveActive.heapBefore),
            over4080: saveActive.heapPeak >= HEAP_MAX ? 1 : 0,
          };
          S.saveEvents.push(record);
          logEvent("save", "flush end before=" + record.heapBefore + " peak=" + record.heapPeak +
            " delta=" + record.delta + "MB");
          saveActive = null;
        }
      }
      prevPersisting = persisting;
    }
    requestAnimationFrame(frameTick);
  })();

  const oomListeners = new Set();
  function notifyOomListeners(snap) {
    oomListeners.forEach(function (fn) {
      try { fn(snap); } catch (_) {}
    });
  }

  setInterval(function () {
    let oom;
    try { oom = sampleOomMetrics(false); } catch (_) { return; }
    try { refreshRuntimeMeta(); } catch (_) {}
    const heap = oom.committedBytes;
    if (heap > peakHeap) peakHeap = heap;
    S.samples.push({
      t: now(),
      scene: S.lastScene || null,
      heap: oom.committedMB,
      sbrk: oom.sbrkMB,
      memfs: Math.round((oom.memfsMB + (oom.pagedCacheMB || 0)) * 10) / 10,
      audioMB: oom.audioPcmMB || 0,
      gpuTexMB: oom.gpuTexMB || 0,
      estTot: oom.estChromeTotalMB || oom.estTotalMB,
      peak: mb(peakHeap),
      oomLeftPct: oom.oomLeftPct,
      wasmPct: oom.wasmHeadroomPct,
      bn: oom.bottleneck || "WASM",
      freeMB: oom.usableWasmFreeMB ?? oom.reusableFreeMB,
      maxSpanMB: oom.largestContiguousMB,
      jsUsed: oom.jsUsedMB,
      jsLimit: oom.jsLimitMB,
      fps: curFps,
      pctMax: heap ? Math.round((heap / HEAP_MAX) * 1000) / 10 : 0,
      over2gb: heap > GL_2GB_LIMIT ? 1 : 0,
    });
    notifyOomListeners(oom);
    const time = performance.now();
    if (time - lastSave >= SAVE_EVERY_MS) {
      lastSave = time;
      persist();
    }
  }, 1000);

  window.addEventListener("error", function (event) {
    const errObj = event && event.error;
    const message = (event && (event.message || (errObj && errObj.message))) || "error";
    const loc = event && event.filename ? (" @" + shortUrl(event.filename) + ":" + event.lineno) : "";
    const full = message + loc;
    logError("window:error", full, errObj && errObj.stack);
    if (FATAL_TEXT_RE.test(message)) {
      const fKind = /Cannot enlarge|Out of memory|WebAssembly\.Memory\.grow/i.test(message)
        ? "WASM_OOM_OR_FRAGMENTATION" : "WASM_TRAP_OR_CSHARP_ABORT";
      recordFatal(fKind, full, { stack: errObj && errObj.stack });
    }
  });

  window.addEventListener("unhandledrejection", function (event) {
    const reason = event && event.reason;
    const msg = (reason && (reason.message || String(reason))) || "unhandled rejection";
    logError("promise:reject", msg, reason && reason.stack);
    if (FATAL_TEXT_RE.test(msg)) {
      const fKind = /Cannot enlarge|Out of memory|WebAssembly\.Memory\.grow/i.test(msg)
        ? "WASM_OOM_OR_FRAGMENTATION" : "WASM_TRAP_OR_CSHARP_ABORT";
      recordFatal(fKind, msg, { stack: reason && reason.stack });
    }
  });

  window.ssTrackBanner = function (message, type) {
    const t = String(type || "info");
    const m = String(message == null ? "" : message);
    logEvent("banner:" + t, m);
    if (t === "error") {
      const fKind = /Cannot enlarge|Out of memory|WebAssembly\.Memory\.grow/i.test(m)
        ? "WASM_OOM_OR_FRAGMENTATION"
        : (/WebGPU|WebGL|device lost|context lost/i.test(m) ? "GPU_WEBGPU_DEVICE_LOST" : "WASM_TRAP_OR_CSHARP_ABORT");
      recordFatal(fKind, m);
    }
  };

  window.ssTrackFatal = recordFatal;

  window.addEventListener("pagehide", function () {
    S.endedReason = "pagehide";
    S.endedEpochMs = Date.now();
    persist();
    releaseOwner();
  });
  window.addEventListener("beforeunload", function () {
    S.endedReason = "beforeunload";
    S.endedEpochMs = Date.now();
    persist();
  });
  window.addEventListener("pageshow", function () {
    if (S.endedReason) {
      S.endedReason = null;
      S.endedEpochMs = null;
      acquireOwnerLock();
      persist();
    }
  });

  acquireOwnerLock();
  persist();

  // ---- 5. Deterministic Root-Cause Classifier ----
  function classifyCrash(data, isCrash) {
    const d = data || {};
    const samples = d.samples || [];
    const last = samples.length ? samples[samples.length - 1] : {};
    const errors = d.errors || [];
    const netErrors = d.netErrors || [];
    const gpu = d.gpu || {};
    const memfs = d.memfs || {};
    const fatal = d.fatal || null;
    const allErrText = (fatal ? (fatal.msg + "\n") : "") +
      errors.map(function (e) { return e.msg || ""; }).join("\n") + "\n" +
      (memfs.errors || []).join("\n");

    const oomPct = last.oomLeftPct != null ? last.oomLeftPct : d.minOomLeftPct;
    const bn = last.bn || "WASM";
    const wasmPct = last.wasmPct != null ? last.wasmPct : (bn !== "RAM" ? oomPct : null);
    const maxSpan = last.maxSpanMB != null ? last.maxSpanMB : d.minMaxSpanMB;
    const estTotal = Math.max(d.peakEstTotalMB || 0, last.estTot || 0,
      Math.round(((last.heap || d.peakMB || 0) + (memfs.totalMB || 0) + ((d.sceneArchive && d.sceneArchive.mb) || 0)) * 10) / 10);
    const isCrOS = /CrOS/i.test(d.ua || "");
    const devMem = d.deviceMemoryGB;

    const activeTier = (d.build && d.build.assetTier) || "";
    const effectiveNetErrors = netErrors.filter(function (ne) {
      const u = String((ne && ne.url) || "");
      if (activeTier === "cf-fb" && (u.indexOf("[r2] ") === 0 || u.indexOf("[oci] ") === 0)) return false;
      if (activeTier === "oci" && u.indexOf("[r2] ") === 0) return false;
      return true;
    });

    const realErrors = errors.filter(function (e) { return e.kind !== "console:warn"; });
    if (!isCrash && !fatal) {
      if (oomPct != null && oomPct < 15) {
        if (bn === "RAM") {
          const wasmNote = wasmPct != null ? (wasmPct + "%") : (last.freeMB != null ? (last.freeMB + " MB") : "?");
          return {
            code: "ACTIVE_LOW_DEVICE_RAM",
            confidence: "medium",
            summary: "Session is running, but device RAM headroom is low (" + oomPct + "% left, ~" + estTotal +
              " MB est" + (devMem ? " on ~" + devMem + " GB device" : "") + "; WASM heap still has " + wasmNote + " free).",
            tip: "Click ✦ Free Memory in Settings, lower Scale to 0.5x, or save at a bench and reload the tab after long sessions.",
            evidence: ["oomLeft=" + oomPct + "% (RAM)", "wasmLeft=" + wasmNote, "maxSpan=" + (maxSpan ?? "?") + "MB", "estTotal=" + estTotal + "MB"],
          };
        }
        return {
          code: "ACTIVE_LOW_WASM_HEADROOM",
          confidence: "medium",
          summary: "Session is running, but WASM memory headroom is low (" + oomPct + "% left).",
          tip: "Click ✦ Free Memory in Settings or lower Render Scale to avoid an OOM crash.",
          evidence: ["oomLeft=" + oomPct + "%", "maxSpan=" + (maxSpan ?? "?") + "MB", "estTotal=" + estTotal + "MB"],
        };
      }
      if (realErrors.length > 0 || effectiveNetErrors.length > 0) {
        return {
          code: "ACTIVE_SESSION_WITH_ERRORS",
          confidence: "medium",
          summary: "Session is running with " + realErrors.length + " logged error(s) and " + effectiveNetErrors.length + " network error(s).",
          tip: "Click Report on GitHub (Auto-Filled) if something broke visually or froze.",
          evidence: ["errors=" + realErrors.length, "netErrors=" + effectiveNetErrors.length, "scene=" + (d.lastScene || d.bootPhase || "?")],
        };
      }
      return {
        code: "ACTIVE_SESSION_HEALTHY",
        confidence: "high",
        summary: "Session is active with no crash or fatal errors recorded.",
        tip: "If a previous tab crashed, switch to the Last Crash tab above before reporting.",
        evidence: ["scene=" + (d.lastScene || d.bootPhase || "?"), "oomLeft=" + (oomPct ?? "?") + "%", "estTotal=" + estTotal + "MB"],
      };
    }

    if ((fatal && fatal.kind === "GPU_WEBGPU_DEVICE_LOST") || gpu.deviceLost) {
      const info = gpu.deviceLost || {};
      return {
        code: "GPU_WEBGPU_DEVICE_LOST",
        confidence: "high",
        summary: "WebGPU graphics device was lost (" + (info.reason || "unknown") + ")" +
          (gpu.oomErrorCount ? " after " + gpu.oomErrorCount + " GPU OOM error(s)" : "") + ".",
        tip: "Try lowering Scale to 0.75x or 0.5x in Settings, closing GPU-heavy tabs, or updating Chrome / graphics drivers.",
        evidence: [
          "backend=" + (gpu.backend || "WebGPU"),
          "gpu=" + (gpu.description || gpu.device || gpu.renderer || gpu.vendor || "unknown"),
          "lostReason=" + (info.reason || "?"),
          "gpuErrors=" + (gpu.uncapturedCount || 0),
        ],
      };
    }

    if ((fatal && fatal.kind === "GPU_WEBGL_CONTEXT_LOST") || (gpu.webglLost && !gpu.webglLost.restored)) {
      return {
        code: "GPU_WEBGL_CONTEXT_LOST",
        confidence: "high",
        summary: "WebGL graphics context was lost and could not recover.",
        tip: "Lower Render Scale in Settings, close other GPU tabs, and reload.",
        evidence: ["backend=" + (gpu.backend || "WebGL"), "gpu=" + (gpu.renderer || "unknown")],
      };
    }

    if ((memfs.failed || 0) > 0 || effectiveNetErrors.length > 0 ||
        /CRC Mismatch|Invalid UnityFS|Failed to load/i.test(allErrText)) {
      const firstNet = effectiveNetErrors[0];
      return {
        code: "ASSET_OR_NETWORK_FAILURE",
        confidence: "high",
        summary: "Game asset download or integrity check failed" +
          (firstNet ? " (" + firstNet.url + " HTTP " + firstNet.status + ")" : "") + ".",
        tip: "Open Settings -> click ↻ Refresh Files (or Clear Cache) and retry on a stable connection.",
        evidence: [
          "memfsFailed=" + (memfs.failed || 0),
          "netErrors=" + effectiveNetErrors.length,
          firstNet ? ("firstNet=" + firstNet.url + " status=" + firstNet.status) : "bundle/CRC error in log",
        ],
      };
    }

    if ((fatal && fatal.kind === "WASM_OOM_OR_FRAGMENTATION") ||
        /Cannot enlarge memory|Out of memory|abort\(OOM\)|WebAssembly\.Memory\.grow/i.test(allErrText) ||
        (bn !== "RAM" && oomPct != null && oomPct < 10) ||
        (wasmPct != null && wasmPct < 10) ||
        (maxSpan != null && maxSpan < 96)) {
      return {
        code: "WASM_OOM_OR_FRAGMENTATION",
        confidence: "high",
        summary: "Hit the 4 GiB WebAssembly linear heap ceiling or fragmentation limit (oomLeft=" +
          (wasmPct ?? oomPct ?? "?") + "%, maxSpan=" + (maxSpan ?? "?") + " MB).",
        tip: "Click ✦ Free Memory in Settings before major area transitions or lower Render Scale.",
        evidence: [
          "oomLeft=" + (oomPct ?? "?") + "%",
          "maxSpan=" + (maxSpan ?? "?") + "MB",
          "wasmPeak=" + (d.peakMB ?? "?") + "MB",
        ],
      };
    }

    if (errors.some(function (e) { return e.kind === "video:error"; })) {
      return {
        code: "VIDEO_CODEC_ERROR",
        confidence: "high",
        summary: "A cutscene video (.webm) failed to decode or play right before the crash.",
        tip: "Please report this with the auto-filled diagnostics so we can inspect the exact cutscene file.",
        evidence: [errors.find(function (e) { return e.kind === "video:error"; }).msg],
      };
    }

    if (fatal || errors.some(function (e) {
      if (e.kind === "window:error" || e.kind === "promise:reject") return true;
      const msg = e.msg || "";
      if (/RuntimeError:|memory access out of bounds|unreachable|Aborted\(/i.test(msg)) return true;
      if (/NullReferenceException/i.test(msg) && !(bn === "RAM" && !d.endedReason && oomPct != null && oomPct < 15)) return true;
      return false;
    })) {
      const topErr = (fatal && fatal.msg) || (errors[errors.length - 1] && errors[errors.length - 1].msg) || "fatal engine error";
      return {
        code: "WASM_TRAP_OR_CSHARP_ABORT",
        confidence: "high",
        summary: "Engine or WASM runtime threw a fatal error: " + topErr.slice(0, 140),
        tip: "Click Report on GitHub (Auto-Filled) — the exact error and room are already captured.",
        evidence: ["error=" + topErr.slice(0, 160), "scene=" + (d.lastScene || d.bootPhase || "?")],
      };
    }

    if (!d.endedReason && (bn === "RAM" || oomPct == null || oomPct >= 15) &&
        (estTotal >= 2000 || (devMem != null && devMem <= 8) || isCrOS || (d.frozenCount || 0) > 0)) {
      const wasmNote = wasmPct != null ? (wasmPct + "%") : (last.freeMB != null ? (last.freeMB + " MB") : ((oomPct ?? "?") + "%"));
      return {
        code: "SYSTEM_RAM_TAB_KILL",
        confidence: (isCrOS || (devMem != null && devMem <= 4) || estTotal >= 2500) ? "high" : "medium",
        summary: "Browser/OS silently killed the tab (Aw, Snap! / OOM killer) with no JS/WASM/GPU error while total estimated process RAM reached ~" +
          estTotal + " MB" + (devMem ? " on a ~" + devMem + " GB device" : "") + (isCrOS ? " (ChromeOS)" : "") +
          ", even though WASM heap still had " + wasmNote + " free.",
        tip: "Close other tabs/apps, lower Scale to 0.75x or 0.5x in Settings, and save at a bench + reload the tab every ~60–90 min on 8 GB Chromebooks (browsers cannot shrink WASM memory once grown).",
        evidence: [
          "estTotal=" + estTotal + "MB (WASM=" + (last.heap ?? d.peakMB ?? "?") + " + MEMFS=" + (memfs.totalMB ?? "?") + " + Data=" + ((d.sceneArchive && d.sceneArchive.mb) ?? "?") + ")",
          "wasmLeft=" + wasmNote,
          "devMem=" + (devMem ?? "?") + "GB",
          "os=" + (d.osLabel || parseOsLabel(d.ua)),
          "frozen=" + (d.frozenCount || 0),
        ],
      };
    }

    if ((d.maxForegroundStallMs || 0) >= 8000) {
      return {
        code: "MAIN_THREAD_FREEZE",
        confidence: "medium",
        summary: "Main thread froze for " + d.maxForegroundStallMs + "ms before the session ended.",
        tip: "Click Report on GitHub (Auto-Filled) and mention what triggered the freeze.",
        evidence: ["maxStallMs=" + d.maxForegroundStallMs, "scene=" + (d.lastScene || d.bootPhase || "?")],
      };
    }

    return {
      code: "UNCLEAN_HARD_CRASH_UNKNOWN",
      confidence: "low",
      summary: "Tab ended abruptly without a clean unload or JS/GPU error (possible browser crash, tab discard, or force-close).",
      tip: "Click Report on GitHub (Auto-Filled) and add what happened right before it closed.",
      evidence: ["scene=" + (d.lastScene || d.bootPhase || "?"), "estTotal=" + estTotal + "MB", "oomLeft=" + (oomPct ?? "?") + "%"],
    };
  }

  function formatGpuLine(gpu) {
    if (!gpu) return "unknown";
    const parts = [gpu.backend || "unknown"];
    const name = gpu.description || gpu.renderer || gpu.device || gpu.vendor;
    if (name) parts.push(name);
    if (gpu.architecture && (!name || name.indexOf(gpu.architecture) === -1)) parts.push(gpu.architecture);
    if (gpu.isFallback) parts.push("(SW fallback)");
    if (gpu.maxBufferMB) parts.push("maxBuf=" + gpu.maxBufferMB + "MB");
    return parts.join(" | ");
  }

  function formatSceneLabel(data) {
    if (!data) return "";
    if (data.prevScene && data.lastScene && data.prevScene !== data.lastScene) {
      return data.prevScene + " -> " + data.lastScene;
    }
    return data.lastScene || data.bootPhase || "";
  }

  // ---- 6. Full & Compact Diagnostic Report Formatters ----
  function buildReport(data, opts) {
    data = data || S;
    if (typeof opts === "boolean") opts = { isCrash: opts };
    const compact = Boolean(opts && opts.compact);
    const isCrash = opts && typeof opts.isCrash === "boolean" ? opts.isCrash : Boolean(!data.endedReason && data !== S || data.fatal);
    const verdict = classifyCrash(data, isCrash);
    const samples = data.samples || [];
    const last = samples.length ? samples[samples.length - 1] : {};
    const saves = data.saveEvents || [];
    const errors = data.errors || [];
    const netErrors = data.netErrors || [];
    const trail = data.sceneTrail || [];
    const memfs = data.memfs || {};
    const sa = data.sceneArchive || {};
    const bld = data.build || {};
    const gpu = data.gpu || {};
    const nonWasm = Math.round(Math.max(last.jsUsed || 0, (memfs.totalMB || 0) + (sa.mb || 0)) * 10) / 10;
    const estTotal = last.estTot || Math.round(((last.heap || data.peakMB || 0) + nonWasm) * 10) / 10;
    const wasmActive = last.freeMB != null ? Math.max(0, Math.round((4080 - last.freeMB) * 10) / 10) : null;
    const estRss = wasmActive != null ? Math.round((wasmActive + nonWasm) * 10) / 10 : estTotal;

    const lines = [];
    lines.push("=== SILKSONG DIAGNOSTIC & CRASH REPORT (" + (data.version || "legacy") + ") ===");
    lines.push("VERDICT : " + verdict.code + " (" + verdict.confidence + " confidence)");
    lines.push("WHY     : " + verdict.summary);
    lines.push("SCENE   : " + (formatSceneLabel(data) || "unknown") +
      "  (gameState=" + (data.gameState ?? "?") + ", inMenu=" + (data.inMenu ?? "?") + ", profile=" + (data.profileId ?? "?") + ", boot=" + (data.bootPhase || "?") + ")");
    lines.push("BUILD   : boot=" + (bld.bootstrap || "?") + " content=" + (bld.content || "?") +
      " | host=" + (data.origin || "?") + (data.isIframe ? " (iframe)" : "") +
      " | assets=" + (bld.assetTier || "?") + (bld.assetFailovers ? " (fb=" + bld.assetFailovers + (bld.assetFailReason ? ":" + bld.assetFailReason : "") + ")" : "") +
      " | offline=" + (bld.offlineMode || "?") + " (" + (bld.cached ?? "?") + "/" + (bld.total ?? "?") + ", sw=" + (bld.sw ?? "?") + ")" +
      (bld.storageCaps ? " | " + bld.storageCaps : ""));
    lines.push("GPU     : " + formatGpuLine(gpu) +
      (bld.gfxReason ? " | why=" + bld.gfxReason : "") +
      (typeof bld.s3tc === "boolean" ? " | s3tc=" + (bld.s3tc ? "yes" : "no") : "") +
      (gpu.deviceLost ? " | LOST(" + gpu.deviceLost.reason + ")" : "") +
      (gpu.webglLost ? " | GL_LOST" : "") +
      (gpu.uncapturedCount ? " | gpuErrs=" + gpu.uncapturedCount + (gpu.oomErrorCount ? " (oom=" + gpu.oomErrorCount + ")" : "") : ""));
    lines.push("DEVICE  : " + (data.osLabel || parseOsLabel(data.ua)) +
      " | devMem=" + (data.deviceMemoryGB ?? "?") + "GB | cores=" + (data.cores ?? "?") +
      " | screen=" + (data.screen || "?") + " dpr=" + (data.nativeDpr ?? "?") + " scale=" + (data.renderScale ?? "?") + "x canvas=" + (data.canvasSize || "?"));
    lines.push("RAM     : estChrome=~" + estTotal + "MB (peak " + (data.peakEstTotalMB || estTotal) + "MB) | " +
      "WASM sbrk=" + (last.sbrk ?? "?") + "MB / commit=" + (last.heap ?? data.peakMB ?? "?") + "MB [oomLeft=" + (last.oomLeftPct ?? "?") + "% (" + (last.bn || "WASM") + ", min " + (data.minOomLeftPct ?? "?") + "%), free=" + (last.freeMB ?? "?") + "MB, maxSpan=" + (last.maxSpanMB ?? "?") + "MB] | " +
      "Cache=" + (memfs.totalMB ?? 0) + "MB (paged=" + (memfs.pagedCacheMB ?? 0) + "MB, disk=" + (memfs.diskBackedMB ?? 0) + "MB, bundles=" + (memfs.bundles ?? 0) + ") | AudioPCM=" + (last.audioMB ?? "?") + "MB | GpuTex=" + (gpu.liveTexMB ?? last.gpuTexMB ?? "?") + "MB (peak " + (gpu.peakTexMB ?? "?") + "MB) | JS=" + (last.jsUsed ?? "?") + "/" + (last.jsLimit ?? "?") + "MB | fps=" + (last.fps ?? "?"));
    lines.push("SESSION : id=" + data.sessionId + " | started=" + data.startedAtIso +
      " | ended=" + (data.endedReason || (isCrash ? "HARD TAB KILL (no clean unload)" : "ACTIVE (running)")) +
      " | vis=" + (data.visibility || "?") + " | freezes=" + (data.frozenCount || 0) + " | maxStall=" + (data.maxForegroundStallMs || 0) + "ms");

    if (data.fatal) {
      lines.push("FATAL   : +" + data.fatal.t + "ms [" + data.fatal.kind + "] @" + (data.fatal.scene || "?") + " " + data.fatal.msg);
    }
    if (data.lastFetch) {
      lines.push("LAST_IO : +" + data.lastFetch.t + "ms " + data.lastFetch.url + " -> " + data.lastFetch.status +
        ((memfs.inFlight && memfs.inFlight.length) ? (" | inFlight=[" + memfs.inFlight.join(", ") + "]") : ""));
    }

    if (trail.length) {
      lines.push("");
      lines.push("SCENE TRAIL (last " + Math.min(trail.length, compact ? 10 : 30) + "):");
      trail.slice(compact ? -10 : -30).forEach(function (tr) {
        lines.push("  +" + tr.t + "ms  " + tr.scene + " (gs=" + tr.gs + ", wasm=" + tr.wasmMB + "MB, memfs=" + tr.memfsMB + "MB, oom=" + (tr.oomPct ?? "?") + "%)");
      });
    }

    if (errors.length || (memfs.errors && memfs.errors.length)) {
      lines.push("");
      const sliceErr = errors.slice(compact ? -10 : -40);
      lines.push("ERRORS & WARNINGS (" + errors.length + " total" + (compact && errors.length > 10 ? ", last 10" : "") + "):");
      sliceErr.forEach(function (er) {
        lines.push("  +" + er.t + "ms [" + er.kind + "]" + (er.count > 1 ? " x" + er.count : "") +
          " @" + (er.scene || "?") + " " + er.msg + (er.stack && !compact ? "\n    stack: " + er.stack : ""));
      });
      (memfs.errors || []).forEach(function (be) {
        lines.push("  [memfs] " + be);
      });
    }

    if (netErrors.length) {
      lines.push("");
      lines.push("FAILED FETCHES (" + netErrors.length + "):");
      netErrors.slice(compact ? -6 : -25).forEach(function (ne) {
        lines.push("  +" + ne.t + "ms HTTP " + ne.status + " " + ne.url + " (" + ne.ms + "ms)" + (ne.err ? " " + ne.err : ""));
      });
    }

    if (saves.length) {
      lines.push("");
      lines.push("SAVE FLUSHES (" + saves.length + "):");
      saves.slice(compact ? -4 : -16).forEach(function (sv) {
        lines.push("  +" + sv.t + "ms " + (sv.scene || "?") + " " + sv.heapBefore + "->" + sv.heapPeak + "MB (+" + sv.delta + "MB)" + (sv.over4080 ? " *4080*" : ""));
      });
    }

    lines.push("");
    const tailN = compact ? 6 : 20;
    lines.push("TAIL (last " + Math.min(samples.length, tailN) + " 1Hz: ms | scene | estTot | wasm | memfs | oom% | maxSpan | js | fps):");
    samples.slice(-tailN).forEach(function (sp) {
      lines.push("  " + sp.t + " | " + (sp.scene || "-") + " | " + (sp.estTot ?? "?") + " | " + sp.heap +
        " | " + (sp.memfs ?? "?") + " | " + (sp.oomLeftPct ?? "?") + "% | " + (sp.maxSpanMB ?? "?") +
        " | " + (sp.jsUsed ?? "?") + " | " + sp.fps);
    });

    if (!compact) {
      lines.push("");
      lines.push("USER AGENT: " + data.ua);
      if ((data.events || []).length) {
        lines.push("");
        lines.push("EVENTS (" + data.events.length + "):");
        data.events.slice(-60).forEach(function (ev) {
          lines.push("  +" + ev.t + "ms [" + ev.kind + "]" + (ev.count > 1 ? " x" + ev.count : "") + " " + ev.msg);
        });
      }
      if ((data.hires || []).length) {
        lines.push("");
        lines.push("HI-RES TAIL (last 40 frames, ms / wasmMB):");
        data.hires.slice(-40).forEach(function (hr) {
          lines.push("  " + hr.t + "  " + hr.heap);
        });
      }
    }

    let out = lines.join("\n");
    if (compact && opts && opts.maxChars && out.length > opts.maxChars) {
      out = out.slice(0, opts.maxChars - 22) + "\n...[trimmed for URL]";
    }
    return out;
  }

  function buildGithubIssueUrl(data, isCrash) {
    let target = data;
    let crashFlag = isCrash;
    if (!target) {
      if (S.fatal) {
        target = S;
        crashFlag = true;
      } else if (savedLastCrash && savedLastCrash.endedEpochMs &&
          (Date.now() - savedLastCrash.endedEpochMs) <= LAST_CRASH_AUTO_ATTACH_MS) {
        target = savedLastCrash;
        crashFlag = true;
      } else {
        target = S;
        crashFlag = false;
      }
    }
    if (typeof crashFlag !== "boolean") {
      crashFlag = Boolean(target !== S || target.fatal);
    }

    const verdict = classifyCrash(target, crashFlag);
    const sceneLbl = formatSceneLabel(target);
    const gpu = target.gpu || {};
    const gpuShort = gpu.description || gpu.renderer || gpu.device || gpu.vendor || "Unknown GPU";
    const sysStr = (target.osLabel || parseOsLabel(target.ua)) +
      " · " + gpuShort +
      (target.deviceMemoryGB ? (" · ~" + target.deviceMemoryGB + " GB deviceMemory") : "") +
      (target.cores ? (" · " + target.cores + " cores") : "") +
      (target.renderScale ? (" · Scale " + target.renderScale + "x") : "");

    const baseParams = {
      template: "bug_report.yml",
      title: crashFlag
        ? ("[Bug]: Crash in " + (sceneLbl || "game") + " (" + verdict.code + ")")
        : ("[Bug]: " + (sceneLbl ? "Issue in " + sceneLbl : "")),
      location: sceneLbl || "",
      renderer: mapRendererDropdown(target.ua, gpu.backend),
      system: sysStr,
    };
    if (crashFlag) baseParams.category = "Crash / Freeze / Out of Memory (OOM)";

    // Shrink diagnostics budget dynamically until the full encoded URL fits cleanly under MAX_ISSUE_URL_LEN.
    for (let budget = 3400; budget >= 900; budget -= 500) {
      const params = new URLSearchParams(baseParams);
      params.set("diagnostics", buildReport(target, { compact: true, isCrash: crashFlag, maxChars: budget }));
      const url = ISSUES_BASE + "?" + params.toString();
      if (url.length <= MAX_ISSUE_URL_LEN || budget === 900) {
        return url;
      }
    }
    return ISSUES_CHOOSE;
  }

  function copyText(text, onOk) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        if (onOk) onOk();
      }).catch(function () { fallbackCopy(text, onOk); });
    } else {
      fallbackCopy(text, onOk);
    }
  }
  function fallbackCopy(text, onOk) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
      (document.body || document.documentElement).appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand("copy");
      ta.remove();
      if (onOk) onOk();
    } catch (_) {}
  }

  function downloadReport(data, filename, mime) {
    const blob = new Blob([data], { type: mime });
    const anchor = document.createElement("a");
    const url = URL.createObjectURL(blob);
    try {
      anchor.href = url;
      anchor.download = filename;
      (document.body || document.documentElement).appendChild(anchor);
      anchor.click();
    } finally {
      anchor.remove();
      setTimeout(function () {
        try { URL.revokeObjectURL(url); } catch (_) {}
      }, 60000);
    }
  }

  // ---- 7. Interactive Crash & Diagnostics Modal ----
  function showCrashBanner(initialData, isManualDiag) {
    const existing = document.getElementById("ss-crashtrack-modal");
    if (existing) existing.remove();

    let activeData = initialData;
    let activeIsCrash = !isManualDiag || Boolean(initialData && initialData.fatal);

    const wrap = document.createElement("div");
    wrap.id = "ss-crashtrack-modal";
    wrap.style.cssText = "position:fixed;inset:0;z-index:100002;background:rgba(11,13,17,0.96);color:#e6edf3;" +
      "font:12px/1.48 ui-monospace,'Cascadia Code',Consolas,monospace;padding:16px;overflow:auto;";

    const bar = document.createElement("div");
    bar.style.cssText = "position:sticky;top:0;display:flex;flex-wrap:wrap;align-items:center;gap:8px;" +
      "background:#13171e;padding:10px 14px;margin:-16px -16px 14px;border-bottom:1px solid #262e3a;";

    const title = document.createElement("b");
    title.style.cssText = "font:600 12px/1.2 ui-monospace,'Cascadia Code',Consolas,monospace;letter-spacing:0.08em;text-transform:uppercase;";
    const meta = document.createElement("span");
    meta.style.cssText = "color:#8b949e;font-size:11.5px;margin-right:auto;";

    const btnCss = "padding:6px 10px;cursor:pointer;border-radius:6px;font:11.5px/1.2 ui-monospace,Consolas,monospace;" +
      "background:#151a22;color:#e6edf3;border:1px solid #262e3a;";

    const tabWrap = document.createElement("div");
    tabWrap.style.cssText = "display:inline-flex;gap:4px;";
    const tabCur = document.createElement("button");
    tabCur.type = "button";
    tabCur.textContent = "Current Session";
    const tabLast = document.createElement("button");
    tabLast.type = "button";
    tabLast.textContent = "Last Crash";

    const reportLink = document.createElement("a");
    reportLink.target = "_blank";
    reportLink.rel = "noopener noreferrer";
    reportLink.textContent = "Report on GitHub (Auto-Filled)";

    const btnWebgl2 = document.createElement("button");
    btnWebgl2.type = "button";
    btnWebgl2.textContent = "Switch to WebGL 2.0 & Reload";
    btnWebgl2.style.cssText = btnCss + "display:none;border-color:rgba(88,213,201,0.55);background:rgba(88,213,201,0.14);color:#7cebe0;font-weight:600;";
    btnWebgl2.onclick = function () {
      try {
        localStorage.setItem("ss_gfx_backend", "webgl2");
        localStorage.removeItem("ss_webgpu_fallback");
        sessionStorage.removeItem("ss_webgl2_autoreload");
        localStorage.removeItem(KEY);
      } catch (_) {}
      try { window.__ssAllowUnload = true; } catch (_) {}
      try { window.location.reload(); } catch (_) {}
    };

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.textContent = "Copy Report";
    copyBtn.style.cssText = btnCss + "border-color:rgba(88,213,201,0.45);color:#58d5c9;";

    const downloadText = document.createElement("button");
    downloadText.type = "button";
    downloadText.textContent = "Download .txt";
    downloadText.style.cssText = btnCss;

    const downloadJson = document.createElement("button");
    downloadJson.type = "button";
    downloadJson.textContent = "Download .json";
    downloadJson.style.cssText = btnCss;

    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close";
    close.style.cssText = btnCss;

    const notice = document.createElement("div");
    notice.style.cssText = "margin:0 0 12px;padding:10px 12px;border-radius:6px;font-size:12px;";

    const pre = document.createElement("pre");
    pre.style.cssText = "white-space:pre-wrap;word-break:break-word;color:#9aa7b8;background:#0f131a;" +
      "border:1px solid #262e3a;border-radius:6px;padding:12px;margin:0;";

    function render() {
      const verdict = classifyCrash(activeData, activeIsCrash);
      const fullText = buildReport(activeData, { compact: false, isCrash: activeIsCrash });
      const issueUrl = buildGithubIssueUrl(activeData, activeIsCrash);

      title.textContent = activeIsCrash ? "SESSION CRASH REPORT" : "DIAGNOSTICS";
      title.style.color = activeIsCrash ? "#f85149" : "#58d5c9";
      meta.textContent = verdict.code + " · WASM peak " + (activeData.peakMB ?? "?") + " MB · estTotal " +
        (activeData.peakEstTotalMB ?? activeData.peakMB ?? "?") + " MB";

      reportLink.href = issueUrl;
      reportLink.style.cssText = btnCss + "text-decoration:none;display:inline-flex;align-items:center;font-weight:600;" +
        (activeIsCrash
          ? "border-color:rgba(248,81,73,0.65);background:rgba(248,81,73,0.18);color:#ffa198;"
          : "border-color:rgba(88,213,201,0.55);background:rgba(88,213,201,0.14);color:#7cebe0;");
      reportLink.onclick = function () {
        copyText(fullText);
      };

      copyBtn.onclick = function () {
        copyText(fullText, function () {
          copyBtn.textContent = "Copied!";
          setTimeout(function () { copyBtn.textContent = "Copy Report"; }, 2000);
        });
      };
      downloadText.onclick = function () {
        downloadReport(fullText, "silksong-diag-" + activeData.sessionId + ".txt", "text/plain");
      };
      downloadJson.onclick = function () {
        downloadReport(JSON.stringify(activeData, null, 1),
          "silksong-diag-" + activeData.sessionId + ".json", "application/json");
      };

      const isBad = activeIsCrash || verdict.code !== "ACTIVE_SESSION_HEALTHY";
      notice.style.background = activeIsCrash ? "rgba(248,81,73,0.12)" : (isBad ? "rgba(216,169,100,0.12)" : "rgba(88,213,201,0.08)");
      notice.style.border = "1px solid " + (activeIsCrash ? "rgba(248,81,73,0.45)" : (isBad ? "rgba(216,169,100,0.45)" : "rgba(88,213,201,0.35)"));
      notice.innerHTML = "";
      const h = document.createElement("div");
      h.style.cssText = "font-weight:600;margin-bottom:4px;color:" + (activeIsCrash ? "#ffa198" : "#e6edf3") + ";";
      h.textContent = (activeIsCrash ? "Likely Cause: " : "Status: ") + verdict.code + " — " + verdict.summary;
      const tip = document.createElement("div");
      tip.style.cssText = "color:#c9d1d9;";
      tip.textContent = "Tip: " + verdict.tip + " (Clicking 'Report on GitHub (Auto-Filled)' pre-fills your room, GPU, memory breakdown, and error log automatically.)";
      notice.appendChild(h);
      notice.appendChild(tip);

      if (savedLastCrash && savedLastCrash.sessionId !== S.sessionId) {
        tabWrap.style.display = "inline-flex";
        tabCur.style.cssText = btnCss + (activeData === S ? "border-color:#58d5c9;color:#58d5c9;" : "opacity:0.7;");
        tabLast.style.cssText = btnCss + (activeData === savedLastCrash ? "border-color:#f85149;color:#ffa198;" : "opacity:0.7;");
      } else {
        tabWrap.style.display = "none";
      }

      const showWebgl2Btn = verdict.code === "GPU_WEBGPU_DEVICE_LOST" ||
        (activeIsCrash && activeData.gpu && activeData.gpu.backend === "WebGPU");
      btnWebgl2.style.display = showWebgl2Btn ? "inline-flex" : "none";

      pre.textContent = fullText;
    }

    tabCur.onclick = function () {
      activeData = S;
      activeIsCrash = Boolean(S.fatal);
      render();
    };
    tabLast.onclick = function () {
      if (!savedLastCrash) return;
      activeData = savedLastCrash;
      activeIsCrash = true;
      render();
    };

    function onKey(ev) {
      if (ev.key === "Escape") closeModal();
    }
    function closeModal() {
      document.removeEventListener("keydown", onKey, true);
      wrap.remove();
    }
    close.onclick = closeModal;
    document.addEventListener("keydown", onKey, true);

    tabWrap.appendChild(tabCur);
    tabWrap.appendChild(tabLast);
    bar.appendChild(title);
    bar.appendChild(meta);
    bar.appendChild(tabWrap);
    bar.appendChild(btnWebgl2);
    bar.appendChild(reportLink);
    bar.appendChild(copyBtn);
    bar.appendChild(downloadText);
    bar.appendChild(downloadJson);
    bar.appendChild(close);
    wrap.appendChild(bar);
    wrap.appendChild(notice);
    wrap.appendChild(pre);
    (document.body || document.documentElement).appendChild(wrap);
    render();
  }

  async function showUncleanSession(data) {
    if (data.ownerTracked && locks && !data.fatal) {
      try {
        const { held } = await locks.query();
        if (held.some(function (lock) { return lock.name === OWNER_LOCK_PREFIX + data.sessionId; })) return;
      } catch (_) {}
    }
    const priorVerdict = classifyCrash(data, true);
    const meaningfulCrash = Boolean(
      data.fatal ||
      priorVerdict.code !== "UNCLEAN_HARD_CRASH_UNKNOWN" ||
      data.lastScene != null ||
      (data.peakMB || 0) > 512 ||
      (data.samples || []).length >= 15
    );
    if (!meaningfulCrash) return;
    if (!data.endedEpochMs) data.endedEpochMs = Date.now();
    savedLastCrash = data;
    persistToKey(LAST_CRASH_KEY, data);
    if (document.body) showCrashBanner(data, false);
    else document.addEventListener("DOMContentLoaded", function () { showCrashBanner(data, false); }, { once: true });
    console.warn("[crashtrack] previous session crashed; verdict=" + classifyCrash(data, true).code + " peak=" + data.peakMB + "MB");
  }

  if (priorCrash) showUncleanSession(priorCrash);

  window.__ssOomMetrics = {
    sample: sampleOomMetrics,
    latest: function () { return lastOomSnapshot || sampleOomMetrics(false); },
    subscribe: function (fn) {
      if (typeof fn !== "function") return function () {};
      oomListeners.add(fn);
      return function () { oomListeners.delete(fn); };
    },
  };
  window.ssGetOomMetrics = sampleOomMetrics;
  window.ssClassifyCrash = classifyCrash;
  window.ssBuildReport = buildReport;
  window.ssBuildIssueUrl = buildGithubIssueUrl;
  window.ssGetLastCrash = function () { return savedLastCrash; };
  window.ssDownloadReport = function () {
    try { sampleOomMetrics(false); refreshRuntimeMeta(); } catch (_) {}
    showCrashBanner(S, true);
  };
  window.ssClearCrashLog = function () {
    savedLastCrash = null;
    try { localStorage.removeItem(KEY); } catch (_) {}
    try { localStorage.removeItem(LAST_CRASH_KEY); } catch (_) {}
    console.log("[crashtrack] cleared");
  };

  console.log("[crashtrack] " + VERSION + " armed. heapMax=" + mb(HEAP_MAX) +
    "MB. ssGetOomMetrics() / ssDownloadReport() / ssBuildIssueUrl() / ssClearCrashLog().");
})();
