(() => {
  'use strict';

  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  const routes = [
    { title: 'Beranda', tag: 'Utama', url: 'index.html', keys: 'beranda home profil fadel ripai hero' },
    { title: 'Keahlian & Alat', tag: '01', url: 'index.html#skills', keys: 'keahlian php html css javascript mysql c++ arduino esp8266 rfid vscode xampp phpmyadmin packet tracer' },
    { title: 'Alur Kerja & Perangkat', tag: '02', url: 'index.html#workflow', keys: 'alur kerja workflow ide kode server database jaringan' },
    { title: 'Bidang Pengerjaan', tag: '03', url: 'index.html#experience', keys: 'bidang fokus web database iot jaringan router zte captive portal' },
    { title: 'Ulasan Pengunjung', tag: '04', url: 'index.html#testimonials', keys: 'ulasan testimoni masukan pengunjung' },
    { title: 'Catatan & Pembaruan', tag: 'Newsletter', url: 'index.html#newsletter', keys: 'newsletter catatan langganan email' },
    { title: 'Informasi & Tanya Jawab', tag: 'FAQ', url: 'index.html#faq', keys: 'faq tanya jawab pertanyaan umum' },
    { title: 'Kontak', tag: '05', url: 'index.html#contact', keys: 'kontak email fadelripai gmail github linkedin pesan' },
    { title: 'Admin Internal', tag: 'Admin', url: 'admin.html', keys: 'admin dashboard login masuk' }
  ];

  const input = document.getElementById('nfSearchInput');
  const resultsEl = document.getElementById('nfResults');
  let currentMatches = routes.slice(0, 4);

  const renderResults = (query = '') => {
    if (!resultsEl) return;
    const q = query.trim().toLowerCase();
    currentMatches = q
      ? routes.filter((r) => `${r.title} ${r.tag} ${r.keys}`.toLowerCase().includes(q)).slice(0, 5)
      : routes.slice(0, 4);

    if (!currentMatches.length) {
      resultsEl.innerHTML = '<li class="nf-empty">Tidak ada bagian yang cocok dengan pencarian Anda.</li>';
      return;
    }

    resultsEl.innerHTML = currentMatches
      .map(
        (r) => `
      <li>
        <a href="${r.url}" class="nf-result-link">
          <span>${r.title}</span>
          <span class="nf-result-meta">${r.tag} →</span>
        </a>
      </li>`
      )
      .join('');
  };

  input?.addEventListener('input', (e) => {
    renderResults(e.target.value);
  });

  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && currentMatches.length > 0) {
      e.preventDefault();
      window.location.href = currentMatches[0].url;
    }
  });

  renderResults('');
})();
