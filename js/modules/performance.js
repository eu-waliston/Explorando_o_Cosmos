(function (global) {
  'use strict';
  const app = global.Cosmos;
  if (!app || !app.engine || !app.engine.renderer) return;
  const engine = app.engine;
  const memory = Number(global.navigator && global.navigator.deviceMemory) || 8;
  const cores = Number(global.navigator && global.navigator.hardwareConcurrency) || 8;
  const mobile = global.matchMedia && global.matchMedia('(max-width: 820px)').matches;
  const maxPixelRatio = Math.min(global.devicePixelRatio || 1, mobile || memory <= 4 || cores <= 4 ? 1.35 : 1.75);

  const originalResize = engine._resize.bind(engine);
  engine._resize = function () {
    originalResize();
    this.renderer.setPixelRatio(maxPixelRatio);
    this.renderer.setSize(global.innerWidth, global.innerHeight);
  };
  engine.renderer.setPixelRatio(maxPixelRatio);
  engine.renderer.setSize(global.innerWidth, global.innerHeight);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && engine.clock) engine.clock.getDelta();
  });
  app.performance = {
    profile: { maxPixelRatio, lowPower: maxPixelRatio <= 1.35 },
    metrics() {
      const info = engine.renderer.info;
      return {
        geometries: info.memory.geometries,
        textures: info.memory.textures,
        drawCalls: info.render.calls,
        triangles: info.render.triangles
      };
    }
  };
})(window);
