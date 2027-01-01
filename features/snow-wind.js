/* Ambient snow animation: preserve the two-layer look while keeping the frame work lean. */
(function (window, document) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};
  app.features.ambient = app.features.ambient || {};

  function initWindSnow() {
    const backCanvas = document.getElementById('auroraSnowBack');
    const frontCanvas = document.getElementById('auroraSnowFront');
    if (!backCanvas || !frontCanvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => {};
    }

    const backContext = backCanvas.getContext('2d');
    const frontContext = frontCanvas.getContext('2d');
    if (!backContext || !frontContext) return () => {};

    let width = 0;
    let height = 0;
    let backFlakes = [];
    let frontFlakes = [];
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let isRunning = false;
    const sprites = app.features.ambient.createSnowSprites();
    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      pressPulse: 0,
      releaseAfterPulse: false
    };
    let lastPointerTime = 0;

    const updatePointer = (clientX, clientY) => {
      const now = performance.now();
      if (pointer.active) {
        const delta = Math.max(8, now - lastPointerTime) / 1000;
        pointer.vx = Math.max(-1100, Math.min(1100, (clientX - pointer.x) / delta));
        pointer.vy = Math.max(-1100, Math.min(1100, (clientY - pointer.y) / delta));
      }
      pointer.x = clientX;
      pointer.y = clientY;
      pointer.active = true;
      lastPointerTime = now;
    };

    const onPointerMove = (event) => {
      if (event.pointerType === 'touch' || event.pointerType === 'pen' || event.pointerType === 'mouse') {
        updatePointer(event.clientX, event.clientY);
      }
    };
    const onPointerDown = (event) => {
      updatePointer(event.clientX, event.clientY);
      pointer.pressPulse = 1;
      pointer.releaseAfterPulse = false;
    };
    const onPointerUp = (event) => {
      if (event.pointerType === 'touch' || event.pointerType === 'pen') {
        pointer.releaseAfterPulse = true;
      }
    };
    const resetPointer = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
      pointer.pressPulse = 0;
      pointer.releaseAfterPulse = false;
    };
    const onPointerLeave = () => {
      // A released touch keeps its short press impulse instead of losing it on pointerleave.
      if (pointer.releaseAfterPulse) {
        pointer.vx = 0;
        pointer.vy = 0;
        return;
      }
      resetPointer();
    };

    function makeFlake(isFront, randomY) {
      return app.features.ambient.makeSnowFlake(isFront, width, height, sprites, randomY);
    }

    function resize() {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      // Snow is deliberately soft; a modest backing resolution saves substantial GPU fill work.
      const isMobile = width < 720;
      const deviceRatio = window.devicePixelRatio || 1;
      const dpr = Math.min(deviceRatio, isMobile ? 1.2 : 1.35);
      [backCanvas, frontCanvas].forEach((canvas) => {
        const pixelWidth = Math.round(width * dpr);
        const pixelHeight = Math.round(height * dpr);
        if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
          canvas.width = pixelWidth;
          canvas.height = pixelHeight;
        }
      });
      backContext.setTransform(dpr, 0, 0, dpr, 0, 0);
      frontContext.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep the original snow density and both depth layers intact.
      const total = isMobile
        ? Math.min(44, Math.max(28, Math.floor((width * height) / 10500)))
        : Math.min(84, Math.max(46, Math.floor((width * height) / 16500)));
      const frontCount = Math.max(6, Math.round(total * 0.22));
      const backCount = total - frontCount;
      backFlakes = Array.from({ length: backCount }, () => makeFlake(false, true));
      frontFlakes = Array.from({ length: frontCount }, () => makeFlake(true, true));
    }

    function tick(now) {
      if (!isRunning || document.hidden) return;
      const deltaTime = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += deltaTime;
      pointer.vx *= 0.86;
      pointer.vy *= 0.86;
      pointer.pressPulse *= Math.pow(0.018, deltaTime);
      if (pointer.releaseAfterPulse && pointer.pressPulse < 0.04) {
        pointer.active = false;
        pointer.releaseAfterPulse = false;
      }

      const windState = app.features.ambient.getWindState(elapsed);
      app.features.ambient.drawSnowLayer(
        backContext, backFlakes, false, width, height, pointer,
        windState.wind, windState.gustWave, elapsed, deltaTime, makeFlake
      );
      app.features.ambient.drawSnowLayer(
        frontContext, frontFlakes, true, width, height, pointer,
        windState.wind, windState.gustWave, elapsed, deltaTime, makeFlake
      );
      frameId = window.requestAnimationFrame(tick);
    }

    function start() {
      if (isRunning || document.hidden) return;
      isRunning = true;
      lastTime = performance.now();
      frameId = window.requestAnimationFrame(tick);
    }

    function stop() {
      isRunning = false;
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
    }

    function onVisibilityChange() {
      if (document.hidden) {
        stop();
        pointer.active = false;
        pointer.vx = 0;
        pointer.vy = 0;
        pointer.pressPulse = 0;
        pointer.releaseAfterPulse = false;
      } else {
        start();
      }
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', resetPointer, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('blur', resetPointer);
    document.addEventListener('visibilitychange', onVisibilityChange);
    start();

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', resetPointer);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', resetPointer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }

  app.features.initWindSnow = initWindSnow;
})(window, document);
