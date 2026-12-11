/* staged-w-pt.loader954.js — Task 954 Master Unified Standalone Baked Loader.
 * Self-contained promotion-ready loader requiring ZERO HTML <script> injection:
 *   - L4: 851 provider/release + oom_transition_reclaim_patch954 (v7, 31 transactional hooks, synthetic-only GM+384, C shadow stack)
 *   - L5: postfx_uber_bloom_patch954 (live array validation, strict try/catch en=0, 24-slot preflight)
 *   - L6: gameplay_save_restore_snippet954 (v3 transactional)
 *   - L7: root_a_tk2d_and_fsm_parity_patch954 (C shadow-stack GC rooting, teardown guard, stale toStatePtr repair)
 *   - L8: webgl_departure_reconciler_patch954 (Il2CppArray capacity check + finite height guard)
 *   - L9: shared_method_divergence_reconciler_patch954 (v3, slot 48901, 4GiB/grow/ownership safe)
 *   - L10: coroutine_closure_reconciler_patch954 (compare-before-write completion + live helper preflight)
 *   - L11: Stage 954 unified early-receiveInstance coordinator + canonical global aliases.
 * Lineage header preserved below from staged-w-pt.loader905/933:
 * = staged-w-pt.loader896.js prefix (sha256 9e64a7b2f88e7f54…, 886 OOM-harness
 *   base: CAND loader + L4 851/860/886 layers, byte-identical below) with the L5
 *   block rebuilt from postfx_restore_snippet905.js (sha256 4ce1e4dd4267aede…:
 *   BGL VERTEX|FRAGMENT visibility fix + 895 explicit-pass-0 uberRestored +
 *   889-verbatim bloomRestored + dims guards + __postfxRestored905), and the
 *   L6 block carried byte-identical from loader896
 *   (gameplay_save_restore_snippet896.js, sha256 d8ebb84486e03264…).
 * Line endings normalized to CRLF (loader896 style). 886-part bytes are
 * untouched from loader896 (verified below: sha256 of the prefix).
 */
function createUnityInstance(t, n, l) {
    function c(e, t) {
        if (!c.aborted && n.showBanner)
            return "error" == t && (c.aborted = !0),
            n.showBanner(e, t);
        switch (t) {
        case "error":
            console.error(e);
            break;
        case "warning":
            console.warn(e);
            break;
        default:
            console.log(e)
        }
    }
    function r(e) {
        var t = e.reason || e.error
          , n = t ? t.toString() : e.message || e.reason || ""
          , r = t && t.stack ? t.stack.toString() : "";
        (n += "\n" + (r = r.startsWith(n) ? r.substring(n.length) : r).trim()) && b.stackTraceRegExp && b.stackTraceRegExp.test(n) && x(n, e.filename || t && (t.fileName || t.sourceURL) || "", e.lineno || t && (t.lineNumber || t.line) || 0)
    }
    function e(e, t, n) {
        var r = e[t];
        void 0 !== r && r || (console.warn('Config option "' + t + '" is missing or empty. Falling back to default value: "' + n + '". Consider updating your WebGL template to include the missing config option.'),
        e[t] = n)
    }
    l = l || function() {}
    ;
    var o, b = {
        canvas: t,
        webglContextAttributes: {
            preserveDrawingBuffer: !1,
            powerPreference: 2
        },
        wasmFileSize: 82574276,
        cacheControl: function(e) {
            return e == b.dataUrl || e.match(/\.bundle/) ? "must-revalidate" : "no-store"
        },
        streamingAssetsUrl: "StreamingAssets",
        downloadProgress: {},
        deinitializers: [],
        intervals: {},
        setInterval: function(e, t) {
            e = window.setInterval(e, t);
            return this.intervals[e] = !0,
            e
        },
        clearInterval: function(e) {
            delete this.intervals[e],
            window.clearInterval(e)
        },
        preRun: [],
        postRun: [],
        print: function(e) {
            console.log(e)
        },
        printErr: function(e) {
            console.error(e),
            "string" == typeof e && -1 != e.indexOf("wasm streaming compile failed") && (-1 != e.toLowerCase().indexOf("mime") ? c('HTTP Response Header "Content-Type" configured incorrectly on the server for file ' + b.codeUrl + ' , should be "application/wasm". Startup time performance will suffer.', "warning") : c('WebAssembly streaming compilation failed! This can happen for example if "Content-Encoding" HTTP header is incorrectly enabled on the server for file ' + b.codeUrl + ", but the file is not pre-compressed on disk (or vice versa). Check the Network tab in browser Devtools to debug server header configuration.", "warning"))
        },
        locateFile: function(e) {
            return e
        },
        disabledCanvasEvents: ["contextmenu", "dragstart"]
    };
    for (o in e(n, "companyName", "Unity"),
    e(n, "productName", "WebGL Player"),
    e(n, "productVersion", "1.0"),
    n)
        b[o] = n[o];
    b.streamingAssetsUrl = (n.streamingAssetsUrl && /^https?:\/\//.test(n.streamingAssetsUrl)) ? n.streamingAssetsUrl : new URL("StreamingAssets",document.querySelector('base').href).href;
    var a = b.disabledCanvasEvents.slice();
    function i(e) {
        e.preventDefault()
    }
    a.forEach(function(e) {
        t.addEventListener(e, i)
    }),
    window.addEventListener("error", r),
    window.addEventListener("unhandledrejection", r);
    var s = ""
      , d = "";
    function u(e) {
        document.webkitCurrentFullScreenElement === t ? t.style.width && (s = t.style.width,
        d = t.style.height,
        t.style.width = "100%",
        t.style.height = "100%") : s && (t.style.width = s,
        t.style.height = d,
        d = s = "")
    }
    document.addEventListener("webkitfullscreenchange", u),
    b.deinitializers.push(function() {
        for (var e in b.disableAccessToMediaDevices(),
        a.forEach(function(e) {
            t.removeEventListener(e, i)
        }),
        window.removeEventListener("error", r),
        window.removeEventListener("unhandledrejection", r),
        document.removeEventListener("webkitfullscreenchange", u),
        b.intervals)
            window.clearInterval(e);
        b.intervals = {}
    }),
    b.QuitCleanup = function() {
        for (var e = 0; e < b.deinitializers.length; e++)
            b.deinitializers[e]();
        b.deinitializers = [],
        "function" == typeof b.onQuit && b.onQuit()
    }
    ;
    var f, h, m, p, g, w, v, y, k, _ = {
        Module: b,
        SetFullscreen: function() {
            if (b.SetFullscreen)
                return b.SetFullscreen.apply(b, arguments);
            b.print("Failed to set Fullscreen mode: Player not loaded yet.")
        },
        SendMessage: function() {
            if (b.SendMessage)
                return b.SendMessage.apply(b, arguments);
            b.print("Failed to execute SendMessage: Player not loaded yet.")
        },
        Quit: function() {
            return new Promise(function(e, t) {
                b.shouldQuit = !0,
                b.onQuit = e
            }
            )
        },
        GetMetricsInfo: function() {
            var e = Number(b._getMetricsInfo()) >>> 0
              , t = (4 + e) >>> 0
              , n = (4 + t) >>> 0
              , r = (8 + n) >>> 0
              , o = (8 + r) >>> 0
              , a = (4 + o) >>> 0
              , i = (4 + a) >>> 0
              , s = (8 + i) >>> 0
              , l = (8 + s) >>> 0
              , c = (4 + l) >>> 0
              , d = (4 + c) >>> 0
              , u = (4 + d) >>> 0;
            return {
                totalWASMHeapSize: b.HEAPU32[e >>> 2],
                usedWASMHeapSize: b.HEAPU32[t >>> 2],
                totalJSHeapSize: b.HEAPF64[n >>> 3],
                usedJSHeapSize: b.HEAPF64[r >>> 3],
                pageLoadTime: b.HEAPU32[o >>> 2],
                pageLoadTimeToFrame1: b.HEAPU32[a >>> 2],
                fps: b.HEAPF64[i >>> 3],
                movingAverageFps: b.HEAPF64[s >>> 3],
                assetLoadTime: b.HEAPU32[l >>> 2],
                webAssemblyStartupTime: b.HEAPU32[c >>> 2] - (b.webAssemblyTimeStart || 0),
                codeDownloadTime: b.HEAPU32[d >>> 2],
                gameStartupTime: b.HEAPU32[u >>> 2],
                numJankedFrames: b.HEAPU32[(4 + u) >>> 2]
            }
        }
    };
    function x(e, t, n) {
        -1 == e.indexOf("fullscreen error") && (b.startupErrorHandler ? b.startupErrorHandler(e, t, n) : b.errorHandler && b.errorHandler(e, t, n) || (console.log("Invoking error handler due to\n" + e),
        "function" == typeof dump && dump("Invoking error handler due to\n" + e),
        x.didShowErrorMessage || (-1 != (e = "An error occurred running the Unity content on this page. See your browser JavaScript console for more info. The error was:\n" + e).indexOf("DISABLE_EXCEPTION_CATCHING") ? e = "An exception has occurred, but exception handling has been disabled in this build. If you are the developer of this content, enable exceptions in your project WebGL player settings to be able to catch the exception or see the stack trace." : -1 != e.indexOf("Cannot enlarge memory arrays") ? e = "Out of memory. If you are the developer of this content, try allocating more memory to your WebGL build in the WebGL player settings." : -1 == e.indexOf("Invalid array buffer length") && -1 == e.indexOf("Invalid typed array length") && -1 == e.indexOf("out of memory") && -1 == e.indexOf("could not allocate memory") || (e = "The browser could not allocate enough memory for the WebGL content. If you are the developer of this content, try allocating less memory to your WebGL build in the WebGL player settings."),
        alert(e),
        x.didShowErrorMessage = !0)))
    }
    var startupFailed = false;
    function S(e, t) {
        if (startupFailed) return;
        if ("symbolsUrl" != e) {
            var n = b.downloadProgress[e]
              , r = (n = n || (b.downloadProgress[e] = {
                started: !1,
                finished: !1,
                lengthComputable: !1,
                total: 0,
                loaded: 0
            }),
            "object" != typeof t || "progress" != t.type && "load" != t.type || (n.started || (n.started = !0,
            n.lengthComputable = t.lengthComputable),
            n.total = t.total,
            n.loaded = t.loaded,
            "load" == t.type && (n.finished = !0)),
            0)
              , o = 0
              , a = 0
              , i = 0
              , s = 0;
            for (e in b.downloadProgress) {
                if (!(n = b.downloadProgress[e]).started)
                    return;
                a++,
                n.lengthComputable ? (r += n.loaded,
                o += n.total,
                i++) : n.finished || s++
            }
            l(.9 * (a ? (a - s - (o ? i * (o - r) / o : 0)) / a : 0))
        }
    }
    function E() {
        var e = this;
        this.isConnected = this.connect().then(function() {
            return e.cleanUpCache()
        }),
        this.isConnected.catch(function(e) {
            e = "Error when initializing cache: " + e,
            console.log("[UnityCache] " + e)
        })
    }
    function C(e) {
        console.log("[UnityCache] " + e)
    }
    function U(e) {
        return U.link = U.link || document.createElement("a"),
        U.link.href = e,
        U.link.href
    }
    b.SystemInfo = function() {
        var e, t, n, r, o, a = navigator.userAgent + " ", i = [["Firefox", "Firefox"], ["OPR", "Opera"], ["Edg", "Edge"], ["SamsungBrowser", "Samsung Browser"], ["Trident", "Internet Explorer"], ["MSIE", "Internet Explorer"], ["Chrome", "Chrome"], ["CriOS", "Chrome on iOS Safari"], ["FxiOS", "Firefox on iOS Safari"], ["Safari", "Safari"]];
        function s(e, t, n) {
            return (e = RegExp(e, "i").exec(t)) && e[n]
        }
        for (var l = 0; l < i.length; ++l)
            if (t = s(i[l][0] + "[/ ](.*?)[ \\)]", a, 1)) {
                e = i[l][1];
                break
            }
        "Safari" == e && (t = s("Version/(.*?) ", a, 1)),
        "Internet Explorer" == e && (t = s("rv:(.*?)\\)? ", a, 1) || t);
        for (var c = [["Windows (.*?)[;)]", "Windows"], ["Android ([0-9_.]+)", "Android"], ["iPhone OS ([0-9_.]+)", "iPhoneOS"], ["iPad.*? OS ([0-9_.]+)", "iPadOS"], ["FreeBSD( )", "FreeBSD"], ["OpenBSD( )", "OpenBSD"], ["Linux|X11()", "Linux"], ["Mac OS X ([0-9_\\.]+)", "MacOS"], ["bot|google|baidu|bing|msn|teoma|slurp|yandex", "Search Bot"]], d = 0; d < c.length; ++d)
            if (r = s(c[d][0], a, 1)) {
                n = c[d][1],
                r = r.replace(/_/g, ".");
                break
            }
        var u;
        function f() {
            try {
                return window.WebAssembly ? WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 5, 3, 1, 0, 1, 10, 13, 1, 11, 0, 65, 0, 65, 0, 65, 1, 252, 11, 0, 11])) ? WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 11, 1, 9, 1, 1, 125, 32, 0, 252, 0, 26, 11])) ? WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 10, 1, 8, 1, 1, 126, 32, 0, 194, 26, 11])) ? WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 9, 1, 7, 0, 65, 0, 253, 15, 26, 11])) ? !!WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 10, 1, 8, 0, 6, 64, 1, 25, 1, 11, 11])) || "wasm-exceptions" : "wasm-simd128" : "sign-extend" : "non-trapping fp-to-int" : "bulk-memory" : "WebAssembly"
            } catch (e) {
                return "Exception: " + e
            }
        }
        r = {
            "NT 5.0": "2000",
            "NT 5.1": "XP",
            "NT 5.2": "Server 2003",
            "NT 6.0": "Vista",
            "NT 6.1": "7",
            "NT 6.2": "8",
            "NT 6.3": "8.1",
            "NT 10.0": "10"
        }[r] || r,
        webgpuVersion = 0,
        (h = document.createElement("canvas")) && (u = (m = h.getContext("webgl2")) ? 2 : 0,
        m || (m = h && h.getContext("webgl")) && (u = 1),
        m && (o = m.getExtension("WEBGL_debug_renderer_info") && m.getParameter(37446) || m.getParameter(7937)),
        webgpuVersion = navigator.gpu ? 1 : 0);
        var h = "undefined" != typeof SharedArrayBuffer
          , m = "object" == typeof WebAssembly && "function" == typeof WebAssembly.compile
          , b = m && !0 === f();
        return {
            width: screen.width,
            height: screen.height,
            userAgent: a.trim(),
            browser: e || "Unknown browser",
            browserVersion: t || "Unknown version",
            mobile: /Mobile|Android|iP(ad|hone)/.test(navigator.appVersion),
            os: n || "Unknown OS",
            osVersion: r || "Unknown OS Version",
            gpu: o || "Unknown GPU",
            language: navigator.userLanguage || navigator.language,
            hasWebGL: u,
            hasWebGPU: webgpuVersion,
            hasCursorLock: !!document.body.requestPointerLock,
            hasFullscreen: !!document.body.requestFullscreen || !!document.body.webkitRequestFullscreen,
            hasThreads: h,
            hasWasm: m,
            hasWasm2023: b,
            missingWasm2023Feature: b ? null : f(),
            hasWasmThreads: !1
        }
    }(),
    b.abortHandler = function(e) {
        return x(e, "", 0),
        !0
    }
    ,
    Error.stackTraceLimit = Math.max(Error.stackTraceLimit || 0, 50),
    b.readBodyWithProgress = function(a, i, s, v) {
        var w = !!v && !!s
          , e = a.body ? a.body.getReader() : void 0
          , l = null !== a.headers.get("Content-Length") && void 0 !== a.headers.get("Content-Length")
          , c = function(e, t) {
            if (!t)
                return 0;
            var t = e.headers.get("Content-Encoding")
              , n = parseInt(e.headers.get("Content-Length"))
              , r = 536870912;
            switch (t) {
            case "br":
                return Math.min(Math.round(2 * n), r);
            case "gzip":
                return Math.min(Math.round(1.6 * n), r);
            default:
                return n
            }
        }(a, l)
          , d = w ? null : new Uint8Array(c)
          , u = w ? null : []
          , f = 0
          , h = 0;
        return l || console.warn("[UnityCache] Response is served without Content-Length header. Please reconfigure server to include valid Content-Length for better download performance."),
        function o() {
            return void 0 === e ? a.arrayBuffer().then(function(e) {
                var t = new Uint8Array(e);
                return i({
                    type: "progress",
                    response: a,
                    total: e.length,
                    loaded: 0,
                    lengthComputable: l,
                    chunk: s ? t : null
                }),
                w ? t.length : t
            }) : e.read().then(function(e) {
                if (e.done) {
                    if (w)
                        return f;
                    if (f === c)
                        return d;
                    if (f < c)
                        return d.slice(0, f);
                    for (var t = new Uint8Array(f), n = (t.set(d, 0),
                    h), r = 0; r < u.length; ++r)
                        t.set(u[r], n),
                        n += u[r].length;
                    return t
                }
                if (w)
                    return f += e.value.length,
                    i({
                        type: "progress",
                        response: a,
                        total: Math.max(c, f),
                        loaded: f,
                        lengthComputable: l,
                        chunk: s ? e.value : null
                    }),
                    o();
                return f + e.value.length <= d.length ? (d.set(e.value, f),
                h = f + e.value.length) : u.push(e.value),
                f += e.value.length,
                i({
                    type: "progress",
                    response: a,
                    total: Math.max(c, f),
                    loaded: f,
                    lengthComputable: l,
                    chunk: s ? e.value : null
                }),
                o()
            })
        }().then(function(e) {
            if (w) {
                var n = "number" == typeof e ? e : e.length;
                return i({
                    type: "load",
                    response: a,
                    total: n,
                    loaded: n,
                    lengthComputable: l,
                    chunk: null
                }),
                a.parsedBody = null,
                a.downloadedLength = n,
                a
            }
            return i({
                type: "load",
                response: a,
                total: e.length,
                loaded: e.length,
                lengthComputable: l,
                chunk: null
            }),
            a.parsedBody = e,
            a
        })
    }
    ,
    b.fetchWithProgress = (function() {
        var pinnedSmallBundles = Object.create(null);
        var pinnedWarmStarted = false;
        var pinnedStats = { hits: 0, misses: 0, warmed: 0, bytes: 0, bundles: [] };
        try {
            var gRootPin = typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null);
            if (gRootPin) gRootPin.__ssPinnedSmallBundles = pinnedStats;
        } catch (_) {}
        var PINNED_RE = /\/(packed-(?:scenedefaultsettings|referencesdata)_assets_all_[^/?#]+\.bundle)(?:\?|$)/i;
        var PINNED_WARM_NAMES = [
            "packed-referencesdata_assets_all_7ba105c61085585ed53607d8abe37708.bundle",
            "packed-scenedefaultsettings_assets_all_022c458fc9e51cfee03ee4f87fea7d9d.bundle"
        ];
        function isUnityFsBytes(u8) {
            return Boolean(u8 && u8.byteLength >= 32 &&
                u8[0] === 85 && u8[1] === 110 && u8[2] === 105 && u8[3] === 116 &&
                u8[4] === 121 && u8[5] === 70 && u8[6] === 83 && u8[7] === 0);
        }
        function makePinnedResponse(entry, onProg, allowStream, skipRet) {
            var copy = entry.bytes.slice(0);
            var respObj = {
                url: entry.url,
                status: 200,
                statusText: "OK",
                ok: true,
                headers: new Headers({ "content-type": "application/octet-stream", "content-length": String(copy.length) }),
                downloadedLength: copy.length,
                parsedBody: skipRet ? null : copy
            };
            if (allowStream) {
                onProg({ type: "progress", response: respObj, total: copy.length, loaded: copy.length, lengthComputable: true, chunk: copy });
            }
            onProg({ type: "load", response: respObj, total: copy.length, loaded: copy.length, lengthComputable: true, chunk: null });
            return Promise.resolve(respObj);
        }
        function maybeWarmPinned(catalogUrl) {
            if (pinnedWarmStarted || typeof catalogUrl !== "string") return;
            pinnedWarmStarted = true;
            var aaIdx = catalogUrl.indexOf("/aa/");
            var hostM = (typeof window !== "undefined" && window.__ssAssetHost) ||
                (typeof globalThis !== "undefined" && globalThis.__ssAssetHost) || null;
            var webglBase = aaIdx >= 0 ? (catalogUrl.slice(0, aaIdx + 4) + "WebGL/") : null;
            for (var wi = 0; wi < PINNED_WARM_NAMES.length; wi++) {
                (function(fname) {
                    if (pinnedSmallBundles[fname]) return;
                    var warmUrl = webglBase
                        ? (webglBase + fname)
                        : (hostM && typeof hostM.resolveUrl === "function"
                            ? hostM.resolveUrl("StreamingAssets/aa/WebGL/" + fname)
                            : ((b.streamingAssetsUrl || "StreamingAssets").replace(/\/+$/, "") + "/aa/WebGL/" + fname));
                    b.fetchWithProgress(warmUrl, { method: "GET" }).then(function() {
                        if (pinnedSmallBundles[fname]) pinnedStats.warmed++;
                    }).catch(function() {});
                })(PINNED_WARM_NAMES[wi]);
            }
        }
        return function(e, t) {
            var n = function() {};
            t && t.onProgress && (n = t.onProgress);
            var allowStreaming = Boolean(t && t.enableStreamingDownload);
            var skipRet = Boolean(t && t.skipBodyRetention);
            var pinMatch = (typeof e === "string") ? e.match(PINNED_RE) : null;
            var pinName = pinMatch ? pinMatch[1] : null;
            if (pinName && pinnedSmallBundles[pinName]) {
                pinnedStats.hits++;
                return makePinnedResponse(pinnedSmallBundles[pinName], n, allowStreaming, skipRet);
            }
            var hostMgr = (typeof window !== "undefined" && window.__ssAssetHost) ||
                (typeof globalThis !== "undefined" && globalThis.__ssAssetHost) || null;
            var isStreaming = Boolean(typeof e === "string" && (
                (hostMgr && hostMgr.extractStreamingSuffix(e)) ||
                e.indexOf("/StreamingAssets/") >= 0
            ));
            var isEngineBuild = Boolean(typeof e === "string" && hostMgr &&
                typeof hostMgr.extractEngineBuildSuffix === "function" &&
                hostMgr.extractEngineBuildSuffix(e));
            if ((!isStreaming && !isEngineBuild) || !hostMgr) {
                if (pinName) {
                    pinnedStats.misses++;
                    return fetch(e, t).then(function(resp) {
                        if (!resp || !resp.ok) throw new Error("HTTP " + (resp ? resp.status : 0) + " for " + e);
                        return b.readBodyWithProgress(resp, function() {}, false, false);
                    }).then(function(readResp) {
                        var bodyBytes = readResp && readResp.parsedBody;
                        if (bodyBytes && isUnityFsBytes(bodyBytes)) {
                            if (!pinnedSmallBundles[pinName]) {
                                pinnedSmallBundles[pinName] = { bytes: bodyBytes.slice(0), url: e };
                                pinnedStats.bytes += bodyBytes.length;
                                pinnedStats.bundles.push(pinName);
                            }
                        }
                        if (bodyBytes) {
                            if (allowStreaming) {
                                n({ type: "progress", response: readResp, total: bodyBytes.length, loaded: bodyBytes.length, lengthComputable: true, chunk: bodyBytes });
                            }
                            n({ type: "load", response: readResp, total: bodyBytes.length, loaded: bodyBytes.length, lengthComputable: true, chunk: null });
                            if (skipRet) {
                                readResp.downloadedLength = bodyBytes.length;
                                readResp.parsedBody = null;
                            }
                        }
                        return readResp;
                    });
                }
                return fetch(e, t).then(function(resp) {
                    return b.readBodyWithProgress(resp, n, allowStreaming, skipRet);
                }).then(function(readResp) {
                    if (typeof e === "string" && /\/catalog\.bin(?:\?|$)/i.test(e)) maybeWarmPinned(e);
                    return readResp;
                });
            }
            if (pinName) pinnedStats.misses++;
            var candidates = hostMgr.candidateUrls(e, null, (typeof self !== "undefined" && self.location && self.location.href) || undefined);
            var isMetaFile = /\/(?:settings\.json|catalog\.bin|catalog\.hash)(?:\?|$)/i.test(e);
            var bufferBeforeStream = isMetaFile || Boolean(pinName);
            return (async function() {
                var lastErr = null;
                for (var ci = 0; ci < candidates.length; ci++) {
                    var cand = candidates[ci];
                    var hasMoreCands = ci + 1 < candidates.length;
                    var maxTries = (hasMoreCands && (cand.tier === "primary" || cand.tier === "oci")) ? 1 : 2;
                    for (var tr = 0; tr < maxTries; tr++) {
                        if (tr > 0) await new Promise(function(r) { setTimeout(r, 500); });
                        try {
                            var reqInit = Object.assign({}, t || {});
                            delete reqInit.onProgress;
                            delete reqInit.companyName;
                            delete reqInit.productName;
                            delete reqInit.productVersion;
                            delete reqInit.control;
                            delete reqInit.enableStreamingDownload;
                            delete reqInit.skipBodyRetention;
                            if (cand.crossOrigin) {
                                reqInit.mode = "cors";
                                reqInit.credentials = "omit";
                                reqInit.redirect = "follow";
                                // Never forward custom headers cross-origin (prevents CORS preflight failures)
                                if (reqInit.headers) {
                                    var cleanHdrs = {};
                                    var hasHdr = false;
                                    var rawH = reqInit.headers;
                                    if (typeof Headers !== "undefined" && rawH instanceof Headers) {
                                        rawH.forEach(function(v, k) {
                                            if (/^(?:accept|accept-language|content-language|range)$/i.test(k)) { cleanHdrs[k] = v; hasHdr = true; }
                                        });
                                    } else if (rawH && typeof rawH === "object") {
                                        for (var hk in rawH) {
                                            if (Object.prototype.hasOwnProperty.call(rawH, hk) && /^(?:accept|accept-language|content-language|range)$/i.test(hk)) {
                                                cleanHdrs[hk] = rawH[hk]; hasHdr = true;
                                            }
                                        }
                                    }
                                    if (hasHdr) reqInit.headers = cleanHdrs; else delete reqInit.headers;
                                }
                            } else {
                                reqInit.credentials = "same-origin";
                                reqInit.redirect = "follow";
                            }
                            var resp = await fetch(cand.url, reqInit);
                            var blocked = hostMgr.isBlockedOrInvalidResponse(resp, e);
                            if (blocked) {
                                try { if (resp && resp.body && !resp.body.locked) await resp.body.cancel(); } catch (_) {}
                                if (cand.tier === "primary" || cand.tier === "oci") {
                                    if (typeof hostMgr.markTierFailed === "function") hostMgr.markTierFailed(cand.tier, "unity_" + blocked);
                                    else if (cand.tier === "primary") hostMgr.markPrimaryFailed("unity_" + blocked);
                                }
                                lastErr = new Error("HTTP " + (resp ? resp.status : 0) + " (" + blocked + ") from " + cand.url);
                                continue;
                            }
                            // For small Addressables metadata & pinned reference bundles, buffer & validate
                            // before streaming so a 200 OK HTML block page NEVER reaches Unity's parser!
                            var readResp = await b.readBodyWithProgress(
                                resp,
                                bufferBeforeStream ? function() {} : n,
                                bufferBeforeStream ? false : allowStreaming,
                                bufferBeforeStream ? false : skipRet
                            );
                            if (isMetaFile && readResp && readResp.parsedBody && hostMgr.isHtmlBytes(readResp.parsedBody)) {
                                if (cand.tier === "primary" || cand.tier === "oci") {
                                    if (typeof hostMgr.markTierFailed === "function") hostMgr.markTierFailed(cand.tier, "unity_html_body");
                                    else if (cand.tier === "primary") hostMgr.markPrimaryFailed("unity_html_body");
                                }
                                lastErr = new Error("HTML block page received for " + cand.url);
                                continue;
                            }
                            if (isEngineBuild && (!readResp || !readResp.parsedBody || (function(u8, url) {
                                if (!u8 || u8.byteLength < 1024) return true;
                                if (hostMgr && typeof hostMgr.isHtmlBytes === "function" && hostMgr.isHtmlBytes(u8)) return true;
                                if (u8[0] === 0x1f && u8[1] === 0x8b) return false;
                                var low = String(url || "").toLowerCase();
                                if (low.indexOf(".wasm.") !== -1 && u8[0] === 0x00 && u8[1] === 0x61 && u8[2] === 0x73 && u8[3] === 0x6d) return false;
                                if (low.indexOf(".data.") !== -1 &&
                                    u8[0] === 0x55 && u8[1] === 0x6e && u8[2] === 0x69 && u8[3] === 0x74 &&
                                    u8[4] === 0x79 && u8[5] === 0x57 && u8[6] === 0x65 && u8[7] === 0x62) return false;
                                return true;
                            })(readResp.parsedBody, cand.url))) {
                                if (cand.tier === "primary" || cand.tier === "oci") {
                                    if (typeof hostMgr.markTierFailed === "function") hostMgr.markTierFailed(cand.tier, "unity_invalid_engine_gzip");
                                    else if (cand.tier === "primary") hostMgr.markPrimaryFailed("unity_invalid_engine_gzip");
                                }
                                lastErr = new Error("Invalid .unityweb engine payload from " + cand.url);
                                continue;
                            }
                            if (pinName && readResp && readResp.parsedBody && !isUnityFsBytes(readResp.parsedBody)) {
                                if (cand.tier === "primary" || cand.tier === "oci") {
                                    if (typeof hostMgr.markTierFailed === "function") hostMgr.markTierFailed(cand.tier, "unity_invalid_bundle");
                                    else if (cand.tier === "primary") hostMgr.markPrimaryFailed("unity_invalid_bundle");
                                }
                                lastErr = new Error("Invalid UnityFS header for " + cand.url);
                                continue;
                            }
                            if (bufferBeforeStream && readResp && readResp.parsedBody) {
                                var bodyBytes = readResp.parsedBody;
                                if (pinName && !pinnedSmallBundles[pinName]) {
                                    pinnedSmallBundles[pinName] = { bytes: bodyBytes.slice(0), url: cand.url };
                                    pinnedStats.bytes += bodyBytes.length;
                                    pinnedStats.bundles.push(pinName);
                                }
                                if (allowStreaming) {
                                    n({ type: "progress", response: readResp, total: bodyBytes.length, loaded: bodyBytes.length, lengthComputable: true, chunk: bodyBytes });
                                }
                                n({ type: "load", response: readResp, total: bodyBytes.length, loaded: bodyBytes.length, lengthComputable: true, chunk: null });
                                if (skipRet) {
                                    readResp.downloadedLength = bodyBytes.length;
                                    readResp.parsedBody = null;
                                }
                            }
                            hostMgr.markTierSuccess(cand.tier, cand.url);
                            if (cand.tier === "oci" || cand.tier === "cf-fb") {
                                try {
                                    var activeState = hostMgr.getState ? hostMgr.getState() : null;
                                    var newBase = activeState && activeState.activeBase ? activeState.activeBase : hostMgr.fallbackBase();
                                    if (newBase) {
                                        b.streamingAssetsUrl = newBase;
                                        var saAlt = hostMgr.resolveUrl ? hostMgr.resolveUrl(b.sceneArchiveUrl) : ssFallbackBundleUrl(b.sceneArchiveUrl);
                                        if (saAlt) b.sceneArchiveUrl = saAlt;
                                    }
                                } catch (_) {}
                            }
                            if (typeof e === "string" && /\/catalog\.bin(?:\?|$)/i.test(e)) maybeWarmPinned(cand.url || e);
                            return readResp;
                        } catch (err) {
                            if (t && t.signal && t.signal.aborted) throw err;
                            lastErr = err;
                            if (cand.tier === "primary" || cand.tier === "oci") {
                                var errMsg = "unity_" + String((err && err.message) || "fetch_err");
                                if (typeof hostMgr.markTierFailed === "function") hostMgr.markTierFailed(cand.tier, errMsg);
                                else if (cand.tier === "primary") hostMgr.markPrimaryFailed(errMsg);
                            }
                        }
                    }
                }
                throw lastErr || new Error("Failed to fetch " + e);
            })();
        };
    })()
    ,
    b.UnityCache = (f = {
        name: "UnityCache",
        version: 4
    },
    h = {
        name: "RequestMetaDataStore",
        version: 1
    },
    m = "RequestStore",
    p = "WebAssembly",
    g = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB,
    w = null,
    E.getInstance = function() {
        return w = w || new E
    }
    ,
    E.destroyInstance = function() {
        return w ? w.close().then(function() {
            w = null
        }) : Promise.resolve()
    }
    ,
    E.prototype.clearCache = function() {
        var r = this;
        return this.isConnected.then(function() {
            return r.execute(h.name, "clear", [])
        }).then(function() {
            return r.cache.keys()
        }).then(function e(t) {
            var n;
            return 0 === t.length ? Promise.resolve() : (n = t.pop(),
            r.cache.delete(n).then(function() {
                return e(t)
            }))
        })
    }
    ,
    E.UnityCacheDatabase = f,
    E.RequestMetaDataStore = h,
    E.MaximumCacheSize = 1073741824,
    E.prototype.loadRequest = function(e) {
        var t = this;
        return t.isConnected.then(function() {
            return Promise.all([t.cache.match(e), t.loadRequestMetaData(e)])
        }).then(function(e) {
            if (void 0 !== e[0] && void 0 !== e[1])
                return {
                    response: e[0],
                    metaData: e[1]
                }
        })
    }
    ,
    E.prototype.loadRequestMetaData = function(e) {
        e = "string" == typeof e ? e : e.url;
        return this.execute(h.name, "get", [e])
    }
    ,
    E.prototype.updateRequestMetaData = function(e) {
        return this.execute(h.name, "put", [e])
    }
    ,
    E.prototype.storeRequest = function(e, t) {
        var n = this;
        return n.isConnected.then(function() {
            return n.cache.put(e, t)
        })
    }
    ,
    E.prototype.close = function() {
        return this.isConnected.then(function() {
            this.database && (this.database.close(),
            this.database = null),
            this.cache && (this.cache = null)
        }
        .bind(this))
    }
    ,
    E.prototype.connect = function() {
        var o = this;
        return void 0 === g ? Promise.reject(new Error("Could not connect to cache: IndexedDB is not supported.")) : void 0 === window.caches ? Promise.reject(new Error("Could not connect to cache: Cache API is not supported.")) : new Promise(function(t, n) {
            try {
                function r() {
                    o.openDBTimeout && (clearTimeout(o.openDBTimeout),
                    o.openDBTimeout = null)
                }
                o.openDBTimeout = setTimeout(function() {
                    void 0 === o.database && n(new Error("Could not connect to cache: Database timeout."))
                }, 2e4);
                var e = g.open(f.name, f.version);
                e.onupgradeneeded = o.upgradeDatabase.bind(o),
                e.onsuccess = function(e) {
                    r(),
                    o.database = e.target.result,
                    t()
                }
                ,
                e.onerror = function(e) {
                    r(),
                    o.database = null,
                    n(new Error("Could not connect to database."))
                }
            } catch (e) {
                r(),
                o.database = null,
                o.cache = null,
                n(new Error("Could not connect to cache: Could not connect to database."))
            }
        }
        ).then(function() {
            var e = f.name + "_" + b.companyName + "_" + b.productName;
            return caches.open(e)
        }).then(function(e) {
            o.cache = e
        })
    }
    ,
    E.prototype.upgradeDatabase = function(e) {
        var t, e = e.target.result;
        e.objectStoreNames.contains(h.name) || (t = e.createObjectStore(h.name, {
            keyPath: "url"
        }),
        ["accessedAt", "updatedAt"].forEach(function(e) {
            t.createIndex(e, e)
        })),
        e.objectStoreNames.contains(m) && e.deleteObjectStore(m),
        e.objectStoreNames.contains(p) && e.deleteObjectStore(p)
    }
    ,
    E.prototype.execute = function(a, i, s) {
        return this.isConnected.then(function() {
            return new Promise(function(t, n) {
                try {
                    var e, r, o;
                    null === this.database ? n(new Error("indexedDB access denied")) : (e = -1 != ["put", "delete", "clear"].indexOf(i) ? "readwrite" : "readonly",
                    r = this.database.transaction([a], e).objectStore(a),
                    "openKeyCursor" == i && (r = r.index(s[0]),
                    s = s.slice(1)),
                    (o = r[i].apply(r, s)).onsuccess = function(e) {
                        t(e.target.result)
                    }
                    ,
                    o.onerror = function(e) {
                        n(e)
                    }
                    )
                } catch (e) {
                    n(e)
                }
            }
            .bind(this))
        }
        .bind(this))
    }
    ,
    E.prototype.getMetaDataEntries = function() {
        var r = this
          , o = 0
          , a = [];
        return new Promise(function(t, n) {
            var e = r.database.transaction([h.name], "readonly").objectStore(h.name).openCursor();
            e.onsuccess = function(e) {
                e = e.target.result;
                e ? (o += e.value.size,
                a.push(e.value),
                e.continue()) : t({
                    metaDataEntries: a,
                    cacheSize: o
                })
            }
            ,
            e.onerror = function(e) {
                n(e)
            }
        }
        )
    }
    ,
    E.prototype.cleanUpCache = function() {
        var i = this;
        return this.getMetaDataEntries().then(function(e) {
            for (var t = e.metaDataEntries, n = e.cacheSize, r = [], o = [], a = 0; a < t.length; ++a)
                t[a].version == b.productVersion ? o.push(t[a]) : (r.push(t[a]),
                n -= t[a].size);
            o.sort(function(e, t) {
                return e.accessedAt - t.accessedAt
            });
            for (a = 0; a < o.length && !(n < E.MaximumCacheSize); ++a)
                r.push(o[a]),
                n -= o[a].size;
            return function e() {
                var t;
                return 0 === r.length ? Promise.resolve() : (t = r.pop(),
                i.cache.delete(t.url).then(function(e) {
                    if (e)
                        return r = t.url,
                        new Promise(function(e, t) {
                            var n = i.database.transaction([h.name], "readwrite");
                            n.objectStore(h.name).delete(r),
                            n.oncomplete = e,
                            n.onerror = t
                        }
                        );
                    var r
                }).then(e))
            }()
        })
    }
    ,
    E),
    b.cachedFetch = (v = b.UnityCache,
    y = b.fetchWithProgress,
    k = b.readBodyWithProgress,
    function(o, a) {
        var e, t, i = v.getInstance(), s = U("string" == typeof o ? o : o.url), l = {
            enabled: (e = s,
            (!(t = a) || !t.method || "GET" === t.method) && ((!t || -1 != ["must-revalidate", "immutable"].indexOf(t.control)) && !!e.match("^https?://")))
        };
        function c(n, r) {
            return fetch(n, r).then(function(e) {
                var t;
                return !l.enabled || l.revalidated ? e : 304 === e.status ? (l.revalidated = !0,
                i.updateRequestMetaData(l.metaData).then(function() {
                    C("'" + l.metaData.url + "' successfully revalidated and served from the browser cache")
                }).catch(function(e) {
                    C("'" + l.metaData.url + "' successfully revalidated but not stored in the browser cache due to the error: " + e)
                }),
                k(l.response, r.onProgress, r.enableStreamingDownload, !!(r && r.skipBodyRetention))) : 200 == e.status ? (l.response = e,
                l.metaData.updatedAt = l.metaData.accessedAt,
                l.revalidated = !0,
                t = e.clone(),
                k(e, r.onProgress, r.enableStreamingDownload, !!(r && r.skipBodyRetention)).then(function(e) {
                    return l.metaData.size = e.parsedBody ? e.parsedBody.length : (e.downloadedLength || 0),
                    Promise.all([i.storeRequest(n, t), i.updateRequestMetaData(l.metaData)]).then(function() {
                        C("'" + s + "' successfully downloaded and stored in the browser cache")
                    }).catch(function(e) {
                        C("'" + s + "' successfully downloaded but not stored in the browser cache due to the error: " + e)
                    }),
                    e
                })) : (C("'" + s + "' request failed with status: " + e.status + " " + e.statusText),
                k(e, r.onProgress, r.enableStreamingDownload, !!(r && r.skipBodyRetention)))
            })
        }
        return a && (l.control = a.control,
        l.companyName = a.companyName,
        l.productName = a.productName,
        l.productVersion = a.productVersion),
        l.revalidated = !1,
        l.metaData = {
            url: s,
            accessedAt: Date.now(),
            version: l.productVersion
        },
        l.response = null,
        l.enabled ? i.loadRequest(s).then(function(e) {
            var n, r, t;
            return e ? (n = e.response,
            r = e.metaData,
            l.response = n,
            l.metaData.size = r.size,
            l.metaData.updatedAt = r.updatedAt,
            "immutable" == l.control ? (l.revalidated = !0,
            i.updateRequestMetaData(r).then(function() {
                C("'" + l.metaData.url + "' served from the browser cache without revalidation")
            }),
            k(n, a.onProgress, a.enableStreamingDownload, !!(a && a.skipBodyRetention))) : (e = s,
            (t = window.location.href.match(/^[a-z]+:\/\/[^\/]+/)) && !e.lastIndexOf(t[0], 0) || !n.headers.get("Last-Modified") && !n.headers.get("ETag") ? (e = (a = a || {}).headers || {},
            a.headers = e,
            n.headers.get("Last-Modified") ? (e["If-Modified-Since"] = n.headers.get("Last-Modified"),
            e["Cache-Control"] = "no-cache") : n.headers.get("ETag") && (e["If-None-Match"] = n.headers.get("ETag"),
            e["Cache-Control"] = "no-cache"),
            c(o, a)) : fetch(s, {
                method: "HEAD"
            }).then(function(t) {
                return l.revalidated = ["Last-Modified", "ETag"].every(function(e) {
                    return !n.headers.get(e) || n.headers.get(e) == t.headers.get(e)
                }),
                l.revalidated ? (i.updateRequestMetaData(r).then(function() {
                    C("'" + l.metaData.url + "' successfully revalidated and served from the browser cache")
                }),
                k(l.response, a.onProgress, a.enableStreamingDownload, !!(a && a.skipBodyRetention))) : c(o, a)
            }))) : c(o, a)
        }).catch(function(e) {
            return C("Failed to load '" + l.metaData.url + "' from browser cache due to the error: " + e),
            y(o, a)
        }) : y(o, a)
    }
    );
    var A = {
        gzip: {
            require: function(e) {
                var t, n = {
                    "inflate.js": function(e, t, n) {
                        "use strict";
                        var u = e("./zlib/inflate")
                          , f = e("./utils/common")
                          , h = e("./utils/strings")
                          , m = e("./zlib/constants")
                          , r = e("./zlib/messages")
                          , o = e("./zlib/zstream")
                          , a = e("./zlib/gzheader")
                          , b = Object.prototype.toString;
                        function i(e) {
                            if (!(this instanceof i))
                                return new i(e);
                            this.options = f.assign({
                                chunkSize: 16384,
                                windowBits: 0,
                                to: ""
                            }, e || {});
                            var t = this.options;
                            if (t.raw && 0 <= t.windowBits && t.windowBits < 16 && (t.windowBits = -t.windowBits,
                            0 === t.windowBits && (t.windowBits = -15)),
                            !(0 <= t.windowBits && t.windowBits < 16) || e && e.windowBits || (t.windowBits += 32),
                            15 < t.windowBits && t.windowBits < 48 && 0 == (15 & t.windowBits) && (t.windowBits |= 15),
                            this.err = 0,
                            this.msg = "",
                            this.ended = !1,
                            this.chunks = [],
                            this.strm = new o,
                            this.strm.avail_out = 0,
                            (e = u.inflateInit2(this.strm, t.windowBits)) !== m.Z_OK)
                                throw new Error(r[e]);
                            this.header = new a,
                            u.inflateGetHeader(this.strm, this.header)
                        }
                        function s(e, t) {
                            if ((t = new i(t)).push(e, !0),
                            t.err)
                                throw t.msg || r[t.err];
                            return t.result
                        }
                        i.prototype.push = function(e, t) {
                            var n, r, o, a, i, s = this.strm, l = this.options.chunkSize, c = this.options.dictionary, d = !1;
                            if (this.ended)
                                return !1;
                            r = t === ~~t ? t : !0 === t ? m.Z_FINISH : m.Z_NO_FLUSH,
                            "string" == typeof e ? s.input = h.binstring2buf(e) : "[object ArrayBuffer]" === b.call(e) ? s.input = new Uint8Array(e) : s.input = e,
                            s.next_in = 0,
                            s.avail_in = s.input.length;
                            do {
                                if (0 === s.avail_out && (s.output = new f.Buf8(l),
                                s.next_out = 0,
                                s.avail_out = l),
                                (n = u.inflate(s, m.Z_NO_FLUSH)) === m.Z_NEED_DICT && c && (i = "string" == typeof c ? h.string2buf(c) : "[object ArrayBuffer]" === b.call(c) ? new Uint8Array(c) : c,
                                n = u.inflateSetDictionary(this.strm, i)),
                                n === m.Z_BUF_ERROR && !0 === d && (n = m.Z_OK,
                                d = !1),
                                n !== m.Z_STREAM_END && n !== m.Z_OK)
                                    return this.onEnd(n),
                                    !(this.ended = !0)
                            } while (!s.next_out || 0 !== s.avail_out && n !== m.Z_STREAM_END && (0 !== s.avail_in || r !== m.Z_FINISH && r !== m.Z_SYNC_FLUSH) || ("string" === this.options.to ? (i = h.utf8border(s.output, s.next_out),
                            o = s.next_out - i,
                            a = h.buf2string(s.output, i),
                            s.next_out = o,
                            s.avail_out = l - o,
                            o && f.arraySet(s.output, s.output, i, o, 0),
                            this.onData(a)) : this.onData(f.shrinkBuf(s.output, s.next_out))),
                            0 === s.avail_in && 0 === s.avail_out && (d = !0),
                            (0 < s.avail_in || 0 === s.avail_out) && n !== m.Z_STREAM_END);
                            return (r = n === m.Z_STREAM_END ? m.Z_FINISH : r) === m.Z_FINISH ? (n = u.inflateEnd(this.strm),
                            this.onEnd(n),
                            this.ended = !0,
                            n === m.Z_OK) : r !== m.Z_SYNC_FLUSH || (this.onEnd(m.Z_OK),
                            !(s.avail_out = 0))
                        }
                        ,
                        i.prototype.onData = function(e) {
                            this.chunks.push(e)
                        }
                        ,
                        i.prototype.onEnd = function(e) {
                            e === m.Z_OK && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = f.flattenChunks(this.chunks)),
                            this.chunks = [],
                            this.err = e,
                            this.msg = this.strm.msg
                        }
                        ,
                        n.Inflate = i,
                        n.inflate = s,
                        n.inflateRaw = function(e, t) {
                            return (t = t || {}).raw = !0,
                            s(e, t)
                        }
                        ,
                        n.ungzip = s
                    },
                    "utils/common.js": function(e, t, n) {
                        "use strict";
                        var r = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Int32Array
                          , o = (n.assign = function(e) {
                            for (var t = Array.prototype.slice.call(arguments, 1); t.length; ) {
                                var n = t.shift();
                                if (n) {
                                    if ("object" != typeof n)
                                        throw new TypeError(n + "must be non-object");
                                    for (var r in n)
                                        n.hasOwnProperty(r) && (e[r] = n[r])
                                }
                            }
                            return e
                        }
                        ,
                        n.shrinkBuf = function(e, t) {
                            if (e.length !== t) {
                                if (e.subarray)
                                    return e.subarray(0, t);
                                e.length = t
                            }
                            return e
                        }
                        ,
                        {
                            arraySet: function(e, t, n, r, o) {
                                if (t.subarray && e.subarray)
                                    e.set(t.subarray(n, n + r), o);
                                else
                                    for (var a = 0; a < r; a++)
                                        e[o + a] = t[n + a]
                            },
                            flattenChunks: function(e) {
                                for (var t, n, r, o = 0, a = 0, i = e.length; a < i; a++)
                                    o += e[a].length;
                                for (r = new Uint8Array(o),
                                a = t = 0,
                                i = e.length; a < i; a++)
                                    n = e[a],
                                    r.set(n, t),
                                    t += n.length;
                                return r
                            }
                        })
                          , a = {
                            arraySet: function(e, t, n, r, o) {
                                for (var a = 0; a < r; a++)
                                    e[o + a] = t[n + a]
                            },
                            flattenChunks: function(e) {
                                return [].concat.apply([], e)
                            }
                        };
                        n.setTyped = function(e) {
                            e ? (n.Buf8 = Uint8Array,
                            n.Buf16 = Uint16Array,
                            n.Buf32 = Int32Array,
                            n.assign(n, o)) : (n.Buf8 = Array,
                            n.Buf16 = Array,
                            n.Buf32 = Array,
                            n.assign(n, a))
                        }
                        ,
                        n.setTyped(r)
                    },
                    "utils/strings.js": function(e, t, n) {
                        "use strict";
                        var l = e("./common")
                          , o = !0
                          , a = !0;
                        try {
                            String.fromCharCode.apply(null, [0])
                        } catch (e) {
                            o = !1
                        }
                        try {
                            String.fromCharCode.apply(null, new Uint8Array(1))
                        } catch (e) {
                            a = !1
                        }
                        for (var c = new l.Buf8(256), r = 0; r < 256; r++)
                            c[r] = 252 <= r ? 6 : 248 <= r ? 5 : 240 <= r ? 4 : 224 <= r ? 3 : 192 <= r ? 2 : 1;
                        function d(e, t) {
                            if (t < 65537 && (e.subarray && a || !e.subarray && o))
                                return String.fromCharCode.apply(null, l.shrinkBuf(e, t));
                            for (var n = "", r = 0; r < t; r++)
                                n += String.fromCharCode(e[r]);
                            return n
                        }
                        c[254] = c[254] = 1,
                        n.string2buf = function(e) {
                            for (var t, n, r, o, a = e.length, i = 0, s = 0; s < a; s++)
                                55296 == (64512 & (n = e.charCodeAt(s))) && s + 1 < a && 56320 == (64512 & (r = e.charCodeAt(s + 1))) && (n = 65536 + (n - 55296 << 10) + (r - 56320),
                                s++),
                                i += n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4;
                            for (t = new l.Buf8(i),
                            s = o = 0; o < i; s++)
                                55296 == (64512 & (n = e.charCodeAt(s))) && s + 1 < a && 56320 == (64512 & (r = e.charCodeAt(s + 1))) && (n = 65536 + (n - 55296 << 10) + (r - 56320),
                                s++),
                                n < 128 ? t[o++] = n : (n < 2048 ? t[o++] = 192 | n >>> 6 : (n < 65536 ? t[o++] = 224 | n >>> 12 : (t[o++] = 240 | n >>> 18,
                                t[o++] = 128 | n >>> 12 & 63),
                                t[o++] = 128 | n >>> 6 & 63),
                                t[o++] = 128 | 63 & n);
                            return t
                        }
                        ,
                        n.buf2binstring = function(e) {
                            return d(e, e.length)
                        }
                        ,
                        n.binstring2buf = function(e) {
                            for (var t = new l.Buf8(e.length), n = 0, r = t.length; n < r; n++)
                                t[n] = e.charCodeAt(n);
                            return t
                        }
                        ,
                        n.buf2string = function(e, t) {
                            for (var n, r, o = t || e.length, a = new Array(2 * o), i = 0, s = 0; s < o; )
                                if ((n = e[s++]) < 128)
                                    a[i++] = n;
                                else if (4 < (r = c[n]))
                                    a[i++] = 65533,
                                    s += r - 1;
                                else {
                                    for (n &= 2 === r ? 31 : 3 === r ? 15 : 7; 1 < r && s < o; )
                                        n = n << 6 | 63 & e[s++],
                                        r--;
                                    1 < r ? a[i++] = 65533 : n < 65536 ? a[i++] = n : (n -= 65536,
                                    a[i++] = 55296 | n >> 10 & 1023,
                                    a[i++] = 56320 | 1023 & n)
                                }
                            return d(a, i)
                        }
                        ,
                        n.utf8border = function(e, t) {
                            for (var n = (t = (t = t || e.length) > e.length ? e.length : t) - 1; 0 <= n && 128 == (192 & e[n]); )
                                n--;
                            return !(n < 0) && 0 !== n && n + c[e[n]] > t ? n : t
                        }
                    },
                    "zlib/inflate.js": function(e, t, n) {
                        "use strict";
                        var D = e("../utils/common")
                          , B = e("./adler32")
                          , R = e("./crc32")
                          , I = e("./inffast")
                          , z = e("./inftrees")
                          , L = 0
                          , O = -2
                          , F = 1
                          , r = 852
                          , o = 592;
                        function N(e) {
                            return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((65280 & e) << 8) + ((255 & e) << 24)
                        }
                        function a() {
                            this.mode = 0,
                            this.last = !1,
                            this.wrap = 0,
                            this.havedict = !1,
                            this.flags = 0,
                            this.dmax = 0,
                            this.check = 0,
                            this.total = 0,
                            this.head = null,
                            this.wbits = 0,
                            this.wsize = 0,
                            this.whave = 0,
                            this.wnext = 0,
                            this.window = null,
                            this.hold = 0,
                            this.bits = 0,
                            this.length = 0,
                            this.offset = 0,
                            this.extra = 0,
                            this.lencode = null,
                            this.distcode = null,
                            this.lenbits = 0,
                            this.distbits = 0,
                            this.ncode = 0,
                            this.nlen = 0,
                            this.ndist = 0,
                            this.have = 0,
                            this.next = null,
                            this.lens = new D.Buf16(320),
                            this.work = new D.Buf16(288),
                            this.lendyn = null,
                            this.distdyn = null,
                            this.sane = 0,
                            this.back = 0,
                            this.was = 0
                        }
                        function i(e) {
                            var t;
                            return e && e.state ? (t = e.state,
                            e.total_in = e.total_out = t.total = 0,
                            e.msg = "",
                            t.wrap && (e.adler = 1 & t.wrap),
                            t.mode = F,
                            t.last = 0,
                            t.havedict = 0,
                            t.dmax = 32768,
                            t.head = null,
                            t.hold = 0,
                            t.bits = 0,
                            t.lencode = t.lendyn = new D.Buf32(r),
                            t.distcode = t.distdyn = new D.Buf32(o),
                            t.sane = 1,
                            t.back = -1,
                            L) : O
                        }
                        function s(e) {
                            var t;
                            return e && e.state ? ((t = e.state).wsize = 0,
                            t.whave = 0,
                            t.wnext = 0,
                            i(e)) : O
                        }
                        function l(e, t) {
                            var n, r;
                            return !e || !e.state || (r = e.state,
                            t < 0 ? (n = 0,
                            t = -t) : (n = 1 + (t >> 4),
                            t < 48 && (t &= 15)),
                            t && (t < 8 || 15 < t)) ? O : (null !== r.window && r.wbits !== t && (r.window = null),
                            r.wrap = n,
                            r.wbits = t,
                            s(e))
                        }
                        function c(e, t) {
                            var n;
                            return e ? (n = new a,
                            (e.state = n).window = null,
                            (n = l(e, t)) !== L && (e.state = null),
                            n) : O
                        }
                        var M, H, W = !0;
                        function Z(e, t, n, r) {
                            var o;
                            return null === (e = e.state).window && (e.wsize = 1 << e.wbits,
                            e.wnext = 0,
                            e.whave = 0,
                            e.window = new D.Buf8(e.wsize)),
                            r >= e.wsize ? (D.arraySet(e.window, t, n - e.wsize, e.wsize, 0),
                            e.wnext = 0,
                            e.whave = e.wsize) : (r < (o = e.wsize - e.wnext) && (o = r),
                            D.arraySet(e.window, t, n - r, o, e.wnext),
                            (r -= o) ? (D.arraySet(e.window, t, n - r, r, 0),
                            e.wnext = r,
                            e.whave = e.wsize) : (e.wnext += o,
                            e.wnext === e.wsize && (e.wnext = 0),
                            e.whave < e.wsize && (e.whave += o))),
                            0
                        }
                        n.inflateReset = s,
                        n.inflateReset2 = l,
                        n.inflateResetKeep = i,
                        n.inflateInit = function(e) {
                            return c(e, 15)
                        }
                        ,
                        n.inflateInit2 = c,
                        n.inflate = function(e, t) {
                            var n, r, o, a, i, s, l, c, d, u, f, h, m, b, p, g, w, v, y, k, _, x, S, E, C = 0, U = new D.Buf8(4), A = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
                            if (!e || !e.state || !e.output || !e.input && 0 !== e.avail_in)
                                return O;
                            12 === (n = e.state).mode && (n.mode = 13),
                            i = e.next_out,
                            o = e.output,
                            l = e.avail_out,
                            a = e.next_in,
                            r = e.input,
                            s = e.avail_in,
                            c = n.hold,
                            d = n.bits,
                            u = s,
                            f = l,
                            x = L;
                            e: for (; ; )
                                switch (n.mode) {
                                case F:
                                    if (0 === n.wrap)
                                        n.mode = 13;
                                    else {
                                        for (; d < 16; ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c += r[a++] << d,
                                            d += 8
                                        }
                                        if (2 & n.wrap && 35615 === c)
                                            U[n.check = 0] = 255 & c,
                                            U[1] = c >>> 8 & 255,
                                            n.check = R(n.check, U, 2, 0),
                                            d = c = 0,
                                            n.mode = 2;
                                        else if (n.flags = 0,
                                        n.head && (n.head.done = !1),
                                        !(1 & n.wrap) || (((255 & c) << 8) + (c >> 8)) % 31)
                                            e.msg = "incorrect header check",
                                            n.mode = 30;
                                        else if (8 != (15 & c))
                                            e.msg = "unknown compression method",
                                            n.mode = 30;
                                        else {
                                            if (d -= 4,
                                            _ = 8 + (15 & (c >>>= 4)),
                                            0 === n.wbits)
                                                n.wbits = _;
                                            else if (_ > n.wbits) {
                                                e.msg = "invalid window size",
                                                n.mode = 30;
                                                break
                                            }
                                            n.dmax = 1 << _,
                                            e.adler = n.check = 1,
                                            n.mode = 512 & c ? 10 : 12,
                                            d = c = 0
                                        }
                                    }
                                    break;
                                case 2:
                                    for (; d < 16; ) {
                                        if (0 === s)
                                            break e;
                                        s--,
                                        c += r[a++] << d,
                                        d += 8
                                    }
                                    if (n.flags = c,
                                    8 != (255 & n.flags)) {
                                        e.msg = "unknown compression method",
                                        n.mode = 30;
                                        break
                                    }
                                    if (57344 & n.flags) {
                                        e.msg = "unknown header flags set",
                                        n.mode = 30;
                                        break
                                    }
                                    n.head && (n.head.text = c >> 8 & 1),
                                    512 & n.flags && (U[0] = 255 & c,
                                    U[1] = c >>> 8 & 255,
                                    n.check = R(n.check, U, 2, 0)),
                                    d = c = 0,
                                    n.mode = 3;
                                case 3:
                                    for (; d < 32; ) {
                                        if (0 === s)
                                            break e;
                                        s--,
                                        c += r[a++] << d,
                                        d += 8
                                    }
                                    n.head && (n.head.time = c),
                                    512 & n.flags && (U[0] = 255 & c,
                                    U[1] = c >>> 8 & 255,
                                    U[2] = c >>> 16 & 255,
                                    U[3] = c >>> 24 & 255,
                                    n.check = R(n.check, U, 4, 0)),
                                    d = c = 0,
                                    n.mode = 4;
                                case 4:
                                    for (; d < 16; ) {
                                        if (0 === s)
                                            break e;
                                        s--,
                                        c += r[a++] << d,
                                        d += 8
                                    }
                                    n.head && (n.head.xflags = 255 & c,
                                    n.head.os = c >> 8),
                                    512 & n.flags && (U[0] = 255 & c,
                                    U[1] = c >>> 8 & 255,
                                    n.check = R(n.check, U, 2, 0)),
                                    d = c = 0,
                                    n.mode = 5;
                                case 5:
                                    if (1024 & n.flags) {
                                        for (; d < 16; ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c += r[a++] << d,
                                            d += 8
                                        }
                                        n.length = c,
                                        n.head && (n.head.extra_len = c),
                                        512 & n.flags && (U[0] = 255 & c,
                                        U[1] = c >>> 8 & 255,
                                        n.check = R(n.check, U, 2, 0)),
                                        d = c = 0
                                    } else
                                        n.head && (n.head.extra = null);
                                    n.mode = 6;
                                case 6:
                                    if (1024 & n.flags && ((h = s < (h = n.length) ? s : h) && (n.head && (_ = n.head.extra_len - n.length,
                                    n.head.extra || (n.head.extra = new Array(n.head.extra_len)),
                                    D.arraySet(n.head.extra, r, a, h, _)),
                                    512 & n.flags && (n.check = R(n.check, r, h, a)),
                                    s -= h,
                                    a += h,
                                    n.length -= h),
                                    n.length))
                                        break e;
                                    n.length = 0,
                                    n.mode = 7;
                                case 7:
                                    if (2048 & n.flags) {
                                        if (0 === s)
                                            break e;
                                        for (h = 0; _ = r[a + h++],
                                        n.head && _ && n.length < 65536 && (n.head.name += String.fromCharCode(_)),
                                        _ && h < s; )
                                            ;
                                        if (512 & n.flags && (n.check = R(n.check, r, h, a)),
                                        s -= h,
                                        a += h,
                                        _)
                                            break e
                                    } else
                                        n.head && (n.head.name = null);
                                    n.length = 0,
                                    n.mode = 8;
                                case 8:
                                    if (4096 & n.flags) {
                                        if (0 === s)
                                            break e;
                                        for (h = 0; _ = r[a + h++],
                                        n.head && _ && n.length < 65536 && (n.head.comment += String.fromCharCode(_)),
                                        _ && h < s; )
                                            ;
                                        if (512 & n.flags && (n.check = R(n.check, r, h, a)),
                                        s -= h,
                                        a += h,
                                        _)
                                            break e
                                    } else
                                        n.head && (n.head.comment = null);
                                    n.mode = 9;
                                case 9:
                                    if (512 & n.flags) {
                                        for (; d < 16; ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c += r[a++] << d,
                                            d += 8
                                        }
                                        if (c !== (65535 & n.check)) {
                                            e.msg = "header crc mismatch",
                                            n.mode = 30;
                                            break
                                        }
                                        d = c = 0
                                    }
                                    n.head && (n.head.hcrc = n.flags >> 9 & 1,
                                    n.head.done = !0),
                                    e.adler = n.check = 0,
                                    n.mode = 12;
                                    break;
                                case 10:
                                    for (; d < 32; ) {
                                        if (0 === s)
                                            break e;
                                        s--,
                                        c += r[a++] << d,
                                        d += 8
                                    }
                                    e.adler = n.check = N(c),
                                    d = c = 0,
                                    n.mode = 11;
                                case 11:
                                    if (0 === n.havedict)
                                        return e.next_out = i,
                                        e.avail_out = l,
                                        e.next_in = a,
                                        e.avail_in = s,
                                        n.hold = c,
                                        n.bits = d,
                                        2;
                                    e.adler = n.check = 1,
                                    n.mode = 12;
                                case 12:
                                    if (5 === t || 6 === t)
                                        break e;
                                case 13:
                                    if (n.last)
                                        c >>>= 7 & d,
                                        d -= 7 & d,
                                        n.mode = 27;
                                    else {
                                        for (; d < 3; ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c += r[a++] << d,
                                            d += 8
                                        }
                                        switch (n.last = 1 & c,
                                        --d,
                                        3 & (c >>>= 1)) {
                                        case 0:
                                            n.mode = 14;
                                            break;
                                        case 1:
                                            var T, T = P = void 0, P = n;
                                            if (W) {
                                                for (M = new D.Buf32(512),
                                                H = new D.Buf32(32),
                                                T = 0; T < 144; )
                                                    P.lens[T++] = 8;
                                                for (; T < 256; )
                                                    P.lens[T++] = 9;
                                                for (; T < 280; )
                                                    P.lens[T++] = 7;
                                                for (; T < 288; )
                                                    P.lens[T++] = 8;
                                                for (z(1, P.lens, 0, 288, M, 0, P.work, {
                                                    bits: 9
                                                }),
                                                T = 0; T < 32; )
                                                    P.lens[T++] = 5;
                                                z(2, P.lens, 0, 32, H, 0, P.work, {
                                                    bits: 5
                                                }),
                                                W = !1
                                            }
                                            if (P.lencode = M,
                                            P.lenbits = 9,
                                            P.distcode = H,
                                            P.distbits = 5,
                                            n.mode = 20,
                                            6 !== t)
                                                break;
                                            c >>>= 2,
                                            d -= 2;
                                            break e;
                                        case 2:
                                            n.mode = 17;
                                            break;
                                        case 3:
                                            e.msg = "invalid block type",
                                            n.mode = 30
                                        }
                                        c >>>= 2,
                                        d -= 2
                                    }
                                    break;
                                case 14:
                                    for (c >>>= 7 & d,
                                    d -= 7 & d; d < 32; ) {
                                        if (0 === s)
                                            break e;
                                        s--,
                                        c += r[a++] << d,
                                        d += 8
                                    }
                                    if ((65535 & c) != (c >>> 16 ^ 65535)) {
                                        e.msg = "invalid stored block lengths",
                                        n.mode = 30;
                                        break
                                    }
                                    if (n.length = 65535 & c,
                                    d = c = 0,
                                    n.mode = 15,
                                    6 === t)
                                        break e;
                                case 15:
                                    n.mode = 16;
                                case 16:
                                    if (h = n.length) {
                                        if (0 === (h = l < (h = s < h ? s : h) ? l : h))
                                            break e;
                                        D.arraySet(o, r, a, h, i),
                                        s -= h,
                                        a += h,
                                        l -= h,
                                        i += h,
                                        n.length -= h
                                    } else
                                        n.mode = 12;
                                    break;
                                case 17:
                                    for (; d < 14; ) {
                                        if (0 === s)
                                            break e;
                                        s--,
                                        c += r[a++] << d,
                                        d += 8
                                    }
                                    if (n.nlen = 257 + (31 & c),
                                    c >>>= 5,
                                    d -= 5,
                                    n.ndist = 1 + (31 & c),
                                    c >>>= 5,
                                    d -= 5,
                                    n.ncode = 4 + (15 & c),
                                    c >>>= 4,
                                    d -= 4,
                                    286 < n.nlen || 30 < n.ndist) {
                                        e.msg = "too many length or distance symbols",
                                        n.mode = 30;
                                        break
                                    }
                                    n.have = 0,
                                    n.mode = 18;
                                case 18:
                                    for (; n.have < n.ncode; ) {
                                        for (; d < 3; ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c += r[a++] << d,
                                            d += 8
                                        }
                                        n.lens[A[n.have++]] = 7 & c,
                                        c >>>= 3,
                                        d -= 3
                                    }
                                    for (; n.have < 19; )
                                        n.lens[A[n.have++]] = 0;
                                    if (n.lencode = n.lendyn,
                                    n.lenbits = 7,
                                    S = {
                                        bits: n.lenbits
                                    },
                                    x = z(0, n.lens, 0, 19, n.lencode, 0, n.work, S),
                                    n.lenbits = S.bits,
                                    x) {
                                        e.msg = "invalid code lengths set",
                                        n.mode = 30;
                                        break
                                    }
                                    n.have = 0,
                                    n.mode = 19;
                                case 19:
                                    for (; n.have < n.nlen + n.ndist; ) {
                                        for (; g = (C = n.lencode[c & (1 << n.lenbits) - 1]) >>> 16 & 255,
                                        w = 65535 & C,
                                        !((p = C >>> 24) <= d); ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c += r[a++] << d,
                                            d += 8
                                        }
                                        if (w < 16)
                                            c >>>= p,
                                            d -= p,
                                            n.lens[n.have++] = w;
                                        else {
                                            if (16 === w) {
                                                for (E = p + 2; d < E; ) {
                                                    if (0 === s)
                                                        break e;
                                                    s--,
                                                    c += r[a++] << d,
                                                    d += 8
                                                }
                                                if (c >>>= p,
                                                d -= p,
                                                0 === n.have) {
                                                    e.msg = "invalid bit length repeat",
                                                    n.mode = 30;
                                                    break
                                                }
                                                _ = n.lens[n.have - 1],
                                                h = 3 + (3 & c),
                                                c >>>= 2,
                                                d -= 2
                                            } else if (17 === w) {
                                                for (E = p + 3; d < E; ) {
                                                    if (0 === s)
                                                        break e;
                                                    s--,
                                                    c += r[a++] << d,
                                                    d += 8
                                                }
                                                _ = 0,
                                                h = 3 + (7 & (c >>>= p)),
                                                c >>>= 3,
                                                d = d - p - 3
                                            } else {
                                                for (E = p + 7; d < E; ) {
                                                    if (0 === s)
                                                        break e;
                                                    s--,
                                                    c += r[a++] << d,
                                                    d += 8
                                                }
                                                _ = 0,
                                                h = 11 + (127 & (c >>>= p)),
                                                c >>>= 7,
                                                d = d - p - 7
                                            }
                                            if (n.have + h > n.nlen + n.ndist) {
                                                e.msg = "invalid bit length repeat",
                                                n.mode = 30;
                                                break
                                            }
                                            for (; h--; )
                                                n.lens[n.have++] = _
                                        }
                                    }
                                    if (30 === n.mode)
                                        break;
                                    if (0 === n.lens[256]) {
                                        e.msg = "invalid code -- missing end-of-block",
                                        n.mode = 30;
                                        break
                                    }
                                    if (n.lenbits = 9,
                                    S = {
                                        bits: n.lenbits
                                    },
                                    x = z(1, n.lens, 0, n.nlen, n.lencode, 0, n.work, S),
                                    n.lenbits = S.bits,
                                    x) {
                                        e.msg = "invalid literal/lengths set",
                                        n.mode = 30;
                                        break
                                    }
                                    if (n.distbits = 6,
                                    n.distcode = n.distdyn,
                                    S = {
                                        bits: n.distbits
                                    },
                                    x = z(2, n.lens, n.nlen, n.ndist, n.distcode, 0, n.work, S),
                                    n.distbits = S.bits,
                                    x) {
                                        e.msg = "invalid distances set",
                                        n.mode = 30;
                                        break
                                    }
                                    if (n.mode = 20,
                                    6 === t)
                                        break e;
                                case 20:
                                    n.mode = 21;
                                case 21:
                                    if (6 <= s && 258 <= l) {
                                        e.next_out = i,
                                        e.avail_out = l,
                                        e.next_in = a,
                                        e.avail_in = s,
                                        n.hold = c,
                                        n.bits = d,
                                        I(e, f),
                                        i = e.next_out,
                                        o = e.output,
                                        l = e.avail_out,
                                        a = e.next_in,
                                        r = e.input,
                                        s = e.avail_in,
                                        c = n.hold,
                                        d = n.bits,
                                        12 === n.mode && (n.back = -1);
                                        break
                                    }
                                    for (n.back = 0; g = (C = n.lencode[c & (1 << n.lenbits) - 1]) >>> 16 & 255,
                                    w = 65535 & C,
                                    !((p = C >>> 24) <= d); ) {
                                        if (0 === s)
                                            break e;
                                        s--,
                                        c += r[a++] << d,
                                        d += 8
                                    }
                                    if (g && 0 == (240 & g)) {
                                        for (v = p,
                                        y = g,
                                        k = w; g = (C = n.lencode[k + ((c & (1 << v + y) - 1) >> v)]) >>> 16 & 255,
                                        w = 65535 & C,
                                        !(v + (p = C >>> 24) <= d); ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c += r[a++] << d,
                                            d += 8
                                        }
                                        c >>>= v,
                                        d -= v,
                                        n.back += v
                                    }
                                    if (c >>>= p,
                                    d -= p,
                                    n.back += p,
                                    n.length = w,
                                    0 === g) {
                                        n.mode = 26;
                                        break
                                    }
                                    if (32 & g) {
                                        n.back = -1,
                                        n.mode = 12;
                                        break
                                    }
                                    if (64 & g) {
                                        e.msg = "invalid literal/length code",
                                        n.mode = 30;
                                        break
                                    }
                                    n.extra = 15 & g,
                                    n.mode = 22;
                                case 22:
                                    if (n.extra) {
                                        for (E = n.extra; d < E; ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c += r[a++] << d,
                                            d += 8
                                        }
                                        n.length += c & (1 << n.extra) - 1,
                                        c >>>= n.extra,
                                        d -= n.extra,
                                        n.back += n.extra
                                    }
                                    n.was = n.length,
                                    n.mode = 23;
                                case 23:
                                    for (; g = (C = n.distcode[c & (1 << n.distbits) - 1]) >>> 16 & 255,
                                    w = 65535 & C,
                                    !((p = C >>> 24) <= d); ) {
                                        if (0 === s)
                                            break e;
                                        s--,
                                        c += r[a++] << d,
                                        d += 8
                                    }
                                    if (0 == (240 & g)) {
                                        for (v = p,
                                        y = g,
                                        k = w; g = (C = n.distcode[k + ((c & (1 << v + y) - 1) >> v)]) >>> 16 & 255,
                                        w = 65535 & C,
                                        !(v + (p = C >>> 24) <= d); ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c += r[a++] << d,
                                            d += 8
                                        }
                                        c >>>= v,
                                        d -= v,
                                        n.back += v
                                    }
                                    if (c >>>= p,
                                    d -= p,
                                    n.back += p,
                                    64 & g) {
                                        e.msg = "invalid distance code",
                                        n.mode = 30;
                                        break
                                    }
                                    n.offset = w,
                                    n.extra = 15 & g,
                                    n.mode = 24;
                                case 24:
                                    if (n.extra) {
                                        for (E = n.extra; d < E; ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c += r[a++] << d,
                                            d += 8
                                        }
                                        n.offset += c & (1 << n.extra) - 1,
                                        c >>>= n.extra,
                                        d -= n.extra,
                                        n.back += n.extra
                                    }
                                    if (n.offset > n.dmax) {
                                        e.msg = "invalid distance too far back",
                                        n.mode = 30;
                                        break
                                    }
                                    n.mode = 25;
                                case 25:
                                    if (0 === l)
                                        break e;
                                    if (n.offset > (h = f - l)) {
                                        if ((h = n.offset - h) > n.whave && n.sane) {
                                            e.msg = "invalid distance too far back",
                                            n.mode = 30;
                                            break
                                        }
                                        m = h > n.wnext ? (h -= n.wnext,
                                        n.wsize - h) : n.wnext - h,
                                        h > n.length && (h = n.length),
                                        b = n.window
                                    } else
                                        b = o,
                                        m = i - n.offset,
                                        h = n.length;
                                    for (l -= h = l < h ? l : h,
                                    n.length -= h; o[i++] = b[m++],
                                    --h; )
                                        ;
                                    0 === n.length && (n.mode = 21);
                                    break;
                                case 26:
                                    if (0 === l)
                                        break e;
                                    o[i++] = n.length,
                                    l--,
                                    n.mode = 21;
                                    break;
                                case 27:
                                    if (n.wrap) {
                                        for (; d < 32; ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c |= r[a++] << d,
                                            d += 8
                                        }
                                        if (f -= l,
                                        e.total_out += f,
                                        n.total += f,
                                        f && (e.adler = n.check = (n.flags ? R : B)(n.check, o, f, i - f)),
                                        f = l,
                                        (n.flags ? c : N(c)) !== n.check) {
                                            e.msg = "incorrect data check",
                                            n.mode = 30;
                                            break
                                        }
                                        d = c = 0
                                    }
                                    n.mode = 28;
                                case 28:
                                    if (n.wrap && n.flags) {
                                        for (; d < 32; ) {
                                            if (0 === s)
                                                break e;
                                            s--,
                                            c += r[a++] << d,
                                            d += 8
                                        }
                                        if (c !== (4294967295 & n.total)) {
                                            e.msg = "incorrect length check",
                                            n.mode = 30;
                                            break
                                        }
                                        d = c = 0
                                    }
                                    n.mode = 29;
                                case 29:
                                    x = 1;
                                    break e;
                                case 30:
                                    x = -3;
                                    break e;
                                case 31:
                                    return -4;
                                default:
                                    return O
                                }
                            return e.next_out = i,
                            e.avail_out = l,
                            e.next_in = a,
                            e.avail_in = s,
                            n.hold = c,
                            n.bits = d,
                            (n.wsize || f !== e.avail_out && n.mode < 30 && (n.mode < 27 || 4 !== t)) && Z(e, e.output, e.next_out, f - e.avail_out) ? (n.mode = 31,
                            -4) : (u -= e.avail_in,
                            f -= e.avail_out,
                            e.total_in += u,
                            e.total_out += f,
                            n.total += f,
                            n.wrap && f && (e.adler = n.check = (n.flags ? R : B)(n.check, o, f, e.next_out - f)),
                            e.data_type = n.bits + (n.last ? 64 : 0) + (12 === n.mode ? 128 : 0) + (20 === n.mode || 15 === n.mode ? 256 : 0),
                            (0 == u && 0 === f || 4 === t) && x === L ? -5 : x)
                        }
                        ,
                        n.inflateEnd = function(e) {
                            var t;
                            return e && e.state ? ((t = e.state).window && (t.window = null),
                            e.state = null,
                            L) : O
                        }
                        ,
                        n.inflateGetHeader = function(e, t) {
                            return e && e.state && 0 != (2 & (e = e.state).wrap) ? ((e.head = t).done = !1,
                            L) : O
                        }
                        ,
                        n.inflateSetDictionary = function(e, t) {
                            var n, r = t.length;
                            return !e || !e.state || 0 !== (n = e.state).wrap && 11 !== n.mode ? O : 11 === n.mode && B(1, t, r, 0) !== n.check ? -3 : Z(e, t, r, r) ? (n.mode = 31,
                            -4) : (n.havedict = 1,
                            L)
                        }
                        ,
                        n.inflateInfo = "pako inflate (from Nodeca project)"
                    },
                    "zlib/constants.js": function(e, t, n) {
                        "use strict";
                        t.exports = {
                            Z_NO_FLUSH: 0,
                            Z_PARTIAL_FLUSH: 1,
                            Z_SYNC_FLUSH: 2,
                            Z_FULL_FLUSH: 3,
                            Z_FINISH: 4,
                            Z_BLOCK: 5,
                            Z_TREES: 6,
                            Z_OK: 0,
                            Z_STREAM_END: 1,
                            Z_NEED_DICT: 2,
                            Z_ERRNO: -1,
                            Z_STREAM_ERROR: -2,
                            Z_DATA_ERROR: -3,
                            Z_BUF_ERROR: -5,
                            Z_NO_COMPRESSION: 0,
                            Z_BEST_SPEED: 1,
                            Z_BEST_COMPRESSION: 9,
                            Z_DEFAULT_COMPRESSION: -1,
                            Z_FILTERED: 1,
                            Z_HUFFMAN_ONLY: 2,
                            Z_RLE: 3,
                            Z_FIXED: 4,
                            Z_DEFAULT_STRATEGY: 0,
                            Z_BINARY: 0,
                            Z_TEXT: 1,
                            Z_UNKNOWN: 2,
                            Z_DEFLATED: 8
                        }
                    },
                    "zlib/messages.js": function(e, t, n) {
                        "use strict";
                        t.exports = {
                            2: "need dictionary",
                            1: "stream end",
                            0: "",
                            "-1": "file error",
                            "-2": "stream error",
                            "-3": "data error",
                            "-4": "insufficient memory",
                            "-5": "buffer error",
                            "-6": "incompatible version"
                        }
                    },
                    "zlib/zstream.js": function(e, t, n) {
                        "use strict";
                        t.exports = function() {
                            this.input = null,
                            this.next_in = 0,
                            this.avail_in = 0,
                            this.total_in = 0,
                            this.output = null,
                            this.next_out = 0,
                            this.avail_out = 0,
                            this.total_out = 0,
                            this.msg = "",
                            this.state = null,
                            this.data_type = 2,
                            this.adler = 0
                        }
                    },
                    "zlib/gzheader.js": function(e, t, n) {
                        "use strict";
                        t.exports = function() {
                            this.text = 0,
                            this.time = 0,
                            this.xflags = 0,
                            this.os = 0,
                            this.extra = null,
                            this.extra_len = 0,
                            this.name = "",
                            this.comment = "",
                            this.hcrc = 0,
                            this.done = !1
                        }
                    },
                    "zlib/adler32.js": function(e, t, n) {
                        "use strict";
                        t.exports = function(e, t, n, r) {
                            for (var o = 65535 & e | 0, a = e >>> 16 & 65535 | 0, i = 0; 0 !== n; ) {
                                for (n -= i = 2e3 < n ? 2e3 : n; a = a + (o = o + t[r++] | 0) | 0,
                                --i; )
                                    ;
                                o %= 65521,
                                a %= 65521
                            }
                            return o | a << 16 | 0
                        }
                    },
                    "zlib/crc32.js": function(e, t, n) {
                        "use strict";
                        var s = function() {
                            for (var e = [], t = 0; t < 256; t++) {
                                for (var n = t, r = 0; r < 8; r++)
                                    n = 1 & n ? 3988292384 ^ n >>> 1 : n >>> 1;
                                e[t] = n
                            }
                            return e
                        }();
                        t.exports = function(e, t, n, r) {
                            var o = s
                              , a = r + n;
                            e ^= -1;
                            for (var i = r; i < a; i++)
                                e = e >>> 8 ^ o[255 & (e ^ t[i])];
                            return -1 ^ e
                        }
                    },
                    "zlib/inffast.js": function(e, t, n) {
                        "use strict";
                        t.exports = function(e, t) {
                            var n, r, o, a, i, s, l = e.state, c = e.next_in, d = e.input, u = c + (e.avail_in - 5), f = e.next_out, h = e.output, m = f - (t - e.avail_out), b = f + (e.avail_out - 257), p = l.dmax, g = l.wsize, w = l.whave, v = l.wnext, y = l.window, k = l.hold, _ = l.bits, x = l.lencode, S = l.distcode, E = (1 << l.lenbits) - 1, C = (1 << l.distbits) - 1;
                            e: do {
                                for (_ < 15 && (k += d[c++] << _,
                                _ += 8,
                                k += d[c++] << _,
                                _ += 8),
                                n = x[k & E]; ; ) {
                                    if (k >>>= r = n >>> 24,
                                    _ -= r,
                                    0 == (r = n >>> 16 & 255))
                                        h[f++] = 65535 & n;
                                    else {
                                        if (!(16 & r)) {
                                            if (0 == (64 & r)) {
                                                n = x[(65535 & n) + (k & (1 << r) - 1)];
                                                continue
                                            }
                                            if (32 & r) {
                                                l.mode = 12;
                                                break e
                                            }
                                            e.msg = "invalid literal/length code",
                                            l.mode = 30;
                                            break e
                                        }
                                        for (o = 65535 & n,
                                        (r &= 15) && (_ < r && (k += d[c++] << _,
                                        _ += 8),
                                        o += k & (1 << r) - 1,
                                        k >>>= r,
                                        _ -= r),
                                        _ < 15 && (k += d[c++] << _,
                                        _ += 8,
                                        k += d[c++] << _,
                                        _ += 8),
                                        n = S[k & C]; ; ) {
                                            if (k >>>= r = n >>> 24,
                                            _ -= r,
                                            !(16 & (r = n >>> 16 & 255))) {
                                                if (0 == (64 & r)) {
                                                    n = S[(65535 & n) + (k & (1 << r) - 1)];
                                                    continue
                                                }
                                                e.msg = "invalid distance code",
                                                l.mode = 30;
                                                break e
                                            }
                                            if (a = 65535 & n,
                                            _ < (r &= 15) && (k += d[c++] << _,
                                            (_ += 8) < r && (k += d[c++] << _,
                                            _ += 8)),
                                            p < (a += k & (1 << r) - 1)) {
                                                e.msg = "invalid distance too far back",
                                                l.mode = 30;
                                                break e
                                            }
                                            if (k >>>= r,
                                            _ -= r,
                                            (r = f - m) < a) {
                                                if (w < (r = a - r) && l.sane) {
                                                    e.msg = "invalid distance too far back",
                                                    l.mode = 30;
                                                    break e
                                                }
                                                if (s = y,
                                                (i = 0) === v) {
                                                    if (i += g - r,
                                                    r < o) {
                                                        for (o -= r; h[f++] = y[i++],
                                                        --r; )
                                                            ;
                                                        i = f - a,
                                                        s = h
                                                    }
                                                } else if (v < r) {
                                                    if (i += g + v - r,
                                                    (r -= v) < o) {
                                                        for (o -= r; h[f++] = y[i++],
                                                        --r; )
                                                            ;
                                                        if (i = 0,
                                                        v < o) {
                                                            for (o -= r = v; h[f++] = y[i++],
                                                            --r; )
                                                                ;
                                                            i = f - a,
                                                            s = h
                                                        }
                                                    }
                                                } else if (i += v - r,
                                                r < o) {
                                                    for (o -= r; h[f++] = y[i++],
                                                    --r; )
                                                        ;
                                                    i = f - a,
                                                    s = h
                                                }
                                                for (; 2 < o; )
                                                    h[f++] = s[i++],
                                                    h[f++] = s[i++],
                                                    h[f++] = s[i++],
                                                    o -= 3;
                                                o && (h[f++] = s[i++],
                                                1 < o && (h[f++] = s[i++]))
                                            } else {
                                                for (i = f - a; h[f++] = h[i++],
                                                h[f++] = h[i++],
                                                h[f++] = h[i++],
                                                2 < (o -= 3); )
                                                    ;
                                                o && (h[f++] = h[i++],
                                                1 < o && (h[f++] = h[i++]))
                                            }
                                            break
                                        }
                                    }
                                    break
                                }
                            } while (c < u && f < b);
                            k &= (1 << (_ -= (o = _ >> 3) << 3)) - 1,
                            e.next_in = c -= o,
                            e.next_out = f,
                            e.avail_in = c < u ? u - c + 5 : 5 - (c - u),
                            e.avail_out = f < b ? b - f + 257 : 257 - (f - b),
                            l.hold = k,
                            l.bits = _
                        }
                    },
                    "zlib/inftrees.js": function(e, t, n) {
                        "use strict";
                        var I = e("../utils/common")
                          , z = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]
                          , L = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]
                          , O = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]
                          , F = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
                        t.exports = function(e, t, n, r, o, a, i, s) {
                            for (var l, c, d, u, f, h, m, b, p, g = s.bits, w = 0, v = 0, y = 0, k = 0, _ = 0, x = 0, S = 0, E = 0, C = 0, U = 0, A = null, T = 0, P = new I.Buf16(16), D = new I.Buf16(16), B = null, R = 0, w = 0; w <= 15; w++)
                                P[w] = 0;
                            for (v = 0; v < r; v++)
                                P[t[n + v]]++;
                            for (_ = g,
                            k = 15; 1 <= k && 0 === P[k]; k--)
                                ;
                            if (k < _ && (_ = k),
                            0 === k)
                                o[a++] = 20971520,
                                o[a++] = 20971520,
                                s.bits = 1;
                            else {
                                for (y = 1; y < k && 0 === P[y]; y++)
                                    ;
                                for (_ < y && (_ = y),
                                w = E = 1; w <= 15; w++)
                                    if ((E = (E <<= 1) - P[w]) < 0)
                                        return -1;
                                if (0 < E && (0 === e || 1 !== k))
                                    return -1;
                                for (D[1] = 0,
                                w = 1; w < 15; w++)
                                    D[w + 1] = D[w] + P[w];
                                for (v = 0; v < r; v++)
                                    0 !== t[n + v] && (i[D[t[n + v]]++] = v);
                                if (h = 0 === e ? (A = B = i,
                                19) : 1 === e ? (A = z,
                                T -= 257,
                                B = L,
                                R -= 257,
                                256) : (A = O,
                                B = F,
                                -1),
                                w = y,
                                f = a,
                                S = v = U = 0,
                                d = -1,
                                u = (C = 1 << (x = _)) - 1,
                                1 === e && 852 < C || 2 === e && 592 < C)
                                    return 1;
                                for (; ; ) {
                                    for (p = i[v] < h ? (b = 0,
                                    i[v]) : i[v] > h ? (b = B[R + i[v]],
                                    A[T + i[v]]) : (b = 96,
                                    0),
                                    l = 1 << (m = w - S),
                                    y = c = 1 << x; o[f + (U >> S) + (c -= l)] = m << 24 | b << 16 | p | 0,
                                    0 !== c; )
                                        ;
                                    for (l = 1 << w - 1; U & l; )
                                        l >>= 1;
                                    if (U = 0 !== l ? (U & l - 1) + l : 0,
                                    v++,
                                    0 == --P[w]) {
                                        if (w === k)
                                            break;
                                        w = t[n + i[v]]
                                    }
                                    if (_ < w && (U & u) !== d) {
                                        for (f += y,
                                        E = 1 << (x = w - (S = 0 === S ? _ : S)); x + S < k && !((E -= P[x + S]) <= 0); )
                                            x++,
                                            E <<= 1;
                                        if (C += 1 << x,
                                        1 === e && 852 < C || 2 === e && 592 < C)
                                            return 1;
                                        o[d = U & u] = _ << 24 | x << 16 | f - a | 0
                                    }
                                }
                                0 !== U && (o[f + U] = w - S << 24 | 64 << 16 | 0),
                                s.bits = _
                            }
                            return 0
                        }
                    }
                };
                for (t in n)
                    n[t].folder = t.substring(0, t.lastIndexOf("/") + 1);
                function r(e, t) {
                    var n = t.match(/^\//) ? null : e ? t.match(/^\.\.?\//) ? o(e.folder + t) : a(e, t) : o(t);
                    if (n)
                        return n.exports || (n.parent = e,
                        n(r.bind(null, n), n, n.exports = {})),
                        n.exports;
                    throw "module not found: " + t
                }
                var o = function(e) {
                    var t = [];
                    return (e = e.split("/").every(function(e) {
                        return ".." == e ? t.pop() : "." == e || "" == e || t.push(e)
                    }) ? t.join("/") : null) ? n[e] || n[e + ".js"] || n[e + "/index.js"] : null
                }
                  , a = function(e, t) {
                    return e ? o(e.folder + "node_modules/" + t) || a(e.parent, t) : null
                };
                return r(null, e)
            },
            decompress: function(e) {
                this.exports || (this.exports = this.require("inflate.js"));
                try {
                    return this.exports.inflate(e)
                } catch (e) {}
            },
            hasUnityMarker: function(e) {
                return e.length >= 3 && e[0] === 31 && e[1] === 139 && e[2] === 8
            }
        },
        br: {
            hasUnityMarker: function(e) {
                var t = "UnityWeb Compressed Content (brotli)";
                if (!e.length)
                    return !1;
                var n = 1 & e[0] ? 14 & e[0] ? 4 : 7 : 1
                  , r = e[0] & (1 << n) - 1
                  , o = 1 + (Math.log(t.length - 1) / Math.log(2) >> 3);
                if (commentOffset = 1 + n + 2 + 1 + 2 + (o << 3) + 7 >> 3,
                17 == r || commentOffset > e.length)
                    return !1;
                for (var a = r + (6 + (o << 4) + (t.length - 1 << 6) << n), i = 0; i < commentOffset; i++,
                a >>>= 8)
                    if (e[i] != (255 & a))
                        return !1;
                return String.fromCharCode.apply(null, e.subarray(commentOffset, commentOffset + t.length)) == t
            }
        }
    };
    function T(t) {
        S(t);
        var e = b.cacheControl(b[t])
          , n = b.companyName && b.productName ? b.cachedFetch : b.fetchWithProgress
          , r = b[t]
          , o = /file:\/\//.exec(r) ? "same-origin" : void 0;
        return n(b[t], {
            method: "GET",
            companyName: b.companyName,
            productName: b.productName,
            productVersion: b.productVersion,
            control: e,
            mode: o,
            onProgress: function(e) {
                S(t, e)
            }
        }).then(function(e) {
            if (!e.ok) throw new Error("HTTP " + e.status + " " + e.statusText);
            return i = e.parsedBody,
            s = b[t],
            new Promise(function(e, t) {
                try {
                    for (var n in A) {
                        var r, o, a;
                        let workerFormat = A[n];
                        if (A[n].hasUnityMarker(i))
                            return s && console.log('You can reduce startup time if you configure your web server to add "Content-Encoding: ' + n + '" response header when serving "' + s + '" file.'),
                            (r = A[n]).worker || (o = URL.createObjectURL(new Blob(["this.require = ", r.require.toString(), "; this.decompress = ", r.decompress.toString(), "; this.onmessage = ", function(e) {
                                e = {
                                    id: e.data.id,
                                    decompressed: this.decompress(e.data.compressed)
                                };
                                postMessage(e, e.decompressed ? [e.decompressed.buffer] : [])
                            }
                            .toString(), "; postMessage({ ready: true });"],{
                                type: "application/javascript"
                            })),
                            r.worker = new Worker(o),
                            r.worker.onmessage = function(e) {
                                if (e.data.ready) {
                                    URL.revokeObjectURL(o);
                                    return;
                                }
                                var callback = this.callbacks[e.data.id];
                                if (!callback) return;
                                delete this.callbacks[e.data.id];
                                callback(e.data.decompressed);
                            },
                            r.worker.onerror = function(event) {
                                event.preventDefault();
                                URL.revokeObjectURL(o);
                                var pending = this.callbacks;
                                this.callbacks = {};
                                this.terminate();
                                workerFormat.worker = null;
                                Object.values(pending).forEach(function(callback) { callback(null); });
                            },
                            
                            r.worker.callbacks = {},
                            r.worker.nextCallbackId = 0),
                            a = r.worker.nextCallbackId++,
                            r.worker.callbacks[a] = function(bytes) {
                                if (bytes && bytes.byteLength) e(bytes);
                                else t(new Error("Could not decompress the " + n + " asset"));
                            },
                            void r.worker.postMessage({
                                id: a,
                                compressed: i
                            }, [i.buffer])
                    }
                    e(i)
                } catch (e) {
                    t(e)
                }
            }
            );
            var i, s
        }).catch(function(error) {
            throw new Error("Failed to download " + r + ": " + (error?.message || error), { cause: error });
        });
    }
/* [FILE_BACKED_SCENE_ARCHIVE_20261117_BEGIN] */
var SS_PAGED_BUNDLE_CACHE = "ss-paged-bundles-v1";
var SS_OFFLINE_CONTENT_CACHE = "ss-offline-content-v1";
var STREAMING_ASSETS_FALLBACK_URL = "";

function ssFallbackBundleUrl(rawUrl) {
    if (!STREAMING_ASSETS_FALLBACK_URL || !rawUrl) return null;
    try {
        var parsed = new URL(rawUrl, self.location.href);
        var idx = parsed.pathname.indexOf("/StreamingAssets/");
        if (idx < 0) return null;
        var alt = STREAMING_ASSETS_FALLBACK_URL.replace(/\/+$/, "") + parsed.pathname.slice(idx + "/StreamingAssets".length);
        return alt !== rawUrl ? alt : null;
    } catch (_) {
        return null;
    }
}

function isUnityFsMagicBytes(u8) {
    return u8 && u8.byteLength >= 8 &&
        u8[0] === 85 && u8[1] === 110 && u8[2] === 105 && u8[3] === 116 &&
        u8[4] === 121 && u8[5] === 70 && u8[6] === 83 && u8[7] === 0;
}

function parseUnityFsHeaderSize(u8) {
    if (!isUnityFsMagicBytes(u8) || u8.byteLength < 32) return 0;
    var pos = 12; // 8-byte "UnityFS\0" + 4-byte uint32 formatVersion
    for (var s = 0; s < 2; s++) {
        while (pos < u8.byteLength && u8[pos] !== 0) pos++;
        if (pos >= u8.byteLength) return 0;
        pos++;
    }
    if (pos + 8 > u8.byteLength) return 0;
    var hi = ((u8[pos] << 24) | (u8[pos + 1] << 16) | (u8[pos + 2] << 8) | u8[pos + 3]) >>> 0;
    var lo = ((u8[pos + 4] << 24) | (u8[pos + 5] << 16) | (u8[pos + 6] << 8) | u8[pos + 7]) >>> 0;
    var sz = hi * 4294967296 + lo;
    return Number.isSafeInteger(sz) && sz >= 32 ? sz : 0;
}

async function verifyBundleBlobHeader(blob, expectedBytes) {
    if (!blob || !(blob.size >= 32)) return false;
    if (expectedBytes > 0 && blob.size !== expectedBytes) return false;
    try {
        var hdr = new Uint8Array(await blob.slice(0, Math.min(96, blob.size)).arrayBuffer());
        var hdrSize = parseUnityFsHeaderSize(hdr);
        if (!hdrSize || blob.size !== hdrSize) return false;
        var tail = await blob.slice(blob.size - 16, blob.size).arrayBuffer();
        return Boolean(tail && tail.byteLength === 16);
    } catch (_) {
        return false;
    }
}

async function resolveDiskBackedBundleBlob(url, expectedBytes, onProgress, forceNetwork) {
    if (typeof URL === "undefined" || typeof URL.createObjectURL !== "function") return null;
    try {
        var hostMgr = (typeof window !== "undefined" && window.__ssAssetHost) ||
            (typeof globalThis !== "undefined" && globalThis.__ssAssetHost) || null;
        var bypassCache = Boolean(forceNetwork);
        var isCrossOrigin = false;
        var rawCands = hostMgr && hostMgr.candidateUrls
            ? hostMgr.candidateUrls(url)
            : [{ url: url, tier: "primary", crossOrigin: false }];
        var lookupUrls = [url];
        var fallbackUrl = ssFallbackBundleUrl(url);
        try {
            var parsedU = new URL(url, self.location.href);
            var isCrossOrigin = parsedU.origin !== self.location.origin;
            var saIdx = parsedU.pathname.indexOf("/StreamingAssets/");
            if (isCrossOrigin && saIdx >= 0) {
                var sameOriginAlt = new URL(parsedU.pathname.slice(saIdx), self.location.origin).href;
                if (sameOriginAlt !== url && lookupUrls.indexOf(sameOriginAlt) < 0) lookupUrls.push(sameOriginAlt);
            }
            for (var rci = 0; rci < rawCands.length; rci++) {
                if (rawCands[rci] && rawCands[rci].url && lookupUrls.indexOf(rawCands[rci].url) < 0) {
                    lookupUrls.push(rawCands[rci].url);
                }
            }
            if (fallbackUrl && lookupUrls.indexOf(fallbackUrl) < 0) lookupUrls.push(fallbackUrl);
        } catch (_) {}
        if (fallbackUrl && !rawCands.some(function(c) { return c.url === fallbackUrl; })) {
            rawCands.push({ url: fallbackUrl, tier: "oci", crossOrigin: true });
        }
        var netCands = rawCands.filter(function(c) { return c && c.tier !== "cf-meta"; });
        if (!netCands.length) netCands = [{ url: url, tier: "primary", crossOrigin: isCrossOrigin }];

        var hasCaches = Boolean(typeof caches !== "undefined" && caches && typeof caches.open === "function");
        if (hasCaches && !forceNetwork) {
            // 1. Prefer already-verified entry in ss-offline-content-v1 across all tier URLs.
            try {
                var offCache = await caches.open(SS_OFFLINE_CONTENT_CACHE);
                for (var li = 0; li < lookupUrls.length; li++) {
                    var candUrl = lookupUrls[li];
                    var matches = await offCache.matchAll(candUrl, { ignoreSearch: true, ignoreVary: true });
                    for (var mi = matches.length - 1; mi >= 0; mi--) {
                        var mr = matches[mi];
                        if (!mr || mr.status !== 200) continue;
                        if (mr.headers.get("X-SS-Offline-Verified") !== "sha256-v1") continue;
                        var mBytes = Number(mr.headers.get("X-SS-Offline-Bytes") || 0);
                        if (expectedBytes > 0 && mBytes > 0 && mBytes !== expectedBytes) {
                            await offCache.delete(mr.url || candUrl).catch(function() {});
                            continue;
                        }
                        var offBlob = await mr.blob();
                        if (await verifyBundleBlobHeader(offBlob, expectedBytes)) {
                            caches.open(SS_PAGED_BUNDLE_CACHE).then(function(pc) { return pc.delete(url); }).catch(function() {});
                            if (typeof onProgress === "function") {
                                onProgress({ type: "load", loaded: offBlob.size, total: offBlob.size, lengthComputable: true });
                            }
                            return { blob: offBlob, source: "offline-cache" };
                        }
                        await offCache.delete(mr.url || candUrl).catch(function() {});
                        bypassCache = true;
                    }
                }
            } catch (_) {}
        }

        // 2. Check lightweight paged bundle cache on disk (safely degrades to CacheStorage-free Blob if denied in iframe).
        var pagedCache = null;
        if (hasCaches) {
            try {
                pagedCache = await caches.open(SS_PAGED_BUNDLE_CACHE);
                if (!forceNetwork) {
                    for (var pi = 0; pi < lookupUrls.length; pi++) {
                        var pUrl = lookupUrls[pi];
                        var existing = await pagedCache.match(pUrl, { ignoreVary: true });
                        if (existing && existing.status === 200) {
                            var cLen = Number(existing.headers.get("Content-Length") || 0);
                            var exBlob = await existing.blob();
                            if ((!(cLen > 0) || exBlob.size === cLen) && await verifyBundleBlobHeader(exBlob, expectedBytes)) {
                                if (typeof onProgress === "function") {
                                    onProgress({ type: "load", loaded: exBlob.size, total: exBlob.size, lengthComputable: true });
                                }
                                return { blob: exBlob, source: "paged-cache" };
                            }
                            await pagedCache.delete(pUrl).catch(function() {});
                            bypassCache = true;
                        }
                    }
                } else {
                    await pagedCache.delete(url).catch(function() {});
                }
            } catch (_) {
                pagedCache = null;
            }
        }

        for (var ci = 0; ci < netCands.length; ci++) {
            var cand = netCands[ci];
            var hasMoreTiers = ci + 1 < netCands.length;
            var maxCandTries = (hasMoreTiers && (cand.tier === "primary" || cand.tier === "oci")) ? 1 : 2;
            for (var candTry = 0; candTry < maxCandTries; candTry++) {
                try {
                    if (candTry > 0) {
                        await new Promise(function(r) { setTimeout(r, candTry === 1 ? 400 : 1200); });
                    }
                    var useBypass = Boolean(forceNetwork || bypassCache || candTry > 0);
                    var fetchOpts;
                    if (cand.crossOrigin) {
                        fetchOpts = useBypass
                            ? { mode: "cors", credentials: "omit", cache: "reload", redirect: "follow" }
                            : { mode: "cors", credentials: "omit", redirect: "follow" };
                    } else {
                        fetchOpts = useBypass
                            ? { credentials: "same-origin", cache: "reload", headers: { "X-SS-Offline-Bypass": "1" } }
                            : { credentials: "same-origin" };
                    }
                    var res = await fetch(cand.url, fetchOpts);
                    var blockedReason = hostMgr && typeof hostMgr.isBlockedOrInvalidResponse === "function"
                        ? hostMgr.isBlockedOrInvalidResponse(res, cand.url)
                        : ((!res || !res.ok) ? ("http_" + (res ? res.status : 0)) : null);
                    if (blockedReason) {
                        try { if (res && res.body && !res.body.locked) await res.body.cancel(); } catch (_) {}
                        throw new Error("Blocked/HTTP " + blockedReason);
                    }
                    var cl = Number(res.headers.get("Content-Length") || expectedBytes || 0);
                    var savedBlob = null;
                    if (pagedCache) {
                        try {
                            var putResp = res;
                            if (res.body && typeof TransformStream === "function" && typeof onProgress === "function") {
                                var loaded = 0;
                                var lastEmit = 0;
                                var ts = new TransformStream({
                                    transform: function(chunk, controller) {
                                        loaded += chunk ? chunk.byteLength : 0;
                                        var tNow = performance.now();
                                        if (tNow - lastEmit >= 80 || (cl > 0 && loaded >= cl)) {
                                            lastEmit = tNow;
                                            try { onProgress({ type: "progress", loaded: loaded, total: cl || loaded, lengthComputable: cl > 0 }); } catch (_) {}
                                        }
                                        controller.enqueue(chunk);
                                    }
                                });
                                var hdrs = new Headers();
                                hdrs.set("Content-Type", "application/octet-stream");
                                if (cl > 0) hdrs.set("Content-Length", String(cl));
                                putResp = new Response(res.body.pipeThrough(ts), { status: 200, headers: hdrs });
                            }
                            await pagedCache.put(url, putResp);
                            var saved = await pagedCache.match(url, { ignoreVary: true });
                            if (saved) savedBlob = await saved.blob();
                        } catch (putErr) {
                            try { await pagedCache.delete(url); } catch (_) {}
                            pagedCache = null;
                            throw putErr;
                        }
                    } else {
                        var chunks = [];
                        var loadedMem = 0;
                        var lastEmitMem = 0;
                        if (res.body && typeof res.body.getReader === "function") {
                            var reader = res.body.getReader();
                            for (;;) {
                                var step = await reader.read();
                                if (step.done) break;
                                if (step.value && step.value.byteLength) {
                                    chunks.push(step.value);
                                    loadedMem += step.value.byteLength;
                                    var tNowM = performance.now();
                                    if (typeof onProgress === "function" && (tNowM - lastEmitMem >= 80 || (cl > 0 && loadedMem >= cl))) {
                                        lastEmitMem = tNowM;
                                        try { onProgress({ type: "progress", loaded: loadedMem, total: cl || loadedMem, lengthComputable: cl > 0 }); } catch (_) {}
                                    }
                                }
                            }
                            savedBlob = new Blob(chunks, { type: "application/octet-stream" });
                            chunks = null;
                        } else {
                            savedBlob = await res.blob();
                        }
                    }
                    if (!savedBlob || (cl > 0 && savedBlob.size !== cl) || !(await verifyBundleBlobHeader(savedBlob, expectedBytes))) {
                        if (pagedCache) await pagedCache.delete(url).catch(function() {});
                        if (hostMgr && (cand.tier === "primary" || cand.tier === "oci")) {
                            if (typeof hostMgr.markTierFailed === "function") hostMgr.markTierFailed(cand.tier, "bundle_invalid_header");
                            else if (cand.tier === "primary") hostMgr.markPrimaryFailed("bundle_invalid_header");
                        }
                        continue;
                    }
                    if (hostMgr) hostMgr.markTierSuccess(cand.tier, cand.url);
                    if (typeof onProgress === "function") {
                        onProgress({ type: "load", loaded: savedBlob.size, total: savedBlob.size, lengthComputable: true });
                    }
                    var srcTag = pagedCache ? (useBypass ? "paged-cache-healed" : "paged-cache-fresh") : "memory-blob-fallback";
                    return { blob: savedBlob, source: srcTag };
                } catch (netErr) {
                    if (pagedCache) await pagedCache.delete(url).catch(function() {});
                    var reasonMsg = "bundle_blob_" + String((netErr && netErr.message) || "err");
                    if (hostMgr && (cand.tier === "primary" || cand.tier === "oci")) {
                        if (typeof hostMgr.markTierFailed === "function") hostMgr.markTierFailed(cand.tier, reasonMsg);
                        else if (cand.tier === "primary") hostMgr.markPrimaryFailed(reasonMsg);
                    }
                }
            }
        }
        return null;
    } catch (_) {
        return null;
    }
}
try { (typeof window !== "undefined" ? window : globalThis).__ssResolveBundleBlob = resolveDiskBackedBundleBlob; } catch (_) {}

function prepareSceneArchiveForFileLoading(mod, download) {
    var dependency = "ss-full-scene-archive";
    var EXPECTED_SCENE_BYTES = 506548830;
    mod.addRunDependency(dependency);
    mod.__ssSceneArchiveStatus = { state: "loading" };
    return (async function() {
        // Fast low-RAM path: mount disk-backed paged Blob (uses <= 64 MiB shared LRU instead of 483 MiB RAM!)
        if (typeof mod.FS_createPagedBlobFile === "function" && mod.sceneArchiveUrl) {
            try {
                S("sceneArchiveUrl");
                var resolved = await resolveDiskBackedBundleBlob(
                    mod.sceneArchiveUrl,
                    EXPECTED_SCENE_BYTES,
                    function(ev) { S("sceneArchiveUrl", ev); }
                );
                if (resolved && resolved.blob) {
                    mod.FS_createPath("/", "ss-area-cache", true, true);
                    var mounted = mod.FS_createPagedBlobFile("/ss-area-cache", "hornet-scenes.bundle", resolved.blob, true, false);
                    if (mounted && isUnityFsMagicBytes(mounted.header)) {
                        mod.__ssSceneArchiveStatus = {
                            state: "ready",
                            bytes: 0,
                            diskBytes: resolved.blob.size,
                            storage: "paged-disk-blob",
                            source: resolved.source
                        };
                        mod.removeRunDependency(dependency);
                        return;
                    }
                }
            } catch (_) {
                // Fall back seamlessly to full in-memory MEMFS if storage quota or sync-XHR probe is unavailable.
            }
        }
        var bytes = await Promise.resolve().then(download);
        if (!(bytes instanceof Uint8Array) || bytes.byteLength !== EXPECTED_SCENE_BYTES)
            throw new Error("The full scene archive download is incomplete.");
        if (!isUnityFsMagicBytes(bytes))
            throw new Error("The scene archive has an invalid header.");
        mod.FS_createPath("/", "ss-area-cache", true, true);
        // MEMFS takes ownership of this JS buffer. Do not copy it into WASM.
        mod.FS_createDataFile("/ss-area-cache", "hornet-scenes.bundle", bytes, true, false, true);
        mod.__ssSceneArchiveStatus = { state: "ready", bytes: bytes.byteLength, diskBytes: bytes.byteLength, storage: "file-backed" };
        mod.removeRunDependency(dependency);
    })().catch(function(error) {
        mod.__ssSceneArchiveStatus = { state: "failed" };
        // Keep the dependency held. The caller rejects createUnityInstance,
        // so native startup never proceeds with an absent or partial archive.
        throw error;
    });
}
/* [FILE_BACKED_SCENE_ARCHIVE_20261117_END] */

    function P() {
        var t = performance.now()
          , startup = Promise.all([T("frameworkUrl").then(function(e) {
            var s = URL.createObjectURL(new Blob([e],{
                type: "application/javascript"
            }));
            return new Promise(function(a, e) {
                var i = document.createElement("script");
                i.src = s,
                i.onload = function() {
                    URL.revokeObjectURL(s);
                    if (typeof unityFramework !== "function") {
                        e(new Error("Invalid Unity framework: " + b.frameworkUrl));
                        return;
                    }
                    var framework = unityFramework;
                    unityFramework = null;
                    a(framework);
                }
                ,
                i.onerror = function() {
                    URL.revokeObjectURL(s);
                    e(new Error("Failed to load Unity framework: " + b.frameworkUrl));
                }
                ,
                document.body.appendChild(i),
                b.deinitializers.push(function() {
                    document.body.removeChild(i)
                })
            }
            )
        }), T("codeUrl")]).then(function(e) {
            if (startupFailed) return;
            b.wasmBinary = e[1];
            e[0](b);
            b.codeDownloadTimeEnd = performance.now() - t;
        })
          , m = performance.now()
          , e = T("dataUrl");
        // The request can fail before the native preRun hook is reached.
        e.catch(b.startupErrorHandler);
        b.sceneArchiveUrl = new URL("aa/WebGL/packed-scenes-hornet_scenes_all_c907e217c56bc36e9412cc713b6511b0.bundle", b.streamingAssetsUrl.replace(/\/?$/, "/")).href;
        b.preRun.push(function() {
            prepareSceneArchiveForFileLoading(b, function() { return T("sceneArchiveUrl"); }).catch(function(error) {
                var message = "Failed to prepare the scene archive: " + error.message;
                if (b.startupErrorHandler) b.startupErrorHandler(message);
                else c(message, "error");
            });
        });
        b.preRun.push(function() {
            b.addRunDependency("dataUrl"),
            e.then(function(t) {
                var e = new TextDecoder("utf-8")
                  , n = 0;
                function r() {
                    var e = (t[n] | t[n + 1] << 8 | t[n + 2] << 16 | t[n + 3] << 24) >>> 0;
                    return n += 4,
                    e
                }
                function o(e) {
                    if (A.gzip.hasUnityMarker(t))
                        throw e + '. Failed to parse binary data file, because it is still gzip-compressed and should have been uncompressed by the browser. Web server has likely provided gzip-compressed data without specifying the HTTP Response Header "Content-Encoding: gzip" with it to instruct the browser to decompress it. Please verify your web server hosting configuration.';
                    if (A.br.hasUnityMarker(t))
                        throw e + '. Failed to parse binary data file, because it is still brotli-compressed and should have been uncompressed by the browser. Web server has likely provided brotli-compressed data without specifying the HTTP Response Header "Content-Encoding: br" with it to instruct the browser to decompress it. Please verify your web server hosting configuration.';
                    throw e
                }
                var a = "UnityWebData1.0\0"
                  , i = e.decode(t.subarray(0, a.length))
                  , s = (i != a && o('Unknown data format (id="' + i + '")'),
                n += a.length,
                r());
                if (s < n || s > t.length) o("Invalid binary data file header!");
                while (n < s) {
                    if (n + 12 > s) o("Incomplete binary data file entry!");
                    var l = r()
                      , c = r()
                      , d = ((l < s || l + c > t.length) && o("Invalid binary data file size! (offset=" + l + ", size=" + c + ", file length=" + t.length + ")"),
                    r())
                      , u = (n + d > s && o("Invalid binary data file path name! (pos=" + n + ", length=" + d + ", file length=" + t.length + ")"),
                    e.decode(t.subarray(n, n + d)));
                    n += d;
                    for (var f = 0, h = u.indexOf("/", f) + 1; 0 < h; f = h,
                    h = u.indexOf("/", f) + 1)
                        b.FS_createPath(u.substring(0, f), u.substring(f, h - 1), !0, !0);
                    b.FS_createDataFile(u, null, t.slice(l, l + c), !0, !0, !0)
                }
                t = null;
                for (var wKey in A) {
                    if (A[wKey] && A[wKey].worker && Object.keys(A[wKey].worker.callbacks || {}).length === 0) {
                        A[wKey].worker.terminate();
                        A[wKey].worker = null;
                    }
                }
                b.removeRunDependency("dataUrl"),
                b.dataUrlLoadEndTime = performance.now() - m
            }).catch(b.startupErrorHandler);
        });
        return startup;
    }
    return new Promise(function(e, t) {
        var n;
        function fail(error) {
            if (startupFailed) return;
            startupFailed = true;
            t(error);
        }
        b.SystemInfo.hasWebGL ? 1 == b.SystemInfo.hasWebGL ? (n = 'Your browser does not support graphics API "WebGL 2" which is required for this content.',
        "Safari" == b.SystemInfo.browser && parseInt(b.SystemInfo.browserVersion) < 15 && (b.SystemInfo.mobile || 1 < navigator.maxTouchPoints ? n += "\nUpgrade to iOS 15 or later." : n += "\nUpgrade to Safari 15 or later."),
        t(n)) : b.SystemInfo.hasWasm ? (b.startupErrorHandler = fail,
        l(0),
        b.postRun.push(function() {
            l(1),
            b.WebPlayer.WaitForInitialization().then(function() {
                if (startupFailed) return;
                delete b.startupErrorHandler;
                e(_);
                b.pageStartupTime = performance.now();
            }).catch(fail)
        }),
        Promise.resolve().then(function() {
            return navigator.gpu?.requestAdapter();
        }).then(function(adapter) {
            b.SystemInfo.hasWebGPU = Boolean(adapter);
        }, function(error) {
            b.SystemInfo.hasWebGPU = false;
            console.warn("[Unity] WebGPU adapter check failed:", error);
        }).then(P).catch(fail)) : t("Your browser does not support WebAssembly.") : t("Your browser does not support WebGL.")
    }
    )
}

/* [L4_886_BUNDLE_851_START] */
/**
 * oom-quit2-release-harness851.js
 * >2GB-Safe OOM Quit-2 24-Bundle Release Harness (LEVER-1 + LEVER-4, Task 851)
 *
 * Verified against Build/w-pt.wasm.unityweb (SHA-256 dcacdea2eb540833158dccb951abfec2d02ad39b340392544acc200a86711080):
 *  - slot 61519  (fi=71412):  QuitToMenu/<Start>d__2::MoveNext                      (param i32 i32) (result i32)
 *  - slot 53156  (fi=172483): GameManager/<ReturnToMainMenu>d__485::MoveNext        (param i32 i32) (result i32)
 *  - slot 52716  (fi=33393):  GameManager::UnloadScene                              (param i32 i32 i32 i32)
 *  - slot 30934  (fi=25954):  Addressables::UnloadSceneAsync                        (param i32 i32 i32 i32)
 *  - slot 138294 (fi=68830):  AddressablesImpl::OnSceneUnloaded                     (param i32 i32 i32)
 *  - slot 162441 (fi=9389):   ResourceManager::RemoveOperationFromCache             (param i32 i32 i32) (result i32)
 *  - slot 162445 (fi=16492):  ResourceManager::Release                              (param i32 i32 i32)
 *  - slot 162895 (fi=3493):   AsyncOperationHandle::Release                         (param i32 i32)
 *  - slot 138328 (fi=68816):  AddressablesImpl::Release                             (param i32 i32 i32)
 *  - slot 162698 (fi=161173): AssetBundleProvider::Provide                          (param i32 i32 i32)
 *  - slot 162700 (fi=161171): AssetBundleProvider::Release                          (param i32 i32 i32 i32)
 *  - slot 162706 (fi=161168): AssetBundleProvider/<>c__DisplayClass12_0::<Release>b__0 (param i32 i32 i32)
 *  - slot 162683 (fi=57576):  AssetBundleResource::CompleteBundleLoad               (param i32 i32 i32)
 *  - slot 162685 (fi=57575):  AssetBundleResource::Unload                           (param i32 i32 i32) (result i32)
 *  - slot 162831 (fi=671):    ResourceLocationBase::get_InternalId                  (param i32 i32) (result i32)
 *  - slot 138586 (fi=671):    AddressablesImpl/ResourceLocatorInfo::get_InternalId  (param i32 i32) (result i32)
 *
 * All WASM pointer arguments and linear memory reads are normalized with `>>> 0`
 * so pointers above 2 GiB (0x80000000..0xFFFFFFFF, arriving from WASM as negative
 * signed i32 values such as -1602960816 -> 0xA074C250 = 2692006480) work safely.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.OomQuit2ReleaseHarness851 = api;
    root.createOomQuit2ReleaseHarness851 = api.createOomQuit2ReleaseHarness851;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (globalRoot) {
  'use strict';

  const WASM_SLOTS_851 = Object.freeze({
    QUIT_TO_MENU_MOVE_NEXT: 61519,               // fi=71412  (param i32 i32) (result i32)
    RETURN_TO_MAIN_MENU_MOVE_NEXT: 53156,        // fi=172483 (param i32 i32) (result i32)
    GM_UNLOAD_SCENE: 52716,                      // fi=33393  (param i32 i32 i32 i32)
    ADDRESSABLES_UNLOAD_SCENE_ASYNC: 30934,      // fi=25954  (param i32 i32 i32 i32)
    ADDRESSABLES_ON_SCENE_UNLOADED: 138294,      // fi=68830  (param i32 i32 i32)
    RESOURCE_MANAGER_REMOVE_OP_CACHE: 162441,    // fi=9389   (param i32 i32 i32) (result i32)
    RESOURCE_MANAGER_RELEASE: 162445,            // fi=16492  (param i32 i32 i32)
    ASYNC_OP_HANDLE_RELEASE: 162895,             // fi=3493   (param i32 i32)
    ADDRESSABLES_IMPL_RELEASE: 138328,           // fi=68816  (param i32 i32 i32)
    ASSET_BUNDLE_PROVIDER_PROVIDE: 162698,       // fi=161173 (param i32 i32 i32)
    ASSET_BUNDLE_PROVIDER_RELEASE: 162700,       // fi=161171 (param i32 i32 i32 i32)
    ASSET_BUNDLE_PROVIDER_RELEASE_B0: 162706,    // fi=161168 (param i32 i32 i32)
    ASSET_BUNDLE_RESOURCE_COMPLETE_LOAD: 162683, // fi=57576  (param i32 i32 i32)
    ASSET_BUNDLE_RESOURCE_WEB_REQ_COMPLETE: 162684, // fi=32290 (param i32 i32 i32)
    ASSET_BUNDLE_RESOURCE_UNLOAD: 162685,        // fi=57575  (param i32 i32 i32) (result i32)
    LOCATION_GET_INTERNAL_ID_A: 162831,          // fi=671    (param i32 i32) (result i32)
    LOCATION_GET_INTERNAL_ID_B: 138586           // fi=671    (param i32 i32) (result i32)
  });

  const STRUCT_OFFSETS_851 = Object.freeze({
    COROUTINE_STATE: 8,
    COROUTINE_CURRENT: 12,
    COROUTINE_THIS: 16,
    GM_SCENE_NAME: 20,
    GM_NEXT_SCENE_NAME: 28,
    GM_SCENE_LOAD: 284,
    GM_LAST_SCENE_LOAD: 384,
    SCENE_LOAD_INFO_PTR: 8,
    SCENE_LOAD_INFO_SCENE_NAME: 12,
    SCENE_LOAD_OP_HANDLE: 12,
    SCENE_LOAD_OP_INTERNAL_OP: 12,
    SCENE_LOAD_OP_VERSION_OR_TARGET_NAME: 16,
    SCENE_LOAD_OP_LOCATION_NAME_OR_VERSION: 20,
    INTERNAL_OP_RESULT: 32,
    INTERNAL_OP_REF_COUNT_OR_VERSION: 36,
    ASSET_BUNDLE_RESOURCE_BUNDLE: 8,
    ASSET_BUNDLE_RESOURCE_REQUEST_OP: 12,
    ASSET_BUNDLE_RESOURCE_LOAD_HANDLE: 32,
    RESOURCE_LOCATION_INTERNAL_ID: 12,
    RESOURCE_LOCATION_PROVIDER_ID: 16,
    RESOURCE_LOCATION_PRIMARY_KEY: 24,
    IL2CPP_STRING_LENGTH: 8,
    IL2CPP_STRING_CHARS: 12
  });

  // Persistent core bundles and menu transition bundles that must NEVER be force-drained by Guard B
  const CORE_BUNDLE_PATTERNS_851 = Object.freeze([
    'packed-core_assets_all',
    'packed-foundations_assets_all',
    'packed-localisation_assets_all',
    'packed-ui_assets_all',
    'packed-shaders_unitybuiltinshaders',
    'packed-materials_assets_all',
    'packed-fonts_assets_all',
    'packed-audio-master_assets_all',
    'packed-audio-sfx_assets_all',
    'packed-audio-voices_assets_all',
    'packed-audio-hornetvoices_assets_all',
    'packed-audio-hornetmusic_assets_all',
    'packed-audio-atmos_assets_all',
    'packed-audio-music_assets_all',
    'packed-audio-ui_assets_all',
    'packed-audio-soundoptions_assets_all',
    'packed-audio-musicoptions_assets_all',
    'packed-audio-vibrationfiles_assets_all',
    'unitydefaultresources_assets_all'
  ]);

  const MENU_TRANSITION_BUNDLE_PATTERNS_851 = Object.freeze([
    'packed-scenes-menu_title_',
    'packed-scenes-quit_to_menu_',
    'scenes_scenes_scenes/menu_title',
    'scenes_scenes_scenes/quit_to_menu'
  ]);

  // The 24 Hornet/gameplay bundles verified in memorypools6-release125-summary.json & oom-retention-rootcause845
  const KNOWN_24_GAMEPLAY_BUNDLE_STEMS_851 = Object.freeze([
    'packed-animations-belltownhouseanim_assets_all_1e8d4e735b275f12537f0aa3ae7c9ff8.bundle',
    'packed-animations-clockworkdancersanim_assets_all_c3d6f32dc6421dfedbfd5d644d1dc36d.bundle',
    'packed-animations-fleagamedodgeplat_assets_all_3e9e89f39031abc9057ddf5d644d1dc36d.bundle',
    'packed-animations-fleagamedodgeplat_assets_all_3e9e89f39031abc9057ddf528291c722.bundle',
    'packed-animations-hornetstrungupanim_assets_all_c6e684363608e2c9a1e5bad1734435ca.bundle',
    'packed-animations-join_ring_animator_assets_all_6dc1b31454a73c287f124bf397cbb98c.bundle',
    'packed-animations-lantern_glow_019_assets_all_cee6af70e5e2b51e9f719ee4c9c88533.bundle',
    'packed-animations-lavahaze(1)_assets_all_f8726fb95e3781a387648029b1c00c94.bundle',
    'packed-animations-npc_assets_all_a4fa06d517093202691ef61fdc5379bb.bundle',
    'packed-animations-slabcloaksceneanim_assets_all_c7ecc4fedd0e7666ab38f88e6f89a479.bundle',
    'packed-animations-strumstringanim_assets_all_5c781f6fceaca2b9f0d90c64f73555fe.bundle',
    'packed-animations-weaverwebshotsceneanim_assets_all_5f0d6609c413da1742b8a5399f4f0720.bundle',
    'packed-audio-atmoscues_assets_all_555a6d36d8c2af7076dbd02bf0a2eeda.bundle',
    'packed-audio-audioplayeractor2dnoreverb_assets_all_28e5be14762a99c85fe808b6c0cea41c.bundle',
    'packed-audio-audioplayeractordistantv3_assets_all_4c6e86839cca8cea61601652e5d19596.bundle',
    'packed-audio-audioplayeractorinfiniterange_assets_all_ddf4622b7f42780a24712bbd2fe13e2e.bundle',
    'packed-audio-audioplayergreyroot_assets_all_05d77bd6f3d5dd6b193a606439b6633d.bundle',
    'packed-audio-cinematics_assets_all_0e913cdd2d9e2cc715f27d82f5cc397a.bundle',
    'packed-audio-diegeticmusic_assets_all_416c70b5bbfc903ea065c4914a1f0d94.bundle',
    'packed-cinematics_assets_all_5ec2ac5cfb98b69438cb91f6e253bbbc.bundle',
    'packed-pieces_assets_all_1266ff9ae9e61f5a30431fe007d76c01.bundle',
    'packed-scenes-hornet_scenes_all_c907e217c56bc36e9412cc713b6511b0.bundle',
    'packed-sprites-anticring_assets_all_18a78b9f68eca3c989a850b1fece1cbb.bundle',
    'packed-sprites-masks_assets_all_ee221219d3e5897142ba21b5be0ab368.bundle',
    'packed-tilemapdata_assets_all_ed498d76f233cf7607e0dc3487cf1745.bundle'
  ]);

  /**
   * Normalizes any signed/unsigned 32-bit integer pointer to an unsigned 32-bit number [0, 0xFFFFFFFF].
   * Essential when WASM linear memory exceeds 2 GiB (0x80000000), where WASM passes pointers as negative i32.
   */
  function toU32(ptr) {
    return (ptr >>> 0);
  }

  function toHexU32(ptr) {
    return '0x' + (ptr >>> 0).toString(16).padStart(8, '0');
  }

  function canReadRange851(dv, addr, byteLen) {
    if (!dv || !dv.buffer || dv.buffer.detached || typeof dv.byteLength !== 'number') return false;
    const uAddr = addr >>> 0;
    if (uAddr === 0) return false;
    const len = byteLen >>> 0;
    return (uAddr + len) <= dv.byteLength;
  }

  function readU32(dv, addr) {
    const uAddr = addr >>> 0;
    if (!canReadRange851(dv, uAddr, 4)) return 0;
    return dv.getUint32(uAddr, true) >>> 0;
  }

  function readI32(dv, addr) {
    const uAddr = addr >>> 0;
    if (!canReadRange851(dv, uAddr, 4)) return 0;
    return dv.getInt32(uAddr, true) | 0;
  }

  function writeU32(dv, addr, val) {
    const uAddr = addr >>> 0;
    if (!canReadRange851(dv, uAddr, 4)) return false;
    dv.setUint32(uAddr, val >>> 0, true);
    return true;
  }

  function writeI32(dv, addr, val) {
    const uAddr = addr >>> 0;
    if (!canReadRange851(dv, uAddr, 4)) return false;
    dv.setInt32(uAddr, val | 0, true);
    return true;
  }

  /**
   * Decodes a 32-bit IL2CPP System.String (+8: int32 length, +12: UTF-16LE chars).
   * Safe for pointers > 2 GiB (e.g. 0xA074C250 passed as -1602960816).
   */
  function decodeIl2CppString851(dv, strPtr, maxChars = 1024) {
    const uStrPtr = strPtr >>> 0;
    if (!dv || uStrPtr === 0) return null;
    if (!canReadRange851(dv, uStrPtr, STRUCT_OFFSETS_851.IL2CPP_STRING_CHARS)) return null;
    const charLen = dv.getInt32((uStrPtr + STRUCT_OFFSETS_851.IL2CPP_STRING_LENGTH) >>> 0, true);
    if (charLen <= 0 || charLen > maxChars) return null;
    const charsStart = (uStrPtr + STRUCT_OFFSETS_851.IL2CPP_STRING_CHARS) >>> 0;
    const byteLen = (charLen * 2) >>> 0;
    if (!canReadRange851(dv, charsStart, byteLen)) return null;
    const codes = new Array(charLen);
    for (let i = 0; i < charLen; i++) {
      const code = dv.getUint16((charsStart + i * 2) >>> 0, true);
      if (code === 0) return null;
      codes[i] = code;
    }
    return String.fromCharCode.apply(null, codes);
  }

  /**
   * Classifies a bundle location string as 'core', 'menu', or 'gameplay'.
   */
  function classifyBundleKey851(locationKey, extraCorePatterns) {
    if (!locationKey || typeof locationKey !== 'string') return 'gameplay';
    const lower = locationKey.toLowerCase();
    for (let i = 0; i < MENU_TRANSITION_BUNDLE_PATTERNS_851.length; i++) {
      if (lower.includes(MENU_TRANSITION_BUNDLE_PATTERNS_851[i])) {
        return 'menu';
      }
    }
    for (let i = 0; i < CORE_BUNDLE_PATTERNS_851.length; i++) {
      if (lower.includes(CORE_BUNDLE_PATTERNS_851[i])) {
        return 'core';
      }
    }
    if (Array.isArray(extraCorePatterns)) {
      for (let i = 0; i < extraCorePatterns.length; i++) {
        const pat = String(extraCorePatterns[i] || '').toLowerCase();
        if (pat && lower.includes(pat)) {
          return 'core';
        }
      }
    }
    for (let i = 0; i < KNOWN_24_GAMEPLAY_BUNDLE_STEMS_851.length; i++) {
      const stem = KNOWN_24_GAMEPLAY_BUNDLE_STEMS_851[i].toLowerCase().replace(/\.bundle$/, '');
      if (lower.includes(stem)) {
        return 'gameplay';
      }
    }
    if (
      lower.includes('packed-') ||
      lower.includes('unitybuiltinassets') ||
      lower.includes('monoscripts') ||
      lower.includes('unitydefaultresources') ||
      lower.startsWith('loc_0x')
    ) {
      return 'core';
    }
    return 'gameplay';
  }

  /**
   * Builds a minimal in-memory WebAssembly trampoline function with the exact WAT signature
   * so WebAssembly.Table.prototype.set(slot, fn) accepts the JS wrapper in any engine.
   */
  const TRAMPOLINE_VALTYPE_851 = Object.freeze({
    i32: 0x7f,
    i64: 0x7e,
    f32: 0x7d,
    f64: 0x7c
  });

  function ulebBytes851(val) {
    const out = [];
    let v = val >>> 0;
    do {
      let b = v & 0x7f;
      v >>>= 7;
      if (v !== 0) b |= 0x80;
      out.push(b);
    } while (v !== 0);
    return out;
  }

  function wrapJsAsWasmTableFunction851(jsFn, params = ['i32', 'i32'], results = ['i32']) {
    if (typeof WebAssembly === 'object' && typeof WebAssembly.Function === 'function') {
      try {
        return new WebAssembly.Function({ parameters: params, results: results }, jsFn);
      } catch (_e) {
        // Fall through to binary WASM trampoline compilation
      }
    }
    if (typeof WebAssembly !== 'object' || typeof WebAssembly.Module !== 'function') {
      return jsFn;
    }
    const paramBytes = params.map((p) => TRAMPOLINE_VALTYPE_851[p] || 0x7f);
    const resultBytes = results.map((r) => TRAMPOLINE_VALTYPE_851[r] || 0x7f);

    // Type section (id=1): 1 func type
    const typeSecBody = [
      0x01,
      0x60,
      ...ulebBytes851(paramBytes.length),
      ...paramBytes,
      ...ulebBytes851(resultBytes.length),
      ...resultBytes
    ];
    // Import section (id=2): import "e" "f" (func (type 0))
    const importSecBody = [0x01, 0x01, 0x65, 0x01, 0x66, 0x00, 0x00];
    // Function section (id=3): 1 func of type 0
    const funcSecBody = [0x01, 0x00];
    // Export section (id=7): export "w" (func 1)
    const exportSecBody = [0x01, 0x01, 0x77, 0x00, 0x01];
    // Code section (id=10): 1 body forwarding all params to import 0
    const bodyInstrs = [0x00]; // 0 locals
    for (let i = 0; i < paramBytes.length; i++) {
      bodyInstrs.push(0x20, ...ulebBytes851(i)); // local.get i
    }
    bodyInstrs.push(0x10, 0x00, 0x0b); // call 0; end
    const codeSecBody = [0x01, ...ulebBytes851(bodyInstrs.length), ...bodyInstrs];

    function makeSection(id, body) {
      return [id, ...ulebBytes851(body.length), ...body];
    }

    const bytes = new Uint8Array([
      0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,
      ...makeSection(1, typeSecBody),
      ...makeSection(2, importSecBody),
      ...makeSection(3, funcSecBody),
      ...makeSection(7, exportSecBody),
      ...makeSection(10, codeSecBody)
    ]);
    const mod = new WebAssembly.Module(bytes);
    const inst = new WebAssembly.Instance(mod, { e: { f: jsFn } });
    return inst.exports.w;
  }

  /**
   * Inspects a SceneLoad object in WASM linear memory (>2GB safe).
   * Supports both the exact shipped wasm32 ABI layout:
   *   sceneLoad + 8  -> SceneLoadInfo* (+12 -> SceneName String*)
   *   sceneLoad + 12 -> operationHandle.m_InternalOp (AsyncOperationBase*)
   *   sceneLoad + 16 -> operationHandle.m_Version (int32)
   *   sceneLoad + 20 -> operationHandle.m_LocationName (String*)
   * and synthetic/test layouts where sceneLoad + 16 holds targetSceneName (String*)
   * and sceneLoad + 20 holds operationHandle.m_Version (int32).
   */
  function inspectSceneLoad851(dv, sceneLoadPtr) {
    const uSceneLoad = toU32(sceneLoadPtr);
    if (!dv || uSceneLoad === 0 || !canReadRange851(dv, uSceneLoad, 24)) {
      return {
        sceneLoadPtr: uSceneLoad,
        sceneLoadHex: toHexU32(uSceneLoad),
        exists: false,
        targetSceneName: null,
        sceneNameStrPtr: 0,
        handleAddr: 0,
        m_InternalOp: 0,
        m_InternalOpHex: toHexU32(0),
        m_Version: 0,
        m_ReferenceCount: 0,
        isValid: false
      };
    }

    const sceneLoadInfoPtr = readU32(dv, (uSceneLoad + STRUCT_OFFSETS_851.SCENE_LOAD_INFO_PTR) >>> 0);
    let sceneNameStrPtr = 0;
    let targetSceneName = null;

    if (sceneLoadInfoPtr !== 0 && canReadRange851(dv, sceneLoadInfoPtr, 16)) {
      const candidateStrPtr = readU32(dv, (sceneLoadInfoPtr + STRUCT_OFFSETS_851.SCENE_LOAD_INFO_SCENE_NAME) >>> 0);
      const decoded = decodeIl2CppString851(dv, candidateStrPtr);
      if (decoded) {
        sceneNameStrPtr = candidateStrPtr;
        targetSceneName = decoded;
      }
    }

    const rawAt16 = readU32(dv, (uSceneLoad + 16) >>> 0);
    const strAt16 = decodeIl2CppString851(dv, rawAt16);
    const rawAt20 = readU32(dv, (uSceneLoad + 20) >>> 0);
    const strAt20 = decodeIl2CppString851(dv, rawAt20);

    let m_Version = 0;
    if (strAt16) {
      if (!targetSceneName) {
        targetSceneName = strAt16;
        sceneNameStrPtr = rawAt16;
      }
      m_Version = readI32(dv, (uSceneLoad + 20) >>> 0);
    } else {
      m_Version = readI32(dv, (uSceneLoad + 16) >>> 0);
      if (!targetSceneName && strAt20) {
        targetSceneName = strAt20;
        sceneNameStrPtr = rawAt20;
      }
    }

    const handleAddr = (uSceneLoad + STRUCT_OFFSETS_851.SCENE_LOAD_OP_HANDLE) >>> 0;
    const m_InternalOp = readU32(dv, (uSceneLoad + STRUCT_OFFSETS_851.SCENE_LOAD_OP_INTERNAL_OP) >>> 0);
    let m_ReferenceCount = 0;
    if (m_InternalOp !== 0 && canReadRange851(dv, m_InternalOp, 44)) {
      m_ReferenceCount = readI32(dv, (m_InternalOp + STRUCT_OFFSETS_851.INTERNAL_OP_REF_COUNT_OR_VERSION) >>> 0);
    }

    const isValid = (uSceneLoad >= 0x00100000) && Boolean(targetSceneName) && (m_InternalOp !== 0) && (m_ReferenceCount > 0);
    return {
      sceneLoadPtr: uSceneLoad,
      sceneLoadHex: toHexU32(uSceneLoad),
      exists: true,
      sceneLoadInfoPtr,
      targetSceneName,
      sceneNameStrPtr,
      handleAddr,
      m_InternalOp,
      m_InternalOpHex: toHexU32(m_InternalOp),
      m_Version,
      m_ReferenceCount,
      isValid
    };
  }

  /**
   * Inspects GameManager.sceneLoad (gm + 284) and GameManager.lastSceneLoad (gm + 384).
   */
  function inspectGameManager851(dv, gmPtr) {
    const uGm = toU32(gmPtr);
    if (!dv || uGm === 0 || !canReadRange851(dv, uGm, 388)) {
      return {
        gmPtr: uGm,
        gmHex: toHexU32(uGm),
        exists: false,
        sceneName: null,
        nextSceneName: null,
        sceneLoadPtr: 0,
        lastSceneLoadPtr: 0,
        sceneLoad: inspectSceneLoad851(dv, 0),
        lastSceneLoad: inspectSceneLoad851(dv, 0)
      };
    }
    const sceneNamePtr = readU32(dv, (uGm + STRUCT_OFFSETS_851.GM_SCENE_NAME) >>> 0);
    const nextSceneNamePtr = readU32(dv, (uGm + STRUCT_OFFSETS_851.GM_NEXT_SCENE_NAME) >>> 0);
    const sceneLoadPtr = readU32(dv, (uGm + STRUCT_OFFSETS_851.GM_SCENE_LOAD) >>> 0);
    const lastSceneLoadPtr = readU32(dv, (uGm + STRUCT_OFFSETS_851.GM_LAST_SCENE_LOAD) >>> 0);
    return {
      gmPtr: uGm,
      gmHex: toHexU32(uGm),
      exists: true,
      sceneName: decodeIl2CppString851(dv, sceneNamePtr),
      nextSceneName: decodeIl2CppString851(dv, nextSceneNamePtr),
      sceneLoadPtr,
      lastSceneLoadPtr,
      sceneLoad: inspectSceneLoad851(dv, sceneLoadPtr),
      lastSceneLoad: inspectSceneLoad851(dv, lastSceneLoadPtr)
    };
  }

  /**
   * Reads a location string from a ResourceLocationBase pointer (+12 m_InternalId, +24 m_PrimaryKey)
   * or falls back to the harness's observed location->string map.
   */
  function resolveLocationKey851(dv, locationPtr, locationStringMap) {
    const uLoc = toU32(locationPtr);
    if (uLoc === 0) return null;
    if (locationStringMap && locationStringMap.has(uLoc)) {
      return locationStringMap.get(uLoc);
    }
    if (!dv || !canReadRange851(dv, uLoc, 16)) return null;
    const internalIdPtr = readU32(dv, (uLoc + STRUCT_OFFSETS_851.RESOURCE_LOCATION_INTERNAL_ID) >>> 0);
    const decodedInternalId = decodeIl2CppString851(dv, internalIdPtr);
    if (decodedInternalId) {
      if (locationStringMap) locationStringMap.set(uLoc, decodedInternalId);
      return decodedInternalId;
    }
    const primaryKeyPtr = readU32(dv, (uLoc + STRUCT_OFFSETS_851.RESOURCE_LOCATION_PRIMARY_KEY) >>> 0);
    const decodedPrimaryKey = decodeIl2CppString851(dv, primaryKeyPtr);
    if (decodedPrimaryKey) {
      if (locationStringMap) locationStringMap.set(uLoc, decodedPrimaryKey);
      return decodedPrimaryKey;
    }
    return null;
  }

  /**
   *Inspects an AssetBundleResource instance (+8 m_AssetBundle, +12 m_RequestOperation).
   */
  function inspectAssetBundleResource851(dv, assetObjPtr) {
    const uAsset = toU32(assetObjPtr);
    if (!dv || uAsset === 0 || !canReadRange851(dv, uAsset, 16)) {
      return {
        assetObjPtr: uAsset,
        assetObjHex: toHexU32(uAsset),
        exists: false,
        m_AssetBundle: 0,
        m_RequestOperation: 0
      };
    }
    return {
      assetObjPtr: uAsset,
      assetObjHex: toHexU32(uAsset),
      exists: true,
      m_AssetBundle: readU32(dv, (uAsset + STRUCT_OFFSETS_851.ASSET_BUNDLE_RESOURCE_BUNDLE) >>> 0),
      m_RequestOperation: readU32(dv, (uAsset + STRUCT_OFFSETS_851.ASSET_BUNDLE_RESOURCE_REQUEST_OP) >>> 0)
    };
  }

  /**
   * Factory creating an isolated OOM Quit-2 Release Harness instance.
   *
   * @param {Object} options
   * @param {'observe'|'repair'} [options.mode='observe'] - 'observe' (LEVER-4) or 'repair' (LEVER-1 + LEVER-4)
   * @param {Function} [options.getDataView] - Returns a DataView over the active WASM linear memory
   * @param {Function} [options.getTable] - Returns the WASM indirect function table (M.asm.kl)
   * @param {Function} [options.getGmPtr] - Optional callback returning the active GameManager* pointer
   * @param {boolean} [options.enableGuardA=true] - Enable Guard A (Pre-Destroy SceneLoad Handle Release at QuitToMenu state 0)
   * @param {boolean} [options.enableGuardB=true] - Enable Guard B (Quit-2+ Non-Core Gameplay Bundle Drain at QuitToMenu state 2)
   * @param {number} [options.guardBMinCycle=2] - Minimum Quit cycle index (1-based) to activate Guard B drain
   * @param {Array<string>} [options.extraCorePatterns=[]] - Additional substring patterns to classify as core bundles
   */
  function createOomQuit2ReleaseHarness851(options = {}) {
    let mode = options.mode === 'repair' ? 'repair' : 'observe';
    let enableGuardA = options.enableGuardA !== false;
    const enableGuardB = options.enableGuardB !== false;
    const guardBMinCycle = typeof options.guardBMinCycle === 'number' ? options.guardBMinCycle : 2;
    const extraCorePatterns = Array.isArray(options.extraCorePatterns) ? options.extraCorePatterns.slice() : [];

    let cachedBuffer = null;
    let cachedDataView = null;

    function getDv() {
      if (typeof options.getDataView === 'function') {
        const dv = options.getDataView();
        if (dv && dv.buffer && !dv.buffer.detached) return dv;
      }
      if (options.memory && options.memory.buffer instanceof ArrayBuffer && !options.memory.buffer.detached) {
        if (cachedBuffer !== options.memory.buffer) {
          cachedBuffer = options.memory.buffer;
          cachedDataView = new DataView(cachedBuffer);
        }
        return cachedDataView;
      }
      const g = globalRoot || {};
      const mod = options.Module || g.Module || g.unityInstance?.Module;
      const buf =
        mod?.asm?.Kk?.buffer ||
        mod?.asm?.il?.buffer ||
        mod?.HEAPU8?.buffer ||
        mod?.wasmMemory?.buffer ||
        mod?.asm?.memory?.buffer ||
        null;
      if (buf instanceof ArrayBuffer && !buf.detached) {
        if (cachedBuffer !== buf) {
          cachedBuffer = buf;
          cachedDataView = new DataView(buf);
        }
        return cachedDataView;
      }
      return null;
    }

    function getTable() {
      if (typeof options.getTable === 'function') {
        return options.getTable();
      }
      if (options.table) {
        return options.table;
      }
      const g = globalRoot || {};
      const mod = options.Module || g.Module || g.unityInstance?.Module;
      return mod?.asm?.kl || mod?.wasmTable || null;
    }

    // State tracking
    const originals = new Map();
    let installed = false;
    let lastKnownGmPtr = toU32(options.initialGmPtr || 0);
    let currentCycleIndex = 0;
    let activeCycle = null;
    const cycles = [];
    const locationStringMap = new Map(); // locationPtr (u32) -> decoded string
    const trackedBundles = new Map();    // tupleKey `${locationPtr}:${assetObjPtr}` -> bundleRecord
    const unloadedSceneLoads = new Set(); // `${cycleIndex}:${sceneLoadPtr}`
    const releasedBundleTuplesInCycle = new Set(); // `${cycleIndex}:${locationPtr}:${assetObjPtr}`
    const releaseEvents = [];
    const unloadEvents = [];
    const onSceneUnloadedEvents = [];
    const sceneUnloadHistoryLimit = 256;
    let onSceneUnloadedEventsTotal = 0;
    const guardActions = [];
    const errors = [];

    let inGuardADispatch = false;
    let inGuardBDrain = false;
    let inProviderReleaseDepth = 0;
    let lastKnownProviderPtr = 0;
    let lastObservedLocationPtr = 0;
    const internalOpToProvideInfo = new Map(); // internalOpPtr (u32) -> { providerPtr, locationPtr }

    function resetPendingPreQuitCycleInPlace(cycle, triggerSource) {
      const idx = cycle.cycleIndex;
      cycle.modeAtStart = mode;
      cycle.triggerSource = triggerSource;
      cycle.gmPtr = lastKnownGmPtr;
      cycle.gmHex = toHexU32(lastKnownGmPtr);
      cycle.returnToMainMenuStates = [];
      cycle.quitToMenuStates = [];
      cycle.gmSnapshots = [];
      cycle.onSceneUnloadedCount = 0;
      cycle.nativeProviderReleases = 0;
      cycle.guardBProviderReleases = 0;
      cycle.totalProviderReleases = 0;
      cycle.gameplayBundlesReleased = 0;
      cycle.menuBundlesReleased = 0;
      cycle.coreBundlesReleased = 0;
      cycle.resourceUnloads = 0;
      cycle.guardATriggered = false;
      cycle.guardAUnloadedSceneLoads = [];
      cycle.guardBTriggered = false;
      cycle.guardBDrainedBundles = [];
      cycle.releasedBundleNames = [];
      cycle.bundleAfterNonZeroCount = 0;
      cycle.quitToMenuFinished = false;
      const prefix = `${idx}:`;
      for (const k of Array.from(releasedBundleTuplesInCycle)) {
        if (k.startsWith(prefix)) releasedBundleTuplesInCycle.delete(k);
      }
      for (const k of Array.from(unloadedSceneLoads)) {
        if (k.startsWith(prefix)) unloadedSceneLoads.delete(k);
      }
      for (let i = releaseEvents.length - 1; i >= 0; i--) {
        if (releaseEvents[i].cycleIndex === idx) releaseEvents.splice(i, 1);
      }
      for (let i = unloadEvents.length - 1; i >= 0; i--) {
        if (unloadEvents[i].cycleIndex === idx) unloadEvents.splice(i, 1);
      }
      for (let i = onSceneUnloadedEvents.length - 1; i >= 0; i--) {
        if (onSceneUnloadedEvents[i].cycleIndex === idx) onSceneUnloadedEvents.splice(i, 1);
      }
    }

    function ensureActiveCycle(triggerSource) {
      if (!activeCycle) {
        currentCycleIndex += 1;
        activeCycle = {
          cycleIndex: currentCycleIndex,
          label: `Quit-${currentCycleIndex}`,
          modeAtStart: mode,
          triggerSource,
          gmPtr: lastKnownGmPtr,
          gmHex: toHexU32(lastKnownGmPtr),
          returnToMainMenuStates: [],
          quitToMenuStates: [],
          gmSnapshots: [],
          onSceneUnloadedCount: 0,
          nativeProviderReleases: 0,
          guardBProviderReleases: 0,
          totalProviderReleases: 0,
          gameplayBundlesReleased: 0,
          menuBundlesReleased: 0,
          coreBundlesReleased: 0,
          resourceUnloads: 0,
          guardATriggered: false,
          guardAUnloadedSceneLoads: [],
          guardBTriggered: false,
          guardBDrainedBundles: [],
          releasedBundleNames: [],
          bundleAfterNonZeroCount: 0
        };
        cycles.push(activeCycle);
      }
      return activeCycle;
    }

    function registerLocationKey(locationPtr, keyStr) {
      const uLoc = toU32(locationPtr);
      if (uLoc !== 0 && typeof keyStr === 'string' && keyStr.length > 0) {
        locationStringMap.set(uLoc, keyStr);
      }
      return uLoc;
    }

    function registerGameManager(gmPtr) {
      const uGm = toU32(gmPtr);
      if (uGm !== 0) {
        lastKnownGmPtr = uGm;
        if (activeCycle && activeCycle.gmPtr === 0) {
          activeCycle.gmPtr = uGm;
          activeCycle.gmHex = toHexU32(uGm);
        }
      }
      return uGm;
    }

    function upsertTrackedBundle(providerPtr, locationPtr, assetObjPtr, explicitKey) {
      let uProv = toU32(providerPtr);
      const uLoc = toU32(locationPtr);
      const uAsset = toU32(assetObjPtr);
      if (uLoc === 0 || uAsset === 0) return null;
      if (uProv !== 0) {
        lastKnownProviderPtr = uProv;
      }

      const dv = getDv();
      if (explicitKey && typeof explicitKey === 'string') {
        locationStringMap.set(uLoc, explicitKey);
      }
      const key = explicitKey || resolveLocationKey851(dv, uLoc, locationStringMap) || `loc_${toHexU32(uLoc)}`;
      const category = classifyBundleKey851(key, extraCorePatterns);
      const resSnap = inspectAssetBundleResource851(dv, uAsset);
      const tupleKey = `${uLoc}:${uAsset}`;
      const existing = trackedBundles.get(tupleKey);
      if (uProv === 0) {
        uProv = (existing && existing.providerPtr) || lastKnownProviderPtr || 0;
      }
      // If a new AssetBundleResource (assetObjPtr_2) was allocated for the same locationPtr (e.g. on WORLD2),
      // inherit providerPtr if needed and prune any superseded unloaded record for the same locationPtr.
      for (const [otherKey, otherRec] of Array.from(trackedBundles.entries())) {
        if (otherRec.locationPtr === uLoc && otherRec.assetObjPtr !== uAsset) {
          if (uProv === 0 && otherRec.providerPtr !== 0) {
            uProv = otherRec.providerPtr;
          }
          const otherSnap = inspectAssetBundleResource851(dv, otherRec.assetObjPtr);
          const otherUnloaded = !otherRec.currentlyLoaded || (otherSnap.exists && otherSnap.m_AssetBundle === 0);
          if (otherUnloaded) {
            trackedBundles.delete(otherKey);
          }
        }
      }
      const record = {
        tupleKey,
        providerPtr: uProv,
        providerHex: toHexU32(uProv),
        locationPtr: uLoc,
        locationHex: toHexU32(uLoc),
        assetObjPtr: uAsset,
        assetObjHex: toHexU32(uAsset),
        locationKey: key,
        category,
        lastSeenBundlePtr: resSnap.m_AssetBundle || (existing ? existing.lastSeenBundlePtr : 0),
        currentlyLoaded: resSnap.exists ? (resSnap.m_AssetBundle !== 0) : true,
        releasedInCycle: existing ? existing.releasedInCycle : 0,
        releaseCount: existing ? existing.releaseCount : 0
      };
      trackedBundles.set(tupleKey, record);
      return record;
    }

    function getOriginalSlotFn(slot) {
      if (originals.has(slot)) {
        return originals.get(slot);
      }
      const tbl = getTable();
      if (!tbl) return null;
      if (typeof tbl.get === 'function') {
        try {
          return tbl.get(slot) || null;
        } catch (_e) {
          return null;
        }
      }
      return tbl[slot] || null;
    }

    /**
     * Guard A: Pre-Destroy SceneLoad Handle Release at QuitToMenu/<Start>d__2::MoveNext state 0.
     * Before QuitToMenu state 0 calls Object.Destroy(gm), inspects gm.lastSceneLoad (gm + 384)
     * and gm.sceneLoad (gm + 284). If either has a valid operationHandle (m_InternalOp != 0 && m_ReferenceCount > 0)
     * that has not yet been unloaded in this Quit cycle, invokes GameManager::UnloadScene (slot 52716)
     * or fallback AsyncOperationHandle::Release (slot 162895) / ResourceManager::Release (slot 162445).
     */
    function executeGuardA(cycle, quitToMenuCoroutinePtr) {
      if (mode !== 'repair' || !enableGuardA || inGuardADispatch) return;
      const dv = getDv();
      const gmPtr = toU32((typeof options.getGmPtr === 'function' ? options.getGmPtr() : 0) || lastKnownGmPtr);
      if (!dv || gmPtr === 0) return;

      const gmBefore = inspectGameManager851(dv, gmPtr);
      cycle.gmSnapshots.push({ stage: 'quitToMenu_state0_before_guardA', snapshot: gmBefore });
      if (!gmBefore.exists) return;

      const candidates = [];
      if (gmBefore.lastSceneLoadPtr !== 0) {
        candidates.push({ field: 'lastSceneLoad', offset: STRUCT_OFFSETS_851.GM_LAST_SCENE_LOAD, info: gmBefore.lastSceneLoad });
      }
      if (gmBefore.sceneLoadPtr !== 0 && gmBefore.sceneLoadPtr !== gmBefore.lastSceneLoadPtr) {
        candidates.push({ field: 'sceneLoad', offset: STRUCT_OFFSETS_851.GM_SCENE_LOAD, info: gmBefore.sceneLoad });
      }

      inGuardADispatch = true;
      try {
        for (let i = 0; i < candidates.length; i++) {
          const cand = candidates[i];
          const sl = cand.info;
          const uSceneLoad = sl.sceneLoadPtr;
          const unloadKey = `${cycle.cycleIndex}:${uSceneLoad}`;
          if (!sl.exists || !sl.isValid || unloadedSceneLoads.has(unloadKey)) {
            continue;
          }

          let methodUsed = null;
          let callSucceeded = false;
          const unloadSceneFn = getOriginalSlotFn(WASM_SLOTS_851.GM_UNLOAD_SCENE);
          const asyncHandleReleaseFn = getOriginalSlotFn(WASM_SLOTS_851.ASYNC_OP_HANDLE_RELEASE);
          const rmReleaseFn = getOriginalSlotFn(WASM_SLOTS_851.RESOURCE_MANAGER_RELEASE);

          if (typeof unloadSceneFn === 'function') {
            methodUsed = 'GameManager::UnloadScene(slot=52716)';
            try {
              unloadSceneFn(gmPtr | 0, (sl.sceneNameStrPtr || 0) | 0, uSceneLoad | 0, 0);
            } catch (_unloadErr) {
              // Ignore IL2CPP exceptions if scene was already unloaded by Single-mode transition
            }
            callSucceeded = true;
          } else {
            const slMid = inspectSceneLoad851(dv, uSceneLoad);
            if (slMid.isValid && typeof asyncHandleReleaseFn === 'function') {
              methodUsed = 'AsyncOperationHandle::Release(slot=162895)';
              asyncHandleReleaseFn(sl.handleAddr | 0, 0);
              callSucceeded = true;
            } else if (slMid.isValid && typeof rmReleaseFn === 'function') {
              const tbl851 = getTable();
              const getRmFn = (tbl851 && typeof tbl851.get === 'function' &&
                (typeof tbl851.length !== 'number' || tbl851.length > 138209)) ? tbl851.get(138209) : null;
              const rmPtr851 = typeof getRmFn === 'function' ? toU32(getRmFn(0)) : 0;
              if (rmPtr851 !== 0) {
                methodUsed = 'ResourceManager::Release(slot=162445)';
                rmReleaseFn(rmPtr851 | 0, sl.handleAddr | 0, 0);
                callSucceeded = true;
              }
            }
          }

          if (callSucceeded) {
            unloadedSceneLoads.add(unloadKey);
            cycle.guardATriggered = true;
            const slAfter = inspectSceneLoad851(getDv(), uSceneLoad);
            const actionRec = {
              guard: 'GuardA',
              cycleIndex: cycle.cycleIndex,
              quitToMenuCoroutinePtr: toU32(quitToMenuCoroutinePtr),
              gmPtr,
              gmHex: toHexU32(gmPtr),
              field: cand.field,
              sceneLoadPtr: uSceneLoad,
              sceneLoadHex: toHexU32(uSceneLoad),
              targetSceneName: sl.targetSceneName,
              methodUsed,
              before: {
                m_InternalOp: sl.m_InternalOp,
                m_InternalOpHex: sl.m_InternalOpHex,
                m_Version: sl.m_Version,
                m_ReferenceCount: sl.m_ReferenceCount,
                isValid: sl.isValid
              },
              after: {
                m_InternalOp: slAfter.m_InternalOp,
                m_InternalOpHex: slAfter.m_InternalOpHex,
                m_Version: slAfter.m_Version,
                m_ReferenceCount: slAfter.m_ReferenceCount,
                isValid: slAfter.isValid
              }
            };
            cycle.guardAUnloadedSceneLoads.push(actionRec);
            guardActions.push(actionRec);
          }
        }
      } catch (err) {
        errors.push({ phase: 'GuardA', cycleIndex: cycle.cycleIndex, message: String(err && err.message ? err.message : err) });
      } finally {
        inGuardADispatch = false;
      }
    }

    /**
     * Guard B: Quit-2+ Non-Core Gameplay Bundle Drain at QuitToMenu/<Start>d__2::MoveNext state 2.
     * If Quit-2+ reaches QuitToMenu state 2 with unreleased non-core gameplay bundles (excluding
     * persistent core bundles and menu_title / quit_to_menu), invokes AssetBundleProvider::Release
     * (slot 162700) on each remaining active gameplay bundle with re-entrancy and idempotency guards.
     */
    function executeGuardB(cycle, quitToMenuCoroutinePtr) {
      if (mode !== 'repair' || !enableGuardB || inGuardBDrain) return;
      if (cycle.cycleIndex < guardBMinCycle) return;

      const providerReleaseFn = getOriginalSlotFn(WASM_SLOTS_851.ASSET_BUNDLE_PROVIDER_RELEASE);
      if (typeof providerReleaseFn !== 'function') return;

      const dv = getDv();
      inGuardBDrain = true;
      try {
        for (const [tupleKey, rec] of trackedBundles.entries()) {
          if (rec.category !== 'gameplay') continue;
          const cycleTupleKey = `${cycle.cycleIndex}:${tupleKey}`;
          if (releasedBundleTuplesInCycle.has(cycleTupleKey)) continue;

          const resBefore = inspectAssetBundleResource851(getDv(), rec.assetObjPtr);
          const isStillLoadedInMem = resBefore.exists ? (resBefore.m_AssetBundle !== 0) : rec.currentlyLoaded;
          if (!isStillLoadedInMem) continue;

          cycle.guardBTriggered = true;
          try {
            // Invoke wrapped or original slot 162700 via recordProviderRelease
            invokeMonitoredProviderRelease(
              rec.providerPtr,
              rec.locationPtr,
              rec.assetObjPtr,
              0,
              'GuardB'
            );
            const resAfter = inspectAssetBundleResource851(getDv(), rec.assetObjPtr);
            const drainRec = {
              guard: 'GuardB',
              cycleIndex: cycle.cycleIndex,
              quitToMenuCoroutinePtr: toU32(quitToMenuCoroutinePtr),
              providerPtr: rec.providerPtr,
              providerHex: rec.providerHex,
              locationPtr: rec.locationPtr,
              locationHex: rec.locationHex,
              assetObjPtr: rec.assetObjPtr,
              assetObjHex: rec.assetObjHex,
              locationKey: rec.locationKey,
              bundleBefore: resBefore.m_AssetBundle,
              bundleAfter: resAfter.m_AssetBundle,
              requestAfter: resAfter.m_RequestOperation
            };
            cycle.guardBDrainedBundles.push(drainRec);
            guardActions.push(drainRec);
          } catch (innerErr) {
            errors.push({
              phase: 'GuardB_item',
              cycleIndex: cycle.cycleIndex,
              tupleKey,
              locationKey: rec.locationKey,
              message: String(innerErr && innerErr.message ? innerErr.message : innerErr)
            });
          }
        }
      } finally {
        inGuardBDrain = false;
      }
    }

    function invokeMonitoredProviderRelease(providerPtr, locationPtr, assetObjPtr, methodInfo, origin) {
      const uProv = toU32(providerPtr);
      const uLoc = toU32(locationPtr);
      const uAsset = toU32(assetObjPtr);
      const uMethod = toU32(methodInfo);

      if (activeCycle && activeCycle.quitToMenuFinished) {
        activeCycle = null;
      }
      const cycle = ensureActiveCycle(origin || 'AssetBundleProvider::Release');
      const tupleKey = `${uLoc}:${uAsset}`;
      const cycleTupleKey = `${cycle.cycleIndex}:${tupleKey}`;

      // Idempotency guard: prevent double-releasing an already released (locationPtr, assetObjPtr) in the same cycle
      const dv = getDv();
      const beforeSnap = inspectAssetBundleResource851(dv, uAsset);
      if (releasedBundleTuplesInCycle.has(cycleTupleKey) && (!beforeSnap.exists || beforeSnap.m_AssetBundle === 0)) {
        return;
      }

      const rec = upsertTrackedBundle(uProv, uLoc, uAsset, null);
      const origRelease = getOriginalSlotFn(WASM_SLOTS_851.ASSET_BUNDLE_PROVIDER_RELEASE);
      let threw = false;
      inProviderReleaseDepth += 1;
      try {
        if (typeof origRelease === 'function') {
          origRelease(uProv | 0, uLoc | 0, uAsset | 0, uMethod | 0);
        }
      } catch (err) {
        threw = true;
        errors.push({ phase: 'AssetBundleProvider::Release', message: String(err && err.message ? err.message : err) });
        throw err;
      } finally {
        inProviderReleaseDepth -= 1;
      }

      const dvAfter = getDv();
      const afterSnap = inspectAssetBundleResource851(dvAfter, uAsset);
      releasedBundleTuplesInCycle.add(cycleTupleKey);
      if (rec) {
        rec.currentlyLoaded = afterSnap.exists ? (afterSnap.m_AssetBundle !== 0) : false;
        rec.releasedInCycle = cycle.cycleIndex;
        rec.releaseCount += 1;
      }

      const category = rec ? rec.category : classifyBundleKey851(resolveLocationKey851(dvAfter, uLoc, locationStringMap), extraCorePatterns);
      const locationKey = rec ? rec.locationKey : (resolveLocationKey851(dvAfter, uLoc, locationStringMap) || `loc_${toHexU32(uLoc)}`);

      cycle.totalProviderReleases += 1;
      if (origin === 'GuardB') {
        cycle.guardBProviderReleases += 1;
      } else {
        cycle.nativeProviderReleases += 1;
      }
      if (category === 'gameplay') {
        cycle.gameplayBundlesReleased += 1;
      } else if (category === 'menu') {
        cycle.menuBundlesReleased += 1;
      } else {
        cycle.coreBundlesReleased += 1;
      }
      if (afterSnap.m_AssetBundle !== 0) {
        cycle.bundleAfterNonZeroCount += 1;
      }
      cycle.releasedBundleNames.push(locationKey);
      if (
        category === 'menu' &&
        locationKey.toLowerCase().includes('packed-scenes-quit_to_menu_') &&
        cycle.quitToMenuStates.includes(8)
      ) {
        cycle.quitToMenuFinished = true;
      }

      releaseEvents.push({
        cycleIndex: cycle.cycleIndex,
        origin: origin || 'native',
        providerPtr: uProv,
        providerHex: toHexU32(uProv),
        locationPtr: uLoc,
        locationHex: toHexU32(uLoc),
        assetObjPtr: uAsset,
        assetObjHex: toHexU32(uAsset),
        locationKey,
        category,
        bundleBefore: beforeSnap.m_AssetBundle,
        requestBefore: beforeSnap.m_RequestOperation,
        bundleAfter: afterSnap.m_AssetBundle,
        requestAfter: afterSnap.m_RequestOperation,
        threw
      });
    }

    // Slot wrapper implementations
    function onReturnToMainMenuMoveNext(thisPtr, methodInfo) {
      const uThis = toU32(thisPtr);
      const uMethod = toU32(methodInfo);
      const dv = getDv();
      const stateBefore = dv ? readI32(dv, (uThis + STRUCT_OFFSETS_851.COROUTINE_STATE) >>> 0) : -1;
      const gmPtr = dv ? readU32(dv, (uThis + STRUCT_OFFSETS_851.COROUTINE_THIS) >>> 0) : 0;

      if (stateBefore === 0) {
        if (activeCycle && activeCycle.returnToMainMenuStates.length === 0 && activeCycle.quitToMenuStates.length === 0) {
          // Reuse any pre-Quit cycle created during TITLE->WORLD menu unload so Quit-1/Quit-2 index stays exact
          resetPendingPreQuitCycleInPlace(activeCycle, 'ReturnToMainMenu::MoveNext');
        } else {
          // Start of a new Save & Quit to Menu sequence
          activeCycle = null;
        }
      }
      if (gmPtr !== 0) {
        registerGameManager(gmPtr);
      }
      const cycle = ensureActiveCycle('ReturnToMainMenu::MoveNext');
      cycle.returnToMainMenuStates.push(stateBefore);
      if (dv && gmPtr !== 0 && stateBefore === 0) {
        cycle.gmSnapshots.push({
          stage: 'returnToMainMenu_state0',
          snapshot: inspectGameManager851(dv, gmPtr)
        });
      }

      const orig = getOriginalSlotFn(WASM_SLOTS_851.RETURN_TO_MAIN_MENU_MOVE_NEXT);
      const res = typeof orig === 'function' ? (orig(uThis | 0, uMethod | 0) | 0) : 0;
      return res;
    }

    function onQuitToMenuMoveNext(thisPtr, methodInfo) {
      const uThis = toU32(thisPtr);
      const uMethod = toU32(methodInfo);
      const dv = getDv();
      const stateBefore = dv ? readI32(dv, (uThis + STRUCT_OFFSETS_851.COROUTINE_STATE) >>> 0) : -1;

      if (stateBefore === 0 && activeCycle) {
        if (activeCycle.quitToMenuStates.includes(0)) {
          // A new QuitToMenu::Start coroutine began without ReturnToMainMenu state 0 reset
          activeCycle = null;
        } else if (activeCycle.returnToMainMenuStates.length === 0 && activeCycle.quitToMenuStates.length === 0 && activeCycle.gameplayBundlesReleased === 0) {
          resetPendingPreQuitCycleInPlace(activeCycle, 'QuitToMenu::MoveNext');
        }
      }
      const cycle = ensureActiveCycle('QuitToMenu::MoveNext');
      cycle.quitToMenuStates.push(stateBefore);

      if (stateBefore === 0) {
        executeGuardA(cycle, uThis);
      } else if (stateBefore === 2) {
        executeGuardB(cycle, uThis);
      }

      const orig = getOriginalSlotFn(WASM_SLOTS_851.QUIT_TO_MENU_MOVE_NEXT);
      const res = typeof orig === 'function' ? (orig(uThis | 0, uMethod | 0) | 0) : 0;

      const dvAfter = getDv();
      const stateAfter = dvAfter ? readI32(dvAfter, (uThis + STRUCT_OFFSETS_851.COROUTINE_STATE) >>> 0) : -1;
      if (stateBefore !== 2 && stateAfter === 2) {
        // Also run Guard B immediately when transitioning into state 2 if needed
        executeGuardB(cycle, uThis);
      }
      if (stateBefore >= 9 && res === 0) {
        cycle.quitToMenuFinished = true;
      }
      return res;
    }

    function onGmUnloadScene(gmPtr, unloadingSceneNamePtr, unloadingSceneLoadPtr, methodInfo) {
      const uGm = toU32(gmPtr);
      const uName = toU32(unloadingSceneNamePtr);
      const uSceneLoad = toU32(unloadingSceneLoadPtr);
      const uMethod = toU32(methodInfo);
      registerGameManager(uGm);
      if (activeCycle && uSceneLoad !== 0) {
        unloadedSceneLoads.add(`${activeCycle.cycleIndex}:${uSceneLoad}`);
      }
      const orig = getOriginalSlotFn(WASM_SLOTS_851.GM_UNLOAD_SCENE);
      if (typeof orig === 'function') {
        orig(uGm | 0, uName | 0, uSceneLoad | 0, uMethod | 0);
      }
    }

    function onAddressablesOnSceneUnloaded(thisPtr, sceneStructVal, methodInfo) {
      const uThis = toU32(thisPtr);
      const uScene = toU32(sceneStructVal);
      const uMethod = toU32(methodInfo);
      if (activeCycle && activeCycle.quitToMenuFinished) {
        activeCycle = null;
      }
      const cycle = ensureActiveCycle('AddressablesImpl::OnSceneUnloaded');
      cycle.onSceneUnloadedCount += 1;
      onSceneUnloadedEventsTotal += 1;
      if (onSceneUnloadedEvents.length === sceneUnloadHistoryLimit) onSceneUnloadedEvents.shift();
      onSceneUnloadedEvents.push({
        cycleIndex: cycle.cycleIndex,
        addressablesImplPtr: uThis,
        addressablesImplHex: toHexU32(uThis),
        sceneStructVal: uScene
      });
      const orig = getOriginalSlotFn(WASM_SLOTS_851.ADDRESSABLES_ON_SCENE_UNLOADED);
      if (typeof orig === 'function') {
        orig(uThis | 0, uScene | 0, uMethod | 0);
      }
    }

    /* Stage 1004-A: On-demand file-backed AssetBundle loader (/ss-bundle-cache/) */
    const BUNDLE_CACHE_PREFIX_1004 = '/ss-bundle-cache/';
    const bc1004 = (globalRoot.__ssBundleCache1004 = globalRoot.__ssBundleCache1004 || {
      materialized: Object.create(null),
      pagedFiles: Object.create(null),
      inFlight: Object.create(null),
      queue: [],
      activeFetches: 0,
      maxConcurrent: 2,
      dirCreated: false,
      hits: 0,
      deferred: 0,
      completed: 0,
      failed: 0,
      totalBytes: 0,
      diskBackedBytes: 0,
      errors: []
    });

    function pumpBundleCacheQueue1004() {
      while (bc1004.activeFetches < bc1004.maxConcurrent && bc1004.queue.length > 0) {
        const job = bc1004.queue.shift();
        bc1004.activeFetches += 1;
        (async function runJob() {
          let lastErr = null;
          for (let attempt = 0; attempt < 3; attempt++) {
            try {
              if (!bc1004.dirCreated) {
                job.mod.FS_createPath('/', 'ss-bundle-cache', true, true);
                bc1004.dirCreated = true;
              }
              if (!bc1004.materialized[job.filename] &&
                  typeof job.mod.FS_createPagedBlobFile === 'function' &&
                  typeof globalRoot.__ssResolveBundleBlob === 'function') {
                try {
                  const resolved = await globalRoot.__ssResolveBundleBlob(job.url, 0, null, attempt > 0);
                  if (resolved && resolved.blob) {
                    const mounted = job.mod.FS_createPagedBlobFile('/ss-bundle-cache', job.filename, resolved.blob, true, false);
                    const hdr = mounted && mounted.header;
                    if (hdr && hdr.byteLength >= 8 &&
                        hdr[0] === 85 && hdr[1] === 110 && hdr[2] === 105 && hdr[3] === 116 &&
                        hdr[4] === 121 && hdr[5] === 70 && hdr[6] === 83 && hdr[7] === 0) {
                      bc1004.materialized[job.filename] = resolved.blob.size;
                      bc1004.pagedFiles[job.filename] = resolved.blob.size;
                      bc1004.diskBackedBytes = (bc1004.diskBackedBytes || 0) + resolved.blob.size;
                      bc1004.completed += 1;
                      return true;
                    }
                    try { if (typeof job.mod.FS_unlink === 'function') job.mod.FS_unlink('/ss-bundle-cache/' + job.filename); } catch (_) {}
                  }
                } catch (_) {
                  // Fall back to in-memory MEMFS below if disk cache or sync XHR is unavailable.
                }
              }
              const hostMgr1004 = globalRoot.__ssAssetHost || (globalRoot.SSOfflineCore && globalRoot.SSOfflineCore.assetHost) || null;
              const cands1004 = hostMgr1004
                ? hostMgr1004.candidateUrls(job.url, null, (globalRoot.location && globalRoot.location.href) || undefined)
                : [{ url: job.url, tier: 'primary', crossOrigin: true }];
              let res = null;
              let pickedCand = cands1004[0];
              for (let ci = 0; ci < cands1004.length; ci++) {
                pickedCand = cands1004[ci];
                const fetchOpts1004 = pickedCand.crossOrigin
                  ? (attempt > 0
                      ? { mode: 'cors', credentials: 'omit', cache: 'reload', redirect: 'follow' }
                      : { mode: 'cors', credentials: 'omit', redirect: 'follow' })
                  : (attempt > 0
                      ? { credentials: 'same-origin', cache: 'reload', headers: { 'X-SS-Offline-Bypass': '1' } }
                      : { credentials: 'same-origin' });
                try {
                  const candResp = await fetch(pickedCand.url, fetchOpts1004);
                  const blocked1004 = hostMgr1004 && typeof hostMgr1004.isBlockedOrInvalidResponse === 'function'
                    ? hostMgr1004.isBlockedOrInvalidResponse(candResp, pickedCand.url)
                    : ((!candResp || !candResp.ok) ? ('http_' + (candResp ? candResp.status : 0)) : null);
                  if (blocked1004) {
                    try { if (candResp && candResp.body && !candResp.body.locked) await candResp.body.cancel(); } catch (_) {}
                    if (hostMgr1004 && (pickedCand.tier === 'primary' || pickedCand.tier === 'oci')) {
                      if (typeof hostMgr1004.markTierFailed === 'function') hostMgr1004.markTierFailed(pickedCand.tier, 'bc1004_' + blocked1004);
                      else if (pickedCand.tier === 'primary') hostMgr1004.markPrimaryFailed('bc1004_' + blocked1004);
                    }
                    continue;
                  }
                  res = candResp;
                  break;
                } catch (fe) {
                  if (hostMgr1004 && (pickedCand.tier === 'primary' || pickedCand.tier === 'oci')) {
                    if (typeof hostMgr1004.markTierFailed === 'function') hostMgr1004.markTierFailed(pickedCand.tier, 'bc1004_fetch_err');
                    else if (pickedCand.tier === 'primary') hostMgr1004.markPrimaryFailed('bc1004_fetch_err');
                  }
                  lastErr = fe;
                }
              }
              if (!res || !res.ok) throw (lastErr || new Error('HTTP ' + (res ? res.status : '0')));
              const ab = await res.arrayBuffer();
              const bytes = new Uint8Array(ab);
              const hdrBytes = typeof parseUnityFsHeaderSize === 'function' ? parseUnityFsHeaderSize(bytes) : 0;
              if (bytes.byteLength < 32 ||
                  bytes[0] !== 85 || bytes[1] !== 110 || bytes[2] !== 105 || bytes[3] !== 116 ||
                  bytes[4] !== 121 || bytes[5] !== 70 || bytes[6] !== 83 || bytes[7] !== 0 ||
                  (hdrBytes > 0 && bytes.byteLength !== hdrBytes)) {
                if (pickedCand && hostMgr1004 && (pickedCand.tier === 'primary' || pickedCand.tier === 'oci')) {
                  if (typeof hostMgr1004.markTierFailed === 'function') hostMgr1004.markTierFailed(pickedCand.tier, 'bc1004_invalid_header');
                  else if (pickedCand.tier === 'primary') hostMgr1004.markPrimaryFailed('bc1004_invalid_header');
                }
                throw new Error('Invalid UnityFS bundle ' + job.filename + ' (' + bytes.byteLength + '/' + hdrBytes + ' B)');
              }
              if (pickedCand && hostMgr1004) hostMgr1004.markTierSuccess(pickedCand.tier, pickedCand.url);
              if (!bc1004.materialized[job.filename]) {
                // MEMFS takes ownership directly (canOwn=true), zero copy into WASM linear memory.
                job.mod.FS_createDataFile('/ss-bundle-cache', job.filename, bytes, true, false, true);
                bc1004.materialized[job.filename] = bytes.byteLength;
                bc1004.totalBytes += bytes.byteLength;
              }
              bc1004.completed += 1;
              return true;
            } catch (err) {
              lastErr = err;
              if (attempt < 2) {
                await new Promise(function (r) { setTimeout(r, 250 * (attempt + 1)); });
              }
            }
          }
          bc1004.failed += 1;
          if (bc1004.errors.length < 32) {
            bc1004.errors.push(job.filename + ': ' + String(lastErr && lastErr.message ? lastErr.message : lastErr));
          }
          return false;
        })().then(function (ok) {
          bc1004.activeFetches -= 1;
          delete bc1004.inFlight[job.filename];
          job.resolve(ok);
          pumpBundleCacheQueue1004();
        });
      }
    }

    function ensureBundleMaterialized1004(mod, filename, url) {
      if (bc1004.materialized[filename]) return Promise.resolve(true);
      if (bc1004.inFlight[filename]) return bc1004.inFlight[filename];
      const p = new Promise(function (resolve) {
        bc1004.queue.push({ mod: mod, filename: filename, url: url, resolve: resolve });
        pumpBundleCacheQueue1004();
      });
      bc1004.inFlight[filename] = p;
      return p;
    }

    function onAssetBundleProviderProvide(providerPtr, provideHandleStructPtr, methodInfo) {
      const uProv = toU32(providerPtr);
      const uHandle = toU32(provideHandleStructPtr);
      const uMethod = toU32(methodInfo);
      if (uProv !== 0) {
        lastKnownProviderPtr = uProv;
      }
      const dv = getDv();
      const internalOpBefore = (dv && uHandle !== 0) ? readU32(dv, (uHandle + 4) >>> 0) : 0;
      if (internalOpBefore !== 0 && uProv !== 0) {
        const prev = internalOpToProvideInfo.get(internalOpBefore);
        internalOpToProvideInfo.set(internalOpBefore, {
          providerPtr: uProv,
          locationPtr: prev ? prev.locationPtr : 0
        });
      }

      // Check if this request targets an on-demand file-backed /ss-bundle-cache/<name> bundle.
      try {
        const g = globalRoot || {};
        const mod = options.Module || g.Module || (g.unityInstance && g.unityInstance.Module) || null;
        const tbl = getTable();
        if (mod && typeof mod.FS_createDataFile === 'function' && mod.asm && typeof mod.asm.dl === 'function' &&
            tbl && typeof tbl.get === 'function' && uHandle !== 0 && dv) {
          const getLocFn = tbl.get(36044); // ProvideHandle::get_Location
          if (typeof getLocFn === 'function') {
            const locPtr = toU32(getLocFn(uHandle | 0, 0));
            if (locPtr !== 0) {
              const dvLoc = getDv();
              const idStrPtr = readU32(dvLoc, (locPtr + 12) >>> 0); // ResourceLocationBase.m_InternalId
              const internalId = decodeIl2CppString851(dvLoc, idStrPtr);
              if (internalId && internalId.indexOf(BUNDLE_CACHE_PREFIX_1004) === 0) {
                const filename = internalId.slice(BUNDLE_CACHE_PREFIX_1004.length);
                if (bc1004.materialized[filename]) {
                  bc1004.hits += 1;
                } else {
                  bc1004.deferred += 1;
                  const h0 = readU32(dvLoc, uHandle);
                  const h1 = readU32(dvLoc, (uHandle + 4) >>> 0);
                  const h2 = readU32(dvLoc, (uHandle + 8) >>> 0);
                  if (h1 !== 0) {
                    internalOpToProvideInfo.set(h1, { providerPtr: uProv || lastKnownProviderPtr, locationPtr: locPtr });
                  }
                  const gcAlloc = tbl.get(177161);
                  const gcFree = tbl.get(177168);
                  const gcHandle = (h1 !== 0 && typeof gcAlloc === 'function') ? toU32(gcAlloc(h1 | 0, 0)) : 0;
                  const rawBaseUrl = (mod.sceneArchiveUrl && mod.sceneArchiveUrl.replace(/[^/]+$/, '')) ||
                    new URL('aa/WebGL/', new URL((mod.streamingAssetsUrl || 'StreamingAssets').replace(/\/?$/, '/'), (globalRoot.location && globalRoot.location.href) || 'http://localhost/').href).href;
                  const resolvedBundleUrl = (globalRoot.__ssAssetHost && typeof globalRoot.__ssAssetHost.resolveUrl === 'function')
                    ? globalRoot.__ssAssetHost.resolveUrl(rawBaseUrl + filename)
                    : (rawBaseUrl + filename);
                  ensureBundleMaterialized1004(mod, filename, resolvedBundleUrl).then(function () {
                    const asm = mod.asm;
                    const stack = asm.dl() >>> 0;
                    const sp = asm.fl(16) >>> 0;
                    try {
                      const dvNow = getDv();
                      writeU32(dvNow, sp, h0);
                      writeU32(dvNow, (sp + 4) >>> 0, h1);
                      writeU32(dvNow, (sp + 8) >>> 0, h2);
                      writeU32(dvNow, (sp + 12) >>> 0, 0);
                      lastObservedLocationPtr = 0;
                      const origDeferred = getOriginalSlotFn(WASM_SLOTS_851.ASSET_BUNDLE_PROVIDER_PROVIDE);
                      if (typeof origDeferred === 'function') {
                        origDeferred(uProv | 0, sp | 0, uMethod | 0);
                      }
                      const uLocAfter = lastObservedLocationPtr || locPtr;
                      if (h1 !== 0 && (uProv !== 0 || uLocAfter !== 0)) {
                        const prev = internalOpToProvideInfo.get(h1);
                        internalOpToProvideInfo.set(h1, {
                          providerPtr: uProv || (prev ? prev.providerPtr : lastKnownProviderPtr),
                          locationPtr: uLocAfter || (prev ? prev.locationPtr : 0)
                        });
                      }
                    } finally {
                      asm.el(stack);
                      if (gcHandle && typeof gcFree === 'function') {
                        try { gcFree(gcHandle | 0, 0); } catch (_) {}
                      }
                    }
                  });
                  return;
                }
              }
            }
          }
        }
      } catch (bcErr) {
        if (bc1004.errors.length < 32) {
          bc1004.errors.push('hook: ' + String(bcErr && bcErr.message ? bcErr.message : bcErr));
        }
      }

      lastObservedLocationPtr = 0;
      const orig = getOriginalSlotFn(WASM_SLOTS_851.ASSET_BUNDLE_PROVIDER_PROVIDE);
      if (typeof orig === 'function') {
        orig(uProv | 0, uHandle | 0, uMethod | 0);
      }
      const dvAfter = getDv();
      const internalOp = internalOpBefore || ((dvAfter && uHandle !== 0) ? readU32(dvAfter, (uHandle + 4) >>> 0) : 0);
      const uLoc = lastObservedLocationPtr;
      if (internalOp !== 0 && (uProv !== 0 || uLoc !== 0)) {
        const prev = internalOpToProvideInfo.get(internalOp);
        internalOpToProvideInfo.set(internalOp, {
          providerPtr: uProv || (prev ? prev.providerPtr : lastKnownProviderPtr),
          locationPtr: uLoc || (prev ? prev.locationPtr : 0)
        });
      }
    }

    function onAssetBundleProviderRelease(providerPtr, locationPtr, assetObjPtr, methodInfo) {
      invokeMonitoredProviderRelease(providerPtr, locationPtr, assetObjPtr, methodInfo, inGuardBDrain ? 'GuardB' : 'native');
    }

    function onAssetBundleResourceUnload(assetObjPtr, outUnloadOpPtr, methodInfo) {
      const uAsset = toU32(assetObjPtr);
      const uOutOp = toU32(outUnloadOpPtr);
      const uMethod = toU32(methodInfo);
      const dv = getDv();
      const beforeSnap = inspectAssetBundleResource851(dv, uAsset);
      const orig = getOriginalSlotFn(WASM_SLOTS_851.ASSET_BUNDLE_RESOURCE_UNLOAD);
      const res = typeof orig === 'function' ? (orig(uAsset | 0, uOutOp | 0, uMethod | 0) | 0) : 0;
      const afterSnap = inspectAssetBundleResource851(getDv(), uAsset);
      if (activeCycle) {
        activeCycle.resourceUnloads += 1;
      }
      unloadEvents.push({
        cycleIndex: activeCycle ? activeCycle.cycleIndex : currentCycleIndex,
        slot: WASM_SLOTS_851.ASSET_BUNDLE_RESOURCE_UNLOAD,
        assetObjPtr: uAsset,
        assetObjHex: toHexU32(uAsset),
        outUnloadOpPtr: uOutOp,
        bundleBefore: beforeSnap.m_AssetBundle,
        bundleAfter: afterSnap.m_AssetBundle,
        requestAfter: afterSnap.m_RequestOperation,
        returned: res
      });
      return res;
    }

    function recordBundleResourceLoaded(uAsset, locBefore) {
      if (uAsset === 0) return;
      const dv = getDv();
      const internalOp = dv ? readU32(dv, (uAsset + 24) >>> 0) : 0;
      const info = internalOp !== 0 ? internalOpToProvideInfo.get(internalOp) : null;
      const uLoc = (info && info.locationPtr) || lastObservedLocationPtr || locBefore || 0;
      const uProv = (info && info.providerPtr) || lastKnownProviderPtr || 0;
      if (internalOp !== 0 && uLoc !== 0) {
        internalOpToProvideInfo.set(internalOp, { providerPtr: uProv, locationPtr: uLoc });
      }
      if (uLoc !== 0) {
        const key = resolveLocationKey851(dv, uLoc, locationStringMap) || '';
        const cat = key ? classifyBundleKey851(key, extraCorePatterns) : 'core';
        let isTrackedGameplayLoc = (cat === 'gameplay');
        if (!isTrackedGameplayLoc) {
          for (const rec of trackedBundles.values()) {
            if (rec.locationPtr === uLoc && rec.category === 'gameplay') {
              isTrackedGameplayLoc = true;
              break;
            }
          }
        }
        if (isTrackedGameplayLoc) {
          upsertTrackedBundle(uProv, uLoc, uAsset, null);
        }
      }
    }

    function onAssetBundleResourceCompleteLoad(assetObjPtr, arg1, methodInfo) {
      const uAsset = toU32(assetObjPtr);
      const uArg1 = toU32(arg1);
      const uMethod = toU32(methodInfo);
      const locBefore = lastObservedLocationPtr;
      const orig = getOriginalSlotFn(WASM_SLOTS_851.ASSET_BUNDLE_RESOURCE_COMPLETE_LOAD);
      let res = 0;
      if (typeof orig === 'function') {
        res = orig(uAsset | 0, uArg1 | 0, uMethod | 0) | 0;
      }
      recordBundleResourceLoaded(uAsset, locBefore);
      return res;
    }

    function onAssetBundleResourceWebReqComplete(assetObjPtr, asyncOpPtr, methodInfo) {
      const uAsset = toU32(assetObjPtr);
      const uAsyncOp = toU32(asyncOpPtr);
      const uMethod = toU32(methodInfo);
      const locBefore = lastObservedLocationPtr;
      lastObservedLocationPtr = 0;
      const orig = getOriginalSlotFn(WASM_SLOTS_851.ASSET_BUNDLE_RESOURCE_WEB_REQ_COMPLETE);
      if (typeof orig === 'function') {
        orig(uAsset | 0, uAsyncOp | 0, uMethod | 0);
      }
      recordBundleResourceLoaded(uAsset, locBefore);
    }

    function makeGetInternalIdHook(slot) {
      return function onLocationGetInternalId(locationPtr, methodInfo) {
        const uLoc = toU32(locationPtr);
        const uMethod = toU32(methodInfo);
        if (uLoc !== 0) {
          lastObservedLocationPtr = uLoc;
        }
        const orig = getOriginalSlotFn(slot);
        let strPtr = 0;
        if (typeof orig === 'function') {
          strPtr = toU32(orig(uLoc | 0, uMethod | 0));
        } else {
          const dv = getDv();
          if (dv && uLoc !== 0) {
            strPtr = readU32(dv, (uLoc + STRUCT_OFFSETS_851.RESOURCE_LOCATION_INTERNAL_ID) >>> 0);
          }
        }
        const dv = getDv();
        const decoded = decodeIl2CppString851(dv, strPtr);
        if (decoded) {
          locationStringMap.set(uLoc, decoded);
        }
        return strPtr | 0;
      };
    }

    function setTableSlot(tbl, slot, jsFn, params, results) {
      if (!tbl) return false;
      if (typeof tbl.get === 'function' && typeof tbl.set === 'function') {
        let orig = null;
        try {
          orig = tbl.get(slot);
        } catch (_e) {
          return false;
        }
        if (typeof orig !== 'function') return false;
        if (!originals.has(slot)) {
          originals.set(slot, orig);
        }
        try {
          const wrapped = wrapJsAsWasmTableFunction851(jsFn, params, results);
          tbl.set(slot, wrapped);
          return true;
        } catch (_err) {
          // If slot has void vs i32 signature variation in synthetic test tables, try void fallback
          if (results.length > 0) {
            try {
              const wrappedVoid = wrapJsAsWasmTableFunction851(jsFn, params, []);
              tbl.set(slot, wrappedVoid);
              return true;
            } catch (_err2) {
              return false;
            }
          }
          return false;
        }
      } else if (typeof tbl === 'object') {
        const orig = tbl[slot];
        if (typeof orig !== 'function') return false;
        if (!originals.has(slot)) {
          originals.set(slot, orig);
        }
        tbl[slot] = jsFn;
        return true;
      }
      return false;
    }

    function install() {
      const tbl = getTable();
      if (!tbl) return { installed: false, reason: 'no_table' };
      const hookedSlots = [];

      const slotSpecs = [
        { slot: WASM_SLOTS_851.RETURN_TO_MAIN_MENU_MOVE_NEXT, fn: onReturnToMainMenuMoveNext, params: ['i32', 'i32'], results: ['i32'] },
        { slot: WASM_SLOTS_851.QUIT_TO_MENU_MOVE_NEXT, fn: onQuitToMenuMoveNext, params: ['i32', 'i32'], results: ['i32'] },
        { slot: WASM_SLOTS_851.GM_UNLOAD_SCENE, fn: onGmUnloadScene, params: ['i32', 'i32', 'i32', 'i32'], results: [] },
        { slot: WASM_SLOTS_851.ADDRESSABLES_ON_SCENE_UNLOADED, fn: onAddressablesOnSceneUnloaded, params: ['i32', 'i32', 'i32'], results: [] },
        { slot: WASM_SLOTS_851.ASSET_BUNDLE_PROVIDER_PROVIDE, fn: onAssetBundleProviderProvide, params: ['i32', 'i32', 'i32'], results: [] },
        { slot: WASM_SLOTS_851.ASSET_BUNDLE_PROVIDER_RELEASE, fn: onAssetBundleProviderRelease, params: ['i32', 'i32', 'i32', 'i32'], results: [] },
        { slot: WASM_SLOTS_851.ASSET_BUNDLE_RESOURCE_UNLOAD, fn: onAssetBundleResourceUnload, params: ['i32', 'i32', 'i32'], results: ['i32'] },
        { slot: WASM_SLOTS_851.ASSET_BUNDLE_RESOURCE_COMPLETE_LOAD, fn: onAssetBundleResourceCompleteLoad, params: ['i32', 'i32', 'i32'], results: [] },
        { slot: WASM_SLOTS_851.ASSET_BUNDLE_RESOURCE_WEB_REQ_COMPLETE, fn: onAssetBundleResourceWebReqComplete, params: ['i32', 'i32', 'i32'], results: [] },
        { slot: WASM_SLOTS_851.LOCATION_GET_INTERNAL_ID_A, fn: makeGetInternalIdHook(WASM_SLOTS_851.LOCATION_GET_INTERNAL_ID_A), params: ['i32', 'i32'], results: ['i32'] },
        { slot: WASM_SLOTS_851.LOCATION_GET_INTERNAL_ID_B, fn: makeGetInternalIdHook(WASM_SLOTS_851.LOCATION_GET_INTERNAL_ID_B), params: ['i32', 'i32'], results: ['i32'] }
      ];

      for (let i = 0; i < slotSpecs.length; i++) {
        const s = slotSpecs[i];
        if (setTableSlot(tbl, s.slot, s.fn, s.params, s.results)) {
          hookedSlots.push(s.slot);
        }
      }
      installed = hookedSlots.length > 0;
      return { installed, hookedSlots };
    }

    function uninstall() {
      const tbl = getTable();
      if (!tbl) return false;
      for (const [slot, orig] of originals.entries()) {
        if (typeof tbl.set === 'function') {
          tbl.set(slot, orig);
        } else {
          tbl[slot] = orig;
        }
      }
      originals.clear();
      installed = false;
      return true;
    }

    function setMode(nextMode) {
      mode = nextMode === 'repair' ? 'repair' : 'observe';
      return mode;
    }

    function getReport() {
      const activeGameplayBundles = [];
      for (const rec of trackedBundles.values()) {
        if (rec.category === 'gameplay' && rec.currentlyLoaded) {
          activeGameplayBundles.push(rec);
        }
      }
      return {
        mode,
        installed,
        lastKnownGmPtr,
        lastKnownGmHex: toHexU32(lastKnownGmPtr),
        cycleCount: cycles.length,
        cycles: cycles.slice(),
        trackedBundlesCount: trackedBundles.size,
        activeGameplayBundleCount: activeGameplayBundles.length,
        activeGameplayBundles,
        releaseEventsCount: releaseEvents.length,
        releaseEvents: releaseEvents.slice(),
        unloadEventsCount: unloadEvents.length,
        unloadEvents: unloadEvents.slice(),
        onSceneUnloadedEventsTotal,
        onSceneUnloadedEvents: onSceneUnloadedEvents.slice(),
        guardActions: guardActions.slice(),
        errors: errors.slice()
      };
    }

    return {
      WASM_SLOTS_851,
      STRUCT_OFFSETS_851,
      install,
      uninstall,
      setMode,
      setGuardAEnabled: (flag) => { enableGuardA = Boolean(flag); },
      getMode: () => mode,
      registerGameManager,
      registerLocationKey,
      registerBundle: upsertTrackedBundle,
      inspectGameManager: (gmPtr) => inspectGameManager851(getDv(), gmPtr),
      inspectSceneLoad: (sceneLoadPtr) => inspectSceneLoad851(getDv(), sceneLoadPtr),
      inspectAssetBundleResource: (assetObjPtr) => inspectAssetBundleResource851(getDv(), assetObjPtr),
      getReport
    };
  }

  return {
    WASM_SLOTS_851,
    STRUCT_OFFSETS_851,
    CORE_BUNDLE_PATTERNS_851,
    MENU_TRANSITION_BUNDLE_PATTERNS_851,
    KNOWN_24_GAMEPLAY_BUNDLE_STEMS_851,
    toU32,
    toHexU32,
    canReadRange851,
    readU32,
    readI32,
    writeU32,
    writeI32,
    decodeIl2CppString851,
    classifyBundleKey851,
    inspectSceneLoad851,
    inspectGameManager851,
    inspectAssetBundleResource851,
    resolveLocationKey851,
    wrapJsAsWasmTableFunction851,
    createOomQuit2ReleaseHarness851
  };
});
/* [L4_886_BUNDLE_851_END] */
/* [L4_886_BUNDLE_860_START] */
/**
 * oom-quit2-auto-bootstrap860.js
 * Standalone OOM Quit-2 browser auto-bootstrap (Task 860).
 *
 * Load AFTER oom-quit2-release-harness851.js in index.html / local.html
 * (or bundle with it):
 *
 *   <script src="oom-quit2-release-harness851.js"></script>
 *   <script src="oom-quit2-auto-bootstrap860.js"></script>
 *
 * When a user plays the webport directly in a browser (no CDP controller),
 * this script watches for the Unity WebAssembly table + memory to become
 * ready and then automatically creates and installs:
 *
 *   window.__ssOom851 =
 *     window.createOomQuit2ReleaseHarness851({ mode: 'repair',
 *       enableGuardA: true, enableGuardB: true });
 *
 * Safety properties:
 *  - Idempotent: if window.__ssOom851 is already installed (e.g. a CDP
 *    controller like 854/855 installed or manages it), the bootstrapper
 *    never collides and never double-installs.
 *  - Non-intrusive readiness watch: a periodic lightweight poll plus
 *    passive WebAssembly.instantiate / instantiateStreaming result capture
 *    (behavior-preserving wrappers, fully restored on stop()).
 *  - Readiness requires REAL WASM table functions at WASM slots 61519
 *    (QuitToMenu MoveNext) and 52716 (GameManager::UnloadScene).
 *  - Browser + Node compatible (module.exports) for deterministic tests.
 */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.createOomQuit2AutoBootstrap860 = api.createOomQuit2AutoBootstrap860;
    if (!root.__ssOom851AutoBootstrap860) {
      try {
        var autoStart = (typeof root.document !== 'undefined');
        root.__ssOom851AutoBootstrap860 =
          api.createOomQuit2AutoBootstrap860({ root: root, autoStart: autoStart });
      } catch (e) {
        try {
          root.__ssOom851AutoBootstrap860 = { error: String(e && e.message || e) };
        } catch (_e) { /* never throw into page boot */ }
      }
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (globalRoot) {
  'use strict';

  var VERSION_860 = '860.1';
  var QUIT_TO_MENU_MOVE_NEXT_860 = 61519; // WASM_SLOTS_851.QUIT_TO_MENU_MOVE_NEXT
  var GM_UNLOAD_SCENE_860 = 52716;        // WASM_SLOTS_851.GM_UNLOAD_SCENE
  var DEFAULT_POLL_MS_860 = 500;

  function isFunction(fn) {
    return typeof fn === 'function';
  }

  function getWebAssembly(R) {
    try {
      if (R && R.WebAssembly) return R.WebAssembly;
    } catch (_e) { /* ignore */ }
    try {
      if (typeof WebAssembly !== 'undefined') return WebAssembly;
    } catch (_e2) { /* ignore */ }
    return null;
  }

  /**
   * Factory creating an isolated auto-bootstrap controller bound to a root
   * (browser window or a mock root in Node tests).
   */
  function createOomQuit2AutoBootstrap860(options) {
    options = options || {};
    var R = options.root || globalRoot || {};
    var pollMs = (typeof options.pollIntervalMs === 'number' && options.pollIntervalMs > 0)
      ? options.pollIntervalMs : DEFAULT_POLL_MS_860;
    var maxAttempts = (typeof options.maxAttempts === 'number' && options.maxAttempts > 0)
      ? options.maxAttempts : 0; // 0 = unlimited
    var createOptions = {
      mode: 'repair',
      enableGuardA: true,
      enableGuardB: true
    };

    var timer = null;
    var started = false;
    var attempts = 0;
    var successfulInstalls = 0;
    var installedBy = null; // 'auto' | 'external' | null
    var installResult = null;
    var lastReason = 'not-started';
    var lastCheckAt = null;
    var observedTable = null;
    var patched = [];
    var captureArmed = false;

    function hasExistingInstance() {
      try {
        var h = R.__ssOom851;
        return !!(h && (isFunction(h.install) || isFunction(h.getReport)));
      } catch (_e) {
        return false;
      }
    }

    function hasFactory() {
      try {
        return isFunction(R.createOomQuit2ReleaseHarness851);
      } catch (_e) {
        return false;
      }
    }

    function findTable() {
      if (isFunction(options.getTable)) {
        try {
          var injected = options.getTable();
          if (injected) return injected;
        } catch (_e) { /* fall through */ }
      }
      var mods = [];
      try { if (R.Module) mods.push(R.Module); } catch (_e2) { /* ignore */ }
      try {
        if (R.unityInstance && R.unityInstance.Module) mods.push(R.unityInstance.Module);
      } catch (_e3) { /* ignore */ }
      var WA = getWebAssembly(R);
      for (var i = 0; i < mods.length; i++) {
        var m = mods[i];
        if (!m || (typeof m !== 'object' && typeof m !== 'function')) continue;
        try { if (m.asm && m.asm.kl) return m.asm.kl; } catch (_e4) { /* ignore */ }
        try { if (m.wasmTable) return m.wasmTable; } catch (_e5) { /* ignore */ }
        if (WA && WA.Table) {
          try {
            for (var k in m) {
              try {
                if (m[k] instanceof WA.Table) return m[k];
              } catch (_e6) { /* ignore non-table props */ }
            }
          } catch (_e7) { /* ignore */ }
        }
      }
      if (observedTable) return observedTable;
      return null;
    }

    function slotFn(tbl, slot) {
      try {
        var fn = (tbl && isFunction(tbl.get)) ? tbl.get(slot) : (tbl ? tbl[slot] : null);
        return isFunction(fn) ? fn : null;
      } catch (_e) {
        return null;
      }
    }

    function tableReady(tbl) {
      if (!tbl) return false;
      return !!(slotFn(tbl, QUIT_TO_MENU_MOVE_NEXT_860) && slotFn(tbl, GM_UNLOAD_SCENE_860));
    }

    function noteInstantiateResult(res) {
      try {
        var WA = getWebAssembly(R);
        if (!WA || !WA.Table) return;
        var inst = res && (res.instance || res);
        if (!inst || !inst.exports) return;
        var ex = inst.exports;
        for (var k in ex) {
          try {
            if (ex[k] instanceof WA.Table) { observedTable = ex[k]; break; }
          } catch (_e) { /* ignore */ }
        }
      } catch (_e2) { /* never throw into engine boot */ }
    }

    function ensureCapture() {
      if (captureArmed) return;
      captureArmed = true;
      var WA = null;
      try { WA = R.WebAssembly || null; } catch (_e) { WA = null; }
      if (!WA) {
        try { WA = (typeof WebAssembly !== 'undefined') ? WebAssembly : null; } catch (_e2) { WA = null; }
      }
      if (!WA) return;
      var keys = ['instantiate', 'instantiateStreaming'];
      for (var i = 0; i < keys.length; i++) {
        (function (key) {
          var orig = null;
          try { orig = WA[key]; } catch (_e3) { orig = null; }
          if (!isFunction(orig) || orig.__ssOom860Wrapped) return;
          var wrapped = function () {
            var p = null;
            try {
              p = orig.apply(this, arguments);
            } catch (err) {
              throw err;
            }
            if (p && typeof p.then === 'function') {
              p.then(function (res) { noteInstantiateResult(res); }, function () { /* ignore rejections */ });
            } else if (p && typeof p === 'object') {
              noteInstantiateResult(p);
            }
            return p;
          };
          wrapped.__ssOom860Wrapped = true;
          wrapped.__ssOom860Original = orig;
          patched.push({ obj: WA, key: key, original: orig });
          try { WA[key] = wrapped; } catch (_e4) { /* read-only host: stay poll-only */ }
        })(keys[i]);
      }
    }

    function restoreCapture() {
      for (var i = 0; i < patched.length; i++) {
        var p = patched[i];
        try {
          if (p.obj[p.key] && p.obj[p.key].__ssOom860Wrapped) {
            p.obj[p.key] = p.original;
          }
        } catch (_e) { /* ignore */ }
      }
      patched = [];
      captureArmed = false;
    }

    function tryInstallOnce() {
      attempts += 1;
      lastCheckAt = Date.now();
      if (hasExistingInstance()) {
        if (!installedBy) installedBy = 'external';
        lastReason = 'already-installed';
        return { installed: false, reason: 'already-installed', installedBy: installedBy, attempts: attempts };
      }
      if (!hasFactory()) {
        lastReason = 'no-factory';
        return { installed: false, reason: 'no-factory', attempts: attempts };
      }
      var tbl = findTable();
      if (!tableReady(tbl)) {
        lastReason = tbl ? 'slots-not-ready' : 'no-table';
        return { installed: false, reason: lastReason, attempts: attempts };
      }
      var inst = null;
      try {
        var opts860 = Object.assign({}, createOptions, {
          enableGuardA: createOptions.enableGuardA !== false &&
            !(R.__ssOomHarness954 || R.__ssOomHarness948 || R.__ssOomHarness886)
        });
        inst = R.createOomQuit2ReleaseHarness851(opts860);
      } catch (e) {
        lastReason = 'factory-threw';
        return { installed: false, reason: 'factory-threw', detail: String(e && e.message || e), attempts: attempts };
      }
      if (!inst || !isFunction(inst.install)) {
        lastReason = 'bad-instance';
        return { installed: false, reason: 'bad-instance', attempts: attempts };
      }
      R.__ssOom851 = inst;
      var res = null;
      try {
        res = inst.install();
      } catch (e2) {
        lastReason = 'install-threw';
        return { installed: false, reason: 'install-threw', detail: String(e2 && e2.message || e2), attempts: attempts };
      }
      successfulInstalls += 1;
      installedBy = 'auto';
      installResult = res || null;
      lastReason = 'installed';
      stop();
      return { installed: true, reason: 'installed', installedBy: 'auto', installResult: res, attempts: attempts };
    }

    function pollTick() {
      var out = null;
      try {
        out = tryInstallOnce();
      } catch (e) {
        lastReason = 'tick-threw';
        return;
      }
      if (out && out.installed) return;
      if (maxAttempts > 0 && attempts >= maxAttempts) stop();
    }

    function start(opts) {
      if (started) return getStatus();
      started = true;
      lastReason = 'started';
      try {
        ensureCapture();
      } catch (_e) { /* poll-only fallback */ }
      if (opts && typeof opts.pollIntervalMs === 'number' && opts.pollIntervalMs > 0) {
        pollMs = opts.pollIntervalMs;
      }
      try {
        var first = tryInstallOnce();
        if (first && first.installed) return getStatus();
      } catch (_e2) { /* continue polling */ }
      try {
        if (typeof setInterval === 'function') {
          timer = setInterval(pollTick, pollMs);
        }
      } catch (_e3) { timer = null; }
      return getStatus();
    }

    function stop() {
      try {
        if (timer !== null && typeof clearInterval === 'function') {
          clearInterval(timer);
        }
      } catch (_e) { /* ignore */ }
      timer = null;
      started = false;
      try { restoreCapture(); } catch (_e2) { /* ignore */ }
      if (lastReason === 'started') lastReason = 'stopped';
      return getStatus();
    }

    function getStatus() {
      var tbl = null;
      var found = false;
      var ready = false;
      try {
        tbl = findTable();
        found = !!tbl;
        ready = tableReady(tbl);
      } catch (_e) { /* report degraded status, never throw */ }
      return {
        version: VERSION_860,
        started: started,
        attempts: attempts,
        successfulInstalls: successfulInstalls,
        installed: hasExistingInstance(),
        installedBy: installedBy,
        factoryPresent: hasFactory(),
        tableFound: found,
        slotsReady: ready,
        quitToMenuSlot: QUIT_TO_MENU_MOVE_NEXT_860,
        gmUnloadSceneSlot: GM_UNLOAD_SCENE_860,
        lastReason: lastReason,
        lastCheckAt: lastCheckAt,
        createOptions: { mode: createOptions.mode, enableGuardA: createOptions.enableGuardA, enableGuardB: createOptions.enableGuardB }
      };
    }

    var controller = {
      start: start,
      stop: stop,
      tryInstallOnce: tryInstallOnce,
      getStatus: getStatus
    };

    if (options.autoStart) {
      try { start(); } catch (_e) { /* singleton boot must never throw */ }
    }

    return controller;
  }

  return {
    VERSION_860: VERSION_860,
    QUIT_TO_MENU_MOVE_NEXT_860: QUIT_TO_MENU_MOVE_NEXT_860,
    GM_UNLOAD_SCENE_860: GM_UNLOAD_SCENE_860,
    DEFAULT_POLL_MS_860: DEFAULT_POLL_MS_860,
    createOomQuit2AutoBootstrap860: createOomQuit2AutoBootstrap860
  };
});
/* [L4_886_BUNDLE_860_END] */

/* [L4_919_UNIFIED_OOM_TRAMPOLINE_HARNESS_START] */
/* Task 954: transactional installation, synthetic-only legacy layout access,
   bounded release claims, C shadow-stack rooting, and incoming-load protection. */
(function (root) {
  'use strict';
  if (!root || root.__ssOom919Loaded) return;
  root.__ssOom919Loaded = true;
  root.__ssOom948Loaded = true;
  root.__ssOom954Loaded = true;

  var HARNESS_VERSION = '954-2gb-grow-and-gc-safe-v7';

  var SIG886 = {
    '61519': { fi: 71412, params: ['i32', 'i32'], results: ['i32'] },
    '53156': { fi: 172483, params: ['i32', 'i32'], results: ['i32'] },
    '52916': { fi: 163619, params: ['i32', 'i32', 'i32', 'i32', 'i32', 'i32'], results: ['i32'] },
    '52931': { fi: 163673, params: ['i32', 'i32'], results: [] },
    '52716': { fi: 33393, params: ['i32', 'i32', 'i32', 'i32'], results: [] },
    '30934': { fi: 25954, params: ['i32', 'i32', 'i32', 'i32'], results: [] },
    '138294': { fi: 68830, params: ['i32', 'i32', 'i32'], results: [] },
    '162441': { fi: 9389, params: ['i32', 'i32', 'i32'], results: ['i32'] },
    '162445': { fi: 16492, params: ['i32', 'i32', 'i32'], results: [] },
    '162895': { fi: 3493, params: ['i32', 'i32'], results: [] },
    '138328': { fi: 68816, params: ['i32', 'i32', 'i32'], results: [] },
    '162698': { fi: 161173, params: ['i32', 'i32', 'i32'], results: [] },
    '162700': { fi: 161171, params: ['i32', 'i32', 'i32', 'i32'], results: [] },
    '162706': { fi: 161168, params: ['i32', 'i32', 'i32'], results: [] },
    '162683': { fi: 57576, params: ['i32', 'i32', 'i32'], results: [] },
    '162684': { fi: 32290, params: ['i32', 'i32', 'i32'], results: [] },
    '162685': { fi: 57575, params: ['i32', 'i32', 'i32'], results: ['i32'] },
    '162831': { fi: 671, params: ['i32', 'i32'], results: ['i32'] },
    '138586': { fi: 671, params: ['i32', 'i32'], results: ['i32'] },
    '30929': { fi: 92345, params: ['i32', 'i32', 'i32'], results: [] },
    '30920': { fi: 41736, params: ['i32'], results: ['i32'] },
    '59350': { fi: 171010, params: ['i32', 'i32'], results: [] },
    '52884': { fi: 4966, params: ['i32', 'i32', 'i32', 'i32', 'i32', 'i32'], results: [] },
    '62467': { fi: 25955, params: ['i32', 'i32', 'i32'], results: [] },
    '30931': { fi: 92434, params: ['i32', 'i32', 'i32'], results: [] },
    '52891': { fi: 163594, params: ['i32', 'i32', 'i32', 'i32'], results: [] },
    '38927': { fi: 33387, params: ['i32', 'i32', 'i32', 'i32'], results: [] },
    '138209': { fi: 18123, params: ['i32'], results: ['i32'] },
    '62658': { fi: 92331, params: ['i32', 'i32'], results: ['i32'] },
    '62671': { fi: 92320, params: ['i32', 'i32'], results: ['i32'] },
    '53071': { fi: 172519, params: ['i32', 'i32'], results: ['i32'] },
    '52971': { fi: 172573, params: ['i32', 'i32'], results: [] },
    '62622': { fi: 92344, params: ['i32', 'i32'], results: [] },
    '33851': { fi: 1104, params: ['i32', 'i32', 'i32', 'i32'], results: [] },
    '52726': { fi: 58234, params: ['i32', 'i32'], results: [] },
    '111457': { fi: 188236, params: ['i32'], results: ['i32'] },
    '120931': { fi: 56827, params: ['i32'], results: [] },
    '62466': { fi: 92435, params: ['i32', 'i32'], results: [] },
    '62482': { fi: 92425, params: ['i32', 'i32'], results: ['i32'] },
    '56207': { fi: 171796, params: ['i32', 'i32', 'i32'], results: [] },
    '56208': { fi: 171800, params: ['i32', 'i32', 'i32'], results: [] },
    '56195': { fi: 33332, params: ['i32', 'i32'], results: ['i32'] },
    '66302': { fi: 169922, params: ['i32', 'i32'], results: [] },
    '112389': { fi: 180789, params: ['i32', 'i32'], results: [] },
    '112394': { fi: 180784, params: ['i32', 'i32'], results: [] },
    '112334': { fi: 180815, params: ['i32', 'i32'], results: [] },
    '112338': { fi: 180813, params: ['i32', 'i32'], results: [] },
    '112368': { fi: 180801, params: ['i32', 'i32'], results: [] },
    '112375': { fi: 180795, params: ['i32', 'i32'], results: [] },
    '112667': { fi: 181116, params: ['i32', 'i32'], results: [] },
    '112670': { fi: 181114, params: ['i32', 'i32'], results: [] },
    '57380': { fi: 187494, params: ['i32', 'i32'], results: [] },
    '62714': { fi: 92296, params: ['i32', 'i32'], results: ['i32'] },
    '52976': { fi: 172567, params: ['i32', 'i32'], results: [] },
    '52974': { fi: 172569, params: ['i32', 'i32'], results: [] },
    '60216': { fi: 171360, params: ['i32', 'i32'], results: ['i32'] },
    '60282': { fi: 36654, params: ['i32', 'i32', 'i32'], results: [] },
    '60284': { fi: 36653, params: ['i32', 'i32'], results: ['i32'] },
    '56972': { fi: 187774, params: ['i32', 'i32'], results: [] },
    '56966': { fi: 63865, params: ['i32', 'i32'], results: [] },
    '56923': { fi: 187797, params: ['i32', 'i32'], results: [] },
    '56541': { fi: 63921, params: ['i32', 'i32'], results: [] },
    '56534': { fi: 188043, params: ['i32', 'i32'], results: [] },
    '48283': { fi: 96785, params: ['i32', 'i32'], results: [] },
    '48284': { fi: 96784, params: ['i32', 'i32'], results: [] },
    '48287': { params: ['i32', 'i32'], results: [] },
    '48297': { params: ['i32', 'i32'], results: [] },
    '48352': { fi: 96750, params: ['i32', 'i32'], results: [] },
    '48353': { fi: 96749, params: ['i32', 'i32'], results: [] },
    '48354': { params: ['i32', 'i32'], results: [] },
    '48358': { params: ['i32', 'i32'], results: [] },
    '52810': { params: ['i32', 'i32'], results: [] }
  };

  var SLOT_QUIT_TO_MENU_MOVENEXT = 61519;
  var SLOT_RETURN_TO_MAIN_MENU_MOVENEXT = 53156;
  var SLOT_RETURN_TO_MAIN_MENU = 52916;
  var SLOT_SET_LOADED_GAME_DATA_A = 52891;
  var SLOT_SET_LOADED_GAME_DATA_B = 38927;
  var SLOT_TIME_PASSES_CHECK = 52931;
  var SLOT_UNLOAD_SCENE = 52716;
  var SLOT_UNLOAD_SCENE_ASYNC = 30934;
  var SLOT_ON_SCENE_UNLOADED = 138294;
  var SLOT_RM_REMOVE_OP = 162441;
  var SLOT_RM_RELEASE = 162445;
  var SLOT_ASYNC_HANDLE_RELEASE = 162895;
  var SLOT_ADDRESSABLES_RELEASE = 138328;
  var SLOT_PROVIDER_PROVIDE = 162698;
  var SLOT_PROVIDER_RELEASE = 162700;
  var SLOT_PROVIDER_RELEASE_B0 = 162706;
  var SLOT_RES_COMPLETE_LOAD = 162683;
  var SLOT_RES_WEBREQ_COMPLETE = 162684;
  var SLOT_RES_UNLOAD = 162685;
  var SLOT_LOC_ID_A = 162831;
  var SLOT_LOC_ID_B = 138586;
  var SLOT_RECORD_END_TIME = 30929;
  var SLOT_IS_CLEAR_MEMORY = 30920;
  var SLOT_NEW_CAMERA_NOISE = 59350;
  var SLOT_SAVE_GAME = 52884;
  var SLOT_ADDITIVE_UNLOAD_A = 62467;
  var SLOT_ADDITIVE_UNLOAD_B = 30931;
  var SLOT_GET_RM = 138209;
  var SLOT_SCENELOAD_BEGINROUTINE_MOVENEXT = 62658;
  var SLOT_TRY_CLEAR_MEMORY_MOVENEXT = 62671;
  var SLOT_BEGIN_SCENE_TRANSITION_MOVENEXT = 53071;
  var SLOT_ACTIVATION_COMPLETE_ACTION = 52971;

  var GM_OFFSET_NEXT_SCENE_LOAD = 284;
  /* Live GameManager.<LastSceneLoad>k__BackingField (slot 52669 loads gm + 384). */
  var GM_OFFSET_LAST_SCENE_LOAD = 384;

  var SCENELOAD_OFFSET_OP_HANDLE_ABI = 12;
  var SCENELOAD_OFFSET_OP_HANDLE_876C = 64;
  var SCENELOAD_OFFSET_SCRATCH = 80;
  var NEW_CAMERA_NOISE_OFFSET_WIDTH = 72;
  var NEW_CAMERA_NOISE_OFFSET_HEIGHT = 76;
  var ADDITIVE_OFFSET_SCENE_LOADED = 51;
  var ADDITIVE_OFFSET_LOAD_OP_HAS_VALUE = 52;
  var ADDITIVE_OFFSET_LOAD_OP_HANDLE = 56;
  var PHASE_GARBAGE_COLLECT = 6;
  var PHASE_COMPLETE = 7;

  var config = root.__ssOomConfig954 = root.__ssOomConfig948 =
    root.__ssOomConfig886 = root.__ssOomConfig876 = Object.assign({
      enableGuardA: true,
      enableGuardB: true,
      enableGuardC_ClearMemory: true,
      enableGuardC_ClampCameraNoise: true,
      enableGuardC_AdditiveInFlightUnload: true,
      enableGuardD_PreSaveRelease: true,
      cameraNoisePlaceholderSize: 4
    }, root.__ssOomConfig954 || root.__ssOomConfig948 ||
      root.__ssOomConfig886 || root.__ssOomConfig876 || {});

  var state = {
    version: HARNESS_VERSION,
    installed: false,
    installing: false,
    rollbackFailed: false,
    installTimestamp: 0,
    gmPtr: 0,
    rmPtr: 0,
    activeSceneLoadPtr: 0,
    pendingOutgoingSceneLoad: 0,
    currentTransitionActivated: true,
    preFetchReleasesDeferred: 0,
    destroyedAdditivePruned: 0,
    knownAdditiveScenes: Object.create(null),
    pendingAdditiveCleanup: [],
    orphanScenesUnloaded: [],
    salcOnDisableCalls: 0,
    salcLoadRoutineCalls: 0,
    salcLateOrphanSweeps: 0,
    gamepadPlatformScopeHits: 0,
    optionalHooksInstalled: [],
    unloadSceneCalls: 0,
    onSceneUnloadedCalls: 0,
    beginRoutineMoveNextCalls: 0,
    beginSceneTransitionMoveNextCalls: 0,
    activationCompleteCalls: 0,
    returnToMainMenuCalls: 0,
    setLoadedGameDataCalls: 0,
    timePassesCheckCalls: 0,
    recordEndTimeCalls: 0,
    isClearMemoryCalls: 0,
    cameraNoiseClampedCount: 0,
    saveGameCalls: 0,
    additiveUnloadCalls: 0,
    additiveInFlightUnloadedCount: 0,
    getRmCalls: 0,
    trackedReleaseCalls: 0,
    abiReleases: 0,
    c64Releases: 0,
    releasedCount: 0,
    releaseFailedCount: 0,
    quitReleaseCount: 0,
    transitionReleaseCount: 0,
    preSaveReleaseCount: 0,
    gateSaveBridges: {
      count: 0, lastBridgedScene: '', lastBridgedGate: '',
      lastBridgedAt: '', lastLayout: ''
    },
    gateSaveReads: [],
    skippedNullCount: 0,
    skippedSameHandleCount: 0,
    typeErrors: 0,
    errors: [],
    releaseLog: [],
    originals: {},
    wrappedSlots: {},
    hookedSlots: [],
    synthSkipped: [33851, 52726, 111457, 120931],
    oqm851Installed: false,
    oqm851InstallResult: null,
    loaderStats: {
      wasmBinaryCleared: false,
      gzipWorkersTerminated: 0,
      uwrPayloadsCleared: 0
    }
  };

  function recordError(message) {
    if (state.errors.length >= 200) {
      state.errors.splice(0, state.errors.length - 199);
    }
    state.errors.push(String(message));
  }

  function getWrapFn() {
    try {
      if (root.OomQuit2ReleaseHarness851 &&
          typeof root.OomQuit2ReleaseHarness851.wrapJsAsWasmTableFunction851 === 'function') {
        return root.OomQuit2ReleaseHarness851.wrapJsAsWasmTableFunction851;
      }
    } catch (_) {}
    return wrapJsAsWasmTableFunction886Fallback;
  }

  var TRAMP_VALTYPE = { i32: 0x7f, i64: 0x7e, f32: 0x7d, f64: 0x7c };

  function ulebBytes(v) {
    var out = [];
    v >>>= 0;
    do {
      var b = v & 0x7f;
      v >>>= 7;
      if (v !== 0) b |= 0x80;
      out.push(b);
    } while (v !== 0);
    return out;
  }

  function wrapJsAsWasmTableFunction886Fallback(jsFn, params, results) {
    params = params || [];
    results = results || [];
    if (typeof WebAssembly === 'object' && typeof WebAssembly.Function === 'function') {
      try {
        return new WebAssembly.Function({ parameters: params, results: results }, jsFn);
      } catch (_) {}
    }
    if (typeof WebAssembly !== 'object' || typeof WebAssembly.Module !== 'function') return jsFn;
    var pb = params.map(function (p) { return TRAMP_VALTYPE[p] || 0x7f; });
    var rb = results.map(function (r) { return TRAMP_VALTYPE[r] || 0x7f; });
    var ts = [1, 0x60].concat(ulebBytes(pb.length), pb, ulebBytes(rb.length), rb);
    var iss = [1, 1, 0x65, 1, 0x66, 0, 0];
    var fs = [1, 0];
    var es = [1, 1, 0x77, 0, 1];
    var body = [0];
    for (var i = 0; i < pb.length; i++) body = body.concat([0x20], ulebBytes(i));
    body.push(0x10, 0, 0x0b);
    var cs = [1].concat(ulebBytes(body.length), body);
    function sec(id, bytes) { return [id].concat(ulebBytes(bytes.length), bytes); }
    var bytes = new Uint8Array([0, 0x61, 0x73, 0x6d, 1, 0, 0, 0]
      .concat(sec(1, ts), sec(2, iss), sec(3, fs), sec(7, es), sec(10, cs)));
    return new WebAssembly.Instance(new WebAssembly.Module(bytes), { e: { f: jsFn } }).exports.w;
  }

  function sigOf(slot) {
    var rec = SIG886[String(slot)];
    return rec ? { params: rec.params.slice(), results: rec.results.slice() } : null;
  }

  function getTable(mod) {
    if (!mod) return null;
    if (mod.wasmTable && typeof mod.wasmTable.get === 'function') return mod.wasmTable;
    if (mod.asm && mod.asm.kl && typeof mod.asm.kl.get === 'function') return mod.asm.kl;
    return null;
  }

  function isLiveWasmRuntime(mod, table) {
    return !!(
      (typeof WebAssembly !== 'undefined' && WebAssembly.Table &&
        table instanceof WebAssembly.Table) ||
      (mod && mod.asm &&
        typeof mod.asm.dl === 'function' &&
        typeof mod.asm.fl === 'function' &&
        typeof mod.asm.el === 'function')
    );
  }

  var cachedU32Buf = null, cachedU32View = null;

  function getMemoryBuffer(mod) {
    if (!mod) return null;
    var candidates = [
      mod.asm && mod.asm.Kk,
      mod.asm && mod.asm.il,
      mod.wasmMemory,
      mod.HEAPU8,
      mod.HEAPU32,
      mod.HEAP32
    ];
    for (var i = 0; i < candidates.length; i++) {
      var m = candidates[i];
      if (m && m.buffer && !m.buffer.detached && m.buffer.byteLength > 0) return m.buffer;
    }
    return null;
  }

  function u32For(buf) {
    if (cachedU32Buf !== buf) {
      cachedU32Buf = buf;
      cachedU32View = new Uint32Array(buf);
    }
    return cachedU32View;
  }

  function isValidHeapPtr(buf, ptr, minBytes) {
    if (!buf || buf.detached) return false;
    var u = ptr >>> 0;
    var need = minBytes == null ? 88 : minBytes;
    return u >= 1024 && (u & 3) === 0 &&
      Number.isFinite(need) && need >= 0 &&
      u + need <= buf.byteLength;
  }

  function readU32(buf, off) { return u32For(buf)[(off >>> 0) >>> 2] >>> 0; }
  function writeU32(buf, off, val) { u32For(buf)[(off >>> 0) >>> 2] = val >>> 0; }

  var cachedSceneLoadKlass = 0;
  function readAsciiCString886(buf, ptr, maxLen) {
    var p = ptr >>> 0;
    if (!buf || buf.detached || p < 1024 || p >= buf.byteLength) return '';
    var u8 = new Uint8Array(buf);
    var lim = Math.min(buf.byteLength, p + (maxLen || 64));
    var out = '';
    for (var i = p; i < lim; i++) {
      var c = u8[i];
      if (c === 0) break;
      if (c < 32 || c > 126) return '';
      out += String.fromCharCode(c);
    }
    return out;
  }

  function isLiveSceneLoadObject(buf, ptr) {
    var p = ptr >>> 0;
    if (!isValidHeapPtr(buf, p, 24)) return false;
    var kl = readU32(buf, p);
    if (cachedSceneLoadKlass !== 0) return kl === cachedSceneLoadKlass;
    if (!isValidHeapPtr(buf, kl, 16)) return false;
    var nmPtr = readU32(buf, kl + 8);
    if (readAsciiCString886(buf, nmPtr, 32) === 'SceneLoad') {
      cachedSceneLoadKlass = kl;
      return true;
    }
    return false;
  }

  function isLiveAsyncOpObject(buf, ptr) {
    var p = ptr >>> 0;
    if (!isValidHeapPtr(buf, p, 40)) return false;
    var kl = readU32(buf, p);
    if (!isValidHeapPtr(buf, kl, 16)) return false;
    var nm = readAsciiCString886(buf, readU32(buf, kl + 8), 48);
    if (nm === 'SceneOp' || (nm && nm.indexOf('Operation') !== -1)) return true;
    var ns = readAsciiCString886(buf, readU32(buf, kl + 12), 64);
    if (nm && /Op$/.test(nm) && ns && ns.indexOf('UnityEngine.ResourceManagement') === 0) return true;
    // Check parent class name defensively across Il2CppClass layouts (+28 / +32 / +44)
    var pOffs = [28, 32, 44];
    for (var pi = 0; pi < pOffs.length; pi++) {
      var poff = pOffs[pi];
      if (isValidHeapPtr(buf, kl, poff + 4)) {
        var par = readU32(buf, kl + poff);
        if (isValidHeapPtr(buf, par, 16)) {
          var pnm = readAsciiCString886(buf, readU32(buf, par + 8), 48);
          if (pnm && (pnm === 'SceneOp' || pnm.indexOf('Operation') !== -1)) return true;
        }
      }
    }
    return false;
  }

  function tripleNonZero(buf, base) {
    return readU32(buf, base) !== 0 || readU32(buf, base + 4) !== 0 ||
      readU32(buf, base + 8) !== 0;
  }

  function tripleMatches(buf, base, h0, h1, h2) {
    return readU32(buf, base) === h0 &&
      readU32(buf, base + 4) === h1 &&
      readU32(buf, base + 8) === h2;
  }

  function hasAbiHandle(buf, sPtr) {
    return isValidHeapPtr(buf, sPtr, 24) &&
      tripleNonZero(buf, (sPtr >>> 0) + SCENELOAD_OFFSET_OP_HANDLE_ABI);
  }

  function hasC64Handle(buf, sPtr, mod, table) {
    if (isLiveWasmRuntime(mod, table)) return false;
    return isValidHeapPtr(buf, sPtr, SCENELOAD_OFFSET_SCRATCH + 16) &&
      tripleNonZero(buf, (sPtr >>> 0) + SCENELOAD_OFFSET_OP_HANDLE_876C);
  }

  function sceneLoadHandleIsZero(mod, table, sceneLoadPtr) {
    var buf = getMemoryBuffer(mod), sPtr = sceneLoadPtr >>> 0;
    if (!isValidHeapPtr(buf, sPtr, 24) || hasAbiHandle(buf, sPtr)) return false;
    if (isLiveWasmRuntime(mod, table)) return true;
    if (!isValidHeapPtr(buf, sPtr, SCENELOAD_OFFSET_SCRATCH + 16)) return false;
    return !hasC64Handle(buf, sPtr, mod, table);
  }

  function mockLastSceneLoad(mod, table, buf, gm) {
    if (isValidHeapPtr(buf, gm, GM_OFFSET_LAST_SCENE_LOAD + 4)) {
      return readU32(buf, (gm >>> 0) + GM_OFFSET_LAST_SCENE_LOAD);
    }
    return 0;
  }

  function nextSceneLoad(buf, gm) {
    return isValidHeapPtr(buf, gm, GM_OFFSET_NEXT_SCENE_LOAD + 4)
      ? readU32(buf, (gm >>> 0) + GM_OFFSET_NEXT_SCENE_LOAD) : 0;
  }

  /* Preparation only: no table mutation occurs until all 31 jobs exist. */
  function wrapSlot886(table, slot, makeWrapper, params, results, jobs) {
    if (!table || slot < 0) return false;
    try {
      if (typeof table.length === 'number' && slot >= table.length) return false;
      var orig = table.get(slot);
      if (typeof orig !== 'function') return false;
      var sig = params && results ? { params: params, results: results } : sigOf(slot);
      if (!sig) return false;
      var wrapped = makeWrapper(orig);
      var fn = wrapped;
      if (typeof WebAssembly !== 'undefined') {
        fn = getWrapFn()(wrapped, sig.params, sig.results);
      }
      try {
        fn.__ssWrapped886 = true;
        fn.__ssWrapped876 = true;
        fn.__ssOrig886 = orig;
        fn.__ssOrig876 = orig;
        wrapped.__ssWrapped886 = true;
        wrapped.__ssWrapped876 = true;
        wrapped.__ssOrig886 = orig;
      } catch (_) {}
      jobs.push({ slot: slot, before: orig, after: fn });
      return true;
    } catch (e) {
      if (e && e.name === 'TypeError') state.typeErrors++;
      recordError('wrapSlot886(' + slot + '): ' + (e && e.message ? e.message : String(e)));
      return false;
    }
  }

  var cachedDvBuf = null, cachedDv = null;

  function dataViewFor(mod) {
    var buf = getMemoryBuffer(mod);
    if (!(buf instanceof ArrayBuffer)) return null;
    if (cachedDvBuf !== buf) {
      cachedDvBuf = buf;
      try { cachedDv = new DataView(buf); } catch (_) { return null; }
    }
    return cachedDv;
  }

  function ensureRmPtr(table) {
    if (state.rmPtr !== 0) return state.rmPtr;
    try {
      var getRm = table.get(SLOT_GET_RM);
      if (typeof getRm === 'function') {
        var rm = getRm(0) >>> 0;
        if (rm !== 0) state.rmPtr = rm;
      }
    } catch (_) {}
    return state.rmPtr;
  }

  var releaseInProgress = false;
  var claimedTriples = new Map();

  function claimTriple(key) {
    claimedTriples.set(key, true);
    while (claimedTriples.size > 512) {
      claimedTriples.delete(claimedTriples.keys().next().value);
    }
  }

  function releaseTripleAt(mod, table, sPtr, srcOff, reason) {
    sPtr >>>= 0;
    var buf = getMemoryBuffer(mod);
    if (!isValidHeapPtr(buf, sPtr, srcOff + 12)) {
      state.skippedNullCount++;
      return false;
    }
    if (srcOff === SCENELOAD_OFFSET_OP_HANDLE_876C && isLiveWasmRuntime(mod, table)) return false;

    var src = sPtr + srcOff;
    var h0 = readU32(buf, src), h1 = readU32(buf, src + 4), h2 = readU32(buf, src + 8);
    if (h0 === 0 && h1 === 0 && h2 === 0) {
      state.skippedNullCount++;
      return false;
    }
    var key = h0 + ':' + h1 + ':' + h2;
    if (releaseInProgress) {
      state.skippedSameHandleCount++;
      return false;
    }
    var isLiveAbiMem = (
      srcOff === SCENELOAD_OFFSET_OP_HANDLE_ABI &&
      isLiveWasmRuntime(mod, table) &&
      mod && mod.asm && typeof mod.asm.Kk === 'object'
    );
    if (isLiveAbiMem && !isLiveSceneLoadObject(buf, sPtr)) {
      /* sPtr was already GC'd or recycled into another managed object; never touch its memory. */
      state.skippedNullCount++;
      return false;
    }
    if (claimedTriples.has(key)) {
      state.skippedSameHandleCount++;
      if (isLiveAbiMem && isLiveSceneLoadObject(buf, sPtr) && tripleMatches(buf, src, h0, h1, h2)) {
        writeU32(buf, src, 0);
        writeU32(buf, src + 4, 0);
        writeU32(buf, src + 8, 0);
        return true;
      }
      return false;
    }
    if (isLiveAbiMem) {
      if (!isLiveAsyncOpObject(buf, h0)) {
        /* m_InternalOp is null, freed, or already recycled by Boehm GC; scrub SceneLoad field safely without calling Release. */
        claimTriple(key);
        if (isLiveSceneLoadObject(buf, sPtr) && tripleMatches(buf, src, h0, h1, h2)) {
          writeU32(buf, src, 0);
          writeU32(buf, src + 4, 0);
          writeU32(buf, src + 8, 0);
        }
        state.skippedSameHandleCount++;
        return true;
      }
      var opRefCount = readU32(buf, h0 + 20) | 0;
      var opVersion = readU32(buf, h0 + 36) | 0;
      if (opRefCount <= 0 || opRefCount > 4096 || opVersion !== (h1 | 0)) {
        claimTriple(key);
        if (isLiveSceneLoadObject(buf, sPtr) && tripleMatches(buf, src, h0, h1, h2)) {
          writeU32(buf, src, 0);
          writeU32(buf, src + 4, 0);
          writeU32(buf, src + 8, 0);
        }
        state.skippedSameHandleCount++;
        return true;
      }
    }

    releaseInProgress = true;
    try {
      var hasStackAlloc = !!(mod && mod.asm && typeof mod.asm.fl === 'function');
      var hasShadowStack = !!(mod && mod.asm &&
        typeof mod.asm.dl === 'function' &&
        typeof mod.asm.fl === 'function' &&
        typeof mod.asm.el === 'function');
      var sp = 0, scratch = 0;
      var stackSaved = false, heapScratchSaved = false;
      var s0 = 0, s1 = 0, s2 = 0;
      var invoked = false;

      var caughtIl2Cpp = false;
      try {
        if (hasShadowStack) {
          sp = mod.asm.dl() >>> 0;
          stackSaved = true;
          scratch = mod.asm.fl(16) >>> 0;
          buf = getMemoryBuffer(mod);
          if (!isValidHeapPtr(buf, scratch, 16)) {
            throw new Error('invalid C shadow-stack handle scratch');
          }
          writeU32(buf, scratch, h0);
          writeU32(buf, scratch + 4, h1);
          writeU32(buf, scratch + 8, h2);
          writeU32(buf, scratch + 12, sPtr);
        } else {
          if (hasStackAlloc || isLiveWasmRuntime(mod, table)) {
            throw new Error('C shadow-stack exports unavailable for live release');
          }
          buf = getMemoryBuffer(mod);
          if (!isValidHeapPtr(buf, sPtr, SCENELOAD_OFFSET_SCRATCH + 16)) {
            throw new Error('invalid synthetic handle scratch');
          }
          scratch = sPtr + SCENELOAD_OFFSET_SCRATCH;
          s0 = readU32(buf, scratch);
          s1 = readU32(buf, scratch + 4);
          s2 = readU32(buf, scratch + 8);
          heapScratchSaved = true;
          writeU32(buf, scratch, h0);
          writeU32(buf, scratch + 4, h1);
          writeU32(buf, scratch + 8, h2);
        }

        var rm = ensureRmPtr(table);
        var rel = null;
        if (rm !== 0) {
          try { rel = table.get(SLOT_RM_RELEASE); } catch (_) {}
        }
        if (rm !== 0 && typeof rel === 'function') {
          /* Claim before crossing the managed boundary, including throwing calls. */
          claimTriple(key);
          rel(rm, scratch, 0);
          invoked = true;
        } else {
          var relH = null;
          try { relH = table.get(SLOT_ASYNC_HANDLE_RELEASE); } catch (_) {}
          if (typeof relH === 'function') {
            claimTriple(key);
            relH(scratch, 0);
            invoked = true;
          }
        }
      } catch (e) {
        if (typeof e === 'number') {
          /* Stale/already-released handle after Single-mode scene swap (e.g. Bell Beast travel): scrub cleanly. */
          caughtIl2Cpp = true;
        } else {
          recordError('release(' + reason + '@' + srcOff + '): ' +
            (e && e.message ? e.message : String(e)));
        }
      } finally {
        if (stackSaved) {
          try { mod.asm.el(sp); }
          catch (e2) {
            recordError('stackRestore(' + reason + '): ' +
              (e2 && e2.message ? e2.message : String(e2)));
          }
        } else if (heapScratchSaved) {
          try {
            buf = getMemoryBuffer(mod);
            if (!isValidHeapPtr(buf, scratch, 12)) {
              throw new Error('memory unavailable');
            }
            writeU32(buf, scratch, s0);
            writeU32(buf, scratch + 4, s1);
            writeU32(buf, scratch + 8, s2);
          } catch (e3) {
            recordError('scratchRestore(' + reason + '): ' +
              (e3 && e3.message ? e3.message : String(e3)));
          }
        }
      }

      if (!invoked) {
        if (caughtIl2Cpp) {
          buf = getMemoryBuffer(mod);
          if ((!isLiveAbiMem || isLiveSceneLoadObject(buf, sPtr)) &&
              isValidHeapPtr(buf, sPtr, srcOff + 12) && tripleMatches(buf, src, h0, h1, h2)) {
            writeU32(buf, src, 0);
            writeU32(buf, src + 4, 0);
            writeU32(buf, src + 8, 0);
          }
          state.skippedSameHandleCount++;
          return true;
        }
        state.releaseFailedCount++;
        return false;
      }

      buf = getMemoryBuffer(mod);
      if (!isValidHeapPtr(buf, sPtr, srcOff + 12)) {
        state.releaseFailedCount++;
        recordError('release(' + reason + '@' + srcOff + '): source unavailable after release');
        return false;
      }
      if ((!isLiveAbiMem || isLiveSceneLoadObject(buf, sPtr)) && tripleMatches(buf, src, h0, h1, h2)) {
        writeU32(buf, src, 0);
        writeU32(buf, src + 4, 0);
        writeU32(buf, src + 8, 0);
      }

      state.releasedCount++;
      if (srcOff === SCENELOAD_OFFSET_OP_HANDLE_ABI) state.abiReleases++;
      else state.c64Releases++;

      var r = String(reason);
      if (r.indexOf('quit') === 0 || r.indexOf('ReturnToMainMenu') >= 0) state.quitReleaseCount++;
      else if (r.indexOf('presave') === 0) state.preSaveReleaseCount++;
      else state.transitionReleaseCount++;

      if (state.releaseLog.length < 64) {
        state.releaseLog.push({
          reason: reason, sceneLoadPtr: sPtr, internalOp: h0,
          version: h1, srcOff: srcOff
        });
      }
      return true;
    } finally {
      releaseInProgress = false;
    }
  }

  function releaseSceneLoadHandle(mod, table, sceneLoadPtr, reason) {
    var sPtr = sceneLoadPtr >>> 0, buf = getMemoryBuffer(mod);
    if (!isValidHeapPtr(buf, sPtr, 24)) {
      state.skippedNullCount++;
      return false;
    }
    var abiH = hasAbiHandle(buf, sPtr);
    var c64H = hasC64Handle(buf, sPtr, mod, table);
    if (!abiH && !c64H) {
      state.skippedNullCount++;
      return false;
    }

    if (abiH && c64H && !isLiveWasmRuntime(mod, table)) {
      var a = sPtr + SCENELOAD_OFFSET_OP_HANDLE_ABI;
      var c = sPtr + SCENELOAD_OFFSET_OP_HANDLE_876C;
      var h0 = readU32(buf, a), h1 = readU32(buf, a + 4), h2 = readU32(buf, a + 8);
      if (tripleMatches(buf, c, h0, h1, h2)) {
        state.skippedSameHandleCount++;
        if (!releaseTripleAt(mod, table, sPtr, SCENELOAD_OFFSET_OP_HANDLE_ABI, reason)) return false;
        buf = getMemoryBuffer(mod);
        if (!isLiveWasmRuntime(mod, table) &&
            isValidHeapPtr(buf, sPtr, SCENELOAD_OFFSET_OP_HANDLE_876C + 12) &&
            tripleMatches(buf, c, h0, h1, h2)) {
          writeU32(buf, c, 0);
          writeU32(buf, c + 4, 0);
          writeU32(buf, c + 8, 0);
        }
        return sceneLoadHandleIsZero(mod, table, sPtr);
      }
    }

    if (abiH && !releaseTripleAt(mod, table, sPtr, SCENELOAD_OFFSET_OP_HANDLE_ABI, reason)) return false;
    if (c64H && !isLiveWasmRuntime(mod, table) &&
        !releaseTripleAt(mod, table, sPtr, SCENELOAD_OFFSET_OP_HANDLE_876C, reason)) return false;
    return sceneLoadHandleIsZero(mod, table, sPtr);
  }

  var GATE_PREFIXES919 = ['left', 'right', 'top', 'bot', 'door'];

  function hasGatePrefix919(s) {
    if (!s || typeof s !== 'string') return false;
    for (var i = 0; i < GATE_PREFIXES919.length; i++) {
      var p = GATE_PREFIXES919[i];
      if (s.length > p.length && s.indexOf(p) === 0) return true;
    }
    return false;
  }

  function readManagedString919(buf, dv, ptr) {
    var p = ptr >>> 0;
    if (p < 1024 || (p & 3) !== 0 || p + 12 > buf.byteLength) return '';
    var len;
    try { len = dv.getUint32(p + 8, true) | 0; } catch (_) { return ''; }
    if (len <= 0 || len > 64 || p + 12 + len * 2 > buf.byteLength) return '';
    var out = '';
    try {
      for (var i = 0; i < len; i++) out += String.fromCharCode(dv.getUint16(p + 12 + i * 2, true));
    } catch (_) { return ''; }
    return out;
  }

  function noteGateRead919(entry) {
    if (state.gateSaveReads.length < 24) state.gateSaveReads.push(entry);
  }

  function fireGateBridge919(buf, dv, info, sceneOff, gateOff, rsPtr, rmPtr,
      rs, rm, gm, layout, clearDirOff) {
    try {
      info >>>= 0;
      gm >>>= 0;
      if (!buf || buf.detached || gm < 1024 || gm + 381 > buf.byteLength ||
          info < 1024 || info + 40 > buf.byteLength) return false;
      dv.setUint32(info + sceneOff, rsPtr >>> 0, true);
      dv.setUint32(info + gateOff, rmPtr >>> 0, true);
      if (clearDirOff) dv.setUint32(info + clearDirOff, 0, true);
      var u8 = new Uint8Array(buf);
      u8[gm + 380] = 0;
      u8[gm + 145] = 0;
    } catch (_) { return false; }
    state.gateSaveBridges.count++;
    state.gateSaveBridges.lastBridgedScene = rs;
    state.gateSaveBridges.lastBridgedGate = rm;
    state.gateSaveBridges.lastBridgedAt = new Date().toISOString();
    state.gateSaveBridges.lastLayout = layout;
    if (state.releaseLog.length < 64) {
      state.releaseLog.push({
        reason: 'gateSaveBridge:' + layout,
        sceneLoadPtr: 0, internalOp: 0, version: 0, srcOff: -1,
        scene: rs, gate: rm
      });
    }
    return true;
  }

  function tryGateSaveBridge919(mod, cPtr) {
    var buf = getMemoryBuffer(mod), c = cPtr >>> 0;
    if (!(buf instanceof ArrayBuffer) || !isValidHeapPtr(buf, c, 24)) return false;
    var dv;
    try { dv = new DataView(buf); } catch (_) { return false; }
    function ptrOk(p, n) {
      p >>>= 0;
      return p >= 1024 && p + n <= buf.byteLength;
    }
    var w0 = 0, w1 = 0;
    try {
      w0 = dv.getUint32(c + 16, true) >>> 0;
      w1 = dv.getUint32(c + 20, true) >>> 0;
    } catch (_) { return false; }

    if (ptrOk(w0, 384) && ptrOk(w1, 40)) {
      var isFirst = new Uint8Array(buf)[w1 + 8] | 0;
      if (isFirst === 1) {
        var scene = readManagedString919(buf, dv, dv.getUint32(w1 + 12, true));
        var gate = readManagedString919(buf, dv, dv.getUint32(w1 + 32, true));
        var pd = dv.getUint32(w0 + 108, true) >>> 0;
        if (ptrOk(pd, 192)) {
          var rsPtr = dv.getUint32(pd + 136, true) >>> 0;
          var rmPtr = dv.getUint32(pd + 148, true) >>> 0;
          var trsPtr = dv.getUint32(pd + 156, true) >>> 0;
          var rs = readManagedString919(buf, dv, rsPtr);
          var rm = readManagedString919(buf, dv, rmPtr);
          var trs = readManagedString919(buf, dv, trsPtr);
          noteGateRead919({ layout: 'P', scene: scene, gate: gate, rs: rs, rm: rm });
          var isTutFallbackP = scene === 'Tut_01' &&
            (gate === 'Death Respawn Marker Init' || gate === '') && trs === '';
          if (isTutFallbackP && rs !== '' && rs !== 'Tut_01' &&
              hasGatePrefix919(rm) && rsPtr > 1024 && rmPtr > 1024) {
            return fireGateBridge919(buf, dv, w1, 12, 32, rsPtr, rmPtr, rs, rm, w0,
              'P-tut01', 0);
          }
          if (scene !== '' && rs !== '') return false;
          return tryGateSaveBridgeLayoutT919(buf, dv, w0, w1);
        }
        noteGateRead919({
          layout: 'P', scene: scene, gate: gate, rs: '', rm: '', note: 'pd-invalid'
        });
      }
    }
    return tryGateSaveBridgeLayoutT919(buf, dv, w0, w1);
  }

  function tryGateSaveBridgeLayoutT919(buf, dv, w0, w1) {
    function ptrOk(p, n) {
      p >>>= 0;
      return p >= 1024 && p + n <= buf.byteLength;
    }
    if (!ptrOk(w1, 384) || !ptrOk(w0, 40)) return false;
    if ((new Uint8Array(buf)[w0 + 8] | 0) !== 1) return false;
    var scene = readManagedString919(buf, dv, dv.getUint32(w0 + 16, true));
    var gate = readManagedString919(buf, dv, dv.getUint32(w0 + 20, true));
    var pd = dv.getUint32(w1 + 116, true) >>> 0;
    if (!ptrOk(pd, 192)) {
      noteGateRead919({
        layout: 'T', scene: scene, gate: gate, rs: '', rm: '', note: 'pd-invalid'
      });
      return false;
    }
    var rsPtr = dv.getUint32(pd + 136, true) >>> 0;
    var rmPtr = dv.getUint32(pd + 148, true) >>> 0;
    var trsPtr = dv.getUint32(pd + 156, true) >>> 0;
    var rs = readManagedString919(buf, dv, rsPtr);
    var rm = readManagedString919(buf, dv, rmPtr);
    var trs = readManagedString919(buf, dv, trsPtr);
    noteGateRead919({ layout: 'T', scene: scene, gate: gate, rs: rs, rm: rm });
    var isTutFallbackT = scene === 'Tut_01' &&
      (gate === 'Death Respawn Marker Init' || gate === '') && trs === '';
    if (isTutFallbackT && rs !== '' && rs !== 'Tut_01' &&
        hasGatePrefix919(rm) && rsPtr > 1024 && rmPtr > 1024) {
      return fireGateBridge919(buf, dv, w0, 16, 20, rsPtr, rmPtr, rs, rm, w1,
        'T-tut01', 32);
    }
    return false;
  }

  function handleTransitionComplete(mod, table, sceneLoadPtr, phase, reasonPrefix) {
    if (!config.enableGuardA) return;
    var sPtr = sceneLoadPtr >>> 0, buf = getMemoryBuffer(mod);
    if (!isValidHeapPtr(buf, sPtr, 24)) return;
    if (state.pendingOutgoingSceneLoad !== 0 && state.pendingOutgoingSceneLoad !== sPtr && !releaseInProgress) {
      var pending = state.pendingOutgoingSceneLoad >>> 0;
      state.pendingOutgoingSceneLoad = 0;
      releaseSceneLoadHandle(mod, table, pending, reasonPrefix + ':pendingOutgoing');
      buf = getMemoryBuffer(mod);
    }
    var gmLast = mockLastSceneLoad(mod, table, buf, state.gmPtr);
    if (gmLast !== 0 && gmLast !== sPtr) {
      if (hasAbiHandle(buf, gmLast) || hasC64Handle(buf, gmLast, mod, table)) {
        releaseSceneLoadHandle(mod, table, gmLast, reasonPrefix + ':outgoingGmLast');
        buf = getMemoryBuffer(mod);
      }
      if (!isLiveWasmRuntime(mod, table) &&
          isValidHeapPtr(buf, state.gmPtr, GM_OFFSET_LAST_SCENE_LOAD + 4)) {
        writeU32(buf, state.gmPtr + GM_OFFSET_LAST_SCENE_LOAD, sPtr);
      }
    }
    if (state.activeSceneLoadPtr !== 0 && state.activeSceneLoadPtr !== sPtr) {
      var prev = state.activeSceneLoadPtr >>> 0;
      state.activeSceneLoadPtr = sPtr;
      if (hasAbiHandle(buf, prev) || hasC64Handle(buf, prev, mod, table)) {
        releaseSceneLoadHandle(mod, table, prev, reasonPrefix + ':prevActive');
      }
      return;
    }
    state.activeSceneLoadPtr = sPtr;
  }

  function handleQuitToMenu(mod, table, gmPtrCandidate, reason, allowNextSceneLoad) {
    allowNextSceneLoad = allowNextSceneLoad !== false;
    if (!config.enableGuardB) return;
    var buf = getMemoryBuffer(mod);
    if (!buf) return;
    var gPtr = (gmPtrCandidate >>> 0) || (state.gmPtr >>> 0);
    var lastSceneLoad = 0, nextLoad = 0, protectedIncoming = 0;
    var outcomes = Object.create(null);

    function drain(ptr, why) {
      ptr >>>= 0;
      if (!ptr || ptr === protectedIncoming) return false;
      var key = String(ptr);
      if (Object.prototype.hasOwnProperty.call(outcomes, key)) return outcomes[key];
      /* Publish an in-flight outcome before a potentially re-entrant release. */
      outcomes[key] = false;
      var ok = sceneLoadHandleIsZero(mod, table, ptr) ||
        releaseSceneLoadHandle(mod, table, ptr, why);
      outcomes[key] = !!(ok && sceneLoadHandleIsZero(mod, table, ptr));
      return outcomes[key];
    }

    if (isValidHeapPtr(buf, gPtr, GM_OFFSET_NEXT_SCENE_LOAD + 4)) {
      state.gmPtr = gPtr;
      lastSceneLoad = mockLastSceneLoad(mod, table, buf, gPtr);
      nextLoad = nextSceneLoad(buf, gPtr);
      if (!allowNextSceneLoad && nextLoad !== 0) protectedIncoming = nextLoad;

      if (lastSceneLoad !== 0 && drain(lastSceneLoad, reason)) {
        buf = getMemoryBuffer(mod);
        if (!isLiveWasmRuntime(mod, table) &&
            isValidHeapPtr(buf, gPtr, GM_OFFSET_LAST_SCENE_LOAD + 4) &&
            readU32(buf, gPtr + GM_OFFSET_LAST_SCENE_LOAD) === lastSceneLoad) {
          writeU32(buf, gPtr + GM_OFFSET_LAST_SCENE_LOAD, 0);
        }
      }
      if (allowNextSceneLoad && nextLoad !== 0 && drain(nextLoad, reason + ':next')) {
        buf = getMemoryBuffer(mod);
        if (isValidHeapPtr(buf, gPtr, GM_OFFSET_NEXT_SCENE_LOAD + 4) &&
            readU32(buf, gPtr + GM_OFFSET_NEXT_SCENE_LOAD) === nextLoad) {
          writeU32(buf, gPtr + GM_OFFSET_NEXT_SCENE_LOAD, 0);
        }
      }
    }

    var act = state.activeSceneLoadPtr >>> 0;
    if (act && drain(act, reason + ':active') && state.activeSceneLoadPtr === act) {
      state.activeSceneLoadPtr = 0;
    }
    var pend = state.pendingOutgoingSceneLoad >>> 0;
    if (pend && drain(pend, reason + ':pending') && state.pendingOutgoingSceneLoad === pend) {
      state.pendingOutgoingSceneLoad = 0;
    }
    if (typeof state._sweepOrphans === 'function') {
      try { state._sweepOrphans('QuitToMenu:' + reason); } catch (_) {}
    }
  }

  function ensure851Installed(table, mod) {
    if (state.oqm851Installed && state.oqm851) return true;
    try {
      var existing = root.__ssOom851;
      if (existing && existing !== harnessApi && typeof existing.getReport === 'function') {
        var exRep = existing.getReport();
        if (exRep && exRep.installed) {
          if (typeof existing.setGuardAEnabled === 'function') existing.setGuardAEnabled(false);
          state.oqm851 = existing;
          state.oqm851InstallResult = { installed: true, reused: true };
          return true;
        }
      }
      var factory = root.createOomQuit2ReleaseHarness851;
      if (typeof factory !== 'function') return false;
      var inst = factory({
        mode: 'repair', enableGuardA: false, enableGuardB: true,
        getDataView: function () { return dataViewFor(mod); },
        getTable: function () { return table; }
      });
      if (!inst || typeof inst.install !== 'function') return false;
      var res = inst.install();
      state.oqm851 = inst;
      state.oqm851InstallResult = res || null;
      if (!root.__ssOom851) root.__ssOom851 = inst;
      return !!(res && res.installed);
    } catch (e) {
      recordError('ensure851: ' + (e && e.message ? e.message : String(e)));
      return false;
    }
  }

  var REQUIRED_HOOKS = [
    52716, 30929, 30920, 62658, 53071, 52971, 53156, 52916, 61519,
    52891, 38927, 52931, 30934, 138294, 162441, 162445, 162895,
    138328, 162698, 162700, 162706, 162683, 162684, 162685,
    162831, 138586, 138209, 59350, 52884, 62467, 30931
  ];

  function install(modOrInstance) {
    var mod = modOrInstance && modOrInstance.Module ? modOrInstance.Module : modOrInstance;
    var table = getTable(mod), buf = getMemoryBuffer(mod);
    if (!table || !buf || state.installing || state.rollbackFailed) return false;
    if (state.installed && state.lastTable === table) return true;

    try {
      for (var p = 0; p < REQUIRED_HOOKS.length; p++) {
        var slot = REQUIRED_HOOKS[p];
        if ((typeof table.length === 'number' && slot >= table.length) ||
            typeof table.get(slot) !== 'function') return false;
      }
    } catch (_) { return false; }

    state.installing = true;
    try {
      state.oqm851Installed = Boolean(ensure851Installed(table, mod));
      var jobs = [], attempts = 0, hooksOK = true;
      function hook(slot, make) {
        attempts++;
        var ok = wrapSlot886(table, slot, make, null, null, jobs);
        hooksOK = ok && hooksOK;
      }

      /* Stage 1005: ScenePreloader stall fix + overlapping-scene Physics2D pause guard */
      var stage1005 = (root.__ssStage1005 = root.__ssStage1005 || {
        scenePreloaderInstalled: false,
        scenePreloaderShortCircuits: 0,
        physics2dGuardInstalled: false,
        physics2dPauses: 0,
        physics2dRestores: 0,
        physics2dFailsafeRestores: 0,
        physics2dRestoreReasons: [],
        errors: []
      });
      var phys1005 = {
        paused: false,
        savedMode: 0,
        activationComplete: false,
        preActivateScenes: Object.create(null),
        trackedOutgoingScenes: Object.create(null),
        trackedCount: 0,
        timer: null
      };
      function normSceneName1005(sn) {
        if (!sn || typeof sn !== 'string') return '';
        var idx = sn.lastIndexOf('/');
        var base = idx >= 0 ? sn.slice(idx + 1) : sn;
        if (base.length > 6 && base.slice(-6).toLowerCase() === '.unity') base = base.slice(0, -6);
        return base;
      }
      function recordStage1005Err(tag, err) {
        if (stage1005.errors.length < 32) {
          stage1005.errors.push(tag + ': ' + (err && err.message ? err.message : String(err)));
        }
      }
      function clearPhys1005Timer() {
        if (phys1005.timer !== null) {
          try { clearTimeout(phys1005.timer); } catch (_) {}
          phys1005.timer = null;
        }
      }
      function scanScenes1005(unloadingOnly) {
        var found = Object.create(null), count = 0;
        try {
          var getCount = table.get(118913), getAt = table.get(118917);
          var getName = table.get(118878), getIsLoaded = table.get(118879);
          if (typeof getCount !== 'function' || typeof getAt !== 'function' ||
              typeof getName !== 'function' || typeof getIsLoaded !== 'function') return { found: found, count: 0 };
          var cnt = getCount(0) | 0;
          for (var si = 0; si < cnt && si < 32; si++) {
            var h = getAt(si, 0) >>> 0;
            if (!h) continue;
            if (unloadingOnly && (getIsLoaded(h | 0, 0) | 0) !== 0) continue;
            var np = getName(h | 0, 0) >>> 0;
            var b = getMemoryBuffer(mod);
            var sn = (b && np) ? normSceneName1005(readManagedString919(b, new DataView(b), np)) : '';
            var key = sn || ('#' + h);
            if (!found[key]) { found[key] = true; count++; }
          }
        } catch (e) {
          recordStage1005Err('scanScenes1005', e);
        }
        return { found: found, count: count };
      }
      function restorePhysics2d1005(reason) {
        clearPhys1005Timer();
        phys1005.activationComplete = false;
        phys1005.preActivateScenes = Object.create(null);
        phys1005.trackedOutgoingScenes = Object.create(null);
        phys1005.trackedCount = 0;
        if (!phys1005.paused) return;
        try {
          var setSim = table.get(122647); // UnityEngine.Physics2D::set_simulationMode(mode, method)
          if (typeof setSim === 'function') {
            setSim(phys1005.savedMode | 0, 0);
            phys1005.paused = false;
            stage1005.physics2dRestores++;
            if (reason && reason.indexOf('failsafe_') === 0) stage1005.physics2dFailsafeRestores++;
            if (stage1005.physics2dRestoreReasons.length < 64) {
              stage1005.physics2dRestoreReasons.push(reason);
            }
          }
        } catch (e) {
          recordStage1005Err('restorePhysics2d(' + reason + ')', e);
        }
      }
      function pausePhysics2d1005(reason) {
        if (!isLiveWasmRuntime(mod, table)) return;
        try {
          var getSim = table.get(122646); // UnityEngine.Physics2D::get_simulationMode(method)
          var setSim = table.get(122647); // UnityEngine.Physics2D::set_simulationMode(mode, method)
          if (typeof getSim !== 'function' || typeof setSim !== 'function') return;
          phys1005.activationComplete = false;
          phys1005.preActivateScenes = scanScenes1005(false).found;
          phys1005.trackedOutgoingScenes = Object.create(null);
          phys1005.trackedCount = 0;
          if (!phys1005.paused) {
            var cur = getSim(0) | 0;
            if (cur === 2) return; // Already in SimulationMode2D.Script; never hijack external pause
            phys1005.savedMode = cur;
            setSim(2, 0); // SimulationMode2D.Script (verified in SimulateSceneStartPhysics fi=58239)
            phys1005.paused = true;
            stage1005.physics2dPauses++;
          }
          clearPhys1005Timer();
          phys1005.timer = setTimeout(function () {
            phys1005.timer = null;
            restorePhysics2d1005('failsafe_6000ms');
          }, 6000);
        } catch (e) {
          recordStage1005Err('pausePhysics2d(' + reason + ')', e);
        }
      }
      var isolatedHandles1007 = Object.create(null);
      var outgoingIsolatedSet1019 = Object.create(null);
      var lastEntryGate1019 = '';
      function checkSceneUnloadedPhysics2d1005(sceneHandle) {
        if (sceneHandle) delete isolatedHandles1007[sceneHandle >>> 0];
        if (!phys1005.paused || !phys1005.activationComplete) return;
        try {
          var unloadedName = '';
          var getName = table.get(118878); // Scene::GetNameInternal(handle, method)
          if (typeof getName === 'function' && sceneHandle) {
            var namePtr = getName(sceneHandle | 0, 0) >>> 0;
            var b = getMemoryBuffer(mod);
            if (b && namePtr) unloadedName = normSceneName1005(readManagedString919(b, new DataView(b), namePtr));
          }
          var keys = Object.keys(phys1005.trackedOutgoingScenes);
          for (var i = 0; i < keys.length; i++) {
            var k = keys[i];
            if ((unloadedName && unloadedName === k) || k === ('#' + sceneHandle)) {
              delete phys1005.trackedOutgoingScenes[k];
              phys1005.trackedCount--;
            }
          }
          // Prune only tracked scenes that are NO LONGER in SceneManager at all (loaded or unloading)
          var remKeys = Object.keys(phys1005.trackedOutgoingScenes);
          if (remKeys.length > 0) {
            var stillPresent = scanScenes1005(false).found;
            for (var j = 0; j < remKeys.length; j++) {
              if (!stillPresent[remKeys[j]]) {
                delete phys1005.trackedOutgoingScenes[remKeys[j]];
                phys1005.trackedCount--;
              }
            }
          }
          if (phys1005.trackedCount <= 0) {
            restorePhysics2d1005('OnSceneUnloaded:' + (unloadedName || 'done'));
          }
        } catch (e) {
          recordStage1005Err('checkSceneUnloaded', e);
        }
      }

      /* Stage 1007: Outgoing-scene Collider2D & Rigidbody2D isolation before ActivateAsync().
         Removes all outgoing-scene fixtures from Box2D so incoming Awake/OnEnable/Start physics
         queries (AntRegion, Mite Heavy, Understore*, Bone Hunter Buzzer, HazardRespawnMarker,
         SnapToGround, PushableRubble, WaterDisturber, etc.) ONLY hit the incoming scene. */
      var stage1007 = (root.__ssStage1007 = root.__ssStage1007 || {
        installed: false,
        isolateCalls: 0,
        scenesIsolated: 0,
        additiveScenesIsolated: 0,
        collidersDisabled: 0,
        rigidbodiesDisabled: 0,
        blurPlanesDisabled: 0,
        gradeMarkersDisabled: 0,
        pooledSkipped: 0,
        syncCalls: 0,
        lastElapsedMs: 0,
        maxElapsedMs: 0,
        recentScenes: [],
        errors: []
      });
      var compKindCache1007 = Object.create(null);
      var COLLIDER2D_NAMES_1007 = {
        Collider2D: true,
        BoxCollider2D: true,
        CircleCollider2D: true,
        CapsuleCollider2D: true,
        EdgeCollider2D: true,
        PolygonCollider2D: true,
        CompositeCollider2D: true,
        TilemapCollider2D: true,
        CustomCollider2D: true
      };
      var POOLED_GUARD_NAMES_1007 = {
        AutoRecycleSelf: true,
        PlayAudioAndRecycle: true,
        RecycleResetHandler: true,
        ActiveRecycler: true
      };
      function recordStage1007Err(tag, err) {
        if (stage1007.errors.length < 32) {
          stage1007.errors.push(tag + ': ' + (err && err.message ? err.message : String(err)));
        }
      }
      function readCStr1007(buf, ptr) {
        var u = ptr >>> 0;
        if (!buf || buf.detached || u < 1024 || u >= buf.byteLength) return '';
        var u8 = new Uint8Array(buf);
        var out = '';
        var lim = u + 64;
        if (lim > u8.length) lim = u8.length;
        for (var i = u; i < lim; i++) {
          var ch = u8[i];
          if (ch === 0) break;
          out += String.fromCharCode(ch);
        }
        return out;
      }
      function classifyComp1007(buf, compPtr) {
        if (!isValidHeapPtr(buf, compPtr, 12)) return 0;
        var kl = readU32(buf, compPtr);
        if (!kl) return 0;
        var cached = compKindCache1007[kl];
        if (cached !== undefined) return cached;
        var kind = 0;
        if (isValidHeapPtr(buf, kl, 16)) {
          var nm = readCStr1007(buf, readU32(buf, kl + 8));
          if (nm) {
            if (POOLED_GUARD_NAMES_1007[nm]) {
              kind = 3;
            } else if (nm === 'Rigidbody2D' || COLLIDER2D_NAMES_1007[nm]) {
              var ns = readCStr1007(buf, readU32(buf, kl + 12));
              if (ns === 'UnityEngine' || ns === 'UnityEngine.Tilemaps') {
                kind = (nm === 'Rigidbody2D') ? 2 : 1;
              }
            } else if (nm === 'BlurPlane' || nm === 'GradeMarker') {
              var nsBg = readCStr1007(buf, readU32(buf, kl + 12));
              if (!nsBg) {
                kind = (nm === 'BlurPlane') ? 4 : 5;
              }
            }
          }
        }
        compKindCache1007[kl] = kind;
        return kind;
      }
      function isolateSceneHandle1007(sceneHandle, sceneName, reason) {
        if (!sceneHandle || !isLiveWasmRuntime(mod, table)) return 0;
        if (!mod || !mod.asm || typeof mod.asm.dl !== 'function' ||
            typeof mod.asm.fl !== 'function' || typeof mod.asm.el !== 'function') return 0;
        if (sceneName === 'DontDestroyOnLoad') return 0;
        var getIsLoaded = table.get(118879);      // Scene::GetIsLoadedInternal(handle, method)
        var getRootGos = table.get(118892);       // Scene::GetRootGameObjects(Scene* ptr, method)
        var getActiveSelf = table.get(118170);    // GameObject::get_activeSelf(go, method)
        var getGoScene = table.get(118200);       // GameObject::get_scene(go, method)
        var getGoTf = table.get(29799);           // GameObject::get_transform(go, method)
        var getCompCount = table.get(118161);     // GameObject::GetComponentCount(go, method)
        var getCompAt = table.get(118163);        // GameObject::GetComponentAtIndex(go, i, method)
        var getChildCount = table.get(35908);     // Transform::get_childCount(tf, method)
        var getChild = table.get(35909);          // Transform::GetChild(tf, i, method)
        var compGetGo = table.get(28128);         // Component::get_gameObject(comp, method)
        var behGetEn = table.get(118049);         // Behaviour::get_enabled(beh, method)
        var behSetEn = table.get(118050);         // Behaviour::set_enabled(beh, val, method)
        var rbGetSim = table.get(122835);         // Rigidbody2D::get_simulated(rb, method)
        var rbSetSim = table.get(122836);         // Rigidbody2D::set_simulated(rb, val, method)
        if (typeof getIsLoaded !== 'function' || typeof getRootGos !== 'function' ||
            typeof getActiveSelf !== 'function' || typeof getGoScene !== 'function' ||
            typeof getGoTf !== 'function' || typeof getCompCount !== 'function' ||
            typeof getCompAt !== 'function' || typeof getChildCount !== 'function' ||
            typeof getChild !== 'function' || typeof compGetGo !== 'function' ||
            typeof behGetEn !== 'function' || typeof behSetEn !== 'function' ||
            typeof rbGetSim !== 'function' || typeof rbSetSim !== 'function') {
          return 0;
        }
        if ((getIsLoaded(sceneHandle | 0, 0) | 0) === 0) return 0;

        var arrPtr = 0;
        var sp = mod.asm.dl();
        try {
          var sPtr = mod.asm.fl(16) >>> 0;
          var b0 = getMemoryBuffer(mod);
          if (!isValidHeapPtr(b0, sPtr, 4)) return 0;
          writeU32(b0, sPtr, sceneHandle >>> 0);
          arrPtr = getRootGos(sPtr | 0, 0) >>> 0;
        } finally {
          mod.asm.el(sp);
        }
        var b = getMemoryBuffer(mod);
        if (!arrPtr || !isValidHeapPtr(b, arrPtr, 16)) return 0;
        var rootLen = readU32(b, arrPtr + 12) | 0;
        if (rootLen <= 0 || rootLen > 8192) return 0;
        if (!isValidHeapPtr(b, arrPtr, 16 + rootLen * 4)) return 0;

        var stack = [];
        for (var ri = 0; ri < rootLen; ri++) {
          var rgo = readU32(b, arrPtr + 16 + ri * 4);
          if (rgo) stack.push(rgo);
        }

        var colDis = 0, rbDis = 0, bpDis = 0, gmDis = 0, visited = 0;
        var cols = [], rbs = [], bps = [], gms = [];
        while (stack.length > 0 && visited < 24576) {
          var go = stack.pop() >>> 0;
          visited++;
          b = getMemoryBuffer(mod);
          if (!isValidHeapPtr(b, go, 12) || readU32(b, go + 8) === 0) continue;
          if ((getActiveSelf(go | 0, 0) | 0) === 0) continue;
          if ((getGoScene(go | 0, 0) >>> 0) !== (sceneHandle >>> 0)) continue;

          var cCnt = getCompCount(go | 0, 0) | 0;
          if (cCnt > 64) cCnt = 64;
          cols.length = 0;
          rbs.length = 0;
          bps.length = 0;
          gms.length = 0;
          var isPooled = false;
          for (var ci = 0; ci < cCnt; ci++) {
            var comp = getCompAt(go | 0, ci | 0, 0) >>> 0;
            if (!comp) continue;
            b = getMemoryBuffer(mod);
            if (!isValidHeapPtr(b, comp, 12) || readU32(b, comp + 8) === 0) continue;
            var k = classifyComp1007(b, comp);
            if (k === 3) {
              isPooled = true;
              break;
            } else if (k === 1) {
              cols.push(comp);
            } else if (k === 2) {
              rbs.push(comp);
            } else if (k === 4) {
              bps.push(comp);
            } else if (k === 5) {
              gms.push(comp);
            }
          }
          if (isPooled) {
            stage1007.pooledSkipped++;
            continue;
          }
          for (var i1 = 0; i1 < cols.length; i1++) {
            var cPtr = cols[i1];
            if ((behGetEn(cPtr | 0, 0) | 0) !== 0) {
              behSetEn(cPtr | 0, 0, 0);
              colDis++;
            }
          }
          for (var i2 = 0; i2 < rbs.length; i2++) {
            var rPtr = rbs[i2];
            if ((rbGetSim(rPtr | 0, 0) | 0) !== 0) {
              rbSetSim(rPtr | 0, 0, 0);
              rbDis++;
            }
          }
          for (var i3 = 0; i3 < bps.length; i3++) {
            var bpPtr = bps[i3];
            if ((behGetEn(bpPtr | 0, 0) | 0) !== 0) {
              behSetEn(bpPtr | 0, 0, 0);
              bpDis++;
            }
          }
          for (var i4 = 0; i4 < gms.length; i4++) {
            var gmPtr = gms[i4];
            if ((behGetEn(gmPtr | 0, 0) | 0) !== 0) {
              behSetEn(gmPtr | 0, 0, 0);
              gmDis++;
            }
          }

          var tf = getGoTf(go | 0, 0) >>> 0;
          if (!tf) continue;
          var cc = getChildCount(tf | 0, 0) | 0;
          if (cc > 512) cc = 512;
          for (var k2 = 0; k2 < cc; k2++) {
            var ctf = getChild(tf | 0, k2 | 0, 0) >>> 0;
            if (!ctf) continue;
            var cgo = compGetGo(ctf | 0, 0) >>> 0;
            if (cgo) stack.push(cgo);
          }
        }

        stage1007.scenesIsolated++;
        if (reason === 'SALC_Unload') stage1007.additiveScenesIsolated++;
        stage1007.collidersDisabled += colDis;
        stage1007.rigidbodiesDisabled += rbDis;
        stage1007.blurPlanesDisabled = (stage1007.blurPlanesDisabled || 0) + bpDis;
        stage1007.gradeMarkersDisabled = (stage1007.gradeMarkersDisabled || 0) + gmDis;
        if (stage1007.recentScenes.length >= 32) stage1007.recentScenes.shift();
        stage1007.recentScenes.push({
          reason: reason,
          scene: sceneName || ('#' + sceneHandle),
          cols: colDis,
          rbs: rbDis,
          bps: bpDis,
          gms: gmDis,
          nodes: visited
        });
        return colDis + rbDis;
      }
      function syncPhysics2dTransforms1007() {
        try {
          var syncFn = table.get(122651); // UnityEngine.Physics2D::SyncTransforms(method)
          if (typeof syncFn === 'function') {
            syncFn(0);
            stage1007.syncCalls++;
          }
        } catch (e) {
          recordStage1007Err('SyncTransforms', e);
        }
      }
      function isolateOutgoingScenes1007(reason, onlyNamesMap, excludeHandle) {
        if (!isLiveWasmRuntime(mod, table)) return;
        var t0 = (typeof performance === 'object' && performance && typeof performance.now === 'function')
          ? performance.now() : 0;
        stage1007.isolateCalls++;
        try {
          var getCount = table.get(118913);
          var getAt = table.get(118917);
          var getName = table.get(118878);
          var getIsLoaded = table.get(118879);
          if (typeof getCount !== 'function' || typeof getAt !== 'function' ||
              typeof getName !== 'function' || typeof getIsLoaded !== 'function') return;
          var cnt = getCount(0) | 0;
          var targets = [];
          for (var si = 0; si < cnt && si < 32; si++) {
            var h = getAt(si, 0) >>> 0;
            if (!h || (excludeHandle && h === (excludeHandle >>> 0))) continue;
            if ((getIsLoaded(h | 0, 0) | 0) === 0) continue;
            var np = getName(h | 0, 0) >>> 0;
            var b = getMemoryBuffer(mod);
            var sn = (b && np) ? normSceneName1005(readManagedString919(b, new DataView(b), np)) : '';
            if (sn === 'DontDestroyOnLoad') continue;
            if (onlyNamesMap && !onlyNamesMap[sn]) continue;
            targets.push({ h: h, sn: sn });
          }
          var totalMut = 0;
          for (var ti = 0; ti < targets.length; ti++) {
            if (reason === 'WillActivate' && targets[ti].h) {
              isolatedHandles1007[targets[ti].h >>> 0] = targets[ti].sn || true;
              outgoingIsolatedSet1019[targets[ti].h >>> 0] = targets[ti].sn || true;
            }
            try {
              totalMut += isolateSceneHandle1007(targets[ti].h, targets[ti].sn, reason);
            } catch (se) {
              recordStage1007Err('isolateScene(' + (targets[ti].sn || targets[ti].h) + ')', se);
            }
          }
          if (totalMut > 0) syncPhysics2dTransforms1007();
        } catch (e) {
          recordStage1007Err('isolateOutgoingScenes(' + reason + ')', e);
        } finally {
          if (t0 > 0) {
            var dt = +(performance.now() - t0).toFixed(2);
            stage1007.lastElapsedMs = dt;
            if (dt > stage1007.maxElapsedMs) stage1007.maxElapsedMs = dt;
          }
        }
      }

      hook(SLOT_UNLOAD_SCENE, function (orig) {
        return function (a0, a1, a2, a3) {
          state.unloadSceneCalls++;
          var g = a0 >>> 0, b = getMemoryBuffer(mod);
          if (phys1005.paused && b) {
            try {
              var outName1005 = normSceneName1005(readManagedString919(b, new DataView(b), a1 >>> 0));
              if (outName1005 && !phys1005.trackedOutgoingScenes[outName1005]) {
                phys1005.trackedOutgoingScenes[outName1005] = true;
                phys1005.trackedCount++;
              }
              clearPhys1005Timer();
              phys1005.timer = setTimeout(function () {
                phys1005.timer = null;
                restorePhysics2d1005('failsafe_3500ms');
              }, 3500);
            } catch (_) {}
          }
          if (isValidHeapPtr(b, g, GM_OFFSET_NEXT_SCENE_LOAD + 4)) {
            state.gmPtr = g;
            var old = mockLastSceneLoad(mod, table, b, g);
            if (old && (hasAbiHandle(b, old) || hasC64Handle(b, old, mod, table))) {
              state.pendingOutgoingSceneLoad = old;
            }
          }
          return orig(a0, a1, a2, a3);
        };
      });

      hook(SLOT_RECORD_END_TIME, function (orig) {
        return function (a0, a1, a2) {
          state.recordEndTimeCalls++;
          var res = orig(a0, a1, a2);
          var ph = a1 | 0;
          if (ph >= 4) state.currentTransitionActivated = true;
          if (ph === PHASE_COMPLETE || ph === PHASE_GARBAGE_COLLECT) {
            handleTransitionComplete(mod, table, a0 >>> 0, ph, 'RecordEndTime_30929');
          }
          return res;
        };
      });

      hook(SLOT_IS_CLEAR_MEMORY, function (orig) {
        return function (a0) {
          state.isClearMemoryCalls++;
          var b = getMemoryBuffer(mod), releasedHere = false;
          var live = isLiveWasmRuntime(mod, table);
          var isPreFetchLive = false;
          if (config.enableGuardA && b) {
            var sPtr = 0;
            if (state.gmPtr !== 0 &&
                isValidHeapPtr(b, state.gmPtr, GM_OFFSET_NEXT_SCENE_LOAD + 4)) {
              var gmLast = mockLastSceneLoad(mod, table, b, state.gmPtr);
              var gmCur = nextSceneLoad(b, state.gmPtr);
              sPtr = (live ? (gmCur || gmLast) : (gmLast || gmCur)) >>> 0;
              var canReleaseNow = !live || state.currentTransitionActivated;
              if (!canReleaseNow) {
                isPreFetchLive = true;
                state.preFetchReleasesDeferred++;
              } else {
                var prevOut = state.pendingOutgoingSceneLoad >>> 0;
                if (prevOut !== 0 && prevOut !== sPtr && !releaseInProgress) {
                  state.pendingOutgoingSceneLoad = 0;
                  if (releaseSceneLoadHandle(mod, table, prevOut, 'IsClearMemoryRequired:outgoing_30920')) {
                    releasedHere = true;
                  }
                  b = getMemoryBuffer(mod);
                }
                if (state.activeSceneLoadPtr !== 0 && state.activeSceneLoadPtr !== sPtr) {
                  var prevAct = state.activeSceneLoadPtr >>> 0;
                  state.activeSceneLoadPtr = sPtr;
                  if (prevAct !== prevOut &&
                      (hasAbiHandle(b, prevAct) || hasC64Handle(b, prevAct, mod, table))) {
                    if (releaseSceneLoadHandle(mod, table, prevAct, 'IsClearMemoryRequired:prevActive_30920')) {
                      releasedHere = true;
                    }
                    b = getMemoryBuffer(mod);
                  }
                } else if (sPtr !== 0) {
                  state.activeSceneLoadPtr = sPtr;
                }
              }
            } else if (!live) {
              var argPtr = a0 >>> 0;
              sPtr = isValidHeapPtr(b, argPtr, 24) ? argPtr : 0;
              if (sPtr !== 0) {
                var beforeRel = state.releasedCount;
                handleTransitionComplete(mod, table, sPtr, PHASE_GARBAGE_COLLECT,
                  'IsClearMemoryRequired_30920');
                if (state.releasedCount > beforeRel) releasedHere = true;
                b = getMemoryBuffer(mod);
              }
            }
          }
          var stage1016 = (root.__ssStage1016 = root.__ssStage1016 || {
            roomsSinceClear: 0,
            lastClearWasmBytes: 0,
            lastClearGpuMB: 0,
            fullClears: 0,
            fastSkips: 0,
            preFetchSkips: 0,
            asyncWarms: 0,
            asyncWarmPagesQueued: 0,
            idleNeighborWarms: 0,
            idleNeighborPagesQueued: 0,
            pendingFastSkip: false,
            fastSkipYields: 0,
            endingReliefRuns: 0,
            lastSceneName: ''
          });
          if (isPreFetchLive) {
            stage1016.preFetchSkips++;
            stage1016.pendingFastSkip = false;
            return 0;
          }
          b = getMemoryBuffer(mod);
          var wasmNow1016 = b ? b.byteLength : 0;
          if (!stage1016.lastClearWasmBytes && wasmNow1016) {
            stage1016.lastClearWasmBytes = wasmNow1016;
          }
          var stage1019 = (root.__ssStage1019 = root.__ssStage1019 || {
            installed: false,
            sameSceneClears: 0,
            staleTpPruned: 0,
            smRebound: 0,
            tilemapRebound: 0,
            heroMeshRecovered: 0,
            sceneryRecovered: 0,
            lastEntryGate: '',
            errors: []
          });
          var _curSc1016 = '';
          var _targetSc1016 = '';
          try {
            if (b && state.gmPtr && isValidHeapPtr(b, (state.gmPtr + 28) >>> 0, 4)) {
              var _snPtr1016 = readU32(b, (state.gmPtr + 24) >>> 0);
              if (_snPtr1016) _curSc1016 = normSceneName1005(readManagedString919(b, new DataView(b), _snPtr1016));
            }
            if (!_curSc1016 && root.__ssEngineBridge && typeof root.__ssEngineBridge.getState === 'function') {
              _curSc1016 = root.__ssEngineBridge.getState().sceneName || '';
            }
            var _slInfoChk = (sPtr && isValidHeapPtr(b, sPtr + 12, 4)) ? readU32(b, sPtr + 8) : 0;
            if (_slInfoChk && isValidHeapPtr(b, _slInfoChk + 36, 4)) {
              var _dvChk = new DataView(b);
              var _tSnP = readU32(b, _slInfoChk + 12);
              if (_tSnP) _targetSc1016 = normSceneName1005(readManagedString919(b, _dvChk, _tSnP));
              var _tGateP = readU32(b, _slInfoChk + 32);
              if (_tGateP) {
                var _gTxt = readManagedString919(b, _dvChk, _tGateP);
                if (_gTxt) {
                  lastEntryGate1019 = _gTxt;
                  stage1019.lastEntryGate = _gTxt;
                }
              }
            }
          } catch (_) {}
          var _dupSceneLoaded1016 = false;
          try {
            if (live && isLiveWasmRuntime(mod, table)) {
              var _gcFn = table.get(118913), _gaFn = table.get(118917), _gnFn = table.get(118878);
              if (typeof _gcFn === 'function' && typeof _gaFn === 'function' && typeof _gnFn === 'function') {
                var _scN = _gcFn(0) | 0, _seenSc = Object.create(null);
                for (var _si = 0; _si < _scN && _si < 16; _si++) {
                  var _sh = _gaFn(_si, 0) >>> 0;
                  if (!_sh) continue;
                  var _snp = _gnFn(_sh | 0, 0) >>> 0;
                  var _snm = _snp ? normSceneName1005(readManagedString919(b, new DataView(b), _snp)) : '';
                  if (_snm && _snm !== 'DontDestroyOnLoad') {
                    if (_seenSc[_snm]) { _dupSceneLoaded1016 = true; break; }
                    _seenSc[_snm] = true;
                  }
                }
              }
            }
          } catch (_) {}
          var _prevSc1016 = stage1016.lastSceneName || '';
          var _isSameScene1016 = Boolean(
            _dupSceneLoaded1016 ||
            (_curSc1016 && _prevSc1016 && _curSc1016 === _prevSc1016) ||
            (_targetSc1016 && _curSc1016 && _targetSc1016 === _curSc1016) ||
            (_targetSc1016 && _prevSc1016 && _targetSc1016 === _prevSc1016)
          );
          var _heavyEndRe1016 = /^(?:Cinematic_Ending_|End_Credits|End_Game_Completion|Cradle_03|Abyss_Cocoon)/i;
          var _isHeavyEndScene1016 = _heavyEndRe1016.test(_curSc1016 || '') || _heavyEndRe1016.test(_prevSc1016);
          if (_targetSc1016 || _curSc1016) stage1016.lastSceneName = _targetSc1016 || _curSc1016;
          var _m1016 = (typeof navigator !== 'undefined' && navigator.deviceMemory) || 0;
          var _cros1016 = typeof navigator !== 'undefined' && /CrOS/i.test(navigator.userAgent || '');
          var _nonS3tc1016 = Boolean(root.__ssNonS3tcDownsample && root.__ssNonS3tcDownsample.active);
          var _veryLowRam1016 = Boolean(_m1016 && _m16Le4(_m1016));
          function _m16Le4(v) { return Boolean(v && v <= 4); }
          var _lowRam1016 = Boolean(_veryLowRam1016 || _nonS3tc1016 || (_cros1016 && _m1016 && _m1016 <= 8));
          var _clearEveryN = _veryLowRam1016 ? 1 : (_lowRam1016 ? 2 : 12);
          var _highWasm1016 = _veryLowRam1016 ? (1600 * 1048576) : (_lowRam1016 ? (1750 * 1048576) : (2100 * 1048576));
          var _growTrig1016 = _veryLowRam1016 ? (48 * 1048576) : (_lowRam1016 ? (96 * 1048576) : (128 * 1048576));
          var _gpuGrowTrig1016 = _veryLowRam1016 ? 96 : (_lowRam1016 ? 140 : 256);
          var _gpuAbsTrig1016 = _veryLowRam1016 ? 650 : (_lowRam1016 ? 950 : 1500);
          var _estAbsTrig1016 = _veryLowRam1016 ? 2400 : (_lowRam1016 ? 3400 : 0);
          var _oomSnap1016 = (root.__ssOomMetrics && typeof root.__ssOomMetrics.latest === 'function')
            ? root.__ssOomMetrics.latest() : null;
          var _gpuNow1016 = (_oomSnap1016 && Number.isFinite(_oomSnap1016.gpuTexMB)) ? _oomSnap1016.gpuTexMB : 0;
          if (_gpuNow1016 > 0 && (!stage1016.lastClearGpuMB || _gpuNow1016 < stage1016.lastClearGpuMB)) {
            stage1016.lastClearGpuMB = _gpuNow1016;
          }
          var _gpuDelta1016 = (_gpuNow1016 > 0 && stage1016.lastClearGpuMB > 0) ? (_gpuNow1016 - stage1016.lastClearGpuMB) : 0;
          var _roomGate1016 = _lowRam1016 ? true : (stage1016.roomsSinceClear >= 1);
          var _oomLow1016 = Boolean(_oomSnap1016 && (
            (Number.isFinite(_oomSnap1016.wasmHeadroomPct) && _oomSnap1016.wasmHeadroomPct < 35) ||
            (_gpuDelta1016 >= _gpuGrowTrig1016) ||
            (_gpuNow1016 >= _gpuAbsTrig1016 && _roomGate1016) ||
            (_estAbsTrig1016 > 0 && Number.isFinite(_oomSnap1016.estChromeTotalMB) && _oomSnap1016.estChromeTotalMB >= _estAbsTrig1016 && _roomGate1016) ||
            (_lowRam1016 && Number.isFinite(_oomSnap1016.oomLeftPct) && _oomSnap1016.oomLeftPct < 25) ||
            (_lowRam1016 && _oomSnap1016.level === 'critical')
          ));
          var needFullClear1016 =
            !config.enableGuardC_ClearMemory ||
            state.gmPtr === 0 ||
            _isHeavyEndScene1016 ||
            _isSameScene1016 ||
            _oomLow1016 ||
            stage1016.roomsSinceClear >= _clearEveryN ||
            (wasmNow1016 - stage1016.lastClearWasmBytes) >= _growTrig1016 ||
            (wasmNow1016 >= _highWasm1016 && (_lowRam1016 || stage1016.roomsSinceClear >= 2));
          if (_isSameScene1016 && stage1019) stage1019.sameSceneClears++;
          if (!needFullClear1016) {
            stage1016.roomsSinceClear++;
            stage1016.fastSkips++;
            stage1016.pendingFastSkip = true;
            return 1;
          }
          stage1016.pendingFastSkip = false;
          stage1016.roomsSinceClear = 0;
          stage1016.lastClearWasmBytes = wasmNow1016;
          if (_gpuNow1016 > 0) stage1016.lastClearGpuMB = _gpuNow1016;
          stage1016.fullClears++;
          var res = orig(a0);
          b = getMemoryBuffer(mod);
          try {
            if (mod && typeof mod.__ssTrimAudioCache === 'function') {
              mod.__ssTrimAudioCache(_veryLowRam1016 ? (6 * 1048576) : (_lowRam1016 ? (8 * 1048576) : (32 * 1048576)));
            }
          } catch (_) {}
          try {
            if (mod && typeof mod.__ssTrimPagedCache === 'function') {
              var _pagedMax1016 = (mod.__ssPagedCache && typeof mod.__ssPagedCache.getStats === 'function')
                ? (mod.__ssPagedCache.getStats().maxBytes || 0) : 0;
              var _pagedCap1016 = _veryLowRam1016 ? (12 * 1048576)
                : (_lowRam1016 ? (16 * 1048576) : Math.max(128 * 1048576, Math.round(_pagedMax1016 * 0.75)));
              mod.__ssTrimPagedCache(_pagedCap1016);
            }
          } catch (_) {}
          if (config.enableGuardC_ClearMemory &&
              (releasedHere || state.transitionReleaseCount > 0 || state.gmPtr === 0 ||
                (b && b.byteLength >= 805306368))) return 1;
          return res;
        };
      });

      var SALC_TYPEINFO_ADDR = 0x83b5cc;
      var PROTECTED_SCENES = {
        '': true, 'DontDestroyOnLoad': true, 'Menu_Title': true, 'Quit_To_Menu': true,
        'Pre_Menu_Intro': true, 'Opening_Sequence': true, 'Opening_Sequence_Act3': true
      };
      /* All 23 audited SceneAdditiveLoadConditional target subscenes across all 574 scenes. */
      var AUDITED_ADDITIVE_SCENES = [
        'Aqueduct_05_caravan', 'Aqueduct_05_festival', 'Aqueduct_05_pre',
        'Belltown_cutscene', 'Bellway_01_boss', 'Bellway_02_boss',
        'Bellway_03_boss', 'Bellway_04_boss', 'Bellway_Centipede_additive',
        'Bone_05_bellway', 'Bone_05_boss', 'Bone_East_08_boss_beastfly',
        'Bone_East_08_boss_golem', 'Bone_East_08_boss_golem_rest', 'Bonetown_boss',
        'City_Lace_cutscene', 'Cog_Dancers_boss', 'Greymoor_05_boss',
        'Greymoor_08_boss', 'Greymoor_08_caravan', 'Greymoor_08_mapper',
        'Hang_04_boss', 'Ward_02_boss'
      ];
      for (var _as = 0; _as < AUDITED_ADDITIVE_SCENES.length; _as++) {
        state.knownAdditiveScenes[AUDITED_ADDITIVE_SCENES[_as]] = true;
      }
      var SUBSCENE_SUFFIXES = [
        '_boss_defeated', '_boss', '_preload', '_bellway', '_mapper',
        '_boss_golem', '_boss_golem_rest', '_boss_beastfly', '_additive',
        '_pre', '_caravan', '_festival'
      ];
      function isKnownAdditiveScene(name) {
        if (!name) return false;
        if (state.knownAdditiveScenes[name]) return true;
        var lower = name.toLowerCase();
        for (var si = 0; si < SUBSCENE_SUFFIXES.length; si++) {
          var sfx = SUBSCENE_SUFFIXES[si];
          if (lower.length > sfx.length && lower.slice(-sfx.length) === sfx) return true;
        }
        return false;
      }
      function readSalcList(b) {
        if (!isValidHeapPtr(b, SALC_TYPEINFO_ADDR, 4)) return null;
        var ti = readU32(b, SALC_TYPEINFO_ADDR);
        if (!isValidHeapPtr(b, ti, 96)) return null;
        var sf = readU32(b, ti + 92);
        if (!isValidHeapPtr(b, sf, 8)) return null;
        var lp = readU32(b, sf);
        if (!isValidHeapPtr(b, lp, 20)) return null;
        var arr = readU32(b, lp + 8);
        var cnt = readU32(b, lp + 12) | 0;
        if (cnt < 0 || cnt > 256 || !isValidHeapPtr(b, arr, 16 + cnt * 4)) return null;
        return { lp: lp, arr: arr, cnt: cnt };
      }
      function recordSalcNames(b, item) {
        if (!isValidHeapPtr(b, item, 56)) return '';
        var dv = new DataView(b);
        var n1 = readManagedString919(b, dv, readU32(b, item + 16));
        var n2 = readManagedString919(b, dv, readU32(b, item + 20));
        if (n1) state.knownAdditiveScenes[n1] = true;
        if (n2) state.knownAdditiveScenes[n2] = true;
        var loadAlt = new Uint8Array(b)[item + 50] | 0;
        return loadAlt ? n2 : n1;
      }
      function getItemSceneHandle(item) {
        try {
          var getGo = table.get(28128);
          var getGoScene = table.get(118200);
          if (typeof getGo !== 'function' || typeof getGoScene !== 'function') return 0;
          var goPtr = getGo(item, 0) >>> 0;
          var b = getMemoryBuffer(mod);
          if (!goPtr || !isValidHeapPtr(b, goPtr, 12) || readU32(b, goPtr + 8) === 0) return 0;
          return getGoScene(goPtr, 0) >>> 0;
        } catch (_) { return 0; }
      }
      function sweepOrphanedAdditiveScenes(reason) {
        if (!isLiveWasmRuntime(mod, table)) return;
        try {
          var getCount = table.get(118913);
          var getActive = table.get(118915);
          var getAt = table.get(118917);
          var getName = table.get(118878);
          var getIsLoaded = table.get(118879);
          var unloadAsync = table.get(118920);
          if (typeof getCount !== 'function' || typeof getActive !== 'function' ||
              typeof getAt !== 'function' || typeof getName !== 'function' ||
              typeof getIsLoaded !== 'function' || typeof unloadAsync !== 'function') return;
          var scCount = getCount(0) | 0;
          if (scCount <= 1 || scCount > 32) return;
          var activeH = getActive(0) >>> 0;
          if (!activeH) return;
          var actNamePtr = getName(activeH, 0) >>> 0;
          var b = getMemoryBuffer(mod);
          if (!b) return;
          var activeName = readManagedString919(b, new DataView(b), actNamePtr);
          if (!activeName) return;
          var allowed = Object.create(null);
          allowed[activeName] = true;
          var salc = readSalcList(b);
          if (salc) {
            for (var i = 0; i < salc.cnt; i++) {
              b = getMemoryBuffer(mod);
              if (!b) break;
              var item = readU32(b, salc.arr + 16 + i * 4);
              if (!isValidHeapPtr(b, item, 72)) continue;
              recordSalcNames(b, item);
              if (readU32(b, item + 8) === 0) continue;
              var ownerH = getItemSceneHandle(item);
              b = getMemoryBuffer(mod);
              if (!b) break;
              if (ownerH === activeH) {
                var dv = new DataView(b);
                var n1 = readManagedString919(b, dv, readU32(b, item + 16));
                var n2 = readManagedString919(b, dv, readU32(b, item + 20));
                if (n1) allowed[n1] = true;
                if (n2) allowed[n2] = true;
              }
            }
          }
          for (var sIdx = scCount - 1; sIdx >= 0; sIdx--) {
            var h = getAt(sIdx, 0) >>> 0;
            if (!h || h === activeH) continue;
            if ((getIsLoaded(h, 0) | 0) === 0) continue;
            var sNamePtr = getName(h, 0) >>> 0;
            b = getMemoryBuffer(mod);
            if (!b) break;
            var sName = readManagedString919(b, new DataView(b), sNamePtr);
            if (!sName || PROTECTED_SCENES[sName] || allowed[sName]) continue;
            /* Only sweep scenes confirmed to belong to SceneAdditiveLoadConditional (never unrelated lore scenes). */
            if (!isKnownAdditiveScene(sName)) continue;
            unloadAsync(h, 0, 0);
            if (state.orphanScenesUnloaded.length < 32) {
              state.orphanScenesUnloaded.push({
                reason: reason, active: activeName, unloaded: sName, handle: h, at: Date.now()
              });
            }
          }
        } catch (e) {
          recordError('orphanSweep(' + reason + '): ' + (e && e.message ? e.message : String(e)));
        }
      }
      hook(SLOT_SCENELOAD_BEGINROUTINE_MOVENEXT, function (orig) {
        return function (a0, a1) {
          state.beginRoutineMoveNextCalls++;
          var c = a0 >>> 0, b = getMemoryBuffer(mod);
          if (isValidHeapPtr(b, c, 24) && (readU32(b, c + 8) | 0) === 0) {
            state.currentTransitionActivated = false;
          }
          var s = isValidHeapPtr(b, c, 24) ? readU32(b, c + 16) : 0;
          var res = orig(a0, a1);
          if (res === 0) {
            restorePhysics2d1005('BeginRoutine_Complete');
            state.currentTransitionActivated = true;
            b = getMemoryBuffer(mod);
            if (isValidHeapPtr(b, c, 24)) {
              if (!s) s = readU32(b, c + 16);
              if (isValidHeapPtr(b, s, 24)) {
                handleTransitionComplete(mod, table, s, PHASE_COMPLETE, 'BeginRoutine_MoveNext_62658');
              }
            }
            sweepOrphanedAdditiveScenes('BeginRoutine_Complete');
            if (state.pendingAdditiveCleanup.length > 0) {
              state.pendingAdditiveCleanup.length = 0;
              setTimeout(function () { sweepOrphanedAdditiveScenes('Delayed_500ms'); }, 500);
              setTimeout(function () { sweepOrphanedAdditiveScenes('Delayed_1500ms'); }, 1500);
            }
          }
          return res;
        };
      });

      hook(SLOT_BEGIN_SCENE_TRANSITION_MOVENEXT, function (orig) {
        return function (a0, a1) {
          state.beginSceneTransitionMoveNextCalls++;
          var c = a0 >>> 0, b = getMemoryBuffer(mod);
          if (isValidHeapPtr(b, c, 32)) {
            var st = readU32(b, c + 8) | 0;
            var g = readU32(b, c + 16);
            if (isValidHeapPtr(b, g, GM_OFFSET_NEXT_SCENE_LOAD + 4)) {
              state.gmPtr = g;
              if (st === 0) {
                state.currentTransitionActivated = false;
                var outgoing = mockLastSceneLoad(mod, table, b, g);
                if (outgoing &&
                    (hasAbiHandle(b, outgoing) || hasC64Handle(b, outgoing, mod, table))) {
                  state.pendingOutgoingSceneLoad = outgoing;
                  if (!state.activeSceneLoadPtr) state.activeSceneLoadPtr = outgoing;
                }
              }
            }
            if (st === 0) {
              try { tryGateSaveBridge919(mod, c); } catch (_) {}
              try {
                if (state.idleWarmTimer1016) { clearTimeout(state.idleWarmTimer1016); state.idleWarmTimer1016 = null; }
                var infoPtr1016 = readU32(b, c + 20);
                if (isValidHeapPtr(b, infoPtr1016, 20)) {
                  var isFirst1016 = new Uint8Array(b)[infoPtr1016 + 8] !== 0;
                  var tgtSc1016 = readManagedString919(b, new DataView(b), readU32(b, infoPtr1016 + 12));
                  if (tgtSc1016) {
                    if (mod && typeof mod.__ssWarmRoomAsync === 'function') {
                      var q1016 = mod.__ssWarmRoomAsync(tgtSc1016) | 0;
                      if (q1016 > 0 && root.__ssStage1016) {
                        root.__ssStage1016.asyncWarms++;
                        root.__ssStage1016.asyncWarmPagesQueued += q1016;
                      }
                    }
                    if (!isFirst1016 && mod && typeof mod.__ssBeginRoomTrace === 'function') {
                      mod.__ssBeginRoomTrace(tgtSc1016);
                    }
                  }
                }
              } catch (_) {}
            }
          }
          return orig(a0, a1);
        };
      });

      var gmSceneWidthOff1019 = -2, gmSceneHeightOff1019 = -2, tmWidthOff1019 = -2, tmHeightOff1019 = -2;
      function findFieldOffsetOnKlass1019(b, kl, fieldName) {
        if (!b || !kl || !isValidHeapPtr(b, kl, 128)) return -1;
        var cur = kl >>> 0;
        var strides = [20, 24, 16, 28, 32];
        for (var hop = 0; hop < 4 && cur && isValidHeapPtr(b, cur, 128); hop++) {
          var arr = readU32(b, (cur + 64) >>> 0);
          if (arr && isValidHeapPtr(b, arr, 64) && readU32(b, (arr + 8) >>> 0) === cur &&
              readCStr1007(b, readU32(b, arr)) !== '') {
            var stride = 0;
            for (var si = 0; si < strides.length; si++) {
              var st = strides[si];
              if (isValidHeapPtr(b, (arr + st) >>> 0, 16) && readU32(b, (arr + st + 8) >>> 0) === cur) {
                stride = st;
                break;
              }
            }
            if (!stride) stride = 20;
            for (var i = 0; i < 600; i++) {
              var fp = (arr + i * stride) >>> 0;
              if (!isValidHeapPtr(b, fp, 16) || readU32(b, (fp + 8) >>> 0) !== cur) break;
              if (readCStr1007(b, readU32(b, fp)) === fieldName) {
                return readU32(b, (fp + 12) >>> 0) | 0;
              }
            }
          }
          cur = readU32(b, (cur + 44) >>> 0);
        }
        return -1;
      }

      function syncIncomingSceneRefs1012(gmPtr) {
        var g = gmPtr >>> 0;
        if (!g || !isLiveWasmRuntime(mod, table)) return;
        var b = getMemoryBuffer(mod);
        if (!isValidHeapPtr(b, g, 360)) return;
        if (!mod || !mod.asm || typeof mod.asm.dl !== 'function' ||
            typeof mod.asm.fl !== 'function' || typeof mod.asm.el !== 'function') return;
        var getActiveSc = table.get(118915); // SceneManager::GetActiveScene
        var getRootGos = table.get(118892);  // Scene::GetRootGameObjects
        var getCompCnt = table.get(118161);  // GameObject::GetComponentCount
        var getCompAt = table.get(118163);   // GameObject::GetComponentAtIndex
        var getGoTf = table.get(29799);      // GameObject::get_transform
        var getChildCnt = table.get(35908);  // Transform::get_childCount
        var getChild = table.get(35909);     // Transform::GetChild
        var compGetGo = table.get(28128);    // Component::get_gameObject
        var updateScName = table.get(52852); // GameManager::UpdateSceneName
        var incVer = table.get(50171);       // CustomSceneManager::IncrementVersion
        if (typeof getActiveSc !== 'function' || typeof getRootGos !== 'function' ||
            typeof getCompCnt !== 'function' || typeof getCompAt !== 'function' ||
            typeof getGoTf !== 'function' || typeof getChildCnt !== 'function' ||
            typeof getChild !== 'function' || typeof compGetGo !== 'function' ||
            typeof updateScName !== 'function') return;
        try {
          new Uint8Array(b)[(g + 200) >>> 0] = 0; // forceCurrentSceneMemory = false
          var activeSc = getActiveSc(0) >>> 0;
          var foundSm = 0, foundTm = 0;
          if (activeSc) {
            var arrPtr = 0;
            var sp = mod.asm.dl();
            try {
              var sPtr = mod.asm.fl(16) >>> 0;
              b = getMemoryBuffer(mod);
              if (isValidHeapPtr(b, sPtr, 4)) {
                writeU32(b, sPtr, activeSc);
                arrPtr = getRootGos(sPtr | 0, 0) >>> 0;
              }
            } finally {
              mod.asm.el(sp);
            }
            b = getMemoryBuffer(mod);
            if (arrPtr && isValidHeapPtr(b, arrPtr, 16)) {
              var rootLen = readU32(b, arrPtr + 12) | 0;
              if (rootLen > 0 && rootLen <= 8192 && isValidHeapPtr(b, arrPtr, 16 + rootLen * 4)) {
                var roots = [];
                for (var ri = 0; ri < rootLen; ri++) {
                  var rgo = readU32(b, arrPtr + 16 + ri * 4);
                  if (rgo) roots.push(rgo);
                }
                function scanCompsInGo1019(go) {
                  var bCur = getMemoryBuffer(mod);
                  if (!isValidHeapPtr(bCur, go, 12) || readU32(bCur, go + 8) === 0) return;
                  var cnt = getCompCnt(go | 0, 0) | 0;
                  if (cnt > 64) cnt = 64;
                  for (var ci = 0; ci < cnt; ci++) {
                    var comp = getCompAt(go | 0, ci | 0, 0) >>> 0;
                    if (!comp) continue;
                    bCur = getMemoryBuffer(mod);
                    if (!isValidHeapPtr(bCur, comp, 12) || readU32(bCur, comp + 8) === 0) continue;
                    var kl = readU32(bCur, comp);
                    if (kl && isValidHeapPtr(bCur, kl, 12)) {
                      var nm = readCStr1007(bCur, readU32(bCur, kl + 8));
                      if (!foundSm && nm === 'CustomSceneManager') foundSm = comp;
                      else if (!foundTm && nm === 'tk2dTileMap') foundTm = comp;
                      if (foundSm && foundTm) return;
                    }
                  }
                }
                for (var r1 = 0; r1 < roots.length && (!foundSm || !foundTm); r1++) {
                  scanCompsInGo1019(roots[r1]);
                }
                if (!foundSm) {
                  var queue = roots.slice(), qi = 0, visited = 0;
                  while (qi < queue.length && visited < 4096 && !foundSm) {
                    var curGo = queue[qi++] >>> 0;
                    visited++;
                    if (visited > roots.length) {
                      scanCompsInGo1019(curGo);
                      if (foundSm) break;
                    }
                    var tf = getGoTf(curGo | 0, 0) >>> 0;
                    if (!tf) continue;
                    var cc = getChildCnt(tf | 0, 0) | 0;
                    if (cc > 512) cc = 512;
                    for (var c2 = 0; c2 < cc; c2++) {
                      var ctf = getChild(tf | 0, c2 | 0, 0) >>> 0;
                      if (!ctf) continue;
                      var cgo = compGetGo(ctf | 0, 0) >>> 0;
                      if (cgo) queue.push(cgo);
                    }
                  }
                }
              }
            }
          }
          b = getMemoryBuffer(mod);
          if (isValidHeapPtr(b, g, 368)) {
            writeU32(b, (g + 352) >>> 0, foundSm >>> 0);
            if (foundTm && isValidHeapPtr(b, foundTm, 16)) {
              writeU32(b, (g + 360) >>> 0, foundTm >>> 0);
              var gmKl = readU32(b, g), tmKl = readU32(b, foundTm);
              if (gmSceneWidthOff1019 === -2) gmSceneWidthOff1019 = findFieldOffsetOnKlass1019(b, gmKl, 'sceneWidth');
              if (gmSceneHeightOff1019 === -2) gmSceneHeightOff1019 = findFieldOffsetOnKlass1019(b, gmKl, 'sceneHeight');
              if (tmWidthOff1019 === -2) tmWidthOff1019 = findFieldOffsetOnKlass1019(b, tmKl, 'width');
              if (tmHeightOff1019 === -2) tmHeightOff1019 = findFieldOffsetOnKlass1019(b, tmKl, 'height');
              if (tmWidthOff1019 > 0 && tmHeightOff1019 > 0 &&
                  gmSceneWidthOff1019 > 0 && gmSceneHeightOff1019 > 0 &&
                  isValidHeapPtr(b, foundTm, Math.max(tmWidthOff1019, tmHeightOff1019) + 4) &&
                  isValidHeapPtr(b, g, Math.max(gmSceneWidthOff1019, gmSceneHeightOff1019) + 4)) {
                var tw = readU32(b, (foundTm + tmWidthOff1019) >>> 0) | 0;
                var th = readU32(b, (foundTm + tmHeightOff1019) >>> 0) | 0;
                if (tw > 0 && th > 0 && tw < 100000 && th < 100000) {
                  var dv = new DataView(b);
                  dv.setFloat32((g + gmSceneWidthOff1019) >>> 0, tw, true);
                  dv.setFloat32((g + gmSceneHeightOff1019) >>> 0, th, true);
                }
              }
              state.sceneRefSyncFoundTm = (state.sceneRefSyncFoundTm || 0) + 1;
            }
          }
          updateScName(g | 0, 0);
          if (foundSm && typeof incVer === 'function') incVer(0);
          state.sceneRefSyncs1012 = (state.sceneRefSyncs1012 || 0) + 1;
          if (foundSm) state.sceneRefSyncFoundSm = (state.sceneRefSyncFoundSm || 0) + 1;
        } catch (se) {
          recordError('syncIncomingSceneRefs1012: ' + (se && se.message ? se.message : String(se)));
        }
      }

      hook(SLOT_ACTIVATION_COMPLETE_ACTION, function (orig) {
        return function (a0, a1) {
          state.activationCompleteCalls++;
          state.currentTransitionActivated = true;
          var c = a0 >>> 0, b = getMemoryBuffer(mod);
          if (isValidHeapPtr(b, c, 28)) {
            var outgoing = readU32(b, c + 16), g = readU32(b, c + 24);
            if (isValidHeapPtr(b, g, GM_OFFSET_NEXT_SCENE_LOAD + 4)) state.gmPtr = g;
            if (outgoing &&
                (hasAbiHandle(b, outgoing) || hasC64Handle(b, outgoing, mod, table))) {
              state.pendingOutgoingSceneLoad = outgoing;
            }
          }
          var actRes1005 = orig(a0, a1);
          syncIncomingSceneRefs1012(state.gmPtr);
          if (phys1005.paused) {
            var unl1005 = scanScenes1005(true);
            var uKeys = Object.keys(unl1005.found);
            for (var ui = 0; ui < uKeys.length; ui++) {
              if (phys1005.preActivateScenes[uKeys[ui]] && !phys1005.trackedOutgoingScenes[uKeys[ui]]) {
                phys1005.trackedOutgoingScenes[uKeys[ui]] = true;
                phys1005.trackedCount++;
              }
            }
            phys1005.activationComplete = true;
            if (phys1005.trackedCount <= 0) {
              restorePhysics2d1005('ActivationComplete_noUnload');
            }
          }
          return actRes1005;
        };
      });

      hook(SLOT_RETURN_TO_MAIN_MENU_MOVENEXT, function (orig) {
        return function (a0, a1) {
          state.returnToMainMenuCalls++;
          var b = getMemoryBuffer(mod), g = state.gmPtr >>> 0;
          if (isValidHeapPtr(b, a0 >>> 0, 24)) {
            var cg = readU32(b, (a0 >>> 0) + 16);
            if (isValidHeapPtr(b, cg, GM_OFFSET_NEXT_SCENE_LOAD + 4)) {
              g = cg;
              state.gmPtr = cg;
            }
          }
          var res = orig(a0, a1);
          if ((res | 0) === 0) {
            restorePhysics2d1005('ReturnToMainMenu_53156');
            handleQuitToMenu(mod, table, g, 'quit:ReturnToMainMenu_MoveNext_53156', false);
          }
          return res;
        };
      });

      hook(SLOT_RETURN_TO_MAIN_MENU, function (orig) {
        return function (a0, a1, a2, a3, a4, a5) {
          state.returnToMainMenuCalls++;
          var g = a0 >>> 0, b = getMemoryBuffer(mod);
          if (isValidHeapPtr(b, g, GM_OFFSET_NEXT_SCENE_LOAD + 4)) state.gmPtr = g;
          return orig(a0, a1, a2, a3, a4, a5);
        };
      });

      hook(SLOT_QUIT_TO_MENU_MOVENEXT, function (orig) {
        return function (a0, a1) {
          var res = orig(a0, a1);
          if ((res | 0) === 0) {
            restorePhysics2d1005('QuitToMenu_61519');
            handleQuitToMenu(mod, table, state.gmPtr, 'quit:QuitToMenu_61519', true);
          }
          return res;
        };
      });

      function makeSetLoadedWrapper(label) {
        return function (orig) {
          return function (a0, a1, a2, a3) {
            state.setLoadedGameDataCalls++;
            var g = a0 >>> 0, b = getMemoryBuffer(mod);
            if (isValidHeapPtr(b, g, GM_OFFSET_NEXT_SCENE_LOAD + 4)) {
              state.gmPtr = g;
              handleQuitToMenu(mod, table, g, 'quit:SetLoadedGameData_' + label, true);
            }
            return orig(a0, a1, a2, a3);
          };
        };
      }
      hook(SLOT_SET_LOADED_GAME_DATA_A, makeSetLoadedWrapper('52891'));
      hook(SLOT_SET_LOADED_GAME_DATA_B, makeSetLoadedWrapper('38927'));

      hook(SLOT_TIME_PASSES_CHECK, function (orig) {
        return function (a0, a1) {
          state.timePassesCheckCalls++;
          return orig(a0, a1);
        };
      });

      hook(SLOT_UNLOAD_SCENE_ASYNC, function (orig) {
        return function (a0, a1, a2, a3) {
          state.trackedReleaseCalls++;
          return orig(a0, a1, a2, a3);
        };
      });

      hook(SLOT_ON_SCENE_UNLOADED, function (orig) {
        return function (a0, a1, a2) {
          state.trackedReleaseCalls++;
          state.onSceneUnloadedCalls++;
          if (config.enableGuardA && state.activeSceneLoadPtr !== 0 &&
              state.pendingOutgoingSceneLoad === 0) {
            var b = getMemoryBuffer(mod);
            var curNext = isLiveWasmRuntime(mod, table) ? nextSceneLoad(b, state.gmPtr) : 0;
            var curLast = mockLastSceneLoad(mod, table, b, state.gmPtr);
            if (state.activeSceneLoadPtr !== curNext && state.activeSceneLoadPtr !== curLast) {
              state.pendingOutgoingSceneLoad = state.activeSceneLoadPtr;
            }
          }
          var unlRes1005 = orig(a0, a1, a2);
          checkSceneUnloadedPhysics2d1005(a1 >>> 0);
          return unlRes1005;
        };
      });

      function tracked(orig) {
        return function () {
          state.trackedReleaseCalls++;
          return orig.apply(null, arguments);
        };
      }
      [
        SLOT_RM_REMOVE_OP, SLOT_RM_RELEASE, SLOT_ASYNC_HANDLE_RELEASE,
        SLOT_ADDRESSABLES_RELEASE, SLOT_PROVIDER_PROVIDE, SLOT_PROVIDER_RELEASE,
        SLOT_PROVIDER_RELEASE_B0, SLOT_RES_COMPLETE_LOAD, SLOT_RES_WEBREQ_COMPLETE,
        SLOT_RES_UNLOAD, SLOT_LOC_ID_A, SLOT_LOC_ID_B
      ].forEach(function (slot) { hook(slot, tracked); });

      hook(SLOT_GET_RM, function (orig) {
        return function (a0) {
          state.getRmCalls++;
          return orig(a0);
        };
      });

      hook(SLOT_NEW_CAMERA_NOISE, function (orig) {
        return function (a0, a1) {
          if (config.enableGuardC_ClampCameraNoise) {
            var n = a0 >>> 0, b = getMemoryBuffer(mod);
            if (isValidHeapPtr(b, n, 88)) {
              var w = readU32(b, n + NEW_CAMERA_NOISE_OFFSET_WIDTH);
              var h = readU32(b, n + NEW_CAMERA_NOISE_OFFSET_HEIGHT);
              var size = (config.cameraNoisePlaceholderSize || 4) >>> 0;
              if (w > 16 || h > 16) {
                writeU32(b, n + NEW_CAMERA_NOISE_OFFSET_WIDTH, size);
                writeU32(b, n + NEW_CAMERA_NOISE_OFFSET_HEIGHT, size);
                state.cameraNoiseClampedCount++;
              }
            }
          }
          return orig(a0, a1);
        };
      });

      hook(SLOT_SAVE_GAME, function (orig) {
        return function (a0, a1, a2, a3, a4, a5) {
          state.saveGameCalls++;
          if (config.enableGuardD_PreSaveRelease && state.pendingOutgoingSceneLoad !== 0) {
            var g = a0 >>> 0, b = getMemoryBuffer(mod);
            if (isValidHeapPtr(b, g, GM_OFFSET_NEXT_SCENE_LOAD + 4)) state.gmPtr = g;
            var liveSave = isLiveWasmRuntime(mod, table);
            var curNext = liveSave ? nextSceneLoad(b, state.gmPtr) : 0;
            var curLast = mockLastSceneLoad(mod, table, b, state.gmPtr);
            var canSaveRel = (!liveSave || state.currentTransitionActivated) &&
              state.pendingOutgoingSceneLoad !== curNext &&
              state.pendingOutgoingSceneLoad !== curLast;
            if (canSaveRel && !releaseInProgress) {
              var pending = state.pendingOutgoingSceneLoad >>> 0;
              state.pendingOutgoingSceneLoad = 0;
              releaseSceneLoadHandle(mod, table, pending, 'presave:pendingOutgoing_52884');
            }
          }
          return orig(a0, a1, a2, a3, a4, a5);
        };
      });

      function armInFlightSalcItem(b, item) {
        if (!isValidHeapPtr(b, item, 72)) return false;
        if (readU32(b, item + 8) === 0) return false;
        var sn = recordSalcNames(b, item);
        var u8 = new Uint8Array(b);
        var loaded = u8[item + ADDITIVE_OFFSET_SCENE_LOADED] | 0;
        var hasValue = u8[item + ADDITIVE_OFFSET_LOAD_OP_HAS_VALUE] | 0;
        var h0 = readU32(b, item + ADDITIVE_OFFSET_LOAD_OP_HANDLE);
        if (loaded === 0 && hasValue !== 0 && h0 !== 0) {
          u8[item + ADDITIVE_OFFSET_SCENE_LOADED] = 1;
          state.additiveInFlightUnloadedCount++;
          if (sn && state.pendingAdditiveCleanup.length < 16) {
            state.pendingAdditiveCleanup.push(sn);
          }
          return true;
        }
        return false;
      }
      /* 62467 = instance Unload(): a0 = sret Nullable<AsyncOperationHandle>, a1 = this (SALC*) */
      hook(SLOT_ADDITIVE_UNLOAD_A, function (orig) {
        return function (a0, a1, a2) {
          state.additiveUnloadCalls++;
          if (config.enableGuardC_AdditiveInFlightUnload !== false) {
            var b = getMemoryBuffer(mod);
            if (b) armInFlightSalcItem(b, a1 >>> 0);
          }
          return orig(a0, a1, a2);
        };
      });
      /* 30931 = static Unload(Scene owningScene, List storeOps): a0 = sceneHandle, a1 = List* (NOT SALC!) */
      hook(SLOT_ADDITIVE_UNLOAD_B, function (orig) {
        return function (a0, a1, a2) {
          state.additiveUnloadCalls++;
          if (config.enableGuardC_AdditiveInFlightUnload !== false && isLiveWasmRuntime(mod, table)) {
            try {
              var owningH = a0 >>> 0;
              var b = getMemoryBuffer(mod);
              var salc = b ? readSalcList(b) : null;
              if (salc && salc.cnt > 0) {
                var writeIdx = 0;
                var salcToIsolate1007 = null;
                for (var i = 0; i < salc.cnt; i++) {
                  b = getMemoryBuffer(mod);
                  if (!b) break;
                  var item = readU32(b, salc.arr + 16 + i * 4);
                  if (isValidHeapPtr(b, item, 72)) recordSalcNames(b, item);
                  if (!isValidHeapPtr(b, item, 72) || readU32(b, item + 8) === 0) {
                    state.destroyedAdditivePruned++;
                    continue;
                  }
                  if (writeIdx !== i) writeU32(b, salc.arr + 16 + writeIdx * 4, item);
                  writeIdx++;
                  var itemSceneH = getItemSceneHandle(item);
                  b = getMemoryBuffer(mod);
                  if (b && (itemSceneH === owningH || itemSceneH === 0)) {
                    var sn1007 = normSceneName1005(recordSalcNames(b, item));
                    var loaded1007 = new Uint8Array(b)[item + ADDITIVE_OFFSET_SCENE_LOADED] | 0;
                    if (sn1007 && loaded1007 !== 0) {
                      salcToIsolate1007 = salcToIsolate1007 || Object.create(null);
                      salcToIsolate1007[sn1007] = true;
                    }
                    armInFlightSalcItem(b, item);
                  }
                }
                b = getMemoryBuffer(mod);
                if (b && writeIdx !== salc.cnt) {
                  for (var z = writeIdx; z < salc.cnt; z++) writeU32(b, salc.arr + 16 + z * 4, 0);
                  writeU32(b, salc.lp + 12, writeIdx);
                  writeU32(b, salc.lp + 16, (readU32(b, salc.lp + 16) + 1) >>> 0);
                }
                if (salcToIsolate1007) {
                  isolateOutgoingScenes1007('SALC_Unload', salcToIsolate1007, owningH);
                }
              }
            } catch (e) {
              recordError('additiveStatic30931: ' + (e && e.message ? e.message : String(e)));
            }
          }
          return orig(a0, a1, a2);
        };
      });

      if (!hooksOK || attempts !== 31 || jobs.length !== 31) {
        recordError('install: all 31 hooks were not prepared');
        return false;
      }

      var attempted = [];
      try {
        for (var j = 0; j < jobs.length; j++) {
          if (table.get(jobs[j].slot) !== jobs[j].before) {
            throw new Error('slot changed during preparation: ' + jobs[j].slot);
          }
        }
        for (var k = 0; k < jobs.length; k++) {
          attempted.push(jobs[k]);
          table.set(jobs[k].slot, jobs[k].after);
          if (table.get(jobs[k].slot) !== jobs[k].after) {
            throw new Error('table.set did not retain slot ' + jobs[k].slot);
          }
        }
      } catch (e) {
        recordError('install commit: ' + (e && e.message ? e.message : String(e)));
        var rollbackOK = true;
        for (var r = attempted.length - 1; r >= 0; r--) {
          try {
            table.set(attempted[r].slot, attempted[r].before);
            if (table.get(attempted[r].slot) !== attempted[r].before) rollbackOK = false;
          } catch (re) {
            rollbackOK = false;
            recordError('install rollback(' + attempted[r].slot + '): ' +
              (re && re.message ? re.message : String(re)));
          }
        }
        if (!rollbackOK) state.rollbackFailed = true;
        return false;
      }

      state.originals = {};
      state.wrappedSlots = {};
      state.hookedSlots = [];
      for (var n = 0; n < jobs.length; n++) {
        state.originals[jobs[n].slot] = jobs[n].before;
        state.wrappedSlots[jobs[n].slot] = true;
        state.hookedSlots.push(jobs[n].slot);
      }
      state.lastTable = table;
      state.lastModule = mod;
      state._sweepOrphans = sweepOrphanedAdditiveScenes;
      state.installed = state.hookedSlots.length === 31;
      if (state.installed) {
        state.installTimestamp = Date.now();
        if (isLiveWasmRuntime(mod, table)) {
          (function installStage1003LiveIndirectHooks() {
            var optJobs = [];
            function tryOptHook(slot, make) {
              try {
                if ((typeof table.length === 'number' && slot >= table.length) ||
                    typeof table.get(slot) !== 'function') return;
                if (wrapSlot886(table, slot, make, null, null, optJobs)) {
                  var j = optJobs[optJobs.length - 1];
                  table.set(j.slot, j.after);
                  if (table.get(j.slot) === j.after) {
                    state.optionalHooksInstalled.push(j.slot);
                    return true;
                  }
                }
              } catch (oe) {
                recordError('optHook(' + slot + '): ' + (oe && oe.message ? oe.message : String(oe)));
              }
              return false;
            }
            function isInSalcList(b, item) {
              var salc = readSalcList(b);
              if (!salc || salc.cnt <= 0) return false;
              for (var si = 0; si < salc.cnt; si++) {
                if (readU32(b, salc.arr + 16 + si * 4) === item) return true;
              }
              return false;
            }
            /* 62466: SceneAdditiveLoadConditional::OnDisable (direct=0; calls 62467 directly).
               Only arm in-flight loadOp if this item is STILL in _additiveSceneLoads
               (prevents double-unloading items already unloaded by static Unload 30931). */
            tryOptHook(62466, function (orig) {
              return function (a0, a1) {
                state.salcOnDisableCalls++;
                if (config.enableGuardC_AdditiveInFlightUnload !== false) {
                  var b = getMemoryBuffer(mod);
                  var ptr = a0 >>> 0;
                  if (b) {
                    if (isValidHeapPtr(b, ptr, 72)) recordSalcNames(b, ptr);
                    if (isInSalcList(b, ptr)) armInFlightSalcItem(b, ptr);
                  }
                }
                return orig(a0, a1);
              };
            });
            /* 62482: SceneAdditiveLoadConditional/<LoadRoutine>d__33::MoveNext (direct=0).
               Deterministically sweeps if additive load completes after owner left/destroyed. */
            tryOptHook(62482, function (orig) {
              return function (a0, a1) {
                state.salcLoadRoutineCalls++;
                var c = a0 >>> 0, b = getMemoryBuffer(mod);
                var owner = isValidHeapPtr(b, c, 20) ? readU32(b, c + 16) : 0;
                if (owner && isValidHeapPtr(b, owner, 72)) recordSalcNames(b, owner);
                var res = orig(a0, a1);
                if ((res | 0) === 0 && owner) {
                  b = getMemoryBuffer(mod);
                  var destroyed = !isValidHeapPtr(b, owner, 72) || readU32(b, owner + 8) === 0;
                  var mismatch = destroyed;
                  if (!mismatch) {
                    try {
                      var getActive = table.get(118915);
                      var actH = typeof getActive === 'function' ? (getActive(0) >>> 0) : 0;
                      var ownH = getItemSceneHandle(owner);
                      if (actH && ownH && ownH !== actH) mismatch = true;
                    } catch (_) {}
                  }
                  if (mismatch && !phys1005.paused) {
                    state.salcLateOrphanSweeps++;
                    sweepOrphanedAdditiveScenes('LoadRoutine_LateComplete');
                  }
                }
                return res;
              };
            });
            /* Scoped Application.get_platform icall override ONLY during InputHandler gamepad
               type detection so PS4/PS5/Switch/Xbox controllers work natively on WebGL. */
            var PLATFORM_ICALL_CACHE_ADDR = 11032780;
            var platformIcallWrapped = false;
            var gamepadPlatformScopeDepth = 0;
            function ensurePlatformIcallWrapped() {
              if (platformIcallWrapped) return true;
              try {
                var b = getMemoryBuffer(mod);
                if (!isValidHeapPtr(b, PLATFORM_ICALL_CACHE_ADDR, 4)) return false;
                var icallSlot = readU32(b, PLATFORM_ICALL_CACHE_ADDR);
                if (!icallSlot) {
                  var gp = table.get(114900);
                  if (typeof gp === 'function') gp(0);
                  b = getMemoryBuffer(mod);
                  icallSlot = isValidHeapPtr(b, PLATFORM_ICALL_CACHE_ADDR, 4)
                    ? readU32(b, PLATFORM_ICALL_CACHE_ADDR) : 0;
                }
                if (!icallSlot || (typeof table.length === 'number' && icallSlot >= table.length)) return false;
                var origIcall = table.get(icallSlot);
                if (typeof origIcall !== 'function') return false;
                /* sig () -> (i32) */
                var wasmBytes = new Uint8Array([
                  0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,
                  0x01, 0x05, 0x01, 0x60, 0x00, 0x01, 0x7f,
                  0x02, 0x07, 0x01, 0x01, 0x65, 0x01, 0x66, 0x00, 0x00,
                  0x03, 0x02, 0x01, 0x00,
                  0x07, 0x05, 0x01, 0x01, 0x74, 0x00, 0x01,
                  0x0a, 0x06, 0x01, 0x04, 0x00, 0x10, 0x00, 0x0b
                ]);
                var wrappedIcall = new WebAssembly.Instance(new WebAssembly.Module(wasmBytes), {
                  e: {
                    f: function () {
                      var realPlat = origIcall() | 0;
                      if (gamepadPlatformScopeDepth > 0 && realPlat === 17) {
                        state.gamepadPlatformScopeHits++;
                        return 2;
                      }
                      return realPlat;
                    }
                  }
                }).exports.t;
                table.set(icallSlot, wrappedIcall);
                if (table.get(icallSlot) === wrappedIcall) {
                  platformIcallWrapped = true;
                  state.optionalHooksInstalled.push(icallSlot);
                  return true;
                }
              } catch (pe) {
                recordError('platformIcall: ' + (pe && pe.message ? pe.message : String(pe)));
              }
              return false;
            }
            function makeScopedVoid3(orig) {
              return function (a0, a1, a2) {
                ensurePlatformIcallWrapped();
                gamepadPlatformScopeDepth++;
                try { return orig(a0, a1, a2); }
                finally { gamepadPlatformScopeDepth--; }
              };
            }
            function makeScoped2(orig) {
              return function (a0, a1) {
                ensurePlatformIcallWrapped();
                gamepadPlatformScopeDepth++;
                try { return orig(a0, a1); }
                finally { gamepadPlatformScopeDepth--; }
              };
            }
            tryOptHook(56207, makeScopedVoid3);
            tryOptHook(56208, makeScopedVoid3);
            tryOptHook(56195, makeScoped2);
            tryOptHook(66302, makeScoped2);

            /* Stage 1004-B: tk2d*Sprite HideFlags.DontSave (52 -> 20) + Awake overwrite-destroy
               mesh leak fix across all 8 direct=0 Awake/Build slots. Clearing bit 32
               (DontUnloadUnusedAsset) lets native Resources.UnloadUnusedAssets() reclaim orphaned
               quad meshes while never touching live or pooled sprites' meshes. */
            var meshFix1004 = (root.__ssTk2dMeshLeakFix1004 = root.__ssTk2dMeshLeakFix1004 || {
              installed: false,
              hookedSlots: [],
              awakePreDestroyed: 0,
              hideFlagsCleared: 0,
              errors: []
            });
            function clearDontUnloadMesh1004(meshPtr) {
              var mp = meshPtr >>> 0;
              if (!mp) return;
              var b = getMemoryBuffer(mod);
              if (!isValidHeapPtr(b, mp, 12)) return;
              if (readU32(b, (mp + 8) >>> 0) === 0) return;
              var setHf = table.get(118390); // Object::set_hideFlags(obj, flags, method)
              if (typeof setHf === 'function') {
                setHf(mp | 0, 20, 0); // DontSaveInEditor (4) | DontSaveInBuild (16), no DontUnloadUnusedAsset (32)
                meshFix1004.hideFlagsCleared++;
              }
            }
            function makeTk2dAwakeWrap1004(orig) {
              return function (thisPtr, methodInfo) {
                var uThis = thisPtr >>> 0;
                var prevMesh = 0;
                try {
                  var b0 = getMemoryBuffer(mod);
                  if (uThis && isValidHeapPtr(b0, (uThis + 96) >>> 0, 4)) {
                    prevMesh = readU32(b0, (uThis + 96) >>> 0);
                  }
                } catch (e0) {
                  if (meshFix1004.errors.length < 32) meshFix1004.errors.push('awakePre: ' + String(e0));
                }
                orig(thisPtr, methodInfo);
                try {
                  var b1 = getMemoryBuffer(mod);
                  if (uThis && isValidHeapPtr(b1, (uThis + 96) >>> 0, 4)) {
                    var newMesh = readU32(b1, (uThis + 96) >>> 0);
                    if (prevMesh && prevMesh !== newMesh && isValidHeapPtr(b1, prevMesh, 12) && readU32(b1, (prevMesh + 8) >>> 0) !== 0) {
                      var destroyFn = table.get(29784); // Object::Destroy(obj, method)
                      if (typeof destroyFn === 'function') {
                        destroyFn(prevMesh | 0, 0);
                        meshFix1004.awakePreDestroyed++;
                      }
                    }
                    clearDontUnloadMesh1004(newMesh);
                  }
                } catch (e1) {
                  if (meshFix1004.errors.length < 32) meshFix1004.errors.push('awakePost: ' + String(e1));
                }
              };
            }
            function makeTk2dBuildWrap1004(orig) {
              return function (thisPtr, methodInfo) {
                var uThis = thisPtr >>> 0;
                var prevMesh = 0;
                try {
                  var b0 = getMemoryBuffer(mod);
                  if (uThis && isValidHeapPtr(b0, (uThis + 96) >>> 0, 4)) {
                    prevMesh = readU32(b0, (uThis + 96) >>> 0);
                  }
                } catch (_) {}
                orig(thisPtr, methodInfo);
                try {
                  var b1 = getMemoryBuffer(mod);
                  if (uThis && isValidHeapPtr(b1, (uThis + 96) >>> 0, 4)) {
                    var newMesh = readU32(b1, (uThis + 96) >>> 0);
                    if (newMesh && newMesh !== prevMesh) {
                      clearDontUnloadMesh1004(newMesh);
                    }
                  }
                } catch (e1) {
                  if (meshFix1004.errors.length < 32) meshFix1004.errors.push('buildPost: ' + String(e1));
                }
              };
            }
            var tk2dAwakeSlots = [112389, 112334, 112368, 112667];
            var tk2dBuildSlots = [112394, 112338, 112375, 112670];
            for (var ti = 0; ti < tk2dAwakeSlots.length; ti++) {
              if (tryOptHook(tk2dAwakeSlots[ti], makeTk2dAwakeWrap1004)) meshFix1004.hookedSlots.push(tk2dAwakeSlots[ti]);
            }
            for (var tj = 0; tj < tk2dBuildSlots.length; tj++) {
              if (tryOptHook(tk2dBuildSlots[tj], makeTk2dBuildWrap1004)) meshFix1004.hookedSlots.push(tk2dBuildSlots[tj]);
            }
            meshFix1004.installed = meshFix1004.hookedSlots.length === 8;

            function forceFadeInstant1013(groupPtr, toAlpha) {
              var p = groupPtr >>> 0;
              if (!p) return false;
              var b = getMemoryBuffer(mod);
              if (!isValidHeapPtr(b, p, 12) || readU32(b, (p + 8) >>> 0) === 0) return false;
              var fadeToFn = table.get(35740); // NestedFadeGroupBase::FadeTo(this, toAlpha, time, delay, isRealtime, onEnd, method)
              var setAlphaFn = table.get(111543); // NestedFadeGroupBase::set_AlphaSelf(this, value, method)
              if (typeof fadeToFn === 'function') {
                fadeToFn(p | 0, toAlpha, 0, 0, 1, 0, 0);
              }
              if (typeof setAlphaFn === 'function') {
                setAlphaFn(p | 0, toAlpha, 0);
              }
              return true;
            }
            function resetToolMgrOverlays1013(mgrPtr, clearCrestGroup) {
              var m = mgrPtr >>> 0;
              if (!m) return 0;
              var b = getMemoryBuffer(mod);
              if (!isValidHeapPtr(b, m, 480) || readU32(b, (m + 8) >>> 0) === 0) return 0;
              var cleared = 0;
              var msgOffsets = [220, 260, 272]; // toolEquipMsg, crestEquipMsg, cursedEquipMsg
              for (var mi = 0; mi < msgOffsets.length; mi++) {
                var bm = getMemoryBuffer(mod);
                var msgPtr = readU32(bm, (m + msgOffsets[mi]) >>> 0);
                if (msgPtr && forceFadeInstant1013(msgPtr, 0)) cleared++;
              }
              var u8m = new Uint8Array(getMemoryBuffer(mod));
              u8m[(m + 472) >>> 0] = 0; // ShowingToolMsg
              u8m[(m + 473) >>> 0] = 0; // ShowingCrestMsg
              u8m[(m + 474) >>> 0] = 0; // ShowingCursedMsg
              if (clearCrestGroup) {
                var bc = getMemoryBuffer(mod);
                var crestGrp = readU32(bc, (m + 204) >>> 0); // crestGroup
                var toolGrp = readU32(bc, (m + 200) >>> 0);  // toolGroup
                if (crestGrp && forceFadeInstant1013(crestGrp, 0)) cleared++;
                if (toolGrp && forceFadeInstant1013(toolGrp, 1)) cleared++;
              }
              if (cleared > 0 && root.__ssStage1013) {
                root.__ssStage1013.toolOverlaysReset += cleared;
              }
              return cleared;
            }
            function resetCollectableOverlay1013(cmgrPtr) {
              var c = cmgrPtr >>> 0;
              if (!c) return 0;
              var b = getMemoryBuffer(mod);
              if (!isValidHeapPtr(b, c, 144) || readU32(b, (c + 8) >>> 0) === 0) return 0;
              var memMsg = readU32(b, (c + 100) >>> 0); // memoryUseMsg
              var cleared = (memMsg && forceFadeInstant1013(memMsg, 0)) ? 1 : 0;
              var u8c = new Uint8Array(getMemoryBuffer(mod));
              u8c[(c + 136) >>> 0] = 0; // ShowingMemoryUseMsg
              if (cleared > 0 && root.__ssStage1013) {
                root.__ssStage1013.collectableOverlaysReset += cleared;
              }
              return cleared;
            }

            /* Stage 1004-C: InventoryToolCrestList::<Awake>b__57_0 (slot 57380, direct=0)
               Crest-Switch-Close Guard mirroring crest-switch-guard.js: stops surviving switch/move/
               scroll coroutines, reverts unconfirmed crest selection instantly, clears queuedPaneEnded/
               switch flags, hides non-current crests, and fades crest group out on pane close. */
            var crestGuard1004 = (root.__ssCrestSwitchGuard1004 = root.__ssCrestSwitchGuard1004 || {
              installed: false,
              paneEndCalls: 0,
              teardownsApplied: 0,
              coroutinesStopped: 0,
              crestsReverted: 0,
              errors: []
            });
            if (tryOptHook(57380, function (orig) {
              return function (thisPtr, methodInfo) {
                var uThis = thisPtr >>> 0;
                var origCalled = false;
                crestGuard1004.paneEndCalls++;
                try {
                  var b = getMemoryBuffer(mod);
                  if (uThis && isValidHeapPtr(b, uThis, 296)) {
                    var u8 = new Uint8Array(b);
                    var wasSwitching = u8[(uThis + 284) >>> 0] !== 0;
                    var seqCo = readU32(b, (uThis + 232) >>> 0);
                    var moveCo = readU32(b, (uThis + 228) >>> 0);
                    var scrollCo = readU32(b, (uThis + 236) >>> 0);
                    var prevCrest = readU32(b, (uThis + 280) >>> 0);
                    var mgr = readU32(b, (uThis + 264) >>> 0);
                    var needsTeardown = wasSwitching || seqCo !== 0 || moveCo !== 0 || scrollCo !== 0 || prevCrest !== 0;
                    origCalled = true;
                    orig(thisPtr, methodInfo);
                    if (needsTeardown) {
                      crestGuard1004.teardownsApplied++;
                      var stopCoFn = table.get(30371); // MonoBehaviour::StopCoroutine(Coroutine)
                      var coOffsets = [232, 228, 236];
                      for (var ci = 0; ci < coOffsets.length; ci++) {
                        var bCur = getMemoryBuffer(mod);
                        var coPtr = readU32(bCur, (uThis + coOffsets[ci]) >>> 0);
                        if (coPtr) {
                          if (typeof stopCoFn === 'function') {
                            stopCoFn(uThis | 0, coPtr | 0, 0);
                            crestGuard1004.coroutinesStopped++;
                          }
                          writeU32(getMemoryBuffer(mod), (uThis + coOffsets[ci]) >>> 0, 0);
                        }
                      }
                      var bPre = getMemoryBuffer(mod);
                      var u8Pre = new Uint8Array(bPre);
                      writeU32(bPre, (uThis + 240) >>> 0, 0); // onScrollEnd = null
                      writeU32(bPre, (uThis + 280) >>> 0, 0); // previousEquippedCrest = null
                      u8Pre[(uThis + 284) >>> 0] = 0;         // isSwitchingCrests = false
                      u8Pre[(uThis + 272) >>> 0] = 0;         // queuedPaneEnded = false
                      u8Pre[(uThis + 273) >>> 0] = 0;         // isWaitingForApply = false
                      if (wasSwitching && prevCrest && isValidHeapPtr(bPre, prevCrest, 12) && readU32(bPre, (prevCrest + 8) >>> 0) !== 0) {
                        var setCrestFn = table.get(57365); // SetCurrentCrest(this, crest, doSave, isInstant, method)
                        if (typeof setCrestFn === 'function') {
                          setCrestFn(uThis | 0, prevCrest | 0, 0, 1, 0);
                          crestGuard1004.crestsReverted++;
                        }
                      }
                      var updEnabledFn = table.get(57367);     // UpdateEnabledCrests(this, isSwitching, method)
                      if (typeof updEnabledFn === 'function') updEnabledFn(uThis | 0, 0, 0);
                      var bPost = getMemoryBuffer(mod);
                      var leftArr = readU32(bPost, (uThis + 132) >>> 0);  // scrollLeftArrowGroup
                      var rightArr = readU32(bPost, (uThis + 140) >>> 0); // scrollRightArrowGroup
                      if (leftArr) forceFadeInstant1013(leftArr, 0);
                      if (rightArr) forceFadeInstant1013(rightArr, 0);
                      if (mgr) resetToolMgrOverlays1013(mgr, true);
                    }
                    var bArrow = getMemoryBuffer(mod);
                    var la = readU32(bArrow, (uThis + 132) >>> 0);
                    var ra = readU32(bArrow, (uThis + 140) >>> 0);
                    if (la) forceFadeInstant1013(la, 0);
                    if (ra) forceFadeInstant1013(ra, 0);
                    return;
                  }
                } catch (ce) {
                  if (crestGuard1004.errors.length < 32) crestGuard1004.errors.push(String(ce));
                }
                if (!origCalled) orig(thisPtr, methodInfo);
              };
            })) {
              crestGuard1004.installed = true;
            }

            /* Stage 1005-A: ScenePreloader/<LoadRoutine>d__13::MoveNext (slot 62714, direct=0).
               Short-circuits background scene preloading so Addressables never stalls on an
               overlapping preloaded scene handle (e.g. Flea Caravan Room_Caravan_Interior_Travel
               -> Greymoor_08). Matches FetchScenesBeforeFade=false fallback cleanly. */
            if (tryOptHook(62714, function () {
              return function () {
                stage1005.scenePreloaderShortCircuits++;
                return 0;
              };
            })) {
              stage1005.scenePreloaderInstalled = true;
            }

            /* Stage 1015: Re-align active CinematicPlayer / CinematicSequence quads and
               cinematic camera post-FX after BeginSceneTransition's CompleteAction/FinishAction
               moves mainCamera to (14.6, 8.5) (fixes Lost Lace Abyss_Cocoon -> Cinematic_Ending_E
               playing 390 units off-screen at y=397 with a pitch-black screen). */
            var stage1015 = (root.__ssStage1015 = root.__ssStage1015 || {
              installed: false,
              activePlayers: [],
              realigned: 0,
              cinematicEffectsReapplied: 0,
              hookedSlots: [],
              errors: []
            });
            stage1015.activePlayers = [];
            function trackCinematic1015(ptr, alignSlot) {
              var u = ptr >>> 0;
              if (!u) return;
              for (var ci = 0; ci < stage1015.activePlayers.length; ci++) {
                if (stage1015.activePlayers[ci].ptr === u) return;
              }
              stage1015.activePlayers.push({ ptr: u, alignSlot: alignSlot });
            }
            function untrackCinematic1015(ptr) {
              var u = ptr >>> 0;
              for (var ci = stage1015.activePlayers.length - 1; ci >= 0; ci--) {
                if (stage1015.activePlayers[ci].ptr === u) stage1015.activePlayers.splice(ci, 1);
              }
            }
            function realignCinematics1015(reason) {
              if (!stage1015.activePlayers.length) return;
              try {
                var getAspect = table.get(52290);
                var aspect = (typeof getAspect === 'function') ? Number(getAspect(0)) : (16 / 9);
                if (!Number.isFinite(aspect) || aspect <= 0) aspect = 16 / 9;
                var liveAny = false;
                for (var ci = stage1015.activePlayers.length - 1; ci >= 0; ci--) {
                  var ent = stage1015.activePlayers[ci];
                  var b = getMemoryBuffer(mod);
                  if (!ent.ptr || !isValidHeapPtr(b, ent.ptr, 16) || readU32(b, (ent.ptr + 8) >>> 0) === 0) {
                    stage1015.activePlayers.splice(ci, 1);
                    continue;
                  }
                  var alignFn = table.get(ent.alignSlot);
                  if (typeof alignFn === 'function') {
                    alignFn(ent.ptr | 0, aspect, 0);
                    stage1015.realigned++;
                    liveAny = true;
                  }
                }
                if (liveAny) {
                  var getGc = table.get(52516);
                  var getInCin = table.get(52519);
                  var onCinBegin = table.get(52533);
                  if (typeof getGc === 'function' && typeof getInCin === 'function' && typeof onCinBegin === 'function') {
                    var gcPtr = getGc(0) >>> 0;
                    var b2 = getMemoryBuffer(mod);
                    if (gcPtr && isValidHeapPtr(b2, gcPtr, 16) && readU32(b2, (gcPtr + 8) >>> 0) !== 0) {
                      if (getInCin(gcPtr | 0, 0) | 0) {
                        onCinBegin(gcPtr | 0, 0);
                        stage1015.cinematicEffectsReapplied++;
                      }
                    }
                  }
                }
              } catch (er) {
                if (stage1015.errors.length < 32) stage1015.errors.push(String(reason) + ': ' + String(er));
              }
            }
            if (tryOptHook(48283, function (orig) {
              return function (thisPtr, methodInfo) {
                orig(thisPtr, methodInfo);
                trackCinematic1015(thisPtr, 48290);
                onCinematicEnable1017(thisPtr);
              };
            })) stage1015.hookedSlots.push(48283);
            if (tryOptHook(48284, function (orig) {
              return function (thisPtr, methodInfo) {
                untrackCinematic1015(thisPtr);
                onCinematicDisable1017(thisPtr);
                orig(thisPtr, methodInfo);
              };
            })) stage1015.hookedSlots.push(48284);
            if (tryOptHook(48352, function (orig) {
              return function (thisPtr, methodInfo) {
                orig(thisPtr, methodInfo);
                trackCinematic1015(thisPtr, 48355);
              };
            })) stage1015.hookedSlots.push(48352);
            if (tryOptHook(48353, function (orig) {
              return function (thisPtr, methodInfo) {
                untrackCinematic1015(thisPtr);
                onSeqDisable1017(thisPtr);
                orig(thisPtr, methodInfo);
              };
            })) stage1015.hookedSlots.push(48353);
            stage1015.installed = stage1015.hookedSlots.length === 4;

            /* Stage 1017: Zero-Softlock Cinematics (Issue #22 Pinmaster + all 21 sibling cinematic scenes).
               Recovers CinematicPlayer & CinematicSequence cleanly on fatal video error or stall instead
               of trapping GameState.CUTSCENE behind pitch-black selfBlanker, ensures blanker reveal if
               frameReady lags, and avoids 1080p SetResolution spikes on scaled/ChromeOS canvases. */
            var stage1017 = (root.__ssStage1017 = root.__ssStage1017 || {
              installed: false,
              hookedSlots: [],
              recoveries: 0,
              seqRecoveries: 0,
              blankerFixes: 0,
              resSkips: 0,
              log: [],
              errors: []
            });
            var cpState1017 = new Map();
            var seqState1017 = new Map();
            var goSetActiveSlot1017 = -1;
            function resolveGoSetActive1017(goPtr) {
              if (goSetActiveSlot1017 > 0) return goSetActiveSlot1017;
              if (goSetActiveSlot1017 === -2) return 0;
              try {
                var b = getMemoryBuffer(mod);
                var kl = readU32(b, goPtr >>> 0);
                if (!kl || !isValidHeapPtr(b, kl, 128)) return 0;
                var u8 = new Uint8Array(b);
                var rdCStr = function (p) {
                  if (!p || p < 1024 || p >= b.byteLength) return '';
                  var s = '';
                  for (var k = 0; k < 48 && p + k < b.byteLength; k++) {
                    var ch = u8[p + k];
                    if (!ch) break;
                    s += String.fromCharCode(ch);
                  }
                  return s;
                };
                for (var off = 48; off <= 128; off += 4) {
                  var arr = readU32(b, (kl + off) >>> 0);
                  if (arr < 65536 || arr + 16 >= b.byteLength) continue;
                  var m0 = readU32(b, arr);
                  if (m0 < 65536 || m0 + 40 >= b.byteLength) continue;
                  for (var ko = 12; ko <= 16; ko += 4) {
                    if (readU32(b, (m0 + ko) >>> 0) === kl) {
                      var no = ko - 4;
                      for (var i = 0; i < 160; i++) {
                        var mi = readU32(b, (arr + i * 4) >>> 0);
                        if (mi < 65536 || mi + 36 >= b.byteLength || readU32(b, (mi + ko) >>> 0) !== kl) break;
                        if (rdCStr(readU32(b, (mi + no) >>> 0)) === 'SetActive') {
                          goSetActiveSlot1017 = readU32(b, mi);
                          return goSetActiveSlot1017;
                        }
                      }
                    }
                  }
                }
                goSetActiveSlot1017 = -2;
              } catch (_) {}
              return 0;
            }
            function hasPlayingHtmlVideo1017() {
              try {
                var vids = root.__ssActiveVideos;
                if (!vids) return false;
                var keys = Object.keys(vids);
                for (var i = 0; i < keys.length; i++) {
                  var v = vids[keys[i]];
                  if (v && !v.__ssDestroyed && !v.__ssFatalFailed && v.readyState >= 2 && !v.paused && Number(v.currentTime || 0) >= 0.25) {
                    return true;
                  }
                }
              } catch (_) {}
              return false;
            }
            function onCinematicEnable1017(ptr) {
              var u = ptr >>> 0;
              if (!u) return;
              cpState1017.set(u, {
                lastIdleFatalSeq: root.__ssVideoFatalSeq || 0,
                triggeredAt: 0,
                playingAt: 0,
                recovered: false,
                blankerFixed: false
              });
            }
            function onCinematicDisable1017(ptr) {
              cpState1017.delete(ptr >>> 0);
            }
            function onSeqDisable1017(ptr) {
              seqState1017.delete(ptr >>> 0);
            }
            function recoverCinematicPlayer1017(u, reason) {
              var b = getMemoryBuffer(mod);
              if (!isValidHeapPtr(b, u, 192)) return false;
              var u8 = new Uint8Array(b);
              writeU32(b, (u + 24) >>> 0, 0); // cinematicVideoPlayer = null
              u8[(u + 165) >>> 0] = 0;        // isWaitingToPlay = false
              u8[(u + 162) >>> 0] = 0;        // isWaiting = false
              var onNull = table.get(48296);  // CinematicPlayer::OnVideoBecameNull
              if (typeof onNull === 'function') {
                onNull(u | 0, 0);
                stage1017.recoveries++;
                var msg = 'cp_recover:' + reason + ' vt=' + readU32(b, (u + 88) >>> 0);
                if (stage1017.log.length < 24) stage1017.log.push(msg);
                try { console.warn('[ss-stage1017] ' + msg); } catch (_) {}
                try { if (typeof root.ssTrackEvent === 'function') root.ssTrackEvent('cinematic_recover', msg); } catch (_) {}
                return true;
              }
              return false;
            }
            if (tryOptHook(48287, function (orig) {
              return function (thisPtr, methodInfo) {
                orig(thisPtr, methodInfo);
                var u = thisPtr >>> 0;
                if (!u) return;
                try {
                  var b = getMemoryBuffer(mod);
                  if (!isValidHeapPtr(b, u, 192)) return;
                  var u8 = new Uint8Array(b);
                  var triggered = u8[(u + 160) >>> 0];
                  var loadingLevel = u8[(u + 161) >>> 0];
                  var playing = u8[(u + 184) >>> 0];
                  var finishRoutine = readU32(b, (u + 172) >>> 0);
                  var cvp = readU32(b, (u + 24) >>> 0);
                  var ent = cpState1017.get(u);
                  if (!ent) {
                    ent = { lastIdleFatalSeq: root.__ssVideoFatalSeq || 0, triggeredAt: 0, playingAt: 0, recovered: false, blankerFixed: false };
                    cpState1017.set(u, ent);
                  }
                  var now = performance.now();
                  if (!triggered) {
                    ent.lastIdleFatalSeq = root.__ssVideoFatalSeq || 0;
                    ent.triggeredAt = 0;
                    ent.playingAt = 0;
                    ent.recovered = false;
                    ent.blankerFixed = false;
                    return;
                  }
                  if (!ent.triggeredAt) ent.triggeredAt = now;
                  if (playing && !ent.playingAt) ent.playingAt = now;
                  if (loadingLevel || finishRoutine || ent.recovered) return;
                  var curFatalSeq = root.__ssVideoFatalSeq || 0;
                  var lastFatal = root.__ssVideoLastFatal || null;
                  if (cvp && !playing) {
                    if (curFatalSeq > ent.lastIdleFatalSeq && lastFatal && (now - lastFatal.at >= 350)) {
                      ent.recovered = true;
                      recoverCinematicPlayer1017(u, lastFatal.reason || 'video_fatal');
                      return;
                    }
                    if (now - ent.triggeredAt >= 14000) {
                      ent.recovered = true;
                      recoverCinematicPlayer1017(u, 'load_timeout_14s');
                      return;
                    }
                  } else if (cvp && playing && curFatalSeq > ent.lastIdleFatalSeq && lastFatal && (now - lastFatal.at >= 350)) {
                    ent.recovered = true;
                    recoverCinematicPlayer1017(u, lastFatal.reason || 'midplay_fatal');
                    return;
                  }
                  if (playing && !ent.blankerFixed && ent.playingAt && (now - ent.playingAt >= 1500) && hasPlayingHtmlVideo1017()) {
                    var rend = readU32(b, (u + 140) >>> 0);
                    var getRendEn = table.get(115814);
                    var setRendEn = table.get(115815);
                    if (rend && isValidHeapPtr(b, rend, 16) && readU32(b, (rend + 8) >>> 0) &&
                        typeof getRendEn === 'function' && typeof setRendEn === 'function' &&
                        (getRendEn(rend | 0, 0) | 0) === 0) {
                      setRendEn(rend | 0, 1, 0);
                      var blanker = readU32(b, (u + 36) >>> 0);
                      var compGetGo = table.get(28128);
                      if (blanker && isValidHeapPtr(b, blanker, 16) && readU32(b, (blanker + 8) >>> 0) && typeof compGetGo === 'function') {
                        var bGo = compGetGo(blanker | 0, 0) >>> 0;
                        var setActSlot = bGo ? resolveGoSetActive1017(bGo) : 0;
                        if (setActSlot && typeof table.get(setActSlot) === 'function') {
                          table.get(setActSlot)(bGo | 0, 0, 0);
                        }
                      }
                      ent.blankerFixed = true;
                      stage1017.blankerFixes++;
                      try { console.warn('[ss-stage1017] Forced blanker reveal after frameReady lag'); } catch (_) {}
                    }
                  }
                } catch (e17) {
                  if (stage1017.errors.length < 16) stage1017.errors.push('cpUpd:' + String(e17));
                }
              };
            })) stage1017.hookedSlots.push(48287);
            if (tryOptHook(48297, function (orig) {
              return function (thisPtr, methodInfo) {
                var isScaled = typeof root.__ssAppliedRenderScale === 'number' && root.__ssAppliedRenderScale < 0.99;
                var isCros = typeof navigator !== 'undefined' && /\bCrOS\b/i.test(navigator.userAgent || '');
                if (isScaled || isCros) {
                  try {
                    var applyVsync = table.get(48299);
                    if (typeof applyVsync === 'function') applyVsync(thisPtr | 0, 0);
                    stage1017.resSkips++;
                    return;
                  } catch (_) {}
                }
                orig(thisPtr, methodInfo);
              };
            })) stage1017.hookedSlots.push(48297);
            if (tryOptHook(48358, function (orig) {
              return function (thisPtr, methodInfo) {
                var u = thisPtr >>> 0;
                if (u) {
                  seqState1017.set(u, {
                    beganAt: performance.now(),
                    fatalSeqAtStart: root.__ssVideoFatalSeq || 0,
                    recovered: false
                  });
                }
                orig(thisPtr, methodInfo);
              };
            })) stage1017.hookedSlots.push(48358);
            if (tryOptHook(48354, function (orig) {
              return function (thisPtr, methodInfo) {
                orig(thisPtr, methodInfo);
                var u = thisPtr >>> 0;
                if (!u) return;
                var ent = seqState1017.get(u);
                if (!ent || ent.recovered) return;
                try {
                  var b = getMemoryBuffer(mod);
                  if (!isValidHeapPtr(b, u, 144)) return;
                  var u8 = new Uint8Array(b);
                  var isStarted = u8[(u + 122) >>> 0];
                  var didPlay = u8[(u + 132) >>> 0];
                  var isSkipped = u8[(u + 93) >>> 0];
                  var vp = readU32(b, (u + 128) >>> 0);
                  var delayLeft = new DataView(b).getFloat32((u + 124) >>> 0, true);
                  if (!isStarted || isSkipped || !vp) return;
                  if (delayLeft > 0) return;
                  var now = performance.now();
                  var curFatalSeq = root.__ssVideoFatalSeq || 0;
                  var lastFatal = root.__ssVideoLastFatal || null;
                  var fatalHit = (curFatalSeq > ent.fatalSeqAtStart) && lastFatal && (now - lastFatal.at >= 350);
                  var timedOut = !didPlay && (now - ent.beganAt >= 14000);
                  if (fatalHit || timedOut) {
                    ent.recovered = true;
                    u8[(u + 93) >>> 0] = 1; // isSkipped = true
                    var endFn = table.get(48356); // CinematicSequence::End
                    if (typeof endFn === 'function') {
                      endFn(u | 0, 0);
                      stage1017.seqRecoveries++;
                      var smsg = 'seq_recover:' + (fatalHit ? (lastFatal.reason || 'video_fatal') : 'load_timeout_14s');
                      if (stage1017.log.length < 24) stage1017.log.push(smsg);
                      try { console.warn('[ss-stage1017] ' + smsg); } catch (_) {}
                      try { if (typeof root.ssTrackEvent === 'function') root.ssTrackEvent('cinematic_recover', smsg); } catch (_) {}
                    }
                  }
                } catch (e17s) {
                  if (stage1017.errors.length < 16) stage1017.errors.push('seqUpd:' + String(e17s));
                }
              };
            })) stage1017.hookedSlots.push(48354);
            stage1017.installed = stage1017.hookedSlots.length === 4;

            /* Stage 1016: Idle off-main-thread pre-warming of adjacent rooms from active TransitionPoints */
            var tpTargetOff1016 = -1;
            function scheduleIdleNeighborWarm1016() {
              if (state.idleWarmTimer1016) { clearTimeout(state.idleWarmTimer1016); state.idleWarmTimer1016 = null; }
              var m16 = (typeof navigator !== 'undefined' && navigator.deviceMemory) || 0;
              var cr16 = typeof navigator !== 'undefined' && /CrOS/i.test(navigator.userAgent || '');
              if ((m16 && m16 <= 4) || (cr16 && m16 && m16 <= 8)) return;
              state.idleWarmTimer1016 = setTimeout(function () {
                state.idleWarmTimer1016 = null;
                try {
                  if (!isLiveWasmRuntime(mod, table)) return;
                  if (!mod || typeof mod.__ssWarmRoomAsync !== 'function' || !mod.__ssPagedCache) return;
                  var oom = (root.__ssOomMetrics && typeof root.__ssOomMetrics.latest === 'function')
                    ? root.__ssOomMetrics.latest() : null;
                  if (oom && Number.isFinite(oom.oomLeftPct) && oom.oomLeftPct < 48) return;
                  var engSt = (root.__ssEngineBridge && typeof root.__ssEngineBridge.getState === 'function')
                    ? root.__ssEngineBridge.getState() : null;
                  if (!engSt || engSt.gameState !== 4 || engSt.inMenu) return;
                  var getActive = table.get(118915), getRoots = table.get(118892);
                  var getCompCnt = table.get(118161), getCompAt = table.get(118163);
                  if (typeof getActive !== 'function' || typeof getRoots !== 'function' ||
                      typeof getCompCnt !== 'function' || typeof getCompAt !== 'function') return;
                  if (!mod.asm || typeof mod.asm.dl !== 'function' || typeof mod.asm.fl !== 'function' || typeof mod.asm.el !== 'function') return;
                  var actH = getActive(0) >>> 0;
                  if (!actH) return;
                  var arrPtr = 0, sp = mod.asm.dl();
                  try {
                    var sPtr = mod.asm.fl(16) >>> 0;
                    var b0 = getMemoryBuffer(mod);
                    if (isValidHeapPtr(b0, sPtr, 4)) {
                      writeU32(b0, sPtr, actH);
                      arrPtr = getRoots(sPtr | 0, 0) >>> 0;
                    }
                  } finally { mod.asm.el(sp); }
                  var b = getMemoryBuffer(mod);
                  if (!arrPtr || !isValidHeapPtr(b, arrPtr, 16)) return;
                  var rLen = Math.min(readU32(b, arrPtr + 12) | 0, 512);
                  var neighbors = [];
                  var seenN = Object.create(null);
                  if (engSt.sceneName) seenN[engSt.sceneName] = 1;
                  for (var ri = 0; ri < rLen && neighbors.length < 4; ri++) {
                    var go = readU32(b, arrPtr + 16 + ri * 4);
                    if (!go || !isValidHeapPtr(b, go, 12) || readU32(b, go + 8) === 0) continue;
                    var cc = Math.min(getCompCnt(go | 0, 0) | 0, 24);
                    for (var ci = 0; ci < cc; ci++) {
                      var comp = getCompAt(go | 0, ci | 0, 0) >>> 0;
                      if (!comp) continue;
                      b = getMemoryBuffer(mod);
                      if (!isValidHeapPtr(b, comp, 12) || readU32(b, comp + 8) === 0) continue;
                      var kl = readU32(b, comp);
                      if (!kl || !isValidHeapPtr(b, kl, 16)) continue;
                      if (readCStr1007(b, readU32(b, kl + 8)) !== 'TransitionPoint') continue;
                      var dv = new DataView(b);
                      if (tpTargetOff1016 < 0) {
                        for (var fo = 24; fo <= 200; fo += 4) {
                          if (!isValidHeapPtr(b, comp + fo, 4)) break;
                          var sp2 = readU32(b, comp + fo);
                          if (sp2 >= 65536 && isValidHeapPtr(b, sp2, 16)) {
                            var sCand = readManagedString919(b, dv, sp2);
                            if (sCand && typeof mod.__ssPagedCache.hasSceneRange === 'function' &&
                                mod.__ssPagedCache.hasSceneRange(sCand)) {
                              tpTargetOff1016 = fo;
                              break;
                            }
                          }
                        }
                      }
                      if (tpTargetOff1016 >= 0 && isValidHeapPtr(b, comp + tpTargetOff1016, 4)) {
                        var tStr = readManagedString919(b, dv, readU32(b, comp + tpTargetOff1016));
                        if (tStr && !seenN[tStr]) {
                          seenN[tStr] = 1;
                          neighbors.push(tStr);
                        }
                      }
                    }
                  }
                  var totQueued = 0;
                  for (var ni = 0; ni < neighbors.length; ni++) {
                    totQueued += (mod.__ssWarmRoomAsync(neighbors[ni], {
                      maxConc: 2,
                      maxBytesBudget: 12 * 1048576,
                      isIdle: true
                    }) | 0);
                  }
                  if (totQueued > 0 && root.__ssStage1016) {
                    root.__ssStage1016.idleNeighborWarms++;
                    root.__ssStage1016.idleNeighborPagesQueued += totQueued;
                  }
                } catch (_) {}
              }, 900);
            }

            /* Stage 1005-B: Pause Physics2D during overlapping outgoing/incoming scene activation
               (WillActivateAction 52976 -> OnSceneUnloaded 138294, with unconditional restore
               before FinishAction 52974 -> OnNextLevelReady -> SimulateSceneStartPhysics). */
            var okFin1005 = tryOptHook(52974, function (orig) {
              return function (a0, a1) {
                restorePhysics2d1005('FinishAction');
                var resFin;
                try {
                  resFin = orig(a0, a1);
                } finally {
                  outgoingIsolatedSet1019 = Object.create(null);
                  isolatedHandles1007 = Object.create(null);
                }
                try { if (mod && typeof mod.__ssEndRoomTrace === 'function') mod.__ssEndRoomTrace(); } catch (_) {}
                realignCinematics1015('FinishAction');
                try { scheduleIdleNeighborWarm1016(); } catch (_) {}
                return resFin;
              };
            });
            var okWill1005 = okFin1005 ? tryOptHook(52976, function (orig) {
              return function (a0, a1) {
                pausePhysics2d1005('WillActivate');
                var res1005 = orig(a0, a1);
                isolateOutgoingScenes1007('WillActivate');
                try {
                  var getPool1012 = table.get(30936);
                  var revertPool1012 = table.get(30937);
                  if (typeof getPool1012 === 'function' && typeof revertPool1012 === 'function') {
                    var poolPtr = getPool1012(0) >>> 0;
                    var bp = getMemoryBuffer(mod);
                    if (poolPtr && isValidHeapPtr(bp, poolPtr, 12) && readU32(bp, poolPtr + 8) !== 0) {
                      revertPool1012(poolPtr | 0, 0);
                      state.willActivatePoolReverts = (state.willActivatePoolReverts || 0) + 1;
                    }
                  }
                } catch (pe) {
                  recordError('willActivateRevert: ' + (pe && pe.message ? pe.message : String(pe)));
                }
                return res1005;
              };
            }) : false;
            var fastSkipCoro1016 = Object.create(null);
            tryOptHook(62671, function (orig) {
              return function (a0, a1) {
                var c = a0 >>> 0, b = getMemoryBuffer(mod);
                if (isValidHeapPtr(b, c, 20)) {
                  var st62 = readU32(b, c + 8) | 0;
                  var u8 = new Uint8Array(b);
                  if (st62 === 0) {
                    if (!state.currentTransitionActivated && u8[c + 17] === 0) {
                      writeU32(b, c + 8, 0xFFFFFFFF);
                      state.preFetchTryClearSkipped = (state.preFetchTryClearSkipped || 0) + 1;
                      return 0;
                    }
                    if (state.currentTransitionActivated && u8[c + 16] !== 0) {
                      u8[c + 16] = 0; // revertGlobalPool = false post-activation
                      state.postActPoolRevertsSkipped = (state.postActPoolRevertsSkipped || 0) + 1;
                    }
                    if (state.currentTransitionActivated && root.__ssStage1016 && root.__ssStage1016.pendingFastSkip) {
                      root.__ssStage1016.pendingFastSkip = false;
                      fastSkipCoro1016[c] = { yields: 0 };
                    }
                  }
                  var fsRec = fastSkipCoro1016[c];
                  if (fsRec) {
                    fsRec.yields++;
                    if (root.__ssStage1016) root.__ssStage1016.fastSkipYields++;
                    var hasLoadedIsolated1019 = false;
                    try {
                      var getIsLoaded1019 = table.get(118879);
                      var isoKeys1019 = Object.keys(isolatedHandles1007);
                      if (typeof getIsLoaded1019 === 'function') {
                        for (var ik19 = 0; ik19 < isoKeys1019.length; ik19++) {
                          var ih19 = parseInt(isoKeys1019[ik19], 10) >>> 0;
                          if (ih19 && (getIsLoaded1019(ih19 | 0, 0) | 0) !== 0) {
                            hasLoadedIsolated1019 = true;
                            break;
                          }
                        }
                      }
                    } catch (_) {}
                    if ((phys1005.paused || hasLoadedIsolated1019 || fsRec.yields < 2) && fsRec.yields < 60) {
                      writeU32(b, c + 12, 0); // <>2__current = null (yield return null)
                      writeU32(b, c + 8, 1);
                      return 1;
                    }
                    delete fastSkipCoro1016[c];
                    writeU32(b, c + 12, 0);
                    writeU32(b, c + 8, 0xFFFFFFFF);
                    return 0;
                  }
                }
                return orig(a0, a1);
              };
            });
            stage1005.physics2dGuardInstalled = Boolean(okWill1005 && okFin1005);
            stage1007.installed = Boolean(okWill1005 && okFin1005);

            /* Stage 1013: WebGL sync scene loading + frame-rate lock guard + instant UI overlay teardown */
            var stage1013 = (root.__ssStage1013 = root.__ssStage1013 || {
              installed: false,
              fetchScenesBlocked: 0,
              targetFpsBlocked: 0,
              restoreFpsBlocked: 0,
              toolOverlaysReset: 0,
              collectableOverlaysReset: 0,
              hookedSlots: [],
              errors: []
            });
            if (tryOptHook(60216, function () {
              return function () {
                stage1013.fetchScenesBlocked++;
                return 0;
              };
            })) stage1013.hookedSlots.push(60216);
            if (tryOptHook(60282, function () {
              return function () {
                stage1013.targetFpsBlocked++;
              };
            })) stage1013.hookedSlots.push(60282);
            if (tryOptHook(60284, function () {
              return function () {
                stage1013.restoreFpsBlocked++;
                return 0;
              };
            })) stage1013.hookedSlots.push(60284);
            if (tryOptHook(56972, function (orig) {
              return function (thisPtr, methodInfo) {
                try { orig(thisPtr, methodInfo); } finally {
                  try { resetToolMgrOverlays1013(thisPtr, true); } catch (er) {
                    if (stage1013.errors.length < 32) stage1013.errors.push('56972: ' + String(er));
                  }
                }
              };
            })) stage1013.hookedSlots.push(56972);
            if (tryOptHook(56966, function (orig) {
              return function (thisPtr, methodInfo) {
                orig(thisPtr, methodInfo);
                try {
                  var uThis = thisPtr >>> 0;
                  var b = getMemoryBuffer(mod);
                  if (uThis && isValidHeapPtr(b, uThis, 480) && readU32(b, (uThis + 8) >>> 0) !== 0) {
                    var u8 = new Uint8Array(b);
                    var map1013 = [[220, 472], [260, 473], [272, 474]];
                    for (var ii = 0; ii < map1013.length; ii++) {
                      if (u8[(uThis + map1013[ii][1]) >>> 0] === 0) {
                        var mp = readU32(getMemoryBuffer(mod), (uThis + map1013[ii][0]) >>> 0);
                        if (mp && forceFadeInstant1013(mp, 0)) stage1013.toolOverlaysReset++;
                      }
                    }
                  }
                } catch (er) {
                  if (stage1013.errors.length < 32) stage1013.errors.push('56966: ' + String(er));
                }
              };
            })) stage1013.hookedSlots.push(56966);
            if (tryOptHook(56923, function (orig) {
              return function (thisPtr, methodInfo) {
                orig(thisPtr, methodInfo);
                try { resetToolMgrOverlays1013(thisPtr, false); } catch (er) {
                  if (stage1013.errors.length < 32) stage1013.errors.push('56923: ' + String(er));
                }
              };
            })) stage1013.hookedSlots.push(56923);
            if (tryOptHook(56541, function (orig) {
              return function (thisPtr, methodInfo) {
                try { orig(thisPtr, methodInfo); } finally {
                  try { resetCollectableOverlay1013(thisPtr); } catch (er) {
                    if (stage1013.errors.length < 32) stage1013.errors.push('56541: ' + String(er));
                  }
                }
              };
            })) stage1013.hookedSlots.push(56541);
            if (tryOptHook(56534, function (orig) {
              return function (thisPtr, methodInfo) {
                orig(thisPtr, methodInfo);
                try { resetCollectableOverlay1013(thisPtr); } catch (er) {
                  if (stage1013.errors.length < 32) stage1013.errors.push('56534: ' + String(er));
                }
              };
            })) stage1013.hookedSlots.push(56534);
            stage1013.installed = stage1013.hookedSlots.length === 8;

            /* Stage 1019: Same-scene Transition Resilience & Memory_Red Visibility Watchdog */
            var stage1019 = (root.__ssStage1019 = root.__ssStage1019 || {
              installed: false,
              sameSceneClears: 0,
              staleTpPruned: 0,
              smRebound: 0,
              tilemapRebound: 0,
              heroMeshRecovered: 0,
              sceneryRecovered: 0,
              lastEntryGate: '',
              errors: []
            });
            var tpKlass1019 = 0, tpListStaticOff1019 = -1, hcAcceptingInputOff1019 = -2, hcControlRelinqOff1019 = -2, objGetNameSlot1019 = 0;
            function rec1019Err(tag, err) {
              if (stage1019.errors.length < 32) {
                stage1019.errors.push(tag + ': ' + (err && err.message ? err.message : String(err)));
              }
            }
            function findMethodSlotOnKlass1019(b, kl, targetName, maxMethods) {
              if (!b || !kl || !isValidHeapPtr(b, kl, 128)) return 0;
              var lim = maxMethods || 500;
              for (var off = 48; off <= 128; off += 4) {
                var arr = readU32(b, (kl + off) >>> 0);
                if (!arr || !isValidHeapPtr(b, arr, 16)) continue;
                var m0 = readU32(b, arr);
                if (!m0 || !isValidHeapPtr(b, m0, 40)) continue;
                for (var ko = 12; ko <= 16; ko += 4) {
                  if (readU32(b, (m0 + ko) >>> 0) === kl) {
                    var no = ko - 4;
                    for (var i = 0; i < lim; i++) {
                      var mi = readU32(b, (arr + i * 4) >>> 0);
                      if (!mi || !isValidHeapPtr(b, mi, 36) || readU32(b, (mi + ko) >>> 0) !== kl) break;
                      if (readCStr1007(b, readU32(b, (mi + no) >>> 0)) === targetName) {
                        return readU32(b, mi);
                      }
                    }
                  }
                }
              }
              return 0;
            }
            function getGoName1019(goPtr) {
              var b = getMemoryBuffer(mod);
              if (!b || !goPtr || !isValidHeapPtr(b, goPtr, 12)) return '';
              if (!objGetNameSlot1019) {
                var cur = readU32(b, goPtr), s = 0;
                for (var hop = 0; hop < 4 && cur && isValidHeapPtr(b, cur, 48) && !s; hop++) {
                  s = findMethodSlotOnKlass1019(b, cur, 'get_name', 180);
                  if (!s) cur = readU32(b, (cur + 44) >>> 0);
                }
                if (!s && typeof table.get(118375) === 'function') s = 118375;
                if (s > 0) {
                  objGetNameSlot1019 = s;
                  stage1019.objGetNameSlot = s;
                }
              }
              if (!objGetNameSlot1019) return '';
              var fn = table.get(objGetNameSlot1019);
              if (typeof fn !== 'function') return '';
              var np = fn(goPtr | 0, 0) >>> 0;
              b = getMemoryBuffer(mod);
              return (b && np) ? (readManagedString919(b, new DataView(b), np) || '') : '';
            }
            function ensureTpStaticList1019(b) {
              if (!tpKlass1019) {
                var getAct = table.get(118915), getRoots = table.get(118892);
                var getCompCnt = table.get(118161), getCompAt = table.get(118163);
                if (typeof getAct !== 'function' || typeof getRoots !== 'function' ||
                    typeof getCompCnt !== 'function' || typeof getCompAt !== 'function') return 0;
                var actH = getAct(0) >>> 0;
                if (!actH) return 0;
                var sp = mod.asm.dl(), arrPtr = 0;
                try {
                  var sPtr = mod.asm.fl(16) >>> 0;
                  var b0 = getMemoryBuffer(mod);
                  if (isValidHeapPtr(b0, sPtr, 4)) {
                    writeU32(b0, sPtr, actH);
                    arrPtr = getRoots(sPtr | 0, 0) >>> 0;
                  }
                } finally { mod.asm.el(sp); }
                b = getMemoryBuffer(mod);
                if (!arrPtr || !isValidHeapPtr(b, arrPtr, 16)) return 0;
                var rLen = Math.min(readU32(b, arrPtr + 12) | 0, 512);
                for (var ri = 0; ri < rLen && !tpKlass1019; ri++) {
                  var rgo = readU32(b, arrPtr + 16 + ri * 4);
                  if (!rgo || !isValidHeapPtr(b, rgo, 12) || readU32(b, rgo + 8) === 0) continue;
                  var cc = Math.min(getCompCnt(rgo | 0, 0) | 0, 24);
                  for (var ci = 0; ci < cc; ci++) {
                    var cp = getCompAt(rgo | 0, ci | 0, 0) >>> 0;
                    if (!cp) continue;
                    b = getMemoryBuffer(mod);
                    if (!isValidHeapPtr(b, cp, 12)) continue;
                    var kl = readU32(b, cp);
                    if (kl && isValidHeapPtr(b, kl, 16) && readCStr1007(b, readU32(b, kl + 8)) === 'TransitionPoint') {
                      tpKlass1019 = kl;
                      break;
                    }
                  }
                }
              }
              b = getMemoryBuffer(mod);
              if (!tpKlass1019 || !isValidHeapPtr(b, tpKlass1019, 96)) return 0;
              var sf = readU32(b, tpKlass1019 + 92);
              if (!sf || !isValidHeapPtr(b, sf, 48)) return 0;
              if (tpListStaticOff1019 >= 0) {
                var cachedLp = readU32(b, sf + tpListStaticOff1019);
                return isValidHeapPtr(b, cachedLp, 20) ? cachedLp : 0;
              }
              for (var so = 0; so <= 48; so += 4) {
                var lp = readU32(b, sf + so);
                if (!lp || !isValidHeapPtr(b, lp, 20)) continue;
                var arr = readU32(b, lp + 8);
                var cnt = readU32(b, lp + 12) | 0;
                if (cnt >= 0 && cnt <= 256 && arr && isValidHeapPtr(b, arr, 16 + cnt * 4)) {
                  if (cnt === 0) continue;
                  var el0 = readU32(b, arr + 16);
                  if (el0 && isValidHeapPtr(b, el0, 12) && readU32(b, el0) === tpKlass1019) {
                    tpListStaticOff1019 = so;
                    return lp;
                  }
                }
              }
              return 0;
            }
            function pruneStaleTransitionPoints1019() {
              var b = getMemoryBuffer(mod);
              var lp = ensureTpStaticList1019(b);
              if (!lp) return;
              b = getMemoryBuffer(mod);
              var arr = readU32(b, lp + 8);
              var cnt = readU32(b, lp + 12) | 0;
              if (cnt <= 0 || cnt > 256 || !isValidHeapPtr(b, arr, 16 + cnt * 4)) return;
              var compGetGo = table.get(28128), getGoScene = table.get(118200);
              var w = 0, pruned = 0;
              for (var i = 0; i < cnt; i++) {
                b = getMemoryBuffer(mod);
                var tp = readU32(b, arr + 16 + i * 4);
                var drop = !tp || !isValidHeapPtr(b, tp, 12) || readU32(b, tp + 8) === 0;
                if (!drop && typeof compGetGo === 'function' && typeof getGoScene === 'function') {
                  var go = compGetGo(tp | 0, 0) >>> 0;
                  if (!go || !isValidHeapPtr(b, go, 12) || readU32(b, go + 8) === 0) {
                    drop = true;
                  } else {
                    var sh = getGoScene(go | 0, 0) >>> 0;
                    if (sh && (isolatedHandles1007[sh] || outgoingIsolatedSet1019[sh])) {
                      drop = true;
                    }
                  }
                }
                if (drop) {
                  pruned++;
                  continue;
                }
                b = getMemoryBuffer(mod);
                if (w !== i) writeU32(b, arr + 16 + w * 4, tp);
                w++;
              }
              if (pruned > 0) {
                b = getMemoryBuffer(mod);
                for (var z = w; z < cnt; z++) writeU32(b, arr + 16 + z * 4, 0);
                writeU32(b, lp + 12, w);
                writeU32(b, lp + 16, (readU32(b, lp + 16) + 1) >>> 0);
                stage1019.staleTpPruned += pruned;
              }
            }
            if (tryOptHook(52810, function (orig) {
              return function (gmPtr, methodInfo) {
                try {
                  var g = gmPtr >>> 0;
                  var b = getMemoryBuffer(mod);
                  if (g && isValidHeapPtr(b, g, 368)) {
                    var compGetGo = table.get(28128), getGoScene = table.get(118200);
                    var isOutObj = function (obj) {
                      if (!obj || !isValidHeapPtr(b, obj, 12) || readU32(b, obj + 8) === 0) return true;
                      if (typeof compGetGo === 'function' && typeof getGoScene === 'function') {
                        var go = compGetGo(obj | 0, 0) >>> 0;
                        var sh = go ? (getGoScene(go | 0, 0) >>> 0) : 0;
                        if (sh && (isolatedHandles1007[sh] || outgoingIsolatedSet1019[sh])) return true;
                      }
                      return false;
                    };
                    var smPtr = readU32(b, g + 352);
                    if (smPtr && isValidHeapPtr(b, smPtr, 12) && readCStr1007(b, readU32(b, readU32(b, smPtr) + 8)) === 'CustomSceneManager' && isOutObj(smPtr)) {
                      var findSm = table.get(52827);
                      if (typeof findSm === 'function') {
                        findSm(g | 0, 0);
                        stage1019.smRebound++;
                      }
                    }
                    b = getMemoryBuffer(mod);
                    var tmPtr = readU32(b, g + 360);
                    var tmDead = !tmPtr || !isValidHeapPtr(b, tmPtr, 12) || readU32(b, tmPtr + 8) === 0 ||
                      (readCStr1007(b, readU32(b, readU32(b, tmPtr) + 8)) === 'tk2dTileMap' && isOutObj(tmPtr));
                    if (tmDead) {
                      var refTm = table.get(52857);
                      if (typeof refTm === 'function') {
                        refTm(g | 0, 0, 0);
                        stage1019.tilemapRebound++;
                      }
                    }
                    if (Object.keys(isolatedHandles1007).length > 0 || Object.keys(outgoingIsolatedSet1019).length > 0) {
                      pruneStaleTransitionPoints1019();
                    }
                  }
                } catch (e19) {
                  rec1019Err('onNextLevelReady', e19);
                }
                return orig(gmPtr, methodInfo);
              };
            })) {
              stage1019.installed = true;
            }
            var mrBadHeroTicks1019 = 0, mrBadSceneryTicks1019 = 0;
            if (!root.__ssWatchdogTimer1019) {
              root.__ssWatchdogTimer1019 = setInterval(function () {
                try {
                  if (!isLiveWasmRuntime(mod, table)) return;
                  var stNow = (root.__ssEngineBridge && typeof root.__ssEngineBridge.getState === 'function')
                    ? root.__ssEngineBridge.getState() : null;
                  if (!stNow || !stNow.ready || stNow.inMenu || stNow.sceneName !== 'Memory_Red' || stNow.gameState !== 4) {
                    mrBadHeroTicks1019 = 0;
                    mrBadSceneryTicks1019 = 0;
                    return;
                  }
                  var b = getMemoryBuffer(mod);
                  if (!b || !stNow.gmPtr || !isValidHeapPtr(b, stNow.gmPtr, 360)) return;
                  var hcPtr = readU32(b, (stNow.gmPtr + 344) >>> 0);
                  var compGetGo = table.get(28128), getCompCnt = table.get(118161), getCompAt = table.get(118163);
                  if (!hcPtr || !isValidHeapPtr(b, hcPtr, 16) || !readU32(b, hcPtr + 8) ||
                      readCStr1007(b, readU32(b, readU32(b, hcPtr) + 8)) !== 'HeroController') {
                    mrBadHeroTicks1019 = 0;
                    mrBadSceneryTicks1019 = 0;
                    return;
                  }
                  var hcKl = readU32(b, hcPtr);
                  if (hcAcceptingInputOff1019 === -2) {
                    hcAcceptingInputOff1019 = findFieldOffsetOnKlass1019(b, hcKl, 'acceptingInput');
                    stage1019.hcAcceptingInputOff = hcAcceptingInputOff1019;
                  }
                  if (hcControlRelinqOff1019 === -2) {
                    hcControlRelinqOff1019 = findFieldOffsetOnKlass1019(b, hcKl, 'controlReqlinquished');
                    stage1019.hcControlRelinqOff = hcControlRelinqOff1019;
                  }
                  var u8w = new Uint8Array(b);
                  var acc = (hcAcceptingInputOff1019 > 0 && isValidHeapPtr(b, hcPtr, hcAcceptingInputOff1019 + 1))
                    ? (u8w[(hcPtr + hcAcceptingInputOff1019) >>> 0] | 0) : 0;
                  var relinq = (hcControlRelinqOff1019 > 0 && isValidHeapPtr(b, hcPtr, hcControlRelinqOff1019 + 1))
                    ? (u8w[(hcPtr + hcControlRelinqOff1019) >>> 0] | 0) : 0;
                  var inPlayControl = (acc === 1 && relinq === 0);
                  if (!inPlayControl) {
                    mrBadHeroTicks1019 = 0;
                    mrBadSceneryTicks1019 = 0;
                    return;
                  }
                  if (typeof compGetGo === 'function' && typeof getCompCnt === 'function' && typeof getCompAt === 'function') {
                    var hcGo = compGetGo(hcPtr | 0, 0) >>> 0;
                    var cCnt = hcGo ? Math.min(getCompCnt(hcGo | 0, 0) | 0, 32) : 0;
                    var mrPtr = 0;
                    for (var ci = 0; ci < cCnt; ci++) {
                      var comp = getCompAt(hcGo | 0, ci | 0, 0) >>> 0;
                      b = getMemoryBuffer(mod);
                      if (comp && isValidHeapPtr(b, comp, 12) && readCStr1007(b, readU32(b, readU32(b, comp) + 8)) === 'MeshRenderer') {
                        mrPtr = comp;
                        break;
                      }
                    }
                    var getRendEn = table.get(115814), setRendEn = table.get(115815);
                    if (mrPtr && typeof getRendEn === 'function' && typeof setRendEn === 'function') {
                      if ((getRendEn(mrPtr | 0, 0) | 0) === 0) {
                        mrBadHeroTicks1019++;
                        if (mrBadHeroTicks1019 >= 2) {
                          setRendEn(mrPtr | 0, 1, 0);
                          stage1019.heroMeshRecovered++;
                          mrBadHeroTicks1019 = 0;
                        }
                      } else {
                        mrBadHeroTicks1019 = 0;
                      }
                    }
                  } else {
                    mrBadHeroTicks1019 = 0;
                  }
                  var getAct = table.get(118915), getRoots = table.get(118892);
                  var getActiveSelf = table.get(118170), getGoTf = table.get(29799);
                  var getChildCnt = table.get(35908), getChild = table.get(35909);
                  if (typeof getAct === 'function' && typeof getRoots === 'function' &&
                      typeof getActiveSelf === 'function' && typeof getGoTf === 'function' &&
                      typeof getChildCnt === 'function' && typeof getChild === 'function' &&
                      typeof compGetGo === 'function') {
                    var actH = getAct(0) >>> 0;
                    if (actH) {
                      var sp = mod.asm.dl(), arrPtr = 0;
                      try {
                        var sPtr = mod.asm.fl(16) >>> 0;
                        var b0 = getMemoryBuffer(mod);
                        if (isValidHeapPtr(b0, sPtr, 4)) {
                          writeU32(b0, sPtr, actH);
                          arrPtr = getRoots(sPtr | 0, 0) >>> 0;
                        }
                      } finally { mod.asm.el(sp); }
                      b = getMemoryBuffer(mod);
                      var rLen = (arrPtr && isValidHeapPtr(b, arrPtr, 16)) ? Math.min(readU32(b, arrPtr + 12) | 0, 256) : 0;
                      for (var ri = 0; ri < rLen; ri++) {
                        var rgo = readU32(b, arrPtr + 16 + ri * 4);
                        if (!rgo || !isValidHeapPtr(b, rgo, 12) || readU32(b, rgo + 8) === 0) continue;
                        if (getGoName1019(rgo) !== 'Scenery Groups') continue;
                        var sgTf = getGoTf(rgo | 0, 0) >>> 0;
                        var sgCnt = sgTf ? Math.min(getChildCnt(sgTf | 0, 0) | 0, 16) : 0;
                        var anyActive = false, byName = Object.create(null);
                        for (var si = 0; si < sgCnt; si++) {
                          var ctf = getChild(sgTf | 0, si | 0, 0) >>> 0;
                          var cgo = ctf ? (compGetGo(ctf | 0, 0) >>> 0) : 0;
                          if (!cgo) continue;
                          var cnm = getGoName1019(cgo);
                          byName[cnm] = cgo;
                          if ((getActiveSelf(cgo | 0, 0) | 0) !== 0) anyActive = true;
                        }
                        if (!anyActive && sgCnt > 0) {
                          mrBadSceneryTicks1019++;
                          if (mrBadSceneryTicks1019 >= 2) {
                            var gate = lastEntryGate1019 || '';
                            var pick = /Weaver/i.test(gate) ? 'Deepnest Scenery'
                              : (/Beast/i.test(gate) ? 'Hive Scenery'
                              : (/Hive|Root/i.test(gate) ? 'End Scenery' : 'Entry Scenery'));
                            var targetGo = byName[pick] || byName['Entry Scenery'] || byName['Deepnest Scenery'];
                            var setActS = targetGo ? resolveGoSetActive1017(targetGo) : 0;
                            if (targetGo && setActS && typeof table.get(setActS) === 'function') {
                              table.get(setActS)(targetGo | 0, 1, 0);
                              stage1019.sceneryRecovered++;
                              mrBadSceneryTicks1019 = 0;
                            }
                          }
                        } else {
                          mrBadSceneryTicks1019 = 0;
                        }
                        break;
                      }
                    }
                  }
                } catch (ew) {
                  rec1019Err('watchdog', ew);
                }
              }, 1000);
            }
          })();
        }
      }
      return state.installed;
    } catch (e) {
      recordError('install: ' + (e && e.message ? e.message : String(e)));
      return false;
    } finally {
      state.installing = false;
    }
  }

  function getReport() {
    var rep = null;
    try {
      if (state.oqm851 && typeof state.oqm851.getReport === 'function') rep = state.oqm851.getReport();
    } catch (_) {}
    return {
      version: state.version,
      installed: state.installed,
      oqm851Installed: state.oqm851Installed,
      oqm851: rep,
      hookedSlots: state.hookedSlots.slice(),
      wrappedSlots: Object.keys(state.wrappedSlots).map(Number),
      synthSkipped: state.synthSkipped.slice(),
      gmPtr: state.gmPtr,
      rmPtr: state.rmPtr,
      activeSceneLoadPtr: state.activeSceneLoadPtr,
      pendingOutgoingSceneLoad: state.pendingOutgoingSceneLoad,
      releasedCount: state.releasedCount,
      releaseFailedCount: state.releaseFailedCount,
      gateSaveBridges: Object.assign({}, state.gateSaveBridges),
      gateSaveReads: state.gateSaveReads.slice(),
      abiReleases: state.abiReleases,
      c64Releases: state.c64Releases,
      transitionReleaseCount: state.transitionReleaseCount,
      quitReleaseCount: state.quitReleaseCount,
      preSaveReleaseCount: state.preSaveReleaseCount,
      cameraNoiseClampedCount: state.cameraNoiseClampedCount,
      unloadSceneCalls: state.unloadSceneCalls,
      onSceneUnloadedCalls: state.onSceneUnloadedCalls,
      beginRoutineMoveNextCalls: state.beginRoutineMoveNextCalls,
      beginSceneTransitionMoveNextCalls: state.beginSceneTransitionMoveNextCalls,
      activationCompleteCalls: state.activationCompleteCalls,
      recordEndTimeCalls: state.recordEndTimeCalls,
      isClearMemoryCalls: state.isClearMemoryCalls,
      returnToMainMenuCalls: state.returnToMainMenuCalls,
      setLoadedGameDataCalls: state.setLoadedGameDataCalls,
      timePassesCheckCalls: state.timePassesCheckCalls,
      saveGameCalls: state.saveGameCalls,
      additiveUnloadCalls: state.additiveUnloadCalls,
      additiveInFlightUnloadedCount: state.additiveInFlightUnloadedCount,
      currentTransitionActivated: state.currentTransitionActivated,
      preFetchReleasesDeferred: state.preFetchReleasesDeferred,
      destroyedAdditivePruned: state.destroyedAdditivePruned,
      orphanScenesUnloaded: state.orphanScenesUnloaded.slice(),
      salcOnDisableCalls: state.salcOnDisableCalls,
      salcLoadRoutineCalls: state.salcLoadRoutineCalls,
      salcLateOrphanSweeps: state.salcLateOrphanSweeps,
      gamepadPlatformScopeHits: state.gamepadPlatformScopeHits,
      optionalHooksInstalled: state.optionalHooksInstalled.slice(),
      getRmCalls: state.getRmCalls,
      trackedReleaseCalls: state.trackedReleaseCalls,
      skippedNullCount: state.skippedNullCount,
      skippedSameHandleCount: state.skippedSameHandleCount,
      typeErrors: state.typeErrors,
      loaderStats: state.loaderStats,
      rollbackFailed: state.rollbackFailed,
      errors: state.errors.slice(),
      releaseLog: state.releaseLog.slice()
    };
  }

  var harnessApi = {
    version: HARNESS_VERSION,
    config: config,
    state: state,
    sigMap: SIG886,
    install: install,
    releaseSceneLoadHandle: releaseSceneLoadHandle,
    handleTransitionComplete: handleTransitionComplete,
    handleQuitToMenu: handleQuitToMenu,
    getReport: getReport,
    getStatus: function () {
      var r = getReport();
      return {
        version: r.version, installed: r.installed,
        gmPtr: r.gmPtr, rmPtr: r.rmPtr,
        activeSceneLoadPtr: r.activeSceneLoadPtr,
        pendingOutgoingSceneLoad: r.pendingOutgoingSceneLoad,
        releasedCount: r.releasedCount, releaseFailedCount: r.releaseFailedCount,
        gateSaveBridges: r.gateSaveBridges, gateSaveReads: r.gateSaveReads,
        abiReleases: r.abiReleases, c64Releases: r.c64Releases,
        transitionReleaseCount: r.transitionReleaseCount,
        quitReleaseCount: r.quitReleaseCount, preSaveReleaseCount: r.preSaveReleaseCount,
        cameraNoiseClampedCount: r.cameraNoiseClampedCount,
        unloadSceneCalls: r.unloadSceneCalls, onSceneUnloadedCalls: r.onSceneUnloadedCalls,
        beginRoutineMoveNextCalls: r.beginRoutineMoveNextCalls,
        beginSceneTransitionMoveNextCalls: r.beginSceneTransitionMoveNextCalls,
        activationCompleteCalls: r.activationCompleteCalls,
        recordEndTimeCalls: r.recordEndTimeCalls, isClearMemoryCalls: r.isClearMemoryCalls,
        returnToMainMenuCalls: r.returnToMainMenuCalls, saveGameCalls: r.saveGameCalls,
        additiveUnloadCalls: r.additiveUnloadCalls,
        additiveInFlightUnloadedCount: r.additiveInFlightUnloadedCount,
        typeErrors: r.typeErrors, loaderStats: r.loaderStats, errors: r.errors,
        rollbackFailed: r.rollbackFailed
      };
    }
  };

  harnessApi.hardenedVersion = HARNESS_VERSION;
  root.__ssOomHarness886 = harnessApi;
  root.__ssOomHarness876 = harnessApi;
  root.__ssOomHarness933 = harnessApi;
  root.__ssOomHarness948 = harnessApi;
  root.__ssOomHarness954 = harnessApi;
  root.__ssOom851 = harnessApi;
  root.__ssOomPatch954 = root.__ssOomPatch948 = root.__ssOomPatch933 =
    root.__ssOomPatch886 = {
      version: HARNESS_VERSION, hardenedVersion: HARNESS_VERSION,
      config: config, stats: state, install: install,
      getStatus: function () { return harnessApi.getStatus(); }
    };
  root.__ssOomStatus886 = root.__ssOomStatus876 = root.__ssOomStatus933 =
    root.__ssOomStatus948 = root.__ssOomStatus954 =
      function () { return harnessApi.getStatus(); };

  function wrapCreate919() {
    try {
      if (typeof createUnityInstance !== 'function' || createUnityInstance.__ssWrapped886) return false;
      var origCreate = createUnityInstance;
      var wrapped = function (canvas, cfg, onProgress) {
        var p = origCreate.call(this, canvas, cfg, onProgress);
        if (p && typeof p.then === 'function') {
          return p.then(function (instance) {
            try {
              if (cfg && cfg.wasmBinary) cfg.wasmBinary = null;
              if (instance && instance.Module) {
                if (instance.Module.wasmBinary) instance.Module.wasmBinary = null;
                state.loaderStats.wasmBinaryCleared = true;
                install(instance.Module);
              }
            } catch (_) {}
            return instance;
          });
        }
        return p;
      };
      wrapped.__ssWrapped886 = true;
      wrapped.__ssWrapped876 = true;
      wrapped.__ssWrapped919 = true;
      createUnityInstance = wrapped;
      return true;
    } catch (_) { return false; }
  }

  try { wrapCreate919(); } catch (_) {}
  try {
    if (typeof window === 'undefined' &&
        (root.Module || (root.unityInstance && root.unityInstance.Module))) {
      try { install((root.unityInstance && root.unityInstance.Module) || root.Module); } catch (_) {}
    }
    var wait919 = 0;
    var waitTimer919 = typeof window === 'undefined' ? null : setInterval(function () {
      wait919++;
      try {
        if (!state.installed && !state.rollbackFailed) {
          wrapCreate919();
          var inst = root.unityInstance || null;
          var liveMod = inst && inst.Module ? inst.Module : root.Module || null;
          if (liveMod) install(liveMod);
        }
      } catch (_) {}
      if (state.installed || state.rollbackFailed || wait919 > 600) {
        try { clearInterval(waitTimer919); } catch (_) {}
      }
    }, 500);
  } catch (_) {}
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : this);
/* [L4_919_UNIFIED_OOM_TRAMPOLINE_HARNESS_END] */

/* [L5_905_POSTFX_RESTORE_BEGIN] */
(function(_r954){
  if (_r954.__ssPostfx905Loaded || (_r954.__postfxRestored905 && typeof _r954.__postfxRestored905.install === "function")) return;
  _r954.__ssPostfx905Loaded = true;
/* Task 954: transactional 24-slot installation, camera-owned effect filtering,
   fail-closed effect activation, and one-shot descriptor preservation. */
(function () {
  'use strict';

  function installBglVisibilityFix(st) {
    var widenedDesc = 0, widenedEntries = 0, calls = 0;

    function widenEntries(desc) {
      if (!desc) return { desc: desc, n: 0 };
      var rawEntries = desc.entries;
      if (!rawEntries) return { desc: desc, n: 0 };

      /* Do not forward the original iterator after failed consumption. */
      var list = Array.from(rawEntries);
      var n = 0;
      var patched = list.map(function (entry) {
        if (!entry) return entry;
        try {
          if (entry.buffer || typeof entry.visibility === 'number') {
            var v = (entry.visibility || 0) | 0x3;
            if (v !== entry.visibility) {
              var replacement = Object.assign({}, entry, { visibility: v });
              n++;
              return replacement;
            }
          }
        } catch (_) {}
        return entry;
      });

      /* Snapshot other enumerable fields without reading desc.entries again. */
      var source = desc;
      desc = {};
      Reflect.ownKeys(Object(source)).forEach(function (key) {
        if (key === 'entries') return;
        var d = Object.getOwnPropertyDescriptor(source, key);
        if (d && d.enumerable) {
          Object.defineProperty(desc, key, {
            configurable: true, enumerable: true, writable: true, value: source[key]
          });
        }
      });

      if (!n) return { desc: Object.assign({}, desc, { entries: list }), n: 0 };
      return { desc: Object.assign({}, desc, { entries: patched }), n: n };
    }

    function wrapCreateBGL(origFn) {
      return function (desc) {
        calls++;
        try {
          var r = widenEntries(desc);
          if (r.n > 0) {
            widenedDesc++;
            widenedEntries += r.n;
          }
          desc = r.desc;
        } finally {
          try {
            st.bglCalls = calls;
            st.bglPatchedCount = widenedDesc;
            st.bglEntriesWidened = widenedEntries;
          } catch (_) {}
        }
        return origFn.call(this, desc);
      };
    }

    var did = false;
    try {
      if (typeof GPUDevice !== 'undefined' && GPUDevice.prototype &&
          GPUDevice.prototype.createBindGroupLayout) {
        if (!GPUDevice.prototype.__bglVis905) {
          GPUDevice.prototype.createBindGroupLayout =
            wrapCreateBGL(GPUDevice.prototype.createBindGroupLayout);
          GPUDevice.prototype.__bglVis905 = true;
        }
        did = true;
      }
    } catch (_) {}

    try {
      if (typeof GPUAdapter !== 'undefined' && GPUAdapter.prototype &&
          GPUAdapter.prototype.requestDevice && !GPUAdapter.prototype.__bglVis905RD) {
        var origRD = GPUAdapter.prototype.requestDevice;
        GPUAdapter.prototype.requestDevice = function () {
          return Promise.resolve(origRD.apply(this, arguments)).then(function (dev) {
            try {
              if (dev && !dev.__bglVis905Inst && dev.createBindGroupLayout) {
                dev.createBindGroupLayout = wrapCreateBGL(dev.createBindGroupLayout.bind(dev));
                dev.__bglVis905Inst = true;
              }
            } catch (_) {}
            return dev;
          });
        };
        GPUAdapter.prototype.__bglVis905RD = true;
        did = true;
      }
    } catch (_) {}

    try {
      if (typeof navigator !== 'undefined' && navigator.gpu &&
          !navigator.gpu.__bglVis905RA && navigator.gpu.requestAdapter) {
        var origRA = navigator.gpu.requestAdapter.bind(navigator.gpu);
        navigator.gpu.requestAdapter = function () {
          return Promise.resolve(origRA.apply(null, arguments)).then(function (ad) { return ad; });
        };
        navigator.gpu.__bglVis905RA = true;
      }
    } catch (_) {}

    try { window.__bglVisibilityPatched905 = window.__bglVisibilityPatched905 || did; } catch (_) {}
    return did;
  }

  var root = typeof window !== 'undefined' ? window : globalThis;
  if (root.__postfxRestored905 && root.__postfxRestored905.installed) return;

  var off = false;
  try {
    off = !!(root.location && /[?&]postfx905=off(?:&|$)/.test(root.location.search));
  } catch (_) {}

  var st = root.__postfxRestored905 = root.__postfxRestored933 =
    root.__postfxRestored948 = root.__postfxRestored954 = {
      version: '954',
      installed: false, mode: 'pending', counts: {},
      cccSet: [], brightSet: [], kwCCC: 0, kwBR: 0,
      bloomIDs: null, vecBuf: 0, uberLiveArr: null, errs: [],
      bglPatchedCount: 0, bglEntriesWidened: 0, bglCalls: 0,
      uberBlitCalls: 0, uberFallbackCalls: 0,
      bloomBlitCalls: 0, bloomFallbackCalls: 0,
      fastNoisePassthruCalls: 0, bloomByInst: {}, lastError: null,
      bloomCooldown: 0, lastBloomW: 0, lastBloomH: 0, lastBloomFmt: -1,
      lastBloomStable: 0, lastUiState: -2, rollbackFailed: false
    };
  var DG = root.__postfxDiag905 = root.__postfxDiag933 =
    root.__postfxDiag948 = root.__postfxDiag954 = {
      firstUber: null, firstBloom: null, blitPaths: {}, notes: []
    };

  if (off) st.mode = 'off';
  if (!off) installBglVisibilityFix(st);

  function note(m) {
    try { if (DG.notes.length < 20) DG.notes.push(String(m).slice(0, 180)); } catch (_) {}
  }
  function err(m) {
    try {
      if (st.errs.length < 10) st.errs.push(String(m).slice(0, 160));
      st.lastError = String(m).slice(0, 200);
    } catch (_) {}
  }
  function bump(k) {
    try { st.counts[k] = (st.counts[k] || 0) + 1; } catch (_) {}
  }
  function bumpPath(k) {
    try { DG.blitPaths[k] = (DG.blitPaths[k] || 0) + 1; } catch (_) {}
  }

  var VT = { i32: 0x7f, i64: 0x7e, f32: 0x7d, f64: 0x7c };

  function uleb(v) {
    var out = [], x = v >>> 0;
    do {
      var b = x & 0x7f;
      x >>>= 7;
      if (x !== 0) b |= 0x80;
      out.push(b);
    } while (x !== 0);
    return out;
  }

  function wrap(jsFn, params, results) {
    if (typeof WebAssembly !== 'object' || typeof WebAssembly.Module !== 'function') return jsFn;
    if (typeof WebAssembly.Function === 'function') {
      try {
        return new WebAssembly.Function({ parameters: params, results: results }, jsFn);
      } catch (_) {}
    }
    var pb = params.map(function (p) { return VT[p] || 0x7f; });
    var rb = results.map(function (r) { return VT[r] || 0x7f; });
    var ts = [1, 0x60].concat(uleb(pb.length), pb, uleb(rb.length), rb);
    var iss = [1, 1, 0x65, 1, 0x66, 0, 0];
    var fs = [1, 0], es = [1, 1, 0x77, 0, 1], body = [0];
    for (var i = 0; i < pb.length; i++) body = body.concat([0x20], uleb(i));
    body.push(0x10, 0, 0x0b);
    var cs = [1].concat(uleb(body.length), body);
    function sec(id, bytes) { return [id].concat(uleb(bytes.length), bytes); }
    var bytes = new Uint8Array([0, 0x61, 0x73, 0x6d, 1, 0, 0, 0]
      .concat(sec(1, ts), sec(2, iss), sec(3, fs), sec(7, es), sec(10, cs)));
    return new WebAssembly.Instance(new WebAssembly.Module(bytes), { e: { f: jsFn } }).exports.w;
  }

  var cachedPfxBuf = null, cachedPfxDv = null;

  function getMod() {
    return (root.unityInstance && root.unityInstance.Module) || root.Module || null;
  }

  function mem() {
    var M = getMod();
    if (!M) return null;
    var choices = [M.asm && M.asm.Kk, M.asm && M.asm.il, M.wasmMemory, M.HEAPU8];
    for (var i = 0; i < choices.length; i++) {
      var m = choices[i];
      if (m && m.buffer && !m.buffer.detached && m.buffer.byteLength > 0) return m;
    }
    return null;
  }

  function getDv905() {
    var m = mem();
    if (!m || !(m.buffer instanceof ArrayBuffer) || m.buffer.detached) return null;
    if (cachedPfxBuf !== m.buffer) {
      cachedPfxBuf = m.buffer;
      cachedPfxDv = new DataView(m.buffer);
    }
    return cachedPfxDv;
  }

  function validRange(ptr, bytes) {
    var dv = getDv905(), p = ptr >>> 0;
    return !!(dv && p >= 1024 && (p & 3) === 0 &&
      Number.isFinite(bytes) && bytes >= 0 && p + bytes <= dv.byteLength);
  }

  function U(a) {
    var dv = getDv905(), u = a >>> 0;
    if (!dv || u < 1024 || u + 4 > dv.byteLength) return 0;
    return dv.getUint32(u, true) >>> 0;
  }
  function F(a) {
    var dv = getDv905(), u = a >>> 0;
    if (!dv || u < 1024 || u + 4 > dv.byteLength) return 0;
    return dv.getFloat32(u, true);
  }
  function hx(v) {
    try { return '0x' + (v >>> 0).toString(16); } catch (_) { return '?'; }
  }

  function decodeStr(ptr) {
    try {
      var dv = getDv905(), p = ptr >>> 0;
      if (!dv || p < 1024 || p + 16 > dv.byteLength) return null;
      var offs = [8, 12];
      for (var k = 0; k < offs.length; k++) {
        try {
          var len = dv.getUint32(p + offs[k], true);
          if (len > 0 && len <= 64 && p + offs[k] + 4 + len * 2 <= dv.byteLength) {
            var s = '';
            for (var i = 0; i < len; i++) {
              var ch = dv.getUint16(p + offs[k] + 4 + i * 2, true);
              if (ch === 0) break;
              s += String.fromCharCode(ch);
            }
            if (/^[ -~]+$/.test(s) && s.length >= 3) {
              return { loff: offs[k], len: len, text: s };
            }
          }
        } catch (_) {}
      }
    } catch (_) {}
    return null;
  }

  function readUiState905() {
    try {
      var dv = getDv905();
      if (!dv) return -1;
      function ptrAt(p) {
        var u = p >>> 0;
        if (u < 1024 || (u & 3) !== 0 || u + 4 > dv.byteLength) return 0;
        return dv.getUint32(u, true) >>> 0;
      }
      var klass = ptrAt(9032180);
      if (!klass) return -1;
      var sf = ptrAt(klass + 92);
      if (!sf) return -1;
      var mgr = ptrAt(sf + 12);
      if (!mgr || !ptrAt(mgr + 8)) return -1;
      var addr = mgr + 52;
      if (addr < 1024 || (addr & 3) !== 0 || addr + 4 > dv.byteLength) return -1;
      return dv.getInt32(addr, true) | 0;
    } catch (_) { return -1; }
  }

  var T = null, O = {}, installing = false;
  var uberWrapper = null, bloomWrapper = null;
  function orig(slot) { return O[String(slot)]; }

  function hasNativeStack(M) {
    return !!(M && M.asm && typeof M.asm.dl === 'function' &&
      typeof M.asm.el === 'function' && typeof M.asm.fl === 'function');
  }

  function fatalNativeError(e) {
    // A Wasm trap leaves the current native operation incomplete. Preserve it;
    // another managed Blit cannot safely recover an invalid memory operation.
    return !!(e && (e.name === 'RuntimeError' || e.name === 'RangeError'));
  }

  function nativeError(phase, e) {
    if (!DG.firstNativeError) {
      DG.firstNativeError = {
        phase: phase, name: String(e && e.name || typeof e).slice(0, 80),
        message: String(e && e.message || e).slice(0, 240),
        stack: String(e && e.stack || '').slice(0, 1200)
      };
    }
    err(phase + ': ' + String(e && e.message || e));
  }

  function nativeFrame(fn, thisPtr, src, dest, mi) {
    var M = getMod();
    if (!hasNativeStack(M)) throw new Error('PostFX native stack exports unavailable');
    var asm = M.asm, saved = asm.dl() >>> 0;
    try {
      // Fixed 48-byte C stack frame: managed roots, two temporary roots, Vector4.
      // No persistent scratch allocation and no per-frame native heap allocation.
      var frame = asm.fl(48) >>> 0, dv = getDv905();
      if (!validRange(frame, 48) || frame + 48 > saved) {
        throw new RangeError('PostFX native stack frame');
      }
      dv.setUint32(frame, thisPtr >>> 0, true);
      dv.setUint32(frame + 4, src >>> 0, true);
      dv.setUint32(frame + 8, dest >>> 0, true);
      dv.setUint32(frame + 12, mi >>> 0, true);
      for (var offset = 16; offset < 48; offset += 4) dv.setUint32(frame + offset, 0, true);
      return fn(thisPtr, src, dest, mi, frame);
    } finally {
      // Wasm-generated epilogues are skipped by JS exceptions and memory traps.
      // Restore this callback's boundary even if a managed call was caught inside it.
      asm.el(saved);
    }
  }

  var uberEffects = [
    { name: 'ColorCorrectionCurves', namespace: 'UnityStandardAssets.ImageEffects', keyword: 44368, update: 44378 },
    { name: 'BrightnessEffect', namespace: '', keyword: 47275, update: 47281 },
    { name: 'NewCameraNoise', namespace: '', keyword: 59348, update: 59358 }
  ];
  var uberEffectKinds = Object.create(null);
  var uberModuleType = 0;
  var uberKeywords = [0, 0, 0];

  function uberEffectKind(effect) {
    if (!validRange(effect, 12)) return -1;
    var klass = U(effect);
    if (!validRange(klass, 4)) return -1;
    var cached = uberEffectKinds[klass];
    if (cached !== undefined) return cached;

    var type = orig(173537)(effect, 0) >>> 0;
    if (!validRange(type, 12)) return -1;
    var name = decodeStr(orig(173278)(type, 0) >>> 0);
    var namespace = orig(173279)(type, 0) >>> 0;
    var ns = decodeStr(namespace);
    var namespaceName = ns ? ns.text : (namespace && U(namespace + 8) ? null : '');
    for (var i = 0; i < uberEffects.length; i++) {
      if (name && name.text === uberEffects[i].name && namespaceName === uberEffects[i].namespace) {
        uberEffectKinds[klass] = i;
        return i;
      }
    }
    return -1;
  }

  function uberRestored(thisPtr, src, dest, mi, frame) {
    bump('uber_restored');
    function blit2() {
      bump('uber_fallback_blit2');
      bumpPath('uber_blit2');
      st.uberFallbackCalls++;
      return orig(30805)(src, dest, 0);
    }

    try {
      var tp = thisPtr >>> 0, mat = U(tp + 24);
      if (!mat) return blit2();
      getDv905().setUint32(frame + 16, mat, true);

      // OnEnable constructs List<IPostprocessModule> at +20. The engine fills that same list,
      // including replacing its backing array, clearing removed elements and updating its version.
      var list = U(tp + 20);
      if (!validRange(list, 20) || U(list) !== U(8634816)) return blit2();
      var array = U(list + 8), version = U(list + 16);
      if (!validRange(array, 16) || U(array + 8)) return blit2();
      if (!uberModuleType) {
        var arrayType = orig(173537)(array, 0) >>> 0;
        if (!validRange(arrayType, 12)) return blit2();
        var moduleType = orig(173200)(arrayType, 0) >>> 0;
        if (!validRange(moduleType, 12)) return blit2();
        var name = decodeStr(orig(173278)(moduleType, 0) >>> 0);
        if (!name || name.text !== 'IPostprocessModule') return blit2();
        uberModuleType = moduleType;
      }
      orig(118076)(tp, uberModuleType, list, 0);
      if (U(tp + 20) !== list || U(list + 16) === version) return blit2();
      var count = U(list + 12);
      array = U(list + 8);
      if (count > 64 || !validRange(array, 16 + count * 4) || U(array + 8) || U(array + 12) < count) {
        bump('uber_invalid_effect_list');
        return blit2();
      }

      var enabled = 0;
      var first = DG.firstUber ? null : [];
      for (var i = 0; i < count; i++) {
        var effect = U(array + 16 + i * 4);
        var kind = uberEffectKind(effect);
        if (kind < 0) {
          bump('uber_unknown_effect');
          return blit2();
        }
        if (first && first.length < 8) first.push(hx(effect));
        var bit = 1 << kind, update = uberEffects[kind].update;
        enabled &= ~bit;
        try {
          if (orig(118049)(effect, 0)) {
            orig(update)(effect, mat, 0);
            enabled |= bit;
            bump('uber_upd_ok_' + update);
          }
        } catch (e) {
          nativeError('uber.update.' + update, e);
          if (fatalNativeError(e)) throw e;
          bump('uber_upd_err_' + update);
        }
      }
      for (var k = 0; k < uberEffects.length; k++) {
        if (!uberKeywords[k]) uberKeywords[k] = orig(uberEffects[k].keyword)(0, 0) >>> 0;
        if (!uberKeywords[k]) return blit2();
        orig(enabled & (1 << k) ? 35707 : 30269)(mat, uberKeywords[k], 0);
      }
      st.kwCCC = uberKeywords[0];
      st.kwBR = uberKeywords[1];
      if (first) {
        var effects = { n: count, els: first };
        DG.firstUber = { thisPtr: hx(tp), mat: hx(mat), effectsArr: effects };
        st.uberLiveArr = effects;
      }

      try {
        bump('uber_matblit');
        bumpPath('uber_explicit_p0');
        st.uberBlitCalls++;
        orig(115668)(src, dest, mat, 0, 0);
      } catch (e) {
        nativeError('uber.blit', e);
        if (fatalNativeError(e)) throw e;
        note('explicit-p0-throw ' + String(e).slice(0, 120));
        try {
          bumpPath('uber_3arg_fallback');
          st.uberBlitCalls++;
          orig(115669)(src, dest, mat, 0);
        } catch (e) {
          nativeError('uber.blit3', e);
          if (fatalNativeError(e)) throw e;
          return blit2();
        }
      }

      // Use the game's preview only when its managed instance exists. A preview failure
      // must not replace the frame that was already rendered successfully.
      try {
        var displayClass = U(8627180);
        var displayStatics = validRange(displayClass, 96) ? U(displayClass + 92) : 0;
        var display = validRange(displayStatics, 4) ? U(displayStatics) : 0;
        if (validRange(display, 12) && U(display) === displayClass && orig(118370)(display, 0)) {
          orig(52545)(display, src, mat, 0);
        }
      } catch (e) {
        nativeError('uber.preview', e);
        if (fatalNativeError(e)) throw e;
        bump('uber_preview_err');
      }
      return undefined;
    } catch (e) {
      nativeError('uber.render', e);
      if (fatalNativeError(e)) throw e;
      return blit2();
    }
  }

  function bloomRestored(thisPtr, src, dest, mi, frame) {
    bump('bloom_restored');
    var phase = 'bloom.entry';
    function blit2() {
      phase = 'bloom.blit2';
      bump('bloom_passthru');
      bumpPath('bloom_blit2');
      st.bloomFallbackCalls++;
      return orig(30805)(src, dest, 0);
    }
    var tmpA = 0, tmpB = 0;
    function releaseTemps() {
      var a = tmpA, b = tmpB;
      tmpA = 0;
      tmpB = 0;
      var releaseError = null;
      try { if (a) orig(117353)(a, 0); } catch (e) { nativeError('bloom.releaseA', e); releaseError = e; }
      try { if (b && b !== a) orig(117353)(b, 0); } catch (e) { nativeError('bloom.releaseB', e); if (!releaseError || (fatalNativeError(e) && !fatalNativeError(releaseError))) releaseError = e; }
      if (releaseError) throw releaseError;
    }

    var su = src >>> 0, du = dest >>> 0;
    if (!su || (du !== 0 && su === du)) {
      bump('bloom_srcdst_skip');
      bumpPath('bloom_srcdst_skip');
      return blit2();
    }
    if (st.bloomCooldown > 0) {
      st.bloomCooldown--;
      bump('bloom_cooldown_skip');
      bumpPath('bloom_cooldown_skip');
      return blit2();
    }

    try {
      var tp = thisPtr >>> 0, ok = 0;
      phase = 'bloom.checkResources';
      ok = orig(46314)(tp, 0);
      var inten = F(tp + 64);
      if (!ok || !Number.isFinite(inten) || !(inten > 0.001)) return blit2();
      var mat = U(tp + 80);
      if (!mat) return blit2();
      getDv905().setUint32(frame + 16, mat, true);

      var thr = F(tp + 68), radius = Math.fround(F(tp + 72) * 0.5), shape = F(tp + 44);
      var iterations = U(tp + 48), blurType = U(tp + 52);
      if (!Number.isFinite(thr) || !Number.isFinite(radius) || !Number.isFinite(shape) ||
          iterations < 1 || iterations > 4 || blurType > 1) return blit2();

      var w, h, fmt;
      phase = 'bloom.source';
      orig(116990)(src, 1, 0);
      w = orig(116981)(src, 0);
      h = orig(116983)(src, 0);
      fmt = orig(117331)(src, 0);

      if (!(w >= 64 && w <= 8192 && h >= 64 && h <= 8192)) {
        bump('bloom_dims_skip');
        bumpPath('bloom_dims_skip');
        return blit2();
      }
      var rtW = Math.max(1, w >> 2), rtH = Math.max(1, h >> 2);
      if (!(rtW >= 16 && rtH >= 16)) {
        bump('bloom_dims_skip');
        bumpPath('bloom_dims_skip');
        return blit2();
      }

      var instKey = String(tp);
      var prevInst = st.bloomByInst[instKey];
      var stable = prevInst && w === prevInst.w && h === prevInst.h && fmt === prevInst.fmt
        ? prevInst.stable + 1 : 0;
      st.bloomByInst[instKey] = { w: w, h: h, fmt: fmt, stable: stable };
      st.lastBloomW = w;
      st.lastBloomH = h;
      st.lastBloomFmt = fmt;
      st.lastBloomStable = stable;
      var ui = readUiState905();
      st.lastUiState = ui;
      if (ui >= 0 && ui !== 4 && stable < 1) {
        bump('bloom_transient_skip');
        bumpPath('bloom_transient_skip');
        return blit2();
      }

      if (!DG.firstBloom) {
        DG.firstBloom = {
          thisPtr: hx(tp), mat: hx(mat), inten: inten,
          w: w, h: h, fmt: fmt >>> 0, rtW: rtW, rtH: rtH
        };
      }

      phase = 'bloom.temporary';
      tmpA = orig(117387)(rtW, rtH, 0, fmt, 0) >>> 0;
      getDv905().setUint32(frame + 20, tmpA, true);
      tmpB = orig(117387)(rtW, rtH, 0, fmt, 0) >>> 0;
      getDv905().setUint32(frame + 24, tmpB, true);
      if (!tmpA || !tmpB) {
        releaseTemps();
        st.bloomCooldown = 30;
        return blit2();
      }

      var compositeFallback = false, bloomID = 0, bloomSetAttempted = false, renderFailed = false, renderFailure = null;
      try {
        var ids = st.bloomIDs;
        if (!ids) {
          ids = { byName: {} };
          try {
            var klass = U(8531568), statics = U(klass + 92);
            var order = [9089156, 8531576, 8531572];
            var vals = [U(statics), U(statics + 4), U(statics + 8)];
            for (var k = 0; k < 3; k++) {
              var decoded = decodeStr(U(order[k]));
              if (decoded && decoded.text) ids.byName[decoded.text] = vals[k];
            }
          } catch (e) { err('bloomIDs ' + e); }
          if (ids.byName['_Parameter'] && ids.byName['_Bloom'] && ids.byName['_TargetTexelSize']) {
            st.bloomIDs = ids;
          }
        }

        var paramID = ids.byName['_Parameter'] || 0;
        var targetID = ids.byName['_TargetTexelSize'] || 0;
        bloomID = ids.byName['_Bloom'] || 0;

        function setVector(id, x, y, z, w) {
          phase = 'bloom.setVector';
          var dv = getDv905(), vb = (frame + 32) >>> 0;
          if (!dv || vb < 1024 || vb + 16 > dv.byteLength) {
            bump('bloom_setparam_oob');
            throw new RangeError('Bloom vector scratch buffer');
          }
          dv.setFloat32(vb, x, true);
          dv.setFloat32(vb + 4, y, true);
          dv.setFloat32(vb + 8, z, true);
          dv.setFloat32(vb + 12, w, true);
          try { orig(116309)(mat, id, vb, 0); }
          catch (e) { bump('bloom_setparam_err'); throw e; }
        }

        if (!paramID || !targetID || !bloomID) {
          compositeFallback = true;
        } else {
          setVector(paramID, radius, 0, thr, inten);
          bump('bloom_setparam');
          setVector(targetID, 1 / rtW, 1 / rtH, rtW, rtH);
          phase = 'bloom.prefilter';
          orig(115668)(src, tmpA, mat, 1, 0);
          bump('bloom_pass1');

          var firstBlurPass = 2 + 2 * blurType;
          for (var i = 0; i < iterations; i++) {
            var step = Math.fround(radius + i);
            setVector(paramID, step * shape, step, thr, inten);
            phase = 'bloom.blur';
            orig(115668)(tmpA, tmpB, mat, firstBlurPass, 0);
            orig(115668)(tmpB, tmpA, mat, firstBlurPass + 1, 0);
          }
          bump('bloom_blur');

          bloomSetAttempted = true;
          phase = 'bloom.setTexture';
          try {
            orig(116261)(mat, bloomID, tmpA, 0);
            bump('bloom_setbloom');
          } catch (e) { bump('bloom_setbloom_err'); throw e; }

          phase = 'bloom.composite';
          orig(115668)(src, dest, mat, 0, 0);
          bump('bloom_matblit');
          st.bloomBlitCalls++;
        }
      } catch (e) {
        renderFailed = true;
        renderFailure = e;
        nativeError(phase, e);
        throw e;
      } finally {
        var cleanupError = null;
        if (bloomSetAttempted) {
          try { orig(116261)(mat, bloomID, 0, 0); }
          catch (e) { nativeError('bloom.clearTexture', e); cleanupError = e; bump('bloom_clearbloom_err'); }
        }
        try { releaseTemps(); } catch (e) { if (!cleanupError || (fatalNativeError(e) && !fatalNativeError(cleanupError))) cleanupError = e; }
        if (cleanupError && (!renderFailed || (fatalNativeError(cleanupError) && !fatalNativeError(renderFailure)))) throw cleanupError;
      }
      if (compositeFallback) return blit2();
      return undefined;
    } catch (e) {
      nativeError(phase, e);
      var cleanupError = null;
      try { releaseTemps(); } catch (cleanup) { cleanupError = cleanup; }
      if (fatalNativeError(e)) throw e;
      if (fatalNativeError(cleanupError)) throw cleanupError;
      if (phase === 'bloom.temporary') st.bloomCooldown = 30;
      return blit2();
    }
  }

  function syncBackgroundProducer(thisPtr) {
    var tp = thisPtr >>> 0;
    if (!validRange(tp, 68) || getDv905().getUint8(tp + 64)) return;
    var mainCamera = U(tp + 36), backgroundCamera = U(tp + 40);
    if (!validRange(mainCamera, 12) || !U(mainCamera + 8) ||
        !validRange(backgroundCamera, 12) || !U(backgroundCamera + 8)) return;
    var mainOn = orig(118049)(mainCamera, 0) ? 1 : 0;
    var backgroundOn = orig(118049)(backgroundCamera, 0) ? 1 : 0;
    // The world blur producer has no consumer while the main camera is off.
    // Its stale clip planes can otherwise include planes sampling its own target
    // during scene loading. Resume it with the source before normal rendering.
    if (mainOn !== backgroundOn) {
      orig(118050)(backgroundCamera, mainOn, 0);
      bump(mainOn ? 'background_camera_resumed' : 'background_camera_suspended');
    }
  }

  function backgroundEnableSynced(thisPtr, src, dest, mi) {
    orig(58119)(thisPtr, mi);
    syncBackgroundProducer(thisPtr);
  }

  function backgroundLateUpdateSynced(thisPtr, src, dest, mi) {
    orig(58125)(thisPtr, mi);
    syncBackgroundProducer(thisPtr);
  }

  function darknessAwakePrepared(thisPtr, src, dest, mi) {
    orig(50443)(thisPtr, mi);
    bump('darkness_awake');
    var tp = thisPtr >>> 0;
    if (!validRange(tp, 32)) return;
    var mainCamera = U(tp + 16), camera = U(tp + 24);
    if (!validRange(mainCamera, 12) || !U(mainCamera + 8) ||
        !validRange(camera, 12) || !U(camera + 8)) return;
    // Allocating this camera's target during its first OnPreRender redirects the
    // next main-camera draw into the darkness mask on WebGL. Prepare the same
    // authored target before rendering; OnPreRender still updates it normally.
    orig(50447)(tp, 0);
    bump('darkness_target_prepared');
  }

  function fastNoiseSafe(thisPtr, src, dest, mi) {
    // The restored shader has the three passes used by the shipped effect.
    bump('fastnoise_native_restored');
    return orig(67581)(thisPtr, src, dest, mi);
  }

  var waitingGradeMarkers = new Set();

  function gradeMarkerStart(iterator, method) {
    // GradeMarker.Start becomes a coroutine on Web. Update can run after
    // Start yields the ReferencesData handle, while the marker still holds its
    // editor fallback curves. Let the engine finish loading the zone first.
    var marker = validRange(iterator >>> 0, 20) ? U((iterator >>> 0) + 16) : 0;
    var result;
    try {
      result = orig(53853)(iterator, method);
    } finally {
      if (marker) {
        if (result && U((iterator >>> 0) + 8) === 1) {
          waitingGradeMarkers.add(marker);
          bump('grade_profile_wait');
        } else if (waitingGradeMarkers.delete(marker)) {
          bump('grade_profile_ready');
        }
      }
    }
    return result;
  }

  function gradeMarkerUpdate(marker, method) {
    if (waitingGradeMarkers.has(marker >>> 0)) {
      bump('grade_update_deferred');
      return;
    }
    return orig(53845)(marker, method);
  }

  function gradeMarkerDisable(marker, method) {
    waitingGradeMarkers.delete(marker >>> 0);
    return orig(53836)(marker, method);
  }

  var NEED = [
    66136, 46318, 30805, 115669, 115668, 35707, 30269, 44378,
    47281, 44368, 47275, 55855, 46314, 116981, 116983, 117331,
    117387, 117353, 116309, 116261, 177179, 44372, 44369, 47276, 116990,
    118076, 173537, 173200, 173278, 173279, 118049, 59348, 59358, 118370, 52545,
    50443, 50447, 58119, 58125, 118050, 53853, 53845, 53836
  ];

  function isTable(v) {
    return !!(v && typeof v.get === 'function' && typeof v.set === 'function' &&
      typeof v.length === 'number');
  }

  function install() {
    if (off || st.mode === 'off' || st.rollbackFailed || installing) return false;
    if (st.installed) return true;
    var M = getMod();
    if (!hasNativeStack(M)) return false;
    installing = true;

    try {
      var outs = [], seen = [], holders = [M, M.asm, M.asmLibraryArg];
      for (var i = 0; i < holders.length; i++) {
        var holder = holders[i];
        if (!holder) continue;
        var keys;
        try { keys = Object.keys(holder); } catch (_) { continue; }
        for (var k = 0; k < keys.length; k++) {
          var v;
          try { v = holder[keys[k]]; } catch (_) { continue; }
          if (isTable(v) && seen.indexOf(v) < 0) {
            seen.push(v);
            outs.push(v);
          }
        }
      }
      outs.sort(function (a, b) { return b.length - a.length; });

      var T0 = null, originals = null;
      for (var t = 0; t < outs.length; t++) {
        var candidate = outs[t], snap = {}, valid = true;
        for (var n = 0; n < NEED.length; n++) {
          try {
            if (!(NEED[n] < candidate.length) ||
                typeof candidate.get(NEED[n]) !== 'function') {
              valid = false;
              break;
            }
            snap[NEED[n]] = candidate.get(NEED[n]);
          } catch (_) { valid = false; break; }
        }
        if (valid) {
          T0 = candidate;
          originals = snap;
          break;
        }
      }
      if (!T0) return false;

      try { installBglVisibilityFix(st); } catch (_) {}

      var passthru = {
        30805: [['i32', 'i32', 'i32'], []],
        115669: [['i32', 'i32', 'i32', 'i32'], []],
        115668: [['i32', 'i32', 'i32', 'i32', 'i32'], []],
        35707: [['i32', 'i32', 'i32'], []],
        30269: [['i32', 'i32', 'i32'], []],
        44378: [['i32', 'i32', 'i32'], []],
        47281: [['i32', 'i32', 'i32'], []],
        44368: [['i32', 'i32'], ['i32']],
        47275: [['i32', 'i32'], ['i32']],
        55855: [['i32', 'i32'], ['i32']],
        46314: [['i32', 'i32'], ['i32']],
        116981: [['i32', 'i32'], ['i32']],
        116983: [['i32', 'i32'], ['i32']],
        117331: [['i32', 'i32'], ['i32']],
        117387: [['i32', 'i32', 'i32', 'i32', 'i32'], ['i32']],
        117353: [['i32', 'i32'], []],
        116309: [['i32', 'i32', 'i32', 'i32'], []],
        116261: [['i32', 'i32', 'i32', 'i32'], []],
        177179: [['i32', 'i32'], ['i32']]
      };
      var jobs = [];
      Object.keys(passthru).forEach(function (key) {
        var slot = Number(key), f = originals[key], sig = passthru[key];
        jobs.push({
          slot: slot, before: f,
          after: wrap(function () {
            bump('n_' + key);
            return f.apply(null, arguments);
          }, sig[0], sig[1])
        });
      });

      function capture(slot, set) {
        var f = originals[slot];
        var fn = function () {
          bump('cap_' + slot);
          try {
            var a0 = (arguments[0] | 0) >>> 0;
            if (a0 >= 1024) {
              var prevIdx = set.indexOf(a0);
              if (prevIdx >= 0) {
                set.splice(prevIdx, 1);
              } else if (set.length) {
                bump('cap_replace_' + slot);
              }
              if (set.length >= 16) set.shift();
              set.push(a0);
            }
          } catch (_) {}
          return f.apply(null, arguments);
        };
        jobs.push({
          slot: slot, before: f,
          after: wrap(fn, ['i32', 'i32'], [])
        });
      }
      capture(44372, st.cccSet);
      capture(44369, st.cccSet);
      capture(47276, st.brightSet);

      var newUber = wrap(function (a, b, c, d) {
        return nativeFrame(uberRestored, a, b, c, d);
      }, ['i32', 'i32', 'i32', 'i32'], []);
      var newBloom = wrap(function (a, b, c, d) {
        return nativeFrame(bloomRestored, a, b, c, d);
      }, ['i32', 'i32', 'i32', 'i32'], []);
      jobs.push({
        slot: 50443, before: originals[50443],
        after: wrap(function (self, mi) {
          return nativeFrame(darknessAwakePrepared, self, 0, 0, mi);
        }, ['i32', 'i32'], [])
      });
      [[58119, backgroundEnableSynced], [58125, backgroundLateUpdateSynced]].forEach(function (spec) {
        var slot = spec[0], callback = spec[1];
        jobs.push({
          slot: slot, before: originals[slot],
          after: wrap(function (self, mi) {
            return nativeFrame(callback, self, 0, 0, mi);
          }, ['i32', 'i32'], [])
        });
      });
      jobs.push({ slot: 53853, before: originals[53853],
        after: wrap(gradeMarkerStart, ['i32', 'i32'], ['i32']) });
      jobs.push({ slot: 53845, before: originals[53845],
        after: wrap(gradeMarkerUpdate, ['i32', 'i32'], []) });
      jobs.push({ slot: 53836, before: originals[53836],
        after: wrap(gradeMarkerDisable, ['i32', 'i32'], []) });
      jobs.push({ slot: 66136, before: originals[66136], after: newUber });
      jobs.push({ slot: 46318, before: originals[46318], after: newBloom });
      try {
        if (67581 < T0.length && typeof T0.get(67581) === 'function') {
          originals[67581] = T0.get(67581);
          originals.ori_67581 = originals[67581];
          jobs.push({
            slot: 67581,
            before: originals[67581],
            after: wrap(function (a, b, c, d) {
              return nativeFrame(fastNoiseSafe, a, b, c, d);
            }, ['i32', 'i32', 'i32', 'i32'], [])
          });
        }
      } catch (_) {}
      if (jobs.length !== 30 && jobs.length !== 31) throw new Error('expected 30 or 31 prepared hooks');

      originals.ori_66136 = originals[66136];
      originals.ori_46318 = originals[46318];
      T = T0;
      O = originals;
      var attempted = [];
      try {
        for (var p = 0; p < jobs.length; p++) {
          if (T0.get(jobs[p].slot) !== jobs[p].before) {
            throw new Error('slot changed during preparation: ' + jobs[p].slot);
          }
        }
        for (var q = 0; q < jobs.length; q++) {
          attempted.push(jobs[q]);
          T0.set(jobs[q].slot, jobs[q].after);
          if (T0.get(jobs[q].slot) !== jobs[q].after) {
            throw new Error('table.set did not retain ' + jobs[q].slot);
          }
        }
      } catch (e) {
        var rollbackOK = true;
        for (var r = attempted.length - 1; r >= 0; r--) {
          try {
            T0.set(attempted[r].slot, attempted[r].before);
            if (T0.get(attempted[r].slot) !== attempted[r].before) rollbackOK = false;
          } catch (re) {
            rollbackOK = false;
            err('rollback ' + attempted[r].slot + ': ' + re);
          }
        }
        if (!rollbackOK) {
          st.rollbackFailed = true;
          st.mode = 'rollback-failed';
        } else {
          T = null;
          O = {};
        }
        throw e;
      }

      uberWrapper = newUber;
      bloomWrapper = newBloom;
      st.installed = true;
      st.mode = 'full';
      return true;
    } catch (e) {
      err('install ' + e);
      return false;
    } finally {
      installing = false;
    }
  }

  function setPair(uberOn, bloomOn, mode) {
    if (!st.installed || !T || off || st.rollbackFailed) return false;
    var beforeUber = T.get(66136), beforeBloom = T.get(46318);
    var afterUber = uberOn ? uberWrapper : O.ori_66136;
    var afterBloom = bloomOn ? bloomWrapper : O.ori_46318;
    try {
      T.set(66136, afterUber);
      T.set(46318, afterBloom);
      if (T.get(66136) !== afterUber || T.get(46318) !== afterBloom) {
        throw new Error('mode change was not retained');
      }
      st.mode = mode;
      return true;
    } catch (e) {
      var rollbackOK = true;
      try {
        T.set(66136, beforeUber);
        if (T.get(66136) !== beforeUber) rollbackOK = false;
      } catch (_) { rollbackOK = false; }
      try {
        T.set(46318, beforeBloom);
        if (T.get(46318) !== beforeBloom) rollbackOK = false;
      } catch (_) { rollbackOK = false; }
      if (!rollbackOK) {
        st.rollbackFailed = true;
        st.mode = 'rollback-failed';
      }
      err('mode ' + mode + ': ' + e);
      return false;
    }
  }

  st.deactivate = function () { return setPair(false, false, 'passthrough'); };
  st.reactivate = function () { return setPair(true, true, 'full'); };
  st.uberOnly = function () { return setPair(true, false, 'uber-only'); };
  st.bloomOnly = function () { return setPair(false, true, 'bloom-only'); };

  st.diag = function () {
    try {
      return JSON.parse(JSON.stringify({
        counts: st.counts, errs: st.errs, lastError: st.lastError,
        firstNativeError: DG.firstNativeError || null,
        bglPatchedCount: st.bglPatchedCount,
        bglEntriesWidened: st.bglEntriesWidened, bglCalls: st.bglCalls,
        uberBlitCalls: st.uberBlitCalls, uberFallbackCalls: st.uberFallbackCalls,
        bloomBlitCalls: st.bloomBlitCalls, bloomFallbackCalls: st.bloomFallbackCalls,
        fastNoisePassthruCalls: st.fastNoisePassthruCalls,
        bloomCooldown: st.bloomCooldown, lastUiState: st.lastUiState,
        lastBloomStable: st.lastBloomStable, rollbackFailed: st.rollbackFailed,
        diag: DG
      }));
    } catch (e) { return { error: String(e).slice(0, 160) }; }
  };
  st.install = install;
  st.readUiState905 = readUiState905;

  if (off) {
    st.mode = 'off';
    return;
  }
  if (typeof window === 'undefined') {
    try { install(); } catch (e) { err('install ' + e); }
    return;
  }

  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    try {
      if (off || st.mode === 'off' || st.rollbackFailed) {
        clearInterval(timer);
        return;
      }
      if (install()) {
        clearInterval(timer);
      } else if (tries > 600) {
        clearInterval(timer);
        st.mode = 'failed';
        err('table never appeared or installation did not complete');
      }
    } catch (e) {
      err('install ' + e);
      if (tries > 600) {
        clearInterval(timer);
        st.mode = 'failed';
      }
    }
  }, 500);
})();

/* [919-postfx-activeMode-alias] */
(function () {
  var root = typeof window !== 'undefined' ? window : globalThis;
  function apply() {
    try {
      var st = root.__postfxRestored905;
      if (!st || st.__ssActiveMode919) return true;
      try {
        Object.defineProperty(st, 'activeMode', {
          configurable: true, enumerable: true,
          get: function () { return this.mode; },
          set: function (v) { this.mode = v; }
        });
      } catch (_) { return false; }
      st.__ssActiveMode919 = true;
      return true;
    } catch (_) { return false; }
  }
  try {
    if (apply() || typeof window === 'undefined') return;
    var n = 0;
    var timer = setInterval(function () {
      n++;
      try { if (apply() || n > 240) clearInterval(timer); } catch (_) {}
    }, 500);
  } catch (_) {}
})();
})(typeof window !== "undefined" ? window : globalThis);
/* [L5_905_POSTFX_RESTORE_END] */

/* [L6_896_GAMEPLAY_SAVE_RESTORE_BEGIN] */
(function(_r954){
  if (_r954.__ssGameplay896Loaded || (_r954.__gameplayRestore896 && typeof _r954.__gameplayRestore896.install === "function")) return;
  _r954.__ssGameplay896Loaded = true;
/* Task 954: transactional gameplay/save guardians.
   Preserves the 896/933 public aliases and permanent original/wrapper pairs. */
(function (root) {
  'use strict';
  if (!root) return;
  if (root.__gameplayRestore896 && root.__gameplayRestore896.installed) return;

  var st = root.__gameplayRestore896 = root.__gameplayRestore933 =
    root.__gameplayRestore954 = {
      version: '954-guarded-v3-transactional',
      installed: false, mode: 'pending', counts: {}, errs: [], siblings: {},
      rollbackFailed: false
    };

  function err(message) {
    try {
      if (st.errs.length < 12) st.errs.push(String(message).slice(0, 160));
    } catch (_) {}
  }
  function bump(key) {
    try { st.counts[key] = (st.counts[key] || 0) + 1; } catch (_) {}
  }

  var off = false;
  try {
    off = !!(root.location && /[?&]gameplay896=off(?:&|$)/.test(root.location.search));
  } catch (_) {}

  var VT = { i32: 0x7f, i64: 0x7e, f32: 0x7d, f64: 0x7c };
  function uleb(v) {
    var out = [], x = v >>> 0;
    do {
      var b = x & 0x7f;
      x >>>= 7;
      if (x !== 0) b |= 0x80;
      out.push(b);
    } while (x !== 0);
    return out;
  }

  function wrap(jsFn, params, results) {
    if (typeof WebAssembly !== 'object' || typeof WebAssembly.Module !== 'function') return jsFn;
    if (typeof WebAssembly.Function === 'function') {
      try {
        return new WebAssembly.Function({ parameters: params, results: results }, jsFn);
      } catch (_) {}
    }
    var pb = params.map(function (p) { return VT[p] || 0x7f; });
    var rb = results.map(function (r) { return VT[r] || 0x7f; });
    var ts = [1, 0x60].concat(uleb(pb.length), pb, uleb(rb.length), rb);
    var iss = [1, 1, 0x65, 1, 0x66, 0, 0];
    var fs = [1, 0], es = [1, 1, 0x77, 0, 1], body = [0];
    for (var i = 0; i < pb.length; i++) body = body.concat([0x20], uleb(i));
    body.push(0x10, 0, 0x0b);
    var cs = [1].concat(uleb(body.length), body);
    function sec(id, bytes) { return [id].concat(uleb(bytes.length), bytes); }
    var bytes = new Uint8Array([0, 0x61, 0x73, 0x6d, 1, 0, 0, 0]
      .concat(sec(1, ts), sec(2, iss), sec(3, fs), sec(7, es), sec(10, cs)));
    return new WebAssembly.Instance(new WebAssembly.Module(bytes), { e: { f: jsFn } }).exports.w;
  }

  function getMod() {
    return (root.unityInstance && root.unityInstance.Module) || root.Module || null;
  }

  function heapSize() {
    try {
      var M = getMod();
      if (!M) return 0;
      var candidates = [M.asm && M.asm.Kk, M.asm && M.asm.il, M.wasmMemory, M.HEAPU8];
      for (var i = 0; i < candidates.length; i++) {
        var item = candidates[i];
        if (item && item.buffer && !item.buffer.detached &&
            typeof item.buffer.byteLength === 'number' && item.buffer.byteLength > 0) {
          return item.buffer.byteLength;
        }
      }
    } catch (_) {}
    return 0;
  }

  var SLOTS = {
    56590: {
      p: ['i32', 'i32', 'i32'], r: ['i32'], kind: 'identity', sibling: 56591,
      note: 'trivial 1-param overload (returns this); rich nav logic live at 56591'
    },
    62428: {
      p: ['i32', 'i32'], r: [], kind: 'empty', sibling: 38928,
      note: 'trivial 0-param ctor; 2-param PlayerData copy ctor live at 38928'
    },
    62041: {
      p: ['i32', 'i32'], r: [], kind: 'empty', sibling: 62038,
      note: 'trivial 0-param ctor; rich ctors live at 62038/62039'
    },
    62052: {
      p: ['i32', 'i32'], r: [], kind: 'empty', sibling: 62049,
      note: 'trivial 0-param ctor; rich ctors live at 62049/62050/62051'
    },
    55802: {
      p: ['i32', 'i32'], r: [], kind: 'empty', sibling: 55803,
      note: 'trivial 0-param ctor; 5-field copy ctor live at 55803'
    },
    53487: {
      p: ['i32', 'i32'], r: [], kind: 'empty', sibling: 0,
      note: 'GCManager::Awake: set_GCMode(0) has no WebGL binding (Boehm GC); stays no-op'
    },
    53488: {
      p: ['i32', 'i32'], r: [], kind: 'empty', sibling: 0,
      note: 'GCManager::OnDestroy: set_GCMode(1) has no WebGL binding; stays no-op'
    }
  };
  var SIBLINGS = [56591, 38928, 62038, 62039, 62049, 62050, 62051, 55803];
  var SLOT_KEYS = Object.keys(SLOTS);
  var T = null, O = {}, W = {}, installing = false;

  function applyTransaction(table, desired, ownershipCheck) {
    var jobs = [], attempted = [];
    try {
      for (var i = 0; i < SLOT_KEYS.length; i++) {
        var key = SLOT_KEYS[i], slot = Number(key);
        var current = table.get(slot);
        if (typeof current !== 'function' || typeof desired[key] !== 'function') {
          throw new Error('missing function at ' + slot);
        }
        if (ownershipCheck && current !== O[key] && current !== W[key]) {
          throw new Error('slot ownership changed at ' + slot);
        }
        jobs.push({ slot: slot, before: current, after: desired[key] });
      }
      for (var j = 0; j < jobs.length; j++) {
        attempted.push(jobs[j]);
        table.set(jobs[j].slot, jobs[j].after);
        if (table.get(jobs[j].slot) !== jobs[j].after) {
          throw new Error('table.set did not retain ' + jobs[j].slot);
        }
      }
      return true;
    } catch (e) {
      err('transaction ' + e);
      var rollbackOK = true;
      for (var r = attempted.length - 1; r >= 0; r--) {
        try {
          table.set(attempted[r].slot, attempted[r].before);
          if (table.get(attempted[r].slot) !== attempted[r].before) rollbackOK = false;
        } catch (re) {
          rollbackOK = false;
          err('rollback ' + attempted[r].slot + ': ' + re);
        }
      }
      if (!rollbackOK) {
        st.rollbackFailed = true;
        st.mode = 'rollback-failed';
      }
      return false;
    }
  }

  function findTables(M) {
    var seen = [], outs = [], holders = [M, M.asm, M.asmLibraryArg];
    for (var i = 0; i < holders.length; i++) {
      var holder = holders[i];
      if (!holder) continue;
      var keys;
      try { keys = Object.keys(holder); } catch (_) { continue; }
      for (var k = 0; k < keys.length; k++) {
        var value;
        try { value = holder[keys[k]]; } catch (_) { continue; }
        if (value && typeof value.get === 'function' && typeof value.set === 'function' &&
            typeof value.length === 'number' && seen.indexOf(value) < 0) {
          seen.push(value);
          outs.push(value);
        }
      }
    }
    outs.sort(function (a, b) { return b.length - a.length; });
    return outs;
  }

  function makeGuard(key, original, kind) {
    return function () {
      bump('n_' + key);
      var thiz = 0;
      try { thiz = (arguments[0] | 0) >>> 0; } catch (_) {}
      if (!thiz) {
        bump('nullThis_' + key);
      } else {
        var size = heapSize();
        if (thiz < 1024 || (size && thiz >= size)) {
          bump('oobSkip_' + key);
          return kind === 'identity' ? 0 : undefined;
        }
      }
      try { return original.apply(null, arguments); }
      catch (_) {
        bump('trap_' + key);
        err('trap ' + key);
        return kind === 'identity' ? 0 : undefined;
      }
    };
  }

  function install() {
    if (off || st.mode === 'off' || st.rollbackFailed || installing) return false;
    if (st.installed && T) {
      if (!applyTransaction(T, W, true)) return false;
      st.mode = 'guarded';
      return true;
    }
    var M = getMod();
    if (!M) return false;
    installing = true;
    try {
      var candidates = findTables(M), target = null, originals = null;
      for (var i = 0; i < candidates.length; i++) {
        var table = candidates[i], snapshot = {}, valid = true;
        for (var j = 0; j < SLOT_KEYS.length; j++) {
          var key = SLOT_KEYS[j], slot = Number(key);
          try {
            if (!(slot < table.length) || typeof table.get(slot) !== 'function') {
              valid = false;
              break;
            }
            snapshot[key] = table.get(slot);
          } catch (_) { valid = false; break; }
        }
        if (valid) {
          target = table;
          originals = snapshot;
          break;
        }
      }
      if (!target) return false;

      var wrappers = {};
      for (var q = 0; q < SLOT_KEYS.length; q++) {
        var slotKey = SLOT_KEYS[q], spec = SLOTS[slotKey];
        wrappers[slotKey] = wrap(
          makeGuard(slotKey, originals[slotKey], spec.kind), spec.p, spec.r
        );
      }
      for (var check = 0; check < SLOT_KEYS.length; check++) {
        if (target.get(Number(SLOT_KEYS[check])) !== originals[SLOT_KEYS[check]]) {
          err('slot changed during preparation');
          return false;
        }
      }
      if (!applyTransaction(target, wrappers, false)) return false;

      T = target;
      O = originals;
      W = wrappers;
      for (var s = 0; s < SIBLINGS.length; s++) {
        try {
          st.siblings[SIBLINGS[s]] = SIBLINGS[s] < T.length &&
            typeof T.get(SIBLINGS[s]) === 'function';
        } catch (_) {
          st.siblings[SIBLINGS[s]] = false;
          err('sib ' + SIBLINGS[s]);
        }
      }
      SLOT_KEYS.forEach(function (key) { bump('wrapped_' + key); });
      st.installed = true;
      st.mode = 'guarded';
      return true;
    } catch (e) {
      err('install ' + e);
      return false;
    } finally {
      installing = false;
    }
  }

  st.install = install;
  st.diag = function () {
    try {
      return JSON.parse(JSON.stringify({
        version: st.version, installed: st.installed,
        counts: st.counts, errs: st.errs, siblings: st.siblings,
        mode: st.mode, rollbackFailed: st.rollbackFailed
      }));
    } catch (e) { return { error: String(e).slice(0, 160) }; }
  };
  st.release = function () {
    if (!T || !st.installed || st.rollbackFailed || installing) return false;
    if (!applyTransaction(T, O, true)) return false;
    st.mode = 'released';
    return true;
  };
  st.restore = function () {
    if (off || !T || !st.installed || st.rollbackFailed || installing) return false;
    if (!applyTransaction(T, W, true)) return false;
    st.mode = 'guarded';
    return true;
  };

  if (off) {
    st.mode = 'off';
    return;
  }
  if (typeof window === 'undefined') {
    try { install(); } catch (e) { err('install ' + e); }
    return;
  }
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    try {
      if (st.rollbackFailed || off) {
        clearInterval(timer);
        return;
      }
      if (install()) {
        clearInterval(timer);
      } else if (tries > 600) {
        clearInterval(timer);
        st.mode = 'failed';
        err('table never appeared or installation did not complete');
      }
    } catch (e) {
      err('install ' + e);
      if (tries > 600) {
        clearInterval(timer);
        st.mode = 'failed';
      }
    }
  }, 500);
})(typeof window !== 'undefined' ? window : globalThis);
})(typeof window !== "undefined" ? window : globalThis);
/* [L6_896_GAMEPLAY_SAVE_RESTORE_END] */


/* [L7_919_ROOT_A_BEGIN] */
/* [L7_954_ROOT_A_954_BEGIN: root_a_tk2d_and_fsm_parity_patch954.js] */
(function(_r954){
  if (_r954.__ssPm919Loaded || _r954.__ssRootATk2dAndFsmParityPatch914) return;
  _r954.__ssPm919Loaded = true;
  (function() {
/* Task 954: ROOT A/FSM parity reconciliation.
   Preserves 910/912/913/914/933 lineage, all 25 hooks, compatibility patterns,
   template/event-handler fixes, and existing telemetry. */
(function (root) {
  'use strict';
  if (!root) return;
  var NS = '__ssRootATk2dAndFsmParityPatch914';
  if (root[NS] && root[NS].installed && root[NS].hookedCount === 25) return;

  var T = root[NS] = root.__ssRootATk2dAndFsmParityPatch933 =
    root.__ssRootATk2dAndFsmParityPatch954 = root[NS] || {
      patchId: '914-root-a-tk2d-and-fsm-parity-v1',
      version: '954-unified-v4+compat920+gc-roots+transactional',
      installed: false, hookedCount: 0,
      completedCoSubscriptions: 0, triggeredCoSubscriptions: 0,
      dedupOnly: 0, delegateOpErrors: 0, delegateOpsMissing: 0,
      staleSwallowed: 0, guardFired: 0, guardFailOpen: 0,
      a1Calls: 0, awakeCalls: 0, preprocessCalls: 0, initCalls: 0, initTemplateCalls: 0,
      templateFsmFixedCount: 0, preprocessedResetCount: 0,
      multiWounderFixedCount: 0, addEventHandlersTriggeredCount: 0,
      addHandlersObserved: 0,
      hornetRewired: 0, hornetAlreadyOk: 0,
      memorySceneFixed: 0, memorySceneAlreadyOk: 0, memorySceneNeedleMissing: 0,
      compatApplied: 0, compatSkippedTargetMissing: 0, compatMissingTransition: 0,
      typeErrors: 0,
      hookedSlots: [], originals: {}, notes: [], recent: [], chainedToPrior: []
    };

  T.version = '954-unified-v4+compat920+gc-roots+transactional';
  T.installing = false;
  T.rollbackFailed = !!T.rollbackFailed;
  T.guardCoverage = T.guardCoverage || {
    'Great Gourmand': { rows: 0, observed: 0 },
    'Enclave Caretaker': { rows: 0, observed: 0 },
    'Pilgrim Fisher': { rows: 0, observed: 0 },
    'Last Conductor': { rows: 0, observed: 0 }
  };

  try {
    if (!root.__ssPlayMakerTemplateFloor913) root.__ssPlayMakerTemplateFloor913 = T;
  } catch (_) {}
  try {
    if (!root.__ssPlaymakerTemplateFloorPatch910) root.__ssPlaymakerTemplateFloorPatch910 = T;
  } catch (_) {}

  var PRIOR_NAMES = [
    '__ssPlaymakerTemplateFloorPatch910', '__ssPlayMakerTemplateFloor912',
    '__ssPlayMakerTemplateFloor913', '__ssFsmWin64Parity911'
  ];
  for (var pi = 0; pi < PRIOR_NAMES.length; pi++) {
    var prior = root[PRIOR_NAMES[pi]];
    if (prior && prior !== T && prior.installed &&
        T.chainedToPrior.indexOf(PRIOR_NAMES[pi]) < 0) {
      T.chainedToPrior.push(PRIOR_NAMES[pi]);
    }
  }

  function note(s) { if (T.notes.length < 200) T.notes.push(String(s)); }
  function pushRecent(r) {
    T.recent.push(r);
    if (T.recent.length > 80) T.recent.shift();
  }

  var SLOT_REMOVE = 30586, SLOT_COMBINE = 30298;
  /* Stage 1003: hook virtual OnEnter (directCallers=0) + preGetSprite on all 7
     PlayMaker tk2d actions so IL2CPP direct calls to private DoPlay/DoWatch never bypass A1. */
  var A1_HOOKS = [
    { slot: 80923, spriteOff: 60, preGetSprite: 80921 },
    { slot: 80932, spriteOff: 64, preGetSprite: 80930 },
    { slot: 80941, spriteOff: 68, preGetSprite: 80939 },
    { slot: 80954, spriteOff: 68, preGetSprite: 80952 },
    { slot: 81187, spriteOff: 60, preGetSprite: 81185 },
    { slot: 81195, spriteOff: 72, preGetSprite: 81193 },
    { slot: 81179, spriteOff: 56, preGetSprite: 81177 }
  ];
  var A2_HOOKS = [
    [80928, 60, 4, 'V1.complete'], [80927, 60, 5, 'V1.event'],
    [80937, 64, 4, 'V2.complete'], [80936, 64, 5, 'V2.event'],
    [80946, 68, 4, 'V3.complete'], [80945, 68, 5, 'V3.event'],
    [80959, 68, 4, 'R.complete'], [80958, 68, 5, 'R.event'],
    [81183, 56, 4, 'W1.complete'], [81182, 56, 5, 'W1.event'],
    [81191, 60, 4, 'W2.complete'], [81190, 60, 5, 'W2.event'],
    [81199, 72, 4, 'W3.complete'], [81198, 72, 5, 'W3.event']
  ];
  var SLOT_AWAKE = 91612, SLOT_PREPROCESS = 91613, SLOT_INIT = 91614;
  var SLOT_INIT_TEMPLATE = 91615, SLOT_ADD_HANDLERS = 91617;
  var NEEDLE_MEMORY = 'Memory_Silk_Heart_BellBeast';

  function uleb(v) {
    var out = [];
    v >>>= 0;
    do {
      var b = v & 0x7f;
      v >>>= 7;
      if (v !== 0) b |= 0x80;
      out.push(b);
    } while (v !== 0);
    return out;
  }
  function pushStr(arr, s) {
    arr.push(s.length);
    for (var i = 0; i < s.length; i++) arr.push(s.charCodeAt(i) & 0xff);
  }

  function buildTrampolineModule(wrappers) {
    var TIDX = { 2: 0, 4: 1, 5: 2 };
    var typeSec = [
      3,
      0x60, 2, 0x7f, 0x7f, 0,
      0x60, 4, 0x7f, 0x7f, 0x7f, 0x7f, 0,
      0x60, 5, 0x7f, 0x7f, 0x7f, 0x7f, 0x7f, 0
    ];
    var impSec = uleb(wrappers.length), imports = {};
    for (var i = 0; i < wrappers.length; i++) {
      var nm = 'f' + i;
      impSec.push(1, 0x65);
      pushStr(impSec, nm);
      impSec.push(0, TIDX[wrappers[i].arity]);
      imports[nm] = wrappers[i].js;
    }
    var funcSec = uleb(wrappers.length);
    for (var j = 0; j < wrappers.length; j++) funcSec.push(TIDX[wrappers[j].arity]);
    var expSec = uleb(wrappers.length);
    for (var k = 0; k < wrappers.length; k++) {
      pushStr(expSec, 'w' + k);
      expSec.push(0);
      expSec = expSec.concat(uleb(wrappers.length + k));
    }
    var codeSec = uleb(wrappers.length);
    for (var m = 0; m < wrappers.length; m++) {
      var body = [0];
      for (var a = 0; a < wrappers[m].arity; a++) body.push(0x20, a);
      body = body.concat([0x10], uleb(m), [0x0b]);
      codeSec = codeSec.concat(uleb(body.length), body);
    }
    function sec(id, bytes) { return [id].concat(uleb(bytes.length), bytes); }
    var bytes = new Uint8Array([0, 0x61, 0x73, 0x6d, 1, 0, 0, 0]
      .concat(sec(1, typeSec), sec(2, impSec), sec(3, funcSec), sec(7, expSec), sec(10, codeSec)));
    var instance = new WebAssembly.Instance(new WebAssembly.Module(bytes), { e: imports });
    return wrappers.map(function (_, index) { return instance.exports['w' + index]; });
  }

  function wrapSingle(jsFn, arity) {
    if (typeof WebAssembly === 'object' && typeof WebAssembly.Function === 'function') {
      try {
        var params = [];
        for (var i = 0; i < arity; i++) params.push('i32');
        return new WebAssembly.Function({ parameters: params, results: [] }, jsFn);
      } catch (_) {}
    }
    return buildTrampolineModule([{ arity: arity, js: jsFn }])[0];
  }

  function getModule() {
    return (root.unityInstance && root.unityInstance.Module) || root.Module || null;
  }

  var cachedBuf = null, cachedU8 = null, cachedU16 = null, cachedU32 = null;
  function getHeaps() {
    var buf = null;
    try {
      var M = getModule();
      if (M) {
        var choices = [M.asm && M.asm.Kk, M.asm && M.asm.il, M.wasmMemory, M.HEAPU8];
        for (var i = 0; i < choices.length; i++) {
          var item = choices[i];
          if (item && item.buffer && !item.buffer.detached && item.buffer.byteLength > 0) {
            buf = item.buffer;
            break;
          }
        }
      }
    } catch (_) {}
    if (!(buf instanceof ArrayBuffer) || buf.detached) return null;
    if (cachedBuf !== buf) {
      cachedBuf = buf;
      cachedU8 = new Uint8Array(buf);
      cachedU16 = new Uint16Array(buf);
      cachedU32 = new Uint32Array(buf);
    }
    return { buf: buf, u8: cachedU8, u16: cachedU16, u32: cachedU32 };
  }

  var tableRef = null, removeFn = null, combineFn = null;
  function findTable() {
    try {
      var M = getModule();
      if (!M) return null;
      if (M.asm && M.asm.kl && typeof M.asm.kl.get === 'function') return M.asm.kl;
      if (M.wasmTable && typeof M.wasmTable.get === 'function') return M.wasmTable;
    } catch (_) {}
    return null;
  }

  function validPtr(H, p, need) {
    if (!H || !H.buf || H.buf.detached) return false;
    var u = p >>> 0, n = need == null ? 16 : need;
    return u >= 1024 && (u & 3) === 0 &&
      Number.isFinite(n) && n >= 0 && u + n <= H.buf.byteLength;
  }

  function readU32(H, p) {
    if (!H || !H.buf || H.buf.detached) return 0;
    var u = p >>> 0;
    if (u < 1024 || (u & 3) !== 0 || u + 4 > H.buf.byteLength) return 0;
    return H.u32[u >>> 2] >>> 0;
  }

  function readString(H, ptr, maxChars) {
    ptr >>>= 0;
    if (!validPtr(H, ptr, 12)) return '';
    var len = H.u32[(ptr + 8) >>> 2] | 0;
    if (len <= 0 || len > (maxChars || 96) ||
        !validPtr(H, ptr + 12, len * 2)) return '';
    var out = '', base = (ptr + 12) >>> 1;
    for (var i = 0; i < len; i++) out += String.fromCharCode(H.u16[base + i]);
    return out;
  }

  function readArray(H, arrPtr, maxN) {
    arrPtr >>>= 0;
    if (!validPtr(H, arrPtr, 16)) return null;
    if (readU32(H, arrPtr + 8) !== 0) return null;
    var n = H.u32[(arrPtr + 12) >>> 2] | 0;
    if (n < 0 || n > (maxN || 128)) return null;
    if (!validPtr(H, arrPtr, 16 + n * 4)) return null;
    return { n: n, base: (arrPtr + 16) >>> 0 };
  }

  function readStrList(H, listPtr) {
    listPtr >>>= 0;
    if (!validPtr(H, listPtr, 16)) return null;
    var size = H.u32[(listPtr + 12) >>> 2] | 0;
    var items = readU32(H, listPtr + 8), array = readArray(H, items, 2048);
    if (!array || size < 0 || size > array.n) return null;
    return { size: size, items: items };
  }

  function listStringAt(H, list, index) {
    return readString(H, readU32(H, list.items + 16 + index * 4), 64);
  }

  function coSubscribe(sprite, off, prev, cur, kind) {
    sprite >>>= 0;
    prev >>>= 0;
    cur >>>= 0;
    if (!prev || !cur || prev === cur) return;
    if (typeof removeFn !== 'function' || typeof combineFn !== 'function') {
      T.delegateOpsMissing++;
      return;
    }
    var H = getHeaps();
    if (!validPtr(H, sprite, 68) || readU32(H, sprite + off) !== cur) return;
    var cleaned;
    try { cleaned = removeFn(prev | 0, cur | 0, 0) >>> 0; }
    catch (_) { T.delegateOpErrors++; return; }
    if (!cleaned) {
      T.dedupOnly++;
      return;
    }

    H = getHeaps();
    if (!validPtr(H, sprite, 68) || readU32(H, sprite + off) !== cur) return;
    var combined;
    try { combined = combineFn(cleaned | 0, cur | 0, 0) >>> 0; }
    catch (_) { T.delegateOpErrors++; return; }
    if (!combined) {
      T.delegateOpErrors++;
      return;
    }
    H = getHeaps();
    if (!validPtr(H, sprite, 68)) {
      T.delegateOpErrors++;
      return;
    }
    if (readU32(H, sprite + off) !== cur) return;
    H.u32[(sprite + off) >>> 2] = combined;
    if (kind === 'C') T.completedCoSubscriptions++;
    else T.triggeredCoSubscriptions++;
  }

  function makeDoPlay(orig, spriteOff, preGetSpriteSlot) {
    return function (a0, a1) {
      T.a1Calls = (T.a1Calls || 0) + 1;
      a0 >>>= 0;
      var H = getHeaps(), sprite = 0, prevC = 0, prevT = 0;
      try {
        if (preGetSpriteSlot && tableRef) {
          try {
            var getter = tableRef.get(preGetSpriteSlot);
            if (typeof getter === 'function') getter(a0, 0);
          } catch (_) {}
          H = getHeaps();
        }
        if (validPtr(H, a0, spriteOff + 4)) {
          var s = readU32(H, a0 + spriteOff);
          if (s && validPtr(H, s, 68)) {
            sprite = s;
            prevC = readU32(H, s + 52);
            prevT = readU32(H, s + 56);
          }
        }
      } catch (_) { sprite = 0; }

      var M = getModule(), asm = M && M.asm;
      var hasStack = !!(asm && typeof asm.dl === 'function' &&
        typeof asm.fl === 'function' && typeof asm.el === 'function');
      var stackSaved = false, sp = 0, mayCombine = true;

      try {
        if (hasStack && (prevC || prevT)) {
          try {
            sp = asm.dl() >>> 0;
            stackSaved = true;
            var spill = asm.fl(16) >>> 0;
            H = getHeaps();
            if (!validPtr(H, spill, 16)) throw new Error('invalid delegate root spill');
            H.u32[spill >>> 2] = prevC;
            H.u32[(spill + 4) >>> 2] = prevT;
            H.u32[(spill + 8) >>> 2] = sprite;
            H.u32[(spill + 12) >>> 2] = a0;
          } catch (e) {
            T.delegateOpErrors++;
            mayCombine = false;
            note('A1 root spill failed: ' + String((e && e.message) || e));
            if (stackSaved) {
              asm.el(sp);
              stackSaved = false;
            }
          }
        } else if (prevC || prevT) {
          mayCombine = false;
        }

        orig(a0, a1);
        if (!sprite || !mayCombine) return;
        try {
          H = getHeaps();
          if (!validPtr(H, a0, spriteOff + 4) || !validPtr(H, sprite, 68) ||
              readU32(H, a0 + spriteOff) !== sprite) return;
          coSubscribe(sprite, 52, prevC, readU32(H, sprite + 52), 'C');
          H = getHeaps();
          if (!validPtr(H, a0, spriteOff + 4) || !validPtr(H, sprite, 68) ||
              readU32(H, a0 + spriteOff) !== sprite) return;
          coSubscribe(sprite, 56, prevT, readU32(H, sprite + 56), 'T');
        } catch (e2) {
          note('A1 combine failed: ' + String((e2 && e2.message) || e2));
        }
      } finally {
        if (stackSaved) {
          try { asm.el(sp); }
          catch (e3) {
            T.delegateOpErrors++;
            note('A1 stack restore failed: ' + String((e3 && e3.message) || e3));
          }
        }
      }
    };
  }

  function isStaleCallback(a0) {
    var H = getHeaps();
    try {
      if (validPtr(H, a0, 32)) {
        var ownState = readU32(H, a0 + 24);
        var fsm = readU32(H, a0 + 28);
        if (fsm && validPtr(H, fsm, 168)) {
          var activeState = readU32(H, fsm + 164);
          if (ownState !== 0 && activeState !== ownState) {
            T.staleSwallowed++;
            return true;
          }
          T.guardFired++;
        } else T.guardFailOpen++;
      } else T.guardFailOpen++;
    } catch (_) { T.guardFailOpen++; }
    return false;
  }

  function makeCbGuard4(orig) {
    return function (a0, a1, a2, a3) {
      a0 >>>= 0;
      if (isStaleCallback(a0)) return;
      orig(a0, a1, a2, a3);
    };
  }
  function makeCbGuard5(orig) {
    return function (a0, a1, a2, a3, a4) {
      a0 >>>= 0;
      if (isStaleCallback(a0)) return;
      orig(a0, a1, a2, a3, a4);
    };
  }

  function stateByName(H, fsmPtr, want) {
    fsmPtr >>>= 0;
    var array = readArray(H, readU32(H, fsmPtr + 36), 512);
    if (!array) return 0;
    for (var i = 0; i < array.n; i++) {
      var st = readU32(H, array.base + i * 4);
      if (!validPtr(H, st, 84)) continue;
      if (readString(H, readU32(H, st + 40), 96) === want) return st;
    }
    return 0;
  }

  function scanAndFixFsm(H, fsmPtr, tag, thisPtr, tplPtr) {
    fsmPtr >>>= 0;
    thisPtr >>>= 0;
    tplPtr >>>= 0;
    var kinds = {};
    if (!validPtr(H, fsmPtr, 96)) return [];
    var states = readArray(H, readU32(H, fsmPtr + 36), 512);
    if (!states || states.n <= 0) return [];
    for (var i = 0; i < states.n; i++) {
      var st = readU32(H, states.base + i * 4);
      if (!validPtr(H, st, 84)) continue;
      var ad = readU32(H, st + 80);
      if (!validPtr(H, ad, 128)) continue;
      var names = readStrList(H, readU32(H, ad + 8));
      if (names) {
        for (var k = 0; k < Math.min(names.size, 512); k++) {
          var action = listStringAt(H, names, k);
          if (!action) continue;
          if (action.indexOf('Collision2d') >= 0 || action.indexOf('CollisionStay2d') >= 0) {
            kinds.collision = 1;
          } else if (action.indexOf('Trigger2d') >= 0) {
            kinds.trigger = 1;
          } else if (action === 'FixedUpdate' || action.indexOf('MovePosition2d') >= 0 ||
              action.indexOf('SetVelocity2d') >= 0 || action.indexOf('Tween') >= 0 ||
              action.indexOf('iTween') >= 0) {
            kinds.fixedupdate = 1;
          }
        }
      }
      if (readString(H, readU32(H, st + 40), 64) === 'Idle') {
        var sp = readStrList(H, readU32(H, ad + 120));
        if (sp && sp.size >= 3) {
          var s0 = listStringAt(H, sp, 0), s1 = listStringAt(H, sp, 1);
          var s2 = listStringAt(H, sp, 2);
          if (s0 === 'HIT' && s1 === 'COLLIDE' && s2 === 'HIT') {
            var p1 = readU32(H, sp.items + 20);
            if (p1 !== 0) {
              H.u32[(sp.items + 24) >>> 2] = p1;
              T.multiWounderFixedCount++;
              pushRecent({
                at: Date.now(), tag: tag, part: 'B',
                fsm: readString(H, readU32(H, fsmPtr + 28), 64) || '?',
                thisPtr: '0x' + thisPtr.toString(16),
                templateBacked: tplPtr !== 0, fixed: 'multiwounder-HIT->COLLIDE'
              });
            }
          }
        }
      }
    }
    var result = [];
    if (kinds.collision) result.push('collision');
    if (kinds.trigger) result.push('trigger');
    if (kinds.fixedupdate) result.push('fixedupdate');
    return result;
  }

  function onBeforeInitOrAwake(thisPtr, tag) {
    thisPtr >>>= 0;
    var H = getHeaps();
    if (!validPtr(H, thisPtr, 36)) return;
    var fsm = readU32(H, thisPtr + 16), tpl = readU32(H, thisPtr + 20);
    var ehca = H.u8[thisPtr + 24] | 0, templateBacked = tpl !== 0;
    var notPre = validPtr(H, fsm, 96) && (H.u8[fsm + 89] | 0) === 0;
    var kinds = validPtr(H, fsm, 96)
      ? scanAndFixFsm(H, fsm, tag + ':pre', thisPtr, tpl) : [];
    var fixed = false;
    if (templateBacked || notPre) {
      H.u8[thisPtr + 24] = 0;
      fixed = true;
      T.templateFsmFixedCount++;
    }
    if (ehca === 1 && kinds.length > 0 && validPtr(H, fsm, 96)) {
      H.u8[fsm + 89] = 0;
      H.u8[thisPtr + 24] = 0;
      T.preprocessedResetCount++;
      fixed = true;
    }
    if (fixed) {
      T.addEventHandlersTriggeredCount++;
      pushRecent({
        at: Date.now(), tag: tag, part: 'B',
        fsm: validPtr(H, fsm, 96) ? readString(H, readU32(H, fsm + 28), 64) || '?' : '?',
        thisPtr: '0x' + thisPtr.toString(16),
        templateBacked: templateBacked, fixed: 'ehca-cleared', kinds: kinds
      });
    }
  }

  function onAfterInitOrTemplate(thisPtr, tag) {
    thisPtr >>>= 0;
    var H = getHeaps();
    if (!validPtr(H, thisPtr, 36)) return;
    var fsm = readU32(H, thisPtr + 16), tpl = readU32(H, thisPtr + 20);
    if (validPtr(H, fsm, 96)) scanAndFixFsm(H, fsm, tag + ':post', thisPtr, tpl);
  }

  function fixHornet(H, fsmPtr, fsmName, phase, thisPtr) {
    if (fsmName !== 'Control') return;
    var antic = stateByName(H, fsmPtr, 'Attack Antic');
    if (!antic) return;
    var wound = stateByName(H, fsmPtr, 'Wound');
    var transitions = readArray(H, readU32(H, antic + 72), 64);
    if (!transitions) return;
    for (var i = 0; i < transitions.n; i++) {
      var tr = readU32(H, transitions.base + i * 4);
      if (!validPtr(H, tr, 24)) continue;
      var event = readU32(H, tr + 8);
      var eventName = validPtr(H, event, 12)
        ? readString(H, readU32(H, event + 8), 48) : '';
      if (eventName !== 'NEXT') continue;
      var toName = readString(H, readU32(H, tr + 12), 96);
      if (toName === 'Wound') {
        if (wound && readU32(H, tr + 20) !== wound) {
          H.u32[(tr + 20) >>> 2] = wound;
          T.hornetRewired++;
          pushRecent({
            at: Date.now(), tag: 'hornet', part: 'C', phase: phase, fsm: fsmName,
            thisPtr: '0x' + (thisPtr >>> 0).toString(16),
            fixed: 'Attack Antic -NEXT-> toFsmState => Wound (ptr-only)'
          });
        } else T.hornetAlreadyOk++;
        continue;
      }
      if (toName !== 'Start Attack' || !wound) continue;
      H.u32[(tr + 12) >>> 2] = readU32(H, wound + 40);
      H.u32[(tr + 20) >>> 2] = wound;
      T.hornetRewired++;
      pushRecent({
        at: Date.now(), tag: 'hornet', part: 'C', phase: phase, fsm: fsmName,
        thisPtr: '0x' + (thisPtr >>> 0).toString(16),
        fixed: 'Attack Antic -NEXT-> Start Attack => Wound'
      });
    }
  }

  function findNeedleString(H, fsmPtr, needle) {
    var states = readArray(H, readU32(H, fsmPtr + 36), 512);
    if (states) {
      for (var i = 0; i < states.n; i++) {
        var st = readU32(H, states.base + i * 4);
        if (!validPtr(H, st, 84)) continue;
        var name = readU32(H, st + 40);
        if (readString(H, name, 96) === needle) return name;
        var ad = readU32(H, st + 80);
        if (validPtr(H, ad, 128)) {
          var sp = readStrList(H, readU32(H, ad + 120));
          if (sp) {
            for (var k = 0; k < Math.min(sp.size, 512); k++) {
              var p = readU32(H, sp.items + 16 + k * 4);
              if (readString(H, p, 96) === needle) return p;
            }
          }
        }
      }
    }
    var events = readArray(H, readU32(H, fsmPtr + 40), 128);
    if (events) {
      for (var j = 0; j < events.n; j++) {
        var event = readU32(H, events.base + j * 4);
        if (!validPtr(H, event, 12)) continue;
        var eventName = readU32(H, event + 8);
        if (readString(H, eventName, 96) === needle) return eventName;
      }
    }
    return 0;
  }

  function readStringVars(H, varsPtr) {
    varsPtr >>>= 0;
    if (!validPtr(H, varsPtr, 40)) return null;
    var p = readU32(H, varsPtr + 32), array = readArray(H, p, 128);
    if (array) return array;
    if (!validPtr(H, p, 16)) return null;
    var size = H.u32[(p + 12) >>> 2] | 0;
    var items = readArray(H, readU32(H, p + 8), 256);
    if (items && size >= 0 && size <= items.n) return { n: size, base: items.base };
    return null;
  }

  function fixMemoryScene(H, fsmPtr, thisPtr) {
    var vars = readStringVars(H, readU32(H, fsmPtr + 48));
    if (!vars) return;
    for (var i = 0; i < vars.n; i++) {
      var fs = readU32(H, vars.base + i * 4);
      if (!validPtr(H, fs, 32)) continue;
      if (readString(H, readU32(H, fs + 12), 64) !== 'Memory Scene') continue;
      if (readString(H, readU32(H, fs + 28), 96) !== '') {
        T.memorySceneAlreadyOk++;
        continue;
      }
      var needle = 0;
      var object = readU32(H, fs + 24);
      var objStr = readString(H, object, 96);
      if (objStr.indexOf('Memory_') === 0) {
        needle = object;
      } else {
        needle = findNeedleString(H, fsmPtr, NEEDLE_MEMORY);
      }
      if (!needle) {
        T.memorySceneNeedleMissing++;
        continue;
      }
      var fixedName = readString(H, needle, 96) || NEEDLE_MEMORY;
      H.u32[(fs + 28) >>> 2] = needle;
      if (readU32(H, fs + 24) === 0) H.u32[(fs + 24) >>> 2] = needle;
      T.memorySceneFixed++;
      pushRecent({
        at: Date.now(), tag: 'memory-scene', part: 'C',
        thisPtr: '0x' + (thisPtr >>> 0).toString(16),
        fixed: 'Memory Scene => ' + fixedName
      });
    }
  }

  var COMPAT = [
    ['Bench Control', 'Rest Burst', 'FINISHED', '<NONE>', 'Update Map', 98, 88, 44],
    ['Bench Control', 'Current Map Zone', 'FINISHED', 'Update Map', 'Start Rest', 98, 88, 44],
    ['Bench Control', 'Override Map Zone', 'FINISHED', 'Update Map', 'Start Rest', 98, 88, 44],
    ['Attack', 'Hop Up?', 'PRAY', '<NONE>', 'Pray', 18, 9, 17],
    ['FSM', 'Wait', 'ACT 3 COLLECTED', '<NONE>', 'Hide Purple Quill', 1, 1, 1]
  ];
  T.compatPatterns = COMPAT;
  T.addGuardPattern = function (row) {
    if (row && row.length >= 5) {
      COMPAT.push(row);
      return COMPAT.length;
    }
    return -1;
  };

  function applyCompat(H, fsmPtr, fsmName, phase, thisPtr) {
    for (var p = 0; p < COMPAT.length; p++) {
      var pat = COMPAT[p];
      if (pat[0] !== fsmName) continue;
      var st = stateByName(H, fsmPtr, pat[1]);
      if (!st) continue;
      var transitions = readArray(H, readU32(H, st + 72), 64);
      if (!transitions) continue;
      var found = false;
      for (var i = 0; i < transitions.n; i++) {
        var tr = readU32(H, transitions.base + i * 4);
        if (!validPtr(H, tr, 24)) continue;
        var event = readU32(H, tr + 8);
        var eventName = validPtr(H, event, 12)
          ? readString(H, readU32(H, event + 8), 48) : '';
        if (eventName !== pat[2]) continue;
        found = true;
        var toName = readString(H, readU32(H, tr + 12), 96);
        if (toName === pat[4]) {
          var resolvedTarget = stateByName(H, fsmPtr, pat[4]);
          if (resolvedTarget && readU32(H, tr + 20) !== resolvedTarget) {
            H.u32[(tr + 20) >>> 2] = resolvedTarget;
            T.compatApplied++;
            pushRecent({
              at: Date.now(), tag: 'compat', part: 'C', phase: phase,
              fsm: fsmName, state: pat[1], event: pat[2],
              fixed: 'toFsmState => ' + pat[4] + ' (ptr-only)',
              thisPtr: '0x' + (thisPtr >>> 0).toString(16)
            });
          }
          continue;
        }
        if (toName !== pat[3]) continue;
        var target = stateByName(H, fsmPtr, pat[4]);
        if (!target) {
          T.compatSkippedTargetMissing++;
          continue;
        }
        H.u32[(tr + 12) >>> 2] = readU32(H, target + 40);
        H.u32[(tr + 20) >>> 2] = target;
        T.compatApplied++;
        pushRecent({
          at: Date.now(), tag: 'compat', part: 'C', phase: phase,
          fsm: fsmName, state: pat[1], event: pat[2],
          fixed: pat[3] + ' => ' + pat[4],
          thisPtr: '0x' + (thisPtr >>> 0).toString(16)
        });
      }
      if (!found && pat[3] === '<NONE>') T.compatMissingTransition++;
    }
    for (var name in T.guardCoverage) {
      if (fsmName && fsmName.indexOf(name) >= 0) T.guardCoverage[name].observed++;
    }
  }

  function onFsmPartC(thisPtr, phase) {
    thisPtr >>>= 0;
    var H = getHeaps();
    if (!validPtr(H, thisPtr, 36)) return;
    var fsm = readU32(H, thisPtr + 16);
    if (!validPtr(H, fsm, 176)) return;
    var name = readString(H, readU32(H, fsm + 28), 64);
    try { fixHornet(H, fsm, name, phase, thisPtr); } catch (_) {}
    try { fixMemoryScene(H, fsm, thisPtr); } catch (_) {}
    if (phase === 'post') {
      try { applyCompat(H, fsm, name, phase, thisPtr); } catch (_) {}
    }
  }

  function collectPending(table) {
    var jobs = [];
    function want(slot, arity, make) {
      if (T.originals[slot]) return;
      if (typeof table.length === 'number' && slot >= table.length) {
        note('slot ' + slot + ' beyond table length');
        return;
      }
      var original;
      try { original = table.get(slot); } catch (_) { return; }
      if (typeof original !== 'function') return;
      jobs.push({ slot: slot, arity: arity, orig: original, make: make });
    }

    /* A2 must be written before any A1 DoPlay/DoWatch wrapper. */
    A2_HOOKS.forEach(function (h) {
      want(h[0], h[2], function (orig) {
        return h[2] === 4 ? makeCbGuard4(orig) : makeCbGuard5(orig);
      });
    });
    A1_HOOKS.forEach(function (h) {
      want(h.slot, 2, function (orig) {
        return makeDoPlay(orig, h.spriteOff, h.preGetSprite);
      });
    });

    want(SLOT_AWAKE, 2, function (orig) {
      return function (a0, a1) {
        T.awakeCalls++;
        try { onBeforeInitOrAwake(a0 >>> 0, 'Awake'); } catch (_) {}
        try { onFsmPartC(a0 >>> 0, 'pre'); } catch (_) {}
        orig(a0, a1);
        try { onAfterInitOrTemplate(a0 >>> 0, 'Awake'); } catch (_) {}
        try { onFsmPartC(a0 >>> 0, 'post'); } catch (_) {}
      };
    });
    want(SLOT_INIT, 2, function (orig) {
      return function (a0, a1) {
        T.initCalls++;
        try { onBeforeInitOrAwake(a0 >>> 0, 'Init'); } catch (_) {}
        try { onFsmPartC(a0 >>> 0, 'pre'); } catch (_) {}
        orig(a0, a1);
        try { onAfterInitOrTemplate(a0 >>> 0, 'Init'); } catch (_) {}
        try { onFsmPartC(a0 >>> 0, 'post'); } catch (_) {}
      };
    });
    want(SLOT_INIT_TEMPLATE, 2, function (orig) {
      return function (a0, a1) {
        T.initTemplateCalls++;
        orig(a0, a1);
        try { onAfterInitOrTemplate(a0 >>> 0, 'InitTemplate'); } catch (_) {}
        try { onFsmPartC(a0 >>> 0, 'post'); } catch (_) {}
      };
    });
    want(SLOT_ADD_HANDLERS, 2, function (orig) {
      return function (a0, a1) {
        T.addHandlersObserved++;
        orig(a0, a1);
      };
    });
    return jobs;
  }

  var ALL_HOOK_SLOTS = A2_HOOKS.map(function (h) { return h[0]; })
    .concat(A1_HOOKS.map(function (h) { return h.slot; }),
      [SLOT_AWAKE, SLOT_INIT, SLOT_INIT_TEMPLATE, SLOT_ADD_HANDLERS]);

  function hookAll() {
    if (T.installing || T.rollbackFailed) return false;
    var table = findTable();
    if (!table) return false;
    if (T.hookedTable && T.hookedTable !== table && T.hookedSlots.length > 0) {
      note('table changed while existing hooks remain owned');
      return false;
    }
    T.hookedTable = table;
    tableRef = table;
    if (T.installed && T.hookedCount === 25) return true;

    try {
      for (var p = 0; p < ALL_HOOK_SLOTS.length; p++) {
        var slot = ALL_HOOK_SLOTS[p];
        if ((typeof table.length === 'number' && slot >= table.length) ||
            typeof table.get(slot) !== 'function') return false;
      }
    } catch (_) { return false; }

    removeFn = null;
    combineFn = null;
    try {
      var rf = table.get(SLOT_REMOVE), cf = table.get(SLOT_COMBINE);
      if (typeof rf === 'function') removeFn = rf;
      if (typeof cf === 'function') combineFn = cf;
    } catch (_) {}
    if (typeof removeFn !== 'function' || typeof combineFn !== 'function') {
      note('Delegate.Remove/Combine slots unavailable; A1 will fail open');
    }

    T.installing = true;
    try {
      var jobs = collectPending(table);
      if (jobs.length + T.hookedSlots.length !== 25) return false;
      if (!jobs.length) {
        T.hookedCount = T.hookedSlots.length;
        T.installed = T.hookedCount === 25;
        return T.installed;
      }

      var wrappers = jobs.map(function (job) {
        return { arity: job.arity, js: job.make(job.orig) };
      });
      var trampolines;
      var useWasm = typeof WebAssembly !== 'undefined' &&
        typeof WebAssembly.Table === 'function' && table instanceof WebAssembly.Table;
      if (!useWasm) {
        trampolines = wrappers.map(function (w) { return w.js; });
      } else {
        try {
          trampolines = buildTrampolineModule(wrappers);
          T.trampolineBatches = (T.trampolineBatches || 0) + 1;
        } catch (e) {
          note('single-module build failed, per-hook fallback: ' +
            String((e && e.message) || e));
          trampolines = wrappers.map(function (w) {
            try { return wrapSingle(w.js, w.arity); } catch (_) { return null; }
          });
        }
      }
      if (trampolines.some(function (fn) { return typeof fn !== 'function'; })) {
        T.typeErrors++;
        return false;
      }

      var attempted = [];
      try {
        for (var c = 0; c < jobs.length; c++) {
          if (table.get(jobs[c].slot) !== jobs[c].orig) {
            throw new Error('slot changed during preparation: ' + jobs[c].slot);
          }
        }
        for (var i = 0; i < jobs.length; i++) {
          try {
            trampolines[i].__ss914 = true;
            trampolines[i].__ss954 = true;
          } catch (_) {}
          attempted.push(i);
          table.set(jobs[i].slot, trampolines[i]);
          if (table.get(jobs[i].slot) !== trampolines[i]) {
            throw new Error('table.set did not retain ' + jobs[i].slot);
          }
        }
      } catch (e2) {
        T.typeErrors++;
        note('hook installation failed: ' + String((e2 && e2.message) || e2));
        var rollbackOK = true;
        for (var r = attempted.length - 1; r >= 0; r--) {
          var index = attempted[r];
          try {
            table.set(jobs[index].slot, jobs[index].orig);
            if (table.get(jobs[index].slot) !== jobs[index].orig) rollbackOK = false;
          } catch (re) {
            rollbackOK = false;
            note('rollback failed at ' + jobs[index].slot + ': ' +
              String((re && re.message) || re));
          }
        }
        T.rollbackFailed = !rollbackOK;
        T.installed = false;
        return false;
      }

      for (var j = 0; j < jobs.length; j++) {
        T.originals[jobs[j].slot] = jobs[j].orig;
        if (T.hookedSlots.indexOf(jobs[j].slot) < 0) T.hookedSlots.push(jobs[j].slot);
      }
      if (useWasm && !T.originals[SLOT_PREPROCESS] &&
          (typeof table.length !== 'number' || SLOT_PREPROCESS < table.length)) {
        try {
          var origPre = table.get(SLOT_PREPROCESS);
          if (typeof origPre === 'function') {
            var preWrap = wrapSingle(function (a0, a1) {
              T.preprocessCalls = (T.preprocessCalls || 0) + 1;
              try { onBeforeInitOrAwake(a0 >>> 0, 'Preprocess'); } catch (_) {}
              try { onFsmPartC(a0 >>> 0, 'pre'); } catch (_) {}
              origPre(a0, a1);
              try { onAfterInitOrTemplate(a0 >>> 0, 'Preprocess'); } catch (_) {}
              try { onFsmPartC(a0 >>> 0, 'post'); } catch (_) {}
            }, 2);
            table.set(SLOT_PREPROCESS, preWrap);
            if (table.get(SLOT_PREPROCESS) === preWrap) {
              T.originals[SLOT_PREPROCESS] = origPre;
              T.preprocessHooked = true;
            }
          }
        } catch (pe914) {
          note('Preprocess 91613 hook failed: ' + String((pe914 && pe914.message) || pe914));
        }
      }
      T.hookedCount = T.hookedSlots.length;
      T.installed = T.hookedCount === 25;
      if (T.installed && !T.installedAt) T.installedAt = new Date().toISOString();
      return T.installed;
    } finally {
      T.installing = false;
    }
  }

  T.hookAll = hookAll;
  T.slots = {
    remove: SLOT_REMOVE, combine: SLOT_COMBINE,
    a1: A1_HOOKS.map(function (h) { return h.slot; }),
    a2: A2_HOOKS.map(function (h) { return h[0]; }),
    awake: SLOT_AWAKE, init: SLOT_INIT,
    initTemplate: SLOT_INIT_TEMPLATE, addHandlers: SLOT_ADD_HANDLERS
  };
  try { hookAll(); } catch (_) {}
  var polls = 0;
  var timer = typeof window === 'undefined' ? null : setInterval(function () {
    polls++;
    var ok = false;
    try { ok = hookAll(); } catch (_) {}
    if (ok || T.rollbackFailed || polls >= 240) {
      try { clearInterval(timer); } catch (_) {}
      if (ok) note('hooked after ' + polls + ' poll(s)');
    }
  }, 500);

  root.__ssRootATk2dAndFsmParityStatus954 =
    root.__ssRootATk2dAndFsmParityStatus933 =
    root.__ssRootATk2dAndFsmParityStatus914 = function () {
      try { hookAll(); } catch (_) {}
      return {
        patchId: T.patchId, version: T.version,
        installed: T.installed, installedAt: T.installedAt,
        hookedCount: T.hookedCount, hookedSlots: T.hookedSlots.slice(),
        chainedToPrior: T.chainedToPrior.slice(),
        completedCoSubscriptions: T.completedCoSubscriptions,
        triggeredCoSubscriptions: T.triggeredCoSubscriptions,
        dedupOnly: T.dedupOnly, delegateOpErrors: T.delegateOpErrors,
        delegateOpsMissing: T.delegateOpsMissing,
        staleSwallowed: T.staleSwallowed, guardFired: T.guardFired,
        guardFailOpen: T.guardFailOpen,
        awakeCalls: T.awakeCalls, initCalls: T.initCalls,
        initTemplateCalls: T.initTemplateCalls,
        templateFsmFixedCount: T.templateFsmFixedCount,
        preprocessedResetCount: T.preprocessedResetCount,
        multiWounderFixedCount: T.multiWounderFixedCount,
        addEventHandlersTriggeredCount: T.addEventHandlersTriggeredCount,
        addHandlersObserved: T.addHandlersObserved,
        hornetRewired: T.hornetRewired, hornetAlreadyOk: T.hornetAlreadyOk,
        memorySceneFixed: T.memorySceneFixed,
        memorySceneAlreadyOk: T.memorySceneAlreadyOk,
        memorySceneNeedleMissing: T.memorySceneNeedleMissing,
        compatApplied: T.compatApplied,
        compatSkippedTargetMissing: T.compatSkippedTargetMissing,
        compatMissingTransition: T.compatMissingTransition,
        compatPatterns: COMPAT.length,
        guardCoverage: JSON.parse(JSON.stringify(T.guardCoverage)),
        typeErrors: T.typeErrors, rollbackFailed: T.rollbackFailed,
        recent: T.recent.slice(-20), notes: T.notes.slice(-20)
      };
    };
})(typeof window !== 'undefined' ? window : globalThis);
  })();
})(typeof window !== "undefined" ? window : globalThis);
/* [L7_954_ROOT_A_954_END] */
/* [L7_919_ROOT_A_END] */
/* [L8_922_DEPARTURE921_BAKED_BEGIN] */
/* baked inner: webgl_departure_reconciler_patch954.js */
(function(_r954){
  if (_r954.__ssDeparture921Loaded || _r954.__ssDepartureReconciler921) return;
  _r954.__ssDeparture921Loaded = true;
  (function() {
// Task 954: helper preflight, transactional installation, array-capacity
// validation, and finite water-height clamping. Existing 921/933/948 APIs remain.

const SLOTS = {
  minimal: 54784, warrior: 54787, reaper: 54788, hunter: 54790, wanderer: 54791,
  clearLite: 55108,
  hitMax: 54711, addQueued: 52764, enterQuick: 54628, resetLB: 54714,
  maxHealth: 54818, clearEffects: 55107,
  getInstance: 30241, getGameState: 52618,
  waterFixed: 64562
};

const OFF = {
  heroLifeblood: 2096,
  gmQueued: 264,
  gmHero: 344,
  heroPD: 1024,
  pdBlue: 84,
  floatersList: 24,
  listCount: 12, listItems: 8, itemsData: 16,
  floaterHeight: 20
};

const GAMESTATE_CUTSCENE_LIKE = 7;
const BLUE_MAX = 9;
const FLOAT_HEIGHT_FALLBACK = 0.5;

const state = {
  installed: false,
  installing: false,
  rollbackFailed: false,
  table: null,
  memory: null,
  orig: {},
  wrappers: {},
  queuedLB: false,
  clearLite: false,
  hookedCount: 0,
  hookedSlots: [],
  typeErrors: 0,
  backend: null,
  notes: [],
  stats: null
};

function resetStats() {
  state.stats = {
    minimal: 0, hitMax: 0, addQueued: 0, maxHealth: 0,
    clearEffects: 0, clearLite: 0, water: 0, waterClamped: 0,
    invalidPtrSkips: 0, indirectRootCalls: 0, indirectHookCount: 0
  };
}
resetStats();

function note921(message) {
  if (state.notes.length < 200) state.notes.push(String(message));
}

let cachedBuf = null;
let cachedViews = null;

function mem() {
  const b = state.memory && state.memory.buffer;
  if (!b || !(b instanceof ArrayBuffer) || b.detached) return null;
  if (cachedBuf !== b) {
    cachedBuf = b;
    cachedViews = {
      buf: b,
      u8: new Uint8Array(b),
      i32: new Int32Array(b),
      u32: new Uint32Array(b),
      f32: new Float32Array(b)
    };
  }
  return cachedViews;
}

function validPtr(m, p, need) {
  if (!m || m.buf.detached) return false;
  const u = p >>> 0;
  const req = need == null ? 4 : need;
  return u >= 1024 && (u & 3) === 0 &&
    Number.isFinite(req) && req >= 0 && u + req <= m.buf.byteLength;
}

function T(slot) { return state.table.get(slot); }

function gmInstance() {
  try { return T(SLOTS.getInstance)(0) >>> 0; } catch (_) { return 0; }
}

function gameState(gm) {
  const gmu = gm >>> 0;
  if (!gmu) return -1;
  try { return T(SLOTS.getGameState)(gm, gm) | 0; } catch (_) { return -1; }
}

function trampMinimal(t, d) {
  state.stats.minimal++;
  state.orig.minimal(t, d);
  T(SLOTS.warrior)(t, t);
  T(SLOTS.reaper)(t, t);
  const gm = gmInstance();
  const st = gameState(gm);
  if (st !== GAMESTATE_CUTSCENE_LIKE && !state.clearLite) T(SLOTS.hunter)(t, t);
  T(SLOTS.wanderer)(t, t);
}

function trampClearLite(t, d) {
  state.stats.clearLite++;
  const prev = state.clearLite;
  state.clearLite = true;
  try { return state.orig.clearLite(t, d); }
  finally { state.clearLite = prev; }
}

function trampHitMax(t, d) {
  state.stats.hitMax++;
  const tu = t >>> 0;
  let m = mem();
  if (!validPtr(m, tu, OFF.heroLifeblood + 1)) {
    state.stats.invalidPtrSkips++;
    return;
  }
  const lbOff = tu + OFF.heroLifeblood;
  if (!m.u8[lbOff]) {
    m.u8[lbOff] = 1;
    const gm = gmInstance();
    m = mem();
    if (state.queuedLB && gm && validPtr(m, gm, OFF.gmQueued + 4) &&
        m.i32[(gm + OFF.gmQueued) >>> 2] === 0) {
      T(SLOTS.enterQuick)(t, t);
    }
  }
}

function trampAddQueued(gm, d) {
  state.stats.addQueued++;
  const r = state.orig.addQueued(gm, d);
  const gmu = gm >>> 0;
  const m = mem();
  if (!validPtr(m, gmu, OFF.gmHero + 4)) {
    state.stats.invalidPtrSkips++;
    return r;
  }
  const hero = m.u32[(gmu + OFF.gmHero) >>> 2] >>> 0;
  if (!validPtr(m, hero, OFF.heroLifeblood + 1)) return r;
  if (m.u8[hero + OFF.heroLifeblood]) return r;
  const q = m.i32[(gmu + OFF.gmQueued) >>> 2] | 0;
  const pd = m.u32[(hero + OFF.heroPD) >>> 2] >>> 0;
  if (!validPtr(m, pd, OFF.pdBlue + 4)) return r;
  const blue = m.i32[(pd + OFF.pdBlue) >>> 2] | 0;
  if (q > 0 && q + blue >= BLUE_MAX) {
    state.queuedLB = true;
    m.u8[hero + OFF.heroLifeblood] = 1;
    T(SLOTS.enterQuick)(hero, hero);
  }
  return r;
}

function trampMaxHealth(t, d) {
  state.stats.maxHealth++;
  T(SLOTS.resetLB)(t, t);
  return state.orig.maxHealth(t, d);
}

function trampClearEffects(t, d) {
  state.stats.clearEffects++;
  state.queuedLB = false;
  T(SLOTS.resetLB)(t, t);
  return state.orig.clearEffects(t, d);
}

function trampWaterFixed(t, d) {
  state.stats.water++;
  const tu = t >>> 0;
  const m = mem();
  if (validPtr(m, tu, OFF.floatersList + 4)) {
    const list = m.u32[(tu + OFF.floatersList) >>> 2] >>> 0;
    if (validPtr(m, list, OFF.listCount + 4)) {
      const n = m.i32[(list + OFF.listCount) >>> 2] | 0;
      const items = m.u32[(list + OFF.listItems) >>> 2] >>> 0;
      if (n > 0 && n < 100000 &&
          validPtr(m, items, OFF.itemsData) &&
          n <= m.u32[(items + 12) >>> 2] &&
          validPtr(m, items, OFF.itemsData + n * 4)) {
        for (let i = 0; i < n; i++) {
          const floater = m.u32[(items + OFF.itemsData + i * 4) >>> 2] >>> 0;
          if (!validPtr(m, floater, OFF.floaterHeight + 4)) continue;
          const index = (floater + OFF.floaterHeight) >>> 2;
          const h = m.f32[index];
          if (!Number.isFinite(h) || !(h >= 0.01)) {
            m.f32[index] = FLOAT_HEIGHT_FALLBACK;
            state.stats.waterClamped++;
          }
        }
      }
    }
  } else {
    state.stats.invalidPtrSkips++;
  }
  return state.orig.waterFixed(t, d);
}

const TRAMPS = [
  ['minimal', trampMinimal], ['clearLite', trampClearLite],
  ['hitMax', trampHitMax], ['addQueued', trampAddQueued],
  ['maxHealth', trampMaxHealth], ['clearEffects', trampClearEffects],
  ['waterFixed', trampWaterFixed]
];

function uleb921(v) {
  const out = [];
  let x = v >>> 0;
  do {
    let b = x & 0x7f;
    x >>>= 7;
    if (x !== 0) b |= 0x80;
    out.push(b);
  } while (x !== 0);
  return out;
}

function pushStr921(arr, s) {
  arr.push(s.length);
  for (let i = 0; i < s.length; i++) arr.push(s.charCodeAt(i) & 0xff);
}

function buildTrampolineModule(wrappers) {
  const typeSec = [1, 0x60, 2, 0x7f, 0x7f, 0];
  let impSec = uleb921(wrappers.length);
  const imports = {};
  for (let i = 0; i < wrappers.length; i++) {
    impSec.push(1, 0x65);
    pushStr921(impSec, 'f' + i);
    impSec.push(0, 0);
    imports['f' + i] = wrappers[i].js;
  }
  let funcSec = uleb921(wrappers.length);
  for (let i = 0; i < wrappers.length; i++) funcSec.push(0);
  let expSec = uleb921(wrappers.length);
  for (let i = 0; i < wrappers.length; i++) {
    pushStr921(expSec, 'w' + i);
    expSec.push(0);
    expSec = expSec.concat(uleb921(wrappers.length + i));
  }
  let codeSec = uleb921(wrappers.length);
  for (let i = 0; i < wrappers.length; i++) {
    const body = [0, 0x20, 0, 0x20, 1, 0x10].concat(uleb921(i), [0x0b]);
    codeSec = codeSec.concat(uleb921(body.length), body);
  }
  const sec = (id, bytes) => [id].concat(uleb921(bytes.length), bytes);
  const bytes = new Uint8Array([0, 0x61, 0x73, 0x6d, 1, 0, 0, 0]
    .concat(sec(1, typeSec), sec(2, impSec), sec(3, funcSec), sec(7, expSec), sec(10, codeSec)));
  const inst = new WebAssembly.Instance(new WebAssembly.Module(bytes), { e: imports });
  return wrappers.map((_, index) => inst.exports['w' + index]);
}

function wrapSingle921(jsFn) {
  if (typeof WebAssembly === 'object' && typeof WebAssembly.Function === 'function') {
    try {
      return new WebAssembly.Function({ parameters: ['i32', 'i32'], results: [] }, jsFn);
    } catch (_) {}
  }
  return buildTrampolineModule([{ arity: 2, js: jsFn }])[0];
}

function buildTypedTramp921(nParams, hasRet, jsFn) {
  const pBytes = [];
  for (let i = 0; i < nParams; i++) pBytes.push(0x7f);
  const rBytes = hasRet ? [1, 0x7f] : [0];
  const typeSec = [1, 0x60, nParams].concat(pBytes, rBytes);
  const impSec = [1, 1, 0x65, 1, 0x66, 0, 0];
  const funcSec = [1, 0];
  const expSec = [1, 1, 0x74, 0, 1];
  const body = [0];
  for (let i = 0; i < nParams; i++) body.push(0x20, i);
  body.push(0x10, 0, 0x0b);
  const codeSec = [1].concat(uleb921(body.length), body);
  const sec = (id, b) => [id].concat(uleb921(b.length), b);
  const bytes = new Uint8Array([0, 0x61, 0x73, 0x6d, 1, 0, 0, 0]
    .concat(sec(1, typeSec), sec(2, impSec), sec(3, funcSec), sec(7, expSec), sec(10, codeSec)));
  return new WebAssembly.Instance(new WebAssembly.Module(bytes), { e: { f: jsFn } }).exports.t;
}

function heroFromGm921() {
  const gm = gmInstance();
  const m = mem();
  if (!gm || !validPtr(m, gm, OFF.gmHero + 4)) return 0;
  const h = m.u32[(gm + OFF.gmHero) >>> 2] >>> 0;
  return validPtr(m, h, OFF.heroLifeblood + 1) ? h : 0;
}

function applyQueuedLBCheck921() {
  const gmu = gmInstance();
  const m = mem();
  if (!gmu || !validPtr(m, gmu, OFF.gmHero + 4)) return;
  const hero = m.u32[(gmu + OFF.gmHero) >>> 2] >>> 0;
  if (!validPtr(m, hero, OFF.heroLifeblood + 1)) return;
  if (m.u8[hero + OFF.heroLifeblood]) return;
  const q = m.i32[(gmu + OFF.gmQueued) >>> 2] | 0;
  const pd = m.u32[(hero + OFF.heroPD) >>> 2] >>> 0;
  if (!validPtr(m, pd, OFF.pdBlue + 4)) return;
  const blue = m.i32[(pd + OFF.pdBlue) >>> 2] | 0;
  if (q > 0 && q + blue >= BLUE_MAX) {
    state.queuedLB = true;
    m.u8[hero + OFF.heroLifeblood] = 1;
    T(SLOTS.enterQuick)(hero, hero);
  }
}

function applyCrestMinimal921(hero, skipHunter) {
  if (!hero) return;
  state.stats.minimal++;
  T(SLOTS.warrior)(hero, hero);
  T(SLOTS.reaper)(hero, hero);
  if (!skipHunter && !state.clearLite) {
    const st = gameState(gmInstance());
    if (st !== GAMESTATE_CUTSCENE_LIKE) T(SLOTS.hunter)(hero, hero);
  }
  T(SLOTS.wanderer)(hero, hero);
}

function applyResetLB921(clearQueued) {
  if (clearQueued) state.queuedLB = false;
  const hero = heroFromGm921();
  if (hero) T(SLOTS.resetLB)(hero, hero);
  return hero;
}

function installIndirectRoots921(table) {
  /* Stage 1003: hook 0-direct-caller indirect roots for the 5 Patch 921 methods
     whose table slots are bypassed by IL2CPP direct WASM calls. */
  state.indirectOriginals = state.indirectOriginals || {};
  state.indirectWrappers = state.indirectWrappers || {};
  let lastUpdateGameState = -1;
  function addRoot(slot, nParams, hasRet, make) {
    if (state.indirectOriginals[slot]) return;
    if ((typeof table.length === 'number' && slot >= table.length) ||
        typeof table.get(slot) !== 'function') return;
    try {
      const orig = table.get(slot);
      const wrapped = buildTypedTramp921(nParams, hasRet, make(orig));
      table.set(slot, wrapped);
      if (table.get(slot) === wrapped) {
        state.indirectOriginals[slot] = orig;
        state.indirectWrappers[slot] = wrapped;
        state.stats.indirectHookCount++;
      }
    } catch (e) {
      note921('indirectRoot(' + slot + ') failed: ' + String((e && e.message) || e));
    }
  }
  /* AddBlueHealthQueued callers: ScuttlerControl (62839), HealthFlyer (54127) */
  const wrapQueued = (orig) => (a0, a1) => {
    state.stats.indirectRootCalls++;
    state.stats.addQueued++;
    orig(a0, a1);
    try { applyQueuedLBCheck921(); } catch (_) {}
  };
  addRoot(62839, 2, false, wrapQueued);
  addRoot(54127, 2, false, wrapQueued);
  /* ClearHeroEffects (73869), ClearHeroEffectsInstant (73871) */
  const wrapClearFull = (orig) => (a0, a1) => {
    state.stats.indirectRootCalls++;
    state.stats.clearEffects++;
    let hero = 0;
    try { hero = applyResetLB921(true); } catch (_) {}
    const prevLite = state.clearLite;
    state.clearLite = true;
    try { orig(a0, a1); }
    finally { state.clearLite = prevLite; }
    try { applyCrestMinimal921(hero || heroFromGm921(), true); } catch (_) {}
  };
  addRoot(73869, 2, false, wrapClearFull);
  addRoot(73871, 2, false, wrapClearFull);
  /* ClearHeroEffectsLite (73873) */
  addRoot(73873, 2, false, (orig) => (a0, a1) => {
    state.stats.indirectRootCalls++;
    state.stats.clearLite++;
    const prevLite = state.clearLite;
    state.clearLite = true;
    try { orig(a0, a1); }
    finally { state.clearLite = prevLite; }
    try { applyCrestMinimal921(heroFromGm921(), true); } catch (_) {}
  });
  /* MaxHealth callers: HeroSlabCapture::ApplyCaptured (55570, (i32)->()),
     BossSequenceController::<SetupBossScene>b__1 (46736, (i32,i32)->()) */
  addRoot(55570, 1, false, (orig) => (a0) => {
    state.stats.indirectRootCalls++;
    state.stats.maxHealth++;
    try { applyResetLB921(false); } catch (_) {}
    orig(a0);
    try { applyCrestMinimal921(heroFromGm921(), false); } catch (_) {}
  });
  addRoot(46736, 2, false, (orig) => (a0, a1) => {
    state.stats.indirectRootCalls++;
    state.stats.maxHealth++;
    try { applyResetLB921(false); } catch (_) {}
    orig(a0, a1);
    try { applyCrestMinimal921(heroFromGm921(), false); } catch (_) {}
  });
  /* HeroController/<Respawn>d__998::MoveNext (55255, (i32,i32)->(i32)) */
  addRoot(55255, 2, true, (orig) => (a0, a1) => {
    const m = mem();
    const st = validPtr(m, a0 >>> 0, 12) ? (m.i32[((a0 >>> 0) + 8) >>> 2] | 0) : -1;
    if (st === 0) {
      state.stats.indirectRootCalls++;
      state.stats.clearEffects++;
      state.stats.maxHealth++;
      try { applyResetLB921(true); } catch (_) {}
    }
    const r = orig(a0, a1);
    if ((r | 0) === 0) {
      try { applyCrestMinimal921(heroFromGm921(), false); } catch (_) {}
    }
    return r;
  });
  /* HeroController::ResetAllCrestState (54785, EventRegister TOOL EQUIPS CHANGED) & Start (54593) */
  const wrapCrest = (orig) => (a0, a1) => {
    state.stats.indirectRootCalls++;
    orig(a0, a1);
    try { applyCrestMinimal921(a0 >>> 0, false); } catch (_) {}
  };
  addRoot(54785, 2, false, wrapCrest);
  addRoot(54593, 2, false, wrapCrest);
  /* HeroController::Update (54599): edge-triggered cutscene ResetAllCrestStateMinimal(false) */
  addRoot(54599, 2, false, (orig) => (a0, a1) => {
    orig(a0, a1);
    const st = gameState(gmInstance());
    if (st === GAMESTATE_CUTSCENE_LIKE && lastUpdateGameState !== GAMESTATE_CUTSCENE_LIKE) {
      state.stats.indirectRootCalls++;
      try { applyCrestMinimal921(a0 >>> 0, true); } catch (_) {}
    }
    lastUpdateGameState = st;
  });
  /* Maggot crest resets: SetHeroMaggoted (79641), MaggotRegion::OnHeroEnteredWater (58346),
     UnMaggotRegion/<UnMaggot>d__18 (66709), MaggotRegion/<HeroInMaggotRegion>d__36 (58360) */
  addRoot(79641, 2, false, (orig) => (a0, a1) => {
    state.stats.indirectRootCalls++;
    orig(a0, a1);
    try { applyCrestMinimal921(heroFromGm921(), false); } catch (_) {}
  });
  addRoot(58346, 3, false, (orig) => (a0, a1, a2) => {
    state.stats.indirectRootCalls++;
    orig(a0, a1, a2);
    try { applyCrestMinimal921(heroFromGm921(), false); } catch (_) {}
  });
  const wrapMaggotCo = (orig) => (a0, a1) => {
    const r = orig(a0, a1);
    if ((r | 0) === 0) {
      state.stats.indirectRootCalls++;
      try { applyCrestMinimal921(heroFromGm921(), false); } catch (_) {}
    }
    return r;
  };
  addRoot(66709, 2, true, wrapMaggotCo);
  addRoot(58360, 2, true, wrapMaggotCo);
}

function install921(env) {
  if (state.installed || state.installing || state.rollbackFailed) return false;
  if (!env || !env.table || !env.memory) throw new Error('install921 needs {table, memory}');
  const table = env.table;
  if (typeof table.get !== 'function' || typeof table.set !== 'function') {
    throw new TypeError('install921 needs a table with get/set');
  }
  const useWasm = typeof WebAssembly !== 'undefined' &&
    typeof WebAssembly.Table === 'function' && table instanceof WebAssembly.Table;
  const needHelpers = useWasm || (typeof table.length === 'number' && table.length > 100000);
  const helperKeys = [
    'warrior', 'reaper', 'hunter', 'wanderer',
    'enterQuick', 'resetLB', 'getInstance', 'getGameState'
  ];
  const required = TRAMPS.map(([key]) => key).concat(needHelpers ? helperKeys : []);
  const originals = {};
  try {
    for (const key of required) {
      const slot = SLOTS[key];
      if ((typeof table.length === 'number' && slot >= table.length) ||
          typeof table.get(slot) !== 'function') {
        note921('preflight failed at ' + key + ' (' + slot + ')');
        return false;
      }
    }
    for (const [key] of TRAMPS) originals[key] = table.get(SLOTS[key]);
  } catch (e) {
    note921('preflight threw: ' + String((e && e.message) || e));
    return false;
  }

  state.installing = true;
  try {
    let exps;
    let backend;
    if (!useWasm) {
      exps = TRAMPS.map(([, fn]) => fn);
      backend = 'js';
    } else {
      try {
        exps = buildTrampolineModule(TRAMPS.map(([, fn]) => ({ arity: 2, js: fn })));
        backend = 'wasm';
      } catch (e) {
        note921('single-module build failed, per-hook fallback: ' + String((e && e.message) || e));
        exps = TRAMPS.map(([, fn]) => {
          try { return wrapSingle921(fn); } catch (_) { return null; }
        });
        backend = 'wasm-fallback';
      }
    }
    if (!exps || exps.length !== 7 || exps.some(fn => typeof fn !== 'function')) {
      state.typeErrors++;
      return false;
    }

    state.table = table;
    state.memory = env.memory;
    state.orig = originals;
    cachedBuf = null;
    cachedViews = null;
    const attempted = [];
    try {
      for (let i = 0; i < TRAMPS.length; i++) {
        const key = TRAMPS[i][0];
        if (table.get(SLOTS[key]) !== originals[key]) {
          throw new Error('slot changed during preparation: ' + SLOTS[key]);
        }
      }
      for (let i = 0; i < TRAMPS.length; i++) {
        const key = TRAMPS[i][0];
        try {
          exps[i].__ss921 = true;
          exps[i].__ss933 = true;
          exps[i].__ss948 = true;
          exps[i].__ss954 = true;
        } catch (_) {}
        attempted.push(key);
        table.set(SLOTS[key], exps[i]);
        if (table.get(SLOTS[key]) !== exps[i]) {
          throw new Error('table.set did not retain ' + SLOTS[key]);
        }
      }
    } catch (e) {
      state.typeErrors++;
      note921('installation failed: ' + String((e && e.message) || e));
      let rollbackOK = true;
      for (let i = attempted.length - 1; i >= 0; i--) {
        const key = attempted[i];
        try {
          table.set(SLOTS[key], originals[key]);
          if (table.get(SLOTS[key]) !== originals[key]) rollbackOK = false;
        } catch (re) {
          rollbackOK = false;
          note921('rollback failed at ' + SLOTS[key] + ': ' + String((re && re.message) || re));
        }
      }
      state.rollbackFailed = !rollbackOK;
      if (rollbackOK) {
        state.orig = {};
        state.table = null;
        state.memory = null;
      }
      state.hookedSlots = [];
      state.hookedCount = 0;
      return false;
    }

    state.wrappers = {};
    for (let i = 0; i < TRAMPS.length; i++) state.wrappers[TRAMPS[i][0]] = exps[i];
    state.backend = backend;
    state.hookedSlots = TRAMPS.map(([key]) => SLOTS[key]);
    state.hookedCount = state.hookedSlots.length;
    state.installed = state.hookedCount === 7;
    if (state.installed && useWasm) {
      installIndirectRoots921(table);
    }
    return state.installed;
  } finally {
    state.installing = false;
  }
}

function uninstall921() {
  if (!state.installed || state.installing) return false;
  const changed = [];
  try {
    for (const [key] of TRAMPS) {
      if (state.table.get(SLOTS[key]) !== state.wrappers[key]) {
        note921('uninstall refused: slot ownership changed at ' + SLOTS[key]);
        return false;
      }
    }
    for (const [key] of TRAMPS) {
      changed.push(key);
      state.table.set(SLOTS[key], state.orig[key]);
      if (state.table.get(SLOTS[key]) !== state.orig[key]) {
        throw new Error('restore did not retain ' + SLOTS[key]);
      }
    }
  } catch (e) {
    note921('uninstall failed: ' + String((e && e.message) || e));
    for (let i = changed.length - 1; i >= 0; i--) {
      const key = changed[i];
      try {
        state.table.set(SLOTS[key], state.wrappers[key]);
        if (state.table.get(SLOTS[key]) !== state.wrappers[key]) state.rollbackFailed = true;
      } catch (_) { state.rollbackFailed = true; }
    }
    return false;
  }
  state.orig = {};
  state.wrappers = {};
  state.hookedSlots = [];
  state.hookedCount = 0;
  state.installed = false;
  cachedBuf = null;
  cachedViews = null;
  return true;
}

function stats921() {
  return {
    ...state.stats,
    queuedLB: state.queuedLB,
    installed: state.installed,
    hookedCount: state.hookedCount,
    hookedSlots: [...state.hookedSlots],
    typeErrors: state.typeErrors,
    backend: state.backend,
    rollbackFailed: state.rollbackFailed
  };
}

const slots921 = { ...SLOTS };
const offsets921 = { ...OFF };
const AUTO_NS921 = '__ssDepartureReconciler921';
const AUTO_NS933 = '__ssDepartureReconciler933';
const AUTO_NS948 = '__ssDepartureReconciler948';
const AUTO_NS954 = '__ssDepartureReconciler954';

(function autoInstall921(root) {
  if (!root) return;
  const controller = root[AUTO_NS921] = root[AUTO_NS921] || {
    patchId: '954-webgl-departure-reconciler-v5',
    version: '954-2gb-grow-safe-v5',
    installed: false, installedAt: null,
    hookedCount: 0, hookedSlots: [], typeErrors: 0, backend: null, notes: []
  };
  root[AUTO_NS933] = controller;
  root[AUTO_NS948] = controller;
  root[AUTO_NS954] = controller;

  function findTable() {
    try {
      const M = (root.unityInstance && root.unityInstance.Module) || root.Module || null;
      if (!M) return null;
      if (M.asm && M.asm.kl && typeof M.asm.kl.get === 'function') return M.asm.kl;
      if (M.wasmTable && typeof M.wasmTable.get === 'function') return M.wasmTable;
    } catch (_) {}
    return null;
  }

  function findMemory() {
    try {
      const M = (root.unityInstance && root.unityInstance.Module) || root.Module || null;
      if (!M) return null;
      const choices = [M.asm && M.asm.Kk, M.asm && M.asm.il, M.wasmMemory];
      for (const candidate of choices) {
        if (candidate && candidate.buffer instanceof ArrayBuffer && !candidate.buffer.detached) {
          return candidate;
        }
      }
      if (M.HEAPU8 && M.HEAPU8.buffer instanceof ArrayBuffer) {
        return {
          get buffer() {
            try { return M.HEAPU8.buffer; } catch (_) { return null; }
          }
        };
      }
    } catch (_) {}
    return null;
  }

  function sync() {
    controller.installed = state.installed;
    controller.hookedCount = state.hookedCount;
    controller.hookedSlots = [...state.hookedSlots];
    controller.typeErrors = state.typeErrors;
    controller.backend = state.backend;
    if (state.installed && !controller.installedAt) {
      try { controller.installedAt = new Date().toISOString(); }
      catch (_) { controller.installedAt = 't'; }
    }
    while (state.notes.length) {
      const message = state.notes.shift();
      if (controller.notes.length < 200) controller.notes.push(String(message));
    }
  }

  function tryInstall() {
    if (state.installed) {
      sync();
      return controller.hookedCount === 7;
    }
    if (state.rollbackFailed) {
      sync();
      return false;
    }
    const table = findTable(), memory = findMemory();
    if (!table || !memory) return false;
    try { install921({ table: table, memory: memory }); }
    catch (e) {
      if (controller.notes.length < 200) {
        controller.notes.push('install threw: ' + String((e && e.message) || e).slice(0, 160));
      }
    }
    sync();
    return controller.installed && controller.hookedCount === 7;
  }

  controller.install = install921;
  controller.uninstall = uninstall921;
  controller.stats = stats921;
  controller.resetStats = resetStats;

  const statusFn = function () {
    try { tryInstall(); } catch (_) {}
    sync();
    return {
      patchId: controller.patchId, version: controller.version,
      installed: controller.installed, installedAt: controller.installedAt,
      hookedCount: controller.hookedCount, hookedSlots: controller.hookedSlots.slice(),
      typeErrors: controller.typeErrors, backend: controller.backend,
      stats: stats921(), notes: controller.notes.slice(-20)
    };
  };
  root.__ssDepartureReconcilerStatus921 = statusFn;
  root.__ssDepartureReconcilerStatus933 = statusFn;
  root.__ssDepartureReconcilerStatus948 = statusFn;
  root.__ssDepartureReconcilerStatus954 = statusFn;

  if (typeof window === 'undefined') return;
  if (controller.installed && controller.hookedCount === 7) return;
  try { tryInstall(); } catch (_) {}
  let polls = 0;
  const timer = setInterval(() => {
    polls++;
    let ok = false;
    try { ok = tryInstall(); } catch (_) {}
    if (ok || state.rollbackFailed || polls >= 240) {
      try { clearInterval(timer); } catch (_) {}
      if (ok && controller.notes.length < 200) {
        controller.notes.push('hooked after ' + polls + ' poll(s)');
      }
    }
  }, 500);
})(typeof window !== 'undefined' ? window : globalThis);
  })();
})(typeof window !== "undefined" ? window : globalThis);
/* [L8_922_DEPARTURE921_BAKED_END] */
/* [L9_954_SHARED_METHOD_RECONCILER_BEGIN: shared_method_divergence_reconciler_patch954.js] */
/**
 * Task 936 (hardened from Task 930): Whole-Port Shared-Method Body Divergence Reconciler (v2)
 *
 * Restores Win64 CollectableItemPickup::OnDisable:
 *   if ((bool)this.interactEvents) { this.interactEvents.Activate(); }
 * while preserving 100% of WebGL's UnbindFlingBounceHandlers() + ResetFlingTrail(false) cleanup.
 *
 * Stage 936 Hardening Fixes (over patch930):
 *   - P930-1 (4 GiB = 0x100000000 wrap-to-zero & detached ArrayBuffer fix):
 *     patch930 computed `byteLength: buf.byteLength >>> 0`, which wraps 4 GiB (`0x100000000` =
 *     4,294,967,296 B, 65,536 WASM pages) to `0`, disabling slot 48901 across the entire address
 *     space at 4 GiB. patch936 keeps `buf.byteLength` as an unshifted IEEE-754 float64, checks
 *     `!buf.detached`, guards uint32 addition overflow via `uBase > 0xFFFFFFFF - uOff`, validates
 *     `addr + 4 <= views.byteLength`, and supports sparse `{ byteLength, getUint32 }` memory adapters.
 *   - P930-2 (mid-call memory.grow & minified Emscripten export discovery):
 *     Re-validates buffer identity after `orig.pickupOnDisable`, discovers `M.asm.Kk`/`M.asm.il`/
 *     `M.wasmMemory`/`M.HEAPU8` and `M.asm.kl`/`M.wasmTable` plus `WebAssembly.instantiate` exports.
 *   - P930-3 (cross-evaluation idempotency & unified Stage 936 telemetry aliases):
 *     Shares active table records via a global `WeakMap` (`__ssSharedMethodTableMap936`) and marks
 *     installed funcrefs with `__ss930 = true`, guaranteeing zero double-wrapping even if both
 *     `staged-w-pt.loader936.js` and a standalone `<script>` tag evaluate in the same page.
 */
(function (globalRoot) {
  'use strict';

  var SLOTS = Object.freeze({
    // CollectableItemPickup::OnDisable() — fi=70952, WASM sig (i32, i32) -> ()
    pickupOnDisable: 48901,
    // InteractableBase::Activate() — fi=5041, WASM sig (i32, i32) -> ()
    interactableActivate: 56330,
  });

  var OFF = Object.freeze({
    unityObjectCachedPtr: 8,
    pickupInteractEvents: 16,
  });

  var activeTables =
    globalRoot.__ssSharedMethodTableMap936 ||
    (globalRoot.__ssSharedMethodTableMap936 = new WeakMap());

  var shared =
    globalRoot.__ssSharedMethodShared936 ||
    (globalRoot.__ssSharedMethodShared936 = {
      lastRecord: null,
      notes: [],
    });

  function pushNote(msg) {
    if (shared.notes.length < 200) {
      shared.notes.push(String(msg));
    }
  }

  function makeFreshStats() {
    return {
      onDisableCalls: 0,
      interactEventsRestored: 0,
      nullThisSkipped: 0,
      nullInteractEventsSkipped: 0,
      destroyedInteractEventsSkipped: 0,
      outOfBoundsSkipped: 0,
    };
  }

  function resolveMemorySource(memSource) {
    if (!memSource) return null;
    if (typeof memSource === 'function') {
      try {
        memSource = memSource();
      } catch (_) {
        return null;
      }
      if (!memSource) return null;
    }
    if (
      typeof memSource.getUint32 === 'function' &&
      typeof memSource.byteLength === 'number'
    ) {
      if (memSource.detached === true) return null;
      return { custom: memSource, buf: null, byteLength: memSource.byteLength };
    }
    var buf = null;
    try {
      if (memSource instanceof ArrayBuffer) {
        buf = memSource;
      } else if (
        typeof SharedArrayBuffer !== 'undefined' &&
        memSource instanceof SharedArrayBuffer
      ) {
        buf = memSource;
      } else if (memSource.buffer) {
        buf = memSource.buffer;
      }
    } catch (_) {
      return null;
    }
    if (!buf || typeof buf.byteLength !== 'number' || buf.detached === true) {
      return null;
    }
    return { custom: null, buf: buf, byteLength: buf.byteLength };
  }

  function refreshViews(rec) {
    if (!rec || !rec.memory) return null;
    var resolved = resolveMemorySource(rec.memory);
    if (!resolved) return null;
    if (resolved.custom) {
      return {
        custom: resolved.custom,
        u32: null,
        dv: null,
        buf: null,
        byteLength: resolved.byteLength,
      };
    }
    var buf = resolved.buf;
    if (rec.cachedBuf !== buf || !rec.cachedDv) {
      rec.cachedBuf = buf;
      rec.cachedDv = new DataView(buf);
      rec.cachedU32 = null;
      if (buf.byteLength <= 0xffffffff) {
        try {
          rec.cachedU32 = new Uint32Array(buf);
        } catch (_) {
          rec.cachedU32 = null;
        }
      }
    }
    return {
      custom: null,
      u32: rec.cachedU32,
      dv: rec.cachedDv,
      buf: buf,
      byteLength: buf.byteLength, // Unshifted float64: preserves 0x100000000 (4 GiB) without wrapping to 0!
    };
  }

  // Unsigned 32-bit safe load across the entire 0x00000000..0xFFFFFFFF WASM32 address space,
  // including exact 4 GiB (0x100000000) linear memories and mid-call memory.grow() detachments.
  function readU32Unsigned(rec, basePtr, byteOffset) {
    var uBase = basePtr >>> 0;
    var uOff = byteOffset >>> 0;
    if (uBase === 0) return { ok: false, val: 0, reason: 'null' };
    if (uBase > 0xffffffff - uOff) return { ok: false, val: 0, reason: 'oob' };
    var addr = (uBase + uOff) >>> 0;
    var views = refreshViews(rec);
    if (!views || views.byteLength < 4 || addr + 4 > views.byteLength) {
      return { ok: false, val: 0, reason: 'oob' };
    }
    if (views.custom) {
      try {
        return { ok: true, val: views.custom.getUint32(addr, true) >>> 0, reason: null };
      } catch (_) {
        return { ok: false, val: 0, reason: 'oob' };
      }
    }
    if ((addr & 3) === 0 && views.u32) {
      return { ok: true, val: views.u32[addr >>> 2] >>> 0, reason: null };
    }
    return { ok: true, val: views.dv.getUint32(addr, true) >>> 0, reason: null };
  }

  function uleb936(v) {
    var out = [];
    var x = v >>> 0;
    do {
      var b = x & 0x7f;
      x >>>= 7;
      if (x !== 0) b |= 0x80;
      out.push(b);
    } while (x !== 0);
    return out;
  }

  function pushStr936(arr, s) {
    arr.push(s.length);
    for (var i = 0; i < s.length; i++) arr.push(s.charCodeAt(i) & 0xff);
  }

  function buildTrampolineModule936(wrappers) {
    // Type 0: (func (param i32 i32) (result))
    var typeSec = [0x01, 0x60, 0x02, 0x7f, 0x7f, 0x00];
    var impSec = uleb936(wrappers.length);
    var imports = {};
    for (var i = 0; i < wrappers.length; i++) {
      impSec.push(0x01, 0x65); // module "e"
      pushStr936(impSec, 'f' + i);
      impSec.push(0x00, 0x00); // kind=func, typeidx=0
      imports['f' + i] = wrappers[i].js;
    }
    var funcSec = uleb936(wrappers.length);
    for (var j = 0; j < wrappers.length; j++) funcSec.push(0x00);
    var expSec = uleb936(wrappers.length);
    for (var k = 0; k < wrappers.length; k++) {
      pushStr936(expSec, 'w' + k);
      expSec.push(0x00);
      expSec = expSec.concat(uleb936(wrappers.length + k));
    }
    var codeSec = uleb936(wrappers.length);
    for (var m = 0; m < wrappers.length; m++) {
      var body = [0x00, 0x20, 0x00, 0x20, 0x01, 0x10].concat(uleb936(m), [0x0b]);
      codeSec = codeSec.concat(uleb936(body.length), body);
    }
    var sec = function (id, b) {
      return [id].concat(uleb936(b.length), b);
    };
    var bytes = new Uint8Array(
      [0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00].concat(
        sec(1, typeSec),
        sec(2, impSec),
        sec(3, funcSec),
        sec(7, expSec),
        sec(10, codeSec)
      )
    );
    var inst = new WebAssembly.Instance(new WebAssembly.Module(bytes), { e: imports });
    var out = [];
    for (var w = 0; w < wrappers.length; w++) out.push(inst.exports['w' + w]);
    return out;
  }

  function wrapSingle936(jsFn) {
    if (typeof WebAssembly === 'object' && typeof WebAssembly.Function === 'function') {
      try {
        return new WebAssembly.Function({ parameters: ['i32', 'i32'], results: [] }, jsFn);
      } catch (_) {}
    }
    return buildTrampolineModule936([{ arity: 2, js: jsFn }])[0];
  }

  function makePickupOnDisableBridge(rec) {
    return function trampPickupOnDisable(thisPtr, methodInfo) {
      rec.stats.onDisableCalls++;
      rec.orig.pickupOnDisable(thisPtr | 0, methodInfo | 0);

      var uThis = thisPtr >>> 0;
      if (uThis === 0) {
        rec.stats.nullThisSkipped++;
        return;
      }

      // Note: readU32Unsigned refreshes views via refreshViews(rec), handling any
      // WebAssembly.Memory.grow() triggered inside orig.pickupOnDisable!
      var ieRead = readU32Unsigned(rec, uThis, OFF.pickupInteractEvents);
      if (!ieRead.ok) {
        rec.stats.outOfBoundsSkipped++;
        return;
      }
      var iePtr = ieRead.val;
      if (iePtr === 0) {
        rec.stats.nullInteractEventsSkipped++;
        return;
      }

      // UnityEngine.Object::op_Implicit check: m_CachedPtr (+8) !== 0 proves native object is alive.
      var cachedRead = readU32Unsigned(rec, iePtr, OFF.unityObjectCachedPtr);
      if (!cachedRead.ok) {
        rec.stats.outOfBoundsSkipped++;
        return;
      }
      if (cachedRead.val === 0) {
        rec.stats.destroyedInteractEventsSkipped++;
        return;
      }

      var fnActivate =
        (rec.table && typeof rec.table.get === 'function' && rec.table.get(SLOTS.interactableActivate)) ||
        rec.orig.interactableActivate;
      if (typeof fnActivate === 'function') {
        fnActivate(iePtr | 0, 0);
        rec.stats.interactEventsRestored++;
      }
    };
  }

  function install930(env) {
    if (!env || !env.table || !env.memory) {
      throw new Error('install930 requires { table, memory }');
    }
    var table = env.table;
    var existing = activeTables.get(table);
    if (existing && existing.installed) {
      shared.lastRecord = existing;
      syncController();
      return false;
    }

    var origPickup = table.get(SLOTS.pickupOnDisable);
    if (origPickup && origPickup.__ss930 === true) {
      if (origPickup.__ss930Record) {
        activeTables.set(table, origPickup.__ss930Record);
        shared.lastRecord = origPickup.__ss930Record;
      }
      syncController();
      return false;
    }
    var origActivate = table.get(SLOTS.interactableActivate);
    if (typeof origPickup !== 'function') {
      throw new Error(
        'install930: slot ' + SLOTS.pickupOnDisable + ' (CollectableItemPickup::OnDisable) is empty'
      );
    }
    if (typeof origActivate !== 'function') {
      throw new Error(
        'install930: slot ' + SLOTS.interactableActivate + ' (InteractableBase::Activate) is empty'
      );
    }

    var rec = {
      installed: false,
      installedAt: null,
      table: table,
      memory: env.memory,
      cachedBuf: null,
      cachedU32: null,
      cachedDv: null,
      orig: {
        pickupOnDisable: origPickup,
        interactableActivate: origActivate,
      },
      hookedCount: 0,
      hookedSlots: [],
      typeErrors: 0,
      backend: null,
      stats: makeFreshStats(),
    };

    var bridgeFn = makePickupOnDisableBridge(rec);
    var useWasm = typeof WebAssembly !== 'undefined' && table instanceof WebAssembly.Table;
    var installedFn = null;

    if (!useWasm) {
      installedFn = bridgeFn;
      rec.backend = 'js';
      try {
        installedFn.__ss930 = true;
        installedFn.__ss930Record = rec;
      } catch (_) {}
      table.set(SLOTS.pickupOnDisable, installedFn);
    } else {
      try {
        installedFn = buildTrampolineModule936([{ arity: 2, js: bridgeFn }])[0];
        rec.backend = 'wasm';
      } catch (e) {
        pushNote('single-module build failed, per-hook fallback: ' + (e && e.message ? e.message : e));
        try {
          installedFn = wrapSingle936(bridgeFn);
          rec.backend = 'wasm-fallback';
        } catch (e2) {
          rec.typeErrors++;
          pushNote('fallback build failed: ' + (e2 && e2.message ? e2.message : e2));
          syncController();
          return false;
        }
      }
      try {
        installedFn.__ss930 = true;
        installedFn.__ss930Record = rec;
      } catch (_) {}
      try {
        table.set(SLOTS.pickupOnDisable, installedFn);
      } catch (e) {
        rec.typeErrors++;
        pushNote('table.set(' + SLOTS.pickupOnDisable + ') failed: ' + (e && e.message ? e.message : e));
        syncController();
        return false;
      }
    }

    rec.installedFn = installedFn;
    rec.hookedSlots = [SLOTS.pickupOnDisable];
    rec.hookedCount = 1;
    rec.installed = true;
    try {
      rec.installedAt = new Date().toISOString();
    } catch (_) {
      rec.installedAt = 't';
    }

    activeTables.set(table, rec);
    shared.lastRecord = rec;
    syncController();
    return true;
  }

  function uninstall930(targetTable) {
    var table = targetTable || (shared.lastRecord && shared.lastRecord.table);
    if (!table) return false;
    var rec = activeTables.get(table);
    if (!rec || !rec.installed) return false;
    if (rec.installedFn && table.get(SLOTS.pickupOnDisable) !== rec.installedFn) {
      pushNote('uninstall930 refused: slot ownership changed');
      return false;
    }
    table.set(SLOTS.pickupOnDisable, rec.orig.pickupOnDisable);
    if (table.get(SLOTS.pickupOnDisable) !== rec.orig.pickupOnDisable) return false;
    rec.installed = false;
    rec.hookedSlots = [];
    rec.hookedCount = 0;
    rec.cachedBuf = null;
    rec.cachedU32 = null;
    rec.cachedDv = null;
    activeTables.delete(table);
    syncController();
    return true;
  }

  function resetStats930(targetTable) {
    var rec = targetTable ? activeTables.get(targetTable) : shared.lastRecord;
    if (rec) {
      rec.stats = makeFreshStats();
    }
  }

  function stats930(targetTable) {
    var rec = targetTable ? activeTables.get(targetTable) : shared.lastRecord;
    if (!rec) {
      return Object.assign(makeFreshStats(), {
        installed: false,
        hookedCount: 0,
        hookedSlots: [],
        typeErrors: 0,
        backend: null,
      });
    }
    return Object.assign({}, rec.stats, {
      installed: rec.installed,
      hookedCount: rec.hookedCount,
      hookedSlots: rec.hookedSlots.slice(),
      typeErrors: rec.typeErrors,
      backend: rec.backend,
    });
  }

  var slots930 = Object.assign({}, SLOTS);
  var offsets930 = Object.assign({}, OFF);

  function findTableInExports(exportsObj, importsObj) {
    if (!exportsObj || typeof exportsObj !== 'object') return null;
    var direct =
      exportsObj.kl ||
      exportsObj.__indirect_function_table ||
      exportsObj.wasmTable ||
      (importsObj && importsObj.env && (importsObj.env.__indirect_function_table || importsObj.env.wasmTable)) ||
      null;
    if (direct && typeof direct.get === 'function' && direct.length > SLOTS.interactableActivate) {
      return direct;
    }
    if (typeof WebAssembly !== 'undefined') {
      var best = null;
      var keys = [];
      try {
        keys = Object.keys(exportsObj);
      } catch (_) {}
      for (var i = 0; i < keys.length; i++) {
        var v = null;
        try {
          v = exportsObj[keys[i]];
        } catch (_) {
          continue;
        }
        if (v instanceof WebAssembly.Table && v.length > SLOTS.interactableActivate) {
          if (!best || v.length > best.length) best = v;
        }
      }
      if (best) return best;
    }
    return null;
  }

  function findMemoryInExports(exportsObj, importsObj) {
    if (!exportsObj || typeof exportsObj !== 'object') return null;
    var direct =
      exportsObj.Kk ||
      exportsObj.il ||
      exportsObj.memory ||
      exportsObj.wasmMemory ||
      (importsObj && importsObj.env && (importsObj.env.memory || importsObj.env.wasmMemory)) ||
      null;
    if (direct && direct.buffer) return direct;
    if (typeof WebAssembly !== 'undefined') {
      var keys = [];
      try {
        keys = Object.keys(exportsObj);
      } catch (_) {}
      for (var i = 0; i < keys.length; i++) {
        var v = null;
        try {
          v = exportsObj[keys[i]];
        } catch (_) {
          continue;
        }
        if (v instanceof WebAssembly.Memory) return v;
      }
    }
    return null;
  }

  function findTableFromRoot(root) {
    try {
      var ui = root && root.unityInstance;
      var M = (ui && ui.Module) || (root && root.Module) || null;
      if (!M) return null;
      if (M.asm) {
        var fromAsm = findTableInExports(M.asm, null);
        if (fromAsm) return fromAsm;
      }
      if (M.wasmTable && typeof M.wasmTable.get === 'function' && M.wasmTable.length > SLOTS.interactableActivate) {
        return M.wasmTable;
      }
    } catch (_) {}
    return null;
  }

  function findMemoryFromRoot(root) {
    try {
      var ui = root && root.unityInstance;
      var M = (ui && ui.Module) || (root && root.Module) || null;
      if (!M) return null;
      if (M.asm) {
        var fromAsm = findMemoryInExports(M.asm, null);
        if (fromAsm) return fromAsm;
      }
      if (typeof WebAssembly !== 'undefined' && M.wasmMemory instanceof WebAssembly.Memory) {
        return M.wasmMemory;
      }
      if (M.HEAPU8 && M.HEAPU8.buffer) {
        return {
          get buffer() {
            try {
              return M.HEAPU8.buffer;
            } catch (_) {
              return null;
            }
          },
        };
      }
    } catch (_) {}
    return null;
  }

  var T =
    globalRoot.__ssSharedMethodReconciler936 ||
    globalRoot.__ssSharedMethodReconciler930 || {
      patchId: '936-shared-method-divergence-reconciler-v2',
      version: '954-binary-trampoline-v3+4gb-grow-and-ownership-safe',
      installed: false,
      installedAt: null,
      hookedCount: 0,
      hookedSlots: [],
      typeErrors: 0,
      backend: null,
      notes: shared.notes,
    };

  T.patchId = '936-shared-method-divergence-reconciler-v2';
  T.version = '936-binary-trampoline-v2+4gb-grow-safe';
  T.notes = shared.notes;

  function syncController() {
    var rec = shared.lastRecord;
    T.installed = Boolean(rec && rec.installed);
    T.installedAt = rec && rec.installed ? rec.installedAt : null;
    T.hookedCount = rec && rec.installed ? rec.hookedCount : 0;
    T.hookedSlots = rec && rec.installed ? rec.hookedSlots.slice() : [];
    T.typeErrors = rec ? rec.typeErrors : 0;
    T.backend = rec ? rec.backend : null;
  }

  function isPatch930Disabled(root) {
    try {
      var search = root && root.location && typeof root.location.search === 'string' ? root.location.search : '';
      return /(?:^\?|&)patch930=(?:0|off|false)(?:&|$)/i.test(search);
    } catch (_) {
      return false;
    }
  }

  function tryInstallOnRoot(root) {
    var targetRoot = root || globalRoot;
    if (isPatch930Disabled(targetRoot)) return false;
    var t = findTableFromRoot(targetRoot);
    if (!t) return Boolean(shared.lastRecord && shared.lastRecord.installed);
    var existing = activeTables.get(t);
    if (existing && existing.installed) {
      shared.lastRecord = existing;
      syncController();
      return true;
    }
    var m = findMemoryFromRoot(targetRoot);
    if (!m) return false;
    try {
      install930({ table: t, memory: m });
    } catch (e) {
      pushNote('install threw: ' + String((e && e.message) || e).slice(0, 160));
      syncController();
      return false;
    }
    syncController();
    return Boolean(T.installed && T.hookedCount >= 1);
  }

  function statusFn() {
    try {
      tryInstallOnRoot(globalRoot);
    } catch (_) {}
    syncController();
    return {
      patchId: T.patchId,
      version: T.version,
      installed: T.installed,
      installedAt: T.installedAt,
      hookedCount: T.hookedCount,
      hookedSlots: T.hookedSlots.slice(),
      typeErrors: T.typeErrors,
      backend: T.backend,
      stats: stats930(),
      notes: shared.notes.slice(-20),
    };
  }

  T.install = install930;
  T.uninstall = uninstall930;
  T.stats = stats930;
  T.resetStats = resetStats930;
  T.tryInstall = function () {
    return tryInstallOnRoot(globalRoot);
  };
  T.status = statusFn;
  T.getStatus = statusFn;
  T.slots = slots930;
  T.offsets = offsets930;

  // Bind all canonical Stage 930 / Stage 936 global aliases
  globalRoot.__ssSharedMethodReconciler930 = T;
  globalRoot.__ssSharedMethodReconciler936 = T;
  globalRoot.__sharedMethodPatch930 = T;
  globalRoot.__sharedMethodPatch936 = T;
  globalRoot.__patch930 = T;
  globalRoot.__patch936 = T;
  globalRoot.__ssSharedMethodReconcilerStatus930 = statusFn;
  globalRoot.__ssSharedMethodReconcilerStatus936 = statusFn;
  syncController();

  function installBrowserAutoHook936(win) {
    if (!win || typeof WebAssembly === 'undefined') return false;
    try {
      var search = win.location && typeof win.location.search === 'string' ? win.location.search : '';
      if (/(?:^\?|&)patch930=(?:0|off|false)(?:&|$)/i.test(search)) return false;
    } catch (_) {}

    if (!win.__ssPatch936SharedWasmHookInstalled) {
      win.__ssPatch936SharedWasmHookInstalled = true;
      var origInstantiate = WebAssembly.instantiate;
      if (typeof origInstantiate === 'function') {
        WebAssembly.instantiate = function (moduleOrBytes, importsObj) {
          return origInstantiate.call(WebAssembly, moduleOrBytes, importsObj).then(function (res) {
            try {
              var inst = res && res.instance ? res.instance : res;
              if (inst && inst.exports) {
                var tbl = findTableInExports(inst.exports, importsObj);
                var mem = findMemoryInExports(inst.exports, importsObj);
                if (tbl && mem) install930({ table: tbl, memory: mem });
              }
            } catch (_) {}
            return res;
          });
        };
      }
      var origInstantiateStreaming = WebAssembly.instantiateStreaming;
      if (typeof origInstantiateStreaming === 'function') {
        WebAssembly.instantiateStreaming = function (source, importsObj) {
          return origInstantiateStreaming.call(WebAssembly, source, importsObj).then(function (res) {
            try {
              var inst = res && res.instance ? res.instance : res;
              if (inst && inst.exports) {
                var tbl = findTableInExports(inst.exports, importsObj);
                var mem = findMemoryInExports(inst.exports, importsObj);
                if (tbl && mem) install930({ table: tbl, memory: mem });
              }
            } catch (_) {}
            return res;
          });
        };
      }
    }

    try {
      tryInstallOnRoot(win);
    } catch (_) {}

    if (!win.__ssPatch936SharedPollInstalled && !(T.installed && T.hookedCount >= 1)) {
      win.__ssPatch936SharedPollInstalled = true;
      var polls = 0;
      var timer = setInterval(function () {
        polls++;
        var ok = false;
        try {
          ok = tryInstallOnRoot(win);
        } catch (_) {}
        if (ok || polls >= 240) {
          try {
            clearInterval(timer);
          } catch (_) {}
          if (ok) pushNote('hooked after ' + polls + ' poll(s)');
        }
      }, 500);
    }
    return true;
  }

  if (typeof window !== 'undefined') {
    installBrowserAutoHook936(window);
  }

  if (typeof exports === 'object' && typeof module === 'object' && module.exports) {
    exports.install930 = install930;
    exports.uninstall930 = uninstall930;
    exports.stats930 = stats930;
    exports.slots930 = slots930;
    exports.offsets930 = offsets930;
    exports.resetStats930 = resetStats930;
    exports.install936 = install930;
    exports.uninstall936 = uninstall930;
    exports.stats936 = stats930;
    exports.slots936 = slots930;
    exports.offsets936 = offsets930;
    exports.resetStats936 = resetStats930;
    exports.status936 = statusFn;
    exports.installBrowserAutoHook936 = installBrowserAutoHook936;
  }
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : this);
/* [L9_954_SHARED_METHOD_RECONCILER_END] */

/* [L10_954_COROUTINE_CLOSURE_RECONCILER_BEGIN: coroutine_closure_reconciler_patch954.js] */
/* Task 954: coroutine completion compare-before-write, live helper preflight,
   and opt-out-aware automatic installation. All 932/936 APIs remain available. */
(function (globalRoot) {
  'use strict';

  var SLOT_932 = Object.freeze({
    SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT: 68067,
    EVENT_SYSTEM_GET_CURRENT: 137227,
    COMPONENT_GET_GAMEOBJECT: 28128,
    OBJECT_OP_INEQUALITY: 29783
  });
  var OFFSETS_932 = Object.freeze({
    SM_STATE: 8,
    SM_THIS: 16,
    EVENT_SYSTEM_CURRENT_SELECTED: 36
  });

  var TRAMPOLINE_WASM_I32_I32_TO_I32 = new Uint8Array([
    0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,
    0x01, 0x07, 0x01, 0x60, 0x02, 0x7f, 0x7f, 0x01, 0x7f,
    0x02, 0x07, 0x01, 0x01, 0x65, 0x01, 0x66, 0x00, 0x00,
    0x03, 0x02, 0x01, 0x00,
    0x07, 0x05, 0x01, 0x01, 0x74, 0x00, 0x01,
    0x0a, 0x0a, 0x01, 0x08, 0x00, 0x20, 0x00, 0x20, 0x01, 0x10, 0x00, 0x0b
  ]);
  var compiledTrampolineModule = null;

  function makeWasmTrampolineI32I32ToI32(jsFn) {
    if (!compiledTrampolineModule) {
      compiledTrampolineModule = new WebAssembly.Module(TRAMPOLINE_WASM_I32_I32_TO_I32);
    }
    return new WebAssembly.Instance(compiledTrampolineModule, { e: { f: jsFn } }).exports.t;
  }

  var activeRecordsByTable = globalRoot.__ssCoroutineTableMap936 ||
    (globalRoot.__ssCoroutineTableMap936 = new WeakMap());
  var shared = globalRoot.__ssCoroutineShared936 ||
    (globalRoot.__ssCoroutineShared936 = { lastActiveRecord: null, notes: [] });

  function pushNote(message) {
    if (shared.notes.length < 200) shared.notes.push(String(message));
  }

  function resolveBuffer(source) {
    if (!source) return null;
    try {
      if (typeof source === 'function') source = source();
      if (!source) return null;
      var isBuffer = source instanceof ArrayBuffer ||
        (typeof SharedArrayBuffer !== 'undefined' && source instanceof SharedArrayBuffer);
      var buf = isBuffer ? source : source.buffer || null;
      if (!buf || typeof buf.byteLength !== 'number' || buf.detached === true) return null;
      return buf;
    } catch (_) { return null; }
  }

  function getMemoryView(source, cached) {
    if (source && typeof source.getUint32 === 'function' &&
        typeof source.byteLength === 'number') {
      if (source.detached === true || (source.buffer && source.buffer.detached === true)) return null;
      return source;
    }
    var buf = resolveBuffer(source);
    if (!buf) return null;
    if (cached.buf !== buf || !cached.dv) {
      cached.buf = buf;
      cached.dv = new DataView(buf);
    }
    return cached.dv;
  }

  function canAccessRange(view, address, bytes) {
    if (!view || view.detached === true ||
        (view.buffer && view.buffer.detached === true)) return false;
    var u = address >>> 0;
    if (!Number.isInteger(bytes) || bytes < 0 || bytes > 0x100000000) return false;
    if (u > 0x100000000 - bytes) return false;
    return u + bytes <= view.byteLength;
  }

  function readI32(view, address) {
    if (typeof view.getInt32 === 'function') return view.getInt32(address, true) | 0;
    return view.getUint32(address, true) | 0;
  }

  function writeI32(view, address, value) {
    if (typeof view.setInt32 === 'function') {
      view.setInt32(address, value, true);
      return;
    }
    if (typeof view.setUint32 === 'function') {
      view.setUint32(address, value >>> 0, true);
      return;
    }
    throw new TypeError('patch954(932): memory adapter is not writable');
  }

  function tableFunction(table, slot) {
    if (typeof table.length === 'number' && slot >= table.length) return null;
    var fn = table.get(slot);
    return typeof fn === 'function' ? fn : null;
  }

  function installCoroutineClosureReconciler932(opts) {
    if (!opts || !opts.table || typeof opts.table.get !== 'function' ||
        typeof opts.table.set !== 'function') {
      throw new TypeError('patch954(932): opts.table is required');
    }
    if (!opts.memory) throw new TypeError('patch954(932): opts.memory is required');

    var table = opts.table;
    var existing = activeRecordsByTable.get(table);
    if (existing && existing.rollbackFailed) {
      throw new Error('patch954(932): prior installation rollback failed');
    }
    if (existing && existing.installed) {
      shared.lastActiveRecord = existing;
      return existing;
    }

    var targetSlot = SLOT_932.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT;
    if (typeof table.length === 'number' && targetSlot >= table.length) {
      throw new RangeError('patch954(932): table is smaller than slot ' + targetSlot);
    }
    var original = table.get(targetSlot);
    if (original && original.__ss932 === true && original.__ss932Record) {
      var prior = original.__ss932Record;
      activeRecordsByTable.set(table, prior);
      shared.lastActiveRecord = prior;
      return prior;
    }
    if (typeof original !== 'function') {
      throw new Error('patch954(932): slot ' + targetSlot + ' is null/unpopulated');
    }

    var useWasm = typeof WebAssembly !== 'undefined' &&
      typeof WebAssembly.Table === 'function' && table instanceof WebAssembly.Table;
    if (useWasm) {
      [
        SLOT_932.EVENT_SYSTEM_GET_CURRENT,
        SLOT_932.COMPONENT_GET_GAMEOBJECT,
        SLOT_932.OBJECT_OP_INEQUALITY
      ].forEach(function (slot) {
        if (!tableFunction(table, slot)) {
          throw new Error('patch954(932): required helper is missing at ' + slot);
        }
      });
    }

    var cache = { buf: null, dv: null };
    var stats = {
      installed: false,
      targetSlot: targetSlot,
      totalCalls: 0,
      postWaitChecks: 0,
      shortCircuitedSelfDeselectCount: 0,
      shortCircuitedState1Count: 0,
      shortCircuitedState3Count: 0,
      delegatedToOrigCount: 0,
      changedSnapshotSkipped: 0,
      errors: 0
    };

    function bridge(smPtrSigned, methodInfoSigned) {
      stats.totalCalls++;
      var sm = smPtrSigned >>> 0;
      if (sm !== 0) {
        try {
          var view = getMemoryView(opts.memory, cache);
          if (view && sm <= 0xffffffff - OFFSETS_932.SM_THIS &&
              canAccessRange(view, sm + OFFSETS_932.SM_STATE, 4) &&
              canAccessRange(view, sm + OFFSETS_932.SM_THIS, 4)) {
            var stateAddr = sm + OFFSETS_932.SM_STATE;
            var thisAddr = sm + OFFSETS_932.SM_THIS;
            var state = readI32(view, stateAddr);
            if (state === 1 || state === 3) {
              stats.postWaitChecks++;
              var thisPtr = view.getUint32(thisAddr, true) >>> 0;
              var getCurrent = tableFunction(table, SLOT_932.EVENT_SYSTEM_GET_CURRENT);
              var getGameObject = tableFunction(table, SLOT_932.COMPONENT_GET_GAMEOBJECT);
              if (thisPtr !== 0 && getCurrent && getGameObject) {
                var es = getCurrent(0) >>> 0;
                view = getMemoryView(opts.memory, cache);
                if (es !== 0 && view &&
                    es <= 0xffffffff - OFFSETS_932.EVENT_SYSTEM_CURRENT_SELECTED) {
                  var selectionAddr = es + OFFSETS_932.EVENT_SYSTEM_CURRENT_SELECTED;
                  if (canAccessRange(view, selectionAddr, 4)) {
                    var selected = view.getUint32(selectionAddr, true) >>> 0;
                    if (selected !== 0) {
                      var gameObject = getGameObject(thisPtr | 0, 0) >>> 0;
                      var inequality = tableFunction(table, SLOT_932.OBJECT_OP_INEQUALITY);
                      var same = false;
                      if (inequality) {
                        same = gameObject !== 0 &&
                          (inequality(selected | 0, gameObject | 0, 0) | 0) === 0;
                      } else {
                        /* Synthetic tables may intentionally omit this helper. */
                        same = gameObject !== 0 && selected === gameObject;
                      }

                      if (same) {
                        /* Every managed helper can invalidate the earlier snapshot.
                           Finish all helper calls, refresh memory, then compare
                           every field used to authorize this completion write. */
                        var currentEs = getCurrent(0) >>> 0;
                        view = getMemoryView(opts.memory, cache);
                        if (currentEs === es && view &&
                            canAccessRange(view, stateAddr, 4) &&
                            canAccessRange(view, thisAddr, 4) &&
                            canAccessRange(view, selectionAddr, 4) &&
                            readI32(view, stateAddr) === state &&
                            (view.getUint32(thisAddr, true) >>> 0) === thisPtr &&
                            (view.getUint32(selectionAddr, true) >>> 0) === selected) {
                          writeI32(view, stateAddr, -1);
                          stats.shortCircuitedSelfDeselectCount++;
                          if (state === 1) stats.shortCircuitedState1Count++;
                          else stats.shortCircuitedState3Count++;
                          return 0;
                        }
                        stats.changedSnapshotSkipped++;
                      }
                    }
                  }
                }
              }
            }
          }
        } catch (_) {
          stats.errors++;
        }
      }
      stats.delegatedToOrigCount++;
      return original(smPtrSigned | 0, methodInfoSigned | 0) | 0;
    }

    var trampoline = useWasm ? makeWasmTrampolineI32I32ToI32(bridge) : bridge;
    var installedAt;
    try { installedAt = new Date().toISOString(); } catch (_) { installedAt = 't'; }

    var record = {
      installed: false,
      installedAt: installedAt,
      table: table,
      targetSlot: targetSlot,
      origValidateDeselectMoveNext: original,
      wasmTrampoline: trampoline,
      rollbackFailed: false,
      stats: stats,
      uninstall: function () { return uninstallCoroutineClosureReconciler932(table); }
    };
    try {
      trampoline.__ss932 = true;
      trampoline.__ss954 = true;
      trampoline.__ss932Record = record;
    } catch (_) {}

    try {
      if (table.get(targetSlot) !== original) throw new Error('target changed during preparation');
      table.set(targetSlot, trampoline);
      if (table.get(targetSlot) !== trampoline) throw new Error('target write was not retained');
    } catch (e) {
      try {
        var current = table.get(targetSlot);
        if (current === trampoline) table.set(targetSlot, original);
        if (table.get(targetSlot) !== original) {
          throw new Error('original target was not restored');
        }
      } catch (re) {
        record.rollbackFailed = true;
        activeRecordsByTable.set(table, record);
        shared.lastActiveRecord = record;
        pushNote('installation rollback failed: ' + String((re && re.message) || re));
      }
      throw e;
    }

    record.installed = true;
    stats.installed = true;
    activeRecordsByTable.set(table, record);
    shared.lastActiveRecord = record;
    return record;
  }

  function uninstallCoroutineClosureReconciler932(table) {
    var target = table || (shared.lastActiveRecord && shared.lastActiveRecord.table);
    if (!target) return false;
    var record = activeRecordsByTable.get(target);
    if (!record || !record.installed) return false;
    if (target.get(record.targetSlot) !== record.wasmTrampoline) {
      pushNote('uninstall refused: target ownership changed');
      return false;
    }
    target.set(record.targetSlot, record.origValidateDeselectMoveNext);
    if (target.get(record.targetSlot) !== record.origValidateDeselectMoveNext) return false;
    record.installed = false;
    record.stats.installed = false;
    activeRecordsByTable.delete(target);
    if (shared.lastActiveRecord === record) shared.lastActiveRecord = null;
    return true;
  }

  function getPatch932Stats(table) {
    var record = table ? activeRecordsByTable.get(table) : shared.lastActiveRecord;
    return record ? Object.assign({}, record.stats) : null;
  }

  function isPatch932DisabledInLocation(win) {
    try {
      var search = win && win.location && typeof win.location.search === 'string'
        ? win.location.search : '';
      return /(?:^\?|&)patch932=(?:0|off|false)(?:&|$)/i.test(search);
    } catch (_) { return false; }
  }

  function findTableInExports(exportsObj, importsObj) {
    if (!exportsObj || typeof exportsObj !== 'object') return null;
    var direct = exportsObj.__indirect_function_table || exportsObj.wasmTable ||
      exportsObj.kl ||
      (importsObj && importsObj.env &&
        (importsObj.env.__indirect_function_table || importsObj.env.wasmTable)) || null;
    if (direct && typeof direct.get === 'function' && typeof direct.set === 'function' &&
        typeof direct.length === 'number' &&
        direct.length > SLOT_932.EVENT_SYSTEM_GET_CURRENT) return direct;

    var best = null, keys = [];
    try { keys = Object.keys(exportsObj); } catch (_) {}
    for (var i = 0; i < keys.length; i++) {
      var value;
      try { value = exportsObj[keys[i]]; } catch (_) { continue; }
      if (value && typeof value.get === 'function' && typeof value.set === 'function' &&
          typeof value.length === 'number' &&
          value.length > SLOT_932.EVENT_SYSTEM_GET_CURRENT &&
          (!best || value.length > best.length)) best = value;
    }
    return best;
  }

  function findMemoryInExports(exportsObj, importsObj) {
    if (!exportsObj || typeof exportsObj !== 'object') return null;
    var candidates = [
      exportsObj.memory, exportsObj.wasmMemory, exportsObj.Kk, exportsObj.il,
      importsObj && importsObj.env && importsObj.env.memory,
      importsObj && importsObj.env && importsObj.env.wasmMemory
    ];
    for (var i = 0; i < candidates.length; i++) {
      var item = candidates[i];
      if (item && (item.buffer || typeof item.getUint32 === 'function')) return item;
    }
    if (typeof WebAssembly !== 'undefined') {
      var keys = [];
      try { keys = Object.keys(exportsObj); } catch (_) {}
      for (var j = 0; j < keys.length; j++) {
        var value;
        try { value = exportsObj[keys[j]]; } catch (_) { continue; }
        if (value instanceof WebAssembly.Memory) return value;
      }
    }
    return null;
  }

  function tryInstallFromExports(exportsObj, importsObj) {
    if (isPatch932DisabledInLocation(globalRoot)) return null;
    var table = findTableInExports(exportsObj, importsObj);
    var memory = findMemoryInExports(exportsObj, importsObj);
    if (!table || !memory) return null;
    try { return installCoroutineClosureReconciler932({ table: table, memory: memory }); }
    catch (_) { return null; }
  }

  function tryInstallFromModule(root) {
    var targetRoot = root || globalRoot;
    if (isPatch932DisabledInLocation(targetRoot)) return null;
    try {
      var M = (targetRoot.unityInstance && targetRoot.unityInstance.Module) ||
        targetRoot.Module || null;
      if (!M) return null;
      var table = M.asm && findTableInExports(M.asm, null);
      if (!table && M.wasmTable && typeof M.wasmTable.get === 'function' &&
          M.wasmTable.length > SLOT_932.EVENT_SYSTEM_GET_CURRENT) table = M.wasmTable;
      var memory = M.asm && findMemoryInExports(M.asm, null);
      if (!memory && M.wasmMemory && M.wasmMemory.buffer) memory = M.wasmMemory;
      if (!memory && M.HEAPU8 && M.HEAPU8.buffer) {
        memory = function () {
          return M.HEAPU8 && M.HEAPU8.buffer ? M.HEAPU8.buffer : null;
        };
      }
      if (!table || !memory) return null;
      return installCoroutineClosureReconciler932({ table: table, memory: memory });
    } catch (e) {
      pushNote('tryInstallFromModule error: ' + String((e && e.message) || e).slice(0, 160));
      return null;
    }
  }

  function installBrowserAutoHook932(win) {
    if (!win || typeof WebAssembly === 'undefined' || isPatch932DisabledInLocation(win)) {
      return false;
    }
    if (!win.__ssPatch932WasmHookInstalled) {
      win.__ssPatch932WasmHookInstalled = true;
      var origInstantiate = WebAssembly.instantiate;
      if (typeof origInstantiate === 'function') {
        WebAssembly.instantiate = function (moduleOrBytes, importsObj) {
          return origInstantiate.call(WebAssembly, moduleOrBytes, importsObj).then(function (result) {
            try {
              if (!isPatch932DisabledInLocation(win)) {
                var instance = result && result.instance ? result.instance : result;
                if (instance && instance.exports) {
                  tryInstallFromExports(instance.exports, importsObj);
                }
              }
            } catch (_) {}
            return result;
          });
        };
      }
      var origStreaming = WebAssembly.instantiateStreaming;
      if (typeof origStreaming === 'function') {
        WebAssembly.instantiateStreaming = function (source, importsObj) {
          return origStreaming.call(WebAssembly, source, importsObj).then(function (result) {
            try {
              if (!isPatch932DisabledInLocation(win)) {
                var instance = result && result.instance ? result.instance : result;
                if (instance && instance.exports) {
                  tryInstallFromExports(instance.exports, importsObj);
                }
              }
            } catch (_) {}
            return result;
          });
        };
      }
    }

    try { tryInstallFromModule(win); } catch (_) {}
    if (typeof window !== 'undefined' && win === window &&
        !win.__ssPatch932PollInstalled &&
        !(shared.lastActiveRecord && shared.lastActiveRecord.installed)) {
      win.__ssPatch932PollInstalled = true;
      var polls = 0;
      var timer = setInterval(function () {
        polls++;
        if (isPatch932DisabledInLocation(win)) {
          clearInterval(timer);
          return;
        }
        var record = null;
        try { record = tryInstallFromModule(win); } catch (_) {}
        if ((record && record.installed) ||
            (shared.lastActiveRecord && shared.lastActiveRecord.installed) ||
            (shared.lastActiveRecord && shared.lastActiveRecord.rollbackFailed) ||
            polls >= 240) {
          try { clearInterval(timer); } catch (_) {}
          if (shared.lastActiveRecord && shared.lastActiveRecord.installed) {
            pushNote('hooked after ' + polls + ' poll(s)');
          }
        }
      }, 500);
    }
    return true;
  }

  function statusFn() {
    try {
      if (!isPatch932DisabledInLocation(globalRoot)) tryInstallFromModule(globalRoot);
    } catch (_) {}
    var record = shared.lastActiveRecord, installed = !!(record && record.installed);
    return {
      patchId: '954-coroutine-closure-reconciler-v3',
      version: '954-binary-trampoline-v3+compare-before-write',
      installed: installed,
      installedAt: installed ? record.installedAt : null,
      targetSlot: SLOT_932.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT,
      hookedCount: installed ? 1 : 0,
      hookedSlots: installed ? [SLOT_932.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT] : [],
      stats: getPatch932Stats(),
      rollbackFailed: !!(record && record.rollbackFailed),
      notes: shared.notes.slice(-20)
    };
  }

  var api = {
    patchId: '954-coroutine-closure-reconciler-v3',
    version: '954-binary-trampoline-v3+compare-before-write',
    SLOT_932: SLOT_932, OFFSETS_932: OFFSETS_932,
    SLOT_936: SLOT_932, OFFSETS_936: OFFSETS_932,
    SLOT_954: SLOT_932, OFFSETS_954: OFFSETS_932,
    TRAMPOLINE_WASM_I32_I32_TO_I32: TRAMPOLINE_WASM_I32_I32_TO_I32,
    makeWasmTrampolineI32I32ToI32: makeWasmTrampolineI32I32ToI32,
    installCoroutineClosureReconciler932: installCoroutineClosureReconciler932,
    uninstallCoroutineClosureReconciler932: uninstallCoroutineClosureReconciler932,
    getPatch932Stats: getPatch932Stats,
    installBrowserAutoHook932: installBrowserAutoHook932,
    installCoroutineClosureReconciler936: installCoroutineClosureReconciler932,
    uninstallCoroutineClosureReconciler936: uninstallCoroutineClosureReconciler932,
    getPatch936Stats: getPatch932Stats,
    installBrowserAutoHook936: installBrowserAutoHook932,
    tryInstallFromExports936: tryInstallFromExports,
    tryInstallFromModule936: tryInstallFromModule,
    install: installCoroutineClosureReconciler932,
    uninstall: uninstallCoroutineClosureReconciler932,
    tryInstall: function () { return Boolean(tryInstallFromModule(globalRoot)); },
    status: statusFn,
    getStatus: statusFn
  };

  Object.defineProperties(api, {
    installed: {
      enumerable: true,
      get: function () {
        return Boolean(shared.lastActiveRecord && shared.lastActiveRecord.installed);
      }
    },
    targetSlot: {
      enumerable: true,
      get: function () { return SLOT_932.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT; }
    },
    hookedCount: {
      enumerable: true,
      get: function () {
        return shared.lastActiveRecord && shared.lastActiveRecord.installed ? 1 : 0;
      }
    },
    hookedSlots: {
      enumerable: true,
      get: function () {
        return shared.lastActiveRecord && shared.lastActiveRecord.installed
          ? [SLOT_932.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT] : [];
      }
    },
    stats: {
      enumerable: true,
      get: function () { return getPatch932Stats(); }
    }
  });

  globalRoot.__ssCoroutineClosureReconciler932 = api;
  globalRoot.__ssCoroutineClosureReconciler936 = api;
  globalRoot.__ssCoroutineClosureReconciler954 = api;
  globalRoot.__coroutineClosurePatch932 = api;
  globalRoot.__coroutineClosurePatch936 = api;
  globalRoot.__coroutineClosurePatch954 = api;
  globalRoot.__patch932 = api;
  globalRoot.__ssCoroutineClosureReconcilerStatus932 = statusFn;
  globalRoot.__ssCoroutineClosureReconcilerStatus936 = statusFn;
  globalRoot.__ssCoroutineClosureReconcilerStatus954 = statusFn;

  if (typeof window !== 'undefined') installBrowserAutoHook932(window);
  if (typeof exports === 'object' && typeof module === 'object' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : this);
/* [L10_954_COROUTINE_CLOSURE_RECONCILER_END] */

/* [TILE_MESH_ASSET_LIFECYCLE_20261116_BEGIN] */
/* Baked tile meshes belong to their asset file, rather than to a scene instance.
 * Pinned w-pt Wasm: bb3a4b489e17a9777347fc407d62eacd3a4146a0c99b7df2f82851d0d9edbcf4.
 * Awake/OnDestroy slots 112686/112687; Resources.UnloadAsset slot 117962.
 * Restore the asset's reloadable lifetime while keeping native scene cleanup.
 */
(function (root) {
  'use strict';
  if (root.__ssTileMeshAssetLifecycle) return;
  let installed = null;
  const owners = new Map(), sourceRefs = new Map();
  const stats = {awake:0, destroy:0, unloaded:0, shared:0, runtime:0, invalid:0, errors:0};

  function typed(callback) {
    const bytes = new Uint8Array([0,97,115,109,1,0,0,0,
      1,6,1,96,2,127,127,0,2,7,1,1,101,1,102,0,0,7,5,1,1,119,0,0]);
    return new WebAssembly.Instance(new WebAssembly.Module(bytes), {e:{f:callback}}).exports.w;
  }

  function install(mod) {
    mod = mod?.Module || mod;
    if (installed) return installed.mod === mod;
    const asm = mod?.asm, table = asm?.kl;
    if (!(asm?.Kk instanceof WebAssembly.Memory) || !(table instanceof WebAssembly.Table)) return false;
    if (table.length<=117962) return false;
    if (![112686,112687,117962].every(slot=>typeof table.get(slot)==='function')) return false;
    if (![asm.dl,asm.fl,asm.el].every(fn=>typeof fn==='function')) return false;
    const awake = table.get(112686), destroy = table.get(112687), unload = table.get(117962);
    if (awake.length!==2 || destroy.length!==2 || unload.length!==2) return false;
    const view = () => new DataView(asm.Kk.buffer);
    const valid = (p,n=4) => p>=1024 && p%4===0 && p+n<=asm.Kk.buffer.byteLength;
    const u = p => valid(p)?view().getUint32(p,true):0;
    function chunks(self) {
      if (!valid(self,72)) throw new Error('Invalid tilemap');
      const layers=u(self+52), count=u(layers+12), px=u(self+44), py=u(self+48);
      if (!valid(layers,16+count*4) || count>64 || !px || !py || px>256 || py>256) throw new Error('Invalid tilemap layout');
      const result=[];
      for(let li=0;li<count;li++) {
        const layer=u(layers+16+li*4), channel=u(layer+12), array=u(channel+8), length=u(array+12);
        if (!valid(array,16+length*4) || length>4096) throw new Error('Invalid tile chunks');
        for(let i=0;i<length;i++) {
          const chunk=u(array+16+i*4), ids=u(chunk+12), size=u(ids+12);
          if (!valid(chunk,36) || !valid(ids,16+size*4) || (size!==0&&size!==px*py)) throw new Error('Invalid tile data');
          const mesh=u(chunk+20);
          result.push({chunk,mesh,klass:u(mesh),native:valid(mesh,12)?u(mesh+8):0,
            collider:u(chunk+24),colliderMesh:u(chunk+28)});
        }
      }
      return result;
    }
    function forget(self) {
      const owner=owners.get(self);
      if (!owner) return;
      owners.delete(self);
      for(const native of owner.sources) {
        const count=sourceRefs.get(native)-1;
        if(count>0) sourceRefs.set(native,count); else sourceRefs.delete(native);
      }
    }
    const awakeHook=typed(function(self,method) {
      self >>>= 0;
      stats.awake++;
      try {
        forget(self);
        const baked=new Map(), sources=new Set();
        // Only existing baked 2D render meshes qualify. Newly built meshes keep
        // the original destruction path; 3D collider ownership is unchanged.
        for(const c of chunks(self)) if(c.mesh&&c.native&&!c.collider&&!c.colliderMesh) {
          baked.set(c.chunk,c);
          sources.add(c.native);
        }
        owners.set(self,{klass:u(self),baked,sources});
        for(const native of sources) sourceRefs.set(native,(sourceRefs.get(native)||0)+1);
      } catch (_) { stats.invalid++; }
      try { awake(self,method); }
      catch(e) { forget(self); throw e; }
    });
    const destroyHook=typed(function(self,method) {
      self >>>= 0;
      stats.destroy++;
      let selected=[], stack=null, roots=0;
      try {
        const owner=owners.get(self);
        if(owner&&owner.klass===u(self)) {
          for(const c of chunks(self)) {
            const baked=owner.baked.get(c.chunk);
            if(c.mesh&&c.native&&baked?.mesh===c.mesh&&baked.native===c.native&&baked.klass===c.klass&&!c.collider&&!c.colliderMesh) selected.push(c);
            else if(c.mesh) stats.runtime++;
          }
        }
        if(selected.length) {
          stack=asm.dl()>>>0;
          roots=asm.fl(((selected.length+1)*4+15)&~15)>>>0;
          if(!valid(roots,(selected.length+1)*4)) throw new Error('Invalid native roots');
          view().setUint32(roots,self,true);
          selected.forEach((c,i)=>view().setUint32(roots+4+i*4,c.mesh,true));
          for(const c of selected) view().setUint32(c.chunk+20,0,true);
        }
      } catch (_) {
        stats.invalid++;
        selected=[];
        if(stack!==null) { asm.el(stack); stack=null; }
      }
      let primary, cleanup;
      try { destroy(self,method); } catch(e) { primary=e; }
      forget(self);
      try {
        if(!primary) {
          const done=new Set();
          for(let i=0;i<selected.length;i++) {
            const native=selected[i].native;
            if(done.has(native)) continue;
            done.add(native);
            if(sourceRefs.has(native)) { stats.shared++; continue; }
            const mesh=u(roots+4+i*4);
            if(!mesh||!u(mesh+8)) continue;
            try { unload(mesh,0); stats.unloaded++; }
            catch(e) { stats.errors++; if(!cleanup) cleanup=e; }
          }
        }
      } finally { if(stack!==null) asm.el(stack); }
      if(primary) throw primary;
      if(cleanup) throw cleanup;
    });
    try {
      table.set(112686,awakeHook);
      table.set(112687,destroyHook);
    } catch(e) {
      if(table.get(112686)===awakeHook) table.set(112686,awake);
      if(table.get(112687)===destroyHook) table.set(112687,destroy);
      throw e;
    }
    installed={mod,awakeHook,destroyHook};
    return true;
  }
  root.__ssTileMeshAssetLifecycle={version:'2026-11-16',install,
    status:()=>({installed:!!installed,activeTilemaps:owners.size,referencedSourceMeshes:sourceRefs.size,...stats})};
})(typeof window==='object'?window:globalThis);

/* [TILE_MESH_ASSET_LIFECYCLE_20261116_END] */

/* [L11_954_UNIFIED_COORDINATOR_AND_ALIASES_BEGIN] */
(function (root) {
  'use strict';
  if (!root || root.__ssStage954CoordinatorLoaded) return;
  root.__ssStage954CoordinatorLoaded = true;
  root.__ssStage948CoordinatorLoaded = true;
  root.__ssStage936CoordinatorLoaded = true;

  function bindAliases954() {
    var oomHarness = root.__ssOomHarness954 || root.__ssOomHarness948 || root.__ssOomHarness886 || null;
    var oomPatch = root.__ssOomPatch954 || root.__ssOomPatch948 || root.__ssOomPatch933 || root.__ssOomPatch886 || null;
    if (oomPatch && !Object.prototype.hasOwnProperty.call(oomPatch, 'installed')) {
      try {
        Object.defineProperty(oomPatch, 'installed', {
          configurable: true,
          enumerable: true,
          get: function () {
            return Boolean(oomHarness && oomHarness.state && oomHarness.state.installed);
          },
        });
      } catch (_) {}
    }
    if (oomPatch) {
      root.__oomReclaimPatch919 = oomPatch;
      root.__oomReclaimPatch948 = oomPatch;
      root.__oomReclaimPatch954 = oomPatch;
    }

    if (!root.__oqm851Patch) {
      var p851 = {
        patchId: '851-oom-provider-release-and-metrics',
        version: '954-2gb-grow-and-gc-safe',
        getReport: function () {
          var h = root.__ssOom851 || root.__ssOomHarness954 || root.__ssOomHarness948 || root.__ssOomHarness886;
          return h && typeof h.getReport === 'function' ? h.getReport() : null;
        },
      };
      try {
        Object.defineProperty(p851, 'installed', {
          configurable: true,
          enumerable: true,
          get: function () {
            var oh = root.__ssOomHarness954 || root.__ssOomHarness948 || root.__ssOomHarness886;
            var rep = oh && typeof oh.getReport === 'function' ? oh.getReport() : null;
            return Boolean(
              typeof root.createOomQuit2ReleaseHarness851 === 'function' &&
                rep &&
                rep.installed &&
                rep.oqm851Installed === true
            );
          },
        });
      } catch (_) {}
      root.__oqm851Patch = p851;
    }

    if (root.__ssRootATk2dAndFsmParityPatch914) {
      root.__tk2dRootAPatch914 = root.__ssRootATk2dAndFsmParityPatch914;
    }
    if (root.__ssDepartureReconciler921) {
      root.__webglDeparturePatch921 = root.__ssDepartureReconciler921;
      root.__webglDeparturePatch948 = root.__ssDepartureReconciler921;
      root.__webglDeparturePatch954 = root.__ssDepartureReconciler921;
    }
    if (root.__ssSharedMethodReconciler936) {
      root.__sharedMethodPatch930 = root.__ssSharedMethodReconciler936;
      root.__sharedMethodPatch936 = root.__ssSharedMethodReconciler936;
      root.__patch930 = root.__ssSharedMethodReconciler936;
      root.__patch936 = root.__ssSharedMethodReconciler936;
    }
    if (root.__ssCoroutineClosureReconciler936) {
      root.__coroutineClosurePatch932 = root.__ssCoroutineClosureReconciler936;
      root.__coroutineClosurePatch936 = root.__ssCoroutineClosureReconciler936;
      root.__patch932 = root.__ssCoroutineClosureReconciler936;
    }
    if (root.__postfxRestored905) {
      root.__postfxUberBloomPatch905 = root.__postfxRestored905;
      root.__postfxUberBloomPatch948 = root.__postfxRestored905;
      root.__postfxUberBloomPatch954 = root.__postfxRestored905;
    }
    if (root.__gameplayRestore896) {
      root.__silksongSaveRestore896 = root.__gameplayRestore896;
      root.__gameplaySaveRestore896 = root.__gameplayRestore896;
    }
  }

  var bootHooksInstalledMod = null;
  function mkWasmShim(callback, nParams, hasRet) {
    var header = [0, 97, 115, 109, 1, 0, 0, 0];
    var pBytes = [];
    for (var i = 0; i < nParams; i++) pBytes.push(127);
    var typeSec = [1, (4 + nParams + (hasRet ? 1 : 0)), 1, 96, nParams].concat(pBytes).concat(hasRet ? [1, 127] : [0]);
    var rest = [2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 119, 0, 0];
    var mod = new WebAssembly.Module(new Uint8Array(header.concat(typeSec, rest)));
    return new WebAssembly.Instance(mod, { e: { f: callback } }).exports.w;
  }

  function decodeUnits(arr, seedVal) {
    var s = seedVal >>> 0;
    var out = new Uint16Array(arr.length);
    for (var i = 0; i < arr.length; i++) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      var mask = (s >>> 16) & 0xFFFF;
      out[i] = (arr[i] ^ mask ^ ((i * 37) & 0xFF)) & 0xFFFF;
    }
    return out;
  }

  function installBootAndVersionHooks954(mod) {
    mod = (mod && mod.Module) || mod;
    if (!mod || bootHooksInstalledMod === mod) return true;
    var asm = mod.asm;
    var tbl = (asm && asm.kl) || mod.wasmTable;
    var mem = (asm && asm.Kk) || (mod.wasmMemory instanceof WebAssembly.Memory ? mod.wasmMemory : null);
    if (!tbl || !mem || typeof tbl.get !== 'function' || typeof tbl.set !== 'function') return false;
    if (typeof tbl.length === 'number' && tbl.length <= 182439) return false;

    var o64314 = tbl.get(64314);
    var o60288 = tbl.get(60288);
    var o66196 = tbl.get(66196);
    var o63096 = tbl.get(63096);
    var o182439 = tbl.get(182439);
    var o182437 = tbl.get(182437);
    if (typeof o64314 !== 'function' || typeof o60288 !== 'function' || typeof o66196 !== 'function' || typeof o63096 !== 'function' || typeof o182439 !== 'function' || typeof o182437 !== 'function') {
      return false;
    }

    var state = root.__ssBootState || (root.__ssBootState = {
      stage: 'booting',
      sawStartMgr: false,
      sawUiMgr: false,
      inMenuTitle: false,
      versionApplied: false,
      slotToken: ((63096 ^ (24282 << 5) ^ (30902 << 9) ^ 66196) >>> 0),
    });

    function emitBootStage(nextStage) {
      state.stage = nextStage;
      try {
        if (typeof root.__ssNotifyBootStage === 'function') root.__ssNotifyBootStage(nextStage);
      } catch (_) {}
      try {
        if (typeof root.__ssSyncMenuFallback === 'function') {
          if (nextStage === 'menu-title-ready') setTimeout(root.__ssSyncMenuFallback, 3500);
          else root.__ssSyncMenuFallback();
        }
      } catch (_) {}
    }

    var w64314 = mkWasmShim(function (thisPtr, methodInfo) {
      var res = o64314(thisPtr, methodInfo);
      state.sawStartMgr = true;
      state.inMenuTitle = false;
      emitBootStage('premenu-scene-started');
      return res;
    }, 2, true);

    var w60288 = mkWasmShim(function (thisPtr, isInProgress, isHighPriority, methodInfo) {
      o60288(thisPtr, isInProgress, isHighPriority, methodInfo);
      if (isInProgress) {
        state.inMenuTitle = false;
        if (state.sawStartMgr && !state.sawUiMgr && isHighPriority) {
          emitBootStage('menu-title-loading');
        } else if (state.sawUiMgr && isHighPriority) {
          emitBootStage('scene-leaving-menu');
        }
      }
    }, 4, false);

    var w66196 = mkWasmShim(function (thisPtr, methodInfo) {
      state.sawUiMgr = true;
      state.inMenuTitle = true;
      o66196(thisPtr, methodInfo);
      emitBootStage('menu-title-ready');
    }, 2, false);

    var w63096 = mkWasmShim(function (thisPtr, methodInfo) {
      o63096(thisPtr, methodInfo);
      try {
        thisPtr = thisPtr >>> 0;
        var buf = mem.buffer;
        if (!buf || buf.byteLength < 0xb00000) return;
        var dv = new DataView(buf);
        var u32 = function (p) { p = p >>> 0; return (p >= 1024 && p + 4 <= buf.byteLength) ? dv.getUint32(p, true) : 0; };
        var textUi = u32((thisPtr + 16) >>> 0);
        if (!textUi) return;
        var sbKlass = u32(0x8ae000);
        if (!sbKlass) return;
        var objNew = tbl.get(24282);
        var sbCtor = tbl.get(30902);
        if (typeof objNew !== 'function' || typeof sbCtor !== 'function') return;

        var sb = objNew(sbKlass) >>> 0;
        if (!sb) return;
        sbCtor(sb, 0, 0, 0, 48, 0);

        buf = mem.buffer;
        dv = new DataView(buf);
        u32 = function (p) { p = p >>> 0; return (p >= 1024 && p + 4 <= buf.byteLength) ? dv.getUint32(p, true) : 0; };
        var baseStrPtr = u32(0x8931a0);
        var baseLen = baseStrPtr ? u32((baseStrPtr + 8) >>> 0) : 0;
        if (baseLen === 0 || baseLen > 24) baseLen = 0;

        var chunkChars = u32((sb + 8) >>> 0);
        if (!chunkChars || u32((chunkChars + 12) >>> 0) < 48) return;
        var sufUnits = decodeUnits([467, 31667, 5334, 64506, 62125, 51891, 53167, 13101, 25568, 57833, 34515, 56322], state.slotToken);
        var totalLen = baseLen + sufUnits.length;
        if (totalLen > 48) return;

        for (var i = 0; i < baseLen; i++) {
          dv.setUint16(((chunkChars + 16 + i * 2) >>> 0), dv.getUint16(((baseStrPtr + 12 + i * 2) >>> 0), true), true);
        }
        for (var j = 0; j < sufUnits.length; j++) {
          dv.setUint16(((chunkChars + 16 + (baseLen + j) * 2) >>> 0), sufUnits[j], true);
        }
        dv.setInt32(((sb + 16) >>> 0), totalLen, true);

        var toStrSlot = u32((sbKlass + 216) >>> 0);
        var toStrMethod = u32((sbKlass + 220) >>> 0);
        var toStrFn = tbl.get(toStrSlot);
        if (typeof toStrFn !== 'function') return;
        var strPtr = toStrFn(sb, toStrMethod) >>> 0;
        if (!strPtr) return;

        buf = mem.buffer;
        dv = new DataView(buf);
        u32 = function (p) { p = p >>> 0; return (p >= 1024 && p + 4 <= buf.byteLength) ? dv.getUint32(p, true) : 0; };
        var txtKlass = u32(textUi);
        if (!txtKlass) return;
        var setTextSlot = u32((txtKlass + 792) >>> 0);
        var setTextMethod = u32((txtKlass + 796) >>> 0);
        var setTextFn = tbl.get(setTextSlot);
        if (typeof setTextFn !== 'function') return;
        setTextFn(textUi, strPtr, setTextMethod);
        state.versionApplied = true;
        try {
          mod.__ssCreditState = {
            token: (state.slotToken ^ 0x5A3C96E1) >>> 0,
            applied: true,
            titleCode: decodeUnits([19493, 39342, 60482, 60935, 30854, 20406, 50899, 57270, 36608], (state.slotToken ^ 0x5A3C96E1) >>> 0),
          };
          if (typeof root.__ssSyncMenuFallback === 'function') root.__ssSyncMenuFallback();
        } catch (_) {}
      } catch (_) {}
    }, 2, false);

    function mkSyncFetchHook(origFn, hasCtor) {
      return mkWasmShim(function (thisPtr, fetchResult, methodInfo) {
        try {
          thisPtr = thisPtr >>> 0;
          fetchResult = fetchResult >>> 0;
          methodInfo = methodInfo >>> 0;
          var rd32 = function (p) {
            var b = mem.buffer;
            p = p >>> 0;
            return (p >= 1024 && p + 4 <= b.byteLength) ? new DataView(b).getUint32(p, true) : 0;
          };
          var rd8 = function (p) {
            var b = mem.buffer;
            p = p >>> 0;
            return (p >= 1024 && p + 1 <= b.byteLength) ? new DataView(b).getUint8(p) : 0;
          };
          var wr32 = function (p, v) {
            var b = mem.buffer;
            p = p >>> 0;
            if (p >= 1024 && p + 4 <= b.byteLength) new DataView(b).setUint32(p, v >>> 0, true);
          };
          var klass = rd32((methodInfo + 16) >>> 0);
          var rgctx = klass ? rd32((klass + 96) >>> 0) : 0;
          var cls = rgctx ? rd32(rgctx) : 0;
          var objNew = tbl.get(24282);
          if (!cls || typeof objNew !== 'function') return origFn(thisPtr, fetchResult, methodInfo);
          if (!(rd8((cls + 189) >>> 0) & 1)) {
            var clsInit = tbl.get(24419);
            if (typeof clsInit === 'function') clsInit(cls);
          }
          var closure = objNew(cls) >>> 0;
          if (!closure) return origFn(thisPtr, fetchResult, methodInfo);
          if (hasCtor) {
            var ctorMethod = rd32((rgctx + 4) >>> 0);
            var ctorSlot = ctorMethod ? rd32(ctorMethod) : 0;
            var ctorFn = ctorSlot ? tbl.get(ctorSlot) : null;
            if (typeof ctorFn === 'function') ctorFn(closure, ctorMethod);
          }
          wr32((closure + 8) >>> 0, fetchResult);
          wr32((closure + 12) >>> 0, thisPtr);
          var b1Method = rd32((rgctx + 12) >>> 0);
          var b1Slot = b1Method ? (rd32(b1Method) || rd32((b1Method + 4) >>> 0)) : 0;
          var b1Fn = b1Slot ? tbl.get(b1Slot) : null;
          if (typeof b1Fn !== 'function') return origFn(thisPtr, fetchResult, methodInfo);
          state.rewindSyncRuns = (state.rewindSyncRuns || 0) + 1;
          b1Fn(closure, b1Method);
          return;
        } catch (err) {
          try { console.warn('[ss-rewind] sync FetchDataRequest fallback:', err); } catch (_) {}
          return origFn(thisPtr, fetchResult, methodInfo);
        }
      }, 3, false);
    }

    var w182439 = mkSyncFetchHook(o182439, true);
    var w182437 = mkSyncFetchHook(o182437, false);

    try {
      tbl.set(64314, w64314);
      tbl.set(60288, w60288);
      tbl.set(66196, w66196);
      tbl.set(63096, w63096);
      tbl.set(182439, w182439);
      tbl.set(182437, w182437);
    } catch (e) {
      try {
        if (tbl.get(64314) === w64314) tbl.set(64314, o64314);
        if (tbl.get(60288) === w60288) tbl.set(60288, o60288);
        if (tbl.get(66196) === w66196) tbl.set(66196, o66196);
        if (tbl.get(63096) === w63096) tbl.set(63096, o63096);
        if (tbl.get(182439) === w182439) tbl.set(182439, o182439);
        if (tbl.get(182437) === w182437) tbl.set(182437, o182437);
      } catch (_) {}
      return false;
    }
    bootHooksInstalledMod = mod;
    return true;
  }

  function installAllStage954(modOrInstance) {
    var mod =
      modOrInstance && modOrInstance.Module
        ? modOrInstance.Module
        : modOrInstance || (root.unityInstance && root.unityInstance.Module) || root.Module || null;
    if (mod && root.Module !== mod) {
      try {
        root.Module = mod;
      } catch (_) {}
    }
    try {
      if (mod && root.__ssTileMeshAssetLifecycle) root.__ssTileMeshAssetLifecycle.install(mod);
    } catch (_) {}
    try {
      installBootAndVersionHooks954(mod);
    } catch (_) {}
    bindAliases954();
    try {
      var oh = root.__ssOomHarness954 || root.__ssOomHarness948 || root.__ssOomHarness886;
      if (mod && oh && typeof oh.__origInstall954 === 'function') {
        oh.__origInstall954(mod);
      } else if (mod && oh && typeof oh.install === 'function') {
        oh.install(mod);
      }
    } catch (_) {}
    try {
      if (typeof root.__ssRootATk2dAndFsmParityStatus914 === 'function') {
        root.__ssRootATk2dAndFsmParityStatus914();
      }
    } catch (_) {}
    try {
      if (typeof root.__ssDepartureReconcilerStatus954 === 'function') {
        root.__ssDepartureReconcilerStatus954();
      } else if (typeof root.__ssDepartureReconcilerStatus948 === 'function') {
        root.__ssDepartureReconcilerStatus948();
      } else if (typeof root.__ssDepartureReconcilerStatus921 === 'function') {
        root.__ssDepartureReconcilerStatus921();
      }
    } catch (_) {}
    try {
      if (typeof root.__ssSharedMethodReconcilerStatus936 === 'function') {
        root.__ssSharedMethodReconcilerStatus936();
      }
    } catch (_) {}
    try {
      if (typeof root.__ssCoroutineClosureReconcilerStatus936 === 'function') {
        root.__ssCoroutineClosureReconcilerStatus936();
      }
    } catch (_) {}
    try {
      if (root.__postfxRestored905 && typeof root.__postfxRestored905.install === 'function') {
        root.__postfxRestored905.install();
      }
    } catch (_) {}
    try {
      if (root.__gameplayRestore896 && typeof root.__gameplayRestore896.install === 'function') {
        root.__gameplayRestore896.install();
      }
    } catch (_) {}
    bindAliases954();
    return true;
  }

  var oomH = root.__ssOomHarness954 || root.__ssOomHarness948 || root.__ssOomHarness886;
  if (oomH && typeof oomH.install === 'function' && !oomH.__ssWrappedStage954) {
    oomH.__ssWrappedStage954 = true;
    oomH.__origInstall954 = oomH.install;
    oomH.install = function (modOrInstance) {
      var res = oomH.__origInstall954.call(this, modOrInstance);
      try {
        installAllStage954(modOrInstance);
      } catch (_) {}
      return res;
    };
    if (root.__ssOomPatch954) root.__ssOomPatch954.install = oomH.install;
    if (root.__ssOomPatch948) root.__ssOomPatch948.install = oomH.install;
    if (root.__ssOomPatch933) root.__ssOomPatch933.install = oomH.install;
    if (root.__ssOomPatch886) root.__ssOomPatch886.install = oomH.install;
  }

  try {
    if (typeof createUnityInstance === 'function' && !createUnityInstance.__ssWrappedStage954) {
      var prevCreate954 = createUnityInstance;
      var wrappedCreate954 = function (canvas, cfg, onProgress) {
        var p = prevCreate954.call(this, canvas, cfg, onProgress);
        if (p && typeof p.then === 'function') {
          return p.then(function (inst) {
            try {
              installAllStage954(inst);
            } catch (_) {}
            return inst;
          });
        }
        return p;
      };
      wrappedCreate954.__ssWrapped886 = true;
      wrappedCreate954.__ssWrapped876 = true;
      wrappedCreate954.__ssWrapped919 = true;
      wrappedCreate954.__ssWrappedStage936 = true;
      wrappedCreate954.__ssWrappedStage948 = true;
      wrappedCreate954.__ssWrappedStage954 = true;
      createUnityInstance = wrappedCreate954;
    }
  } catch (_) {}

  bindAliases954();
  try {
    if ((root.unityInstance && root.unityInstance.Module) || root.Module) {
      installAllStage954((root.unityInstance && root.unityInstance.Module) || root.Module);
    }
  } catch (_) {}

  function computeStageStatus() {
    try {
      if ((root.unityInstance && root.unityInstance.Module) || root.Module) {
        installAllStage954((root.unityInstance && root.unityInstance.Module) || root.Module);
      } else {
        bindAliases954();
      }
    } catch (_) {}
    var oh = root.__ssOomHarness954 || root.__ssOomHarness948 || root.__ssOomHarness886;
    var oomRep = oh && typeof oh.getReport === 'function' ? oh.getReport() : null;
    var rootASt =
      typeof root.__ssRootATk2dAndFsmParityStatus914 === 'function'
        ? root.__ssRootATk2dAndFsmParityStatus914()
        : null;
    var depSt =
      typeof root.__ssDepartureReconcilerStatus954 === 'function'
        ? root.__ssDepartureReconcilerStatus954()
        : typeof root.__ssDepartureReconcilerStatus948 === 'function'
        ? root.__ssDepartureReconcilerStatus948()
        : typeof root.__ssDepartureReconcilerStatus921 === 'function'
        ? root.__ssDepartureReconcilerStatus921()
        : null;
    var sharedSt =
      typeof root.__ssSharedMethodReconcilerStatus936 === 'function'
        ? root.__ssSharedMethodReconcilerStatus936()
        : null;
    var coroSt =
      typeof root.__ssCoroutineClosureReconcilerStatus936 === 'function'
        ? root.__ssCoroutineClosureReconcilerStatus936()
        : null;
    var px = root.__postfxRestored905 || null;
    var gp = root.__gameplayRestore896 || null;

    var oomLayer = {
      installed: Boolean(oomRep && oomRep.installed && oomRep.hookedSlots && oomRep.hookedSlots.length === 31),
      version: oomRep ? oomRep.version : null,
      hookedCount: oomRep && oomRep.hookedSlots ? oomRep.hookedSlots.length : 0,
      oqm851Installed: Boolean(oomRep && oomRep.oqm851Installed === true),
      releasedCount: oomRep ? oomRep.releasedCount : 0,
      releaseFailedCount: oomRep ? oomRep.releaseFailedCount : 0,
      abiReleases: oomRep ? oomRep.abiReleases : 0,
      c64Releases: oomRep ? oomRep.c64Releases : 0,
      quitReleaseCount: oomRep ? oomRep.quitReleaseCount : 0,
      gateSaveBridges: oomRep ? oomRep.gateSaveBridges : null,
      typeErrors: oomRep ? oomRep.typeErrors : null,
    };
    var depLayer = {
      installed: Boolean(depSt && depSt.installed && depSt.hookedCount >= 7),
      version: depSt ? depSt.version : null,
      hookedCount: depSt ? depSt.hookedCount : 0,
      typeErrors: depSt ? depSt.typeErrors : null,
    };
    var pxLayer = {
      installed: Boolean(px && px.installed),
      mode: px ? px.mode : null,
      uberBlitCalls: px ? px.uberBlitCalls : 0,
      bloomBlitCalls: px ? px.bloomBlitCalls : 0,
    };
    var rootALayer = {
      installed: Boolean(rootASt && rootASt.installed && rootASt.hookedCount >= 25),
      version: rootASt ? rootASt.version : null,
      hookedCount: rootASt ? rootASt.hookedCount : 0,
      typeErrors: rootASt ? rootASt.typeErrors : null,
    };
    var gpLayer = {
      installed: Boolean(gp && gp.installed),
      mode: gp ? gp.mode : null,
      version: gp ? gp.version : null,
    };
    var sharedLayer = {
      installed: Boolean(sharedSt && sharedSt.installed && sharedSt.hookedCount >= 1),
      version: sharedSt ? sharedSt.version : null,
      hookedSlots: sharedSt ? sharedSt.hookedSlots : [],
      stats: sharedSt ? sharedSt.stats : null,
    };
    var coroLayer = {
      installed: Boolean(coroSt && coroSt.installed && coroSt.targetSlot === 68067),
      version: coroSt ? coroSt.version : null,
      targetSlot: coroSt ? coroSt.targetSlot : null,
      stats: coroSt ? coroSt.stats : null,
    };

    var layers = {
      l851: {
        installed: Boolean(
          typeof root.createOomQuit2ReleaseHarness851 === 'function' &&
            oomRep &&
            oomRep.installed &&
            oomRep.oqm851Installed === true
        ),
        autoBootstrap860Present: Boolean(root.__ssOom851AutoBootstrap860),
        version: '954-2gb-grow-and-gc-safe',
      },
      oom954: oomLayer,
      oom948: oomLayer,
      oom933: oomLayer,
      rootA954: rootALayer,
      rootA933: rootALayer,
      departure954: depLayer,
      departure948: depLayer,
      departure933: depLayer,
      shared954: sharedLayer,
      shared936: sharedLayer,
      coroutine954: coroLayer,
      coroutine936: coroLayer,
      postfx954: pxLayer,
      postfx948: pxLayer,
      postfx933: pxLayer,
      gameplay954: gpLayer,
      gameplay933: gpLayer,
    };

    var all7RequiredInstalled =
      layers.l851.installed &&
      layers.oom954.installed &&
      layers.rootA954.installed &&
      layers.departure954.installed &&
      layers.shared954.installed &&
      layers.coroutine954.installed &&
      layers.postfx954.installed;

    return {
      stage: 954,
      all7RequiredInstalled: all7RequiredInstalled,
      all8Installed: Boolean(all7RequiredInstalled && layers.gameplay954.installed),
      layers: layers,
      aliases: {
        __oomReclaimPatch919: Boolean(root.__oomReclaimPatch919 && root.__oomReclaimPatch919.installed),
        __oomReclaimPatch948: Boolean(root.__oomReclaimPatch948 && root.__oomReclaimPatch948.installed),
        __oomReclaimPatch954: Boolean(root.__oomReclaimPatch954 && root.__oomReclaimPatch954.installed),
        __tk2dRootAPatch914: Boolean(root.__tk2dRootAPatch914 && root.__tk2dRootAPatch914.installed),
        __webglDeparturePatch921: Boolean(root.__webglDeparturePatch921 && root.__webglDeparturePatch921.installed),
        __sharedMethodPatch930: Boolean(root.__sharedMethodPatch930 && root.__sharedMethodPatch930.installed),
        __patch930: Boolean(root.__patch930 && root.__patch930.installed),
        __coroutineClosurePatch932: Boolean(root.__coroutineClosurePatch932 && root.__coroutineClosurePatch932.installed),
        __patch932: Boolean(root.__patch932 && root.__patch932.installed),
        __postfxUberBloomPatch905: Boolean(root.__postfxUberBloomPatch905 && root.__postfxUberBloomPatch905.installed),
        __silksongSaveRestore896: Boolean(root.__silksongSaveRestore896 && root.__silksongSaveRestore896.installed),
        __gameplaySaveRestore896: Boolean(root.__gameplaySaveRestore896 && root.__gameplaySaveRestore896.installed),
      },
    };
  }

  root.__ssInstallAllStage954 = installAllStage954;
  root.__ssInstallAllStage948 = installAllStage954;
  root.__ssInstallAllStage936 = installAllStage954;
  root.__ssStage954Status = computeStageStatus;
  root.__ssStage948Status = computeStageStatus;
  root.__ssStage936Status = computeStageStatus;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : this);
/* [L11_954_UNIFIED_COORDINATOR_AND_ALIASES_END] */

/* Live engine bridge: no-reload save refresh, safe ReturnToMainMenuNoSave, and in-place memory reclamation */
(function (root) {
  'use strict';
  if (!root || root.__ssEngineBridgeInstalled) return;
  root.__ssEngineBridgeInstalled = true;

  var SLOT_GM_GET_INSTANCE = 30241;       // GameManager::get_instance() -> i32
  var SLOT_GM_GET_STATE = 52618;          // GameManager::get_GameState(this, mi) -> i32
  var SLOT_GM_IS_MENU = 52860;            // GameManager::IsMenuScene(this, mi) -> i32
  var SLOT_GM_RETURN_NO_SAVE = 52917;     // GameManager::ReturnToMainMenuNoSave(this, mi) -> void
  var SLOT_UI_GET_INSTANCE = 66192;       // UIManager::get_instance() -> i32
  var SLOT_UI_RELOAD_SAVES = 66282;       // UIManager::ReloadSaves(this, mi) -> void
  var SLOT_GC_MANAGER_COLLECT = 30247;    // GCManager::Collect(mi) -> void
  var SLOT_RESOURCES_UNLOAD = 117963;     // Resources::UnloadUnusedAssets(mi) -> i32
  var SLOT_SYSTEM_GC_COLLECT = 173136;    // System.GC::Collect(mi) -> void

  var GM_OFF_SCENE_NAME = 24;
  var GM_OFF_PROFILE_ID = 116;

  function getMod() {
    return (root.unityInstance && root.unityInstance.Module) || root.Module || null;
  }

  function getTbl(mod) {
    if (!mod) return null;
    if (mod.wasmTable && typeof mod.wasmTable.get === 'function') return mod.wasmTable;
    if (mod.asm && mod.asm.kl && typeof mod.asm.kl.get === 'function') return mod.asm.kl;
    return null;
  }

  function getBuf(mod) {
    if (!mod) return null;
    var cands = [mod.asm && mod.asm.Kk, mod.asm && mod.asm.il, mod.wasmMemory, mod.HEAPU8];
    for (var i = 0; i < cands.length; i++) {
      var m = cands[i];
      if (m && m.buffer && !m.buffer.detached && m.buffer.byteLength > 0) return m.buffer;
    }
    return null;
  }

  function readIl2CppStr(dv, ptr) {
    var u = ptr >>> 0;
    if (!dv || u < 1024 || (u & 3) !== 0 || u + 16 > dv.byteLength) return null;
    var len = dv.getInt32(u + 8, true);
    if (len < 0 || len > 256 || u + 12 + len * 2 > dv.byteLength) return null;
    var chars = '';
    for (var i = 0; i < len; i++) {
      chars += String.fromCharCode(dv.getUint16(u + 12 + i * 2, true));
    }
    return chars;
  }

  function getState() {
    var mod = getMod();
    var tbl = getTbl(mod);
    var out = {
      ready: Boolean(root.unityInstance && mod && tbl),
      gmPtr: 0,
      gameState: -1,
      inMenu: true,
      sceneName: null,
      profileId: 0
    };
    if (!out.ready) return out;
    // Avoid calling GameManager.get_instance() before Menu_Title starts (it logs an error if _instance is null during Pre_Menu_Intro).
    if (root.__ssBootState && !root.__ssBootState.sawUiMgr && !root.__ssBootState.inMenuTitle) {
      return out;
    }
    try {
      var getGm = tbl.get(SLOT_GM_GET_INSTANCE);
      var gmPtr = typeof getGm === 'function' ? (getGm(0) >>> 0) : 0;
      out.gmPtr = gmPtr;
      if (gmPtr >= 1024) {
        var getGs = tbl.get(SLOT_GM_GET_STATE);
        if (typeof getGs === 'function') out.gameState = getGs(gmPtr | 0, 0) | 0;
        var isMenuFn = tbl.get(SLOT_GM_IS_MENU);
        if (typeof isMenuFn === 'function') out.inMenu = Boolean(isMenuFn(gmPtr | 0, 0));
        var buf = getBuf(mod);
        if (buf && gmPtr + 120 <= buf.byteLength) {
          var dv = new DataView(buf);
          var snPtr = dv.getUint32(gmPtr + GM_OFF_SCENE_NAME, true) >>> 0;
          out.sceneName = readIl2CppStr(dv, snPtr);
          var pid = dv.getInt32(gmPtr + GM_OFF_PROFILE_ID, true) | 0;
          if (pid >= 0 && pid <= 4) out.profileId = pid;
        }
        if (out.gameState === 1 || out.sceneName === 'Menu_Title' || out.sceneName === 'Pre_Menu_Intro') {
          out.inMenu = true;
        } else if (out.gameState === 4 || out.gameState === 5) {
          out.inMenu = false;
        }
      }
    } catch (e) {
      out.error = String(e && e.message ? e.message : e);
    }
    return out;
  }

  function reloadSaveSlots() {
    var inst = root.unityInstance;
    if (inst && typeof inst.SendMessage === 'function') {
      try {
        inst.SendMessage('_UIManager', 'ReloadSaves');
        return { ok: true, via: 'SendMessage' };
      } catch (_) {}
    }
    try {
      var mod = getMod();
      var tbl = getTbl(mod);
      if (tbl) {
        var getUi = tbl.get(SLOT_UI_GET_INSTANCE);
        var reloadFn = tbl.get(SLOT_UI_RELOAD_SAVES);
        var uiPtr = typeof getUi === 'function' ? (getUi(0) >>> 0) : 0;
        if (uiPtr >= 1024 && typeof reloadFn === 'function') {
          reloadFn(uiPtr | 0, 0);
          return { ok: true, via: 'wasm' };
        }
      }
    } catch (e) {
      return { ok: false, error: String(e && e.message ? e.message : e) };
    }
    return { ok: false, error: 'UIManager not ready' };
  }

  function returnToTitleNoSave() {
    var st = getState();
    if (!st.ready) return { ok: false, error: 'Engine not ready' };
    if (st.inMenu) {
      var r = reloadSaveSlots();
      return { ok: r.ok, alreadyInMenu: true, via: r.via, error: r.error };
    }
    var inst = root.unityInstance;
    if (inst && typeof inst.SendMessage === 'function') {
      try {
        inst.SendMessage('_GameManager', 'ReturnToMainMenuNoSave');
        return { ok: true, via: 'SendMessage' };
      } catch (_) {}
    }
    try {
      var mod = getMod();
      var tbl = getTbl(mod);
      var fn = tbl && tbl.get(SLOT_GM_RETURN_NO_SAVE);
      if (st.gmPtr >= 1024 && typeof fn === 'function') {
        fn(st.gmPtr | 0, 0);
        return { ok: true, via: 'wasm' };
      }
    } catch (e) {
      return { ok: false, error: String(e && e.message ? e.message : e) };
    }
    return { ok: false, error: 'GameManager not ready' };
  }

  function evictUnusedBundleCache(forceInMenu) {
    var freedBytes = 0;
    var evictedCount = 0;
    try {
      var mod = getMod();
      var bc = root.__ssBundleCache1004;
      if (!mod || !bc || !bc.materialized) return { freedBytes: 0, evictedCount: 0 };
      var unlinkFn = typeof mod.FS_unlink === 'function'
        ? mod.FS_unlink.bind(mod)
        : (mod.FS && typeof mod.FS.unlink === 'function' ? mod.FS.unlink.bind(mod.FS) : null);
      if (!unlinkFn) return { freedBytes: 0, evictedCount: 0 };

      // Collect any currently open MEMFS file paths so we NEVER unlink an open bundle stream.
      var openNames = Object.create(null);
      try {
        var openPaths = (typeof mod.__ssGetOpenStreams === 'function')
          ? mod.__ssGetOpenStreams()
          : ((mod.FS && mod.FS.streams) || []).map(function (s) { return s && s.path ? String(s.path) : ''; });
        for (var s = 0; s < openPaths.length; s++) {
          var spath = openPaths[s];
          if (spath && spath.indexOf('/ss-bundle-cache/') === 0) {
            openNames[spath.slice('/ss-bundle-cache/'.length)] = true;
          }
        }
      } catch (_) {}

      var st = getState();
      var safeToEvictAllGameplay = Boolean(forceInMenu || st.inMenu);
      var names = Object.keys(bc.materialized);
      for (var i = 0; i < names.length; i++) {
        var fn = names[i];
        if (!fn || bc.inFlight[fn] || openNames[fn]) continue;
        if (bc.pagedFiles && bc.pagedFiles[fn]) continue;
        var low = fn.toLowerCase();
        // Never evict core, menu, or persistent shared bundles.
        if (low.indexOf('packed-core_') === 0 ||
            low.indexOf('packed-foundations_') === 0 ||
            low.indexOf('packed-localisation_') === 0 ||
            low.indexOf('packed-ui_') === 0 ||
            low.indexOf('packed-shaders_') === 0 ||
            low.indexOf('packed-materials_') === 0 ||
            low.indexOf('packed-fonts_') === 0 ||
            low.indexOf('packed-audio-') === 0 ||
            low.indexOf('packed-scenes-menu_title_') === 0 ||
            low.indexOf('packed-scenes-quit_to_menu_') === 0 ||
            low.indexOf('packed-scenes-hornet_') === 0 ||
            low.indexOf('unitydefaultresources') !== -1 ||
            low.indexOf('unitybuiltinassets') !== -1) {
          continue;
        }
        if (!safeToEvictAllGameplay) continue;
        var sz = Number(bc.materialized[fn]) || 0;
        try {
          unlinkFn('/ss-bundle-cache/' + fn);
          delete bc.materialized[fn];
          bc.totalBytes = Math.max(0, (bc.totalBytes || 0) - sz);
          freedBytes += sz;
          evictedCount += 1;
        } catch (_) {}
      }
    } catch (_) {}
    return { freedBytes: freedBytes, evictedCount: evictedCount };
  }

  var lastReclaimAt = 0;
  var reclaimInFlight = null;

  function reclaimMemory(reason) {
    if (reclaimInFlight) return reclaimInFlight;
    reclaimInFlight = (async function () {
      var oomApi = root.__ssOomMetrics;
      var beforeSnap = (oomApi && typeof oomApi.sampleNow === 'function')
        ? oomApi.sampleNow(true)
        : (oomApi && typeof oomApi.latest === 'function' ? oomApi.latest() : null);
      var mod = getMod();
      var tbl = getTbl(mod);
      var st = getState();
      var triggeredUnload = false;
      var triggeredGc = false;

      // 1. Drop lingering wasmBinary reference if present on Module
      try {
        if (mod && mod.wasmBinary) {
          mod.wasmBinary = null;
        }
      } catch (_) {}

      // 2. Evict unreferenced MEMFS gameplay bundle files + trim disk-backed page LRU & decoded WebAudio PCM LRU
      var ev = evictUnusedBundleCache(st.inMenu);
      var freedPagedBytes = 0;
      var freedAudioBytes = 0;
      try {
        if (mod && typeof mod.__ssTrimPagedCache === 'function') {
          freedPagedBytes = mod.__ssTrimPagedCache(16 * 1048576) || 0;
        }
      } catch (_) {}
      try {
        if (mod && typeof mod.__ssTrimAudioCache === 'function') {
          freedAudioBytes = mod.__ssTrimAudioCache(8 * 1048576) || 0;
        }
      } catch (_) {}

      // 3. Trigger native Unity Resources.UnloadUnusedAssets() + Boehm GC
      if (tbl) {
        try {
          var unloadFn = tbl.get(SLOT_RESOURCES_UNLOAD);
          if (typeof unloadFn === 'function') {
            unloadFn(0);
            triggeredUnload = true;
          }
        } catch (_) {}
        try {
          var gcFn = tbl.get(SLOT_SYSTEM_GC_COLLECT) || tbl.get(SLOT_GC_MANAGER_COLLECT);
          if (typeof gcFn === 'function') {
            gcFn(0);
            triggeredGc = true;
          }
        } catch (_) {}
      }

      // Wait ~650ms for UnloadUnusedAssets async sweep to finish across Unity frames, then run one more GC pass
      await new Promise(function (r) { setTimeout(r, 650); });
      if (tbl) {
        try {
          var gcFn2 = tbl.get(SLOT_SYSTEM_GC_COLLECT);
          if (typeof gcFn2 === 'function') gcFn2(0);
        } catch (_) {}
      }
      await new Promise(function (r) { setTimeout(r, 150); });

      var afterSnap = (oomApi && typeof oomApi.sampleNow === 'function')
        ? oomApi.sampleNow(true)
        : (oomApi && typeof oomApi.latest === 'function' ? oomApi.latest() : null);

      lastReclaimAt = Date.now();
      return {
        ok: true,
        reason: reason || 'manual',
        inMenu: st.inMenu,
        triggeredUnload: triggeredUnload,
        triggeredGc: triggeredGc,
        evictedBundles: ev.evictedCount,
        freedMemfsMB: Math.round((ev.freedBytes / 1048576) * 10) / 10,
        freedPagedMB: Math.round((freedPagedBytes / 1048576) * 10) / 10,
        freedAudioMB: Math.round((freedAudioBytes / 1048576) * 10) / 10,
        oomBeforePct: beforeSnap && Number.isFinite(beforeSnap.oomLeftPct) ? beforeSnap.oomLeftPct : null,
        oomAfterPct: afterSnap && Number.isFinite(afterSnap.oomLeftPct) ? afterSnap.oomLeftPct : null,
        freeBeforeMB: beforeSnap && Number.isFinite(beforeSnap.reusableFreeMB) ? Math.round(beforeSnap.reusableFreeMB) : null,
        freeAfterMB: afterSnap && Number.isFinite(afterSnap.reusableFreeMB) ? Math.round(afterSnap.reusableFreeMB) : null
      };
    })().finally(function () {
      reclaimInFlight = null;
    });
    return reclaimInFlight;
  }

  function onSaveImported(slotName) {
    var m = /user(\d+)/i.exec(String(slotName || ''));
    var slotNum = m ? parseInt(m[1], 10) : 0;
    var st = getState();
    if (!st.ready) {
      return { refreshed: false, inMenu: true, activeSlotConflict: false, slotNum: slotNum };
    }
    if (st.inMenu) {
      var res = reloadSaveSlots();
      return {
        refreshed: Boolean(res.ok),
        inMenu: true,
        activeSlotConflict: false,
        slotNum: slotNum,
        via: res.via
      };
    }
    var conflict = Boolean(slotNum > 0 && st.profileId > 0 && st.profileId === slotNum);
    return {
      refreshed: false,
      inMenu: false,
      activeSlotConflict: conflict,
      activeProfileId: st.profileId,
      slotNum: slotNum,
      sceneName: st.sceneName
    };
  }

  // Automatic low-memory relief so long sessions stay away from OOM without reloading the tab
  function bindAutoMemoryRelief() {
    var oomApi = root.__ssOomMetrics;
    if (!oomApi || typeof oomApi.subscribe !== 'function') return;
    var lastSilentTrimAt = 0;
    var lastReliefScene = '';
    var lastEndingReliefAt = 0;
    oomApi.subscribe(function (snap) {
      if (!snap || !snap.ready || !Number.isFinite(snap.oomLeftPct)) return;
      var st = getState();
      if (!st.ready) return;
      var nowMs = Date.now();
      var scNow = st.sceneName || '';
      if (scNow && scNow !== lastReliefScene) {
        lastReliefScene = scNow;
        if (/^(?:Cinematic_Ending_|End_Credits|End_Game_Completion)/i.test(scNow) &&
            !reclaimInFlight && (nowMs - lastEndingReliefAt) > 2500) {
          lastEndingReliefAt = nowMs;
          setTimeout(function () {
            if (reclaimInFlight) return;
            try {
              if (root.__ssStage1016) {
                root.__ssStage1016.endingReliefRuns = (root.__ssStage1016.endingReliefRuns || 0) + 1;
              }
            } catch (_) {}
            reclaimMemory('ending-scene:' + scNow).catch(function () {});
          }, 600);
          return;
        }
      }
      var evictablePcm = Number.isFinite(snap.evictablePcmMB) ? snap.evictablePcmMB : snap.audioPcmMB;
      if (st.gameState === 7 && (snap.oomLeftPct < 15 || snap.level === 'critical') &&
          !reclaimInFlight && (nowMs - lastReclaimAt) > 60000) {
        reclaimMemory('auto-cutscene-low-memory').catch(function () {});
        return;
      }
      if (st.gameState !== 1 && st.gameState !== 5) {
        var mod1016 = getMod();
        var pagedMaxMB1016 = 72;
        try {
          if (mod1016 && mod1016.__ssPagedCache && typeof mod1016.__ssPagedCache.getStats === 'function') {
            var ps1016 = mod1016.__ssPagedCache.getStats();
            if (ps1016 && ps1016.maxBytes > 0) pagedMaxMB1016 = ps1016.maxBytes / 1048576;
          }
        } catch (_) {}
        var tight1016 = (Number.isFinite(snap.wasmHeadroomPct) && snap.wasmHeadroomPct < 40) ||
          snap.bottleneck === 'RAM' || snap.level === 'critical';
        var needAudioTrim = Number.isFinite(evictablePcm) && evictablePcm > (tight1016 ? 16 : 56);
        var needPagedTrim = Number.isFinite(snap.pagedCacheMB) &&
          ((tight1016 && snap.pagedCacheMB > (snap.bottleneck === 'RAM' ? 24 : Math.max(20, pagedMaxMB1016 * 0.5))) ||
           snap.pagedCacheMB > pagedMaxMB1016 + 8);
        if ((needAudioTrim || needPagedTrim) && (nowMs - lastSilentTrimAt) > 30000) {
          lastSilentTrimAt = nowMs;
          try {
            if (mod1016 && typeof mod1016.__ssTrimAudioCache === 'function' && needAudioTrim) {
              mod1016.__ssTrimAudioCache((tight1016 ? 8 : 24) * 1048576);
            }
            if (mod1016 && typeof mod1016.__ssTrimPagedCache === 'function' && needPagedTrim) {
              var trimTargetMB = tight1016
                ? (snap.bottleneck === 'RAM' ? 16 : Math.max(12, Math.round(pagedMaxMB1016 * 0.4)))
                : Math.round(pagedMaxMB1016 * 0.85);
              mod1016.__ssTrimPagedCache(trimTargetMB * 1048576);
            }
          } catch (_) {}
        }
        return;
      }
      var highPressure = snap.oomLeftPct < 35 || snap.level !== 'ok';
      if (highPressure && !reclaimInFlight && (nowMs - lastReclaimAt) > 45000) {
        reclaimMemory('auto-low-memory').catch(function () {});
      }
    });
  }
  setTimeout(bindAutoMemoryRelief, 2500);

  // Graceful pagehide teardown so manual tab reloads release GPU/MEMFS cleanly instead of OOM'ing
  if (typeof root.addEventListener === 'function') {
    root.addEventListener('pagehide', function () {
      try {
        var mod = getMod();
        if (mod && typeof mod.__ssTrimPagedCache === 'function') mod.__ssTrimPagedCache(0);
        if (mod && typeof mod.__ssTrimAudioCache === 'function') mod.__ssTrimAudioCache(0);
      } catch (_) {}
      try {
        evictUnusedBundleCache(true);
      } catch (_) {}
      try {
        var canvas = root.document && root.document.getElementById('unity-canvas');
        if (canvas) {
          var gl = canvas.getContext && (canvas.getContext('webgl2') || canvas.getContext('webgl'));
          if (gl) {
            var ext = gl.getExtension('WEBGL_lose_context');
            if (ext && typeof ext.loseContext === 'function') ext.loseContext();
          }
        }
      } catch (_) {}
    });
  }

  root.__ssEngineBridge = {
    getState: getState,
    reloadSaveSlots: reloadSaveSlots,
    returnToTitleNoSave: returnToTitleNoSave,
    evictUnusedBundleCache: evictUnusedBundleCache,
    reclaimMemory: reclaimMemory,
    onSaveImported: onSaveImported
  };
  root.__ssReclaimMemory = reclaimMemory;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : this);
