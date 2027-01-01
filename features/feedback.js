/* Backward-compatible feature registry. Load the feedback submodules first. */
(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};
  app.features.feedback = {
    showToast: app.features.showToast,
    copyValue: app.features.copyValue,
    bindCardSpotlight: app.features.bindCardSpotlight
  };
})(window);
