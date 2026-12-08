// ss-save-autocopy.js — Native In-Game Rewind (Restore_Points{slot}) Checkpoint Writer.
// Routes committed FILE_DATA slot writes directly into Silksong's per-slot Restore_Points{1-4}
// directory as valid RestorePointFileWrapper -> RestorePointData .dat files so in-game Rewind works natively.
(function () {
  "use strict";

  const inWorker = typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope;
  if (!inWorker) {
    if (window.__ssAutoCopyInstalled) return;
    window.__ssAutoCopyInstalled = true;
  }

  const HDR = [0,1,0,0,0,255,255,255,255,1,0,0,0,0,0,0,0,6,1,0,0,0];
  const SLOT_RE = /^user(\d+)(?:_[\d.]+)?\.dat$/i;
  const RESTORE_FILE_RE = /^(?:NODEL)?restoreData(\d+)\.dat$/i;
  const TWIN_WINDOW_MS = 800;
  const WORKER_TIMEOUT_MS = 5000;
  const MAX_B64_BYTES = 64 * 1024 * 1024;
  const ROLLING_CAP = 20;
  const DEFAULT_VERSION = "1.0.29315";
  const encoder = new TextEncoder();
  const decoder = new TextDecoder("utf-8", { fatal: true });

  const AES = (function () {
    const S = new Uint8Array(256);
    const IS = new Uint8Array(256);
    const RCON = [0x01,0x02,0x04,0x08,0x10,0x20,0x40,0x80,0x1b,0x36,0x6c,0xd8,0xab,0x4d];

    (function initSbox() {
      let p = 1, q = 1;
      do {
        p = p ^ (p << 1) ^ (p & 0x80 ? 0x11b : 0);
        p &= 0xff;
        q ^= q << 1; q ^= q << 2; q ^= q << 4; q &= 0xff;
        if (q & 0x80) q ^= 0x09;
        q &= 0xff;
        const x = q ^ ((q << 1 | q >> 7) & 0xff) ^ ((q << 2 | q >> 6) & 0xff) ^
          ((q << 3 | q >> 5) & 0xff) ^ ((q << 4 | q >> 4) & 0xff);
        const v = (x ^ 0x63) & 0xff;
        S[p] = v; IS[v] = p;
      } while (p !== 1);
      S[0] = 0x63; IS[0x63] = 0;
    })();

    function xtime(a) {
      return ((a << 1) ^ ((a & 0x80) ? 0x1b : 0)) & 0xff;
    }

    function mul(a, b) {
      let result = 0;
      for (let i = 0; i < 8; i++) {
        if (b & 1) result ^= a;
        const high = a & 0x80;
        a = (a << 1) & 0xff;
        if (high) a ^= 0x1b;
        b >>= 1;
      }
      return result & 0xff;
    }

    function expandKey(key) {
      const words = new Array(60);
      for (let i = 0; i < 8; i++) {
        words[i] = (key[4*i] << 24) | (key[4*i+1] << 16) |
          (key[4*i+2] << 8) | key[4*i+3];
      }
      for (let i = 8; i < 60; i++) {
        let t = words[i - 1];
        if (i % 8 === 0) {
          t = ((t << 8) | (t >>> 24)) >>> 0;
          t = (S[(t>>>24)&0xff]<<24) ^ (S[(t>>>16)&0xff]<<16) ^
            (S[(t>>>8)&0xff]<<8) ^ S[t&0xff];
          t ^= RCON[(i / 8) - 1] << 24;
        } else if (i % 8 === 4) {
          t = (S[(t>>>24)&0xff]<<24) ^ (S[(t>>>16)&0xff]<<16) ^
            (S[(t>>>8)&0xff]<<8) ^ S[t&0xff];
        }
        words[i] = (words[i - 8] ^ t) >>> 0;
      }
      return words;
    }

    function addRoundKey(state, words, round) {
      for (let c = 0; c < 4; c++) {
        const key = words[round * 4 + c];
        state[c] ^= (key >>> 24) & 0xff;
        state[4+c] ^= (key >>> 16) & 0xff;
        state[8+c] ^= (key >>> 8) & 0xff;
        state[12+c] ^= key & 0xff;
      }
    }

    function shiftRows(s) {
      let t;
      t=s[4]; s[4]=s[5]; s[5]=s[6]; s[6]=s[7]; s[7]=t;
      t=s[8]; s[8]=s[10]; s[10]=t; t=s[9]; s[9]=s[11]; s[11]=t;
      t=s[15]; s[15]=s[14]; s[14]=s[13]; s[13]=s[12]; s[12]=t;
    }

    function invShiftRows(s) {
      let t;
      t=s[7]; s[7]=s[6]; s[6]=s[5]; s[5]=s[4]; s[4]=t;
      t=s[8]; s[8]=s[10]; s[10]=t; t=s[9]; s[9]=s[11]; s[11]=t;
      t=s[12]; s[12]=s[13]; s[13]=s[14]; s[14]=s[15]; s[15]=t;
    }

    function mixColumns(s) {
      for (let c = 0; c < 4; c++) {
        const a=s[c], b=s[4+c], d=s[8+c], e=s[12+c];
        s[c] = xtime(a) ^ (xtime(b)^b) ^ d ^ e;
        s[4+c] = a ^ xtime(b) ^ (xtime(d)^d) ^ e;
        s[8+c] = a ^ b ^ xtime(d) ^ (xtime(e)^e);
        s[12+c] = (xtime(a)^a) ^ b ^ d ^ xtime(e);
      }
    }

    function invMixColumns(s) {
      for (let c = 0; c < 4; c++) {
        const a=s[c], b=s[4+c], d=s[8+c], e=s[12+c];
        s[c] = mul(a,14)^mul(b,11)^mul(d,13)^mul(e,9);
        s[4+c] = mul(a,9)^mul(b,14)^mul(d,11)^mul(e,13);
        s[8+c] = mul(a,13)^mul(b,9)^mul(d,14)^mul(e,11);
        s[12+c] = mul(a,11)^mul(b,13)^mul(d,9)^mul(e,14);
      }
    }

    function encryptBlock(input, words) {
      const state = new Uint8Array(16);
      for (let i = 0; i < 16; i++) state[(i % 4) * 4 + Math.floor(i / 4)] = input[i];
      addRoundKey(state, words, 0);
      for (let round = 1; round < 14; round++) {
        for (let i = 0; i < 16; i++) state[i] = S[state[i]];
        shiftRows(state);
        mixColumns(state);
        addRoundKey(state, words, round);
      }
      for (let i = 0; i < 16; i++) state[i] = S[state[i]];
      shiftRows(state);
      addRoundKey(state, words, 14);
      const out = new Uint8Array(16);
      for (let i = 0; i < 16; i++) out[i] = state[(i % 4) * 4 + Math.floor(i / 4)];
      return out;
    }

    function decryptBlock(input, words) {
      const state = new Uint8Array(16);
      for (let i = 0; i < 16; i++) state[(i % 4) * 4 + Math.floor(i / 4)] = input[i];
      addRoundKey(state, words, 14);
      for (let round = 13; round >= 1; round--) {
        invShiftRows(state);
        for (let i = 0; i < 16; i++) state[i] = IS[state[i]];
        addRoundKey(state, words, round);
        invMixColumns(state);
      }
      invShiftRows(state);
      for (let i = 0; i < 16; i++) state[i] = IS[state[i]];
      addRoundKey(state, words, 0);
      const out = new Uint8Array(16);
      for (let i = 0; i < 16; i++) out[i] = state[(i % 4) * 4 + Math.floor(i / 4)];
      return out;
    }

    return {
      ecbEncrypt: function (data, key) {
        if (!data.length || data.length % 16) throw new Error("Invalid AES block length.");
        const words = expandKey(key);
        const out = new Uint8Array(data.length);
        for (let i = 0; i < data.length; i += 16) {
          out.set(encryptBlock(data.subarray(i, i + 16), words), i);
        }
        return out;
      },
      ecbDecrypt: function (data, key) {
        if (!data.length || data.length % 16) throw new Error("Invalid AES ciphertext length.");
        const words = expandKey(key);
        const out = new Uint8Array(data.length);
        for (let i = 0; i < data.length; i += 16) {
          out.set(decryptBlock(data.subarray(i, i + 16), words), i);
        }
        return out;
      },
    };
  })();

  const KEY = encoder.encode("UKu52ePUBwetZ9wNX88o54dnfKRu0T1l");

  function b64ToBytes(text) {
    const binary = atob(text);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  }

  function bytesToB64(bytes) {
    const chunks = [];
    for (let i = 0; i < bytes.length; i += 0x8000) {
      chunks.push(String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)));
    }
    return btoa(chunks.join(""));
  }

  function pkcs7Pad(bytes) {
    const pad = 16 - (bytes.length % 16);
    const out = new Uint8Array(bytes.length + pad);
    out.set(bytes);
    out.fill(pad, bytes.length);
    return out;
  }

  function pkcs7Unpad(bytes) {
    if (!bytes.length || bytes.length % 16) throw new Error("Invalid padded plaintext length.");
    const pad = bytes[bytes.length - 1];
    if (pad < 1 || pad > 16 || pad > bytes.length) throw new Error("Invalid PKCS7 padding.");
    for (let i = bytes.length - pad; i < bytes.length; i++) {
      if (bytes[i] !== pad) throw new Error("Inconsistent PKCS7 padding.");
    }
    return bytes.subarray(0, bytes.length - pad);
  }

  function lengthPrefix(length) {
    const bytes = [];
    let rem = length >>> 0;
    do {
      const low = rem & 0x7f;
      rem >>>= 7;
      bytes.push(low | (rem ? 0x80 : 0));
    } while (rem);
    return bytes;
  }

  function looksLikeDat(bytes) {
    if (!bytes || bytes.length < HDR.length + 1 + 24 + 1 ||
        bytes[bytes.length - 1] !== 0x0b) return false;
    for (let i = 0; i < HDR.length; i++) {
      if (bytes[i] !== HDR[i]) return false;
    }
    return true;
  }

  function decodeSave(bytes) {
    try {
      if (!looksLikeDat(bytes)) return null;
      const end = bytes.length - 1;
      let position = HDR.length;
      let declared = 0;
      let terminated = false;
      for (let i = 0; i < 5; i++) {
        if (position >= end) return null;
        const byte = bytes[position++];
        declared += (byte & 0x7f) * Math.pow(128, i);
        if (!(byte & 0x80)) {
          terminated = true;
          break;
        }
      }
      if (!terminated || !declared || declared > MAX_B64_BYTES ||
          declared !== end - position || declared % 4) return null;

      const text = decoder.decode(bytes.subarray(position, end));
      if (/[^A-Za-z0-9+/=]/.test(text)) return null;
      const cipher = b64ToBytes(text);
      if (!cipher.length || cipher.length % 16) return null;
      return decoder.decode(pkcs7Unpad(AES.ecbDecrypt(cipher, KEY)));
    } catch (_) {
      return null;
    }
  }

  function encodeSave(jsonString) {
    const plain = encoder.encode(jsonString);
    const cipher = AES.ecbEncrypt(pkcs7Pad(plain), KEY);
    const b64Bytes = encoder.encode(bytesToB64(cipher));
    const prefix = lengthPrefix(b64Bytes.length);
    const out = new Uint8Array(HDR.length + prefix.length + b64Bytes.length + 1);
    out.set(HDR, 0);
    out.set(prefix, HDR.length);
    out.set(b64Bytes, HDR.length + prefix.length);
    out[out.length - 1] = 0x0b;
    return out;
  }

  function formatDates(ms) {
    const d = new Date(Number.isFinite(ms) ? ms : Date.now());
    const yyyy = String(d.getFullYear());
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return {
      dateOnly: yyyy + "/" + mm + "/" + dd,
      dateTime: yyyy + "/" + mm + "/" + dd + " " + hh + ":" + min,
    };
  }

  function buildRestorePointDat(rawDatBytes, pointNumber, timestampMs) {
    const json = decodeSave(rawDatBytes);
    if (!json) return null;
    let obj;
    try { obj = JSON.parse(json); } catch (_) { return null; }
    if (!obj || typeof obj !== "object" || !obj.playerData || typeof obj.playerData !== "object") {
      return null;
    }
    const pd = obj.playerData;
    const version = (typeof pd.version === "string" && pd.version.trim()) ? pd.version.trim() : DEFAULT_VERSION;
    const dates = formatDates(timestampMs);

    const innerObj = {
      saveGameData: {
        playerData: pd,
        sceneData: obj.sceneData && typeof obj.sceneData === "object" ? obj.sceneData : {},
      },
      date: dates.dateOnly,
      version: version,
      autoSaveName: 0,
    };
    const innerDat = encodeSave(JSON.stringify(innerObj));

    const wrapperObj = {
      data: bytesToB64(innerDat),
      date: dates.dateOnly,
      version: version,
      number: Number.isFinite(pointNumber) && pointNumber > 0 ? Math.floor(pointNumber) : 1,
      identifier: "NONE",
    };
    const wrapperDat = encodeSave(JSON.stringify(wrapperObj));
    return {
      wrapperBytes: wrapperDat,
      scene: typeof pd.respawnScene === "string" ? pd.respawnScene : null,
      version: version,
    };
  }

  if (inWorker) {
    self.addEventListener("message", function (event) {
      const req = event.data || {};
      const out = buildRestorePointDat(req.bytes, req.number, req.timestampMs);
      if (out && out.wrapperBytes) {
        self.postMessage(out, [out.wrapperBytes.buffer]);
      } else {
        self.postMessage(null);
      }
    });
    return;
  }

  const workerScript = document.currentScript?.src;
  let worker = null;
  let workerDisabled = !workerScript || typeof Worker !== "function";

  function encodeRestoreOffMainThread(bytes, number, timestampMs, canRetry = true) {
    if (workerDisabled) {
      return Promise.resolve(buildRestorePointDat(bytes, number, timestampMs));
    }
    return new Promise(function (resolve) {
      let settled = false;
      const timer = setTimeout(function () {
        if (!finish()) return;
        worker?.terminate();
        worker = null;
        resolve(canRetry ? encodeRestoreOffMainThread(bytes, number, timestampMs, false) : null);
      }, WORKER_TIMEOUT_MS);

      function finish() {
        if (settled) return false;
        settled = true;
        clearTimeout(timer);
        if (worker) {
          worker.onerror = null;
          worker.onmessageerror = null;
          worker.onmessage = null;
        }
        return true;
      }

      function fallback(event) {
        event?.preventDefault();
        if (!finish()) return;
        worker?.terminate();
        worker = null;
        workerDisabled = true;
        resolve(buildRestorePointDat(bytes, number, timestampMs));
      }

      try {
        if (!worker) worker = new Worker(workerScript);
        worker.onerror = fallback;
        worker.onmessageerror = fallback;
        worker.onmessage = function (event) {
          if (finish()) resolve(event.data);
        };
        const copy = bytes.slice();
        worker.postMessage({ bytes: copy, number: number, timestampMs: timestampMs }, [copy.buffer]);
      } catch (_) {
        fallback();
      }
    });
  }

  function rowBytes(value) {
    const contents = value && value.contents;
    const source = contents != null ? contents : value;
    if (source instanceof Uint8Array) return source;
    if (source instanceof ArrayBuffer) return new Uint8Array(source);
    if (ArrayBuffer.isView(source)) {
      return new Uint8Array(source.buffer, source.byteOffset, source.byteLength);
    }
    return null;
  }

  function parseSlotKey(key) {
    if (typeof key !== "string") return null;
    const name = key.split("/").pop();
    const m = SLOT_RE.exec(name);
    if (!m) return null;
    const slotNum = parseInt(m[1], 10);
    if (!Number.isFinite(slotNum) || slotNum < 1 || slotNum > 4) return null;
    const dir = key.slice(0, key.lastIndexOf("/"));
    return { name: name, base: "user" + slotNum, slotNum: slotNum, dir: dir };
  }

  function digestBytes(bytes) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < bytes.length; i++) {
      hash = Math.imul(hash ^ bytes[i], 0x01000193);
    }
    return (hash >>> 0).toString(16);
  }

  function equalBytes(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }

  const own = function (obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  };

  function isDirNode(node) {
    return Boolean(node && node.contents != null &&
      typeof node.contents === "object" &&
      !ArrayBuffer.isView(node.contents) &&
      !(node.contents instanceof ArrayBuffer) &&
      !Array.isArray(node.contents));
  }

  function moduleHelper(mod, moduleName, fsName) {
    if (mod && typeof mod[moduleName] === "function") return mod[moduleName].bind(mod);
    if (mod && mod.FS && typeof mod.FS[fsName] === "function") return mod.FS[fsName].bind(mod.FS);
    return null;
  }

  function getUnityMount() {
    const mod = (window.unityInstance && window.unityInstance.Module) || window.Module;
    const root = mod && mod.__unityIdbfsMount;
    if (!root || !root.mount || !root.mount.type) return null;
    return {
      mod: mod,
      root: root,
      mount: root.mount,
      idbfs: root.mount.type,
      mountpoint: String(root.mount.mountpoint || "/idbfs").replace(/\/+$/, ""),
    };
  }

  function walkFromMount(ctx, fullPath) {
    if (!ctx || !fullPath) return null;
    const norm = String(fullPath).replace(/\/+/g, "/").replace(/\/$/, "");
    const mp = ctx.mountpoint;
    if (norm === mp) return ctx.root;
    if (norm.indexOf(mp + "/") !== 0) return null;
    const parts = norm.slice(mp.length + 1).split("/").filter(Boolean);
    let cur = ctx.root;
    for (let i = 0; i < parts.length; i++) {
      if (!isDirNode(cur) || !own(cur.contents, parts[i])) return null;
      cur = cur.contents[parts[i]];
    }
    return cur;
  }

  function ensureDirUnderMount(ctx, dirPath) {
    const existing = walkFromMount(ctx, dirPath);
    if (isDirNode(existing)) return existing;
    if (!ctx || !dirPath) return null;
    const createPath = moduleHelper(ctx.mod, "FS_createPath", "createPath");
    if (!createPath) return null;
    const norm = String(dirPath).replace(/\/+/g, "/").replace(/\/$/, "");
    const mp = ctx.mountpoint;
    if (norm.indexOf(mp + "/") !== 0) return null;
    const parts = norm.slice(mp.length + 1).split("/").filter(Boolean);
    let curNode = ctx.root;
    let curPath = mp;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!isDirNode(curNode)) return null;
      const nextPath = curPath + "/" + part;
      if (!own(curNode.contents, part)) {
        try {
          createPath(curPath, part, true, true);
          if (typeof ctx.idbfs.__ssNoteDirty === "function") {
            ctx.idbfs.__ssNoteDirty(ctx.mount, nextPath);
          }
        } catch (_) {
          return null;
        }
      }
      curNode = curNode.contents[part];
      curPath = nextPath;
    }
    return isDirNode(curNode) ? curNode : null;
  }

  function inspectRestoreDirNode(dirNode, restoreDir) {
    let maxNum = 0;
    const rolling = [];
    if (!isDirNode(dirNode)) return { maxNum: 0, rolling: rolling };
    const names = Object.keys(dirNode.contents);
    for (let i = 0; i < names.length; i++) {
      const nm = names[i];
      if (nm === "." || nm === "..") continue;
      const m = RESTORE_FILE_RE.exec(nm);
      if (!m) continue;
      const num = parseInt(m[1], 10);
      if (Number.isFinite(num) && num > maxNum) maxNum = num;
      if (!/^NODEL/i.test(nm)) {
        rolling.push({ name: nm, num: num || 0, path: restoreDir + "/" + nm });
      }
    }
    rolling.sort(function (a, b) { return a.num - b.num; });
    return { maxNum: maxNum, rolling: rolling };
  }

  function waitForMountIdle(mount, maxMs) {
    const deadline = Date.now() + (maxMs || 2500);
    return new Promise(function (resolve) {
      function tick() {
        if (!mount || (!mount.idbPersistState && !mount.syncing) || Date.now() >= deadline) {
          resolve();
          return;
        }
        setTimeout(tick, 50);
      }
      tick();
    });
  }

  let writeCount = 0;
  let lastSlotNum = null;
  let lastAt = 0;
  let lastBase = null;
  let lastDir = null;
  let lastLen = 0;
  let lastDigest = null;
  let lastBytes = null;
  let queue = Promise.resolve();

  async function persistRestorePoint(slotInfo, rawDatBytes, timestampMs) {
    const ctx = getUnityMount();
    if (!ctx || !slotInfo.dir) return false;
    const restoreDir = slotInfo.dir + "/Restore_Points" + slotInfo.slotNum;
    const dirNode = ensureDirUnderMount(ctx, restoreDir);
    if (!dirNode) return false;

    const existing = inspectRestoreDirNode(dirNode, restoreDir);
    const nextNum = existing.maxNum + 1;
    const built = await encodeRestoreOffMainThread(rawDatBytes, nextNum, timestampMs);
    if (!built || !built.wrapperBytes) return false;

    const ctx2 = getUnityMount();
    if (!ctx2) return false;
    const dirNode2 = ensureDirUnderMount(ctx2, restoreDir);
    if (!dirNode2) return false;

    // Trim oldest rolling restore points above ROLLING_CAP - 1 before writing
    const current = inspectRestoreDirNode(dirNode2, restoreDir);
    const excess = current.rolling.length - (ROLLING_CAP - 1);
    const unlinkFn = moduleHelper(ctx2.mod, "FS_unlink", "unlink");
    for (let i = 0; i < excess; i++) {
      const victim = current.rolling[i];
      try {
        if (unlinkFn) {
          try { unlinkFn(victim.path); } catch (_) {}
        }
        if (own(dirNode2.contents, victim.name)) {
          delete dirNode2.contents[victim.name];
        }
        if (typeof ctx2.idbfs.__ssNoteDeleted === "function") {
          ctx2.idbfs.__ssNoteDeleted(ctx2.mount, victim.path);
        }
      } catch (_) {}
    }

    const outName = "restoreData" + nextNum + ".dat";
    const outPath = restoreDir + "/" + outName;
    try {
      const bytesCopy = built.wrapperBytes.slice();
      if (!own(dirNode2.contents, outName)) {
        const createFile = moduleHelper(ctx2.mod, "FS_createDataFile", "createDataFile");
        if (!createFile) throw new Error("FS_createDataFile unavailable on Unity Module");
        createFile(restoreDir, outName, bytesCopy, true, true);
      }
      const fileNode = dirNode2.contents[outName];
      if (!fileNode || isDirNode(fileNode)) {
        throw new Error("Restore point node creation failed: " + outName);
      }
      fileNode.contents = bytesCopy.slice();
      fileNode.usedBytes = bytesCopy.length;
      fileNode.timestamp = Date.now();
      if (fileNode.mount) fileNode.isModified = true;
      if (typeof ctx2.idbfs.__ssNoteDirty === "function") {
        ctx2.idbfs.__ssNoteDirty(ctx2.mount, outPath);
      }

      await waitForMountIdle(ctx2.mount, 2500);
      if (typeof ctx2.idbfs.syncfs === "function") {
        await new Promise(function (resolve) {
          try {
            ctx2.idbfs.syncfs(ctx2.mount, false, function (err) {
              if (err) console.warn("[ss-rewind] syncfs warning:", err);
              resolve();
            });
          } catch (_) {
            resolve();
          }
        });
      }

      writeCount++;
      lastSlotNum = slotInfo.slotNum;
      lastAt = timestampMs || Date.now();
      console.log("[ss-rewind] ✓ saved in-game rewind point " + outPath + " (" + bytesCopy.byteLength + " B)");
      return true;
    } catch (err) {
      console.warn("[ss-rewind] write failed:", err && err.message ? err.message : err);
      return false;
    }
  }

  function queueSlotWrite(key, bytes) {
    if (window.__ssSaveImporting > 0 || !looksLikeDat(bytes)) return;
    const info = parseSlotKey(key);
    if (!info) return;
    const at = Date.now();
    queue = queue.then(async function () {
      const digest = digestBytes(bytes);
      if (info.base === lastBase && info.dir === lastDir &&
          at - lastAt < TWIN_WINDOW_MS &&
          bytes.length === lastLen && digest === lastDigest &&
          equalBytes(bytes, lastBytes)) {
        return;
      }
      lastBase = info.base;
      lastDir = info.dir;
      lastLen = bytes.length;
      lastDigest = digest;
      lastBytes = bytes;
      await persistRestorePoint(info, bytes, at);
    }).catch(function () {});
  }

  // One-time migration from legacy IndexedDB ss_save_autobackup_v1 into Restore_Points{slot}
  function migrateLegacyVaultIfNeeded() {
    if (typeof indexedDB === "undefined" || !indexedDB) return;
    const ctx = getUnityMount();
    if (!ctx) return;

    const req = indexedDB.open("ss_save_autobackup_v1", 1);
    req.onupgradeneeded = function (ev) {
      if (ev.oldVersion === 0) {
        try { req.transaction.abort(); } catch (_) {}
      }
    };
    req.onerror = function () {};
    req.onsuccess = function () {
      const db = req.result;
      if (!db.objectStoreNames.contains("backups")) {
        try { db.close(); } catch (_) {}
        return;
      }
      try {
        const tx = db.transaction("backups", "readonly");
        const getAll = tx.objectStore("backups").getAll();
        getAll.onsuccess = function () {
          const rows = Array.isArray(getAll.result) ? getAll.result : [];
          try { db.close(); } catch (_) {}
          if (!rows.length) {
            try { indexedDB.deleteDatabase("ss_save_autobackup_v1"); } catch (_) {}
            return;
          }
          // Locate default directory under IDBFS mount
          let defaultDir = null;
          try {
            const saves = (window.ssSave && window.ssSave.list && window.ssSave.list()) || [];
            if (saves.length) defaultDir = saves[0].slice(0, saves[0].lastIndexOf("/"));
          } catch (_) {}
          if (!defaultDir) return;

          rows.sort(function (a, b) { return (a.savedAtMs || 0) - (b.savedAtMs || 0); });
          queue = queue.then(async function () {
            const ctxNow = getUnityMount();
            if (!ctxNow) return;
            for (let i = 0; i < rows.length; i++) {
              const r = rows[i];
              const m = /^user(\d+)\.dat$/i.exec(r.slot || "");
              if (!m || !r.bytes) continue;
              const slotNum = parseInt(m[1], 10);
              const restoreDir = defaultDir + "/Restore_Points" + slotNum;
              const existingNode = walkFromMount(ctxNow, restoreDir);
              if (inspectRestoreDirNode(existingNode, restoreDir).maxNum > 0) continue; // already has points
              const u8 = r.bytes instanceof Uint8Array ? r.bytes : new Uint8Array(r.bytes);
              if (looksLikeDat(u8)) {
                await persistRestorePoint({ slotNum: slotNum, dir: defaultDir, base: "user" + slotNum }, u8, r.savedAtMs || Date.now());
              }
            }
            try { indexedDB.deleteDatabase("ss_save_autobackup_v1"); } catch (_) {}
          }).catch(function () {});
        };
      } catch (_) {
        try { db.close(); } catch (_) {}
      }
    };
  }

  let migrationScheduled = false;
  function maybeScheduleMigration() {
    if (migrationScheduled) return;
    const ctx = getUnityMount();
    if (!ctx) return;
    migrationScheduled = true;
    setTimeout(migrateLegacyVaultIfNeeded, 1500);
  }

  const pendingByTx = typeof WeakMap === "function" ? new WeakMap() : null;

  function enqueueCommittedSlotWrite(tx, key, snapshot) {
    if (!tx || !pendingByTx || typeof tx.addEventListener !== "function") {
      queueSlotWrite(key, snapshot);
      return;
    }
    let txQueue = pendingByTx.get(tx);
    if (!txQueue) {
      txQueue = new Map();
      pendingByTx.set(tx, txQueue);
      const discard = function () {
        pendingByTx.delete(tx);
        txQueue.clear();
      };
      tx.addEventListener("complete", function () {
        pendingByTx.delete(tx);
        if (window.__ssSaveImporting > 0) {
          txQueue.clear();
          return;
        }
        txQueue.forEach(function (val, slotKey) { queueSlotWrite(slotKey, val); });
        txQueue.clear();
      }, { once: true });
      tx.addEventListener("abort", discard, { once: true });
    }
    txQueue.set(key, snapshot);
  }

  function wrapStoreWrite(name) {
    const orig = IDBObjectStore.prototype[name];
    if (typeof orig !== "function" || orig.__ssAutoWrap) return;

    function wrapped() {
      const args = Array.prototype.slice.call(arguments);
      const req = orig.apply(this, args);
      try {
        maybeScheduleMigration();
        if (!this || this.name !== "FILE_DATA") return req;
        if (window.__ssSaveImporting > 0) return req;
        if (!req || typeof req.addEventListener !== "function") return req;
        const storeTx = this.transaction || null;

        const value = args[0];
        let key = args.length >= 2 && typeof args[1] === "string" ? args[1] : null;
        if (!key && value && typeof value === "object" && typeof this.keyPath === "string") {
          let candidate = value;
          const parts = this.keyPath.split(".");
          for (let i = 0; i < parts.length && candidate != null; i++) candidate = candidate[parts[i]];
          if (typeof candidate === "string") key = candidate;
        }
        if (!parseSlotKey(key)) return req;

        const bytes = rowBytes(value);
        if (!bytes || bytes.length > MAX_B64_BYTES + HDR.length + 6) return req;
        const snapshot = bytes.slice();
        req.addEventListener("success", function () {
          try {
            if (window.__ssSaveImporting > 0) return;
            enqueueCommittedSlotWrite(req.transaction || storeTx, key, snapshot);
          } catch (_) {}
        }, { once: true });
      } catch (_) {}
      return req;
    }

    wrapped.__ssAutoWrap = true;
    wrapped.__orig = orig;
    IDBObjectStore.prototype[name] = wrapped;
  }

  if (typeof IDBObjectStore !== "undefined") {
    wrapStoreWrite("put");
    wrapStoreWrite("add");
  }

  window.__ssAutoCopy = {
    state: function () {
      return { writeCount: writeCount, lastSlotNum: lastSlotNum, lastAt: lastAt };
    },
    flush: function () {
      return queue;
    },
    writeRestorePointForSlot: async function (slotNameOrNum) {
      const m = /(\d+)/.exec(String(slotNameOrNum || "1"));
      const slotNum = m ? parseInt(m[1], 10) : 1;
      const slotFile = "user" + slotNum + ".dat";
      if (!window.ssSave || typeof window.ssSave.readRaw !== "function") {
        throw new Error("save-tools.js not loaded yet");
      }
      const raw = window.ssSave.readRaw(slotFile);
      const dir = raw.path.slice(0, raw.path.lastIndexOf("/"));
      return persistRestorePoint({ name: raw.name, base: "user" + slotNum, slotNum: slotNum, dir: dir }, raw.bytes, Date.now());
    },
  };
})();
