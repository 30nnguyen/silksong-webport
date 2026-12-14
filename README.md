# Hollow Knight: Silksong — Web Port

> **Play Now (Full Offline Support & Auto-Failover):**
> 1. **Primary (Recommended — School/Chromebook Friendly):** **[https://green-sea-0d3c6490f.6.azurestaticapps.net/](https://green-sea-0d3c6490f.6.azurestaticapps.net/)**
> 2. **Mirror 2 (Unlimited Bandwidth):** **[https://linen-folio.pages.dev/](https://linen-folio.pages.dev/)**
> 3. **Mirror 3 (GitHub Pages):** **[https://30nnguyen.github.io/silksong-webport/](https://30nnguyen.github.io/silksong-webport/)**
> 4. **Mirror 4 (CloudFront):** **[https://d1qh2ou2210k6v.cloudfront.net/](https://d1qh2ou2210k6v.cloudfront.net/)**
>
> **Standalone `.html` Launcher:** Download **[`silksong.html`](https://github.com/30nnguyen/silksong-webport/releases/latest/download/silksong.html)** and open it in Chrome or Edge. *(Use the direct links above for full Offline Play and shared browser saves.)*
>
> **Found a bug?** **[Open a Bug Report](https://github.com/30nnguyen/silksong-webport/issues/new/choose)** — or click **Report on GitHub (Auto-Filled)** on any crash popup.

Play *Hollow Knight: Silksong* in your browser (WebGPU & WebGL 2) with full HD assets, complete audio & 1080p cutscenes, controller support, PC-compatible `.dat` save backup/import, native Rewind (`↺`), offline play, and zero ads.

<p align="center">
  <img src="docs/images/bellhart-town.webp" alt="Hollow Knight: Silksong running in browser — Bellhart bench, NPCs, lighting, and full HUD" width="100%" />
</p>

> [!IMPORTANT]
> **Enjoying the port? Please drop a Star (`★`) at the top right — it helps other players find a working version!**

## Controls

| Action | Default Keyboard | Controller |
| --- | --- | --- |
| Move | `Arrow Keys` | Left Stick / D-Pad |
| Jump | `Z` | `A` / `Cross` / `B` |
| Attack | `X` | `X` / `Square` / `Y` |
| Dash / Sprint | `C` | `RT` / `R2` |
| Bind / Heal / Cancel | `A` | `B` / `Circle` / `L1` |
| Needolin / Switch Crest | `D` | `Y` / `Triangle` |
| Quick Map | `Tab` | `LB` / `L1` |
| Inventory / Tools & Crests | `I` / `Q` | Select / Touchpad |
| Pause Menu | `Escape` | Start / Options |
| **Settings, Saves, Memory & Offline** | **`Ctrl + Shift + S`** *(or bottom-right corner)* | — |

## Known Limitations & Low-RAM Tips

- **Browser Requirements:** 64-bit desktop Chrome or Edge recommended. Mobile browsers are not recommended due to strict OS tab memory limits.
- **8 GB Chromebooks & Low-RAM Laptops:** Set **Scale** to `0.5×` or `0.75×` in Settings (`Ctrl + Shift + S`), close other tabs, and **save at a bench and reload the tab every ~60–90 minutes** (or before final bosses/endings). Browsers cannot shrink WebAssembly memory once grown over long multi-area sessions, so a quick refresh frees ~1–1.5 GB cleanly without losing your save.
- **ARM / Mobile GPUs (e.g. Mali):** Automatically fall back to WebGL 2 when the OS driver lacks WebGPU support.
- **Standalone `.html` (`file://`):** Browsers restrict Service Worker offline caching inside `file://` frames — open one of the direct links above to cache all 210 files for offline play.

## Bug Reports, Docs & Source

- **1-Click Diagnostics:** Press `Ctrl + Shift + S` → **Report Bug** or **Diagnostics** → **Copy Report** (includes scene, GPU, memory breakdown, and errors).
- **Local Mods:** Keep the `mods/` folder beside the updated game client, then use **Settings → Modding → Load Mods Folder**. Browser security requires selecting it explicitly. Mod JavaScript runs with full page access, so only load code you trust; see [`src/mods/README.md`](src/mods/README.md) for the API. The top-level `silksong.html` is a remote iframe launcher; it cannot load local mods until the updated client is deployed.
- **Edit Cross-Device Saves:** In Settings, choose **Open Save in Editor**, select a `.dat` or `.json` backup, edit the decrypted JSON, and apply it to a slot. Back up the destination slot first; applying overwrites it.
- **Docs:** **[Troubleshooting Guide](docs/TROUBLESHOOTING.md)** · **[Technical Deep Dive](docs/TECHNICAL_DEEP_DIVE.md)** · **[Changelog](docs/CHANGELOG.md)**
- **Source Code:** Unobfuscated client, loader hooks, offline SW, save/rewind tools, and build scripts are in **[`src/`](src/)** *(copyrighted `Build/*.unityweb` and `StreamingAssets/` excluded)*.

## Credits

- *Hollow Knight: Silksong* is created and owned by **Team Cherry** — please support the official game!
- Browser porting, runtime engineering, and UI by **[@30nnguyen](https://github.com/30nnguyen)**.
