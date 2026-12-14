window.ssMods.register("example-log", function (mod) {
  mod.on("game:ready", function () {
    console.info("[example-log] Game is ready.");
  });
  mod.on("save:imported", function (event) {
    console.info("[example-log] Save imported:", event.slot);
  });
});
