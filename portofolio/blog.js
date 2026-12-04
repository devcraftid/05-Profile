(() => {
  'use strict';

  const SUPABASE_URL = 'https://wcbsbktadielkslcozjy.supabase.co';
  const SUPABASE_ANON_KEY =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndjYnNia3RhZGllbGtzbGNvemp5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4MzMyMTYsImV4cCI6MjExMTQwOTIxNn0.HO7AAOeLSNsbbPPF9eWAsURp6_FGIZzc6VAO3p1Er_Y';

  const titleEl = document.getElementById('blogTitle');
  const catEl = document.getElementById('blogCategory');
  const contentEl = document.getElementById('blogContent');
  const statEl = document.getElementById('blogReadStat');
  const fillEl = document.getElementById('blogProgressFill');
  const articleEl = document.getElementById('blogArticle');
  const topicsWrap = document.querySelector('.blog-topics');

  const articles = {};
  let currentReadTime = '3 menit baca';

  const updateProgress = () => {
    if (!articleEl || !fillEl) return;
    const rect = articleEl.getBoundingClientRect();
    const total = Math.max(1, articleEl.offsetHeight - window.innerHeight * 0.55);
    const read = Math.min(total, Math.max(0, -rect.top + 140));
    const pct = Math.round((read / total) * 100);
    fillEl.style.width = `${pct}%`;
    if (statEl) statEl.textContent = `${pct}% dibaca • ${currentReadTime}`;
  };

  const renderEmpty = () => {
    if (topicsWrap) topicsWrap.innerHTML = '';
    if (catEl) catEl.textContent = 'CATATAN';
    if (titleEl) titleEl.textContent = 'Belum ada catatan yang dipublikasikan.';
    if (contentEl) {
      contentEl.innerHTML =
        '<p>Catatan atau artikel yang dipublikasikan melalui halaman Admin akan muncul secara otomatis di sini.</p>';
    }
    if (statEl) statEl.textContent = '0% dibaca';
    if (fillEl) fillEl.style.width = '0%';
  };

  const loadTopic = (key) => {
    const keys = Object.keys(articles);
    if (!keys.length) {
      renderEmpty();
      return;
    }
    const activeKey = articles[key] ? key : keys[0];
    const art = articles[activeKey];
    currentReadTime = art.readTime || '3 menit baca';
    if (catEl) catEl.textContent = art.category;
    if (titleEl) titleEl.textContent = art.title;
    if (contentEl) contentEl.innerHTML = art.html;
    document.querySelectorAll('[data-blog-topic]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-blog-topic') === activeKey);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(updateProgress, 60);
  };

  const renderTopicButtons = () => {
    if (!topicsWrap) return;
    const keys = Object.keys(articles);
    if (!keys.length) {
      topicsWrap.innerHTML = '';
      return;
    }
    topicsWrap.innerHTML = keys
      .map(
        (k, idx) =>
          `<button type="button" class="p2-tab" data-blog-topic="${k}">${String(idx + 1).padStart(2, '0')}. ${articles[k].title}</button>`
      )
      .join('');
    topicsWrap.querySelectorAll('[data-blog-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        loadTopic(btn.getAttribute('data-blog-topic'));
      });
    });
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });

  const params = new URLSearchParams(window.location.search);
  const initialTopic = params.get('topic') || '';

  const initBlog = async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/blog_posts?select=slug,title,category,read_time,content&order=created_at.desc`, {
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` }
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows)) {
          rows.forEach((r) => {
            articles[r.slug] = {
              category: r.category || 'CATATAN',
              title: r.title,
              readTime: r.read_time || '3 menit baca',
              html: r.content
            };
          });
        }
      }
    } catch {}

    if (Object.keys(articles).length === 0) {
      renderEmpty();
    } else {
      renderTopicButtons();
      loadTopic(initialTopic);
    }
  };

  initBlog();
})();
