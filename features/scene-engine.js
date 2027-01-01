/* Coordinates the smaller scene, progress, navigation, and pointer modules. */
(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};

  function initSceneEngine() {
    const scenes = Array.from(document.querySelectorAll('.scene[data-scene]'));
    const railDots = Array.from(document.querySelectorAll('#sceneRail .rail-dot'));
    const scrollBar = document.getElementById('scrollBar');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!scenes.length) return () => {};

    let frameId = 0;
    let activeScene = '';
    let activeIndex = 0;

    const update = () => {
      frameId = 0;
      app.features.updateScrollProgress(scrollBar);
      const best = app.features.updateSceneFocus(scenes, reduceMotion);
      if (best.name !== activeScene && best.focus > 0.1) {
        activeScene = best.name;
        activeIndex = best.index;
        document.body.dataset.scene = activeScene;
        railDots.forEach((dot) => dot.classList.toggle('is-active', dot.dataset.target === activeScene));
      }
    };
    const requestUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    app.features.bindSceneNavigation(scenes, railDots, () => activeIndex);
    const stopPointerTracking = app.features.initScenePointerTracking(reduceMotion);
    update();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      stopPointerTracking();
    };
  }

  app.features.initSceneEngine = initSceneEngine;
})(window);
