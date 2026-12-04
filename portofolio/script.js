(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================================
     1. Theme Toggle (Dark / Light)
     ========================================================================== */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  themeToggle?.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });

  /* ==========================================================================
     2. Navigation 17: Condensing Bar, Scroll Progress & Sliding Scroll-Spy Pill
     ========================================================================== */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbarWrapper = document.getElementById('navbarWrapper');
  const navSpyPill = document.getElementById('navSpyPill');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main .section[id]');

  const positionSpyPill = () => {
    if (!navSpyPill) return;
    const activeLink = document.querySelector('.nav-link.active');
    if (!activeLink || activeLink.offsetWidth === 0) {
      navSpyPill.style.opacity = '0';
      return;
    }
    navSpyPill.style.width = `${activeLink.offsetWidth}px`;
    navSpyPill.style.transform = `translateX(${activeLink.offsetLeft}px)`;
    navSpyPill.style.opacity = '1';
  };

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) {
      scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }

    if (navbarWrapper) {
      navbarWrapper.classList.toggle('is-condensed', scrollTop > 40);
    }

    if (sections.length > 0) {
      let activeId = 'skills';
      sections.forEach((sec) => {
        const top = sec.offsetTop - 200;
        if (scrollTop >= top) {
          const id = sec.getAttribute('id') || '';
          if (id && id !== 'hero') activeId = id;
        }
      });

      navLinks.forEach((link) => {
        const target = link.getAttribute('data-section');
        if (target) link.classList.toggle('active', target === activeId);
      });

      const dockItems = document.querySelectorAll('.dock-item[data-dock-target]');
      const dockActive = scrollTop < 260 ? 'hero' : activeId;
      dockItems.forEach((item) => {
        item.classList.toggle('active', item.getAttribute('data-dock-target') === dockActive);
      });
    }

    positionSpyPill();
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', positionSpyPill, { passive: true });
  document.fonts?.ready.then(positionSpyPill);
  updateScrollUI();

  /* ==========================================================================
     2B. Profile 2: 3 Profiles Switcher & Tabbed Profile Card
     ========================================================================== */
  const p2Card = document.getElementById('profile2Card');
  if (p2Card) {
    const profiles = {
      fadel: {
        name: 'Fadel Ripai',
        role: 'Web, Database & Eksplorasi IoT',
        email: 'fadelripai@gmail.com',
        avatarHtml: '<img src="assets/avatar.jpg" alt="Fadel Ripai" class="p2-avatar" />',
        bio: 'Berfokus pada pembuatan website menggunakan PHP, HTML, CSS, JavaScript, dan pengelolaan database MySQL, serta eksplorasi mikrokontroler ESP8266, modul RFID, dan simulasi jaringan.',
        meta: [
          { lbl: 'Web & Server', val: 'PHP, HTML, CSS, JS, MySQL' },
          { lbl: 'IoT & Jaringan', val: 'ESP8266, RFID, Cisco Packet Tracer' },
          { lbl: 'Status', val: 'Terbuka untuk diskusi' }
        ],
        skills: ['PHP', 'HTML', 'CSS', 'JavaScript', 'SQL / MySQL', 'C/C++ (Arduino)', 'Visual Studio Code', 'XAMPP', 'Arduino IDE', 'phpMyAdmin', 'Cisco Packet Tracer'],
        devices: ['ESP8266 / NodeMCU', 'RFID Reader', 'IoT (Internet of Things)', 'WiFi & Captive Portal', 'Web Server', 'Router ZTE'],
        links: [
          { label: 'fadelripai@gmail.com ↗', href: 'mailto:fadelripai@gmail.com' },
          { label: 'GitHub ↗', href: 'https://github.com/devcraftid', ext: true },
          { label: 'LinkedIn ↗', href: 'https://linkedin.com', ext: true }
        ]
      },
      yuma: {
        name: 'Yumaarya Sutaanjali',
        role: 'Kolaborator',
        email: 'Kolaborator • Tim Eksplorasi',
        avatarHtml: '<span class="p2-avatar-init p3-init-yuma">YS</span>',
        bio: 'Kolaborator dalam pengembangan dan eksplorasi proyek bersama.',
        meta: [
          { lbl: 'Peran', val: 'Kolaborator' },
          { lbl: 'Kolaborasi', val: 'Bersama Fadel Ripai' },
          { lbl: 'Status', val: 'Aktif' }
        ],
        skills: ['Kolaborasi Proyek', 'Pengembangan Bersama'],
        devices: ['Ruang Diskusi', 'Dokumentasi Tim'],
        links: [{ label: 'Hubungi via Halaman Kontak →', href: 'index.html#contact' }]
      },
      tiyas: {
        name: 'Tiyas Anggara Putra',
        role: 'Kolaborator',
        email: 'Kolaborator • Tim Eksplorasi',
        avatarHtml: '<span class="p2-avatar-init p3-init-tiyas">TA</span>',
        bio: 'Kolaborator dalam pengembangan dan eksplorasi proyek bersama.',
        meta: [
          { lbl: 'Peran', val: 'Kolaborator' },
          { lbl: 'Kolaborasi', val: 'Bersama Fadel Ripai' },
          { lbl: 'Status', val: 'Aktif' }
        ],
        skills: ['Kolaborasi Proyek', 'Pengembangan Bersama'],
        devices: ['Ruang Diskusi', 'Dokumentasi Tim'],
        links: [{ label: 'Hubungi via Halaman Kontak →', href: 'index.html#contact' }]
      }
    };

    const renderProfile = (key, animate = true) => {
      const p = profiles[key] || profiles.fadel;
      const apply = () => {
        const av = document.getElementById('p2AvatarWrap');
        const nm = document.getElementById('p2Name');
        const rl = document.getElementById('p2Role');
        const em = document.getElementById('p2Email');
        const bio = document.getElementById('p2Bio');
        const meta = document.getElementById('p2MetaGrid');
        const sk = document.getElementById('p2SkillsChips');
        const dv = document.getElementById('p2DeviceChips');
        const lk = document.getElementById('p2LinksRow');
        const copyBtn = document.getElementById('p2CopyBtn');

        if (av) av.innerHTML = p.avatarHtml;
        if (nm) nm.textContent = p.name;
        if (rl) rl.textContent = p.role;
        if (em) em.textContent = p.email;
        if (bio) bio.textContent = p.bio;
        if (copyBtn) {
          copyBtn.style.display = p.email.includes('@') ? '' : 'none';
          copyBtn.setAttribute('data-email', p.email);
        }
        if (meta) {
          meta.innerHTML = p.meta
            .map((m) => `<div class="p2-meta-box"><span>${m.lbl}</span><strong>${m.val}</strong></div>`)
            .join('');
        }
        if (sk) sk.innerHTML = p.skills.map((s) => `<span class="tool-chip">${s}</span>`).join('');
        if (dv) dv.innerHTML = p.devices.map((d) => `<span class="tool-chip">${d}</span>`).join('');
        if (lk) {
          lk.innerHTML = p.links
            .map((l) => `<a href="${l.href}"${l.ext ? ' target="_blank" rel="noreferrer"' : ''} class="social-link">${l.label}</a>`)
            .join('');
        }
      };

      document.querySelectorAll('.p3-pill[data-member]').forEach((btn) => {
        const active = btn.getAttribute('data-member') === (profiles[key] ? key : 'fadel');
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      if (animate && !prefersReducedMotion) {
        p2Card.classList.add('is-switching');
        setTimeout(() => {
          apply();
          p2Card.classList.remove('is-switching');
        }, 160);
      } else {
        apply();
      }
    };

    document.querySelectorAll('.p3-pill[data-member]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderProfile(btn.getAttribute('data-member'), true);
      });
    });

    const p2Tabs = p2Card.querySelectorAll('.p2-tab[data-p2-tab]');
    const p2Panels = p2Card.querySelectorAll('.p2-panel[data-p2-panel]');
    p2Tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-p2-tab');
        p2Tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        p2Panels.forEach((p) => {
          p.classList.toggle('active', p.getAttribute('data-p2-panel') === target);
        });
      });
    });

    const urlMember = new URLSearchParams(window.location.search).get('member') || 'fadel';
    renderProfile(urlMember, false);
  }

  /* ==========================================================================
     3. Magnetic Buttons (Desktop)
     ========================================================================== */
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  if (!isTouch && !prefersReducedMotion) {
    // Magnetic Pull Effect
    document.querySelectorAll('.magnetic').forEach((el) => {
      const strength = Number(el.getAttribute('data-strength') || 20);
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        el.style.transform = `translate(${relX * strength * 0.35}px, ${relY * strength * 0.35}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ==========================================================================
     3B. Hero 52: 3D Depth-Streaming Cards Toward Viewer
     ========================================================================== */
  const streamStage = document.getElementById('heroStreamStage');
  if (streamStage) {
    const streamItems = [
      { tag: 'Profil', title: 'Fadel Ripai', img: 'assets/avatar.jpg', ox: -0.22, oy: -0.14 },
      { tag: 'Web & Server', title: 'PHP & MySQL', code: 'SELECT * FROM buku;', ox: 0.24, oy: -0.2 },
      { tag: 'IoT Hardware', title: 'ESP8266 / NodeMCU', code: 'WiFi.begin(ssid, pass);', ox: -0.26, oy: 0.2 },
      { tag: 'Frontend', title: 'HTML, CSS & JS', code: 'document.querySelector()', ox: 0.22, oy: 0.18 },
      { tag: 'Perangkat', title: 'RFID Reader', code: 'mfrc522.PICC_ReadCard()', ox: 0.0, oy: -0.24 },
      { tag: 'Jaringan', title: 'Cisco & Router ZTE', code: '192.168.1.1 / Portal', ox: -0.04, oy: 0.24 }
    ];

    const cards = streamItems.map((item, idx) => {
      const el = document.createElement('div');
      el.className = 'stream-card';
      const media = item.img
        ? `<img src="${item.img}" alt="${item.title}" />`
        : `<span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-secondary);padding:0 10px;text-align:center;">${item.code}</span>`;
      el.innerHTML = `
        <div class="stream-card-photo">${media}</div>
        <div class="stream-card-tag">${item.tag}</div>
        <div class="stream-card-title">${item.title}</div>
      `;
      streamStage.appendChild(el);
      return {
        el,
        ox: item.ox,
        oy: item.oy,
        progress: idx / streamItems.length
      };
    });

    if (prefersReducedMotion) {
      cards.forEach((c, i) => {
        const spread = (i - 2.5) * 18;
        c.el.style.transform = `translate3d(calc(-50% + ${spread}px), calc(-50% + ${spread * 0.5}px), 0) scale(0.92)`;
        c.el.style.opacity = i === 0 ? '1' : '0.45';
      });
    } else {
      let lastT = 0;
      let visible = true;
      let raf = 0;

      const tick = (now) => {
        raf = 0;
        if (!visible || document.hidden) return;
        const dt = lastT ? Math.min((now - lastT) / 1000, 0.05) : 1 / 60;
        lastT = now;

        const w = streamStage.clientWidth || 340;
        const h = streamStage.clientHeight || 360;

        for (const c of cards) {
          c.progress = (c.progress + dt * 0.14) % 1;
          const p = c.progress;
          // Depth from far (-680px) to near (+160px)
          const z = -680 + p * 840;
          const scale = 0.35 + p * 0.85;
          const x = c.ox * w * (0.4 + p * 0.75);
          const y = c.oy * h * (0.4 + p * 0.75);

          // Fade in from back, hold crisp in middle, fade out past viewer
          const fadeIn = Math.min(1, p / 0.25);
          const fadeOut = p > 0.78 ? Math.max(0, 1 - (p - 0.78) / 0.22) : 1;
          const op = fadeIn * fadeOut;

          c.el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) scale(${scale.toFixed(3)})`;
          c.el.style.opacity = op.toFixed(3);
          c.el.style.zIndex = String(Math.round(p * 100));
        }

        raf = requestAnimationFrame(tick);
      };

      const wake = () => {
        if (!raf && visible && !document.hidden) {
          lastT = 0;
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
      io.observe(streamStage);
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) wake();
      });
      wake();
    }
  }

  /* ==========================================================================
     4. Spotlight & Subtle 3D Tilt on Cards (Desktop & Mobile Touch)
     ========================================================================== */
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    const updateSpotlight = (clientX, clientY) => {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      if (!prefersReducedMotion && card.classList.contains('tilt-card')) {
        const rotateY = ((x / rect.width) - 0.5) * 6;
        const rotateX = ((y / rect.height) - 0.5) * -6;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      }
    };

    card.addEventListener('pointermove', (e) => {
      updateSpotlight(e.clientX, e.clientY);
    });

    card.addEventListener('pointerdown', (e) => {
      card.classList.add('is-touch-active');
      updateSpotlight(e.clientX, e.clientY);
    });

    const resetCard = () => {
      card.classList.remove('is-touch-active');
      if (card.classList.contains('tilt-card')) {
        card.style.transform = '';
      }
    };

    card.addEventListener('pointerleave', resetCard);
    card.addEventListener('pointerup', resetCard);
    card.addEventListener('pointercancel', resetCard);
  });

  /* ==========================================================================
     5. Scroll Reveal & Animated Stats Counter
     ========================================================================== */
  const animateCounter = (el) => {
    const target = Number(el.getAttribute('data-target') || 0);
    const suffix = el.getAttribute('data-suffix') || '';
    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1200;
    const start = performance.now();
    const step = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (elapsed < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');

        const counters = entry.target.querySelectorAll('.stat-number[data-target]');
        counters.forEach((counter) => {
          if (!counter.dataset.counted) {
            counter.dataset.counted = 'true';
            animateCounter(counter);
          }
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
    revealObserver.observe(el);
  });

  /* ==========================================================================
     6. Project Category Filter
     ========================================================================== */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');

      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const match = filter === 'all' || cat === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ==========================================================================
     7. Project Detail Modal
     ========================================================================== */
  const projectData = {
    perpustakaan: {
      title: 'Website & Sistem Perpustakaan',
      tags: ['Web & Database', 'PHP', 'MySQL'],
      desc: 'Membangun website dan sistem manajemen perpustakaan menggunakan PHP untuk logika server dan SQL / MySQL untuk menyimpan data buku serta anggota, dijalankan secara lokal dengan XAMPP dan dikelola melalui phpMyAdmin.',
      metrics: [
        { val: 'PHP + SQL', lbl: 'Bahasa & Database' },
        { val: 'XAMPP', lbl: 'Web Server Lokal' }
      ],
      stack: ['PHP', 'HTML', 'CSS', 'SQL / MySQL', 'phpMyAdmin']
    },
    iot_rfid: {
      title: 'Mikrokontroler ESP8266 & RFID',
      tags: ['IoT', 'C/C++ (Arduino)', 'Hardware'],
      desc: 'Eksplorasi pemrograman mikrokontroler ESP8266 / NodeMCU dan modul RFID Reader menggunakan bahasa C/C++ di Arduino IDE untuk kebutuhan dasar Internet of Things.',
      metrics: [
        { val: 'ESP8266', lbl: 'NodeMCU WiFi' },
        { val: 'RFID', lbl: 'Pembaca Kartu' }
      ],
      stack: ['C/C++ (Arduino)', 'Arduino IDE', 'ESP8266 / NodeMCU', 'RFID Reader']
    },
    jaringan: {
      title: 'Simulasi Jaringan, WiFi & Router',
      tags: ['Jaringan', 'IoT', 'Simulasi'],
      desc: 'Mempelajari topologi jaringan dan skenario IoT menggunakan Cisco Packet Tracer, serta mengeksplorasi cara kerja WiFi, Captive Portal, Web Server, dan perangkat Router ZTE.',
      metrics: [
        { val: 'Packet Tracer', lbl: 'Simulasi Jaringan' },
        { val: 'Router ZTE', lbl: 'WiFi & Captive Portal' }
      ],
      stack: ['Cisco Packet Tracer', 'WiFi & Captive Portal', 'Web Server', 'Router ZTE']
    },
    frontend: {
      title: 'Halaman Web & Interaksi',
      tags: ['Frontend', 'HTML & CSS', 'JavaScript'],
      desc: 'Penyusunan struktur halaman web dengan HTML, pengaturan tata letak dan tema dengan CSS, serta penambahan interaksi dan logika program dengan JavaScript di Visual Studio Code.',
      metrics: [
        { val: 'VS Code', lbl: 'Editor Kode' },
        { val: 'Responsif', lbl: 'Tampilan Web' }
      ],
      stack: ['HTML', 'CSS', 'JavaScript', 'Visual Studio Code']
    }
  };

  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalMeta = document.getElementById('modalMeta');
  const modalMetrics = document.getElementById('modalMetrics');
  const modalStack = document.getElementById('modalStack');
  const modalDemoBtn = document.getElementById('modalDemoBtn');

  const openModal = (key) => {
    const data = projectData[key];
    if (!data || !modal) return;

    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalMeta.innerHTML = data.tags.map((t) => `<span class="tag">${t}</span>`).join('');
    modalMetrics.innerHTML = data.metrics
      .map(
        (m) => `
      <div class="metric-box">
        <div class="metric-val">${m.val}</div>
        <div class="metric-lbl">${m.lbl}</div>
      </div>`
      )
      .join('');
    modalStack.innerHTML = data.stack.map((s) => `<span class="tech-pill">${s}</span>`).join('');

    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => {
      modal.hidden = true;
    }, 300);
  };

  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-project');
      if (key) openModal(key);
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalDemoBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  /* ==========================================================================
     8. Copy Email & Toast Notification
     ========================================================================== */
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer;

  const showToast = (msg) => {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  };

  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email') || 'fadelripai@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email ${email} berhasil disalin!`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });

  /* ==========================================================================
     9. Features 18: Timed Workflow Tabs
     ========================================================================== */
  const wfStage = document.getElementById('workflowStage');
  if (wfStage) {
    const wfTabs = wfStage.querySelectorAll('.workflow-tab');
    const wfPanels = wfStage.querySelectorAll('.wf-panel');
    const wfTitle = document.getElementById('wfWindowTitle');
    const wfBadge = document.getElementById('wfWindowBadge');

    const wfMeta = [
      { title: 'index.php — Visual Studio Code', badge: 'PHP • HTML • CSS • JS' },
      { title: 'localhost/phpmyadmin — XAMPP', badge: 'SQL / MySQL • Apache' },
      { title: 'esp8266_rfid.ino — Arduino IDE', badge: 'C/C++ • ESP8266 • RFID' },
      { title: 'topologi.pkt — Cisco Packet Tracer', badge: 'WiFi • Captive Portal • ZTE' }
    ];

    const TAB_DURATION = 5000;
    let currentTab = 0;
    let elapsed = 0;
    let lastTick = 0;
    let paused = false;
    let visible = false;
    let raf = 0;

    const selectTab = (index) => {
      currentTab = index;
      elapsed = 0;
      wfTabs.forEach((tab, i) => {
        const isActive = i === index;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
        const bar = tab.querySelector('.wf-tab-progress > span');
        if (bar) bar.style.width = isActive && prefersReducedMotion ? '100%' : '0%';
      });
      wfPanels.forEach((panel, i) => {
        panel.classList.toggle('active', i === index);
      });
      if (wfTitle && wfMeta[index]) wfTitle.textContent = wfMeta[index].title;
      if (wfBadge && wfMeta[index]) wfBadge.textContent = wfMeta[index].badge;
    };

    wfTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        selectTab(idx);
      });
    });

    wfStage.addEventListener('mouseenter', () => { paused = true; });
    wfStage.addEventListener('mouseleave', () => { paused = false; lastTick = 0; });

    const tickWf = (now) => {
      raf = 0;
      if (prefersReducedMotion || !visible || document.hidden) return;
      if (!paused) {
        const dt = lastTick ? Math.min(now - lastTick, 100) : 0;
        elapsed += dt;
        const pct = Math.min(100, (elapsed / TAB_DURATION) * 100);
        const activeBar = wfTabs[currentTab]?.querySelector('.wf-tab-progress > span');
        if (activeBar) activeBar.style.width = `${pct.toFixed(1)}%`;

        if (elapsed >= TAB_DURATION) {
          selectTab((currentTab + 1) % wfTabs.length);
        }
      }
      lastTick = now;
      raf = requestAnimationFrame(tickWf);
    };

    const wakeWf = () => {
      if (!raf && !prefersReducedMotion && visible && !document.hidden) {
        lastTick = 0;
        raf = requestAnimationFrame(tickWf);
      }
    };

    const wfIo = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) wakeWf();
      },
      { threshold: 0.1 }
    );
    wfIo.observe(wfStage);

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) wakeWf();
    });

    selectTab(0);
  }

  /* ==========================================================================
     9B. Gallery 8: Dynamic Supabase Gallery, Filter Tabs & Animated Reflow
     ========================================================================== */
  const g8Grid = document.getElementById('gallery8Grid');
  const g8Tabs = document.querySelectorAll('[data-g8-filter]');
  const g8CatLabels = {
    web: 'Web & DB',
    iot: 'IoT',
    jaringan: 'Jaringan',
    aktivitas: 'Aktivitas'
  };

  let g8ActiveFilter = 'all';

  const applyG8Filter = () => {
    if (!g8Grid) return;
    const items = g8Grid.querySelectorAll('.g8-item[data-g8-cat]');
    let visibleCount = 0;

    items.forEach((item) => {
      const cat = item.getAttribute('data-g8-cat');
      const match = g8ActiveFilter === 'all' || cat === g8ActiveFilter;
      item.classList.remove('is-reflow-in');
      item.classList.toggle('is-reflow-hidden', !match);
      if (match) {
        visibleCount++;
        if (!prefersReducedMotion) {
          void item.offsetWidth;
          item.classList.add('is-reflow-in');
        }
      }
    });

    let emptyEl = document.getElementById('gallery8Empty');
    if (visibleCount === 0) {
      if (!emptyEl) {
        emptyEl = document.createElement('div');
        emptyEl.id = 'gallery8Empty';
        emptyEl.className = 'g8-empty';
        g8Grid.appendChild(emptyEl);
      }
      emptyEl.textContent = items.length === 0
        ? 'Belum ada foto dokumentasi yang diunggah.'
        : 'Belum ada dokumentasi pada kategori ini.';
      emptyEl.style.display = 'block';
    } else if (emptyEl) {
      emptyEl.style.display = 'none';
    }
  };

  if (g8Tabs.length) {
    g8Tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        g8ActiveFilter = tab.getAttribute('data-g8-filter') || 'all';
        g8Tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        applyG8Filter();
      });
    });
  }

  /* ==========================================================================
     10. Supabase Integration & Social Proof 5 (Auto-Cycling Real Reviews)
     ========================================================================== */
  const SUPABASE_URL = 'https://wcbsbktadielkslcozjy.supabase.co';
  const SUPABASE_ANON_KEY =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndjYnNia3RhZGllbGtzbGNvemp5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4MzMyMTYsImV4cCI6MjExMTQwOTIxNn0.HO7AAOeLSNsbbPPF9eWAsURp6_FGIZzc6VAO3p1Er_Y';

  const sbHeaders = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json'
  };

  const spCard = document.getElementById('spCard');
  const spBody = document.getElementById('spBody');
  const spQuote = document.getElementById('spQuote');
  const spAvatarLg = document.getElementById('spAvatarLg');
  const spName = document.getElementById('spName');
  const spRole = document.getElementById('spRole');
  const spAvatarsBar = document.getElementById('spAvatarsBar');
  const spStatusBadge = document.getElementById('supabaseStatusBadge');
  const testimonialForm = document.getElementById('testimonialForm');

  const getInitials = (name) => {
    const parts = String(name || 'P').trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  };

  let reviews = [];
  let activeReview = 0;
  let cycleTimer = null;
  let spHovered = false;

  const renderReview = (idx, animate = true) => {
    if (!spQuote || !spName || !spRole || !spAvatarLg) return;
    if (!reviews.length) {
      spQuote.textContent = 'Belum ada masukan tersimpan. Jadilah yang pertama menulis ulasan melalui form di samping.';
      spAvatarLg.innerHTML = '<img src="assets/avatar.jpg" alt="Fadel Ripai" class="sp-avatar-img" />';
      spName.textContent = 'Fadel Ripai';
      spRole.textContent = 'Menunggu masukan pertama';
      if (spAvatarsBar) spAvatarsBar.innerHTML = '';
      return;
    }

    activeReview = ((idx % reviews.length) + reviews.length) % reviews.length;
    const item = reviews[activeReview];

    const applyContent = () => {
      spQuote.textContent = item.message;
      spAvatarLg.textContent = getInitials(item.name);
      spName.textContent = item.name;
      spRole.textContent = item.role || 'Pengunjung';
      if (spAvatarsBar) {
        spAvatarsBar.querySelectorAll('.sp-avatar-btn').forEach((btn, i) => {
          btn.classList.toggle('active', i === activeReview);
        });
      }
    };

    if (animate && spBody && !prefersReducedMotion) {
      spBody.classList.add('is-switching');
      setTimeout(() => {
        applyContent();
        spBody.classList.remove('is-switching');
      }, 180);
    } else {
      applyContent();
    }
  };

  const buildAvatarBar = () => {
    if (!spAvatarsBar) return;
    spAvatarsBar.innerHTML = '';
    reviews.forEach((item, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sp-avatar-btn${i === activeReview ? ' active' : ''}`;
      btn.textContent = getInitials(item.name);
      btn.title = item.name;
      btn.setAttribute('aria-label', `Lihat ulasan dari ${item.name}`);
      btn.addEventListener('click', () => {
        renderReview(i, true);
      });
      spAvatarsBar.appendChild(btn);
    });
  };

  const startCycle = () => {
    if (cycleTimer) clearInterval(cycleTimer);
    if (prefersReducedMotion || reviews.length <= 1) return;
    cycleTimer = setInterval(() => {
      if (!spHovered && !document.hidden) {
        renderReview(activeReview + 1, true);
      }
    }, 4500);
  };

  spCard?.addEventListener('mouseenter', () => { spHovered = true; });
  spCard?.addEventListener('mouseleave', () => { spHovered = false; });

  const loadTestimonials = async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/testimonials?select=id,name,role,message,created_at&order=created_at.desc&limit=12`, {
        headers: sbHeaders
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      reviews = Array.isArray(data) ? data : [];
      buildAvatarBar();
      renderReview(0, false);
      startCycle();
      if (spStatusBadge) {
        spStatusBadge.innerHTML = '<span class="pulse-dot"></span><span>Terbuka untuk Masukan</span>';
      }
    } catch {
      reviews = [];
      renderReview(0, false);
      if (spStatusBadge) {
        spStatusBadge.innerHTML = '<span class="pulse-dot"></span><span>Terbuka untuk Masukan</span>';
      }
    }
  };

  loadTestimonials();

  let siteCommentsEnabled = true;
  let galleryItemsCache = [];
  let activeGalleryItem = null;
  const likedGalleryIds = new Set(JSON.parse(localStorage.getItem('liked-gallery-ids') || '[]'));

  const gmModal = document.getElementById('galleryModal');
  const gmClose = document.getElementById('gmClose');
  const gmImage = document.getElementById('gmImage');
  const gmCategory = document.getElementById('gmCategory');
  const gmTitle = document.getElementById('gmTitle');
  const gmSubtitle = document.getElementById('gmSubtitle');
  const gmLikeBtn = document.getElementById('gmLikeBtn');
  const gmLikeCount = document.getElementById('gmLikeCount');
  const gmLinkBtn = document.getElementById('gmLinkBtn');
  const gmCommentsList = document.getElementById('gmCommentsList');
  const gmCommentForm = document.getElementById('gmCommentForm');
  const gmDisabledNote = document.getElementById('gmCommentsDisabledNote');

  const toggleLikeGallery = async (itemId) => {
    const item = galleryItemsCache.find((x) => String(x.id) === String(itemId));
    if (!item) return;
    if (likedGalleryIds.has(String(item.id))) {
      showToast('Anda sudah menyukai dokumentasi ini.');
      return;
    }
    const nextLikes = (Number(item.likes_count) || 0) + 1;
    item.likes_count = nextLikes;
    likedGalleryIds.add(String(item.id));
    localStorage.setItem('liked-gallery-ids', JSON.stringify([...likedGalleryIds]));

    document.querySelectorAll(`[data-like-id="${item.id}"]`).forEach((btn) => {
      btn.classList.add('is-liked');
      const cnt = btn.querySelector('.like-cnt');
      if (cnt) cnt.textContent = String(nextLikes);
    });
    if (activeGalleryItem && String(activeGalleryItem.id) === String(item.id)) {
      if (gmLikeCount) gmLikeCount.textContent = String(nextLikes);
      gmLikeBtn?.classList.add('is-liked');
    }

    try {
      await fetch(`${SUPABASE_URL}/rest/v1/gallery_items?id=eq.${item.id}`, {
        method: 'PATCH',
        headers: sbHeaders,
        body: JSON.stringify({ likes_count: nextLikes })
      });
    } catch {}
  };

  const loadGalleryComments = async (galleryId) => {
    if (!gmCommentsList) return;
    gmCommentsList.innerHTML = '<p class="empty-note">Memuat komentar...</p>';
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/gallery_comments?gallery_id=eq.${galleryId}&select=id,author_name,comment_text,created_at&order=created_at.desc`,
        { headers: sbHeaders }
      );
      if (!res.ok) throw new Error('HTTP');
      const rows = await res.json();
      if (!Array.isArray(rows) || !rows.length) {
        gmCommentsList.innerHTML = '<p class="empty-note">Belum ada komentar.</p>';
        return;
      }
      gmCommentsList.innerHTML = rows
        .map((c) => {
          const dt = c.created_at ? new Date(c.created_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }) : '';
          return `
            <div class="gm-comment-item">
              <strong>${escapeHtml(c.author_name)}</strong><span>${dt}</span>
              <p>${escapeHtml(c.comment_text)}</p>
            </div>`;
        })
        .join('');
    } catch {
      gmCommentsList.innerHTML = '<p class="empty-note">Belum ada komentar.</p>';
    }
  };

  const normalizeExtUrl = (raw) => {
    const u = String(raw || '').trim();
    if (!u) return '';
    return /^https?:\/\//i.test(u) ? u : `https://${u}`;
  };

  const openGalleryModal = (itemId) => {
    const item = galleryItemsCache.find((x) => String(x.id) === String(itemId));
    if (!item || !gmModal) return;
    activeGalleryItem = item;
    if (gmImage) {
      gmImage.src = item.image_url;
      gmImage.alt = item.title || 'Dokumentasi';
    }
    if (gmCategory) gmCategory.textContent = g8CatLabels[item.category] || item.category || 'Dokumentasi';
    if (gmTitle) gmTitle.textContent = item.title || '';
    if (gmSubtitle) gmSubtitle.textContent = item.subtitle || '';
    if (gmLikeCount) gmLikeCount.textContent = String(Number(item.likes_count) || 0);
    if (gmLikeBtn) {
      gmLikeBtn.classList.toggle('is-liked', likedGalleryIds.has(String(item.id)));
      gmLikeBtn.onclick = () => toggleLikeGallery(item.id);
    }
    if (gmLinkBtn) {
      const href = normalizeExtUrl(item.link_url);
      if (href) {
        gmLinkBtn.href = href;
        gmLinkBtn.hidden = false;
      } else {
        gmLinkBtn.hidden = true;
      }
    }
    if (gmCommentForm) gmCommentForm.hidden = !siteCommentsEnabled;
    if (gmDisabledNote) gmDisabledNote.hidden = siteCommentsEnabled;

    loadGalleryComments(item.id);
    gmModal.hidden = false;
    requestAnimationFrame(() => gmModal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  };

  const closeGalleryModal = () => {
    if (!gmModal) return;
    gmModal.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => {
      gmModal.hidden = true;
      activeGalleryItem = null;
    }, 280);
  };

  gmClose?.addEventListener('click', closeGalleryModal);
  gmModal?.addEventListener('click', (e) => {
    if (e.target === gmModal) closeGalleryModal();
  });

  gmCommentForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!activeGalleryItem || !siteCommentsEnabled) return;
    const author = document.getElementById('gmAuthorInput')?.value.trim() || '';
    const text = document.getElementById('gmCommentInput')?.value.trim() || '';
    const btn = document.getElementById('gmCommentSubmitBtn');
    if (author.length < 2 || text.length < 2) {
      showToast('Isi nama dan komentar Anda.');
      return;
    }
    if (btn) btn.disabled = true;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/gallery_comments`, {
        method: 'POST',
        headers: sbHeaders,
        body: JSON.stringify({
          gallery_id: activeGalleryItem.id,
          author_name: author,
          comment_text: text
        })
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.message || 'Komentar sedang dinonaktifkan atau gagal dikirim.');
      }
      document.getElementById('gmCommentInput').value = '';
      await loadGalleryComments(activeGalleryItem.id);
      showToast('Komentar berhasil ditambahkan!');
    } catch (err) {
      showToast(err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  const loadGallery = async () => {
    if (!g8Grid) return;
    try {
      let res = await fetch(`${SUPABASE_URL}/rest/v1/gallery_items?select=*&order=created_at.desc`, {
        headers: sbHeaders
      });
      if (!res.ok) {
        res = await fetch(`${SUPABASE_URL}/rest/v1/gallery_items?select=id,title,subtitle,category,image_url&order=created_at.desc`, {
          headers: sbHeaders
        });
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const items = await res.json();
      galleryItemsCache = Array.isArray(items) ? items : [];
      g8Grid.innerHTML = '';
      galleryItemsCache.forEach((item) => {
        const art = document.createElement('article');
        art.className = 'g8-item spotlight-card';
        art.setAttribute('data-g8-cat', item.category || 'aktivitas');

        const catLabel = g8CatLabels[item.category] || item.category || 'Dokumentasi';
        const isLiked = likedGalleryIds.has(String(item.id));
        const likes = Number(item.likes_count) || 0;
        const safeLink = item.link_url ? escapeHtml(normalizeExtUrl(item.link_url)) : '';

        art.innerHTML = `
          <div class="g8-media-box">
            <span class="g8-cat-pill">${catLabel}</span>
            <img src="${item.image_url}" alt="${escapeHtml(item.title)}" class="g8-photo" loading="lazy" style="cursor:pointer;" />
            <div class="g8-caption">
              <strong></strong>
              <span></span>
            </div>
          </div>
          <div class="g8-actions-bar">
            <div class="g8-actions-left">
              <button type="button" class="g8-action-btn${isLiked ? ' is-liked' : ''}" data-like-id="${item.id}">♥ <span class="like-cnt">${likes}</span></button>
              <button type="button" class="g8-action-btn" data-comment-id="${item.id}">💬 Komentar</button>
            </div>
            ${safeLink ? `<a href="${safeLink}" target="_blank" rel="noreferrer" class="g8-action-btn">Link ↗</a>` : ''}
          </div>
        `;
        art.querySelector('.g8-caption strong').textContent = item.title || '';
        art.querySelector('.g8-caption span').textContent = item.subtitle || '';
        art.querySelector('.g8-photo').addEventListener('click', () => openGalleryModal(item.id));
        art.querySelector(`[data-like-id="${item.id}"]`).addEventListener('click', (e) => {
          e.stopPropagation();
          toggleLikeGallery(item.id);
        });
        art.querySelector(`[data-comment-id="${item.id}"]`).addEventListener('click', (e) => {
          e.stopPropagation();
          openGalleryModal(item.id);
        });
        g8Grid.appendChild(art);
      });
      applyG8Filter();
    } catch {
      g8Grid.innerHTML = '';
      applyG8Filter();
    }
  };

  loadGallery();

  const loadSiteSettings = async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/site_settings?id=eq.1&select=*`, {
        headers: sbHeaders
      });
      if (!res.ok) return;
      const rows = await res.json();
      const s = Array.isArray(rows) ? rows[0] : null;
      if (!s) return;

      siteCommentsEnabled = s.comments_enabled !== false;
      if (gmCommentForm) gmCommentForm.hidden = !siteCommentsEnabled;
      if (gmDisabledNote) gmDisabledNote.hidden = siteCommentsEnabled;

      if (s.availability_text) {
        const heroBadgeText = document.querySelector('.hero-badge span:last-child');
        if (heroBadgeText) heroBadgeText.textContent = s.availability_text;
      }
      if (s.about_statement) {
        const aboutEl = document.querySelector('.about-10-statement');
        if (aboutEl) aboutEl.textContent = s.about_statement;
      }
      if (s.email) {
        document.querySelectorAll('.copy-email-btn').forEach((btn) => {
          btn.setAttribute('data-email', s.email);
          const span = btn.querySelector('span');
          if (span && span.textContent.includes('@')) span.textContent = s.email;
        });
        document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
          a.href = `mailto:${s.email}`;
          if (a.textContent.includes('@')) a.textContent = s.email;
        });
      }
      if (s.github_url) {
        document.querySelectorAll('a[href*="github.com"]').forEach((a) => {
          a.href = s.github_url;
        });
      }
      if (s.linkedin_url) {
        document.querySelectorAll('a[href*="linkedin.com"]').forEach((a) => {
          a.href = s.linkedin_url;
        });
      }
    } catch {}
  };

  loadSiteSettings();

  const loadNewsletterTopics = async () => {
    const listEl = document.getElementById('nl1IssuesList');
    if (!listEl) return;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/blog_posts?select=slug,title,category,read_time&order=created_at.desc&limit=4`, {
        headers: sbHeaders
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      const head = '<div class="nl-1-issues-head"><span>Catatan Terbaru</span></div>';
      if (!Array.isArray(rows) || !rows.length) {
        listEl.innerHTML = `${head}<p class="empty-note">Belum ada catatan yang dipublikasikan.</p>`;
        return;
      }
      listEl.innerHTML =
        head +
        rows
          .map(
            (r, idx) => `
          <a href="blog.html?topic=${encodeURIComponent(r.slug)}" class="nl-1-issue spotlight-card">
            <div class="card-spotlight" aria-hidden="true"></div>
            <span class="nl-1-num">${String(idx + 1).padStart(2, '0')}</span>
            <div class="nl-1-issue-body">
              <strong>${escapeHtml(r.title)}</strong>
              <span>${escapeHtml(r.category || 'CATATAN')} • ${escapeHtml(r.read_time || '3 menit baca')}</span>
            </div>
            <span class="arrow-slide">→</span>
          </a>`
          )
          .join('');
    } catch {
      listEl.innerHTML = '<div class="nl-1-issues-head"><span>Catatan Terbaru</span></div><p class="empty-note">Belum ada catatan yang dipublikasikan.</p>';
    }
  };

  loadNewsletterTopics();

  testimonialForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('tfName');
    const roleEl = document.getElementById('tfRole');
    const msgEl = document.getElementById('tfMessage');
    const submitBtn = document.getElementById('tfSubmitBtn');

    const name = nameEl?.value.trim() || '';
    const role = roleEl?.value.trim() || 'Pengunjung';
    const message = msgEl?.value.trim() || '';

    if (name.length < 2 || message.length < 5) {
      showToast('Isi nama (min. 2 huruf) dan masukan (min. 5 huruf).');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/testimonials`, {
        method: 'POST',
        headers: { ...sbHeaders, Prefer: 'return=representation' },
        body: JSON.stringify({ name, role, message })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const inserted = await res.json();
      const newItem = Array.isArray(inserted) && inserted[0] ? inserted[0] : { name, role, message };
      reviews.unshift(newItem);
      buildAvatarBar();
      renderReview(0, true);
      startCycle();
      testimonialForm.reset();
      showToast('Terima kasih! Ulasan Anda berhasil dikirim.');
    } catch {
      showToast('Maaf, ulasan belum dapat dikirim saat ini.');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  /* ==========================================================================
     11. Contact 2 Form -> Supabase contact_messages
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('cfName');
    const emailEl = document.getElementById('cfEmail');
    const subjectEl = document.getElementById('cfSubject');
    const msgEl = document.getElementById('cfMessage');
    const submitBtn = document.getElementById('cfSubmitBtn');

    const name = nameEl?.value.trim() || '';
    const email = emailEl?.value.trim() || '';
    const subject = subjectEl?.value.trim() || 'Diskusi';
    const message = msgEl?.value.trim() || '';

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 2) {
      showToast('Lengkapi nama, email valid, dan pesan (min. 2 karakter).');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/contact_messages`, {
        method: 'POST',
        headers: { ...sbHeaders, Prefer: 'return=minimal' },
        body: JSON.stringify({ name, email, subject, message })
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.message || errData?.hint || `HTTP ${res.status}`);
      }
      contactForm.reset();
      showToast('Terima kasih! Pesan Anda berhasil dikirim.');
    } catch (err) {
      showToast(err.message || 'Gagal mengirim pesan.');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  /* ==========================================================================
     11B. Chat 5: Token-Locked Group Chat with Attachments
     ========================================================================== */
  const chatLockScreen = document.getElementById('chatLockScreen');
  const chat5Room = document.getElementById('chat5Room');
  const chatLockBadge = document.getElementById('chatLockBadge');
  const chatUnlockForm = document.getElementById('chatUnlockForm');
  const chatMessagesList = document.getElementById('chatMessagesList');
  const chatComposerForm = document.getElementById('chatComposerForm');
  const chatFileInput = document.getElementById('chatFileInput');
  const chatAttachmentPreview = document.getElementById('chatAttachmentPreview');
  const chatAttachmentLabel = document.getElementById('chatAttachmentLabel');
  const chatRemoveAttachment = document.getElementById('chatRemoveAttachment');
  const chatActiveMeta = document.getElementById('chatActiveMeta');

  let activeChatToken = sessionStorage.getItem('chat-token') || '';
  let activeChatUser = sessionStorage.getItem('chat-user') || '';
  let activeChatRole = sessionStorage.getItem('chat-role') || 'kolaborator';
  let activeChatAvatar = sessionStorage.getItem('chat-avatar') || '';
  let selectedChatFile = null;
  let chatPollTimer = null;

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const isImgUrl = (url) => /\.(png|jpe?g|gif|webp|svg)(\?|$)/i.test(url || '');

  const renderAvatarNode = (name, avatarUrl) => {
    if (avatarUrl) {
      return `<img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(name)}" loading="lazy" />`;
    }
    return escapeHtml(getInitials(name));
  };

  const loadChatMessages = async () => {
    if (!chatMessagesList || !activeChatToken) return;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/chat_messages?select=*&order=created_at.asc&limit=50`, {
        headers: sbHeaders
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      if (!Array.isArray(rows) || !rows.length) {
        chatMessagesList.innerHTML = '<p class="empty-note">Belum ada pesan di ruang diskusi. Mulai percakapan pertama!</p>';
        return;
      }
      chatMessagesList.innerHTML = rows
        .map((m) => {
          const isSelf = m.sender_name === activeChatUser;
          const role = m.sender_role === 'admin' ? 'admin' : 'kolaborator';
          const roleBadge =
            role === 'admin'
              ? '<span class="chat-role-badge role-admin">Admin</span>'
              : '<span class="chat-role-badge role-kolab">Kolaborator</span>';
          const time = m.created_at
            ? new Date(m.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
            : '';
          let attHtml = '';
          if (m.attachment_url) {
            if (isImgUrl(m.attachment_url)) {
              attHtml = `<a href="${escapeHtml(m.attachment_url)}" target="_blank" rel="noreferrer" class="chat-msg-att"><img src="${escapeHtml(m.attachment_url)}" alt="${escapeHtml(m.attachment_name || 'Lampiran')}" loading="lazy" /></a>`;
            } else {
              attHtml = `<a href="${escapeHtml(m.attachment_url)}" target="_blank" rel="noreferrer" class="chat-msg-att chat-msg-file">📎 ${escapeHtml(m.attachment_name || 'Unduh Lampiran')}</a>`;
            }
          }
          const avUrl = m.avatar_url || (role === 'admin' || /fadel/i.test(m.sender_name || '') ? 'assets/avatar.jpg' : '');
          return `
            <div class="chat-msg-row${isSelf ? ' is-self' : ''}">
              <div class="chat-msg-avatar">${renderAvatarNode(m.sender_name, avUrl)}</div>
              <div class="chat-msg">
                <span class="chat-msg-meta">${escapeHtml(m.sender_name)}${roleBadge} • ${time}</span>
                <div class="chat-msg-bubble">
                  ${m.message ? `<div>${escapeHtml(m.message)}</div>` : ''}
                  ${attHtml}
                </div>
              </div>
            </div>`;
        })
        .join('');
      chatMessagesList.scrollTop = chatMessagesList.scrollHeight;
    } catch {
      chatMessagesList.innerHTML = '<p class="empty-note">Gagal memuat pesan diskusi.</p>';
    }
  };

  const syncChatState = () => {
    const unlocked = Boolean(activeChatToken && activeChatUser);
    if (chatLockScreen) chatLockScreen.hidden = unlocked;
    if (chat5Room) chat5Room.hidden = !unlocked;
    if (chatLockBadge) {
      chatLockBadge.innerHTML = unlocked
        ? '<span class="pulse-dot"></span><span>Terbuka • Terverifikasi Token</span>'
        : '<span class="pulse-dot" style="background:#f59e0b;"></span><span>Terkunci • Perlu Token</span>';
    }
    if (chatActiveMeta && unlocked) {
      const roleLabel = activeChatRole === 'admin' ? 'Admin' : 'Kolaborator';
      chatActiveMeta.textContent = `Masuk sebagai ${activeChatUser} (${roleLabel})`;
    }
    const headerAv = document.getElementById('chatHeaderAvatar');
    if (headerAv && unlocked) {
      headerAv.innerHTML = renderAvatarNode(activeChatUser, activeChatAvatar);
    }
    if (chatPollTimer) clearInterval(chatPollTimer);
    if (unlocked) {
      loadChatMessages();
      chatPollTimer = setInterval(() => {
        if (!document.hidden) loadChatMessages();
      }, 6000);
    }
  };

  chatUnlockForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const user = document.getElementById('chatUserName')?.value.trim() || '';
    const token = document.getElementById('chatTokenInput')?.value.trim() || '';
    const role = document.getElementById('chatRoleSelect')?.value === 'admin' ? 'admin' : 'kolaborator';
    const btn = document.getElementById('chatUnlockBtn');

    if (user.length < 2 || token.length < 3) {
      showToast('Isi nama dan token akses yang valid.');
      return;
    }

    if (btn) btn.disabled = true;
    try {
      const [tokRes, accRes] = await Promise.all([
        fetch(`${SUPABASE_URL}/rest/v1/chat_tokens?token=eq.${encodeURIComponent(token)}&is_active=eq.true&select=id,token`, { headers: sbHeaders }),
        fetch(`${SUPABASE_URL}/rest/v1/user_accounts?access_token=eq.${encodeURIComponent(token)}&is_active=eq.true&select=id,name,role`, { headers: sbHeaders })
      ]);

      const tokRows = tokRes.ok ? await tokRes.json() : [];
      const accRows = accRes.ok ? await accRes.json() : [];

      const matchedAcc = Array.isArray(accRows) && accRows.length ? accRows[0] : null;
      const matchedTok = Array.isArray(tokRows) && tokRows.length ? tokRows[0] : null;

      if (!matchedAcc && !matchedTok) {
        throw new Error('Token tidak valid atau sudah dinonaktifkan Admin.');
      }

      const finalRole = matchedAcc ? matchedAcc.role : role;
      const finalUser = matchedAcc ? matchedAcc.name : user;
      const avatarUrl = finalRole === 'admin' || /fadel/i.test(finalUser) ? 'assets/avatar.jpg' : '';

      activeChatToken = token;
      activeChatUser = finalUser;
      activeChatRole = finalRole;
      activeChatAvatar = avatarUrl;
      sessionStorage.setItem('chat-token', token);
      sessionStorage.setItem('chat-user', finalUser);
      sessionStorage.setItem('chat-role', finalRole);
      sessionStorage.setItem('chat-avatar', avatarUrl);
      syncChatState();
      showToast(`Ruang diskusi dibuka sebagai ${finalRole === 'admin' ? 'Admin' : 'Kolaborator'}!`);
    } catch (err) {
      showToast(err.message || 'Token tidak valid.');
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  document.getElementById('chatLockBtn')?.addEventListener('click', () => {
    activeChatToken = '';
    activeChatUser = '';
    activeChatRole = 'kolaborator';
    activeChatAvatar = '';
    sessionStorage.removeItem('chat-token');
    sessionStorage.removeItem('chat-user');
    sessionStorage.removeItem('chat-role');
    sessionStorage.removeItem('chat-avatar');
    syncChatState();
    showToast('Ruang diskusi dikunci.');
  });

  document.getElementById('chatRefreshBtn')?.addEventListener('click', () => {
    loadChatMessages();
    showToast('Pesan diperbarui.');
  });

  chatFileInput?.addEventListener('change', () => {
    const file = chatFileInput.files?.[0] || null;
    selectedChatFile = file;
    if (chatAttachmentPreview && chatAttachmentLabel) {
      if (file) {
        chatAttachmentLabel.textContent = `📎 ${file.name}`;
        chatAttachmentPreview.hidden = false;
      } else {
        chatAttachmentPreview.hidden = true;
      }
    }
  });

  chatRemoveAttachment?.addEventListener('click', () => {
    selectedChatFile = null;
    if (chatFileInput) chatFileInput.value = '';
    if (chatAttachmentPreview) chatAttachmentPreview.hidden = true;
  });

  chatComposerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msgInput = document.getElementById('chatMsgInput');
    const sendBtn = document.getElementById('chatSendBtn');
    const message = msgInput?.value.trim() || '';

    if (!message && !selectedChatFile) {
      showToast('Tulis pesan atau pilih lampiran terlebih dahulu.');
      return;
    }

    if (sendBtn) sendBtn.disabled = true;
    try {
      let attachment_url = '';
      let attachment_name = '';

      if (selectedChatFile) {
        const ext = (selectedChatFile.name.split('.').pop() || 'bin').replace(/[^a-z0-9]/gi, '');
        const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const upRes = await fetch(`${SUPABASE_URL}/storage/v1/object/chat-attachments/${path}`, {
          method: 'POST',
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            'Content-Type': selectedChatFile.type || 'application/octet-stream',
            'x-upsert': 'true'
          },
          body: selectedChatFile
        });
        if (!upRes.ok) throw new Error('Gagal mengunggah lampiran.');
        attachment_url = `${SUPABASE_URL}/storage/v1/object/public/chat-attachments/${path}`;
        attachment_name = selectedChatFile.name;
      }

      const res = await fetch(`${SUPABASE_URL}/rest/v1/chat_messages`, {
        method: 'POST',
        headers: sbHeaders,
        body: JSON.stringify({
          sender_name: activeChatUser,
          token_used: activeChatToken,
          sender_role: activeChatRole,
          avatar_url: activeChatAvatar,
          message,
          attachment_url,
          attachment_name
        })
      });
      if (!res.ok) throw new Error('Token tidak aktif atau gagal mengirim pesan.');

      if (msgInput) msgInput.value = '';
      selectedChatFile = null;
      if (chatFileInput) chatFileInput.value = '';
      if (chatAttachmentPreview) chatAttachmentPreview.hidden = true;
      await loadChatMessages();
    } catch (err) {
      showToast(err.message || 'Gagal mengirim pesan.');
    } finally {
      if (sendBtn) sendBtn.disabled = false;
    }
  });

  syncChatState();

  /* ==========================================================================
     12. Newsletter 1 & Footer 13: Newsletter & Locale Switcher (ID / EN)
     ========================================================================== */
  const handleNewsletterSubmit = async (inputEl, submitBtn) => {
    const val = inputEl?.value.trim() || '';
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      showToast('Masukkan alamat email yang valid.');
      inputEl?.focus();
      return;
    }
    if (submitBtn) submitBtn.disabled = true;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/newsletter_subscribers`, {
        method: 'POST',
        headers: sbHeaders,
        body: JSON.stringify({ email: val })
      });
      if (!res.ok && res.status !== 409) throw new Error(`HTTP ${res.status}`);
      inputEl.value = '';
      showToast(`Terima kasih! ${val} berhasil didaftarkan.`);
    } catch {
      inputEl.value = '';
      showToast(`Terima kasih! ${val} tercatat.`);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  };

  const newsletter1Form = document.getElementById('newsletter1Form');
  const nl1Email = document.getElementById('nl1Email');
  const nl1SubmitBtn = document.getElementById('nl1SubmitBtn');
  newsletter1Form?.addEventListener('submit', (e) => {
    e.preventDefault();
    handleNewsletterSubmit(nl1Email, nl1SubmitBtn);
  });

  const newsletterForm = document.getElementById('footerNewsletter');
  const newsletterInput = document.getElementById('newsletterEmail');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    handleNewsletterSubmit(newsletterInput, null);
  });

  const i18nDict = {
    id: {
      footerTagline:
        'Pengembangan web dengan PHP, HTML, CSS, JavaScript, dan MySQL, serta eksplorasi mikrokontroler ESP8266, RFID, dan jaringan.',
      subscribeBtn: 'Ikuti',
      colNav: 'Navigasi',
      colStack: 'Teknologi',
      colConnect: 'Terhubung',
      navHome: 'Beranda',
      navSkills: 'Keahlian & Alat',
      navAreas: 'Bidang',
      navContact: 'Kontak',
      statusText: 'Tersedia untuk diskusi',
      backToTop: 'Kembali ke atas ↑'
    },
    en: {
      footerTagline:
        'Web development with PHP, HTML, CSS, JavaScript, and MySQL, alongside ESP8266, RFID, and networking exploration.',
      subscribeBtn: 'Subscribe',
      colNav: 'Navigation',
      colStack: 'Stack',
      colConnect: 'Connect',
      navHome: 'Home',
      navSkills: 'Skills & Tools',
      navAreas: 'Focus',
      navContact: 'Contact',
      statusText: 'Available for discussion',
      backToTop: 'Back to top ↑'
    }
  };

  const applyLocale = (loc) => {
    const dict = i18nDict[loc] || i18nDict.id;
    document.documentElement.lang = loc;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('.locale-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-locale') === loc);
    });
  };

  const savedLocale = localStorage.getItem('portfolio-locale');
  if (savedLocale === 'en' || savedLocale === 'id') {
    applyLocale(savedLocale);
  }

  document.querySelectorAll('.locale-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const loc = btn.getAttribute('data-locale') || 'id';
      applyLocale(loc);
      localStorage.setItem('portfolio-locale', loc);
      showToast(loc === 'en' ? 'Language switched to English' : 'Bahasa diubah ke Indonesia');
    });
  });
  /* ==========================================================================
     12B. FAQ 10: Accordion & Scroll-Spy Topic Index
     ========================================================================== */
  const faqDoc = document.querySelector('.faq-10-doc');
  faqDoc?.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-trigger');
    if (!btn) return;
    const item = btn.closest('.faq-item');
    if (!item) return;
    const isOpen = item.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  const faqGroups = document.querySelectorAll('.faq-group[id]');
  const faqIndexLinks = document.querySelectorAll('.faq-index-link[data-faq-target]');
  if (faqGroups.length && faqIndexLinks.length) {
    const setActiveFaq = (id) => {
      faqIndexLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-faq-target') === id);
      });
    };

    const updateFaqSpy = () => {
      let activeFaq = faqGroups[0].id;
      faqGroups.forEach((grp) => {
        if (grp.getBoundingClientRect().top <= 220) {
          activeFaq = grp.id;
        }
      });
      setActiveFaq(activeFaq);
    };

    faqIndexLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('data-faq-target');
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;
        e.preventDefault();
        setActiveFaq(targetId);
        targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      });
    });

    window.addEventListener('scroll', updateFaqSpy, { passive: true });
    updateFaqSpy();
  }

  /* ==========================================================================
     13. Auth 2: Split Sign-In Modal (Supabase Auth + OAuth)
     ========================================================================== */
  const authModal = document.getElementById('authModal');
  const authOpenBtn = document.getElementById('authOpenBtn');
  const adminNavLink = document.getElementById('adminNavLink');
  const authModalClose = document.getElementById('authModalClose');
  const authForm = document.getElementById('authForm');
  const authSwitchMode = document.getElementById('authSwitchMode');
  const authTitle = document.getElementById('authTitle');
  const authSwitchText = document.getElementById('authSwitchText');
  const authSubmitBtn = document.getElementById('authSubmitBtn');

  let authMode = 'signin';
  let currentUserEmail = localStorage.getItem('sb-user-email') || '';

  const syncAuthNav = () => {
    if (!authOpenBtn) return;
    if (currentUserEmail) {
      authOpenBtn.innerHTML = `<span>Keluar (${currentUserEmail.split('@')[0]})</span>`;
      if (adminNavLink) adminNavLink.hidden = false;
    } else {
      authOpenBtn.innerHTML = '<span>Masuk</span>';
      if (adminNavLink) adminNavLink.hidden = true;
    }
  };

  // Capture OAuth hash redirect from Supabase if present
  if (window.location.hash.includes('access_token=')) {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const token = params.get('access_token');
    if (token) {
      fetch(`${SUPABASE_URL}/auth/v1/user`, {
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` }
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((user) => {
          if (user?.email) {
            currentUserEmail = user.email;
            localStorage.setItem('sb-access-token', token);
            localStorage.setItem('sb-user-email', user.email);
            window.location.href = 'admin.html';
            return;
          }
          history.replaceState(null, '', window.location.pathname + window.location.search);
        })
        .catch(() => {});
    }
  }

  syncAuthNav();

  const openAuthModal = () => {
    if (!authModal) return;
    authModal.hidden = false;
    requestAnimationFrame(() => authModal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  };

  const closeAuthModal = () => {
    if (!authModal) return;
    authModal.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => {
      authModal.hidden = true;
    }, 300);
  };

  authOpenBtn?.addEventListener('click', () => {
    if (currentUserEmail) {
      currentUserEmail = '';
      localStorage.removeItem('sb-access-token');
      localStorage.removeItem('sb-user-email');
      syncAuthNav();
      showToast('Anda telah keluar.');
      return;
    }
    openAuthModal();
  });

  authModalClose?.addEventListener('click', closeAuthModal);
  authModal?.addEventListener('click', (e) => {
    if (e.target === authModal) closeAuthModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && authModal && !authModal.hidden) closeAuthModal();
  });

  authSwitchMode?.addEventListener('click', () => {
    authMode = authMode === 'signin' ? 'signup' : 'signin';
    const isSignUp = authMode === 'signup';
    if (authTitle) authTitle.textContent = isSignUp ? 'Buat Akun Baru' : 'Masuk ke Akun';
    if (authSubmitBtn) authSubmitBtn.querySelector('span').textContent = isSignUp ? 'Daftar' : 'Masuk';
    if (authSwitchText) authSwitchText.textContent = isSignUp ? 'Sudah punya akun?' : 'Belum punya akun?';
    if (authSwitchMode) authSwitchMode.textContent = isSignUp ? 'Masuk' : 'Daftar';
  });

  document.querySelectorAll('.auth-oauth-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const provider = btn.getAttribute('data-provider');
      if (!provider) return;
      const redirectTo = encodeURIComponent(window.location.origin + window.location.pathname);
      window.location.href = `${SUPABASE_URL}/auth/v1/authorize?provider=${provider}&redirect_to=${redirectTo}`;
    });
  });

  authForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('authEmail')?.value.trim() || '';
    const password = document.getElementById('authPassword')?.value || '';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
      showToast('Masukkan email valid dan kata sandi minimal 6 karakter.');
      return;
    }

    if (authSubmitBtn) authSubmitBtn.disabled = true;
    try {
      const endpoint =
        authMode === 'signup'
          ? `${SUPABASE_URL}/auth/v1/signup`
          : `${SUPABASE_URL}/auth/v1/token?grant_type=password`;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: sbHeaders,
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error_description || data?.msg || 'Autentikasi gagal');
      }

      if (authMode === 'signup' && !data.access_token) {
        showToast('Pendaftaran berhasil! Cek email Anda untuk verifikasi.');
        closeAuthModal();
      } else {
        currentUserEmail = data?.user?.email || email;
        if (data?.access_token) localStorage.setItem('sb-access-token', data.access_token);
        if (data?.refresh_token) localStorage.setItem('sb-refresh-token', data.refresh_token);
        localStorage.setItem('sb-user-email', currentUserEmail);
        window.location.href = 'admin.html';
      }
    } catch (err) {
      showToast(err.message || 'Gagal masuk. Periksa email & kata sandi Anda.');
    } finally {
      if (authSubmitBtn) authSubmitBtn.disabled = false;
    }
  });
})();
