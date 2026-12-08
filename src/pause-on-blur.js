// pause-on-blur.reconciled967b.js — Task 956 + Task 967A/B serialized audio/video & autoplay unlock.
// Gates preMainLoop + framework dynCall_vi intervals, serializes owned WebAudio suspend/resume
// across both native promises AND statechange event barriers so Unity WEBAudio's 2p + D
// onstatechange offset bug can never fire, tracks detached HTMLMediaElements (<audio> & <video>)
// with proper attribute/load/ended lifecycle cleanup, and unlocks WebAudio on keydown/pointerdown/mousedown.
// ?nopause=1 disables automatic pause triggers; manual controls remain available.
(function () {
  "use strict";

  if (window.__ssPauseInstalled) return;
  window.__ssPauseInstalled = true;

  let NOPAUSE = false;
  try {
    NOPAUSE = new URLSearchParams(window.location.search).get("nopause") === "1";
  } catch (_) {}
  if (NOPAUSE) {
    try { console.log("[ss-pause] nopause=1 auto-pause off"); } catch (_) {}
  }

  let paused = false;
  let engineTicks = 0;
  let gateModule = null;
  let gateFn = null;
  let inInternalMediaPause = false;
  const gateRecords = new WeakMap();
  const audioRecords = new Set();
  const knownMedia = new Set();
  const pausedMedia = new Set();
  const autoplayBlockedMedia = new Set();
  const mediaObserved = new WeakSet();
  const deferredMediaWaiters = new WeakMap();
  const mediaPlayGen = new WeakMap();

  // Chrome 128+ W3C Pointer Lock 2.0 returns a Promise from Element.prototype.requestPointerLock;
  // Unity's _emscripten_request_pointerlock defers target.requestPointerLock() to the next input
  // event (including keydown) without a .catch(), causing unhandled WrongDocumentError/SecurityError
  // rejections on keyboard play. Suppress only unhandled rejections while preserving return value.
  try {
    if (
      typeof Element !== "undefined" &&
      Element.prototype &&
      typeof Element.prototype.requestPointerLock === "function" &&
      !Element.prototype.requestPointerLock.__ssSafeWrapped
    ) {
      const rawRequestPointerLock = Element.prototype.requestPointerLock;
      const safeRequestPointerLock = function () {
        const ret = rawRequestPointerLock.apply(this, arguments);
        if (ret && typeof ret.catch === "function") ret.catch(function () {});
        return ret;
      };
      safeRequestPointerLock.__ssSafeWrapped = true;
      Element.prototype.requestPointerLock = safeRequestPointerLock;
    }
  } catch (_) {}

  const mod = function () {
    return (window.unityInstance && window.unityInstance.Module) || window.Module;
  };

  // --- Serialized WebAudio ownership & gesture unlock ----------------------
  function settlePausedResumeWaiter(rec, err) {
    const waiter = rec.pausedResumeWaiter;
    if (!waiter) return;
    rec.pausedResumeWaiter = null;
    if (err) waiter.reject(err);
    else waiter.resolve();
  }

  function getOrCreatePausedResumePromise(rec) {
    if (!rec.pausedResumeWaiter) {
      let resolveFn, rejectFn;
      const p = new Promise(function (resolve, reject) {
        resolveFn = resolve;
        rejectFn = reject;
      });
      p.catch(function () {});
      rec.pausedResumeWaiter = { promise: p, resolve: resolveFn, reject: rejectFn };
    }
    return rec.pausedResumeWaiter.promise;
  }

  function queueOwnedAudio(rec, target) {
    const generation = ++rec.audioGeneration;
    rec.ownedSuspend = true;

    const operation = rec.audioTail.then(async function () {
      if (generation !== rec.audioGeneration) return;

      const ctx = rec.ctx;
      if (ctx.state === "closed") {
        audioRecords.delete(rec);
        const closedErr = new DOMException("AudioContext closed", "InvalidStateError");
        settlePausedResumeWaiter(rec, closedErr);
        throw closedErr;
      }

      if (ctx.state !== target) {
        let listener;
        const changed = new Promise(function (resolve, reject) {
          listener = function () {
            if (ctx.state === "closed") {
              reject(new DOMException("AudioContext closed", "InvalidStateError"));
            } else if (ctx.state === target) {
              resolve();
            }
          };
          ctx.addEventListener("statechange", listener);
        });

        try {
          await Promise.all([
            changed,
            target === "running" ? rec.rawResume() : rec.rawSuspend(),
          ]);
        } finally {
          ctx.removeEventListener("statechange", listener);
        }
      }

      if (generation === rec.audioGeneration && target === "running" && !paused) {
        rec.ownedSuspend = false;
        settlePausedResumeWaiter(rec, null);
      }
    });

    rec.audioPending = operation;
    rec.audioTail = operation.catch(function (error) {
      if (rec.ctx && rec.ctx.state === "closed") {
        settlePausedResumeWaiter(rec, error);
      }
    });
    return operation;
  }

  function instrumentAudioContext(ctx) {
    if (!ctx || typeof ctx.suspend !== "function" || typeof ctx.resume !== "function") return ctx;
    const rawSuspend = ctx.suspend.bind(ctx);
    const rawResume = ctx.resume.bind(ctx);
    const rec = {
      ctx: ctx,
      rawSuspend: rawSuspend,
      rawResume: rawResume,
      unityOnStateChange: typeof ctx.onstatechange === "function" ? ctx.onstatechange : null,
      ownedSuspend: false,
      sawRunning: ctx.state === "running",
      audioGeneration: 0,
      audioTail: Promise.resolve(),
      audioPending: Promise.resolve(),
      pausedResumeWaiter: null,
    };

    try {
      Object.defineProperty(ctx, "onstatechange", {
        configurable: true,
        enumerable: true,
        get: function () {
          return rec.unityOnStateChange;
        },
        set: function (fn) {
          rec.unityOnStateChange = typeof fn === "function" ? fn : null;
        },
      });

      ctx.addEventListener("statechange", function (ev) {
        const state = ctx.state;
        if (state === "closed") {
          audioRecords.delete(rec);
          settlePausedResumeWaiter(rec, new DOMException("AudioContext closed", "InvalidStateError"));
        }
        if (rec.ownedSuspend) return;

        if (rec.unityOnStateChange) {
          rec.unityOnStateChange.call(ctx, ev);
        }

        if (state === "running") {
          rec.sawRunning = true;
          settlePausedResumeWaiter(rec, null);
          if (paused) queueOwnedAudio(rec, "suspended");
        }
      });

      ctx.resume = function () {
        if (paused) return getOrCreatePausedResumePromise(rec);
        return rec.ownedSuspend ? rec.audioPending : rawResume();
      };
    } catch (_) {}

    audioRecords.add(rec);
    return ctx;
  }

  function wrapAudioContextConstructor(name) {
    const RawCtor = window[name];
    if (typeof RawCtor !== "function" || RawCtor.__ssPauseWrapped) return;
    const Wrapped = function () {
      const instance = Reflect.construct(RawCtor, arguments, new.target || RawCtor);
      return instrumentAudioContext(instance);
    };
    Wrapped.prototype = RawCtor.prototype;
    try { Object.setPrototypeOf(Wrapped, RawCtor); } catch (_) {}
    Wrapped.__ssPauseWrapped = true;
    window[name] = Wrapped;
  }

  wrapAudioContextConstructor("AudioContext");
  wrapAudioContextConstructor("webkitAudioContext");

  // --- Detached HTMLMediaElement (<audio> & <video>) tracking --------------
  const RawMediaProto = typeof HTMLMediaElement !== "undefined" ? HTMLMediaElement.prototype : null;
  const rawMediaPlay = RawMediaProto && typeof RawMediaProto.play === "function" ? RawMediaProto.play : null;
  const rawMediaPause = RawMediaProto && typeof RawMediaProto.pause === "function" ? RawMediaProto.pause : null;
  const rawMediaLoad = RawMediaProto && typeof RawMediaProto.load === "function" ? RawMediaProto.load : null;

  function cancelDeferredMediaPlay(el) {
    const w = deferredMediaWaiters.get(el);
    if (!w) return;
    deferredMediaWaiters.delete(el);
    w.reject(new DOMException("The play() request was interrupted", "AbortError"));
  }

  function bumpMediaGen(el) {
    if (!el || (typeof el !== "object" && typeof el !== "function")) return 0;
    const next = (mediaPlayGen.get(el) || 0) + 1;
    mediaPlayGen.set(el, next);
    return next;
  }

  function forgetMedia(el) {
    bumpMediaGen(el);
    knownMedia.delete(el);
    pausedMedia.delete(el);
    autoplayBlockedMedia.delete(el);
    cancelDeferredMediaPlay(el);
  }

  function hasMediaSource(el) {
    if (!el) return false;
    if (el.srcObject) return true;
    const src = el.getAttribute("src");
    if (src !== null) return src.trim() !== "";
    if (el.currentSrc) return true;
    try {
      const sources = el.querySelectorAll("source[src]");
      for (let i = 0; i < sources.length; i++) {
        const s = sources[i].getAttribute("src");
        if (s && s.trim() !== "") return true;
      }
    } catch (_) {}
    return false;
  }

  function snapshotMediaSource(el) {
    if (!el || !hasMediaSource(el)) return null;
    const attr = el.getAttribute("src");
    let firstChildSrc = null;
    if (attr === null && !el.srcObject) {
      try {
        const s = el.querySelector("source[src]");
        if (s) firstChildSrc = s.getAttribute("src");
      } catch (_) {}
    }
    return {
      srcObject: el.srcObject || null,
      attrSrc: attr,
      childSrc: firstChildSrc,
      currentSrc: el.currentSrc || "",
    };
  }

  function matchesMediaSource(el, snap) {
    if (!snap || !el || !hasMediaSource(el)) return false;
    if (snap.srcObject || el.srcObject) return el.srcObject === snap.srcObject;
    const attr = el.getAttribute("src");
    if (snap.attrSrc !== null || attr !== null) return attr === snap.attrSrc;
    if (snap.childSrc !== null) {
      try {
        const s = el.querySelector("source[src]");
        return Boolean(s && s.getAttribute("src") === snap.childSrc);
      } catch (_) {
        return false;
      }
    }
    return Boolean(el.currentSrc && el.currentSrc === snap.currentSrc);
  }

  function rememberMedia(el) {
    knownMedia.add(el);
    if (mediaObserved.has(el)) return;
    mediaObserved.add(el);
    el.addEventListener("ended", function () {
      if (el.ended) forgetMedia(el);
    });
    el.addEventListener("error", function () {
      if (el.error) forgetMedia(el);
    });
  }

  function getOrCreateDeferredMediaPromise(el) {
    let w = deferredMediaWaiters.get(el);
    if (!w) {
      let resolveFn, rejectFn;
      const p = new Promise(function (resolve, reject) {
        resolveFn = resolve;
        rejectFn = reject;
      });
      p.catch(function () {});
      w = { promise: p, resolve: resolveFn, reject: rejectFn };
      deferredMediaWaiters.set(el, w);
    }
    return w.promise;
  }

  function observeMediaPlayAttempt(el, p, gen, snap, waiter) {
    if (!p || typeof p.then !== "function") {
      if (waiter) waiter.resolve();
      return;
    }
    p.then(
      function () {
        if ((mediaPlayGen.get(el) || 0) === gen) {
          autoplayBlockedMedia.delete(el);
          if (paused && !el.ended && matchesMediaSource(el, snap)) {
            rememberMedia(el);
            pausedMedia.add(el);
            if (rawMediaPause) {
              inInternalMediaPause = true;
              try { rawMediaPause.call(el); } catch (_) {}
              inInternalMediaPause = false;
            }
          }
        }
        if (waiter) waiter.resolve();
      },
      function (err) {
        const currentAttempt = (mediaPlayGen.get(el) || 0) === gen;
        if (currentAttempt && el.error) {
          forgetMedia(el);
        } else if (currentAttempt && err && err.name === "NotAllowedError" &&
                   !el.ended && matchesMediaSource(el, snap)) {
          rememberMedia(el);
          if (paused) {
            autoplayBlockedMedia.delete(el);
            pausedMedia.add(el);
          } else {
            autoplayBlockedMedia.add(el);
          }
        }
        if (waiter) waiter.reject(err);
      }
    );
  }

  if (RawMediaProto && rawMediaPlay && rawMediaPause && !RawMediaProto.__ssPauseMediaWrapped) {
    try {
      Object.defineProperty(RawMediaProto, "__ssPauseMediaWrapped", { value: true });
      RawMediaProto.play = function () {
        const self = this;
        rememberMedia(self);
        const gen = bumpMediaGen(self);
        const snap = snapshotMediaSource(self);
        if (paused) {
          autoplayBlockedMedia.delete(self);
          pausedMedia.add(self);
          inInternalMediaPause = true;
          try { rawMediaPause.call(self); } catch (_) {}
          inInternalMediaPause = false;
          return getOrCreateDeferredMediaPromise(self);
        }
        const p = rawMediaPlay.apply(self, arguments);
        observeMediaPlayAttempt(self, p, gen, snap, null);
        return p;
      };
      RawMediaProto.pause = function () {
        if (!inInternalMediaPause) {
          forgetMedia(this);
        }
        return rawMediaPause.apply(this, arguments);
      };
      if (rawMediaLoad) {
        RawMediaProto.load = function () {
          forgetMedia(this);
          return rawMediaLoad.apply(this, arguments);
        };
      }
      const rawSrcDesc = Object.getOwnPropertyDescriptor(RawMediaProto, "src");
      if (rawSrcDesc && typeof rawSrcDesc.set === "function" && typeof rawSrcDesc.get === "function") {
        Object.defineProperty(RawMediaProto, "src", {
          configurable: rawSrcDesc.configurable !== false,
          enumerable: rawSrcDesc.enumerable !== false,
          get: rawSrcDesc.get,
          set: function (val) {
            forgetMedia(this);
            return rawSrcDesc.set.call(this, val);
          },
        });
      }
      const rawSrcObjDesc = Object.getOwnPropertyDescriptor(RawMediaProto, "srcObject");
      if (rawSrcObjDesc && typeof rawSrcObjDesc.set === "function" && typeof rawSrcObjDesc.get === "function") {
        Object.defineProperty(RawMediaProto, "srcObject", {
          configurable: rawSrcObjDesc.configurable !== false,
          enumerable: rawSrcObjDesc.enumerable !== false,
          get: rawSrcObjDesc.get,
          set: function (val) {
            forgetMedia(this);
            return rawSrcObjDesc.set.call(this, val);
          },
        });
      }
      if (typeof Element !== "undefined" && Element.prototype) {
        const rawRemoveAttr = Element.prototype.removeAttribute;
        if (typeof rawRemoveAttr === "function" && !rawRemoveAttr.__ssMediaSrcWrapped) {
          const wrappedRemoveAttr = function (name) {
            if (
              this instanceof HTMLMediaElement &&
              typeof name === "string" &&
              name.toLowerCase() === "src"
            ) {
              forgetMedia(this);
            }
            return rawRemoveAttr.apply(this, arguments);
          };
          wrappedRemoveAttr.__ssMediaSrcWrapped = true;
          Element.prototype.removeAttribute = wrappedRemoveAttr;
        }
        const rawSetAttr = Element.prototype.setAttribute;
        if (typeof rawSetAttr === "function" && !rawSetAttr.__ssMediaSrcWrapped) {
          const wrappedSetAttr = function (name) {
            if (
              this instanceof HTMLMediaElement &&
              typeof name === "string" &&
              name.toLowerCase() === "src"
            ) {
              forgetMedia(this);
            }
            return rawSetAttr.apply(this, arguments);
          };
          wrappedSetAttr.__ssMediaSrcWrapped = true;
          Element.prototype.setAttribute = wrappedSetAttr;
        }
      }
      const rawRateDesc = Object.getOwnPropertyDescriptor(RawMediaProto, "playbackRate");
      if (rawRateDesc && typeof rawRateDesc.set === "function" && typeof rawRateDesc.get === "function") {
        Object.defineProperty(RawMediaProto, "playbackRate", {
          configurable: rawRateDesc.configurable !== false,
          enumerable: rawRateDesc.enumerable !== false,
          get: rawRateDesc.get,
          set: function (val) {
            const n = Number(val);
            if (!Number.isFinite(n)) return;
            let clamped = n;
            if (clamped < 0) clamped = 0;
            else if (clamped > 0 && clamped < 0.0625) clamped = 0.0625;
            else if (clamped > 16) clamped = 16;
            try {
              rawRateDesc.set.call(this, clamped);
            } catch (_) {}
          },
        });
      }
    } catch (_) {}
  }

  if (typeof document !== "undefined" && typeof HTMLMediaElement !== "undefined") {
    document.addEventListener("play", function (ev) {
      const el = ev && ev.target;
      if (!(el instanceof HTMLMediaElement) || el.ended) return;
      rememberMedia(el);
      if (paused && rawMediaPause && !el.paused) {
        pausedMedia.add(el);
        inInternalMediaPause = true;
        try { rawMediaPause.call(el); } catch (_) {}
        inInternalMediaPause = false;
      }
    }, true);
  }

  function pauseAudioAndMedia() {
    audioRecords.forEach(function (rec) {
      if (rec.ownedSuspend || (rec.sawRunning && rec.ctx.state === "running")) {
        queueOwnedAudio(rec, "suspended");
      }
    });
    if (autoplayBlockedMedia.size > 0) {
      const blocked = Array.from(autoplayBlockedMedia);
      autoplayBlockedMedia.clear();
      for (let i = 0; i < blocked.length; i++) {
        const el = blocked[i];
        if (!el || el.ended || !hasMediaSource(el)) {
          forgetMedia(el);
        } else {
          rememberMedia(el);
          pausedMedia.add(el);
        }
      }
    }
    if (rawMediaPause) {
      inInternalMediaPause = true;
      try {
        knownMedia.forEach(function (el) {
          if (!el || el.ended || !hasMediaSource(el)) {
            forgetMedia(el);
            return;
          }
          if (!el.paused) {
            pausedMedia.add(el);
            try { rawMediaPause.call(el); } catch (_) {}
          }
        });
      } finally {
        inInternalMediaPause = false;
      }
    }
  }

  function resumeAudioAndMedia() {
    audioRecords.forEach(function (rec) {
      if (rec.ownedSuspend) {
        queueOwnedAudio(rec, "running");
      } else if (rec.pausedResumeWaiter) {
        const w = rec.pausedResumeWaiter;
        rec.pausedResumeWaiter = null;
        if (rec.ctx.state === "running") {
          w.resolve();
        } else if (rec.ctx.state === "closed") {
          w.reject(new DOMException("AudioContext closed", "InvalidStateError"));
        } else if (rec.ctx.state === "suspended" || rec.ctx.state === "interrupted") {
          try {
            rec.rawResume().then(w.resolve, w.reject);
          } catch (err) {
            w.reject(err);
          }
        }
      }
    });
    if (rawMediaPlay && pausedMedia.size > 0) {
      const list = Array.from(pausedMedia);
      pausedMedia.clear();
      for (let i = 0; i < list.length; i++) {
        const el = list[i];
        if (!el || el.ended || !hasMediaSource(el)) {
          forgetMedia(el);
          continue;
        }
        if (!paused && el.paused) {
          const w = deferredMediaWaiters.get(el);
          if (w) deferredMediaWaiters.delete(el);
          const gen = bumpMediaGen(el);
          const snap = snapshotMediaSource(el);
          try {
            const p = rawMediaPlay.call(el);
            observeMediaPlayAttempt(el, p, gen, snap, w || null);
          } catch (err) {
            if (w) w.reject(err);
          }
        }
      }
    }
  }

  function unlockAudioOnGesture() {
    if (paused) return;
    audioRecords.forEach(function (rec) {
      if ((rec.ctx.state === "suspended" || rec.ctx.state === "interrupted") && !rec.ownedSuspend) {
        try { rec.rawResume().catch(function () {}); } catch (_) {}
      }
    });
    if (rawMediaPlay && autoplayBlockedMedia.size > 0) {
      const blocked = Array.from(autoplayBlockedMedia);
      autoplayBlockedMedia.clear();
      for (let i = 0; i < blocked.length; i++) {
        const el = blocked[i];
        if (!el || el.ended || !hasMediaSource(el)) {
          forgetMedia(el);
          continue;
        }
        if (el.paused) {
          rememberMedia(el);
          const gen = bumpMediaGen(el);
          const snap = snapshotMediaSource(el);
          try {
            const rp = rawMediaPlay.call(el);
            observeMediaPlayAttempt(el, rp, gen, snap, null);
          } catch (_) {}
        }
      }
    }
  }
  window.addEventListener("pointerdown", unlockAudioOnGesture, true);
  window.addEventListener("mousedown", unlockAudioOnGesture, true);
  window.addEventListener("touchstart", unlockAudioOnGesture, true);
  window.addEventListener("keydown", unlockAudioOnGesture, true);

  // --- Engine tick & main-loop gate ----------------------------------------
  const rawSetInterval = window.setInterval;
  window.setInterval = function (fn, ms) {
    let engineInterval = false;
    try {
      engineInterval = typeof fn === "function" && String(fn).indexOf("dynCall_vi") !== -1;
    } catch (_) {}

    if (engineInterval) {
      engineTicks++;
      const inner = fn;
      fn = function () {
        if (paused) return;
        return inner.apply(this, arguments);
      };
    }
    const args = [fn, ms].concat(Array.prototype.slice.call(arguments, 2));
    return rawSetInterval.apply(window, args);
  };

  const css = document.createElement("style");
  css.textContent = `
#ss-pause-veil{
  position:fixed;inset:0;z-index:200000;display:none;flex-direction:column;
  align-items:center;justify-content:center;gap:8px;
  background:rgba(11,13,17,.84);
  color:#e6edf3;text-align:center;user-select:none;cursor:pointer;
  font-family:ui-monospace,"Cascadia Code","JetBrains Mono",Consolas,monospace;
}
#ss-pause-veil.ss-on{display:flex}
#ss-pause-veil b{
  display:block;font:600 22px/1.2 ui-monospace,"Cascadia Code","JetBrains Mono",Consolas,monospace;
  letter-spacing:.18em;text-indent:.18em;text-transform:uppercase;color:#58d5c9;
}
#ss-pause-veil span{
  display:block;font:12px/1.4 ui-monospace,"Cascadia Code","JetBrains Mono",Consolas,monospace;
  color:#8b949e;
}`;
  (document.head || document.documentElement).appendChild(css);

  const veil = document.createElement("div");
  veil.id = "ss-pause-veil";
  const big = document.createElement("b");
  big.textContent = "PAUSED";
  const hint = document.createElement("span");
  hint.textContent = "click to resume";
  veil.appendChild(big);
  veil.appendChild(hint);
  function onVeilResume() {
    try { window.focus(); } catch (_) {}
    resumeNow();
  }
  veil.addEventListener("pointerdown", onVeilResume);
  veil.addEventListener("mousedown", onVeilResume);
  veil.addEventListener("click", onVeilResume);

  function attach() {
    if (document.body && !veil.isConnected) document.body.appendChild(veil);
  }
  if (document.body) attach();
  else document.addEventListener("DOMContentLoaded", attach, { once: true });

  function arm(module) {
    if (!module || (typeof module !== "object" && typeof module !== "function")) return false;

    const existing = gateRecords.get(module);
    if (existing && module.preMainLoop === existing.fn) {
      gateModule = module;
      gateFn = existing.fn;
      return true;
    }

    const prev = typeof module.preMainLoop === "function" ? module.preMainLoop : null;
    const nextGate = function () {
      if (paused) return false;
      return prev ? prev.apply(this, arguments) : true;
    };

    try {
      module.preMainLoop = nextGate;
      if (module.preMainLoop !== nextGate) return false;
    } catch (_) {
      return false;
    }

    gateRecords.set(module, { fn: nextGate, prev: prev });
    gateModule = module;
    gateFn = nextGate;
    try { module.__ssPauseGate = true; } catch (_) {}
    return true;
  }

  function pause() {
    paused = true;
    arm(mod());
    pauseAudioAndMedia();
    veil.classList.add("ss-on");
  }

  function resumeNow() {
    arm(mod());
    paused = false;
    resumeAudioAndMedia();
    veil.classList.remove("ss-on");
  }

  const away = function () {
    return document.hidden ||
      (typeof document.hasFocus === "function" && !document.hasFocus());
  };

  // A late Module must be armed even if the first blur occurred before boot.
  // Rechecking identity also repairs a later preMainLoop replacement.
  rawSetInterval.call(window, function () {
    try {
      const module = mod();
      if (module && (module !== gateModule || module.preMainLoop !== gateFn)) arm(module);
    } catch (_) {}
  }, 100);

  window.addEventListener("blur", function () {
    if (!NOPAUSE) pause();
  });
  window.addEventListener("focus", function () {
    if (!away()) resumeNow();
  });
  document.addEventListener("visibilitychange", function () {
    if (away()) {
      if (!NOPAUSE) pause();
    } else {
      resumeNow();
    }
  });

  function startup() {
    arm(mod());
    if (!NOPAUSE) {
      if (away()) pause();
      else resumeNow();
    }
  }

  startup();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startup, { once: true });
  }

  window.__ssPause = {
    pause: pause,
    resume: resumeNow,
    state: function () {
      const module = mod();
      const record = module && gateRecords.get(module);
      const armed = Boolean(record && module.preMainLoop === record.fn);
      let primaryAudio = null;
      audioRecords.forEach(function (rec) {
        if (!primaryAudio) primaryAudio = rec;
      });
      return {
        paused: paused,
        hasModule: Boolean(module),
        gateArmed: armed,
        engineTicksWrapped: engineTicks,
        nopause: NOPAUSE,
        gateSays: armed ? (paused ? false : (record.prev ? null : true)) : null,
        audioContexts: audioRecords.size,
        audioState: primaryAudio ? primaryAudio.ctx.state : null,
        ownedAudioSuspend: Boolean(primaryAudio && primaryAudio.ownedSuspend),
        sawAudioRunning: Boolean(primaryAudio && primaryAudio.sawRunning),
        knownMediaCount: knownMedia.size,
        pausedMediaCount: pausedMedia.size,
        autoplayBlockedMediaCount: autoplayBlockedMedia.size,
      };
    },
  };
})();
