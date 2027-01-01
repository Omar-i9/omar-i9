(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.components = app.components || {};
  app.data = app.data || {};
  app.features = app.features || {};


function renderGamingGrid(getDict) {
  const grid = document.getElementById('gamingGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const d = getDict();

  app.data.gamingIdentifiers.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'glass-card morph-item';
    btn.setAttribute('data-reveal', '');
    btn.style.transitionDelay = `${idx * 38}ms`;
    btn.title = d.copyHint;
    btn.innerHTML = `
      <span class="card-icon ${item.invert ? 'invert-icon' : ''}">
        <img src="${item.icon}" alt="${item.name}" loading="lazy" />
      </span>
      <span class="card-copy">
        <strong>${item.name}</strong>
        <small>${item.value}</small>
      </span>
      <span class="card-mark" aria-hidden="true">⧉</span>
    `;
    btn.addEventListener('click', () => {
      const dict = getDict();
      app.features.feedback.copyValue(item.value, { labelCopied: dict.copied, labelFailed: dict.copyFailed, cardEl: btn });
    });
    app.features.feedback.bindCardSpotlight(btn);
    grid.appendChild(btn);
  });
}

  app.components.renderGamingGrid = renderGamingGrid;
})(window);
