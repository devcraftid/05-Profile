"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data/experience";
import SectionHeader from "@/components/common/SectionHeader";

const typeColors: Record<string, string> = {
  "full-time": "#10b981",
  "part-time": "#06b6d4",
  freelance: "#8b5cf6",
  internship: "#f97316",
  learning: "#6366f1",
};

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          tag="✦ JOURNEY"
          title="Work"
          titleHighlight="Experience"
          subtitle="My professional timeline and educational background"
        />

        {/* Timeline */}
        <div style={{ position: "relative", maxWidth: "800px", margin: "0 auto" }}>
          {/* Center line */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: "2px",
              background: "linear-gradient(to bottom, transparent, var(--accent-indigo), var(--accent-violet), transparent)",
              transform: "translateX(-50%)",
              pointerEvents: "none",
            }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{
                display: "flex",
                justifyContent: i % 2 === 0 ? "flex-start" : "flex-end",
                marginBottom: "48px",
                position: "relative",
              }}
              className="timeline-item"
            >
              {/* Center dot */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "28px",
                  transform: "translate(-50%, -50%)",
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  background: exp.current
                    ? "linear-gradient(135deg, var(--accent-indigo), var(--accent-violet))"
                    : "var(--bg-tertiary)",
                  border: "3px solid var(--accent-indigo)",
                  boxShadow: exp.current ? "0 0 20px var(--glow-indigo)" : "none",
                  zIndex: 1,
                  transition: "all 0.3s",
                }}
              />

              {/* Card */}
              <div
                style={{
                  width: "calc(50% - 40px)",
                  padding: "28px",
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  borderRadius: "20px",
                  transition: "all 0.3s",
                }}
                className="timeline-card"
              >
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px", flexWrap: "wrap", gap: "8px" }}>
                  <div>
                    <h3
                      style={{
                        fontWeight: "800",
                        fontSize: "1.05rem",
                        color: "var(--text-primary)",
                        marginBottom: "4px",
                      }}
                    >
                      {exp.role}
                    </h3>
                    <div
                      style={{
                        fontWeight: "600",
                        color: "var(--accent-indigo)",
                        fontSize: "0.9rem",
                      }}
                    >
                      {exp.company}
                    </div>
                  </div>
                  {exp.current && (
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "50px",
                        fontSize: "0.7rem",
                        fontWeight: "700",
                        background: "rgba(16,185,129,0.1)",
                        color: "#10b981",
                        border: "1px solid rgba(16,185,129,0.2)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Current
                    </span>
                  )}
                </div>

                {/* Meta */}
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    marginBottom: "16px",
                    flexWrap: "wrap",
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                  }}
                >
                  <span>📅 {exp.period}</span>
                  <span>📍 {exp.location}</span>
                  <span
                    style={{
                      padding: "2px 8px",
                      borderRadius: "50px",
                      background: `${typeColors[exp.type]}15`,
                      color: typeColors[exp.type],
                      fontWeight: "600",
                    }}
                  >
                    {exp.type}
                  </span>
                </div>

                {/* Bullets */}
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
                  {exp.description.map((d, j) => (
                    <li
                      key={j}
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontSize: "0.85rem",
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                      }}
                    >
                      <span style={{ color: "var(--accent-indigo)", flexShrink: 0 }}>▸</span>
                      {d}
                    </li>
                  ))}
                </ul>

                {/* Tech */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "3px 10px",
                        background: "rgba(99,102,241,0.08)",
                        border: "1px solid rgba(99,102,241,0.15)",
                        borderRadius: "50px",
                        fontSize: "0.72rem",
                        color: "var(--accent-indigo)",
                        fontWeight: "500",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .timeline-card:hover {
          border-color: rgba(99,102,241,0.3);
          box-shadow: 0 10px 40px rgba(0,0,0,0.4), 0 0 20px var(--glow-indigo);
          transform: translateY(-4px);
        }
        @media (max-width: 700px) {
          .timeline-item {
            justify-content: flex-start !important;
          }
          .timeline-item > div:last-child {
            width: 100% !important;
            margin-left: 30px;
          }
          .timeline-line {
            left: 8px !important;
          }
        }
      `}</style>
    </section>
  );
}
