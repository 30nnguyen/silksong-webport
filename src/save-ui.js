// save-ui.js — Unified Pharloom Settings, Save Slot Backup/Import, Offline Sync & Memory Panel.
(function () {
  "use strict";

  if (window.__ssSaveUiInstalled) return;
  window.__ssSaveUiInstalled = true;

  const devtoolsEnabled = Boolean(window.SS_DEVTOOLS_ENABLED === true ||
    (typeof location !== "undefined" && /[?&]devtools=1(?:&|$)/.test(location.search || "")));
  const forceOpen = Boolean(typeof location !== "undefined" &&
    /[?&]saveui=1(?:&|$)/.test(location.search || ""));

  const CSS = `
  #ss-save-panel{
    position:fixed;right:12px;bottom:44px;z-index:100000;width:320px;max-width:calc(100vw - 24px);
    box-sizing:border-box;max-height:calc(100vh - 60px);overflow:auto;
    font:12px/1.45 var(--ss-mono,ui-monospace,"Cascadia Code","JetBrains Mono",Consolas,monospace);
    font-variant-numeric:tabular-nums;color:var(--ss-text,#e6edf3);
    background:var(--ss-panel,rgba(15,18,24,.94));
    border:1px solid var(--ss-border,#262e3a);
    border-radius:8px;padding:14px;
    box-shadow:0 12px 32px rgba(0,0,0,.6);
    visibility:hidden;opacity:0;transform:translateY(6px);pointer-events:none;
    transition:opacity .16s ease,transform .16s ease;
  }
  #ss-save-panel.ss-show{visibility:visible;opacity:1;transform:none;pointer-events:auto}
  #ss-save-pill{
    position:fixed;right:12px;bottom:10px;z-index:100001;pointer-events:auto;
    display:inline-flex;align-items:center;gap:6px;
    background:var(--ss-panel,rgba(15,18,24,.92));color:var(--ss-text,#e6edf3);
    border:1px solid var(--ss-border,#262e3a);border-radius:6px;padding:4px 10px;
    font:11px/1.35 var(--ss-mono,ui-monospace,"Cascadia Code",Consolas,monospace);
    cursor:pointer;opacity:.46;transition:opacity .15s,border-color .15s,background .15s;
  }
  #ss-save-pill:hover,#ss-save-pill:focus-visible{
    opacity:.96;border-color:var(--ss-border-strong,rgba(88,213,201,.45));
    background:#151a22;outline:none;
  }
  #ss-save-panel .ss-head{
    display:flex;align-items:center;justify-content:space-between;gap:8px;
    padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid var(--ss-border,#262e3a);
  }
  #ss-save-panel h3{
    margin:0;font:600 12px/1.2 var(--ss-mono,ui-monospace,Consolas,monospace);
    letter-spacing:.1em;text-transform:uppercase;color:var(--ss-accent,#58d5c9);
  }
  #ss-save-panel .ss-close{
    width:24px;height:24px;padding:0;display:grid;place-items:center;flex:0 0 auto;
    border-radius:5px;border:1px solid var(--ss-border,#262e3a);
    background:transparent;color:var(--ss-muted,#8b949e);font-size:14px;line-height:1;
  }
  #ss-save-panel .ss-close:hover{
    color:var(--ss-text,#e6edf3);border-color:var(--ss-border-strong,rgba(88,213,201,.45));
    background:var(--ss-surface-hover,#1d2430);
  }
  #ss-save-panel .ss-thread{display:none}
  #ss-save-panel .ss-label{
    font:600 10px/1.2 var(--ss-mono,ui-monospace,Consolas,monospace);
    letter-spacing:.12em;text-transform:uppercase;color:var(--ss-muted,#8b949e);
    margin:12px 0 6px;
  }
  #ss-save-panel .ss-label:first-of-type{margin-top:0}
  #ss-save-panel .ss-row{display:flex;gap:6px;margin:6px 0;align-items:center}
  #ss-save-panel select,#ss-save-panel button{
    font:11.5px/1.35 var(--ss-mono,ui-monospace,Consolas,monospace);
    border-radius:6px;border:1px solid var(--ss-border,#262e3a);
    background:var(--ss-surface,#151a22);color:var(--ss-text,#e6edf3);padding:6px 9px;cursor:pointer;
    transition:background .12s,border-color .12s;
  }
  #ss-save-panel select{flex:1;min-width:0}
  #ss-save-panel select:focus,#ss-save-panel button:focus-visible{
    outline:none;border-color:var(--ss-accent,#58d5c9);
  }
  #ss-save-panel button:hover{
    background:var(--ss-surface-hover,#1d2430);border-color:#3a4556;
  }
  #ss-save-panel button:disabled{opacity:.42;cursor:not-allowed}
  #ss-save-panel .ss-icon{
    flex:0 0 auto;width:32px;padding:6px 0;text-align:center;color:var(--ss-muted,#8b949e);
  }
  #ss-save-panel .ss-icon:hover{color:var(--ss-accent,#58d5c9)}
  #ss-save-panel button.ss-primary{
    flex:1;color:var(--ss-text,#e6edf3);border-color:rgba(88,213,201,.45);
    background:rgba(88,213,201,.14);
  }
  #ss-save-panel button.ss-primary:hover{
    background:rgba(88,213,201,.24);border-color:var(--ss-accent,#58d5c9);
  }
  #ss-save-panel button.ss-ghost{flex:1}
  #ss-save-panel button.ss-fix{
    width:100%;margin-top:2px;color:var(--ss-text,#e6edf3);
    border-color:rgba(227,179,65,.45);background:rgba(227,179,65,.12);
  }
  #ss-save-panel button.ss-fix:hover{
    background:rgba(227,179,65,.22);border-color:var(--ss-warn,#e3b341);
  }
  #ss-save-panel button.ss-danger{
    flex:1;color:#ffaba8;border-color:rgba(248,81,73,.5);
    background:rgba(248,81,73,.14);
  }
  #ss-save-panel button.ss-danger:hover{
    color:#fff;background:rgba(248,81,73,.28);border-color:var(--ss-bad,#f85149);
  }
  #ss-save-panel button.ss-danger.ss-armed{
    color:#fff;background:rgba(248,81,73,.42);border-color:var(--ss-bad,#f85149);
  }
  #ss-save-panel .ss-footer{
    display:flex;gap:6px;margin-top:10px;padding-top:10px;
    border-top:1px solid var(--ss-border,#262e3a);
  }
  #ss-save-panel .ss-footer a,#ss-save-panel .ss-footer button{
    flex:1;text-align:center;text-decoration:none;box-sizing:border-box;
    font:11px/1.35 var(--ss-mono,ui-monospace,Consolas,monospace);
    border-radius:6px;border:1px solid var(--ss-border,#262e3a);
    background:var(--ss-surface,#151a22);color:var(--ss-muted,#8b949e);
    padding:5px 6px;cursor:pointer;white-space:nowrap;
    transition:background .12s,border-color .12s,color .12s;
  }
  #ss-save-panel .ss-footer a:hover,#ss-save-panel .ss-footer button:hover{
    color:var(--ss-text,#e6edf3);background:var(--ss-surface-hover,#1d2430);border-color:#3a4556;
  }
  #ss-save-panel .ss-footer a.ss-star-link{
    color:var(--ss-accent,#58d5c9);border-color:rgba(88,213,201,.4);
    background:rgba(88,213,201,.1);
  }
  #ss-save-panel .ss-footer a.ss-star-link:hover{
    color:#fff;border-color:var(--ss-accent,#58d5c9);background:rgba(88,213,201,.22);
  }
  #ss-save-panel .ss-hint{
    margin:5px 0 0;font-size:10.5px;line-height:1.4;color:var(--ss-muted,#8b949e);
  }
  #ss-save-panel .ss-card{
    background:#0f131a;border:1px solid var(--ss-border,#262e3a);
    border-radius:6px;padding:8px 10px;margin:6px 0;
  }
  #ss-save-panel .ss-stat{font-size:11px;color:var(--ss-text,#e6edf3);line-height:1.4}
  #ss-save-panel .ss-stat-sub{font-size:10px;color:var(--ss-muted,#8b949e);line-height:1.35;margin-top:2px}
  #ss-save-panel .ss-save-editor{
    display:block;width:100%;min-height:180px;max-height:34vh;resize:vertical;box-sizing:border-box;
    border:1px solid var(--ss-border,#262e3a);border-radius:6px;padding:8px;
    background:#0b0d11;color:var(--ss-text,#e6edf3);
    font:10px/1.4 var(--ss-mono,ui-monospace,Consolas,monospace);
    white-space:pre;tab-size:2;
  }
  #ss-save-panel .ss-save-editor:focus{outline:none;border-color:var(--ss-accent,#58d5c9)}
  #ss-drop{
    margin-top:6px;border:1px dashed #323c4c;border-radius:6px;padding:9px 8px;
    text-align:center;color:var(--ss-muted,#8b949e);font-size:11px;
    background:#0f131a;transition:background .14s,border-color .14s,color .14s;
  }
  #ss-drop.ss-hot{border-color:var(--ss-accent,#58d5c9);background:rgba(88,213,201,.12);color:var(--ss-text,#e6edf3)}
  #ss-drop.ss-disabled{opacity:.42;pointer-events:none}
  #ss-save-msg{
    margin-top:10px;font-size:10.5px;line-height:1.45;white-space:pre-wrap;
    max-height:100px;overflow:auto;color:var(--ss-muted,#8b949e);
    border-top:1px solid var(--ss-border,#262e3a);padding-top:8px;
  }
  #ss-save-msg:empty{display:none}
  #ss-save-msg .ok{color:var(--ss-ok,#3fb950)}
  #ss-save-msg .err{color:var(--ss-bad,#f85149)}
  #ss-save-msg .warn{color:var(--ss-warn,#e3b341)}
  #ss-save-msg::-webkit-scrollbar,#ss-save-panel::-webkit-scrollbar{width:5px}
  #ss-save-msg::-webkit-scrollbar-thumb,#ss-save-panel::-webkit-scrollbar-thumb{
    background:#2c3544;border-radius:3px;
  }
  `;

  function el(tag, attrs, kids) {
    const node = document.createElement(tag);
    if (tag === "button") node.type = "button";
    if (attrs) {
      for (const key in attrs) {
        if (key === "class") node.className = attrs[key];
        else if (key === "text") node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      }
    }
    (kids || []).forEach(function (child) { node.appendChild(child); });
    return node;
  }

  function fmtBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 MB";
    if (bytes >= 1073741824) return (bytes / 1073741824).toFixed(2) + " GB";
    return (bytes / 1048576).toFixed(1) + " MB";
  }

  let msgEl;
  let importBusy = false;
  let updateImportControls = function () {};

  function setImportBusy(busy) {
    importBusy = busy;
    updateImportControls();
  }

  function msg(text, cls) {
    if (!msgEl) return;
    msgEl.appendChild(el("div", { class: cls || "", text: text }));
    while (msgEl.childElementCount > 120) msgEl.firstElementChild.remove();
    msgEl.scrollTop = msgEl.scrollHeight;
    console.log("[save-ui] " + text);
  }

  function ssReady() {
    return Boolean(window.ssSave && typeof window.ssSave.import === "function");
  }

  function refreshSlots(select) {
    const selected = select.value;
    select.innerHTML = "";
    if (!ssReady()) {
      select.appendChild(el("option", { value: "user1.dat", text: "Slot 1 — user1.dat" }));
      return;
    }

    let slots = [];
    try { slots = window.ssSave.list() || []; } catch (_) {}

    const names = ["user1.dat", "user2.dat", "user3.dat", "user4.dat"];
    const existing = new Set();
    slots.forEach(function (path) {
      const name = String(path).replace(/\\/g, "/").split("/").pop();
      const base = name.replace(/(_[\d.]+)?\.dat$/i, ".dat").toLowerCase();
      if (/^user\d+\.dat$/i.test(base)) {
        existing.add(base);
        if (!names.includes(base)) names.push(base);
      }
    });

    names.sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); });
    names.forEach(function (name, idx) {
      const slotLabel = /^user(\d+)\.dat$/i.test(name) ? ("Slot " + name.match(/\d+/)[0] + " — " + name) : name;
      select.appendChild(el("option", {
        value: name,
        text: existing.has(name) ? slotLabel : slotLabel + " (empty)",
      }));
    });

    if (names.includes(selected)) select.value = selected;
    else if (existing.size) select.value = names.find(function (name) { return existing.has(name); });
  }

  function downloadBinary(name, bytes) {
    const blob = new Blob([bytes], { type: "application/octet-stream" });
    const anchor = document.createElement("a");
    const url = URL.createObjectURL(blob);
    try {
      anchor.href = url;
      anchor.download = name;
      (document.body || document.documentElement).appendChild(anchor);
      anchor.click();
    } finally {
      anchor.remove();
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (_) {} }, 60000);
    }
  }

  function doBackup(slot) {
    if (!ssReady()) return msg("Save bridge not loaded yet.", "err");
    if (!/^user\d+\.dat$/i.test(slot)) return msg("Select a player save slot.", "err");

    try {
      if (typeof window.ssSave.readRaw === "function") {
        const raw = window.ssSave.readRaw(slot);
        if (!raw || !raw.bytes || !raw.bytes.byteLength) throw new Error("Encrypted save is empty.");
        downloadBinary(slot, raw.bytes);
        msg("Backed up " + slot + " (" + raw.bytes.byteLength + " bytes).", "ok");
        return;
      }
      if (typeof window.ssSave.downloadRaw === "function") {
        window.ssSave.downloadRaw(slot);
        msg("Downloaded encrypted backup for " + slot + ".", "ok");
        return;
      }
      throw new Error("Save reader unavailable.");
    } catch (error) {
      msg("Backup failed: " + error.message, "err");
    }
  }

  function performImport(input, filename, slot, onImported) {
    let completed = false;
    function finish(error, written) {
      if (completed) return;
      completed = true;
      try {
        if (error) {
          msg("Import failed: " + error.message, "err");
          return;
        }
        if (window.__ssEmitModEvent) {
          window.__ssEmitModEvent("save:imported", { slot: slot, files: written || [] });
        }
        if (typeof onImported === "function") onImported();
        const names = (written || []).join(", ") || slot;
        if (window.unityInstance) {
          const bridge = window.__ssEngineBridge;
          const info = (bridge && typeof bridge.onSaveImported === "function")
            ? bridge.onSaveImported(slot)
            : { refreshed: false, inMenu: true, activeSlotConflict: false };
          if (info.refreshed) {
            msg("Saved " + names + " — slot refreshed live (no reload needed).", "ok");
          } else if (info.activeSlotConflict) {
            msg("Saved " + names + " (currently playing this slot). Return to Title without saving to load it (no tab reload):", "warn");
            if (msgEl && bridge && typeof bridge.returnToTitleNoSave === "function") {
              const row = el("div", { class: "ss-row" }, [
                el("button", { id: "ss-load-imported-save-btn", class: "ss-fix", text: "↺ Return to Title & Load Save (No Reload)" }),
              ]);
              row.firstChild.addEventListener("click", function () {
                const btn = row.firstChild;
                btn.disabled = true;
                const r = bridge.returnToTitleNoSave();
                if (r && r.ok) {
                  msg("Returning to Title without overwriting — select your slot once the menu appears.", "ok");
                  row.remove();
                } else {
                  btn.disabled = false;
                  msg("Could not return to Title yet: " + (r && r.error ? r.error : "try from Pause menu"), "warn");
                }
              });
              msgEl.appendChild(row);
              msgEl.scrollTop = msgEl.scrollHeight;
            }
          } else if (!info.inMenu) {
            msg("Saved " + names + " — ready when you return to Title (no reload needed).", "ok");
          } else {
            // Fallback direct SendMessage if bridge wasn't attached yet
            try {
              window.unityInstance.SendMessage("_UIManager", "ReloadSaves");
              msg("Saved " + names + " — slot refreshed live (no reload needed).", "ok");
            } catch (_) {
              msg("Saved " + names + " — open Select Profile to load (no reload needed).", "ok");
            }
          }
        } else {
          msg("Saved " + names + ".", "ok");
        }
      } finally {
        setImportBusy(false);
      }
    }

    try {
      if (!ssReady()) throw new Error("Save bridge not loaded yet.");
      const size = typeof input === "string" ? (input.length + " chars") : (input.byteLength + " bytes");
      msg("Importing " + filename + " (" + size + ") into " + slot + "…");
      window.ssSave.import(input, slot, finish);
    } catch (error) {
      if (!completed) {
        completed = true;
        try { msg("Import failed: " + error.message, "err"); }
        finally { setImportBusy(false); }
      }
    }
  }

  function readFile(file, slot, onImported) {
    if (importBusy) return msg("An import is already in progress.", "warn");
    if (!ssReady()) return msg("Save bridge not loaded yet.", "err");
    setImportBusy(true);
    try {
      const reader = new FileReader();
      reader.onload = function () { performImport(reader.result, file.name, slot, onImported); };
      reader.onerror = function () {
        try { msg("Could not read file.", "err"); } finally { setImportBusy(false); }
      };
      reader.onabort = function () {
        try { msg("File import cancelled.", "warn"); } finally { setImportBusy(false); }
      };
      if (/\.(?:dat|bak)$/i.test(file.name)) reader.readAsArrayBuffer(file);
      else reader.readAsText(file);
    } catch (error) {
      try { msg("Could not read file: " + error.message, "err"); } finally { setImportBusy(false); }
    }
  }

  function doUnstick() {
    if (typeof window.ssNudge !== "function") return msg("Unstick unavailable.", "warn");
    try { msg("Unstick: " + window.ssNudge("FINISHED"), "ok"); }
    catch (error) { msg("Unstick failed: " + error.message, "err"); }
  }

  function doWidowUnstick() {
    if (typeof window.ssWidowNudge !== "function") return msg("Widow recovery unavailable.", "warn");
    try { msg("Widow bind: " + window.ssWidowNudge(), "ok"); }
    catch (error) { msg("Widow bind failed: " + error.message, "err"); }
  }

  function doGmsUnstick() {
    if (typeof window.ssGmsNudge !== "function") return msg("GMS recovery unavailable.", "warn");
    try { msg("GMS bind: " + window.ssGmsNudge(), "ok"); }
    catch (error) { msg("GMS bind failed: " + error.message, "err"); }
  }

  function syncFullscreenKeyboardLock() {
    try {
      const kb = navigator.keyboard;
      if (!kb) return;
      if (document.fullscreenElement) {
        if (typeof kb.lock === "function") {
          const p = kb.lock(["Escape"]);
          if (p && typeof p.catch === "function") p.catch(function () {});
        }
      } else if (typeof kb.unlock === "function") {
        kb.unlock();
      }
    } catch (_) {}
  }

  if (typeof document !== "undefined") {
    document.addEventListener("fullscreenchange", syncFullscreenKeyboardLock);
  }

  function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        const target = document.documentElement || document.getElementById("unity-container");
        if (target && typeof target.requestFullscreen === "function") {
          target.requestFullscreen()
            .then(syncFullscreenKeyboardLock)
            .catch(function (err) { msg("Fullscreen blocked: " + err.message, "warn"); });
        }
      } else if (typeof document.exitFullscreen === "function") {
        document.exitFullscreen().catch(function () {});
      }
    } catch (err) {
      msg("Fullscreen error: " + err.message, "warn");
    }
  }
  window.ssToggleFullscreen = toggleFullscreen;

  function build() {
    (document.head || document.documentElement).appendChild(el("style", { text: CSS }));

    const btnClose = el("button", { class: "ss-close", title: "Close", "aria-label": "Close settings", text: "×" });
    const head = el("div", { class: "ss-head" }, [
      el("h3", { text: "Settings" }),
      btnClose,
    ]);

    const slotSel = el("select", { "aria-label": "Save slot" });
    const btnRefresh = el("button", { class: "ss-icon", title: "Refresh slot list", text: "↻" });
    const btnBackup = el("button", { class: "ss-primary", text: "Backup .dat" });
    const btnImport = el("button", { class: "ss-ghost", text: "Import file" });
    const btnOpenEditor = el("button", { class: "ss-ghost", text: "Open Save in Editor" });
    const editorInput = el("input", {
      type: "file",
      accept: ".dat,.bak,.json,.txt,application/octet-stream,application/json,text/plain",
    });
    editorInput.style.display = "none";
    const saveEditor = el("textarea", {
      class: "ss-save-editor",
      "aria-label": "Save file JSON editor",
      spellcheck: "false",
      autocapitalize: "off",
      autocomplete: "off",
    });
    saveEditor.hidden = true;
    const btnApplyEditor = el("button", { class: "ss-primary", text: "Apply to Selected Slot" });
    const editorCard = el("div", { class: "ss-card" }, [
      el("div", { class: "ss-stat-sub", text: "Edit the decrypted save JSON. Keep the playerData object intact; applying replaces the selected slot." }),
      saveEditor,
      el("div", { class: "ss-row" }, [btnApplyEditor]),
    ]);
    editorCard.hidden = true;
    const drop = el("div", { id: "ss-drop", text: "Drop a .dat save file here", "aria-disabled": "false" });
    const btnLoadMods = el("button", { id: "ss-btn-load-mods", class: "ss-ghost", text: "Load Mods Folder" });
    const modsInput = el("input", {
      type: "file",
      accept: ".js,text/javascript",
      multiple: "",
      webkitdirectory: "",
      directory: "",
      "aria-label": "Choose a folder containing JavaScript mods",
    });
    modsInput.style.display = "none";
    const modsHint = el("div", {
      class: "ss-hint",
      text: "Choose a folder to load its .js mods. Mods run with full access to this page; only load code you trust.",
    });
    const rewindNote = el("div", {
      class: "ss-hint",
      text: "Checkpoints are written to each slot’s in-game Rewind (↺) menu.",
    });
    const hidden = el("input", {
      type: "file",
      accept: ".dat,.bak,.json,.txt,application/octet-stream,application/json,text/plain",
    });
    hidden.style.display = "none";

    // Offline Play Section
    const offlineStat = el("div", { class: "ss-stat", text: "Checking offline cache…" });
    const offlineSub = el("div", { class: "ss-stat-sub", text: "" });
    const offlineBar = el("progress", { class: "ss-bar", max: "100", value: "0" });
    const offlineCard = el("div", { class: "ss-card" }, [offlineStat, offlineBar, offlineSub]);
    const btnCacheFull = el("button", { id: "ss-btn-cache-full", class: "ss-primary", text: "Cache Full Game" });
    const btnVerifyCache = el("button", { id: "ss-btn-verify-cache", class: "ss-ghost", text: "Verify" });
    const btnReloadCache = el("button", {
      id: "ss-btn-reload-cache",
      class: "ss-ghost",
      text: "↻ Refresh Files",
      title: "Refresh cached game files and check for updates without reloading the tab",
    });
    const btnClearCache = el("button", {
      id: "ss-btn-clear-cache",
      class: "ss-danger",
      text: "Clear Cache",
      title: "Delete cached game files to free storage (keeps all your saves)",
    });

    // Memory & Display Section
    const oomStat = el("div", { class: "ss-stat", text: "OOM Left: waiting for engine…" });
    const oomSub = el("div", { class: "ss-stat-sub", text: "" });
    const oomBar = el("progress", { class: "ss-bar is-ok", max: "100", value: "100" });
    const oomCard = el("div", { class: "ss-card" }, [oomStat, oomBar, oomSub]);
    const btnFreeMem = el("button", { id: "ss-btn-free-mem", class: "ss-primary", text: "✦ Free Memory" });

    const scaleSel = el("select", { id: "ss-render-scale-sel", "aria-label": "Render scale" }, [
      el("option", { value: "1", text: "Scale: 1.0x" }),
      el("option", { value: "0.85", text: "Scale: 0.85x" }),
      el("option", { value: "0.75", text: "Scale: 0.75x" }),
      el("option", { value: "0.5", text: "Scale: 0.5x" }),
    ]);
    try {
      const applied = String(window.__ssAppliedRenderScale || localStorage.getItem("ss_render_scale") || "1");
      if (!["1", "0.85", "0.75", "0.5"].includes(applied)) {
        scaleSel.appendChild(el("option", { value: applied, text: "Scale: " + applied + "x (Custom)" }));
      }
      scaleSel.value = applied;
    } catch (_) {}

    const hudSel = el("select", { id: "ss-hud-mode-sel", "aria-label": "HUD pill mode" }, [
      el("option", { value: "compact", text: "HUD: Compact" }),
      el("option", { value: "detailed", text: "HUD: Detailed" }),
      el("option", { value: "warnings", text: "HUD: Warnings" }),
      el("option", { value: "hidden", text: "HUD: Hidden" }),
    ]);
    try {
      const savedHud = localStorage.getItem("ss_hud_mode");
      if (savedHud && ["compact", "detailed", "warnings", "hidden"].includes(savedHud)) {
        hudSel.value = savedHud;
      }
    } catch (_) {}

    const webgpuOpt = el("option", { value: "webgpu", text: "Graphics: WebGPU" });
    const gfxSel = el("select", { id: "ss-gfx-backend-sel", "aria-label": "Graphics backend" }, [
      el("option", { value: "auto", text: "Graphics: Auto" }),
      webgpuOpt,
      el("option", { value: "webgl2", text: "Graphics: WebGL 2" }),
    ]);
    try {
      const savedGfx = localStorage.getItem("ss_gfx_backend");
      const autoFb = localStorage.getItem("ss_webgpu_fallback") === "gpu_lost";
      gfxSel.value = (savedGfx === "webgpu" || savedGfx === "webgl2") ? savedGfx : (autoFb ? "webgl2" : "auto");
      const gb = window.__ssGfxBackend;
      if (gb && gb.effective === "webgl2" && gfxSel.value === "webgpu") {
        webgpuOpt.textContent = "Graphics: WebGPU (using WebGL 2)";
      }
    } catch (_) {}

    const btnFullscreen = el("button", {
      class: "ss-ghost",
      text: "Fullscreen",
      title: "Toggle fullscreen (locks Escape so it pauses the game; hold Esc to exit)",
    });
    if (typeof document !== "undefined") {
      document.addEventListener("fullscreenchange", function () {
        btnFullscreen.textContent = document.fullscreenElement ? "Exit Fullscreen" : "Fullscreen";
      });
    }
    const btnDiag = el("button", { class: "ss-ghost", text: "Diagnostics" });

    let pointerLockEnabled = false;
    try { pointerLockEnabled = localStorage.getItem("ss_pointer_lock") === "1"; } catch (_) {}
    let confirmReloadEnabled = true;
    try { confirmReloadEnabled = localStorage.getItem("ss_confirm_reload") !== "0"; } catch (_) {}

    const btnPointerLock = el("button", {
      id: "ss-btn-pointer-lock",
      class: "ss-ghost",
      text: pointerLockEnabled ? "Lock Mouse: On" : "Lock Mouse: Off",
      title: "Trap mouse inside the game so clicks never hit the browser Reload button (Esc or Ctrl+Shift+L to unlock)",
    });
    const btnConfirmReload = el("button", {
      id: "ss-btn-confirm-reload",
      class: "ss-ghost",
      text: confirmReloadEnabled ? "Reload Guard: On" : "Reload Guard: Off",
      title: "Prompt before reloading or closing the tab while playing so accidental clicks don't lose progress",
    });

    function isCanvasPointerLocked() {
      const canvas = document.getElementById("unity-canvas");
      return Boolean(canvas && document.pointerLockElement === canvas);
    }
    function syncPointerLockButton() {
      btnPointerLock.textContent = isCanvasPointerLocked()
        ? "Mouse Locked"
        : (pointerLockEnabled ? "Lock Mouse: On" : "Lock Mouse: Off");
    }
    function syncConfirmReloadButton() {
      btnConfirmReload.textContent = confirmReloadEnabled ? "Reload Guard: On" : "Reload Guard: Off";
    }
    function requestCanvasPointerLock() {
      if (!pointerLockEnabled || isCanvasPointerLocked()) return;
      if (panel && panel.classList.contains("ss-show")) return;
      const veil = document.getElementById("ss-pause-veil");
      if (veil && veil.classList.contains("ss-visible")) return;
      const canvas = document.getElementById("unity-canvas");
      if (!canvas || typeof canvas.requestPointerLock !== "function") return;
      try {
        const res = canvas.requestPointerLock();
        if (res && typeof res.catch === "function") res.catch(function () {});
      } catch (_) {}
    }
    function releaseCanvasPointerLock() {
      if (!document.pointerLockElement || typeof document.exitPointerLock !== "function") return;
      try {
        const res = document.exitPointerLock();
        if (res && typeof res.catch === "function") res.catch(function () {});
      } catch (_) {}
    }
    function togglePointerLock(fromShortcut) {
      pointerLockEnabled = !pointerLockEnabled;
      try { localStorage.setItem("ss_pointer_lock", pointerLockEnabled ? "1" : "0"); } catch (_) {}
      if (!pointerLockEnabled) {
        releaseCanvasPointerLock();
      } else if (fromShortcut && (!panel || !panel.classList.contains("ss-show"))) {
        requestCanvasPointerLock();
      }
      syncPointerLockButton();
      msg(pointerLockEnabled
        ? "Mouse Lock ON — click the game to trap cursor (Esc or Ctrl+Shift+L to unlock)."
        : "Mouse Lock OFF.", pointerLockEnabled ? "ok" : "");
    }
    window.ssTogglePointerLock = function () { togglePointerLock(true); };
    btnPointerLock.addEventListener("click", function () { togglePointerLock(false); });
    btnConfirmReload.addEventListener("click", function () {
      confirmReloadEnabled = !confirmReloadEnabled;
      try { localStorage.setItem("ss_confirm_reload", confirmReloadEnabled ? "1" : "0"); } catch (_) {}
      syncConfirmReloadButton();
      msg(confirmReloadEnabled
        ? "Reload Guard ON — asks before accidental page reload."
        : "Reload Guard OFF.", confirmReloadEnabled ? "ok" : "warn");
    });
    if (typeof document !== "undefined") {
      document.addEventListener("pointerlockchange", syncPointerLockButton);
      document.addEventListener("mousedown", function (ev) {
        if (!pointerLockEnabled) return;
        const t = ev && ev.target;
        if (t && t.id === "unity-canvas" && !panel.classList.contains("ss-show")) {
          requestCanvasPointerLock();
        }
      }, true);
    }
    if (typeof window !== "undefined" && !window.__ssBeforeUnloadGuardBound) {
      window.__ssBeforeUnloadGuardBound = true;
      window.addEventListener("beforeunload", function (event) {
        let enabled = true;
        try { enabled = localStorage.getItem("ss_confirm_reload") !== "0"; } catch (_) {}
        if (!enabled || window.__ssAllowUnload || !window.unityInstance) return;
        event.preventDefault();
        event.returnValue = "";
        return "";
      });
    }

    const lnkStar = el("a", {
      id: "ss-link-github-star",
      class: "ss-star-link",
      href: "https://github.com/30nnguyen/silksong-webport",
      target: "_blank",
      rel: "noopener noreferrer",
      text: "★ Star",
      title: "Star 30nnguyen/silksong-webport on GitHub",
    });
    const lnkBug = el("a", {
      id: "ss-link-report-bug",
      href: "https://github.com/30nnguyen/silksong-webport/issues/new/choose",
      target: "_blank",
      rel: "noopener noreferrer",
      text: "Report Bug",
      title: "Open GitHub bug form pre-filled with your current room, GPU, memory, and crash log",
    });
    function refreshBugLink() {
      try {
        if (typeof window.ssBuildIssueUrl === "function") {
          lnkBug.href = window.ssBuildIssueUrl();
        }
      } catch (_) {}
    }
    lnkBug.addEventListener("mouseenter", refreshBugLink);
    lnkBug.addEventListener("focus", refreshBugLink);
    lnkBug.addEventListener("click", refreshBugLink);
    const btnShare = el("button", {
      id: "ss-btn-share-link",
      text: "Share Link",
      title: "Copy playable link to clipboard",
    });
    btnShare.addEventListener("click", function () {
      const shareUrl = "https://d1qh2ou2210k6v.cloudfront.net/";
      const onCopied = function () {
        btnShare.textContent = "Copied!";
        msg("Share link copied to clipboard.", "ok");
        setTimeout(function () { btnShare.textContent = "Share Link"; }, 2000);
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(shareUrl).then(onCopied).catch(function () {
          try {
            const ta = document.createElement("textarea");
            ta.value = shareUrl;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
            onCopied();
          } catch (_) {
            msg("Link: " + shareUrl, "");
          }
        });
      } else {
        msg("Link: " + shareUrl, "");
      }
    });
    const footerRow = el("div", { class: "ss-footer" }, [lnkStar, lnkBug, btnShare]);

    const repairKids = [];
    if (devtoolsEnabled) {
      const btnFix = el("button", { class: "ss-fix", text: "✦ Unstick animation" });
      const btnWidowFix = el("button", { class: "ss-fix", text: "✦ Continue Widow Bind" });
      const btnGmsFix = el("button", { class: "ss-fix", text: "✦ Continue Grand Mother Silk Bind" });
      btnFix.addEventListener("click", doUnstick);
      btnWidowFix.addEventListener("click", doWidowUnstick);
      btnGmsFix.addEventListener("click", doGmsUnstick);
      repairKids.push(
        el("div", { class: "ss-label", text: "Repair" }),
        btnFix,
        btnWidowFix,
        btnGmsFix
      );
    }

    msgEl = el("div", { id: "ss-save-msg", "aria-live": "polite" });

    const panel = el("div", {
      id: "ss-save-panel",
      role: "dialog",
      "aria-label": "Settings & Saves",
      "aria-hidden": "true",
      tabindex: "-1",
    }, [
      head,
      el("div", { class: "ss-thread" }),
      el("div", { class: "ss-label", text: "Save Slot" }),
      el("div", { class: "ss-row" }, [slotSel, btnRefresh]),
      el("div", { class: "ss-row" }, [btnBackup, btnImport]),
      el("div", { class: "ss-row" }, [btnOpenEditor]),
      editorInput,
      editorCard,
      drop,
      rewindNote,
      hidden,
      el("div", { class: "ss-label", text: "Modding" }),
      el("div", { class: "ss-row" }, [btnLoadMods]),
      modsHint,
      modsInput,
      el("div", { class: "ss-label", text: "Offline Play" }),
      offlineCard,
      el("div", { class: "ss-row" }, [btnCacheFull, btnVerifyCache]),
      el("div", { class: "ss-row" }, [btnReloadCache, btnClearCache]),
      el("div", { class: "ss-label", text: "Memory & Display" }),
      oomCard,
      el("div", { class: "ss-row" }, [btnFreeMem]),
      el("div", { class: "ss-row" }, [scaleSel, hudSel]),
      el("div", { class: "ss-row" }, [gfxSel]),
      el("div", { class: "ss-row" }, [btnFullscreen, btnDiag]),
      el("div", { class: "ss-row" }, [btnPointerLock, btnConfirmReload]),
      footerRow,
    ].concat(repairKids, [msgEl]));

    panel.inert = true;
    panel.setAttribute("aria-hidden", "true");

    document.body.appendChild(panel);

    // Use offline.js's single bottom-right HUD pill (#ss-offline-badge) when present;
    // only mount a fallback corner-reveal pill on standalone pages (e.g. local.html) without offline.js.
    let pill = null;
    let fallbackCornerNear = false;
    if (!window.ssOffline && !document.getElementById("ss-offline-badge")) {
      pill = el("button", {
        id: "ss-save-pill",
        text: "HUD",
        "aria-label": "Open settings",
        "aria-controls": "ss-save-panel",
        "aria-expanded": "false",
      });
      document.body.appendChild(pill);
      window.addEventListener("pointermove", function (ev) {
        const near = (window.innerWidth - ev.clientX) <= 180 && (window.innerHeight - ev.clientY) <= 76;
        if (near !== fallbackCornerNear) { fallbackCornerNear = near; syncPillHudMode(); }
      }, { passive: true });
      document.addEventListener("mouseleave", function () {
        if (fallbackCornerNear) { fallbackCornerNear = false; syncPillHudMode(); }
      });
      pill.addEventListener("mouseenter", function () { pill.dataset.hovered = "1"; syncPillHudMode(); });
      pill.addEventListener("mouseleave", function () { delete pill.dataset.hovered; syncPillHudMode(); });
    }

    function syncPillHudMode() {
      if (typeof window.__ssRefreshHudBadge === "function") {
        try { window.__ssRefreshHudBadge(); } catch (_) {}
      }
      if (!pill) return;
      const open = panel.classList.contains("ss-show");
      const hiddenMode = hudSel.value === "hidden" || hudSel.value === "warnings";
      if (hiddenMode && !fallbackCornerNear && !pill.dataset.hovered && !open) {
        pill.style.opacity = "0";
        pill.style.pointerEvents = "none";
      } else {
        pill.style.pointerEvents = "auto";
        pill.style.opacity = (pill.dataset.hovered || open || (hiddenMode && fallbackCornerNear)) ? "0.96" : "";
      }
    }
    syncPillHudMode();

    function focusCanvas() {
      const canvas = document.getElementById("unity-canvas");
      if (!canvas || typeof canvas.focus !== "function") return;
      if (!canvas.hasAttribute("tabindex")) canvas.tabIndex = -1;
      try { canvas.focus({ preventScroll: true }); }
      catch (_) { try { canvas.focus(); } catch (_) {} }
    }

    function show(focusControl) {
      releaseCanvasPointerLock();
      panel.inert = false;
      panel.setAttribute("aria-hidden", "false");
      panel.classList.add("ss-show");
      if (pill) pill.setAttribute("aria-expanded", "true");
      syncPillHudMode();
      if (focusControl) {
        try { slotSel.focus({ preventScroll: true }); }
        catch (_) { try { slotSel.focus(); } catch (_) {} }
      }
    }

    function hide(restoreFocus) {
      const active = document.activeElement;
      const hadPanelFocus = Boolean(active && panel.contains(active));
      if (hadPanelFocus && typeof active.blur === "function") {
        try { active.blur(); } catch (_) {}
      }
      panel.inert = true;
      panel.setAttribute("aria-hidden", "true");
      panel.classList.remove("ss-show");
      if (pill) pill.setAttribute("aria-expanded", "false");
      syncPillHudMode();
      if (hadPanelFocus || restoreFocus) focusCanvas();
    }

    window.ssToggleSavePanel = function () {
      if (panel.classList.contains("ss-show")) hide(true);
      else show(false);
    };

    const isolatedEvents = [
      "keydown", "keypress",
      "pointerdown", "pointermove",
      "mousedown", "click", "wheel",
    ];

    isolatedEvents.forEach(function (type) {
      panel.addEventListener(type, function (event) {
        event.stopPropagation();
        if (type === "keydown" && event.key === "Escape") {
          event.preventDefault();
          hide(true);
        }
      }, { passive: false });

      if (pill) {
        pill.addEventListener(type, function (event) {
          event.stopPropagation();
          if (type === "keydown" && event.key === "Escape") {
            event.preventDefault();
            hide(true);
          }
        }, { passive: false });
      }
    });

    // Click-outside light-dismiss + Ctrl+Shift+S toggle
    document.addEventListener("pointerdown", function (event) {
      if (!panel.classList.contains("ss-show")) return;
      const t = event.target;
      const badge = document.getElementById("ss-offline-badge");
      if (panel.contains(t) || (pill && pill.contains(t)) || (badge && badge.contains(t))) return;
      hide(false);
    }, true);

    window.addEventListener("keydown", function (event) {
      if (event.ctrlKey && event.shiftKey && (event.key === "S" || event.key === "s")) {
        event.preventDefault();
        window.ssToggleSavePanel();
      } else if (event.ctrlKey && event.shiftKey && (event.key === "L" || event.key === "l")) {
        event.preventDefault();
        togglePointerLock(true);
      }
    });

    btnClose.addEventListener("click", function () { hide(true); });
    if (pill) {
      pill.addEventListener("click", function (event) {
        event.stopPropagation();
        if (panel.classList.contains("ss-show")) hide(true);
        else show(true);
      });
    }

    updateImportControls = function () {
      btnImport.disabled = importBusy;
      btnApplyEditor.disabled = importBusy;
      hidden.disabled = importBusy;
      drop.inert = importBusy;
      drop.setAttribute("aria-disabled", String(importBusy));
      drop.classList.toggle("ss-disabled", importBusy);
      if (importBusy) drop.classList.remove("ss-hot");
    };
    updateImportControls();

    btnRefresh.addEventListener("click", function () {
      refreshSlots(slotSel);
      msg("Slot list refreshed.", "");
    });
    btnBackup.addEventListener("click", function () { doBackup(slotSel.value); });
    btnImport.addEventListener("click", function () {
      if (!importBusy) hidden.click();
    });
    btnOpenEditor.addEventListener("click", function () {
      if (!importBusy) editorInput.click();
    });
    editorInput.addEventListener("change", function () {
      const file = editorInput.files && editorInput.files[0];
      if (!file) return;
      if (file.size > 15 * 1024 * 1024) {
        msg("Save file is too large to edit in-browser (15 MiB maximum).", "err");
        editorInput.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = function () {
        try {
          if (!window.ssSave || typeof window.ssSave.decode !== "function") {
            throw new Error("Save editor is unavailable.");
          }
          saveEditor.value = window.ssSave.decode(reader.result);
          saveEditor.hidden = false;
          editorCard.hidden = false;
          msg("Opened " + file.name + " for editing. Choose a slot, then apply when ready.", "ok");
        } catch (error) {
          msg("Could not open save for editing: " + (error && error.message ? error.message : error), "err");
        }
      };
      reader.onerror = function () { msg("Could not read save file.", "err"); };
      if (/\.(?:dat|bak)$/i.test(file.name)) reader.readAsArrayBuffer(file);
      else reader.readAsText(file);
      editorInput.value = "";
    });
    btnApplyEditor.addEventListener("click", function () {
      if (importBusy) return;
      if (!window.ssSave || typeof window.ssSave.decode !== "function") {
        return msg("Save editor is unavailable.", "err");
      }
      let normalized;
      try {
        normalized = window.ssSave.decode(saveEditor.value);
      } catch (error) {
        return msg("Save JSON is invalid: " + (error && error.message ? error.message : error), "err");
      }
      const slot = slotSel.value;
      if (!window.confirm("Replace " + slot + " with these edited save contents? Back up the slot first if you may want to undo this.")) {
        return;
      }
      setImportBusy(true);
      performImport(normalized, "edited save JSON", slot, function () { refreshSlots(slotSel); });
    });
    btnLoadMods.addEventListener("click", function () {
      if (!window.ssMods || typeof window.ssMods.loadFiles !== "function") {
        return msg("Mod API is unavailable.", "err");
      }
      if (!window.confirm("JavaScript mods can read and change anything in this game page. Only load mods you trust. Continue?")) {
        return;
      }
      modsInput.click();
    });
    modsInput.addEventListener("change", function () {
      if (!modsInput.files || !modsInput.files.length) return;
      btnLoadMods.disabled = true;
      msg("Loading selected mods…");
      window.ssMods.loadFiles(modsInput.files).then(function (result) {
        const parts = [];
        if (result.plugins.length) parts.push("registered " + result.plugins.join(", "));
        if (result.loadedFiles.length) parts.push(result.loadedFiles.length + " file(s) loaded");
        if (result.errors.length) parts.push(result.errors.join("\n"));
        msg(parts.length ? parts.join(" — ") : "No new mods were registered.", result.errors.length ? "warn" : "ok");
      }).catch(function (error) {
        msg("Could not load mods: " + (error && error.message ? error.message : error), "err");
      }).finally(function () {
        btnLoadMods.disabled = false;
        modsInput.value = "";
      });
    });

    hidden.addEventListener("change", function () {
      const file = hidden.files && hidden.files[0];
      if (file && !importBusy) {
        readFile(file, slotSel.value, function () { refreshSlots(slotSel); });
      }
      hidden.value = "";
    });

    ["dragenter", "dragover"].forEach(function (type) {
      drop.addEventListener(type, function (event) {
        event.preventDefault();
        event.stopPropagation();
        if (!importBusy) drop.classList.add("ss-hot");
      });
    });
    ["dragleave", "drop"].forEach(function (type) {
      drop.addEventListener(type, function (event) {
        event.preventDefault();
        event.stopPropagation();
        drop.classList.remove("ss-hot");
      });
    });
    drop.addEventListener("drop", function (event) {
      if (importBusy) return;
      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      if (file) readFile(file, slotSel.value, function () { refreshSlots(slotSel); });
      else msg("No file found in drop.", "warn");
    });

    // Wire Offline UI
    function renderOfflineState(st) {
      if (!st || !st.supported) {
        offlineStat.textContent = "Offline CacheStorage unavailable in browser.";
        offlineSub.textContent = "";
        offlineBar.value = 0;
        offlineBar.className = "ss-bar";
        btnCacheFull.disabled = true;
        btnVerifyCache.disabled = true;
        btnReloadCache.disabled = true;
        btnClearCache.disabled = true;
        return;
      }
      const pct = Math.min(100, Math.max(0, st.pct || 0));
      offlineBar.value = pct;
      offlineBar.className = st.error ? "ss-bar is-bad" : (st.fullCached ? "ss-bar is-ok" : "ss-bar");

      const ratio = fmtBytes(st.totalCachedBytes) + " / " + fmtBytes(st.totalGameBytes);
      const filesTxt = st.cachedFiles + "/" + (st.totalFiles || st.shellFiles) + " files";
      if (st.fullCached) {
        offlineStat.textContent = "Ready offline (" + filesTxt + ")";
      } else if (st.syncing) {
        offlineStat.textContent = "Caching " + pct.toFixed(1) + "% · " + ratio;
      } else {
        offlineStat.textContent = "Cached " + pct.toFixed(1) + "% (" + filesTxt + ")";
      }

      const subParts = [ratio];
      if (Number.isFinite(st.storageQuotaBytes) && Number.isFinite(st.storageUsageBytes)) {
        subParts.push("Free quota: " + fmtBytes(Math.max(0, st.storageQuotaBytes - st.storageUsageBytes)));
      }
      if (st.error) subParts.push(st.error);
      else if (st.syncing && st.activePath) subParts.push(st.activePath.split("/").pop());
      offlineSub.textContent = subParts.join(" · ");

      btnVerifyCache.disabled = st.syncing;
      btnReloadCache.disabled = st.syncing || st.online === false;
      btnClearCache.disabled = st.syncing;
      if (st.syncing) {
        btnCacheFull.disabled = false;
        btnCacheFull.textContent = "Pause Sync";
      } else if (st.fullCached) {
        btnCacheFull.disabled = false;
        btnCacheFull.textContent = "Full Game Cached";
      } else if (st.paused) {
        btnCacheFull.disabled = st.online === false;
        btnCacheFull.textContent = "Resume Sync";
      } else {
        btnCacheFull.disabled = st.online === false;
        btnCacheFull.textContent = st.totalGameBytes > 0
          ? "Cache Full Game (" + fmtBytes(st.totalGameBytes) + ")"
          : "Cache Full Game";
      }
    }

    btnCacheFull.addEventListener("click", function () {
      if (!window.ssOffline) return;
      const st = window.ssOffline.getState();
      if (st.syncing) {
        window.ssOffline.pauseFullSync();
        msg("Offline sync paused; cached files remain saved.", "warn");
      } else {
        msg("Starting full offline game cache sync…", "");
        window.ssOffline.startFullSync().then(function (doneState) {
          if (doneState && doneState.fullCached) {
            msg("All " + doneState.totalFiles + " game files verified for offline play.", "ok");
          }
        }).catch(function (err) {
          msg("Offline sync error: " + (err && err.message ? err.message : err), "err");
        });
      }
    });

    btnVerifyCache.addEventListener("click", function () {
      if (!window.ssOffline) return;
      btnVerifyCache.disabled = true;
      msg("Verifying cached assets…", "");
      window.ssOffline.verifyAll().then(function (st) {
        msg("Verified " + st.cachedFiles + "/" + st.totalFiles + " files (" + fmtBytes(st.totalCachedBytes) + ").", "ok");
      }).catch(function (err) {
        msg("Verify failed: " + (err && err.message ? err.message : err), "err");
      }).finally(function () {
        btnVerifyCache.disabled = false;
      });
    });

    btnReloadCache.addEventListener("click", function () {
      if (!window.ssOffline || typeof window.ssOffline.reloadCache !== "function") {
        return msg("Live cache reload unavailable.", "warn");
      }
      btnReloadCache.disabled = true;
      btnClearCache.disabled = true;
      msg("Refreshing cached files in-place (no tab reload)…", "");
      window.ssOffline.reloadCache().then(function (st) {
        const parts = [
          st.cachedFiles + "/" + (st.totalFiles || st.shellFiles) + " files",
          fmtBytes(st.totalCachedBytes),
        ];
        if (st.shellChanged || st.contentChanged) parts.push("updated");
        if (st.swUpdated) parts.push("worker staged");
        msg("Files refreshed (" + parts.join(" · ") + ") — no tab reload needed.", "ok");
      }).catch(function (err) {
        msg("File refresh failed: " + (err && err.message ? err.message : err), "err");
      }).finally(function () {
        btnReloadCache.disabled = false;
        btnClearCache.disabled = false;
      });
    });

    let clearCacheArmed = false;
    let clearCacheTimer = null;
    btnClearCache.addEventListener("click", function () {
      if (!window.ssOffline || typeof window.ssOffline.clearCache !== "function") {
        return msg("Clear cache unavailable.", "warn");
      }
      if (!clearCacheArmed) {
        clearCacheArmed = true;
        btnClearCache.textContent = "Confirm Clear";
        btnClearCache.classList.add("ss-armed");
        msg("Click 'Confirm Clear' to clear cached game files (your saves are kept).", "warn");
        clearCacheTimer = setTimeout(function () {
          clearCacheArmed = false;
          btnClearCache.textContent = "Clear Cache";
          btnClearCache.classList.remove("ss-armed");
        }, 5000);
        return;
      }
      clearCacheArmed = false;
      if (clearCacheTimer) { clearTimeout(clearCacheTimer); clearCacheTimer = null; }
      btnClearCache.textContent = "Clear Cache";
      btnClearCache.classList.remove("ss-armed");
      btnClearCache.disabled = true;
      btnReloadCache.disabled = true;
      msg("Clearing offline cache in-place (saves untouched)…", "");
      window.ssOffline.clearCache().then(function (st) {
        if (window.__ssEmitModEvent) window.__ssEmitModEvent("offline-cache:cleared", st);
        msg("Cleared " + (st.deletedCaches || 0) + " cache bucket(s) without reloading tab.", "ok");
      }).catch(function (err) {
        msg("Clear cache failed: " + (err && err.message ? err.message : err), "err");
      }).finally(function () {
        btnClearCache.disabled = false;
        btnReloadCache.disabled = false;
      });
    });

    btnFreeMem.addEventListener("click", function () {
      if (typeof window.__ssReclaimMemory !== "function") {
        return msg("Engine memory cleanup not ready yet.", "warn");
      }
      btnFreeMem.disabled = true;
      msg("Reclaiming unused assets & GC in-place (no tab reload)…", "");
      window.__ssReclaimMemory("manual").then(function (res) {
        if (window.__ssEmitModEvent) window.__ssEmitModEvent("memory:cleaned", res);
        const bits = [];
        if (res.oomBeforePct !== null && res.oomAfterPct !== null) {
          bits.push("OOM Left " + res.oomBeforePct.toFixed(1) + "% → " + res.oomAfterPct.toFixed(1) + "%");
        }
        if (res.freeBeforeMB !== null && res.freeAfterMB !== null) {
          const delta = res.freeAfterMB - res.freeBeforeMB;
          bits.push(res.freeAfterMB + " MiB free" + (delta > 0 ? " (+" + delta + " MiB)" : ""));
        }
        if (res.evictedBundles > 0) {
          bits.push(res.evictedBundles + " cached bundle(s) / " + res.freedMemfsMB + " MB evicted");
        }
        if (res.freedPagedMB > 0 || res.freedAudioMB > 0) {
          const extra = [];
          if (res.freedPagedMB > 0) extra.push(res.freedPagedMB + " MB bundle cache");
          if (res.freedAudioMB > 0) extra.push(res.freedAudioMB + " MB audio PCM");
          bits.push("trimmed " + extra.join(" + "));
        }
        msg("Memory cleanup done" + (bits.length ? " — " + bits.join(" · ") : "") + ".", "ok");
      }).catch(function (err) {
        msg("Memory cleanup error: " + (err && err.message ? err.message : err), "err");
      }).finally(function () {
        btnFreeMem.disabled = false;
      });
    });

    if (window.ssOffline && typeof window.ssOffline.subscribe === "function") {
      window.ssOffline.subscribe(renderOfflineState);
    } else {
      setTimeout(function () {
        if (window.ssOffline && typeof window.ssOffline.subscribe === "function") {
          window.ssOffline.subscribe(renderOfflineState);
        }
      }, 1500);
    }

    // Wire OOM & Display UI
    function renderOomState(snap) {
      if (!snap || !snap.ready) {
        oomStat.textContent = "Memory Headroom: waiting for engine…";
        oomSub.textContent = "";
        oomBar.value = 100;
        oomBar.className = "ss-bar";
        return;
      }
      oomBar.value = Math.min(100, Math.max(0, snap.oomLeftPct));
      oomBar.className = snap.level === "critical"
        ? "ss-bar is-bad" : (snap.level === "warn" ? "ss-bar is-warn" : "ss-bar is-ok");

      const totGB = Number.isFinite(snap.estChromeTotalMB)
        ? (snap.estChromeTotalMB / 1024).toFixed(1) + " GB est"
        : Math.round(snap.reusableFreeMB) + " MiB free";
      const bnTag = snap.bottleneck ? (" (" + snap.bottleneck + ")") : "";
      oomStat.textContent = "OOM Left " + snap.oomLeftPct.toFixed(1) + "%" + bnTag + " · " +
        totGB + " · span " + Math.round(snap.largestContiguousMB) + " MiB";
      const sub = [
        "WASM " + Math.round(snap.committedMB) + "M",
        "sbrk " + Math.round(snap.sbrkMB) + "M",
        "Cache " + Math.round((snap.pagedCacheMB || 0) + (snap.memfsMB || 0)) + "M",
      ];
      if (Number.isFinite(snap.audioPcmMB)) sub.push("Audio " + Math.round(snap.audioPcmMB) + "M");
      if (Number.isFinite(snap.gpuTexMB) && snap.gpuTexMB > 0) sub.push("GPU " + Math.round(snap.gpuTexMB) + "M");
      if (snap.jsHeadroomPct !== null) sub.push("JS " + snap.jsHeadroomPct.toFixed(0) + "%");
      sub.push(snap.fps + "fps");
      oomSub.textContent = snap.warning ? (snap.warning + " · " + sub.join(" · ")) : sub.join(" · ");
    }

    if (window.__ssOomMetrics && typeof window.__ssOomMetrics.subscribe === "function") {
      window.__ssOomMetrics.subscribe(renderOomState);
      renderOomState(window.__ssOomMetrics.latest());
    }

    scaleSel.addEventListener("change", function () {
      const val = scaleSel.value;
      try { localStorage.setItem("ss_render_scale", val); } catch (_) {}
      if (window.__ssRenderScaleSource === "query") {
        msg("Saved Render Scale " + val + "x (?renderscale= URL override active).", "warn");
      } else if (typeof window.__ssSetRenderScale === "function" && window.__ssSetRenderScale(val)) {
        msg("Render Scale applied live (" + val + "x) — no reload needed.", "ok");
      } else {
        msg("Render Scale set to " + val + "x.", "ok");
      }
    });

    hudSel.addEventListener("change", function () {
      const mode = hudSel.value;
      if (window.ssOffline && typeof window.ssOffline.setHudMode === "function") {
        window.ssOffline.setHudMode(mode);
      } else {
        try { localStorage.setItem("ss_hud_mode", mode); } catch (_) {}
      }
      syncPillHudMode();
      msg("HUD set to " + mode + ".", "ok");
    });

    gfxSel.addEventListener("change", function () {
      const val = gfxSel.value;
      try {
        if (val === "auto") localStorage.removeItem("ss_gfx_backend");
        else localStorage.setItem("ss_gfx_backend", val);
        if (val === "auto" || val === "webgpu") {
          localStorage.removeItem("ss_webgpu_fallback");
        }
        sessionStorage.removeItem("ss_webgl2_autoreload");
      } catch (_) {}
      const lbl = val === "webgl2" ? "WebGL 2.0" : (val === "webgpu" ? "WebGPU" : "Auto");
      const noWebGpu = val === "webgpu" && (!(typeof navigator !== "undefined" && navigator.gpu) ||
        (window.__ssGfxBackend && window.__ssGfxBackend.reason === "cros_gles_guard"));
      if (noWebGpu) {
        msg("WebGPU is unavailable on this GPU/driver — browser will use WebGL 2.", "warn");
      } else {
        msg("Graphics backend saved (" + lbl + ") — reload page to apply.", "ok");
      }
    });

    btnFullscreen.addEventListener("click", toggleFullscreen);
    btnDiag.addEventListener("click", function () {
      if (typeof window.ssDownloadReport === "function") window.ssDownloadReport();
      else msg("Diagnostics report not ready.", "warn");
    });

    if (forceOpen) show(false);

    let tries = 0;
    (function waitForSaves() {
      tries++;
      let ready = false;
      if (ssReady()) {
        try {
          window.ssSave.list();
          ready = true;
        } catch (_) {}
      }
      if (ready) {
        refreshSlots(slotSel);
      } else if (tries < 120) {
        setTimeout(waitForSaves, 1000);
      } else {
        msg("Save filesystem not mounted yet — enter a save slot, then click ↻.", "warn");
      }
    })();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build, { once: true });
  } else {
    build();
  }
})();
