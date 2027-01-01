/* Application bootstrap. This file uses classic scripts so index.html also works via file://. */
(function (window, document) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};

  function boot() {
    const language = app.app.createLanguageController();
    language.init();
    const getDict = language.getDict;

    app.components.renderSocialGrid(getDict);
    app.components.renderGamingGrid(getDict);
    app.components.projectsGrid.renderProjectsGrid(language.getLanguage(), getDict());
    app.components.projectDrawer.bindProjectDrawerEvents();
    app.app.initProfilePhoto();
    app.features.initSceneEngine();
    app.features.initMagneticProfile();
    app.features.initWindSnow();
    app.features.initSharing(getDict);
  }

  function start() {
    try {
      boot();
    } catch (error) {
      // Fail visibly in the console while leaving the static page readable.
      console.error('[Omarr] Startup failed:', error);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})(window, document);
