(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};

  function initScenePointerTracking(reduceMotion) {
    if (reduceMotion.matches || !window.matchMedia('(pointer: fine)').matches) return () => {};
    let frameId = 0;
    const onPointerMove = (event) => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const x = (event.clientX / Math.max(window.innerWidth, 1)) * 100;
        const y = (event.clientY / Math.max(window.innerHeight, 1)) * 100;
        document.documentElement.style.setProperty('--pointer-x', `${x.toFixed(2)}%`);
        document.documentElement.style.setProperty('--pointer-y', `${y.toFixed(2)}%`);
      });
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }

  app.features.initScenePointerTracking = initScenePointerTracking;
})(window);
