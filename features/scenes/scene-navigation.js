(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};

  function bindSceneNavigation(scenes, railDots, getActiveIndex) {
    railDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        document.getElementById(dot.dataset.target)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    window.addEventListener('keydown', (event) => {
      if (event.target.closest('input, textarea, select, [contenteditable="true"], dialog[open], .project-drawer.is-open')) return;
      const index = getActiveIndex();
      if (event.key === 'ArrowDown' && index < scenes.length - 1) {
        event.preventDefault();
        scenes[index + 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (event.key === 'ArrowUp' && index > 0) {
        event.preventDefault();
        scenes[index - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  app.features.bindSceneNavigation = bindSceneNavigation;
})(window);
