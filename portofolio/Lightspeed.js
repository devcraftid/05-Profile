(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  function createLightspeed(container, options = {}) {
    if (!container) return null;

    const cfg = {
      starCount: 160,
      speed: 0.42, // Z-units per second (dt-normalized)
      maxDepth: 1.0,
      streakScale: 0.045,
      interactive: true,
      ...options
    };

    const canvas = document.createElement('canvas');
    canvas.className = 'lightspeed-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let width = 1;
    let height = 1;
    let cx = 0.5;
    let cy = 0.45;
    let targetCx = 0.5;
    let targetCy = 0.45;
    let visible = true;
    let raf = 0;
    let lastTime = 0;

    const stars = Array.from({ length: cfg.starCount }, () => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: Math.random() * cfg.maxDepth + 0.05,
      pz: 0,
      huePick: Math.random()
    }));

    const resetStar = (star, randomZ = false) => {
      star.x = (Math.random() - 0.5) * 2;
      star.y = (Math.random() - 0.5) * 2;
      star.z = randomZ ? Math.random() * cfg.maxDepth + 0.05 : cfg.maxDepth;
      star.pz = star.z;
      star.huePick = Math.random();
    };

    for (const s of stars) resetStar(s, true);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const getPalette = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      return isLight
        ? { primary: '79, 70, 229', secondary: '5, 150, 105', core: '24, 24, 27', baseAlpha: 0.38 }
        : { primary: '99, 102, 241', secondary: '16, 185, 129', core: '244, 244, 245', baseAlpha: 0.72 };
    };

    const tick = (now) => {
      raf = 0;
      if (!visible || document.hidden) return;

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      // Subtle smooth vanishing-point shift toward cursor
      const panRate = 1 - Math.exp(-3.5 * dt);
      cx += (targetCx - cx) * panRate;
      cy += (targetCy - cy) * panRate;

      const originX = width * cx;
      const originY = height * cy;
      const fov = Math.max(width, height) * 0.65;

      ctx.clearRect(0, 0, width, height);
      const pal = getPalette();

      for (const s of stars) {
        s.pz = s.z;
        s.z -= cfg.speed * dt;

        if (s.z <= 0.02) {
          resetStar(s, false);
          continue;
        }

        const sx = originX + (s.x / s.z) * fov;
        const sy = originY + (s.y / s.z) * fov;

        // Trail tail slightly further back in Z for crisp hyperspace streak
        const tailZ = Math.min(cfg.maxDepth, s.z + cfg.streakScale);
        const px = originX + (s.x / tailZ) * fov;
        const py = originY + (s.y / tailZ) * fov;

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) {
          resetStar(s, false);
          continue;
        }

        const depthRatio = 1 - s.z / cfg.maxDepth;
        const alpha = Math.min(1, depthRatio * 1.15) * pal.baseAlpha;
        const lineW = 0.6 + depthRatio * 1.8;

        const rgb = s.huePick < 0.55 ? pal.core : s.huePick < 0.82 ? pal.primary : pal.secondary;

        ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = lineW;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && visible && !document.hidden) {
        lastTime = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) wake();
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) wake();
    });

    if (cfg.interactive) {
      const updateTarget = (clientX, clientY) => {
        const rect = container.getBoundingClientRect();
        if (clientY < rect.top || clientY > rect.bottom) return;
        const nx = (clientX - rect.left) / Math.max(1, rect.width);
        const ny = (clientY - rect.top) / Math.max(1, rect.height);
        targetCx = 0.5 + (nx - 0.5) * 0.14;
        targetCy = 0.45 + (ny - 0.45) * 0.14;
      };

      window.addEventListener('pointermove', (e) => updateTarget(e.clientX, e.clientY), { passive: true });
      window.addEventListener(
        'touchmove',
        (e) => {
          const t = e.touches[0];
          if (t) updateTarget(t.clientX, t.clientY);
        },
        { passive: true }
      );
    }

    wake();
    return { wake };
  }

  window.addEventListener('DOMContentLoaded', () => {
    const mount = document.getElementById('heroLightspeed');
    if (mount) {
      createLightspeed(mount, {
        starCount: 150,
        speed: 0.38,
        streakScale: 0.042,
        interactive: true
      });
    }
  });
})();
