(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};
  let timerId = 0;

  function showToast(message) {
    const toast = document.getElementById('siteToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(timerId);
    timerId = window.setTimeout(() => toast.classList.remove('is-visible'), 2300);
  }

  app.features.showToast = showToast;
})(window);
