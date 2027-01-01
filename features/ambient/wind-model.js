(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};
  app.features.ambient = app.features.ambient || {};

  function getWindState(time) {
    const breeze = Math.sin(time * 0.34) * 20;
    const gustWave = Math.pow(Math.max(0, Math.sin(time * 0.19 - 0.8)), 3) * 62;
    const gustDirection = Math.cos(time * 0.11) >= 0 ? 1 : -1;
    return {
      breeze,
      gustWave,
      wind: breeze + gustWave * gustDirection
    };
  }

  app.features.ambient.getWindState = getWindState;
})(window);
