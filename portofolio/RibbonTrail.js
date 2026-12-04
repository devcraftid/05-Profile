(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.createElement('canvas');
    canvas.className = 'ribbon-trail-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const POINT_COUNT = 26;
    const MAX_WIDTH = 11;
    const HEAD_FOLLOW = 16;
    const SEGMENT_FOLLOW = 22;
    const IDLE_HOLD_MS = 550;

    const points = Array.from({ length: POINT_COUNT }, () => ({
      x: -100,
      y: -100
    }));

    let mouseX = -100;
    let mouseY = -100;
    let hasMoved = false;
    let lastMoveTime = 0;
    let lastFrameTime = 0;
    let alpha = 0;
    let raf = 0;

    const getColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const c1 = cs.getPropertyValue('--accent').trim() || '#6366f1';
      const c2 = cs.getPropertyValue('--accent-2').trim() || '#10b981';
      return [c1, c2];
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const drawRibbon = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (alpha < 0.01) return;

      const [c1, c2] = getColors();
      const leftPts = [];
      const rightPts = [];

      let prevNx = 0;
      let prevNy = -1;

      for (let i = 0; i < points.length; i++) {
        const curr = points[i];
        const next = points[Math.min(i + 1, points.length - 1)];
        const prev = points[Math.max(i - 1, 0)];

        const dx = next.x - prev.x;
        const dy = next.y - prev.y;
        const len = Math.hypot(dx, dy);

        let nx = prevNx;
        let ny = prevNy;
        if (len > 0.001) {
          nx = -dy / len;
          ny = dx / len;
          prevNx = nx;
          prevNy = ny;
        }

        const t = i / (points.length - 1);
        const halfW = (1 - t) * (1 - t * 0.25) * (MAX_WIDTH * 0.5);

        leftPts.push({ x: curr.x + nx * halfW, y: curr.y + ny * halfW });
        rightPts.push({ x: curr.x - nx * halfW, y: curr.y - ny * halfW });
      }

      const tail = points[points.length - 1];
      const gradLen = Math.hypot(tail.x - points[0].x, tail.y - points[0].y);
      if (gradLen < 0.5) return;

      const grad = ctx.createLinearGradient(points[0].x, points[0].y, tail.x, tail.y);
      grad.addColorStop(0, c1);
      grad.addColorStop(1, c2);

      ctx.save();
      ctx.globalAlpha = alpha * 0.68;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(leftPts[0].x, leftPts[0].y);

      for (let i = 1; i < leftPts.length - 1; i++) {
        const xc = (leftPts[i].x + leftPts[i + 1].x) * 0.5;
        const yc = (leftPts[i].y + leftPts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(leftPts[i].x, leftPts[i].y, xc, yc);
      }
      ctx.lineTo(leftPts[leftPts.length - 1].x, leftPts[leftPts.length - 1].y);

      for (let i = rightPts.length - 1; i > 0; i--) {
        const xc = (rightPts[i].x + rightPts[i - 1].x) * 0.5;
        const yc = (rightPts[i].y + rightPts[i - 1].y) * 0.5;
        ctx.quadraticCurveTo(rightPts[i].x, rightPts[i].y, xc, yc);
      }
      ctx.lineTo(rightPts[0].x, rightPts[0].y);

      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (now) => {
      raf = 0;
      if (!hasMoved) return;

      const dt = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 1 / 60;
      lastFrameTime = now;

      const idleMs = now - lastMoveTime;
      const targetAlpha = idleMs < IDLE_HOLD_MS ? 1 : 0;
      const alphaRate = targetAlpha > alpha ? 10 : 4;
      alpha += (targetAlpha - alpha) * (1 - Math.exp(-alphaRate * dt));

      const headFactor = 1 - Math.exp(-HEAD_FOLLOW * dt);
      points[0].x += (mouseX - points[0].x) * headFactor;
      points[0].y += (mouseY - points[0].y) * headFactor;

      const segFactor = 1 - Math.exp(-SEGMENT_FOLLOW * dt);
      let totalSpread = Math.hypot(mouseX - points[0].x, mouseY - points[0].y);

      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const dx = prev.x - curr.x;
        const dy = prev.y - curr.y;
        curr.x += dx * segFactor;
        curr.y += dy * segFactor;
        totalSpread += Math.hypot(dx, dy);
      }

      drawRibbon();

      if (alpha > 0.01 || totalSpread > 0.4) {
        raf = requestAnimationFrame(tick);
      } else {
        lastFrameTime = 0;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    const wake = () => {
      if (!raf) {
        lastFrameTime = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const updatePoint = (x, y, snap = false) => {
      mouseX = x;
      mouseY = y;
      lastMoveTime = performance.now();

      if (!hasMoved || snap) {
        hasMoved = true;
        for (const pt of points) {
          pt.x = mouseX;
          pt.y = mouseY;
        }
      }
      wake();
    };

    window.addEventListener(
      'pointermove',
      (e) => {
        updatePoint(e.clientX, e.clientY, false);
      },
      { passive: true }
    );

    window.addEventListener(
      'pointerdown',
      (e) => {
        if (e.pointerType === 'touch') {
          updatePoint(e.clientX, e.clientY, true);
        }
      },
      { passive: true }
    );

    window.addEventListener(
      'touchmove',
      (e) => {
        const touch = e.touches[0];
        if (touch) updatePoint(touch.clientX, touch.clientY, false);
      },
      { passive: true }
    );

    window.addEventListener('pointerup', () => {
      lastMoveTime = performance.now() - IDLE_HOLD_MS + 180;
      wake();
    });

    document.documentElement.addEventListener('pointerleave', () => {
      lastMoveTime = 0;
      wake();
    });
  });
})();
