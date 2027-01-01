(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};
  app.features.ambient = app.features.ambient || {};

  function drawSnowLayer(context, flakes, isFront, width, height, pointer, wind, gustWave, time, deltaTime, createFlake) {
    context.clearRect(0, 0, width, height);
    const scatterRadius = isFront ? 208 : 176;
    const pressBoost = 1 + (pointer.pressPulse || 0) * 1.15;
    const hasPointer = pointer.active;
    const radiusSquared = scatterRadius * scatterRadius;

    for (let index = 0; index < flakes.length; index += 1) {
      const flake = flakes[index];
      if (hasPointer) {
        const dx = flake.x - pointer.x;
        const dy = flake.y - pointer.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared < radiusSquared && distanceSquared > 1) {
          const distance = Math.sqrt(distanceSquared);
          const influence = (1 - distance / scatterRadius) * (0.68 + flake.depth * 0.78) * pressBoost;
          const normalX = dx / distance;
          const normalY = dy / distance;
          flake.px += (normalX * 205 + pointer.vx * 0.2) * influence * deltaTime;
          flake.py += (normalY * 148 + pointer.vy * 0.16) * influence * deltaTime;
        }
      }

      const damping = Math.pow(0.18, deltaTime);
      flake.px *= damping;
      flake.py *= damping;
      const depthWind = wind * (0.28 + flake.depth * 0.92);
      const sway = Math.sin(time * flake.swayFreq + flake.phase) * flake.swayAmp;
      flake.x += (flake.vxBase + depthWind + sway + flake.px) * deltaTime;
      flake.y += (flake.vy + Math.abs(gustWave) * 0.18 * flake.depth + flake.py) * deltaTime;

      if (flake.y > height + flake.radius * 2) {
        flakes[index] = createFlake(isFront, false);
        continue;
      }
      if (flake.x > width + flake.radius * 2) flake.x = -flake.radius * 2;
      if (flake.x < -flake.radius * 2) flake.x = width + flake.radius * 2;

      context.globalAlpha = flake.alpha;
      const diameter = flake.radius * 2;
      context.drawImage(flake.sprite, flake.x - flake.radius, flake.y - flake.radius, diameter, diameter);
    }
    context.globalAlpha = 1;
  }

  app.features.ambient.drawSnowLayer = drawSnowLayer;
})(window);
