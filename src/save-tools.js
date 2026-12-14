// save-tools.reconciled956.js — Task 956.
// Player-slot export/import through Unity's live MEMFS / IDBFS mount.
// Envelope: [22-byte header][7-bit length][base64 AES-256-ECB JSON][0x0B].
(function () {
  "use strict";

  if (window.__ssSaveToolsInstalled) return;
  window.__ssSaveToolsInstalled = true;

  const MAX_B64_BYTES = 64 * 1024 * 1024;
  const IMPORT_POLL_MS = 50;
  const IMPORT_WAIT_MS = 2500;
  const SLOT_RE = /^user\d+(?:_[\d.]+)?\.dat$/i;
  const BARE_SLOT_RE = /^user\d+\.dat$/i;
  const own = function (object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  };
  const encoder = new TextEncoder();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let importInFlight = false;

  function getModule() {
    return (window.unityInstance && window.unityInstance.Module) || window.Module;
  }

  function getMount() {
    const module = getModule();
    if (!module) throw new Error("Unity Module not found — is the application loaded?");
    const root = module.__unityIdbfsMount;
    if (!root || !root.mount || !root.mount.type) {
      throw new Error("__unityIdbfsMount not ready — the save filesystem isn't mounted yet. " +
        "Get past the title screen and try again.");
    }
    return root;
  }

  function isDirNode(node) {
    return Boolean(node && node.contents != null &&
      typeof node.contents === "object" &&
      !ArrayBuffer.isView(node.contents) &&
      !(node.contents instanceof ArrayBuffer) &&
      !Array.isArray(node.contents));
  }

  function nodeBytes(node) {
    if (!node || !node.contents) return new Uint8Array(0);
    const contents = node.contents;
    let bytes;
    if (contents instanceof Uint8Array) bytes = contents;
    else if (contents instanceof ArrayBuffer) bytes = new Uint8Array(contents);
    else if (ArrayBuffer.isView(contents)) {
      bytes = new Uint8Array(contents.buffer, contents.byteOffset, contents.byteLength);
    } else if (Array.isArray(contents)) {
      bytes = new Uint8Array(contents);
    } else {
      throw new Error("Save file does not contain a byte array.");
    }
    const used = Number.isInteger(node.usedBytes) && node.usedBytes >= 0
      ? Math.min(node.usedBytes, bytes.length)
      : bytes.length;
    return bytes.subarray(0, used);
  }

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
  const C_HEADER = [0,1,0,0,0,255,255,255,255,1,0,0,0,0,0,0,0,6,1,0,0,0];

  function b64encodeBytes(bytes) {
    const chunks = [];
    for (let i = 0; i < bytes.length; i += 0x8000) {
      chunks.push(String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)));
    }
    return btoa(chunks.join(""));
  }

  function b64decodeToBytes(text) {
    const binary = atob(text);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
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
    if (pad < 1 || pad > 16 || pad > bytes.length) {
      throw new Error("Corrupt save: invalid PKCS7 padding.");
    }
    for (let i = bytes.length - pad; i < bytes.length; i++) {
      if (bytes[i] !== pad) throw new Error("Corrupt save: inconsistent PKCS7 padding.");
    }
    return bytes.subarray(0, bytes.length - pad);
  }

  function lengthPrefix(length) {
    if (!Number.isSafeInteger(length) || length < 0 || length > MAX_B64_BYTES) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }
    const bytes = [];
    do {
      const low = length % 128;
      length = Math.floor(length / 128);
      bytes.push(low | (length ? 0x80 : 0));
    } while (length);
    return bytes;
  }

  function looksLikeDat(bytes) {
    if (!bytes || bytes.length < C_HEADER.length + 3) return false;
    for (let i = 0; i < C_HEADER.length; i++) {
      if (bytes[i] !== C_HEADER[i]) return false;
    }
    return bytes[bytes.length - 1] === 0x0b;
  }

  function decodeSave(fileBytes) {
    if (!fileBytes || fileBytes.length < C_HEADER.length + 1 + 24 + 1) {
      throw new Error("Save file is too short.");
    }
    for (let i = 0; i < C_HEADER.length; i++) {
      if (fileBytes[i] !== C_HEADER[i]) throw new Error("Invalid save header.");
    }
    const end = fileBytes.length - 1;
    if (fileBytes[end] !== 0x0b) throw new Error("Missing save terminator.");

    let position = C_HEADER.length;
    let declared = 0;
    let terminated = false;
    for (let i = 0; i < 5; i++) {
      if (position >= end) throw new Error("Truncated save length prefix.");
      const byte = fileBytes[position++];
      declared += (byte & 0x7f) * Math.pow(128, i);
      if (!(byte & 0x80)) {
        terminated = true;
        break;
      }
    }
    if (!terminated) throw new Error("Invalid save length prefix.");
    if (declared > MAX_B64_BYTES) throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    if (declared !== end - position) throw new Error("Save base64 byte count does not match its length prefix.");
    if (!declared || declared % 4) throw new Error("Invalid save base64 length.");

    const text = decoder.decode(fileBytes.subarray(position, end));
    if (/[^A-Za-z0-9+/=]/.test(text)) throw new Error("Invalid save base64 characters.");
    const paddingAt = text.indexOf("=");
    if (paddingAt !== -1 &&
        (paddingAt < text.length - 2 || !/^={1,2}$/.test(text.slice(paddingAt)))) {
      throw new Error("Invalid save base64 padding.");
    }

    let cipher;
    try { cipher = b64decodeToBytes(text); }
    catch (_) { throw new Error("Invalid save base64 encoding."); }

    if (!cipher.length || cipher.length % 16) {
      throw new Error("Corrupt save: AES ciphertext is not a whole number of blocks.");
    }
    return decoder.decode(pkcs7Unpad(AES.ecbDecrypt(cipher, KEY)));
  }

  function encodeSave(json) {
    if (typeof json !== "string") throw new Error("Save payload must serialize to a JSON string.");
    if (json.length > MAX_B64_BYTES) throw new Error("Save base64 payload exceeds the 64 MiB limit.");

    const plain = encoder.encode(json);
    const paddedLength = plain.length + 16 - (plain.length % 16);
    if (4 * Math.ceil(paddedLength / 3) > MAX_B64_BYTES) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }

    const cipher = AES.ecbEncrypt(pkcs7Pad(plain), KEY);
    const base64 = b64encodeBytes(cipher);
    if (base64.length > MAX_B64_BYTES) throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    const base64Bytes = encoder.encode(base64);
    const prefix = lengthPrefix(base64Bytes.length);
    const out = new Uint8Array(C_HEADER.length + prefix.length + base64Bytes.length + 1);
    let offset = 0;
    out.set(C_HEADER, offset); offset += C_HEADER.length;
    out.set(prefix, offset); offset += prefix.length;
    out.set(base64Bytes, offset); offset += base64Bytes.length;
    out[offset] = 0x0b;
    return out;
  }

  function findSaves() {
    const root = getMount();
    const found = [];

    function walk(node, path, depth) {
      if (depth > 6 || !isDirNode(node)) return;
      for (const name in node.contents) {
        if (!own(node.contents, name) || name === "." || name === "..") continue;
        const child = node.contents[name];
        const full = path + "/" + name;
        if (isDirNode(child)) {
          if (/restore_?points|backup/i.test(name)) continue;
          walk(child, full, depth + 1);
        } else if (child && SLOT_RE.test(name)) {
          found.push({ path: full, node: child, parent: node, name: name });
        }
      }
    }

    walk(root, "/idbfs", 0);
    found.sort(function (a, b) {
      return a.name.localeCompare(b.name, undefined, { numeric: true });
    });
    return found;
  }

  function resolveSave(nameOrPath) {
    const all = findSaves();
    if (!all.length) {
      throw new Error("No player-slot saves (userN.dat) found under /idbfs. " +
        "Create/enter a save slot first, then retry.");
    }
    if (nameOrPath == null || nameOrPath === "") {
      return all.find(function (save) { return BARE_SLOT_RE.test(save.name); }) || all[0];
    }
    if (typeof nameOrPath !== "string") throw new Error("Save name/path must be a string.");

    const wanted = nameOrPath.replace(/\\/g, "/");
    const slash = wanted.lastIndexOf("/");
    const leaf = wanted.slice(slash + 1).toLowerCase();
    const directory = slash >= 0 ? wanted.slice(0, slash).toLowerCase() : null;
    function inDirectory(save) {
      return directory === null ||
        save.path.slice(0, save.path.lastIndexOf("/")).toLowerCase() === directory;
    }

    let matches = all.filter(function (save) {
      return inDirectory(save) && save.name.toLowerCase() === leaf;
    });

    if (!matches.length && BARE_SLOT_RE.test(leaf)) {
      const base = leaf.replace(/\.dat$/i, "");
      const twin = new RegExp("^" + base + "_[\\d.]+\\.dat$", "i");
      matches = all.filter(function (save) {
        return inDirectory(save) && twin.test(save.name);
      });
    }

    if (!matches.length) {
      throw new Error("Save '" + nameOrPath + "' not found. Available slots:\n  " +
        all.map(function (save) { return save.path; }).join("\n  "));
    }
    if (new Set(matches.map(function (save) { return save.parent; })).size > 1) {
      throw new Error("Save directory is ambiguous; pass a full save path.");
    }
    return matches[0];
  }

  // Resolve a destination without creating or modifying any MEMFS entry.
  function resolveImportSave(nameOrPath) {
    const all = findSaves();
    const parents = Array.from(new Set(all.map(function (save) { return save.parent; })));
    if (nameOrPath != null && typeof nameOrPath !== "string") {
      throw new Error("Save name/path must be a string.");
    }

    const requested = (nameOrPath || "").replace(/\\/g, "/");
    const explicitPath = requested.indexOf("/") !== -1;

    // Check this before returning an existing bare-slot match.
    if (!explicitPath && parents.length > 1) {
      throw new Error("Save directory is ambiguous; pass an existing full bare-slot path.");
    }

    if (explicitPath) {
      const existing = all.find(function (save) {
        return save.path.toLowerCase() === requested.toLowerCase();
      });
      if (existing) {
        if (!BARE_SLOT_RE.test(existing.name)) {
          throw new Error("Choose an existing full bare-slot path or a bare slot such as user1.dat.");
        }
        return {
          path: existing.path,
          name: existing.name,
          parent: existing.parent,
          node: existing.node,
          directoryPlan: null,
        };
      }
      const normReq = requested.replace(/\/+/g, "/");
      const slashIdx = normReq.lastIndexOf("/");
      const reqDir = normReq.slice(0, slashIdx);
      const reqBase = normReq.slice(slashIdx + 1);
      if (BARE_SLOT_RE.test(reqBase) && /^user[1-4]\.dat$/i.test(reqBase)) {
        const dirMatch = all.find(function (save) {
          const saveDir = save.path.slice(0, save.path.lastIndexOf("/"));
          return BARE_SLOT_RE.test(save.name) && saveDir.toLowerCase() === reqDir.toLowerCase();
        }) || all.find(function (save) {
          const saveDir = save.path.slice(0, save.path.lastIndexOf("/"));
          return saveDir.toLowerCase() === reqDir.toLowerCase();
        });
        if (dirMatch) {
          const canonicalDir = dirMatch.path.slice(0, dirMatch.path.lastIndexOf("/"));
          const lowerName = reqBase.toLowerCase();
          return {
            path: canonicalDir + "/" + lowerName,
            name: lowerName,
            parent: dirMatch.parent,
            node: null,
            directoryPlan: null,
          };
        }
      }
      throw new Error("Choose an existing full bare-slot path or a bare slot such as user1.dat.");
    }

    let name = requested;
    if (!name && all.length) {
      name = resolveSave().name.replace(/(_[\d.]+)?\.dat$/i, ".dat");
    }
    name = name || "user1.dat";
    if (!BARE_SLOT_RE.test(name)) throw new Error("Choose a bare player slot, e.g. user1.dat.");

    const existing = all.find(function (save) {
      return save.name.toLowerCase() === name.toLowerCase();
    });
    if (existing) {
      return {
        path: existing.path,
        name: existing.name,
        parent: existing.parent,
        node: existing.node,
        directoryPlan: null,
      };
    }

    if (!/^user[1-4]\.dat$/i.test(name)) {
      throw new Error("Choose user1.dat, user2.dat, user3.dat or user4.dat.");
    }
    name = name.toLowerCase();

    if (parents.length === 1) {
      const directory = all[0].path.slice(0, all[0].path.lastIndexOf("/"));
      return {
        path: directory + "/" + name,
        name: name,
        parent: parents[0],
        node: null,
        directoryPlan: null,
      };
    }

    const root = getMount();
    const names = Object.keys(root.contents).filter(function (entry) {
      return entry !== "." && entry !== "..";
    });
    if (names.length !== 1 || !/^[0-9a-f]{32}$/i.test(names[0]) ||
        !isDirNode(root.contents[names[0]])) {
      throw new Error("Save directory is ambiguous or not ready; no slot was created.");
    }

    const app = root.contents[names[0]];
    const appPath = "/idbfs/" + names[0];
    const directory = app.contents.default;
    if (directory && !isDirNode(directory)) throw new Error("Save destination is not a directory.");

    return {
      path: appPath + "/default/" + name,
      name: name,
      parent: directory || null,
      node: null,
      directoryPlan: directory ? null : { parent: app, path: appPath, name: "default" },
    };
  }

  function moduleHelper(module, moduleName, fsName) {
    if (module && typeof module[moduleName] === "function") {
      return module[moduleName].bind(module);
    }
    if (module && module.FS && typeof module.FS[fsName] === "function") {
      return module.FS[fsName].bind(module.FS);
    }
    return null;
  }

  // Every affected file is snapshotted before any target is written.
  // Missing directory/slot entries are journaled before their creation.
  function createJournal() {
    const entries = [];

    function snapshot(parent, name, fullPath, expectDir) {
      const recorded = entries.find(function (entry) {
        return entry.parent === parent && entry.name === name;
      });
      if (recorded) return recorded;

      const existed = own(parent.contents, name);
      const node = existed ? parent.contents[name] : null;
      if (existed && (!node || isDirNode(node))) {
        throw new Error("Import target '" + name + "' is not a file.");
      }

      const entry = {
        existed: existed,
        prevContents: existed ? nodeBytes(node).slice() : null,
        usedBytes: existed ? node.usedBytes : undefined,
        timestamp: existed ? node.timestamp : undefined,
        isModified: existed ? node.isModified : undefined,
        parent: parent,
        name: name,
        fullPath: typeof fullPath === "string" ? fullPath : null,
        expectDir: Boolean(expectDir),
        node: node,
        entryDescriptor: Object.getOwnPropertyDescriptor(parent.contents, name),
        descriptors: {},
      };
      if (existed) {
        ["contents", "usedBytes", "timestamp", "isModified"].forEach(function (key) {
          entry.descriptors[key] = Object.getOwnPropertyDescriptor(node, key);
        });
      }
      entries.push(entry);
      return entry;
    }

    function restoreField(entry, key) {
      const descriptor = entry.descriptors[key];
      if (!descriptor) {
        delete entry.node[key];
        return;
      }
      const restored = Object.assign({}, descriptor);
      if ("value" in restored) {
        if (key === "contents") {
          // A non-writable, non-configurable field could not have been
          // overwritten by this importer; retain its original descriptor.
          restored.value = descriptor.writable || descriptor.configurable
            ? entry.prevContents
            : descriptor.value;
        } else {
          restored.value = entry[key];
        }
      }
      Object.defineProperty(entry.node, key, restored);
    }

    function rollback() {
      let firstError = null;
      for (let i = entries.length - 1; i >= 0; i--) {
        const entry = entries[i];
        if (!entry.existed) {
          try {
            if (entry.fullPath && own(entry.parent.contents, entry.name)) {
              const mod = getModule();
              const removeOp = entry.expectDir
                ? moduleHelper(mod, "FS_rmdir", "rmdir")
                : moduleHelper(mod, "FS_unlink", "unlink");
              if (removeOp) {
                try { removeOp(entry.fullPath); } catch (_) {}
              }
            }
            if (own(entry.parent.contents, entry.name)) {
              delete entry.parent.contents[entry.name];
            }
            try {
              const m = getMount().mount;
              if (m && entry.fullPath) {
                if (m.__ssDirtyPaths) m.__ssDirtyPaths.delete(entry.fullPath);
                if (m.__ssDeletedPaths) m.__ssDeletedPaths.delete(entry.fullPath);
              }
            } catch (_) {}
          } catch (error) { if (!firstError) firstError = error; }
          continue;
        }

        ["contents", "usedBytes", "timestamp", "isModified"].forEach(function (key) {
          try { restoreField(entry, key); }
          catch (error) { if (!firstError) firstError = error; }
        });
        try {
          Object.defineProperty(entry.parent.contents, entry.name, entry.entryDescriptor);
        } catch (error) {
          if (!firstError) firstError = error;
        }
        try {
          const m = getMount().mount;
          if (m && entry.fullPath) {
            if (m.__ssDirtyPaths) m.__ssDirtyPaths.delete(entry.fullPath);
            if (m.__ssDeletedPaths) m.__ssDeletedPaths.delete(entry.fullPath);
          }
        } catch (_) {}
      }
      if (firstError) throw firstError;
    }

    return { snapshot: snapshot, rollback: rollback };
  }

  function downloadBlob(data, filename, mime) {
    const blob = new Blob([data], { type: mime || "application/octet-stream" });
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

  function mountBusy(root) {
    return Boolean(root.mount.idbPersistState || root.mount.syncing);
  }

  function syncToIndexedDB(root, callback) {
    const mount = root.mount;
    if (typeof mount.type.syncfs !== "function") {
      throw new Error("IDBFS.syncfs not available on mount.type — cannot persist.");
    }
    mount.type.syncfs(mount, false, callback);
  }

  function validObject(value) {
    return value !== null && typeof value === "object";
  }

  function normalizeSaveObject(input) {
    let object;
    if (input instanceof Uint8Array || input instanceof ArrayBuffer) {
      const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
      object = JSON.parse(looksLikeDat(bytes) ? decodeSave(bytes) : decoder.decode(bytes));
    } else if (validObject(input)) {
      object = input;
    } else if (typeof input === "string") {
      try { object = JSON.parse(input); }
      catch (error) { throw new Error("Input is not valid JSON: " + error.message); }
    } else {
      throw new Error("Unsupported import input type: " + typeof input);
    }

    // Validate before accessing object.data or object.saveGameData.
    if (!validObject(object)) {
      throw new Error("This doesn't look like a valid save — expected a {playerData, sceneData} object.");
    }

    if (typeof object.data === "string" && object.data.length > 32) {
      let raw = null;
      try { raw = b64decodeToBytes(object.data); } catch (_) {}
      if (raw && looksLikeDat(raw)) {
        console.log("[ssSave] input is a .dat wrapper — decrypting its embedded save.");
        object = JSON.parse(decodeSave(raw));
      }
    }

    if (validObject(object) && validObject(object.saveGameData)) {
      console.log("[ssSave] unwrapping saveGameData -> bare slot save.");
      object = object.saveGameData;
    }

    if (!(object !== null && typeof object === "object" &&
          object.playerData !== null && typeof object.playerData === "object")) {
      throw new Error("This doesn't look like a valid save — expected a {playerData, sceneData} " +
        "object (optionally wrapped in saveGameData).");
    }

    return object;
  }

  function toDatBytes(input) {
    console.log("[ssSave] re-encrypting normalized player save.");
    return encodeSave(JSON.stringify(normalizeSaveObject(input)));
  }

  function importSave(input, nameOrPath, onComplete) {
    const callback = typeof onComplete === "function" ? onComplete : null;
    const waitStarted = performance.now();
    const written = [];
    let waited = false;
    let finished = false;
    let ownsLock = false;
    let counted = false;
    let journal = null;

    function complete(error, synchronous) {
      if (finished) return;
      finished = true;
      let failure = error ? (error instanceof Error ? error : new Error(String(error))) : null;

      try {
        if (failure && journal) journal.rollback();
      } catch (rollbackError) {
        const combined = new Error("Import failed and MEMFS rollback reported an error: " +
          rollbackError.message);
        combined.cause = failure;
        combined.rollbackError = rollbackError;
        failure = combined;
      } finally {
        if (counted) {
          window.__ssSaveImporting = Math.max(0, (Number(window.__ssSaveImporting) || 1) - 1);
          counted = false;
        }
        if (ownsLock) {
          importInFlight = false;
          ownsLock = false;
        }
      }

      if (failure) {
        console.error("[ssSave] import failed:", failure);
      } else {
        console.log("[ssSave] ✓ flushed to IndexedDB (live refresh enabled — no tab reload needed).");
      }

      if (callback) {
        try { callback(failure, written.slice()); }
        catch (callbackError) { console.error("[ssSave] onComplete error:", callbackError); }
      } else if (failure && synchronous) {
        throw failure;
      }
    }

    function attempt(synchronous) {
      if (finished) return;
      try {
        if (waited && performance.now() - waitStarted >= IMPORT_WAIT_MS) {
          throw new Error("Save filesystem remained busy for 2500 ms; import was not started.");
        }

        const root = getMount();
        if (importInFlight || mountBusy(root)) {
          if (!callback) {
            throw new Error("Save filesystem is busy flushing/populating or another import is in flight. " +
              "Retry when idle, or supply an onComplete callback to wait briefly.");
          }
          waited = true;
          setTimeout(function () { attempt(false); }, IMPORT_POLL_MS);
          return;
        }

        importInFlight = true;
        ownsLock = true;
        // Suppression begins before directory/slot creation or any node write.
        window.__ssSaveImporting = (Number(window.__ssSaveImporting) || 0) + 1;
        counted = true;

        if (typeof root.mount.type.syncfs !== "function") {
          throw new Error("IDBFS.syncfs not available on mount.type — cannot persist.");
        }

        const out = toDatBytes(input);
        const destination = resolveImportSave(nameOrPath);
        const module = getModule();
        const createFile = moduleHelper(module, "FS_createDataFile", "createDataFile");
        if (!destination.node && !createFile) {
          throw new Error("Save filesystem cannot create a slot yet.");
        }

        journal = createJournal();

        if (destination.directoryPlan) {
          const plan = destination.directoryPlan;
          const mkdir = moduleHelper(module, "FS_createPath", "createPath");
          if (!mkdir) throw new Error("Save filesystem cannot create its directory yet.");
          journal.snapshot(plan.parent, plan.name, plan.path + "/" + plan.name, true);
          mkdir(plan.path, plan.name, true, true);
          destination.parent = plan.parent.contents[plan.name];
          if (!isDirNode(destination.parent)) throw new Error("Save directory creation failed.");
        }

        const parent = destination.parent;
        if (!isDirNode(parent) || !BARE_SLOT_RE.test(destination.name)) {
          throw new Error("Refusing to write outside a bare player slot.");
        }

        const base = destination.name.replace(/\.dat$/i, "");
        const twinRe = new RegExp("^" + base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
          "(_[\\d.]+)?\\.dat$", "i");
        const names = Object.keys(parent.contents).filter(function (name) {
          return twinRe.test(name);
        });
        if (!names.includes(destination.name)) names.push(destination.name);

        // Snapshot the missing bare entry and every existing twin before
        // creating the bare node or mutating any of those files.
        const slotDirPath = destination.path.slice(0, destination.path.lastIndexOf("/"));
        names.forEach(function (name) { journal.snapshot(parent, name, slotDirPath + "/" + name, false); });

        if (!own(parent.contents, destination.name)) {
          const directory = destination.path.slice(0, destination.path.lastIndexOf("/"));
          createFile(directory, destination.name, out.slice(), true, true);
        }

        const targets = names.map(function (name) {
          const node = parent.contents[name];
          if (!node || isDirNode(node)) throw new Error("Save slot creation/lookup failed: " + name);
          return { name: name, node: node };
        });

        targets.forEach(function (target) { written.push(target.name); });
        targets.forEach(function (target) {
          target.node.contents = out.slice();
          target.node.usedBytes = out.length;
          target.node.timestamp = Date.now();
          if (target.node.mount) target.node.isModified = true;
          if (root.mount && root.mount.type && typeof root.mount.type.__ssNoteDirty === "function") {
            root.mount.type.__ssNoteDirty(root.mount, slotDirPath + "/" + target.name);
          }
          console.log("[ssSave] wrote " + out.length + " bytes -> " + target.name);
        });

        syncToIndexedDB(root, function (error) {
          complete(error || null, false);
        });
      } catch (error) {
        if (finished) throw error;
        complete(error, synchronous);
      }
    }

    attempt(true);
    // Callback imports may wait; this array is populated when their turn starts.
    return written;
  }

  window.ssSave = {
    decode: function (input) {
      return JSON.stringify(normalizeSaveObject(input), null, 2);
    },

    list: function () {
      const all = findSaves();
      if (!all.length) {
        console.log("[ssSave] no .dat files found under /idbfs");
        return [];
      }
      console.log("[ssSave] found " + all.length + " file(s):");
      all.forEach(function (save) {
        console.log("   " + save.path + "   (" + nodeBytes(save.node).length + " bytes)");
      });
      return all.map(function (save) { return save.path; });
    },

    read: function (nameOrPath) {
      const save = resolveSave(nameOrPath);
      const json = decodeSave(nodeBytes(save.node));
      console.log("[ssSave] decoded " + save.path + " (" + json.length + " chars). Preview:");
      console.log(json.slice(0, 300) + (json.length > 300 ? " …" : ""));
      return json;
    },

    readRaw: function (nameOrPath) {
      const s = resolveSave(nameOrPath);
      return { name: s.name, path: s.path, bytes: nodeBytes(s.node).slice() };
    },

    download: function (nameOrPath) {
      const save = resolveSave(nameOrPath);
      const json = decodeSave(nodeBytes(save.node));
      const base = save.name.replace(/\.dat$/i, "");
      downloadBlob(json, base + ".json", "application/json");
      console.log("[ssSave] downloaded " + base + ".json (" + json.length + " chars) from " + save.path);
      return json;
    },

    downloadRaw: function (nameOrPath) {
      const save = resolveSave(nameOrPath);
      downloadBlob(nodeBytes(save.node).slice(), save.name + ".bak", "application/octet-stream");
      console.log("[ssSave] backed up raw " + save.path + " -> " + save.name + ".bak");
    },

    import: importSave,
  };

  const UI_ABSENT = "ABSENT";

  function uiScalar(playerData, key) {
    if (!playerData || typeof playerData !== "object" || !own(playerData, key)) return UI_ABSENT;
    const value = playerData[key];
    return typeof value === "boolean" || typeof value === "number" ? value : "TYPE_MISMATCH";
  }

  window.ssUiState = function (nameOrPath) {
    if (nameOrPath !== undefined && typeof nameOrPath !== "string") return { ok: false, code: "NOT_STRING" };
    try { getMount(); } catch (_) { return { ok: false, code: "NO_BRIDGE" }; }
    let save;
    try { save = resolveSave(nameOrPath); } catch (_) { return { ok: false, code: "NO_SLOT" }; }
    let json;
    try { json = decodeSave(nodeBytes(save.node)); } catch (_) { return { ok: false, code: "DECODE_FAIL" }; }
    if (typeof json !== "string" || json.length > 15000000) return { ok: false, code: "OVERSIZED" };
    let object;
    try { object = JSON.parse(json); } catch (_) { return { ok: false, code: "PARSE_FAIL" }; }
    if (!validObject(object) || !validObject(object.playerData)) return { ok: false, code: "NO_PLAYERDATA" };
    const playerData = object.playerData;
    return {
      ok: true,
      slot: save.name,
      hasDash: uiScalar(playerData, "hasDash"),
      seenDash: uiScalar(playerData, "HasSeenDash"),
      nails: uiScalar(playerData, "nailUpgrades"),
      hearts: uiScalar(playerData, "heartPieces"),
      maxHearts: uiScalar(playerData, "maxHealthBase"),
    };
  };

  console.log("%c[ssSave] ready. Task 956 (serialized imports, MEMFS rollback, slot-safe)",
    "color:#0f0;font-weight:bold");
  console.log("  ssSave.list()                 — show save files");
  console.log("  ssSave.download()             — export first save as .json");
  console.log("  ssSave.read('user1.dat')       — print decrypted JSON");
  console.log("  ssSave.readRaw('user1.dat')    — copy encrypted bytes without decrypting");
  console.log("  ssSave.import(input, slot, cb) — normalize, encrypt, write and flush");
})();
