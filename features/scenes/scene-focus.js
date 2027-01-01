(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function updateSceneFocus(scenes, reduceMotion) {
    const center = window.innerHeight / 2;
    const fadeDistance = Math.max(window.innerHeight * 0.72, 320);
    let best = { name: scenes[0].dataset.scene, index: 0, focus: -1 };

    scenes.forEach((scene, index) => {
      const rect = scene.getBoundingClientRect();
      const containsCenter = rect.top <= center && rect.bottom >= center;
      const distance = containsCenter ? 0 : (rect.top > center ? rect.top - center : center - rect.bottom);
      const focus = reduceMotion.matches ? 1 : clamp(1 - distance / fadeDistance, 0, 1);
      const scale = reduceMotion.matches ? 1 : 0.985 + focus * 0.015;
      const shift = reduceMotion.matches ? 0 : (rect.top > center ? 10 : -10) * (1 - focus);

      // Opacity and transform retain the depth cue without expensive full-section blur filters.
      scene.style.setProperty('--scene-focus', focus.toFixed(3));
      scene.style.setProperty('--scene-scale', scale.toFixed(4));
      scene.style.setProperty('--scene-shift', `${shift.toFixed(1)}px`);
      if (focus > 0.3) scene.classList.add('is-inview');
      if (focus > best.focus) best = { name: scene.dataset.scene, index, focus };
    });

    return best;
  }

  app.features.updateSceneFocus = updateSceneFocus;
})(window);
