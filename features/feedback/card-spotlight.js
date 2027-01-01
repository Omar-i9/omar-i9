(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};

  function bindCardSpotlight(element) {
    if (!element || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onPointerMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const rect = element.getBoundingClientRect();
        const x = ((pointerX - rect.left) / Math.max(rect.width, 1)) * 100;
        const y = ((pointerY - rect.top) / Math.max(rect.height, 1)) * 100;
        element.style.setProperty('--mx', `${x.toFixed(1)}%`);
        element.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    };
    const onPointerLeave = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      element.style.setProperty('--mx', '50%');
      element.style.setProperty('--my', '50%');
    };

    element.addEventListener('pointermove', onPointerMove, { passive: true });
    element.addEventListener('pointerleave', onPointerLeave, { passive: true });
  }

  app.features.bindCardSpotlight = bindCardSpotlight;
})(window);
