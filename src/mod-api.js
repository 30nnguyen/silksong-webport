(function () {
  "use strict";

  if (window.ssMods) return;

  const VERSION = "1.0.0";
  const EVENTS = new Set([
    "game:ready",
    "save:imported",
    "memory:cleaned",
    "offline-cache:cleared",
  ]);
  const MAX_FILES = 32;
  const MAX_FILE_BYTES = 1024 * 1024;
  const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
  const plugins = new Map();
  const listeners = new Map();
  const loadedFiles = new Set();
  const replayed = new Map();

  function validateEvent(name) {
    if (!EVENTS.has(name)) throw new Error("Unsupported mod event: " + name);
  }

  function on(name, callback) {
    validateEvent(name);
    if (typeof callback !== "function") throw new TypeError("Event listener must be a function.");
    let callbacks = listeners.get(name);
    if (!callbacks) {
      callbacks = new Set();
      listeners.set(name, callbacks);
    }
    callbacks.add(callback);
    if (replayed.has(name)) callback(replayed.get(name));
    return function () {
      callbacks.delete(callback);
      if (!callbacks.size) listeners.delete(name);
    };
  }

  function emit(name, detail) {
    if (!EVENTS.has(name)) return;
    if (name === "game:ready") replayed.set(name, detail);
    const callbacks = listeners.get(name);
    if (!callbacks) return;
    Array.from(callbacks).forEach(function (callback) {
      try {
        callback(detail);
      } catch (error) {
        console.error("[ssMods] listener failed for " + name + ":", error);
      }
    });
  }

  function register(name, activate) {
    if (typeof name !== "string" || !/^[\w.-]{1,64}$/.test(name)) {
      throw new TypeError("Plugin name must be 1–64 letters, numbers, dots, underscores, or hyphens.");
    }
    if (typeof activate !== "function") throw new TypeError("Plugin activate must be a function.");
    if (plugins.has(name)) throw new Error("Plugin already registered: " + name);

    const cleanups = [];
    const pluginApi = Object.freeze({
      version: VERSION,
      on: function (eventName, callback) {
        const unsubscribe = on(eventName, callback);
        cleanups.push(unsubscribe);
        return unsubscribe;
      },
    });

    plugins.set(name, { name: name, cleanups: cleanups });
    try {
      activate(pluginApi);
    } catch (error) {
      cleanups.forEach(function (cleanup) { cleanup(); });
      plugins.delete(name);
      throw error;
    }
    return { name: name, version: VERSION };
  }

  async function loadFiles(fileList) {
    const files = Array.from(fileList || [])
      .filter(function (file) { return /\.js$/i.test(file.name || ""); })
      .sort(function (a, b) {
        const left = a.webkitRelativePath || a.name;
        const right = b.webkitRelativePath || b.name;
        return left.localeCompare(right);
      });

    if (!files.length) throw new Error("The selected folder contains no JavaScript mod files.");
    if (files.length > MAX_FILES) throw new Error("Select at most " + MAX_FILES + " JavaScript mod files.");

    let totalBytes = 0;
    files.forEach(function (file) {
      if (!Number.isSafeInteger(file.size) || file.size < 0 || file.size > MAX_FILE_BYTES) {
        throw new Error((file.name || "A mod file") + " exceeds the 1 MiB per-file limit.");
      }
      totalBytes += file.size;
    });
    if (totalBytes > MAX_TOTAL_BYTES) throw new Error("The selected mods exceed the 4 MiB total limit.");

    const before = new Set(plugins.keys());
    const result = { loadedFiles: [], plugins: [], errors: [] };
    for (const file of files) {
      const path = file.webkitRelativePath || file.name;
      if (loadedFiles.has(path)) {
        result.errors.push(path + " was already loaded.");
        continue;
      }
      try {
        const source = await file.text();
        const sourceLabel = path.replace(/[^\w./-]/g, "_");
        const execute = new Function(source + "\n//# sourceURL=ss-mod/" + sourceLabel);
        execute();
        loadedFiles.add(path);
        result.loadedFiles.push(path);
      } catch (error) {
        result.errors.push(path + ": " + (error && error.message ? error.message : String(error)));
      }
    }
    result.plugins = Array.from(plugins.keys()).filter(function (name) { return !before.has(name); });
    return result;
  }

  window.__ssEmitModEvent = emit;
  window.ssMods = Object.freeze({
    version: VERSION,
    register: register,
    on: on,
    loadFiles: loadFiles,
    list: function () { return Array.from(plugins.keys()); },
  });
})();
