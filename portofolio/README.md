# Portofolio — Fadel Ripai (`fadel.dev`)

Website portofolio modern berbasis **HTML5, CSS3, dan Vanilla JavaScript** yang dilengkapi animasi halus, *micro-interactions*, integrasi penuh dengan **Supabase** (Database, Auth, & Storage), serta halaman **Admin Internal**.

---

## Fitur Utama

### Halaman Publik (`index.html`)
- **Navigation 17 & Bottom Dock Mobile**: Bilah navigasi desktop yang menyusut menjadi *floating pill* dengan indikator *scroll-spy*, serta *bottom floating dock* khusus di layar mobile (`<= 680px`).
- **Hero 52 + Lightspeed + LogoLoop + BellToggle**: Split hero dengan kartu 3D mengalir ke arah *viewer*, latar bintang *hyperspace* HTML5 Canvas, loop teknologi interaktif, dan tombol notifikasi beranimasi pegas.
- **Ribbon Trail**: Efek pita melengkung mengikuti kursor/sentuhan berbasis `dt` (frame-rate independent).
- **About 10 & Keahlian**: Kolase potret di sekitar pernyataan utama, daftar bahasa pemrograman (**PHP, HTML, CSS, JavaScript, SQL/MySQL, C/C++ Arduino**), software (**VS Code, XAMPP, Arduino IDE, phpMyAdmin, Cisco Packet Tracer**), serta perangkat IoT/jaringan (**ESP8266, RFID Reader, WiFi & Captive Portal, Router ZTE**).
- **Alur Kerja (Features 18)**: Tab alur kerja otomatis dengan *progress bar* dan pratinjau jendela kode/topologi.
- **Galeri Dokumentasi (Gallery 8)**: Masonry grid dengan tab filter (**Semua, Web & DB, IoT, Jaringan, Aktivitas**) yang dimuat dinamis dari Supabase Storage & tabel `gallery_items`.
- **Kolaborasi (Team 4)**: Mosaik profil kolaborator (**Fadel Ripai**, **Yumaarya Sutaanjali**, **Tiyas Anggara Putra**) beserta ruang kolaborasi terbuka.
- **Ulasan Real (Social Proof 5)**: Ulasan pengunjung *auto-cycling* yang tersimpan langsung ke tabel `testimonials` di Supabase.
- **Ruang Diskusi Terkunci (Chat 5)**: Obrolan grup dengan dukungan lampiran gambar/file yang dikunci menggunakan **Token Akses** dari Admin dan mendukung 2 role (**Admin** & **Kolaborator**).
- **Newsletter 1, FAQ 10, Contact 2 + LaserFlow & Footer 13**: Form langganan, tanya jawab dengan *scroll-spy*, form kontak dengan efek shader WebGL2 `LaserFlow`, serta footer lengkap dengan pengalih bahasa (`ID` / `EN`).

### Halaman Tambahan
- **`profile.html` (Profile 2)**: Halaman profil khusus dengan pemilih 3 profil (**Fadel Ripai**, **Yumaarya Sutaanjali**, **Tiyas Anggara Putra**) dan tab interaktif.
- **`blog.html` (Blog 5)**: Halaman catatan teknis dengan *reading progress bar* yang terhubung ke tabel `blog_posts`.
- **`404.html` (404 7)**: Halaman 404 dengan animasi radar dan pencarian *inline*.
- **`admin.html` (App Sidebar 7)**: Dashboard Admin Internal (dilindungi Supabase Auth) untuk mengelola **Ulasan**, **Pesan Masuk**, **Newsletter (Ekspor CSV)**, **Galeri (Upload Storage)**, **Catatan/Blog**, **Token & Moderasi Diskusi**, **Akun & Role (Admin/Kolaborator)**, serta **Pengaturan Situs Publik**.

---

## Struktur Direktori

```text
├── index.html          # Halaman utama portofolio
├── profile.html        # Halaman profil (3 profil interaktif)
├── blog.html           # Halaman catatan teknis + reading progress bar
├── admin.html          # Dashboard Admin Internal
├── 404.html            # Halaman 404 + pencarian inline
├── styles.css          # Styling utama & tema gelap/terang
├── admin.css           # Styling dashboard admin
├── blog.css            # Styling halaman blog
├── 404.css             # Styling halaman 404
├── script.js           # Logika interaksi utama & koneksi Supabase
├── admin.js            # Logika dashboard admin & CRUD Supabase
├── blog.js             # Logika artikel & reading progress bar
├── 404.js              # Logika pencarian 404
├── BellToggle.*        # Komponen tombol lonceng interaktif
├── LogoLoop.*          # Komponen loop teknologi interaktif
├── LaserFlow.*         # Komponen efek cahaya WebGL2 GLSL
├── Lightspeed.*        # Komponen latar bintang 3D Canvas
├── RibbonTrail.*       # Komponen jejak pita kursor
├── supabase-setup.sql  # Skema tabel, storage bucket, dan kebijakan RLS Supabase
├── .env.example        # Contoh konfigurasi environment variable
├── .gitignore          # Mengecualikan .env dari git
└── assets/             # Aset gambar (avatar.jpg)
```

---

## Setup Supabase

1. Buat proyek baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor**, lalu salin dan jalankan seluruh isi file [`supabase-setup.sql`](./supabase-setup.sql) (aman dijalankan berulang kali / *idempotent*).
3. Salin `.env.example` menjadi `.env` untuk menyimpan konfigurasi lokal Anda (jangan pernah *commit* `.env` ke repository publik).
4. Untuk menggunakan dashboard Admin (`admin.html`), buat akun pengguna di **Supabase Dashboard → Authentication → Users**.

---

## Menjalankan Secara Lokal

Karena proyek ini tidak memerlukan *build step*, Anda dapat langsung membukanya melalui server lokal:

```bash
python -m http.server 8123
```

Kemudian buka `http://localhost:8123` di browser.

---

## Kontak

- **Nama**: Fadel Ripai
- **Email**: `fadelripai@gmail.com`
- **GitHub**: [github.com/devcraftid](https://github.com/devcraftid)
