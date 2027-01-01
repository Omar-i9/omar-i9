(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.components = app.components || {};
  app.data = app.data || {};
  app.features = app.features || {};
  const state = app.components.projectState;



function renderProjectsGrid(lang, dict) {
  const stage = document.getElementById('projectsStage');
  if (!stage || !app.data.projectList.length) return;

  stage.innerHTML = `
    <div class="project-switcher morph-item" id="projectSwitcher" role="tablist" aria-label="Projects">
      ${app.data.projectList.map((p, i) => `
        <button type="button" class="project-tab ${i === state.activeProjectIdx ? 'is-active' : ''}" data-proj-idx="${i}" role="tab" aria-selected="${i === state.activeProjectIdx}">
          <span class="project-tab-idx">0${i + 1}</span>
          <span>${p.name}</span>
        </button>
      `).join('')}
    </div>
    <article class="project-showcase morph-item" id="projectShowcase" data-reveal></article>
  `;

  const showcase = stage.querySelector('#projectShowcase');
  app.features.feedback.bindCardSpotlight(showcase);
  app.components.renderProjectShowcase(showcase, app.data.projectList[state.activeProjectIdx], lang, dict);

  stage.querySelectorAll('[data-proj-idx]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextIdx = Number(tab.dataset.projIdx);
      if (nextIdx === state.activeProjectIdx) return;
      state.activeProjectIdx = nextIdx;
      state.activeCapIdx = 0;

      stage.querySelectorAll('[data-proj-idx]').forEach((t) => {
        const isAct = Number(t.dataset.projIdx) === state.activeProjectIdx;
        t.classList.toggle('is-active', isAct);
        t.setAttribute('aria-selected', String(isAct));
      });

      showcase.classList.add('is-switching');
      setTimeout(() => {
        app.components.renderProjectShowcase(showcase, app.data.projectList[state.activeProjectIdx], document.documentElement.lang || lang, dict);
        requestAnimationFrame(() => showcase.classList.remove('is-switching'));
      }, 220);
    });
  });
}

function updateProjectsLanguageInPlace(lang, dict) {
  const showcase = document.getElementById('projectShowcase');
  if (!showcase) {
    renderProjectsGrid(lang, dict);
    return;
  }
  app.components.renderProjectShowcase(showcase, app.data.projectList[state.activeProjectIdx], lang, dict);
}

  app.components.projectsGrid = { renderProjectsGrid, updateProjectsLanguageInPlace };
})(window);
