(() => {
  'use strict';

  const SUPABASE_URL = 'https://wcbsbktadielkslcozjy.supabase.co';
  const SUPABASE_ANON_KEY =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndjYnNia3RhZGllbGtzbGNvemp5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4MzMyMTYsImV4cCI6MjExMTQwOTIxNn0.HO7AAOeLSNsbbPPF9eWAsURp6_FGIZzc6VAO3p1Er_Y';

  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  const toastEl = document.getElementById('adminToast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  };

  let accessToken = localStorage.getItem('sb-access-token') || '';
  let refreshToken = localStorage.getItem('sb-refresh-token') || '';
  let userEmail = localStorage.getItem('sb-user-email') || '';

  const forceRelogin = () => {
    accessToken = '';
    refreshToken = '';
    userEmail = '';
    localStorage.removeItem('sb-access-token');
    localStorage.removeItem('sb-refresh-token');
    localStorage.removeItem('sb-user-email');
    if (adminShell) adminShell.hidden = true;
    if (authGate) authGate.hidden = false;
  };

  const tryRefreshSession = async () => {
    if (!refreshToken) return false;
    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: { apikey: SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: refreshToken })
      });
      if (!res.ok) return false;
      const data = await res.json();
      if (!data?.access_token) return false;
      accessToken = data.access_token;
      if (data.refresh_token) refreshToken = data.refresh_token;
      localStorage.setItem('sb-access-token', accessToken);
      localStorage.setItem('sb-refresh-token', refreshToken);
      return true;
    } catch {
      return false;
    }
  };

  const authGate = document.getElementById('adminAuthGate');
  const adminShell = document.getElementById('adminShell');
  const adminUserEmailEl = document.getElementById('adminUserEmail');

  const getHeaders = () => ({
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${accessToken || SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json'
  });

  let state = {
    testimonials: [],
    messages: [],
    newsletter: [],
    gallery: [],
    galleryComments: [],
    blog: [],
    tokens: [],
    chatMsgs: [],
    accounts: [],
    commentsEnabled: true
  };

  const fmtDate = (iso) => {
    if (!iso) return '-';
    return new Date(iso).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const parseSbError = async (res, fallback) => {
    try {
      const err = await res.json();
      const msg = err?.message || err?.error_description || '';
      if (res.status === 401 || /exp.*claim|jwt expired|invalid jwt/i.test(msg)) {
        forceRelogin();
        return 'Sesi login habis (JWT expired). Silakan masuk ulang.';
      }
      if (err?.code === 'PGRST205' || err?.code === 'PGRST204' || /does not exist|schema cache/i.test(err?.message || '')) {
        return `Kolom/tabel belum ada di Supabase (${err?.message || ''}). Jalankan supabase-setup.sql di SQL Editor.`;
      }
      return err?.message || err?.error_description || fallback;
    } catch {
      return fallback;
    }
  };

  const fetchTable = async (table) => {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*&order=created_at.desc`, {
      headers: getHeaders()
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  };

  const deleteRow = async (table, id) => {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Gagal menghapus (cek kebijakan RLS)');
  };

  const renderTestimonials = (filter = '') => {
    const tbody = document.getElementById('tbodyTestimonials');
    if (!tbody) return;
    const q = filter.toLowerCase();
    const rows = state.testimonials.filter(
      (r) => !q || `${r.name} ${r.role} ${r.message}`.toLowerCase().includes(q)
    );
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-note">Belum ada data ulasan.</td></tr>';
      return;
    }
    tbody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td><strong>${esc(r.name)}</strong></td>
        <td>${esc(r.role)}</td>
        <td>${esc(r.message)}</td>
        <td>${fmtDate(r.created_at)}</td>
        <td><button type="button" class="btn-del" data-del-table="testimonials" data-del-id="${r.id}">Hapus</button></td>
      </tr>`
      )
      .join('');
  };

  const renderMessages = (filter = '') => {
    const tbody = document.getElementById('tbodyMessages');
    if (!tbody) return;
    const q = filter.toLowerCase();
    const rows = state.messages.filter(
      (r) => !q || `${r.name} ${r.email} ${r.subject} ${r.message}`.toLowerCase().includes(q)
    );
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-note">Belum ada pesan masuk (atau RLS read belum aktif).</td></tr>';
      return;
    }
    tbody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td><strong>${esc(r.name)}</strong><br><span class="mono-text">${esc(r.email)}</span></td>
        <td>${esc(r.subject)}</td>
        <td>${esc(r.message)}</td>
        <td>${fmtDate(r.created_at)}</td>
        <td><button type="button" class="btn-del" data-del-table="contact_messages" data-del-id="${r.id}">Hapus</button></td>
      </tr>`
      )
      .join('');
  };

  const renderNewsletter = () => {
    const tbody = document.getElementById('tbodyNewsletter');
    if (!tbody) return;
    if (!state.newsletter.length) {
      tbody.innerHTML = '<tr><td colspan="3" class="empty-note">Belum ada pelanggan newsletter.</td></tr>';
      return;
    }
    tbody.innerHTML = state.newsletter
      .map(
        (r) => `
      <tr>
        <td class="mono-text">${esc(r.email)}</td>
        <td>${fmtDate(r.created_at)}</td>
        <td><button type="button" class="btn-del" data-del-table="newsletter_subscribers" data-del-id="${r.id}">Hapus</button></td>
      </tr>`
      )
      .join('');
  };

  const normalizeUrl = (raw) => {
    const u = String(raw || '').trim();
    if (!u) return '';
    return /^https?:\/\//i.test(u) ? u : `https://${u}`;
  };

  const renderGallery = () => {
    const tbody = document.getElementById('tbodyGallery');
    if (!tbody) return;
    if (!state.gallery.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-note">Belum ada foto galeri yang diunggah.</td></tr>';
      return;
    }
    tbody.innerHTML = state.gallery
      .map((r) => {
        const safeHref = normalizeUrl(r.link_url);
        return `
      <tr>
        <td><a href="${esc(r.image_url)}" target="_blank" rel="noreferrer" title="Buka foto"><img src="${esc(r.image_url)}" alt="${esc(r.title)}" class="gal-thumb" /></a></td>
        <td><strong>${esc(r.title)}</strong><br><span class="mono-text">${esc(r.subtitle)}</span></td>
        <td>${safeHref ? `<a href="${esc(safeHref)}" target="_blank" rel="noreferrer" class="mono-text" style="color:var(--accent);text-decoration:underline;">${esc(safeHref)} ↗</a>` : '<span class="empty-note">-</span>'}</td>
        <td class="mono-text">${esc(r.category)}<br>♥ ${Number(r.likes_count) || 0}</td>
        <td style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn-ghost" data-edit-gal="${r.id}">Edit</button>
          <button type="button" class="btn-del" data-del-table="gallery_items" data-del-id="${r.id}">Hapus</button>
        </td>
      </tr>`;
      })
      .join('');
  };

  const renderGalleryComments = () => {
    const sel = document.getElementById('gcGalleryId');
    if (sel) {
      sel.innerHTML = state.gallery.length
        ? state.gallery.map((g) => `<option value="${g.id}">#${g.id} — ${esc(g.title)}</option>`).join('')
        : '<option value="">Belum ada foto</option>';
    }
    const tbody = document.getElementById('tbodyGalleryComments');
    if (!tbody) return;
    if (!state.galleryComments.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-note">Belum ada komentar pada dokumentasi.</td></tr>';
      return;
    }
    tbody.innerHTML = state.galleryComments
      .map(
        (r) => `
      <tr>
        <td><strong>${esc(r.author_name)}</strong></td>
        <td>${esc(r.comment_text)}</td>
        <td class="mono-text">#${r.gallery_id}</td>
        <td>${fmtDate(r.created_at)}</td>
        <td style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn-ghost" data-edit-comment="${r.id}" data-curr-comment="${esc(r.comment_text)}">Edit</button>
          <button type="button" class="btn-del" data-del-table="gallery_comments" data-del-id="${r.id}">Hapus</button>
        </td>
      </tr>`
      )
      .join('');
  };

  const renderOverview = () => {
    document.getElementById('kpiTestimonials').textContent = state.testimonials.length;
    document.getElementById('kpiMessages').textContent = state.messages.length;
    document.getElementById('kpiNewsletter').textContent = state.newsletter.length;

    document.getElementById('countTestimonials').textContent = state.testimonials.length;
    document.getElementById('countMessages').textContent = state.messages.length;
    document.getElementById('countNewsletter').textContent = state.newsletter.length;
    const countGal = document.getElementById('countGallery');
    if (countGal) countGal.textContent = state.gallery.length;
    const countBlog = document.getElementById('countBlog');
    if (countBlog) countBlog.textContent = state.blog.length;
    const countTokens = document.getElementById('countTokens');
    if (countTokens) countTokens.textContent = state.tokens.length;
    const countAccounts = document.getElementById('countAccounts');
    if (countAccounts) countAccounts.textContent = state.accounts.length;

    const activityEl = document.getElementById('overviewActivity');
    if (!activityEl) return;

    const combined = [
      ...state.testimonials.slice(0, 3).map((x) => ({ type: 'Ulasan', label: `${x.name}: ${x.message}`, date: x.created_at })),
      ...state.messages.slice(0, 3).map((x) => ({ type: 'Pesan', label: `${x.name} (${x.subject})`, date: x.created_at }))
    ]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    if (!combined.length) {
      activityEl.innerHTML = '<p class="empty-note">Belum ada aktivitas tercatat.</p>';
      return;
    }

    activityEl.innerHTML = combined
      .map(
        (item) => `
      <div class="activity-item">
        <span><strong>[${item.type}]</strong> ${esc(item.label)}</span>
        <span class="mono-text">${fmtDate(item.date)}</span>
      </div>`
      )
      .join('');
  };

  const renderBlog = () => {
    const tbody = document.getElementById('tbodyBlog');
    if (!tbody) return;
    if (!state.blog.length) {
      tbody.innerHTML = '<tr><td colspan="4" class="empty-note">Belum ada artikel tersimpan di database.</td></tr>';
      return;
    }
    tbody.innerHTML = state.blog
      .map(
        (r) => `
      <tr>
        <td><strong>${esc(r.title)}</strong><br><span class="mono-text">blog.html?topic=${esc(r.slug)}</span></td>
        <td class="mono-text">${esc(r.category)}</td>
        <td>${fmtDate(r.created_at)}</td>
        <td><button type="button" class="btn-del" data-del-table="blog_posts" data-del-id="${r.id}">Hapus</button></td>
      </tr>`
      )
      .join('');
  };

  const loadSettings = async () => {
    try {
      const rows = await fetchTable('site_settings');
      const s = rows[0];
      if (!s) return;
      const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el && val !== undefined) el.value = val;
      };
      setVal('setAvailability', s.availability_text);
      setVal('setEmail', s.email);
      setVal('setGithub', s.github_url);
      setVal('setLinkedin', s.linkedin_url);
      setVal('setAbout', s.about_statement);
      const commEl = document.getElementById('setCommentsEnabled');
      state.commentsEnabled = s.comments_enabled !== false;
      if (commEl) commEl.checked = state.commentsEnabled;
      const quickBtn = document.getElementById('quickToggleCommentsBtn');
      if (quickBtn) quickBtn.textContent = state.commentsEnabled ? 'Komentar: Aktif (Klik Nonaktifkan)' : 'Komentar: Nonaktif (Klik Aktifkan)';
    } catch {}
  };

  const renderTokens = () => {
    const tbody = document.getElementById('tbodyTokens');
    if (!tbody) return;
    if (!state.tokens.length) {
      tbody.innerHTML = '<tr><td colspan="4" class="empty-note">Belum ada token akses. Buat token baru di atas.</td></tr>';
      return;
    }
    tbody.innerHTML = state.tokens
      .map(
        (r) => `
      <tr>
        <td class="mono-text"><strong>${esc(r.token)}</strong></td>
        <td>${esc(r.label)}</td>
        <td>${r.is_active ? '<span style="color:var(--accent-2);font-weight:600;">Aktif</span>' : '<span style="color:var(--text-muted);">Nonaktif</span>'}</td>
        <td style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn-ghost" data-copy-token="${esc(r.token)}">Salin</button>
          <button type="button" class="btn-ghost" data-toggle-token="${r.id}" data-next-active="${!r.is_active}">${r.is_active ? 'Nonaktifkan' : 'Aktifkan'}</button>
          <button type="button" class="btn-del" data-del-table="chat_tokens" data-del-id="${r.id}">Hapus</button>
        </td>
      </tr>`
      )
      .join('');
  };

  const renderChatMsgs = () => {
    const tbody = document.getElementById('tbodyChatMsgs');
    if (!tbody) return;
    if (!state.chatMsgs.length) {
      tbody.innerHTML = '<tr><td colspan="4" class="empty-note">Belum ada pesan di ruang diskusi.</td></tr>';
      return;
    }
    tbody.innerHTML = state.chatMsgs
      .map(
        (r) => `
      <tr>
        <td><strong>${esc(r.sender_name)}</strong><br><span class="mono-text">${fmtDate(r.created_at)}</span></td>
        <td>${esc(r.message)}${r.attachment_url ? `<br><a href="${esc(r.attachment_url)}" target="_blank" class="mono-text" style="color:var(--accent);">📎 ${esc(r.attachment_name || 'Lampiran')}</a>` : ''}</td>
        <td class="mono-text">${esc(r.token_used)}</td>
        <td><button type="button" class="btn-del" data-del-table="chat_messages" data-del-id="${r.id}">Hapus</button></td>
      </tr>`
      )
      .join('');
  };

  const renderAccounts = () => {
    const tbody = document.getElementById('tbodyAccounts');
    if (!tbody) return;
    if (!state.accounts.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-note">Belum ada akun dibuat.</td></tr>';
      return;
    }
    tbody.innerHTML = state.accounts
      .map(
        (r) => `
      <tr>
        <td><strong>${esc(r.name)}</strong>${r.email ? `<br><span class="mono-text">${esc(r.email)}</span>` : ''}</td>
        <td><span class="admin-badge">${r.role === 'admin' ? 'Admin' : 'Kolaborator'}</span></td>
        <td class="mono-text">${esc(r.access_token)}</td>
        <td>${r.is_active ? '<span style="color:var(--accent-2);font-weight:600;">Aktif</span>' : '<span style="color:var(--text-muted);">Nonaktif</span>'}</td>
        <td style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn-ghost" data-copy-token="${esc(r.access_token)}">Salin</button>
          <button type="button" class="btn-ghost" data-toggle-acc="${r.id}" data-next-active="${!r.is_active}">${r.is_active ? 'Nonaktifkan' : 'Aktifkan'}</button>
          <button type="button" class="btn-del" data-del-table="user_accounts" data-del-id="${r.id}">Hapus</button>
        </td>
      </tr>`
      )
      .join('');
  };

  const loadAllData = async () => {
    const [t, m, n, g, gc, b, tk, cm, ac] = await Promise.all([
      fetchTable('testimonials'),
      fetchTable('contact_messages'),
      fetchTable('newsletter_subscribers'),
      fetchTable('gallery_items'),
      fetchTable('gallery_comments'),
      fetchTable('blog_posts'),
      fetchTable('chat_tokens'),
      fetchTable('chat_messages'),
      fetchTable('user_accounts')
    ]);
    state = { ...state, testimonials: t, messages: m, newsletter: n, gallery: g, galleryComments: gc, blog: b, tokens: tk, chatMsgs: cm, accounts: ac };
    renderOverview();
    renderTestimonials();
    renderMessages();
    renderNewsletter();
    renderGallery();
    renderGalleryComments();
    renderBlog();
    renderTokens();
    renderChatMsgs();
    renderAccounts();
    loadSettings();
  };

  const enterShell = async () => {
    if (authGate) authGate.hidden = true;
    if (adminShell) adminShell.hidden = false;
    if (adminUserEmailEl) adminUserEmailEl.textContent = userEmail || 'Admin';
    await tryRefreshSession();
    loadAllData();
  };

  if (accessToken) {
    enterShell();
  } else {
    if (authGate) authGate.hidden = false;
    if (adminShell) adminShell.hidden = true;
  }

  // Login Form
  document.getElementById('adminLoginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('adminEmail')?.value.trim() || '';
    const password = document.getElementById('adminPassword')?.value || '';
    const btn = document.getElementById('adminLoginBtn');
    if (btn) btn.disabled = true;

    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: { apikey: SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok || !data.access_token) {
        throw new Error(data?.error_description || data?.msg || 'Login gagal');
      }
      accessToken = data.access_token;
      refreshToken = data.refresh_token || '';
      userEmail = data.user?.email || email;
      localStorage.setItem('sb-access-token', accessToken);
      if (refreshToken) localStorage.setItem('sb-refresh-token', refreshToken);
      localStorage.setItem('sb-user-email', userEmail);
      enterShell();
      showToast('Berhasil masuk ke dashboard admin');
    } catch (err) {
      showToast(err.message || 'Gagal masuk');
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  // Logout
  document.getElementById('adminLogoutBtn')?.addEventListener('click', () => {
    forceRelogin();
    showToast('Anda telah keluar');
  });

  // Sidebar View Switcher
  const viewNames = {
    overview: 'Ringkasan',
    testimonials: 'Ulasan',
    messages: 'Pesan Masuk',
    newsletter: 'Newsletter',
    gallery: 'Galeri',
    blog: 'Catatan / Blog',
    chat: 'Token & Diskusi',
    accounts: 'Akun & Role',
    settings: 'Pengaturan'
  };

  // Account Creation (Admin & Kolaborator)
  document.getElementById('genAccTokenBtn')?.addEventListener('click', () => {
    const role = document.getElementById('accRole')?.value === 'admin' ? 'ADM' : 'KOL';
    const part = () => Math.random().toString(36).slice(2, 6).toUpperCase();
    const el = document.getElementById('accToken');
    if (el) el.value = `${role}-${part()}-${part()}`;
  });

  document.getElementById('adminAccountForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('accName')?.value.trim() || '';
    const role = document.getElementById('accRole')?.value === 'admin' ? 'admin' : 'kolaborator';
    const email = document.getElementById('accEmail')?.value.trim() || '';
    const password = document.getElementById('accPassword')?.value || '';
    const access_token = document.getElementById('accToken')?.value.trim() || '';
    const btn = document.getElementById('accSubmitBtn');

    if (name.length < 2 || access_token.length < 3) {
      showToast('Isi nama lengkap dan token akses minimal 3 karakter.');
      return;
    }

    if (btn) btn.disabled = true;
    try {
      if (email && password.length >= 6) {
        await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
          method: 'POST',
          headers: { apikey: SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
      }

      const res = await fetch(`${SUPABASE_URL}/rest/v1/user_accounts`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ name, email, role, access_token, is_active: true })
      });
      if (!res.ok) throw new Error(await parseSbError(res, 'Gagal membuat akun'));
      e.target.reset();
      await loadAllData();
      showToast(`Akun ${role === 'admin' ? 'Admin' : 'Kolaborator'} untuk ${name} berhasil dibuat!`);
    } catch (err) {
      showToast(err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  document.addEventListener('click', async (e) => {
    const accTog = e.target.closest('[data-toggle-acc]');
    if (!accTog) return;
    const id = accTog.getAttribute('data-toggle-acc');
    const next = accTog.getAttribute('data-next-active') === 'true';
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/user_accounts?id=eq.${id}`, {
        method: 'PATCH',
        headers: getHeaders(),
        body: JSON.stringify({ is_active: next })
      });
      if (!res.ok) throw new Error('Gagal mengubah status akun');
      await loadAllData();
      showToast(next ? 'Akun diaktifkan' : 'Akun dinonaktifkan');
    } catch (err) {
      showToast(err.message);
    }
  });

  // Generate Random Token & Create Token
  const genToken = () => {
    const part = () => Math.random().toString(36).slice(2, 6).toUpperCase();
    return `FDL-${part()}-${part()}`;
  };

  document.getElementById('genTokenBtn')?.addEventListener('click', () => {
    const el = document.getElementById('tokCode');
    if (el) el.value = genToken();
  });

  document.getElementById('adminTokenForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const label = document.getElementById('tokLabel')?.value.trim() || 'Umum';
    const token = document.getElementById('tokCode')?.value.trim() || '';
    const btn = document.getElementById('tokSubmitBtn');
    if (token.length < 3) {
      showToast('Isi kode token minimal 3 karakter.');
      return;
    }
    if (btn) btn.disabled = true;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/chat_tokens`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ label, token, is_active: true })
      });
      if (!res.ok) throw new Error(await parseSbError(res, 'Gagal membuat token'));
      e.target.reset();
      await loadAllData();
      showToast(`Token ${token} berhasil dibuat!`);
    } catch (err) {
      showToast(err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  document.addEventListener('click', async (e) => {
    const copyBtn = e.target.closest('[data-copy-token]');
    if (copyBtn) {
      const tk = copyBtn.getAttribute('data-copy-token');
      try {
        await navigator.clipboard.writeText(tk);
        showToast(`Token ${tk} disalin!`);
      } catch {
        showToast(`Token: ${tk}`);
      }
      return;
    }
    const togBtn = e.target.closest('[data-toggle-token]');
    if (togBtn) {
      const id = togBtn.getAttribute('data-toggle-token');
      const next = togBtn.getAttribute('data-next-active') === 'true';
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/chat_tokens?id=eq.${id}`, {
          method: 'PATCH',
          headers: getHeaders(),
          body: JSON.stringify({ is_active: next })
        });
        if (!res.ok) throw new Error('Gagal mengubah status token');
        await loadAllData();
        showToast(next ? 'Token diaktifkan' : 'Token dinonaktifkan');
      } catch (err) {
        showToast(err.message);
      }
    }
  });

  // Publish Blog Post -> blog_posts
  document.getElementById('adminBlogForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('blogPostTitle')?.value.trim() || '';
    const category = document.getElementById('blogPostCategory')?.value.trim() || 'WEB & DATABASE';
    const rawSlug = document.getElementById('blogPostSlug')?.value.trim() || title;
    const slug = rawSlug.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
    const read_time = document.getElementById('blogPostReadTime')?.value.trim() || '3 menit baca';
    const rawContent = document.getElementById('blogPostContent')?.value.trim() || '';
    const btn = document.getElementById('blogPostSubmitBtn');

    if (title.length < 3 || rawContent.length < 10) {
      showToast('Isi judul dan konten artikel terlebih dahulu.');
      return;
    }

    const content = rawContent
      .split(/\n{2,}/)
      .map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`)
      .join('');

    if (btn) btn.disabled = true;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/blog_posts`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ slug, title, category, read_time, content })
      });
      if (!res.ok) throw new Error('Gagal menyimpan artikel (cek slug unik / RLS)');
      e.target.reset();
      await loadAllData();
      showToast('Artikel berhasil dipublikasikan ke blog.html!');
    } catch (err) {
      showToast(err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  // Save Site Settings -> site_settings (id=1)
  document.getElementById('adminSettingsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('setSaveBtn');
    const payload = {
      id: 1,
      availability_text: document.getElementById('setAvailability')?.value.trim() || 'Terbuka untuk diskusi dan kolaborasi',
      email: document.getElementById('setEmail')?.value.trim() || 'fadelripai@gmail.com',
      github_url: document.getElementById('setGithub')?.value.trim() || 'https://github.com/devcraftid',
      linkedin_url: document.getElementById('setLinkedin')?.value.trim() || 'https://linkedin.com',
      about_statement: document.getElementById('setAbout')?.value.trim() || '',
      comments_enabled: Boolean(document.getElementById('setCommentsEnabled')?.checked)
    };
    if (btn) btn.disabled = true;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/site_settings`, {
        method: 'POST',
        headers: { ...getHeaders(), Prefer: 'resolution=merge-duplicates,return=representation' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(await parseSbError(res, 'Gagal menyimpan pengaturan'));
      state.commentsEnabled = payload.comments_enabled;
      syncCommentsToggleUI();
      showToast('Pengaturan situs publik berhasil diperbarui!');
    } catch (err) {
      showToast(err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  // Upload Gallery Photo -> Supabase Storage + gallery_items
  document.getElementById('adminGalleryForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('galTitle')?.value.trim() || '';
    const category = document.getElementById('galCategory')?.value || 'aktivitas';
    const subtitle = document.getElementById('galSubtitle')?.value.trim() || '';
    const link_url = normalizeUrl(document.getElementById('galLink')?.value || '');
    const fileInput = document.getElementById('galFile');
    const file = fileInput?.files?.[0];
    const btn = document.getElementById('galSubmitBtn');

    if (title.length < 2 || !file) {
      showToast('Isi judul dan pilih file foto terlebih dahulu.');
      return;
    }

    if (btn) btn.disabled = true;
    try {
      const ext = (file.name.split('.').pop() || 'jpg').replace(/[^a-z0-9]/gi, '');
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

      let uploadRes = await fetch(`${SUPABASE_URL}/storage/v1/object/gallery/${path}`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': file.type || 'image/jpeg',
          'x-upsert': 'true'
        },
        body: file
      });
      if (!uploadRes.ok && (await tryRefreshSession())) {
        uploadRes = await fetch(`${SUPABASE_URL}/storage/v1/object/gallery/${path}`, {
          method: 'POST',
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': file.type || 'image/jpeg',
            'x-upsert': 'true'
          },
          body: file
        });
      }
      if (!uploadRes.ok) throw new Error(await parseSbError(uploadRes, 'Gagal mengunggah foto ke Storage'));

      const imageUrl = `${SUPABASE_URL}/storage/v1/object/public/gallery/${path}`;
      let insertRes = await fetch(`${SUPABASE_URL}/rest/v1/gallery_items`, {
        method: 'POST',
        headers: { ...getHeaders(), Prefer: 'return=representation' },
        body: JSON.stringify({ title, subtitle, category, image_url: imageUrl, link_url })
      });

      let usedFallback = false;
      if (!insertRes.ok && insertRes.status === 400) {
        // Fallback if link_url column is not yet in schema cache
        const retryRes = await fetch(`${SUPABASE_URL}/rest/v1/gallery_items`, {
          method: 'POST',
          headers: { ...getHeaders(), Prefer: 'return=representation' },
          body: JSON.stringify({ title, subtitle, category, image_url: imageUrl })
        });
        if (retryRes.ok) {
          insertRes = retryRes;
          usedFallback = true;
        }
      }

      if (!insertRes.ok) throw new Error(await parseSbError(insertRes, 'Gagal menyimpan data galeri'));

      e.target.reset();
      await loadAllData();
      showToast(
        usedFallback && link_url
          ? 'Foto tersimpan, tapi Link gagal disimpan: jalankan supabase-setup.sql di Supabase!'
          : 'Foto berhasil diunggah ke Galeri!'
      );
    } catch (err) {
      showToast(err.message || 'Gagal mengunggah foto');
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  const closeMobileSidebar = () => {
    document.getElementById('adminSidebar')?.classList.remove('is-open');
    document.getElementById('adminBackdrop')?.classList.remove('is-open');
  };

  if (localStorage.getItem('admin-sidebar-collapsed') === 'true') {
    adminShell?.classList.add('is-collapsed');
  }

  document.getElementById('sidebarCollapseBtn')?.addEventListener('click', () => {
    const collapsed = adminShell?.classList.toggle('is-collapsed');
    localStorage.setItem('admin-sidebar-collapsed', String(Boolean(collapsed)));
  });

  document.querySelectorAll('.sidebar-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-view');
      document.querySelectorAll('.sidebar-item').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.admin-view').forEach((v) => v.classList.remove('active'));
      document.getElementById(`view-${target}`)?.classList.add('active');
      const titleEl = document.getElementById('topbarTitle');
      if (titleEl) titleEl.textContent = viewNames[target] || 'Admin';
      closeMobileSidebar();
    });
  });

  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    document.getElementById('adminSidebar')?.classList.toggle('is-open');
    document.getElementById('adminBackdrop')?.classList.toggle('is-open');
  });

  document.getElementById('adminBackdrop')?.addEventListener('click', closeMobileSidebar);

  document.getElementById('refreshAllBtn')?.addEventListener('click', () => {
    loadAllData();
    showToast('Data diperbarui');
  });

  document.getElementById('adminThemeToggle')?.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });

  // Search filters
  document.getElementById('searchTestimonials')?.addEventListener('input', (e) => {
    renderTestimonials(e.target.value);
  });
  document.getElementById('searchMessages')?.addEventListener('input', (e) => {
    renderMessages(e.target.value);
  });

  // Delete delegation
  document.getElementById('adminGalleryCommentForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const gallery_id = Number(document.getElementById('gcGalleryId')?.value || 0);
    const author_name = document.getElementById('gcAuthor')?.value.trim() || '';
    const comment_text = document.getElementById('gcText')?.value.trim() || '';
    const btn = document.getElementById('gcSubmitBtn');

    if (!gallery_id || author_name.length < 2 || comment_text.length < 2) {
      showToast('Pilih foto, isi nama, dan tulis komentar.');
      return;
    }

    if (btn) btn.disabled = true;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/gallery_comments`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ gallery_id, author_name, comment_text })
      });
      if (!res.ok) throw new Error(await parseSbError(res, 'Gagal menambah komentar'));
      document.getElementById('gcText').value = '';
      await loadAllData();
      showToast('Komentar berhasil ditambahkan!');
    } catch (err) {
      showToast(err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  const syncCommentsToggleUI = () => {
    const commEl = document.getElementById('setCommentsEnabled');
    if (commEl) commEl.checked = state.commentsEnabled;
    const quickBtn = document.getElementById('quickToggleCommentsBtn');
    if (quickBtn) {
      quickBtn.textContent = state.commentsEnabled
        ? 'Komentar: Aktif (Klik Nonaktifkan)'
        : 'Komentar: Nonaktif (Klik Aktifkan)';
    }
  };

  document.getElementById('quickToggleCommentsBtn')?.addEventListener('click', async () => {
    const next = !state.commentsEnabled;
    const quickBtn = document.getElementById('quickToggleCommentsBtn');
    if (quickBtn) quickBtn.disabled = true;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/site_settings`, {
        method: 'POST',
        headers: { ...getHeaders(), Prefer: 'resolution=merge-duplicates,return=representation' },
        body: JSON.stringify({ id: 1, comments_enabled: next })
      });
      if (!res.ok) throw new Error(await parseSbError(res, 'Gagal mengubah status komentar'));
      state.commentsEnabled = next;
      syncCommentsToggleUI();
      showToast(next ? 'Komentar galeri diaktifkan!' : 'Komentar galeri dinonaktifkan!');
    } catch (err) {
      showToast(err.message);
    } finally {
      if (quickBtn) quickBtn.disabled = false;
    }
  });

  const editGalleryModal = document.getElementById('editGalleryModal');
  document.getElementById('closeEditGalleryBtn')?.addEventListener('click', () => {
    if (editGalleryModal) editGalleryModal.hidden = true;
  });
  editGalleryModal?.addEventListener('click', (e) => {
    if (e.target === editGalleryModal) editGalleryModal.hidden = true;
  });

  document.getElementById('editGalleryForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('egId')?.value;
    const title = document.getElementById('egTitle')?.value.trim() || '';
    const category = document.getElementById('egCategory')?.value || 'aktivitas';
    const subtitle = document.getElementById('egSubtitle')?.value.trim() || '';
    const link_url = normalizeUrl(document.getElementById('egLink')?.value || '');
    const btn = document.getElementById('egSaveBtn');
    if (!id || title.length < 2) {
      showToast('Judul minimal 2 karakter.');
      return;
    }
    if (btn) btn.disabled = true;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/gallery_items?id=eq.${id}`, {
        method: 'PATCH',
        headers: getHeaders(),
        body: JSON.stringify({ title, category, subtitle, link_url })
      });
      if (!res.ok) throw new Error(await parseSbError(res, 'Gagal memperbarui foto'));
      if (editGalleryModal) editGalleryModal.hidden = true;
      await loadAllData();
      showToast('Data foto berhasil diperbarui!');
    } catch (err) {
      showToast(err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  document.addEventListener('click', async (e) => {
    const editGalBtn = e.target.closest('[data-edit-gal]');
    if (editGalBtn) {
      const id = editGalBtn.getAttribute('data-edit-gal');
      const item = state.gallery.find((x) => String(x.id) === String(id));
      if (!item || !editGalleryModal) return;
      document.getElementById('egId').value = item.id;
      document.getElementById('egTitle').value = item.title || '';
      document.getElementById('egCategory').value = item.category || 'aktivitas';
      document.getElementById('egSubtitle').value = item.subtitle || '';
      document.getElementById('egLink').value = item.link_url || '';
      editGalleryModal.hidden = false;
      return;
    }

    const editComBtn = e.target.closest('[data-edit-comment]');
    if (editComBtn) {
      const id = editComBtn.getAttribute('data-edit-comment');
      const curr = editComBtn.getAttribute('data-curr-comment') || '';
      const nextText = window.prompt('Edit isi komentar:', curr);
      if (nextText === null || nextText.trim().length < 2) return;
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/gallery_comments?id=eq.${id}`, {
          method: 'PATCH',
          headers: getHeaders(),
          body: JSON.stringify({ comment_text: nextText.trim() })
        });
        if (!res.ok) throw new Error(await parseSbError(res, 'Gagal mengedit komentar'));
        await loadAllData();
        showToast('Komentar diperbarui!');
      } catch (err) {
        showToast(err.message);
      }
      return;
    }

    const delBtn = e.target.closest('[data-del-table]');
    if (!delBtn) return;
    const table = delBtn.getAttribute('data-del-table');
    const id = delBtn.getAttribute('data-del-id');
    try {
      await deleteRow(table, id);
      await loadAllData();
      showToast('Data berhasil dihapus');
    } catch (err) {
      showToast(err.message);
    }
  });

  // Export CSV
  document.getElementById('exportCsvBtn')?.addEventListener('click', () => {
    if (!state.newsletter.length) {
      showToast('Tidak ada data untuk diekspor');
      return;
    }
    const csv = ['email,created_at', ...state.newsletter.map((r) => `${r.email},${r.created_at}`)].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'newsletter_subscribers.csv';
    a.click();
    URL.revokeObjectURL(url);
  });
})();
