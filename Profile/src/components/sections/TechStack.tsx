"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data/certificates";
import SectionHeader from "@/components/common/SectionHeader";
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

const iconMap: Record<string, React.ElementType> = {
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
  SiCss: SiCss,
  SiJavascript,
  SiPython,
  SiGo,
  SiFlutter,
  SiSqlite,
  VscVscode,
};

// Duplicate for seamless marquee
const doubledStack = [...techStack, ...techStack];

export default function TechStack() {
  return (
    <section
      style={{
        padding: "80px 0",
        overflow: "hidden",
        background: "linear-gradient(to bottom, transparent, rgba(99,102,241,0.03), transparent)",
      }}
    >
      <div className="container">
        <SectionHeader
          tag="✦ TECH STACK"
          title="Technologies I"
          titleHighlight="Work With"
          subtitle="My go-to toolkit for building modern, scalable applications"
        />
      </div>

      {/* Marquee Row 1 */}
      <div style={{ overflow: "hidden", marginBottom: "20px" }}>
        <div
          className="animate-marquee"
          style={{
            display: "flex",
            gap: "20px",
            width: "max-content",
          }}
        >
          {doubledStack.map((tech, i) => {
            const Icon = iconMap[tech.icon];
            return (
              <motion.div
                key={`${tech.name}-${i}`}
                whileHover={{
                  scale: 1.15,
                  y: -8,
                  boxShadow: `0 10px 30px rgba(0,0,0,0.4), 0 0 20px ${tech.color}40`,
                  borderColor: tech.color + "60",
                  animationPlayState: "paused",
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  padding: "20px 24px",
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  borderRadius: "16px",
                  flexShrink: 0,
                  cursor: "default",
                  transition: "all 0.2s",
                  minWidth: "100px",
                }}
              >
                {Icon ? (
                  <Icon size={32} style={{ color: tech.color }} />
                ) : (
                  <span style={{ fontSize: "2rem" }}>🔧</span>
                )}
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: "600",
                    color: "var(--text-secondary)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {tech.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Marquee Row 2 (reverse) */}
      <div style={{ overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            gap: "20px",
            width: "max-content",
            animation: "marquee 30s linear infinite reverse",
          }}
        >
          {[...doubledStack].reverse().map((tech, i) => {
            const Icon = iconMap[tech.icon];
            return (
              <motion.div
                key={`rev-${tech.name}-${i}`}
                whileHover={{
                  scale: 1.15,
                  y: -8,
                  boxShadow: `0 10px 30px rgba(0,0,0,0.4), 0 0 20px ${tech.color}40`,
                  borderColor: tech.color + "60",
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  padding: "20px 24px",
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  borderRadius: "16px",
                  flexShrink: 0,
                  cursor: "default",
                  transition: "all 0.2s",
                  minWidth: "100px",
                }}
              >
                {Icon ? (
                  <Icon size={32} style={{ color: tech.color }} />
                ) : (
                  <span style={{ fontSize: "2rem" }}>🔧</span>
                )}
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: "600",
                    color: "var(--text-secondary)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {tech.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
