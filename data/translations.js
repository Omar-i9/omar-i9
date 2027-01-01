/* Compatibility registry for the translation modules. */
(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.data = app.data || {};
  app.data.translations = app.data.translations || {
    ar: app.data.arabic || {},
    en: app.data.english || {}
  };
})(window);
