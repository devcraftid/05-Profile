(() => {
  'use strict';

  const SEG_EASE = 'cubic-bezier(0.77, 0, 0.175, 1)';
  const WARP = 0.6;
  const SIZES = {
    sm: [36, 12.5, 14, 15, 8],
    md: [44, 13.5, 16, 19, 9],
    lg: [52, 15, 18, 23, 10]
  };
  const BELL_BODY = 'M6 16.5V10a6 6 0 0 1 12 0v6.5l1.6 2.3H4.4L6 16.5z';

  const passOffset = (k, passes) => 1 - Math.pow(1 - (k + 2 / 3) / (passes + 1), WARP);

  const ringKeyframes = (from, amplitude, passes, decay) => {
    const frames = [{ transform: `rotate(${from}deg)`, offset: 0, easing: SEG_EASE }];
    for (let k = 0; k < passes; k++) {
      const angle = amplitude * Math.pow(1 - k / passes, decay) * (k % 2 ? 1 : -1);
      frames.push({
        transform: `rotate(${angle.toFixed(2)}deg)`,
        offset: passOffset(k, passes),
        easing: SEG_EASE
      });
    }
    frames.push({ transform: 'rotate(0deg)', offset: 1 });
    return frames;
  };

  const liveAngle = (el) => {
    const tf = getComputedStyle(el).transform;
    if (!tf || tf === 'none') return 0;
    const m = new DOMMatrix(tf);
    return (Math.atan2(m.b, m.a) * 180) / Math.PI;
  };

  /**
   * Mounts a React-Bits-style BellToggle into a container element.
   */
  function createBellToggle(container, options = {}) {
    if (!container) return null;

    const cfg = {
      offLabel: 'Ikuti Pembaruan',
      onLabel: 'Notifikasi Aktif',
      color: '#f5f5f5',
      background: '#27272a',
      onColor: '#18181b',
      onBackground: '#f5f5f5',
      size: 'md',
      radius: 22,
      ringAmplitude: 17,
      ringPasses: 5,
      ringDecay: 1,
      ringDuration: 820,
      ringPivot: 16,
      crossfadeMs: 200,
      revealBounce: 0,
      count: 0,
      badge: true,
      badgeColor: '#ef4444',
      badgeTextColor: '#ffffff',
      waves: true,
      clapper: false,
      defaultPressed: false,
      disabled: false,
      onChange: null,
      ...options
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [h, fs, iconSize, px, gap] = SIZES[cfg.size] ?? SIZES.md;

    let on = Boolean(cfg.defaultPressed);
    let currentT = on ? 1 : 0;
    let animFrame = null;
    let lastInput = 'pointer';
    let wOff = 0;
    let wOn = 0;

    const root = document.createElement('span');
    root.className = `bell-toggle${cfg.className ? ` ${cfg.className}` : ''}`;
    root.dataset.on = on ? 'true' : 'false';
    if (cfg.disabled) root.dataset.disabled = '';

    root.style.setProperty('--bt-color', cfg.color);
    root.style.setProperty('--bt-bg', cfg.background);
    root.style.setProperty('--bt-on-color', cfg.onColor);
    root.style.setProperty('--bt-on-bg', cfg.onBackground);
    root.style.setProperty('--bt-badge', cfg.badgeColor);
    root.style.setProperty('--bt-badge-ink', cfg.badgeTextColor);
    root.style.setProperty('--bt-radius', `${cfg.radius}px`);
    root.style.setProperty('--bt-fade', `${cfg.crossfadeMs}ms`);
    root.style.setProperty('--bt-pivot', `${cfg.ringPivot}%`);
    root.style.setProperty('--bt-h', `${h}px`);
    root.style.setProperty('--bt-fs', `${fs}px`);
    root.style.setProperty('--bt-icon', `${iconSize}px`);
    root.style.setProperty('--bt-px', `${px}px`);
    root.style.setProperty('--bt-gap', `${gap}px`);

    const bellSvg = cfg.clapper
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${BELL_BODY}"/><path d="M12 2.5V4"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`;

    root.innerHTML = `
      <button
        type="button"
        class="bell-toggle__button"
        aria-pressed="${on}"
        aria-label="${cfg.label ?? cfg.offLabel}"
        ${cfg.disabled ? 'disabled' : ''}
      >
        <span class="bell-toggle__bell" aria-hidden="true">
          <span class="bell-toggle__glyph">${bellSvg}</span>
          ${cfg.clapper ? '<span class="bell-toggle__clapper"><svg viewBox="0 0 24 24"><circle cx="12" cy="20.4" r="1.7" fill="currentColor"/></svg></span>' : ''}
          ${cfg.waves ? `
            <svg class="bell-toggle__wave bell-toggle__wave--left" viewBox="0 0 14 14">
              <path d="M14 8a6 6 0 0 0-6 6" />
              <path d="M14 4A10 10 0 0 0 4 14" />
            </svg>
            <svg class="bell-toggle__wave bell-toggle__wave--right" viewBox="0 0 14 14">
              <path d="M0 8a6 6 0 0 1 6 6" />
              <path d="M0 4a10 10 0 0 1 10 10" />
            </svg>
          ` : ''}
          ${cfg.badge ? `
            <span class="bell-toggle__badge">
              <span class="bell-toggle__digit">${cfg.count > 9 ? '9+' : cfg.count}</span>
            </span>
          ` : ''}
        </span>
        <span class="bell-toggle__say" aria-hidden="true">
          <span class="bell-toggle__face bell-toggle__face--off">${cfg.offLabel}</span>
          <span class="bell-toggle__face bell-toggle__face--on">${cfg.onLabel}</span>
        </span>
      </button>
    `;

    container.appendChild(root);

    const btn = root.querySelector('.bell-toggle__button');
    const glyphEl = root.querySelector('.bell-toggle__glyph');
    const clapperEl = root.querySelector('.bell-toggle__clapper');
    const waveLeft = root.querySelector('.bell-toggle__wave--left');
    const waveRight = root.querySelector('.bell-toggle__wave--right');
    const badgeEl = root.querySelector('.bell-toggle__badge');
    const offEl = root.querySelector('.bell-toggle__face--off');
    const onEl = root.querySelector('.bell-toggle__face--on');

    const updateClip = (tVal) => {
      const clipPx = Math.max(wOff, wOn) - (wOff + (wOn - wOff) * tVal);
      root.style.setProperty('--bt-clip', `${Math.max(0, clipPx).toFixed(2)}px`);
    };

    const measure = () => {
      if (offEl) wOff = offEl.offsetWidth;
      if (onEl) wOn = onEl.offsetWidth;
      updateClip(currentT);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (offEl) ro.observe(offEl);
    if (onEl) ro.observe(onEl);
    document.fonts?.ready.then(measure);

    const animateT = (target) => {
      if (animFrame) cancelAnimationFrame(animFrame);
      const startVal = currentT;
      const startTime = performance.now();
      const duration = 300;
      const bounce = cfg.revealBounce || 0;

      const step = (now) => {
        const p = Math.min((now - startTime) / duration, 1);
        // Smooth ease-out with optional subtle overshoot
        const eased = bounce > 0
          ? 1 - Math.pow(1 - p, 3) * (1 - bounce * Math.sin(p * Math.PI))
          : 1 - Math.pow(1 - p, 3);
        currentT = startVal + (target - startVal) * eased;
        updateClip(currentT);
        if (p < 1) {
          animFrame = requestAnimationFrame(step);
        } else {
          currentT = target;
          updateClip(currentT);
        }
      };
      animFrame = requestAnimationFrame(step);
    };

    const swing = (amplitude, passes, duration) => {
      if (!glyphEl) return;
      glyphEl.getAnimations().forEach((a) => a.cancel());
      glyphEl.animate(ringKeyframes(liveAngle(glyphEl), amplitude, passes, cfg.ringDecay), {
        duration,
        easing: 'linear'
      });

      if (clapperEl) {
        clapperEl.getAnimations().forEach((a) => a.cancel());
        clapperEl.animate(ringKeyframes(liveAngle(clapperEl), amplitude * 1.6, passes, cfg.ringDecay), {
          duration,
          delay: 70,
          easing: 'linear'
        });
      }

      if (!cfg.waves) return;
      for (let k = 0; k < passes; k++) {
        const side = k % 2 ? waveRight : waveLeft;
        if (!side) continue;
        const strength = Math.pow(1 - k / passes, cfg.ringDecay);
        side.animate(
          [
            { opacity: 0, transform: 'scale(0.55)' },
            { opacity: 0.9 * strength, offset: 0.3 },
            { opacity: 0, transform: 'scale(1.25)' }
          ],
          { duration: 380, delay: passOffset(k, passes) * duration, easing: 'ease-out' }
        );
      }
    };

    const syncBadge = () => {
      if (!badgeEl) return;
      if (cfg.badge && on && cfg.count > 0) {
        badgeEl.setAttribute('data-show', '');
      } else {
        badgeEl.removeAttribute('data-show');
      }
    };
    syncBadge();

    btn.addEventListener('pointerdown', (e) => {
      lastInput = 'pointer';
      if (e.button === 0 && !cfg.disabled) root.dataset.pressed = '';
    });
    const release = () => {
      delete root.dataset.pressed;
    };
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('pointerleave', release);
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') lastInput = 'keyboard';
    });

    btn.addEventListener('click', () => {
      on = !on;
      root.dataset.on = on ? 'true' : 'false';
      btn.setAttribute('aria-pressed', String(on));
      syncBadge();

      const usePointerAnim = lastInput === 'pointer' && !reduceMotion;
      if (usePointerAnim) {
        animateT(on ? 1 : 0);
        if (on) swing(cfg.ringAmplitude, cfg.ringPasses, cfg.ringDuration);
      } else {
        currentT = on ? 1 : 0;
        updateClip(currentT);
      }

      cfg.onChange?.(on);
    });

    return { root };
  }

  window.addEventListener('DOMContentLoaded', () => {
    const mount = document.getElementById('heroBellToggle');
    if (mount) {
      createBellToggle(mount, {
        offLabel: 'Ikuti Pembaruan',
        onLabel: 'Notifikasi Aktif',
        size: 'md',
        radius: 22,
        ringAmplitude: 17,
        ringPasses: 5,
        ringDecay: 1,
        ringDuration: 820,
        ringPivot: 16,
        crossfadeMs: 200,
        revealBounce: 0,
        waves: true,
        clapper: false,
        badge: false,
        defaultPressed: false
      });
    }
  });
})();
