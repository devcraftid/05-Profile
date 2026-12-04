"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MdFolder, MdDescription, MdCode } from "react-icons/md";
import { 
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, 
  SiNodedotjs, SiExpress, SiPython, SiGo, 
  SiKotlin, SiFlutter, 
  SiMysql, SiPostgresql, SiSqlite, 
  SiGit, SiGithub, SiAndroidstudio, SiPostman
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const mainTabs = [
  { id: "projects", label: "Projects", icon: <MdFolder size={18} /> },
  { id: "certificates", label: "Certificates", icon: <MdDescription size={18} /> },
  { id: "tech", label: "Tech Stack", icon: <MdCode size={18} /> },
];

import { projects, projectCategories, type Project } from "@/lib/data/projects";
import { MdRocketLaunch, MdOpenInNew, MdClose } from "react-icons/md";


// Empty State Component
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        textAlign: "center",
        padding: "80px 40px",
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border)",
        borderRadius: "24px",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ marginBottom: "24px", display: "inline-block", color: "var(--accent-primary)" }}
      >
        <MdRocketLaunch size={64} />
      </motion.div>

      <h3 style={{ fontSize: "1.5rem", fontWeight: "800", marginBottom: "12px", color: "var(--text-primary)" }}>
        Projects Coming Soon!
      </h3>

      <p style={{ color: "var(--text-secondary)", lineHeight: "1.8", marginBottom: "32px", fontSize: "1rem" }}>
        Saya sedang aktif belajar dan membangun skill. <br />
        Project pertama saya akan segera hadir di sini. <br />
        <strong style={{ color: "var(--accent-primary)" }}>Stay tuned!</strong>
      </p>

      <a href="https://github.com/devcraftid" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: "inline-flex" }}>
        <SiGithub size={18} />
        <span>Follow GitHub untuk Update</span>
      </a>
    </motion.div>
  );
}

const techStackCategories = [
  {
    name: "Frontend",
    items: [
      { name: "HTML5", icon: <SiHtml5 size={32} color="#E34F26" /> },
      { name: "CSS3", icon: <SiCss size={32} color="#1572B6" /> },
      { name: "JavaScript", icon: <SiJavascript size={32} color="#F7DF1E" /> },
      { name: "TypeScript", icon: <SiTypescript size={32} color="#3178C6" /> },
      { name: "React", icon: <SiReact size={32} color="#61DAFB" /> },
      { name: "Next.js", icon: <SiNextdotjs size={32} color="#fff" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss size={32} color="#06B6D4" /> },
    ]
  },
  {
    name: "Backend",
    items: [
      { name: "Node.js", icon: <SiNodedotjs size={32} color="#339933" /> },
      { name: "Express.js", icon: <SiExpress size={32} color="#fff" /> },
      { name: "Python", icon: <SiPython size={32} color="#3776AB" /> },
      { name: "Golang", icon: <SiGo size={32} color="#00ADD8" /> },
    ]
  },
  {
    name: "Mobile",
    items: [
      { name: "Java", icon: <FaJava size={32} color="#007396" /> },
      { name: "Kotlin", icon: <SiKotlin size={32} color="#7F52FF" /> },
      { name: "Flutter", icon: <SiFlutter size={32} color="#02569B" /> },
      { name: "React Native", icon: <SiReact size={32} color="#61DAFB" /> },
    ]
  },
  {
    name: "Database",
    items: [
      { name: "MySQL", icon: <SiMysql size={32} color="#4479A1" /> },
      { name: "PostgreSQL", icon: <SiPostgresql size={32} color="#4169E1" /> },
      { name: "SQLite", icon: <SiSqlite size={32} color="#003B57" /> },
    ]
  },
  {
    name: "Tools",
    items: [
      { name: "Git", icon: <SiGit size={32} color="#F05032" /> },
      { name: "GitHub", icon: <SiGithub size={32} color="#fff" /> },
      { name: "VS Code", icon: <VscVscode size={32} color="#007ACC" /> },
      { name: "Android Studio", icon: <SiAndroidstudio size={32} color="#3DDC84" /> },
      { name: "Postman", icon: <SiPostman size={32} color="#FF6C37" /> },
    ]
  }
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("projects");
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = projects.filter(p => activeFilter === "all" || p.category === activeFilter);

  return (
    <section id="portfolio" className="section" style={{ background: "var(--bg-primary)" }}>
      <div className="container">
        
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--accent-primary)", letterSpacing: "0.1em", marginBottom: "8px", textTransform: "uppercase" }}>
            Portfolio
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: "800", color: "var(--text-primary)" }}>
            Portfolio <span style={{ color: "var(--accent-primary)" }}>Showcase</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", marginTop: "12px" }}>
            Explore my work across different categories
          </p>
        </div>

        {/* Main Tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginBottom: "48px", flexWrap: "wrap" }}>
          {mainTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 24px",
                borderRadius: "12px",
                background: activeTab === tab.id ? "var(--accent-primary)" : "transparent",
                color: activeTab === tab.id ? "#000" : "var(--text-secondary)",
                border: "1px solid",
                borderColor: activeTab === tab.id ? "var(--accent-primary)" : "var(--glass-border-strong)",
                fontWeight: "600",
                fontSize: "0.95rem",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ background: "var(--bg-secondary)", padding: "40px", borderRadius: "24px", border: "1px solid var(--glass-border)" }}>
          
          {activeTab === "projects" && (
            <div>
              {/* Project Filters */}
              <div style={{ display: "flex", gap: "12px", marginBottom: "32px", overflowX: "auto", paddingBottom: "8px" }}>
                {projectCategories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveFilter(cat.id)}
                    style={{
                      padding: "8px 20px",
                      borderRadius: "50px",
                      background: activeFilter === cat.id ? "rgba(234, 179, 8, 0.1)" : "transparent",
                      color: activeFilter === cat.id ? "var(--accent-primary)" : "var(--text-secondary)",
                      border: "1px solid",
                      borderColor: activeFilter === cat.id ? "var(--accent-primary)" : "transparent",
                      fontSize: "0.85rem",
                      fontWeight: "600",
                      cursor: "pointer",
                      whiteSpace: "nowrap"
                    }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Projects Grid */}
              {projects.length === 0 ? (
                <EmptyState />
              ) : (
                <motion.div layout style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
                  <AnimatePresence mode="popLayout">
                    {filteredProjects.map(project => (
                      <motion.div
                        key={project.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        style={{
                          background: "var(--bg-primary)",
                          borderRadius: "16px",
                          overflow: "hidden",
                          border: "1px solid var(--glass-border)",
                          cursor: "pointer"
                        }}
                        whileHover={{ y: -8, borderColor: "rgba(234, 179, 8, 0.3)" }}
                      >
                        <div style={{ height: "200px", overflow: "hidden", position: "relative" }}>
                          <img src={project.thumbnail || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop"} alt={project.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          <div style={{ position: "absolute", top: "16px", left: "16px", background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", padding: "4px 12px", borderRadius: "50px", fontSize: "0.7rem", fontWeight: "700", color: "white", textTransform: "uppercase" }}>
                            {project.category}
                          </div>
                        </div>
                        <div style={{ padding: "20px" }}>
                          <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--text-primary)", marginBottom: "8px" }}>
                            {project.title}
                          </h3>
                          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: "1.6" }}>
                            {project.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>
          )}

          {activeTab === "tech" && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 80, damping: 20 }}
              style={{ display: "flex", flexDirection: "column", gap: "40px" }}
            >
              {techStackCategories.map((category, catIdx) => (
                <div key={catIdx}>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--text-primary)", marginBottom: "20px", borderBottom: "1px solid var(--glass-border)", paddingBottom: "10px" }}>
                    {category.name}
                  </h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "20px" }}>
                    {category.items.map((tech, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ y: -5, borderColor: "var(--accent-primary)" }}
                        style={{
                          background: "var(--bg-primary)",
                          border: "1px solid var(--glass-border)",
                          borderRadius: "16px",
                          padding: "24px 16px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "16px",
                          cursor: "default",
                          transition: "border-color 0.2s"
                        }}
                      >
                        {tech.icon}
                        <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--text-primary)", textAlign: "center" }}>{tech.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "certificates" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: "center", padding: "40px" }}>
              <p style={{ color: "var(--text-secondary)" }}>Certificates will be showcased here.</p>
            </motion.div>
          )}

        </div>
      </div>
    </section>
  );
}


