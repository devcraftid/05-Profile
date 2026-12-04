(() => {
  'use strict';

  const SMOOTH_TAU = 0.25;
  const GLIDE_TAU = 0.8;
  const DRAG_THRESHOLD = 6;
  const MAX_FLING = 4000;
  const INTRO_TIME = 0.7;
  const INTRO_STAGGER = 0.45;
  const HALF_SQRT_PI = Math.sqrt(Math.PI) / 2;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const toCssLength = (value) => (typeof value === 'number' ? `${value}px` : (value ?? undefined));

  const erf = (x) => {
    const a = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * a);
    const y =
      1 -
      ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
        t *
        Math.exp(-a * a);
    return x < 0 ? -y : y;
  };

  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const smootherstep = (t) => t * t * t * (t * (t * 6 - 15) + 10);

  const fadeMask = (size, vertical) => {
    const span = clamp(size, 0, 0.5) * 100;
    if (span <= 0) return undefined;
    const stops = [];
    for (let i = 0; i <= 12; i++) {
      stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${((span * i) / 12).toFixed(3)}%`);
    }
    for (let i = 12; i >= 0; i--) {
      stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${(100 - (span * i) / 12).toFixed(3)}%`);
    }
    return `linear-gradient(${vertical ? 'to bottom' : 'to right'}, ${stops.join(', ')})`;
  };

  const rotationMatrix = (degX, degY) => {
    const a = (degX * Math.PI) / 180;
    const b = (degY * Math.PI) / 180;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const cb = Math.cos(b);
    const sb = Math.sin(b);
    return [cb, 0, sb, sa * sb, ca, -sa * cb, -ca * sb, sa, ca * cb];
  };

  const unproject = (m, depth, sx, sy) => {
    const den = m[8] * depth - m[2] * sx - m[5] * sy;
    if (den <= 1e-6) return null;
    const t = (m[8] * depth) / den;
    if (t <= 0) return null;
    const qx = t * sx;
    const qy = t * sy;
    const qz = depth * (1 - t);
    return [m[0] * qx + m[3] * qy + m[6] * qz, m[1] * qx + m[4] * qy + m[7] * qz];
  };

  const project = (m, depth, px, py) => {
    const k = depth / (depth - (m[6] * px + m[7] * py));
    return [(m[0] * px + m[1] * py) * k, (m[3] * px + m[4] * py) * k];
  };

  /**
   * Mounts a React-Bits-style LogoLoop in Vanilla JS + CSS.
   */
  function createLogoLoop(mountEl, options = {}) {
    if (!mountEl) return null;

    const cfg = {
      logos: [],
      speed: 120,
      direction: 'left',
      width: '100%',
      logoHeight: 28,
      gap: 32,
      pauseOnHover: undefined,
      hoverSpeed: undefined,
      fadeOut: true,
      fadeOutWidth: 0.12,
      scaleOnHover: false,
      layout: 'line',
      bend: 0.5,
      focus: 0,
      magnify: 0,
      tiltX: 0,
      tiltY: 0,
      step: false,
      muted: 0,
      labels: 'none',
      draggable: true,
      scrollBoost: 0,
      intro: true,
      ariaLabel: 'Teknologi dan alat',
      className: '',
      ...options
    };

    const vertical = cfg.direction === 'up' || cfg.direction === 'down';
    const dirSign = (vertical ? cfg.direction === 'up' : cfg.direction !== 'right') ? 1 : -1;
    const hoverValue = cfg.hoverSpeed !== undefined ? cfg.hoverSpeed : cfg.pauseOnHover === false ? undefined : 0;
    const hasLinks = cfg.logos.some((item) => Boolean(item.href));

    const root = document.createElement('div');
    root.className = [
      'logoloop',
      vertical ? 'logoloop--vertical' : 'logoloop--horizontal',
      cfg.scaleOnHover && 'logoloop--scale-hover',
      cfg.className
    ]
      .filter(Boolean)
      .join(' ');
    root.setAttribute('role', 'region');
    root.setAttribute('aria-label', cfg.ariaLabel);
    if (cfg.intro) root.setAttribute('data-intro', '');
    if (cfg.draggable) root.setAttribute('data-draggable', '');
    const mutedAmt = clamp(cfg.muted, 0, 1);
    if (mutedAmt > 0) {
      root.setAttribute('data-muted', '');
      root.style.setProperty('--logoloop-gray', Math.min(1, mutedAmt * 2).toFixed(3));
      root.style.setProperty('--logoloop-dim', (1 - mutedAmt * 0.6).toFixed(3));
    }
    if (cfg.labels !== 'none') root.setAttribute('data-labels', cfg.labels);

    const wCss = vertical
      ? toCssLength(cfg.width) === '100%'
        ? undefined
        : toCssLength(cfg.width)
      : (toCssLength(cfg.width) ?? '100%');
    if (wCss) root.style.width = wCss;
    root.style.setProperty('--logoloop-gap', `${cfg.gap}px`);
    root.style.setProperty('--logoloop-logoHeight', `${cfg.logoHeight}px`);

    const mask = cfg.fadeOut ? fadeMask(cfg.fadeOutWidth, vertical) : undefined;
    if (mask) {
      root.style.webkitMaskImage = mask;
      root.style.maskImage = mask;
    }

    const track = document.createElement('div');
    track.className = 'logoloop__track';
    root.appendChild(track);
    mountEl.appendChild(root);

    let layoutState = { copies: 3, primary: 1 };

    const buildLists = (copies, primary) => {
      track.innerHTML = '';
      for (let copyIndex = 0; copyIndex < copies; copyIndex++) {
        const isPrimary = copyIndex === primary;
        const ul = document.createElement('ul');
        ul.className = 'logoloop__list';
        ul.setAttribute('role', 'list');
        if (!isPrimary) ul.setAttribute('aria-hidden', 'true');

        cfg.logos.forEach((item) => {
          const li = document.createElement('li');
          li.className = 'logoloop__item';
          li.setAttribute('role', 'listitem');
          if (item.hoverColor) {
            li.setAttribute('data-color', '');
            li.style.setProperty('--logoloop-item-color', item.hoverColor);
          }

          const contentEl = document.createElement(item.href ? 'a' : 'div');
          contentEl.className = 'logoloop__content';
          if (item.href) {
            contentEl.href = item.href;
            contentEl.target = '_blank';
            contentEl.rel = 'noreferrer noopener';
            contentEl.draggable = false;
            contentEl.setAttribute('aria-label', item.title || item.alt || 'logo');
            if (!isPrimary) contentEl.tabIndex = -1;
          }

          if (item.svg) {
            const span = document.createElement('span');
            span.className = 'logoloop__node';
            if (item.href) span.setAttribute('aria-hidden', 'true');
            span.innerHTML = item.svg;
            contentEl.appendChild(span);
          } else if (item.src) {
            const img = document.createElement('img');
            img.src = item.src;
            img.alt = item.alt ?? '';
            if (item.title) img.title = item.title;
            img.loading = 'lazy';
            img.decoding = 'async';
            img.draggable = false;
            contentEl.appendChild(img);
          }

          if ((cfg.labels === 'inline' || cfg.labels === 'below') && item.title) {
            const lbl = document.createElement('span');
            lbl.className = 'logoloop__label';
            lbl.textContent = item.title;
            contentEl.appendChild(lbl);
          }

          li.appendChild(contentEl);

          if (cfg.labels === 'hover' && item.title) {
            const tip = document.createElement('span');
            tip.className = 'logoloop__tip';
            tip.setAttribute('aria-hidden', 'true');
            tip.textContent = item.title;
            li.appendChild(tip);
          }

          ul.appendChild(li);
        });

        track.appendChild(ul);
      }
    };

    const query = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const st = {
      offset: 0,
      velocity: 0,
      period: 0,
      length: 0,
      box: [0, 0],
      items: [],
      snaps: [],
      pitch: 0,
      crossMax: 0,
      sizeMax: 0,
      tipMax: 0,
      geo: null,
      hovered: false,
      focused: false,
      pointer: null,
      pointerInside: false,
      mag: 0,
      magU: 0,
      magReady: false,
      drag: null,
      glide: false,
      suppressUntil: 0,
      pressedAt: -1e9,
      move: null,
      hold: 0,
      seek: null,
      scrollVel: 0,
      scrollY: window.scrollY,
      scrollT: 0,
      visible: typeof IntersectionObserver === 'undefined',
      introStart: -1,
      introDone: !cfg.intro,
      itemMode: false,
      active: null,
      raf: 0,
      last: 0,
      reduced: !!query?.matches,
      destroyed: false
    };

    const collect = () => {
      const items = [];
      Array.from(track.children).forEach((list, copy) => {
        Array.from(list.children).forEach((el, index) => {
          items.push({
            el,
            copy,
            index,
            content: el.children[0] || null,
            tip: el.children[1] || null,
            center: 0,
            size: 0,
            cross: 0,
            t: '',
            o: '',
            v: '',
            z: '',
            s: '',
            p: ''
          });
        });
      });
      st.items = items;
      st.active = null;
    };

    const clearItems = () => {
      for (const it of st.items) {
        it.el.style.transform = '';
        it.el.style.opacity = '';
        it.el.style.visibility = '';
        it.el.style.zIndex = '';
        if (it.content) it.content.style.transform = '';
        if (it.tip) it.tip.style.transform = '';
        it.t = it.o = it.v = it.z = it.s = it.p = '';
      }
    };

    const geometry = () => {
      const L = st.length;
      const P = st.period;
      const hc = st.crossMax;
      const w = st.sizeMax;
      const bend = clamp(cfg.bend, -1, 1);
      const geo = {
        mode: cfg.layout,
        shift: 0,
        uMin: -L / 2 - w,
        uMax: L / 2 + w,
        lead: 0,
        focus: clamp(cfg.focus, 0, 1) * 0.9,
        focusSigma: Math.max(40, L * 0.18),
        magnify: clamp(cfg.magnify, 0, 1),
        magSigma: Math.max(hc * 1.4, st.pitch * 1.1),
        amp: 0,
        k: 0,
        R: 0,
        sign: 1,
        limit: 0,
        C: 0,
        alpha: 0,
        depth: 0,
        pf: 1,
        tilted: false,
        tiltX: 0,
        tiltY: 0,
        m: [1, 0, 0, 0, 1, 0, 0, 0, 1],
        persp: 0
      };
      let pad = cfg.scaleOnHover ? hc * 0.15 : 0;
      const lens = (1 + geo.focus) * (1 + geo.magnify) - 1;
      if (geo.mode === 'wave') {
        geo.amp = bend * (hc * 0.6 + L * 0.035);
        geo.k = (2 * Math.PI) / Math.max(1, L / 1.25);
        pad += Math.abs(geo.amp) + (lens * hc) / 2 + hc * 0.08;
      } else if (geo.mode === 'arc' && Math.abs(bend) > 0.005) {
        const edge = Math.abs(bend) * (Math.PI / 4);
        const R = L / 2 / Math.sin(edge);
        const sag = R * (1 - Math.cos(edge));
        geo.R = R;
        geo.sign = Math.sign(bend);
        geo.shift = sag / 2;
        geo.limit = Math.PI * 0.6;
        const reach = R * Math.min(Math.PI / 2, Math.asin(Math.min(1, (L / 2 + w) / R))) + w;
        geo.uMin = -reach;
        geo.uMax = reach;
        pad += sag / 2 + (w / 2) * Math.sin(edge) + (lens * hc) / 2;
      } else if (geo.mode === 'orbit') {
        const R = Math.max(40, L * 0.43 - w * 0.2);
        const k = Math.max(1, Math.round((2 * Math.PI * R) / P));
        const alpha = Math.sign(bend) * Math.atan2(Math.abs(bend) * Math.max(hc * 2, R * 0.36), R);
        const depth = R * 5;
        const pf = depth / (depth - R * Math.cos(alpha));
        const pb = depth / (depth + R * Math.cos(alpha));
        const yf = R * Math.sin(alpha) * pf;
        const yb = -R * Math.sin(alpha) * pb;
        const grow = (1 + lens) * (cfg.scaleOnHover ? 1.2 : 1);
        const lo = Math.min(yf - (hc * pf * grow) / 2, yb - (hc * pb) / 2);
        const hi = Math.max(yf + (hc * pf * grow) / 2, yb + (hc * pb) / 2);
        geo.R = R;
        geo.C = k * P;
        geo.alpha = alpha;
        geo.depth = depth;
        geo.pf = pf;
        geo.shift = (lo + hi) / 2;
        geo.uMin = -geo.C / 2;
        geo.uMax = geo.C / 2;
        pad = Math.max(0, (hi - lo) / 2 - hc / 2);
      } else {
        pad += (lens * hc) / 2;
      }
      if (cfg.labels === 'hover') pad += vertical ? st.tipMax : hc * 0.2 + Math.max(11, hc * 0.26) * 1.3;
      const tx = clamp(cfg.tiltX, -60, 60);
      const ty = clamp(cfg.tiltY, -60, 60);
      if (Math.abs(tx) > 0.01 || Math.abs(ty) > 0.01) {
        geo.tilted = true;
        geo.tiltX = tx;
        geo.tiltY = ty;
        geo.m = rotationMatrix(tx, ty);
        geo.persp = Math.max(L, 480) * 1.3;
        const edge = L / 2 + w;
        const along = (s) => {
          const p = vertical ? unproject(geo.m, geo.persp, 0, s) : unproject(geo.m, geo.persp, s, 0);
          if (!p) return Math.sign(s) * L * 4;
          return clamp(vertical ? p[1] : p[0], -L * 4, L * 4);
        };
        const a = along(-edge);
        const b = along(edge);
        geo.uMin = Math.min(geo.uMin, a, b) - w;
        geo.uMax = Math.max(geo.uMax, a, b) + w;
        const band = hc / 2 + pad;
        let reach = band;
        for (const u of [a, b, 0]) {
          for (const v of [-band, band]) {
            const q = vertical ? project(geo.m, geo.persp, v, u) : project(geo.m, geo.persp, u, v);
            reach = Math.max(reach, Math.abs(vertical ? q[0] : q[1]));
          }
        }
        pad = reach - hc / 2;
      }
      const extra = hasLinks ? 2 : 0;
      geo.lead = (Math.max(0, Math.ceil((-geo.uMin - L / 2) / P)) + extra) * P;
      const copies = Math.max(2, Math.ceil((geo.uMax + L / 2 + geo.lead) / P) + 2 + (extra ? 1 : 0));
      const primary = Math.min(copies - 1, Math.floor((geo.lead + L / 2) / P));
      st.geo = geo;
      root.style.setProperty('--logoloop-pad', `${Math.ceil(pad)}px`);
      root.style.perspective = geo.tilted ? `${geo.persp}px` : '';
      track.style.transformOrigin = geo.tilted ? (vertical ? `50% ${L / 2}px` : `${L / 2}px 50%`) : '';

      if (copies !== layoutState.copies || primary !== layoutState.primary) {
        layoutState = { copies, primary };
        buildLists(copies, primary);
        collect();
        measure(true);
      }
    };

    const measure = (skipGeo = false) => {
      const lists = track.children;
      if (!lists.length || !st.items.length) {
        st.period = 0;
        return;
      }
      track.style.transform = 'none';
      clearItems();
      const rootRect = root.getBoundingClientRect();
      const k = root.offsetWidth ? rootRect.width / root.offsetWidth || 1 : 1;
      const trackRect = track.getBoundingClientRect();
      const origin = vertical ? trackRect.top : trackRect.left;
      let crossMax = 0;
      let sizeMax = 0;
      let tipMax = 0;
      for (const it of st.items) {
        const r = it.el.getBoundingClientRect();
        it.center = ((vertical ? r.top + r.height / 2 : r.left + r.width / 2) - origin) / k;
        it.size = (vertical ? r.height : r.width) / k;
        it.cross = (vertical ? r.width : r.height) / k;
        crossMax = Math.max(crossMax, it.cross);
        sizeMax = Math.max(sizeMax, it.size);
        if (it.tip && it.copy === 0) tipMax = Math.max(tipMax, it.tip.offsetWidth);
      }
      const a = lists[0].getBoundingClientRect();
      const b = lists[1] ? lists[1].getBoundingClientRect() : null;
      st.period = (b ? (vertical ? b.top - a.top : b.left - a.left) : vertical ? a.height : a.width) / k;
      const cs = getComputedStyle(root);
      st.box = [root.offsetWidth, root.offsetHeight];
      st.length = vertical
        ? root.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
        : root.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      st.crossMax = crossMax;
      st.sizeMax = sizeMax;
      st.tipMax = tipMax + crossMax * 0.25;
      const first = st.items.filter((it) => it.copy === 0);
      st.pitch = first.length ? st.period / first.length : st.period;
      st.snaps = first.map((it) => it.center);
      st.itemMode = false;
      if (st.period <= 0) return;
      if (!skipGeo) geometry();
    };

    const pointerU = () => {
      const geo = st.geo;
      if (!st.pointer || !geo) return null;
      let sx = st.pointer[0] - st.box[0] / 2;
      let sy = st.pointer[1] - st.box[1] / 2;
      if (geo.tilted) {
        const p = unproject(geo.m, geo.persp, sx, sy);
        if (!p) return null;
        sx = p[0];
        sy = p[1];
      }
      const s = vertical ? sy : sx;
      if (geo.mode === 'arc' && geo.R) return geo.R * Math.asin(clamp(s / geo.R, -1, 1));
      if (geo.mode === 'orbit') return Math.asin(clamp(s / (geo.R * geo.pf), -1, 1));
      return s;
    };

    const write = (it, key, prop, value, target) => {
      if (it[key] !== value) {
        it[key] = value;
        target.style[prop] = value;
      }
    };

    const render = (now) => {
      const geo = st.geo;
      const L = st.length;
      const half = L / 2;
      const T = -st.offset - geo.lead;
      const lineT = vertical
        ? `translate3d(0px, ${T.toFixed(2)}px, 0px)`
        : `translate3d(${T.toFixed(2)}px, 0px, 0px)`;
      track.style.transform = geo.tilted ? `rotateX(${geo.tiltX}deg) rotateY(${geo.tiltY}deg) ${lineT}` : lineT;

      const introRunning = st.introStart >= 0;
      const elapsed = introRunning ? (now - st.introStart) / 1000 : 0;
      const lensFocus = geo.mode === 'orbit' ? clamp(cfg.focus, 0, 1) * 0.9 : geo.focus;
      const lensMag = geo.magnify * st.mag;
      const cursorActive = lensMag > 0 && st.mag > 0.5 && geo.mode !== 'orbit';
      const wantsActive = cfg.focus > 0 || cfg.step || cursorActive;
      const needItems = geo.mode !== 'line' || lensFocus > 0 || lensMag > 0.0005 || introRunning;
      if (!needItems && st.itemMode) clearItems();
      st.itemMode = needItems;
      if (!needItems && !wantsActive) {
        if (st.active) {
          st.active.el.removeAttribute('data-active');
          st.active = null;
        }
        return;
      }

      let best = null;
      let bestDist = Infinity;
      for (const it of st.items) {
        const u = T + it.center - half;
        let x = u;
        let y = 0;
        let rot = 0;
        let scale = 1;
        let opacity = 1;
        let z = '';
        let hidden = false;
        let dist = Math.abs(u);

        let w = u;
        if (lensFocus > 0) {
          const kf = w / geo.focusSigma;
          scale *= 1 + lensFocus * Math.exp(-kf * kf);
          opacity *= 1 - 0.45 * lensFocus * (1 - Math.exp(-((u / (geo.focusSigma * 1.8)) ** 2)));
          w += lensFocus * geo.focusSigma * HALF_SQRT_PI * erf(kf);
        }
        const near = Math.abs(w - st.magU);
        if (lensMag > 0) {
          const km = (w - st.magU) / geo.magSigma;
          scale *= 1 + lensMag * Math.exp(-km * km);
          w += lensMag * geo.magSigma * HALF_SQRT_PI * erf(km);
        }
        x = w;
        if (geo.mode === 'wave') {
          y = geo.amp * Math.sin(geo.k * w);
          rot = (Math.atan(geo.amp * geo.k * Math.cos(geo.k * w)) * 90) / Math.PI;
        } else if (geo.mode === 'arc' && geo.R) {
          const phi = w / geo.R;
          if (Math.abs(phi) > geo.limit) hidden = true;
          x = geo.R * Math.sin(phi);
          y = geo.sign * (geo.R * (1 - Math.cos(phi)) - geo.shift);
          rot = (geo.sign * phi * 180) / Math.PI;
        }
        dist = cursorActive ? near : Math.abs(x);

        if (introRunning && !hidden) {
          const pos = clamp((x + half) / Math.max(1, L), 0, 1);
          const e = easeOut(clamp((elapsed - pos * INTRO_STAGGER) / INTRO_TIME, 0, 1));
          opacity *= e;
          y += (1 - e) * 14;
        }
        if (wantsActive && !hidden && dist < bestDist) {
          bestDist = dist;
          best = it;
        }
        if (!needItems) continue;
        const along = x - u;
        const t = hidden
          ? ''
          : `${vertical ? `translate3d(${y.toFixed(2)}px, ${along.toFixed(2)}px, 0px)` : `translate3d(${along.toFixed(2)}px, ${y.toFixed(2)}px, 0px)`}${
              rot ? ` rotate(${(vertical ? -rot : rot).toFixed(2)}deg)` : ''
            }`;
        write(it, 't', 'transform', t, it.el);
        write(it, 'o', 'opacity', hidden ? '0' : opacity > 0.999 ? '' : opacity.toFixed(3), it.el);
        write(it, 'v', 'visibility', hidden ? 'hidden' : '', it.el);
        write(it, 'z', 'zIndex', z, it.el);
        if (it.content) {
          write(it, 's', 'transform', Math.abs(scale - 1) < 0.0005 ? '' : `scale(${scale.toFixed(4)})`, it.content);
        }
        if (it.tip) {
          const lift = ((scale - 1) * it.cross) / 2;
          write(
            it,
            'p',
            'transform',
            Math.abs(lift) < 0.05 ? '' : vertical ? `translateX(${lift.toFixed(2)}px)` : `translateY(${lift.toFixed(2)}px)`,
            it.tip
          );
        }
      }

      const active = best && bestDist < Math.max(best.size, st.pitch) / 2 + 1 ? best : null;
      if (active !== st.active) {
        st.active?.el.removeAttribute('data-active');
        active?.el.setAttribute('data-active', '');
        st.active = active;
      }
    };

    const frame = (now) => {
      st.raf = 0;
      if (st.destroyed || !st.geo || st.period <= 0) return;
      const dt = st.last ? clamp((now - st.last) / 1000, 0, 0.1) : 0;
      st.last = now;
      const P = st.period;
      let busy = false;

      if (st.introStart === -1 && !st.introDone && st.visible) {
        if (cfg.intro && !st.reduced) {
          st.introStart = now;
        } else {
          st.introDone = true;
        }
        root.removeAttribute('data-intro');
      }
      if (st.introStart >= 0) {
        if ((now - st.introStart) / 1000 >= INTRO_TIME + INTRO_STAGGER) {
          st.introStart = -2;
          st.introDone = true;
        } else {
          busy = true;
        }
      }

      const travel = Math.sign(cfg.speed) || 1;
      const paused = st.focused || (st.hovered && hoverValue !== undefined);
      const pausedSpeed = st.focused ? 0 : (hoverValue ?? 0);
      let target = st.reduced ? 0 : paused ? pausedSpeed * travel * dirSign : cfg.speed * dirSign;

      if (cfg.scrollBoost > 0 && !st.reduced) {
        st.scrollVel *= Math.exp(-dt / 0.18);
        if (Math.abs(st.scrollVel) > 1) busy = true;
        target += clamp(st.scrollVel * cfg.scrollBoost, -3000, 3000) * travel * dirSign;
      }

      if (st.drag?.active) {
        busy = true;
      } else {
        const tau = st.glide ? GLIDE_TAU : SMOOTH_TAU;
        st.velocity += (target - st.velocity) * (1 - Math.exp(-dt / tau));
        if (st.glide && Math.abs(st.velocity - target) < 2) st.glide = false;
        if (Math.abs(st.velocity - target) < 0.01) st.velocity = target;
        st.offset += st.velocity * dt;
        if (st.velocity !== 0 || target !== 0) busy = true;
      }

      if (!st.focused && !st.drag?.active) {
        st.offset = ((st.offset % P) + P) % P;
      }

      const wantMag = cfg.magnify > 0 && st.pointerInside && !st.reduced ? 1 : 0;
      if (st.mag !== wantMag) {
        st.mag += (wantMag - st.mag) * (1 - Math.exp(-dt / (wantMag ? 0.12 : 0.25)));
        if (Math.abs(wantMag - st.mag) < 0.002) st.mag = wantMag;
        busy = true;
      }

      const pu = st.mag > 0 ? pointerU() : null;
      if (pu !== null) {
        if (!st.magReady) {
          st.magU = pu;
          st.magReady = true;
        }
        const next = st.magU + (pu - st.magU) * (1 - Math.exp(-dt / 0.06));
        if (Math.abs(next - pu) > 0.05) busy = true;
        st.magU = Math.abs(next - pu) > 0.05 ? next : pu;
      } else if (st.mag === 0) {
        st.magReady = false;
      }

      render(now);
      if (busy && st.visible && !st.destroyed) st.raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (st.raf || st.destroyed || !st.visible) return;
      st.last = 0;
      st.raf = requestAnimationFrame(frame);
    };

    const local = (e) => {
      const r = root.getBoundingClientRect();
      const k = root.offsetWidth ? r.width / root.offsetWidth || 1 : 1;
      return [(e.clientX - r.left) / k, (e.clientY - r.top) / k];
    };

    root.addEventListener('pointerenter', (e) => {
      st.hovered = true;
      if (e.pointerType !== 'touch') {
        st.pointerInside = true;
        st.pointer = local(e);
      }
      wake();
    });

    root.addEventListener('pointerleave', () => {
      st.hovered = false;
      st.pointerInside = false;
      wake();
    });

    root.addEventListener('pointerdown', (e) => {
      st.pressedAt = performance.now();
      if (!cfg.draggable || (e.pointerType === 'mouse' && e.button !== 0)) return;
      const [x, y] = local(e);
      if (e.pointerType !== 'touch') st.pointer = [x, y];
      st.drag = { id: e.pointerId, x, y, active: false, samples: [], anchor: 0, offset: 0 };
    });

    root.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'touch') {
        st.pointer = local(e);
        st.pointerInside = true;
      }
      const d = st.drag;
      if (d && e.pointerId === d.id) {
        const [x, y] = local(e);
        const along = vertical ? y - d.y : x - d.x;
        const across = vertical ? x - d.x : y - d.y;
        if (!d.active) {
          if (Math.abs(along) < DRAG_THRESHOLD) return wake();
          if (Math.abs(across) > Math.abs(along)) {
            st.drag = null;
            return wake();
          }
          d.active = true;
          d.anchor = along;
          d.offset = st.offset;
          st.glide = false;
          st.velocity = 0;
          try {
            root.setPointerCapture(e.pointerId);
          } catch {}
          root.setAttribute('data-dragging', '');
        }
        const next = d.offset - (along - d.anchor);
        const P = st.period || 1;
        st.offset = ((next % P) + P) % P;
        d.offset += st.offset - next;
        const now = performance.now();
        d.samples.push([now, along]);
        while (d.samples.length > 2 && now - d.samples[0][0] > 100) d.samples.shift();
      }
      wake();
    });

    const endDrag = (e, cancelled) => {
      const d = st.drag;
      if (!d || e.pointerId !== d.id) return;
      st.drag = null;
      if (!d.active) return;
      root.removeAttribute('data-dragging');
      try {
        root.releasePointerCapture(e.pointerId);
      } catch {}
      const now = performance.now();
      st.suppressUntil = now + 400;
      let v = 0;
      const s = d.samples;
      if (!cancelled && s.length > 1) {
        const [t0, a0] = s[0];
        const [t1, a1] = s[s.length - 1];
        if (t1 > t0 && now - t1 < 80) v = clamp((-(a1 - a0) / (t1 - t0)) * 1000, -MAX_FLING, MAX_FLING);
      }
      st.velocity = v;
      st.glide = Math.abs(v) > 30;
      wake();
    };

    root.addEventListener('pointerup', (e) => endDrag(e, false));
    root.addEventListener('pointercancel', (e) => endDrag(e, true));
    root.addEventListener('lostpointercapture', (e) => endDrag(e, true));
    root.addEventListener(
      'click',
      (e) => {
        if (performance.now() < st.suppressUntil) {
          e.preventDefault();
          e.stopPropagation();
          st.suppressUntil = 0;
        }
      },
      true
    );

    window.addEventListener(
      'scroll',
      () => {
        const now = performance.now();
        const y = window.scrollY;
        if (st.scrollT && now > st.scrollT) {
          const v = ((y - st.scrollY) / (now - st.scrollT)) * 1000;
          st.scrollVel += (clamp(v, -6000, 6000) - st.scrollVel) * 0.5;
        }
        st.scrollY = y;
        st.scrollT = now;
        if (cfg.scrollBoost > 0) wake();
      },
      { passive: true }
    );

    buildLists(layoutState.copies, layoutState.primary);
    collect();
    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => {
        measure();
        if (st.geo && st.period > 0) render(performance.now());
        wake();
      });
      ro.observe(root);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          st.visible = entry.isIntersecting;
          if (st.visible) wake();
        },
        { threshold: 0.1 }
      );
      io.observe(root);
    }

    wake();
    return { root, wake };
  }

  // Mount Fadel Ripai's real tech stack into #heroLogoLoop
  window.addEventListener('DOMContentLoaded', () => {
    const mount = document.getElementById('heroLogoLoop');
    if (!mount) return;

    const techLogos = [
      {
        title: 'PHP',
        hoverColor: '#8892BF',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="12" rx="10" ry="6.5"/><path d="M7.5 14V10h1.8a1.2 1.2 0 0 1 0 2.4H7.5M12 10v4m0-2h2v2m2.5 0V10h1.8a1.2 1.2 0 0 1 0 2.4h-1.8"/></svg>'
      },
      {
        title: 'HTML',
        hoverColor: '#E34F26',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z"/><path d="M8.5 8h7l-.3 3.5H9l.3 3 2.7.8 2.7-.8.2-2"/></svg>'
      },
      {
        title: 'CSS',
        hoverColor: '#38BDF8',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z"/><path d="M8 8h8l-.5 3.5H9.5l.2 2.5 2.3.7 2.3-.7.2-1.5"/></svg>'
      },
      {
        title: 'JavaScript',
        hoverColor: '#F7DF1E',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 11v5a1.5 1.5 0 0 1-3 0M14 15.5c.4.8 1.2 1 2 1 1 0 1.8-.5 1.8-1.4 0-1-1-1.3-2-1.7-1-.4-1.6-.7-1.6-1.5 0-.8.7-1.4 1.6-1.4.8 0 1.4.3 1.8.8"/></svg>'
      },
      {
        title: 'SQL / MySQL',
        hoverColor: '#4479A1',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>'
      },
      {
        title: 'C/C++ (Arduino)',
        hoverColor: '#00979D',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="12" r="4.5"/><circle cx="16.5" cy="12" r="4.5"/><path d="M5.5 12h4M14.5 12h4M16.5 10v4"/></svg>'
      },
      {
        title: 'ESP8266 / NodeMCU',
        hoverColor: '#10B981',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>'
      },
      {
        title: 'RFID Reader',
        hoverColor: '#6366F1',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 10h4M7 14h2M19.5 8.5a5 5 0 0 1 0 7M21.5 6a8.5 8.5 0 0 1 0 12"/></svg>'
      },
      {
        title: 'VS Code',
        hoverColor: '#007ACC',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l5 2.5v13L16 21 4 12l12-9z"/><path d="M16 3v18"/></svg>'
      },
      {
        title: 'Cisco Packet Tracer',
        hoverColor: '#1BA0D7',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
      }
    ];

    createLogoLoop(mount, {
      logos: techLogos,
      speed: 72,
      direction: 'left',
      logoHeight: 26,
      gap: 44,
      hoverSpeed: 0,
      scaleOnHover: true,
      magnify: 0.25,
      labels: 'inline',
      muted: 0.35,
      fadeOut: true,
      fadeOutWidth: 0.12,
      draggable: true,
      scrollBoost: 0.25,
      ariaLabel: 'Bahasa pemrograman, software, dan perangkat'
    });
  });
})();
