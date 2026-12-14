# Local mods

Put trusted JavaScript mod files in this folder, then open the game and use
**Settings → Modding → Load Mods Folder** to select this folder. Browsers do not
let a local HTML file silently read sibling files, so the folder is selected
explicitly each time the page is opened.

Each `.js` file should register a plugin:

```js
window.ssMods.register("my-mod", function (mod) {
  mod.on("game:ready", function (event) {
    console.log("Game is ready", event);
  });
});
```

Available events are `game:ready`, `save:imported`, `memory:cleaned`, and
`offline-cache:cleared`. Plugins are loaded in path order, and the loader accepts
up to 32 JavaScript files, 1 MiB per file, and 4 MiB total. Loading JavaScript
grants it the same page access as the game; only load files you trust. Reload the
page to unload mods.
