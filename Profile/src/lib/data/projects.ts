// ─────────────────────────────────────────
// PROJECTS DATA — Fadel Ripai
// Update ini saat kamu punya project baru!
// ─────────────────────────────────────────
export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: "android" | "website" | "backend" | "fullstack";
  thumbnail: string;
  screenshots: string[];
  tech: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  comingSoon?: boolean;
};

// Kosong untuk sekarang — tambahkan project kamu di sini nanti
export const projects: Project[] = [];

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "android", label: "Android Apps" },
  { id: "website", label: "Websites" },
  { id: "backend", label: "Backend APIs" },
  { id: "fullstack", label: "Full Stack" },
];
