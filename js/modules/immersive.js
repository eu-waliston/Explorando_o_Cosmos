(function (global) {
  'use strict';
  const app = global.Cosmos;
  if (!app || !app.engine) return;
  const engine = app.engine;
  const toolbar = document.getElementById('feature-toolbar');

  if (engine.renderer && engine.renderer.xr && global.THREE && THREE.VRButton) {
    engine.renderer.xr.enabled = true;
    const vrButton = THREE.VRButton.createButton(engine.renderer);
    vrButton.id = 'vr-entry';
    vrButton.setAttribute('aria-label', 'Entrar na experiência de realidade virtual');
    toolbar.appendChild(vrButton);
    engine.renderer.xr.addEventListener('sessionstart', () => {
      if (engine.controls) engine.controls.enabled = false;
      if (app.accessibility) app.accessibility.stop();
    });
    engine.renderer.xr.addEventListener('sessionend', () => {
      if (engine.controls) engine.controls.enabled = true;
    });
  } else {
    const fallback = document.createElement('button');
    fallback.id = 'vr-entry';
    fallback.type = 'button';
    fallback.textContent = '🥽 VR indisponível';
    fallback.disabled = true;
    fallback.title = 'Este navegador ou dispositivo não oferece WebXR imersivo.';
    toolbar.appendChild(fallback);
  }

  const reset = document.getElementById('resetviewbtn');
  if (reset) reset.addEventListener('click', () => {
    if (app.cameraManager) app.cameraManager.reset();
    if (app.state && app.state.view !== 'home') app.goHome();
  });

  app.immersive = {
    reset() { if (app.cameraManager) app.cameraManager.reset(); },
    isVRSupported() { return Boolean(global.navigator && global.navigator.xr && engine.renderer.xr.enabled); }
  };
})(window);
