(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};

  async function copyValue(value, options = {}) {
    const {
      labelCopied = 'Copied',
      labelFailed = 'Copy failed',
      cardEl = null
    } = options;
    let copied = false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch (error) {
      copied = false;
    }

    // Clipboard API is restricted on some local-file and non-secure origins.
    if (!copied) {
      const area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      area.style.pointerEvents = 'none';
      document.body.appendChild(area);
      area.select();
      try {
        copied = document.execCommand('copy');
      } catch (error) {
        copied = false;
      }
      area.remove();
    }

    if (copied) {
      app.features.showToast(`${labelCopied}: ${value}`);
      if (cardEl) {
        cardEl.classList.add('is-copied');
        const mark = cardEl.querySelector('.card-mark');
        const previous = mark ? mark.innerHTML : '';
        if (mark) mark.textContent = '✓';
        window.setTimeout(() => {
          cardEl.classList.remove('is-copied');
          if (mark) mark.innerHTML = previous;
        }, 1350);
      }
    } else {
      app.features.showToast(labelFailed);
    }
    return copied;
  }

  app.features.copyValue = copyValue;
})(window);
