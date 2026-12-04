<div align="center">

# 05-Profile

**Personal Branding, Portfolio Websites, & Developer Profile Repositories**

<p>
  <img src="https://img.shields.io/badge/Repository-05--Profile-0D1117?style=for-the-badge&logo=github&logoColor=white" alt="Repository" />
  <img src="https://img.shields.io/badge/Maintainer-devcraftid-1F6FEB?style=for-the-badge&logo=git&logoColor=white" alt="Maintainer" />
  <img src="https://img.shields.io/badge/Projects-2_Portfolios-238636?style=for-the-badge&logo=vercel&logoColor=white" alt="Projects" />
</p>

<p>
  <img src="https://skillicons.dev/icons?i=html,css,js,ts,react,nextjs,tailwind,supabase,vercel,git" alt="Tech Stack" />
</p>

</div>

---

## Arsitektur & Peta Proyek

```mermaid
flowchart LR
    ROOT["05-Profile"] --> P1["portofolio/ (Vanilla Web + Supabase)"]
    ROOT --> P2["Profile/ (Next.js 16 + TypeScript + Tailwind v4)"]
```

---

## Daftar Proyek

| Direktori | Tech Stack | Tipe | Deskripsi Singkat |
| :--- | :--- | :--- | :--- |
| [portofolio](portofolio/) | ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![JS](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=black) | Static + CMS | Website portofolio `fadel.dev` dengan animasi canvas (`Lightspeed`, `LaserFlow`, `RibbonTrail`), blog, admin panel, dan backend Supabase |
| [Profile](Profile/) | ![Next.js](https://img.shields.io/badge/Next.js_16.2-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TS-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) | Modern SPA/SSR | Website portofolio modern berbasis Next.js App Router, Tailwind CSS v4, dan Framer Motion |

---

## Rincian Isi Folder & File

### 1. [portofolio](portofolio/) — Vanilla Web Portfolio (`fadel.dev`)

- **Halaman Utama & Multi-Page**: `index.html`, `profile.html`, `blog.html`, `admin.html`, `404.html`
- **Stylesheet & Script Utama**: `styles.css`, `script.js`, `blog.css`, `blog.js`, `admin.css`, `admin.js`, `404.css`, `404.js`
- **Modul Visual & Micro-Interactions**:
  - `Lightspeed.css` / `Lightspeed.js` — Latar bintang hyperspace HTML5 Canvas
  - `LaserFlow.css` / `LaserFlow.js` — Efek aliran laser visual
  - `LogoLoop.css` / `LogoLoop.js` — Loop logo teknologi interaktif
  - `RibbonTrail.css` / `RibbonTrail.js` — Efek pita mengikuti kursor/sentuhan
  - `BellToggle.css` / `BellToggle.js` — Tombol notifikasi beranimasi pegas
- **Backend & Konfigurasi**: `supabase-setup.sql`, `.env.example`, `.gitignore`, `assets/avatar.jpg`, `README.md`

### 2. [Profile](Profile/) — Next.js 16 Portfolio (`portfolio-web`)

- **Konfigurasi Root**: `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, `README.md`
- **`src/app/`**: `layout.tsx`, `page.tsx`, `globals.css`, `favicon.ico`
- **`src/components/`**:
  - `common/`: `GlowCard.tsx`, `SectionHeader.tsx`
  - `layout/`: `Navbar.tsx`, `Footer.tsx`
  - `sections/`: `Hero.tsx`, `About.tsx`, `Services.tsx`, `Skills.tsx`, `TechStack.tsx`, `Portfolio.tsx`, `Experience.tsx`, `Certificates.tsx`, `Stats.tsx`, `Contact.tsx`
- **`src/lib/`**: `utils.ts` dan `data/` (`personal.ts`, `skills.ts`, `projects.ts`, `experience.ts`, `certificates.ts`)
- **`public/`**: Aset statis publik aplikasi Next.js

---

<div align="center">

Maintained by **Fadel Ripai** (`devcraftid`)

</div>
