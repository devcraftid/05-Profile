"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories } from "@/lib/data/skills";
import SectionHeader from "@/components/common/SectionHeader";
import { MdLanguage, MdSettings, MdPhoneAndroid, MdStorage, MdBuild } from "react-icons/md";
import {
  SiAndroidstudio,
  SiKotlin,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiTailwindcss,
  SiPostman,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiPython,
  SiGo,
  SiFlutter,
  SiSqlite,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const catIcons: Record<string, React.ReactNode> = {
  frontend: <MdLanguage />,
  backend: <MdSettings />,
  mobile: <MdPhoneAndroid />,
  database: <MdStorage />,
  tools: <MdBuild />,
};

const skillIconMap: Record<string, React.ElementType> = {
  SiAndroidstudio,
  SiKotlin,
  FaJava,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiTailwindcss,
  SiPostman,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiPython,
  SiGo,
  SiFlutter,
  SiSqlite,
  VscVscode,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend");

  const activeCategory = skillCategories.find((c) => c.id === activeTab)!;

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          tag="✦ KEAHLIAN SAYA"
          title="Tech"
          titleHighlight="Stack"
          subtitle="Teknologi dan tools yang sedang saya pelajari & gunakan"
        />

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            flexWrap: "wrap",
            marginBottom: "48px",
          }}
        >
          {skillCategories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`filter-tab ${activeTab === cat.id ? "active" : ""}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              id={`skills-tab-${cat.id}`}
              style={{ display: "flex", alignItems: "center", gap: "8px" }}
            >
              {catIcons[cat.id]} {cat.label}
            </motion.button>
          ))}
        </div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
                gap: "16px",
              }}
            >
              {activeCategory.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  whileHover={{
                    y: -6,
                    borderColor: skill.color + "60",
                    boxShadow: `0 10px 30px rgba(0,0,0,0.2), 0 0 20px ${skill.color}20`,
                  }}
                  style={{
                    padding: "20px",
                    background: "var(--glass-bg)",
                    border: "1px solid var(--glass-border)",
                    borderRadius: "16px",
                    textAlign: "center",
                    cursor: "default",
                    transition: "all 0.2s",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "2rem",
                      color: skill.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      filter: `drop-shadow(0 0 10px ${skill.color}50)`,
                    }}
                  >
                    {skill.icon && skillIconMap[skill.icon] ? (
                      (() => {
                        const Icon = skillIconMap[skill.icon];
                        return <Icon />;
                      })()
                    ) : (
                      <div
                        style={{
                          width: "12px",
                          height: "12px",
                          borderRadius: "50%",
                          background: skill.color,
                          boxShadow: `0 0 10px ${skill.color}`,
                        }}
                      />
                    )}
                  </div>
                  <div
                    style={{
                      fontWeight: "600",
                      fontSize: "1rem",
                      color: "var(--text-primary)",
                    }}
                  >
                    {skill.name}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
