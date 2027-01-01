(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.app = app.app || {};

  function initProfilePhoto() {
    const image = document.getElementById('portraitImage');
    const fallback = document.getElementById('portraitFallback');
    if (!image || !fallback) return;
    image.addEventListener('error', () => {
      image.style.display = 'none';
      fallback.style.display = 'block';
    }, { once: true });
  }

  app.app.initProfilePhoto = initProfilePhoto;
})(window);
