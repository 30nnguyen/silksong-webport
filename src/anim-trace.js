// anim-trace.reconciled956.js — Task 956.
(function () {
  "use strict";

  if (window.__ssAnimTraceInstalled) return;
  window.__ssAnimTraceInstalled = true;

  const KEY = "ss_animtrace_v1";
  const RING = 5000;
  const FRAME_RING = 600;
  const MAX_TEXT = 1024;

  function now() { return Math.round(performance.now()); }

  const orig = {
    log: console.log.bind(console),
    info: (console.info || console.log).bind(console),
    warn: (console.warn || console.log).bind(console),
    error: (console.error || console.log).bind(console),
    debug: (console.debug || console.log).bind(console),
  };

  const ring = [];
  const markers = [];
  const frames = [];

  const DROP = [
    /FMOD returns error code \d+/,
    /Cannot create FMOD::Sound instance/,
    /Trying to get length of sound which is not loaded yet/,
    /SendMessage:\s.*not found/i,
  ];

  // Build a bounded preview without invoking toJSON, property getters, or
  // JSON.stringify on an arbitrary object graph.
  function argToText(value) {
    const seen = new WeakSet();
    let out = "";
    let remaining = MAX_TEXT;
    let budget = 64;
    let truncated = false;

    function append(s) {
      const take = Math.min(s.length, remaining);
      if (take) {
        out += s.slice(0, take);
        remaining -= take;
      }
      if (take < s.length) truncated = true;
    }

    function stringValue(s, quoted) {
      const short = s.slice(0, remaining);
      if (short.length < s.length) truncated = true;
      append(quoted ? JSON.stringify(short) : short);
    }

    function visit(v, depth, quoted) {
      if (remaining <= 0) {
        truncated = true;
        return;
      }
      if (--budget < 0) {
        append("[preview limit]");
        truncated = true;
        return;
      }

      if (v === null) return append("null");

      const type = typeof v;
      if (type === "string") return stringValue(v, quoted);
      if (type === "undefined") return append("undefined");
      if (type === "number" || type === "boolean") return append(String(v));
      if (type === "bigint") return append("[BigInt]");
      if (type === "symbol") return append("[Symbol]");
      if (type === "function") return append("[Function]");

      if (v instanceof Error) {
        const stackDesc = Object.getOwnPropertyDescriptor(v, "stack");
        const nameDesc = Object.getOwnPropertyDescriptor(v, "name");
        const msgDesc = Object.getOwnPropertyDescriptor(v, "message");
        const stackStr = stackDesc && "value" in stackDesc && typeof stackDesc.value === "string" ? stackDesc.value : "";
        const nameStr = nameDesc && "value" in nameDesc && typeof nameDesc.value === "string" ? nameDesc.value : "Error";
        const msgStr = msgDesc && "value" in msgDesc && typeof msgDesc.value === "string" ? msgDesc.value : "";
        const errorText = stackStr || (msgStr ? (nameStr + ": " + msgStr) : nameStr);
        return stringValue(errorText || "[Error]", false);
      }
      if (ArrayBuffer.isView(v)) {
        return append("[ArrayBufferView " + v.byteLength + " bytes]");
      }
      if (v instanceof ArrayBuffer) {
        return append("[ArrayBuffer " + v.byteLength + " bytes]");
      }
      if (seen.has(v)) return append("[Circular/seen]");
      if (depth >= 3) {
        append("[Object]");
        truncated = true;
        return;
      }
      seen.add(v);

      if (Array.isArray(v)) {
        append("[");
        const length = v.length;
        const count = Math.min(length, 12);
        for (let i = 0; i < count && remaining > 0; i++) {
          if (i) append(",");
          const descriptor = Object.getOwnPropertyDescriptor(v, String(i));
          if (!descriptor) append("<empty>");
          else if ("value" in descriptor) visit(descriptor.value, depth + 1, true);
          else append("[Accessor]");
        }
        if (length > count) {
          append(",…");
          truncated = true;
        }
        append("]");
        return;
      }

      append("{");
      let count = 0;
      let inspected = 0;
      for (const key in v) {
        if (++inspected > 24 || count >= 12 || remaining <= 0) {
          append(count ? ",…" : "…");
          truncated = true;
          break;
        }
        if (!Object.prototype.hasOwnProperty.call(v, key)) continue;
        if (count++) append(",");
        if (key.length > 80) truncated = true;
        append(JSON.stringify(key.slice(0, 80)));
        append(":");
        const descriptor = Object.getOwnPropertyDescriptor(v, key);
        if (!descriptor) append("[Unavailable]");
        else if ("value" in descriptor) visit(descriptor.value, depth + 1, true);
        else append("[Accessor]");
      }
      append("}");
    }

    try {
      visit(value, 0, false);
    } catch (_) {
      append("<unstringifiable>");
    }

    const suffix = "…[truncated]";
    return truncated ? out.slice(0, MAX_TEXT - suffix.length) + suffix : out;
  }

  let inPush = false;
  function push(level, args) {
    if (inPush) return;
    inPush = true;
    try {
      pushInner(level, args);
    } finally {
      inPush = false;
    }
  }

  function pushInner(level, args) {
    let text = "";
    let truncated = false;
    try {
      const length = Math.max(0, Number(args && args.length) || 0);
      const count = Math.min(length, 16);
      for (let i = 0; i < count; i++) {
        const part = (i ? " " : "") + argToText(args[i]);
        const available = MAX_TEXT - text.length;
        if (part.length > available) {
          text += part.slice(0, Math.max(0, available));
          truncated = true;
          break;
        }
        text += part;
      }
      if (length > count) truncated = true;
    } catch (_) {
      text = "<unstringifiable>";
    }

    if (truncated) {
      const suffix = "…[truncated]";
      text = text.slice(0, MAX_TEXT - suffix.length) + suffix;
    }

    for (let i = 0; i < DROP.length; i++) {
      if (DROP[i].test(text)) return;
    }

    const t = now();
    const prev = ring[ring.length - 1];
    if (prev && prev.level === level && prev.text === text) {
      prev.count++;
      prev.lastT = t;
      return;
    }

    ring.push({ t: t, lastT: t, level: level, text: text, count: 1 });
    if (ring.length > RING) ring.shift();
  }

  ["log", "info", "warn", "error", "debug"].forEach(function (level) {
    console[level] = function () {
      try { push(level, arguments); } catch (_) {}
      return orig[level].apply(console, arguments);
    };
  });

  window.addEventListener("error", function (e) {
    const message = (e && (e.message || (e.error && (e.error.stack || e.error.message)))) || "error";
    const where = e && e.filename
      ? " @" + String(e.filename).slice(0, 256) + ":" + e.lineno
      : "";
    push("uncaught", [argToText(message) + where]);
  });

  window.addEventListener("unhandledrejection", function (e) {
    const reason = e && e.reason;
    push("rejection", [reason]);
  });

  (function frameTick(prev) {
    const t = performance.now();
    if (prev != null) {
      frames.push({ t: Math.round(t), dt: Math.round((t - prev) * 100) / 100 });
      if (frames.length > FRAME_RING) frames.shift();
    }
    requestAnimationFrame(function () { frameTick(t); });
  })(null);

  function mark(label) {
    label = String(label == null ? "" : label).slice(0, 160);
    const marker = { t: now(), label: label };
    markers.push(marker);
    while (markers.length > 200) markers.shift();
    push("MARK", ["===== " + label + " ====="]);
    mirror();
    orig.log("[anim-trace] MARK " + label + " @" + marker.t + "ms");
  }

  function mirror() {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        startedAtIso: new Date().toISOString(),
        markers: markers,
        ring: ring.slice(-1500),
        frames: frames.slice(-FRAME_RING),
      }));
    } catch (_) {}
  }

  function fmtRow(row) {
    const span = row.count > 1
      ? "  x" + row.count + " (" + row.t + "→" + row.lastT + "ms)"
      : "  (" + row.t + "ms)";
    return "  [" + row.level + "]" + span + "  " + row.text;
  }

  function frameStatsBetween(t0, t1) {
    const segment = frames.filter(function (frame) {
      return frame.t >= t0 && frame.t <= t1;
    });
    if (!segment.length) return "  (no frame samples in window)";

    let max = 0;
    let sum = 0;
    segment.forEach(function (frame) {
      max = Math.max(max, frame.dt);
      sum += frame.dt;
    });

    return "  frames=" + segment.length +
      " avgDt=" + (Math.round((sum / segment.length) * 100) / 100) +
      "ms maxDt=" + max + "ms" +
      (max > 50 ? "  <-- STALL SPIKE" : "  (steady)");
  }

  function buildReport() {
    const lines = [];
    lines.push("=== SILKSONG BIND-ANIM TRACE ===");
    lines.push("built   : " + new Date().toISOString());
    lines.push("markers : " + markers.length + "   consoleRows: " + ring.length +
      "   frameSamples: " + frames.length);
    lines.push("");
    lines.push("MARKERS:");

    if (!markers.length) {
      lines.push("  (none — use __ssAnimTrace.mark(label) to bracket a window)");
    }
    markers.forEach(function (marker) {
      lines.push("  +" + marker.t + "ms  " + marker.label);
    });
    lines.push("");

    if (markers.length >= 2) {
      lines.push("WINDOW ANALYSIS (between consecutive markers):");
      for (let i = 0; i < markers.length - 1; i++) {
        const a = markers[i];
        const b = markers[i + 1];
        lines.push("  ── " + a.label + " → " + b.label +
          "  [" + a.t + "→" + b.t + "ms, " + (b.t - a.t) + "ms] ──");
        lines.push("  " + frameStatsBetween(a.t, b.t).trim());

        const inWindow = ring.filter(function (row) {
          return row.lastT >= a.t && row.t <= b.t;
        });

        if (!inWindow.length) {
          lines.push("    (no console output recorded in this window)");
        } else {
          inWindow.slice().sort(function (x, y) {
            return y.count - x.count;
          }).slice(0, 15).forEach(function (row) {
            lines.push("  " + fmtRow(row).trim());
          });
        }
        lines.push("");
      }
    }

    lines.push("FULL CONSOLE LOG (consecutive dups collapsed to xN):");
    ring.forEach(function (row) { lines.push(fmtRow(row)); });
    return lines.join("\n");
  }

  function download(name, text, type) {
    const blob = new Blob([text], { type: type });
    const anchor = document.createElement("a");
    const url = URL.createObjectURL(blob);
    try {
      anchor.href = url;
      anchor.download = name;
      (document.body || document.documentElement).appendChild(anchor);
      anchor.click();
    } finally {
      anchor.remove();
      setTimeout(function () {
        try { URL.revokeObjectURL(url); } catch (_) {}
      }, 60000);
    }
  }

  window.ssAnimReport = function () {
    const report = buildReport();
    orig.log(report);
    const stamp = "anim-" + now();
    download("silksong-" + stamp + ".txt", report, "text/plain");
    download(
      "silksong-" + stamp + ".json",
      JSON.stringify({ markers: markers, ring: ring, frames: frames }, null, 1),
      "application/json"
    );
    return "downloaded " + stamp + " (.txt + .json)";
  };

  window.ssAnimClear = function () {
    ring.length = 0;
    markers.length = 0;
    frames.length = 0;
    try { localStorage.removeItem(KEY); } catch (_) {}
    orig.log("[anim-trace] cleared");
  };

  function isDevtoolsEnabled() {
    return Boolean(window.SS_DEVTOOLS_ENABLED === true ||
      (typeof location !== "undefined" &&
        /[?&]devtools=1(?:&|$)/.test(location.search || "")));
  }

  function refuseDevtools(kind) {
    const notice = "devtools disabled (add ?devtools=1)";
    push(kind, ["REFUSED: " + notice]);
    mirror();
    orig.warn("[anim-trace] " + kind + " refused: " + notice);
    return notice;
  }

  function saveFlushing() {
    try {
      const module = (window.unityInstance && window.unityInstance.Module) || window.Module;
      const mount = module && module.__unityIdbfsMount && module.__unityIdbfsMount.mount;
      return Boolean(window.__ssSaveImporting > 0 ||
        (mount && (mount.idbPersistState || mount.syncing)));
    } catch (_) {
      return false;
    }
  }

  const NUDGE_HOSTS = ["Crest Get Shrine"];

  function nudge(event) {
    if (!isDevtoolsEnabled()) return refuseDevtools("NUDGE");

    event = event || "FINISHED";
    const instance = window.unityInstance;
    if (!instance || !instance.SendMessage) {
      orig.warn("[anim-trace] no unityInstance.SendMessage — cannot nudge");
      push("NUDGE", ["nudge FAILED: no SendMessage bridge"]);
      mirror();
      return "no SendMessage";
    }

    if (saveFlushing()) {
      push("NUDGE", ["nudge SKIPPED: save flushing, try again"]);
      mirror();
      return "save flushing — try again";
    }

    let sent = 0;
    NUDGE_HOSTS.forEach(function (host) {
      try {
        instance.SendMessage(host, "SendEvent", event);
        sent++;
      } catch (_) {}
    });

    push("NUDGE", ["SendEvent('" + event + "') broadcast to " +
      sent + "/" + NUDGE_HOSTS.length + " hosts"]);
    mirror();
    orig.log("[anim-trace] nudge SendEvent('" + event + "') -> " + sent + " hosts");
    return "nudged " + sent + " hosts with " + event;
  }

  window.ssNudge = nudge;

  const WIDOW_HOSTS = ["Spinner Boss"];
  const WIDOW_EVENTS = ["FINISHED", "BIND"];

  function widowNudge() {
    if (!isDevtoolsEnabled()) return refuseDevtools("WIDOW-NUDGE");

    const instance = window.unityInstance;
    if (!instance || !instance.SendMessage) {
      orig.warn("[anim-trace] no unityInstance.SendMessage — cannot widow-nudge");
      push("WIDOW-NUDGE", ["widow nudge FAILED: no SendMessage bridge"]);
      mirror();
      return "no SendMessage";
    }

    if (saveFlushing()) {
      push("WIDOW-NUDGE", ["widow nudge SKIPPED: save flushing, try again"]);
      mirror();
      return "save flushing — try again";
    }

    let sent = 0;
    WIDOW_EVENTS.forEach(function (event) {
      WIDOW_HOSTS.forEach(function (host) {
        try {
          instance.SendMessage(host, "SendEvent", event);
          sent++;
        } catch (_) {}
      });
    });

    push("WIDOW-NUDGE", ["SendEvent FINISHED-then-BIND to " + sent + "/" +
      (WIDOW_HOSTS.length * WIDOW_EVENTS.length) + " widow targets"]);
    mark("Widow recovery click (" + sent + " calls)");
    mirror();
    orig.log("[anim-trace] widow nudge FINISHED-then-BIND -> " + sent + " calls");
    return "widow nudged (" + sent + " calls)";
  }

  window.ssWidowNudge = widowNudge;

  const GMS_HOSTS = ["Death Sequence"];
  const GMS_EVENTS = ["FINISHED", "BIND"];

  function gmsNudge() {
    if (!isDevtoolsEnabled()) return refuseDevtools("GMS-NUDGE");

    const instance = window.unityInstance;
    if (!instance || !instance.SendMessage) {
      orig.warn("[anim-trace] no unityInstance.SendMessage — cannot gms-nudge");
      push("GMS-NUDGE", ["gms nudge FAILED: no SendMessage bridge"]);
      mirror();
      return "no SendMessage";
    }

    if (saveFlushing()) {
      push("GMS-NUDGE", ["gms nudge SKIPPED: save flushing, try again"]);
      mirror();
      return "save flushing — try again";
    }

    let sent = 0;
    GMS_EVENTS.forEach(function (event) {
      GMS_HOSTS.forEach(function (host) {
        try {
          instance.SendMessage(host, "SendEvent", event);
          sent++;
        } catch (_) {}
      });
    });

    push("GMS-NUDGE", ["SendEvent FINISHED-then-BIND to " + sent + "/" +
      (GMS_HOSTS.length * GMS_EVENTS.length) + " gms targets"]);
    mark("GMS recovery click (" + sent + " calls)");
    mirror();
    orig.log("[anim-trace] gms nudge FINISHED-then-BIND -> " + sent + " calls");
    return "gms nudged (" + sent + " calls)";
  }

  window.ssGmsNudge = gmsNudge;
  window.ssSpoolWatchdog = function () { return "off"; };

  const traceApi = {
    mark: mark,
    mirror: mirror,
    push: push,
    buildReport: buildReport,
    report: buildReport,
    downloadReport: window.ssAnimReport,
    clear: window.ssAnimClear,
    ring: ring,
    markers: markers,
    frames: frames,
    saveFlushing: saveFlushing,
    nudge: nudge,
    widowNudge: widowNudge,
    gmsNudge: gmsNudge,
  };

  if (window.__ssAnimTrace == null) {
    window.__ssAnimTrace = traceApi;
  } else if (typeof window.__ssAnimTrace === "object" ||
             typeof window.__ssAnimTrace === "function") {
    Object.keys(traceApi).forEach(function (key) {
      // Existing diagnostics retain their identity and unrelated fields.
      // Ceremony entry points always receive the live developer-tools gate.
      if (!(key in window.__ssAnimTrace) ||
          key === "nudge" || key === "widowNudge" || key === "gmsNudge") {
        window.__ssAnimTrace[key] = traceApi[key];
      }
    });
  }

  orig.log("[anim-trace] armed. Spool uses natural completion; automatic Spool nudges retired. " +
    "Console API: ssAnimReport() / ssAnimClear() / ssNudge('FINISHED') / " +
    "ssWidowNudge() / ssGmsNudge() / ssSpoolWatchdog(false). " +
    "Manual ceremony controls require ?devtools=1.");
})();
