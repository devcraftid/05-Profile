// ─────────────────────────────────────────
// CERTIFICATES — Fadel Ripai
// Tambahkan sertifikat asli kamu di sini
// ─────────────────────────────────────────
export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  image: string;
  verifyUrl?: string;
  category: string;
};

// Kosong untuk sekarang — tambahkan sertifikat aslimu nanti
export const certificates: Certificate[] = [];

// Tech Stack logos untuk marquee
export const techStack = [
  { name: "HTML5", icon: "SiHtml5", color: "#E34F26" },
  { name: "CSS3", icon: "SiCss", color: "#1572B6" },
  { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
  { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
  { name: "React", icon: "SiReact", color: "#61DAFB" },
  { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff" },
  { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#38BDF8" },
  { name: "Node.js", icon: "SiNodedotjs", color: "#339933" },
  { name: "Express.js", icon: "SiExpress", color: "#ffffff" },
  { name: "Python", icon: "SiPython", color: "#3776AB" },
  { name: "Golang", icon: "SiGo", color: "#00ADD8" },
  { name: "Java", icon: "FaJava", color: "#f89820" },
  { name: "Kotlin", icon: "SiKotlin", color: "#7F52FF" },
  { name: "Flutter", icon: "SiFlutter", color: "#02569B" },
  { name: "MySQL", icon: "SiMysql", color: "#4479A1" },
  { name: "PostgreSQL", icon: "SiPostgresql", color: "#336791" },
  { name: "SQLite", icon: "SiSqlite", color: "#003B57" },
  { name: "Git", icon: "SiGit", color: "#F05032" },
  { name: "GitHub", icon: "SiGithub", color: "#ffffff" },
  { name: "VS Code", icon: "VscVscode", color: "#007ACC" },
  { name: "Android Studio", icon: "SiAndroidstudio", color: "#3DDC84" },
  { name: "Postman", icon: "SiPostman", color: "#FF6C37" },
];
