(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.components = app.components || {};
  app.components.projectState = app.components.projectState || { activeProjectIdx: 0, activeCapIdx: 0 };
  const state = app.components.projectState;

function renderShowcaseInner(showcase, project, lang, dict) {
  const isSoon = project.statusType === 'soon';
  const feats = project.features || [];
  if (state.activeCapIdx >= feats.length) state.activeCapIdx = 0;

  const brandHtml = project.image
    ? `<div class="showcase-frame"><img src="${project.image}" alt="${project.name}" loading="lazy" /></div>`
    : `<div class="showcase-frame showcase-frame--placeholder">${project.monogram || '0' + (state.activeProjectIdx + 1)}</div>`;

  const primaryAction = project.liveUrl
    ? `<a class="project-btn project-btn--primary" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer"><span>${project.ctaLabel?.[lang] || dict.projectVisit}</span><span aria-hidden="true">↗</span></a>`
    : `<span class="project-btn" aria-disabled="true">${project.ctaLabel?.[lang] || dict.projectComingSoon}</span>`;

  showcase.innerHTML = `
    <div class="showcase-visual">
      <div class="showcase-aura" aria-hidden="true"></div>
      ${brandHtml}
      <span class="showcase-index-ghost" aria-hidden="true">0${state.activeProjectIdx + 1}</span>
    </div>
    <div class="showcase-info">
      <div class="showcase-meta">
        <span class="project-status ${isSoon ? 'project-status--soon' : ''}">
          <i></i><span>${project.status[lang]}</span>
        </span>
        <span class="project-version">${project.version}</span>
      </div>
      <h3>${project.name}</h3>
      <p class="showcase-pitch">${project.summary[lang]}</p>
      <div class="capability-pills" role="tablist" aria-label="capabilities">
        ${feats.map((f, i) => `
          <button type="button" class="cap-pill ${i === state.activeCapIdx ? 'is-active' : ''}" data-cap-idx="${i}">
            ${f.title[lang]}
          </button>
        `).join('')}
      </div>
      <p class="capability-caption" id="capCaption">${feats[state.activeCapIdx]?.desc[lang] || ''}</p>
      <div class="showcase-actions">
        ${primaryAction}
        <button class="project-btn" type="button" id="openShowcaseDrawerBtn">${dict.projectDetails}</button>
      </div>
    </div>
  `;

  showcase.querySelectorAll('[data-cap-idx]').forEach((btn) => {
    const activate = () => {
      state.activeCapIdx = Number(btn.dataset.capIdx);
      showcase.querySelectorAll('[data-cap-idx]').forEach((b) => b.classList.toggle('is-active', Number(b.dataset.capIdx) === state.activeCapIdx));
      const cap = showcase.querySelector('#capCaption');
      if (cap) {
        cap.style.opacity = '0';
        setTimeout(() => {
          cap.textContent = feats[state.activeCapIdx]?.desc[lang] || '';
          cap.style.opacity = '1';
        }, 120);
      }
    };
    btn.addEventListener('click', activate);
    btn.addEventListener('mouseenter', () => {
      if (window.matchMedia('(hover: hover)').matches) activate();
    });
  });

  showcase.querySelector('#openShowcaseDrawerBtn')?.addEventListener('click', () => {
    app.components.projectDrawer.openProjectDrawer(project, lang, dict);
  });
}

  app.components.renderProjectShowcase = renderShowcaseInner;
})(window);
