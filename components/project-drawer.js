(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.components = app.components || {};
  app.data = app.data || {};
  app.features = app.features || {};

function openProjectDrawer(project, lang, dict) {
  const drawer = document.getElementById('projectDrawer');
  const backdrop = document.getElementById('projectBackdrop');
  if (!drawer || !backdrop || !project) return;

  document.getElementById('drawerKicker').textContent = project.kicker || `${project.name} · ${project.version}`;
  document.getElementById('drawerTitle').textContent = `${project.name} ${project.version}`;
  document.getElementById('drawerIntro').textContent = project.intro?.[lang] || project.summary?.[lang] || '';

  const brandEl = document.getElementById('drawerBrand');
  if (project.image) {
    brandEl.className = 'drawer-hero-brand';
    brandEl.innerHTML = `<img src="${project.image}" alt="${project.name}" />`;
  } else {
    brandEl.className = 'drawer-hero-brand drawer-hero-brand--placeholder';
    brandEl.textContent = project.monogram || 'P';
  }

  document.getElementById('drawerFeatures').innerHTML = (project.features || []).map((f) => `
    <div class="drawer-feature">
      <span class="drawer-feature-idx">${f.idx}</span>
      <h4>${f.title[lang]}</h4>
      <p>${f.desc[lang]}</p>
    </div>
  `).join('');

  const visitBtn = document.getElementById('drawerVisitBtn');
  if (project.liveUrl) {
    visitBtn.href = project.liveUrl;
    visitBtn.textContent = project.ctaLabel?.[lang] || dict.projectVisit;
    visitBtn.removeAttribute('aria-disabled');
    visitBtn.style.display = 'inline-flex';
  } else {
    visitBtn.setAttribute('aria-disabled', 'true');
    visitBtn.style.display = 'none';
  }

  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('is-open');
}

function closeProjectDrawer() {
  const drawer = document.getElementById('projectDrawer');
  const backdrop = document.getElementById('projectBackdrop');
  drawer?.classList.remove('is-open');
  drawer?.setAttribute('aria-hidden', 'true');
  backdrop?.classList.remove('is-open');
}

function bindProjectDrawerEvents() {
  document.getElementById('closeDrawerBtn')?.addEventListener('click', closeProjectDrawer);
  document.getElementById('drawerDoneBtn')?.addEventListener('click', closeProjectDrawer);
  document.getElementById('projectBackdrop')?.addEventListener('click', closeProjectDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectDrawer();
  });
}

  app.components.projectDrawer = { openProjectDrawer, closeProjectDrawer, bindProjectDrawerEvents };
})(window);
