/* Translation registry. Load ar.js and en.js before this file. */
(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.data = app.data || {};
  app.data.translations = {
    ar: app.data.arabic || {},
    en: app.data.english || {}
  };
})(window);
