(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function initMagneticProfile() {
    const element = document.getElementById('identityFree');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!element || !finePointer.matches || reduceMotion.matches) return () => {};

    let frameId = 0;
    const onMove = (event) => {
      if (frameId) return;
      const rect = element.getBoundingClientRect();
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const px = clamp((event.clientX - rect.left) / Math.max(rect.width, 1), 0, 1);
        const py = clamp((event.clientY - rect.top) / Math.max(rect.height, 1), 0, 1);
        const dx = (px - 0.5) * 2;
        const dy = (py - 0.5) * 2;
        element.style.setProperty('--card-shift-x', `${(-dx * 4.5).toFixed(2)}px`);
        element.style.setProperty('--card-shift-y', `${(-dy * 3.5).toFixed(2)}px`);
        element.style.setProperty('--card-rotate-x', `${(dy * 1.5).toFixed(2)}deg`);
        element.style.setProperty('--card-rotate-y', `${(-dx * 1.8).toFixed(2)}deg`);
      });
    };
    const reset = () => {
      element.style.setProperty('--card-shift-x', '0px');
      element.style.setProperty('--card-shift-y', '0px');
      element.style.setProperty('--card-rotate-x', '0deg');
      element.style.setProperty('--card-rotate-y', '0deg');
    };

    element.addEventListener('pointermove', onMove, { passive: true });
    element.addEventListener('pointerleave', reset);
    return () => {
      window.cancelAnimationFrame(frameId);
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerleave', reset);
    };
  }

  app.features.initMagneticProfile = initMagneticProfile;
})(window);
