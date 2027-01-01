(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};

  function copyCurrentPage(getDict) {
    const dict = getDict();
    return app.features.copyValue(window.location.href, {
      labelCopied: dict.shareCopied,
      labelFailed: dict.copyFailed
    });
  }

  async function shareCurrentPage(getDict) {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Omarr', url: window.location.href });
        return 'shared';
      } catch (error) {
        if (error && error.name === 'AbortError') return 'aborted';
      }
    }
    await copyCurrentPage(getDict);
    return 'copied';
  }

  app.features.copyCurrentPage = copyCurrentPage;
  app.features.shareCurrentPage = shareCurrentPage;
})(window);
