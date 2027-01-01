/* Share dialog event wiring. Share/copy actions live in share-actions.js. */
(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};

  function initSharing(getDict) {
    const dialog = document.getElementById('shareDialog');
    const openButton = document.getElementById('shareButton');
    const closeButton = document.getElementById('shareClose');
    const nativeButton = document.getElementById('nativeShareButton');
    const copyButton = document.getElementById('copyShareButton');
    if (!dialog || !openButton) return () => {};

    const open = () => {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    };
    const close = () => {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    };
    const onDialogClick = (event) => {
      if (event.target === dialog) close();
    };
    const onCopy = () => {
      app.features.copyCurrentPage(getDict);
      close();
    };
    const onShare = async () => {
      const result = await app.features.shareCurrentPage(getDict);
      if (result !== 'aborted') close();
    };

    openButton.addEventListener('click', open);
    closeButton?.addEventListener('click', close);
    dialog.addEventListener('click', onDialogClick);
    copyButton?.addEventListener('click', onCopy);
    nativeButton?.addEventListener('click', onShare);

    return () => {
      openButton.removeEventListener('click', open);
      closeButton?.removeEventListener('click', close);
      dialog.removeEventListener('click', onDialogClick);
      copyButton?.removeEventListener('click', onCopy);
      nativeButton?.removeEventListener('click', onShare);
    };
  }

  app.features.initSharing = initSharing;
})(window);
