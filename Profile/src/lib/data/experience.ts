// ─────────────────────────────────────────
// EXPERIENCE DATA — Fadel Ripai
// ─────────────────────────────────────────
export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: "full-time" | "part-time" | "freelance" | "internship" | "learning";
  description: string[];
  tech: string[];
  current: boolean;
};

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Self-Learning & Development",
    role: "Android & Full Stack Developer",
    period: "2024 — Present",
    location: "Indonesia",
    type: "learning",
    description: [
      "Mempelajari Android Development menggunakan Kotlin dengan arsitektur MVVM modern",
      "Membangun pengetahuan mendalam tentang React, Next.js, dan TypeScript untuk pengembangan web",
      "Mempelajari Node.js dan Express untuk backend development dan RESTful API",
      "Aktif berkontribusi di komunitas developer dan terus meningkatkan skill programming",
    ],
    tech: ["Kotlin", "Android Studio", "React", "Next.js", "Node.js", "TypeScript"],
    current: true,
  },
];

export const services = [
  {
    id: "1",
    icon: "MdPhoneAndroid",
    title: "Android App Development",
    description: "Membangun aplikasi Android native dengan Kotlin menggunakan arsitektur MVVM, Material Design 3, dan Jetpack components modern.",
    color: "#3ddc84",
  },
  {
    id: "2",
    icon: "MdLanguage",
    title: "Website Development",
    description: "Membuat website modern dan responsif menggunakan React dan Next.js dengan desain premium dan animasi halus.",
    color: "#06b6d4",
  },
  {
    id: "3",
    icon: "MdSettings",
    title: "Backend API Development",
    description: "Mengembangkan REST API yang scalable menggunakan Node.js dan Express dengan autentikasi JWT yang aman.",
    color: "#8b5cf6",
  },
  {
    id: "4",
    icon: "MdStorage",
    title: "Database Design",
    description: "Merancang dan mengoptimalkan struktur database menggunakan MySQL, PostgreSQL, dan Firebase untuk performa terbaik.",
    color: "#f97316",
  },
  {
    id: "5",
    icon: "MdLink",
    title: "System Integration",
    description: "Mengintegrasikan berbagai layanan third-party, payment gateway, push notification, dan cloud services.",
    color: "#ec4899",
  },
  {
    id: "6",
    icon: "MdColorLens",
    title: "UI Implementation",
    description: "Mengimplementasikan desain UI/UX secara pixel-perfect dengan fokus pada aksesibilitas dan performa optimal.",
    color: "#10b981",
  },
];
