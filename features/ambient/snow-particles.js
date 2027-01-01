(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.features = app.features || {};
  app.features.ambient = app.features.ambient || {};

  function createSoftSprite(tint) {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext('2d');
    if (!context) return canvas;
    const gradient = context.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, `rgba(${tint}, 0.96)`);
    gradient.addColorStop(0.28, `rgba(${tint}, 0.56)`);
    gradient.addColorStop(0.62, `rgba(${tint}, 0.14)`);
    gradient.addColorStop(1, `rgba(${tint}, 0)`);
    context.fillStyle = gradient;
    context.beginPath();
    context.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    context.fill();
    return canvas;
  }

  function createSnowSprites() {
    return [
      createSoftSprite('240, 249, 255'),
      createSoftSprite('200, 234, 252'),
      createSoftSprite('226, 220, 255')
    ];
  }

  function makeSnowFlake(isFront, width, height, sprites, randomY = true) {
    const depth = isFront ? 0.65 + Math.random() * 0.35 : Math.pow(Math.random(), 1.4) * 0.85;
    const radius = isFront ? 6.5 + Math.random() * 9.5 : 2.4 + depth * 7.8;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -radius * 2 - Math.random() * 70,
      depth,
      radius,
      vy: 14 + depth * 36 + Math.random() * 8,
      vxBase: -4 + (Math.random() - 0.5) * 14,
      px: 0,
      py: 0,
      swayAmp: 6 + depth * 18,
      swayFreq: 0.45 + Math.random() * 0.75,
      phase: Math.random() * Math.PI * 2,
      alpha: isFront ? 0.14 + Math.random() * 0.22 : 0.16 + depth * 0.48,
      sprite: sprites[Math.floor(Math.random() * sprites.length)]
    };
  }

  app.features.ambient.createSnowSprites = createSnowSprites;
  app.features.ambient.makeSnowFlake = makeSnowFlake;
})(window);
