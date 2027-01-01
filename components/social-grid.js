(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.components = app.components || {};
  app.data = app.data || {};
  app.features = app.features || {};


function renderSocialGrid(getDict) {
  const grid = document.getElementById('socialGrid');
  if (!grid) return;
  grid.innerHTML = '';

  app.data.socialLinks.forEach((item, idx) => {
    const el = document.createElement(item.copy ? 'button' : 'a');
    el.className = 'glass-card morph-item';
    el.setAttribute('data-reveal', '');
    el.style.transitionDelay = `${Math.min(idx * 28, 260)}ms`;
    if (item.copy) {
      el.type = 'button';
      el.setAttribute('aria-label', `${item.name} ${item.copy}`);
      el.addEventListener('click', () => {
        const d = getDict();
        app.features.feedback.copyValue(item.copy, { labelCopied: d.copied, labelFailed: d.copyFailed, cardEl: el });
      });
    } else {
      el.href = item.url;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    }
    el.innerHTML = `
      <span class="card-icon ${item.invert ? 'invert-icon' : ''}">
        <img src="${item.icon}" alt="${item.name}" loading="lazy" />
      </span>
      <span class="card-copy">
        <strong>${item.name}</strong>
        <small>${item.handle}</small>
      </span>
      <span class="card-mark" aria-hidden="true">${item.copy ? '⧉' : '↗'}</span>
    `;
    app.features.feedback.bindCardSpotlight(el);
    grid.appendChild(el);
  });

  const footer = document.getElementById('footerSocials');
  if (footer) {
    footer.innerHTML = '';
    app.data.footerSocials.forEach((item) => {
      const a = document.createElement('a');
      a.className = 'morph-item';
      a.href = item.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', item.name);
      if (item.invert) a.dataset.invert = 'true';
      a.innerHTML = `<img src="${item.icon}" alt="${item.name}" />`;
      footer.appendChild(a);
    });
  }
}

  app.components.renderSocialGrid = renderSocialGrid;
})(window);
