(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function updateScrollProgress(scrollBar) {
    if (!scrollBar || !scrollBar.parentElement) return;
    const documentHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const progress = clamp(window.scrollY / documentHeight, 0, 1);
    scrollBar.parentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
  }

  app.features.updateScrollProgress = updateScrollProgress;
})(window);
