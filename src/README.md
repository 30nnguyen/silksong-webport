# Web Port Client & Build Source (`src/`)

This directory contains the **unobfuscated client, runtime hardening, offline caching, save management, crash diagnostics, and build scripts** for the *Hollow Knight: Silksong* browser port.

> **Copyrighted game binaries are intentionally excluded**: `Build/w-pt.data.unityweb`, `Build/w-pt.wasm.unityweb`, `Build/w-pt.framework.js.unityweb`, and `StreamingAssets/` (`*.bundle`, `*.webm`, `catalog.*`) are not stored in this repository. Supply your own legally obtained Silksong WebGL build files to produce a runnable bundle.

---

## Module Architecture

| File | Purpose |
| --- | --- |
| [`index.html`](index.html) / [`local.html`](local.html) | WebGPU / WebGL 2 boot shell, circular progress ring, `WebGPU → WebGL 2` preference & fallback, `Escape` Keyboard Lock in fullscreen, Screen Wake Lock, and 3-tier streaming host probing (`resolveStreamingAssetsHost`). |
| [`Build/w-pt.loader.js`](Build/w-pt.loader.js) | Hardened Unity WebGL loader: disk-backed `IndexedDB` paged bundle streaming (`SS_PAGED_BUNDLE_CACHE`) for large Addressables packs, early `catalog.bin` URL rewriting, small-bundle memory pinning, and multi-tier failover retries. |
| [`offline-core.js`](offline-core.js) | Shared streaming SHA-256 verifier, Cache Storage integrity layer, blocked-response detection, and unified 3-tier asset host controller (`primary` → `oci` → same-origin `/sa-fb/` + `/aa-meta/`). |
| [`sw.js`](sw.js) | Service Worker serving cached shell/content assets offline, intercepting `StreamingAssets/*` ranges with transparent failover, and self-healing stale shell epochs. |
| [`offline.js`](offline.js) | Main-thread offline sync controller, full-game download/verify progress tracking, and fallback direct-to-IDB/Cache download when SW is unavailable. |
| [`save-tools.js`](save-tools.js) / [`save-ui.js`](save-ui.js) | PC-compatible `.dat` / `.json` save backup, cross-device JSON editing, and drag-and-drop import into `IndexedDB` (`idbfs`), live no-reload slot refresh, Render Scale control, `✦ Free Memory`, `↻ Refresh Files`, and `Clear Cache` settings drawer (`Ctrl + Shift + S`). |
| [`mod-api.js`](mod-api.js) | Explicitly selected local JavaScript mods with a small lifecycle API (`game:ready`, `save:imported`, `memory:cleaned`, and `offline-cache:cleared`). Example mods ship in the adjacent [`mods/`](mods/) folder. |
| [`ss-save-autocopy.js`](ss-save-autocopy.js) | Multi-tab save journal & bench/save-quit auto-flush protection so stale tabs cannot roll back newer progress. |
| [`crashtrack.js`](crashtrack.js) | Deterministic diagnostics & crash root-cause classifier (`v5-1017`: WebGPU device loss, 4 GiB WASM OOM/fragmentation, OS RAM tab kill, network failure, video error) with 1-click auto-filled bug report URL builder. |
| [`pause-on-blur.js`](pause-on-blur.js) | Automatic pause & WebAudio suspend on tab switch/minimize, plus input state cleanup when opening overlays. |
| [`anim-trace.js`](anim-trace.js) | Runtime animation & scene-state diagnostics bridge (`__ssEngineBridge`). |
| [`scripts/build-ghpages.mjs`](scripts/build-ghpages.mjs) | Production bundler (domain-allowlist guard, minification, optional obfuscation, `/aa-meta/` copy, and `offline-manifest.json` / `offline-content-manifest.json` SHA-256 generation). |
| [`scripts/package-shell.mjs`](scripts/package-shell.mjs) / [`scripts/prepare-offline.mjs`](scripts/prepare-offline.mjs) | Offline manifest generation (`streaming-assets-hashes.json`, `offline-manifest.json`, `offline-content-manifest.json`) and standalone `.html` launcher helpers. |

---

## Building Locally With Your Own Game Files

1. Place your Silksong WebGL files inside `src/`:
   - `src/Build/w-pt.data.unityweb`
   - `src/Build/w-pt.framework.js.unityweb`
   - `src/Build/w-pt.wasm.unityweb`
   - `src/StreamingAssets/...`
2. Install build dependencies and generate manifests + distribution output:

```bash
cd src
npm ci
node scripts/prepare-offline.mjs --streaming-assets ./StreamingAssets --asset-base https://your-asset-host.example/StreamingAssets/
node scripts/build-ghpages.mjs \
  --out dist/local \
  --domains localhost,127.0.0.1 \
  --asset-base https://your-asset-host.example/StreamingAssets/ \
  --no-obfuscate
```

Serve `src/dist/local` over any HTTP static server (with `COOP`/`COEP` or standard headers matching your target host) or serve `src/` directly for unbundled local testing.

### Loading local mods

Keep the `mods/` folder beside the game files. In Settings → Modding, choose
**Load Mods Folder** and select that folder. Browser security prevents a local
HTML file from silently reading nearby files, so the folder must be selected by
the player each session. Review JavaScript mods before loading; they execute
with the same page privileges as the game.
