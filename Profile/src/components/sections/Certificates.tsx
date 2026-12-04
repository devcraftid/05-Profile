"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certificates } from "@/lib/data/certificates";
import SectionHeader from "@/components/common/SectionHeader";
import { MdClose, MdOpenInNew, MdVerified, MdEmojiEvents, MdSchool, MdPhoneAndroid, MdSettings } from "react-icons/md";
import { SiReact } from "react-icons/si";

const categoryColors: Record<string, string> = {
  Android: "#3ddc84",
  Web: "#06b6d4",
  Frontend: "#f97316",
  Backend: "#8b5cf6",
};

export default function Certificates() {
  const [selected, setSelected] = useState<typeof certificates[0] | null>(null);

  return (
    <section
      style={{
        padding: "100px 0",
        background: "linear-gradient(to bottom, transparent, rgba(6,182,212,0.03), transparent)",
      }}
    >
      <div className="container">
        <SectionHeader
          tag="✦ CREDENTIALS"
          title="Sertifikasi &"
          titleHighlight="Pencapaian"
          subtitle="Sertifikat profesional yang memvalidasi keahlian saya"
        />

        {certificates.length === 0 ? (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              textAlign: "center",
              padding: "70px 40px",
              background: "var(--glass-bg)",
              border: "1px solid var(--glass-border)",
              borderRadius: "24px",
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            <motion.div
              animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ marginBottom: "24px", display: "inline-block", color: "var(--accent-violet)" }}
            >
              <MdEmojiEvents size={64} />
            </motion.div>

            <h3
              style={{
                fontSize: "1.4rem",
                fontWeight: "800",
                marginBottom: "12px",
                background: "linear-gradient(135deg, var(--accent-violet), var(--accent-cyan))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Sertifikat Segera Hadir!
            </h3>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.8", fontSize: "0.95rem" }}>
              Saya sedang aktif mengikuti kursus dan pelatihan. <br />
              Sertifikat akan ditampilkan di sini setelah diperoleh.
            </p>

            {/* Upcoming certs preview */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "28px" }}>
              {[
                { name: "Android Development — Kotlin", platform: "Dicoding Indonesia", icon: <MdPhoneAndroid size={24} color="var(--accent-indigo)" /> },
                { name: "Belajar Back-End JavaScript", platform: "Dicoding Indonesia", icon: <MdSettings size={24} color="var(--accent-indigo)" /> },
                { name: "React.js Development", platform: "Dicoding Indonesia", icon: <SiReact size={24} color="var(--accent-indigo)" /> },
              ].map((cert) => (
                <div
                  key={cert.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px 16px",
                    background: "rgba(99,102,241,0.06)",
                    border: "1px solid rgba(99,102,241,0.15)",
                    borderRadius: "12px",
                    textAlign: "left",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "40px", height: "40px", flexShrink: 0, background: "var(--glass-bg)", borderRadius: "10px", border: "1px solid var(--glass-border)" }}>{cert.icon}</div>
                  <div>
                    <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--text-primary)" }}>{cert.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--accent-indigo)", fontWeight: "500" }}>{cert.platform} · In Progress</div>
                  </div>
                  <MdEmojiEvents size={18} style={{ color: "var(--accent-violet)", marginLeft: "auto", flexShrink: 0 }} />
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <>
            {/* Certificates Grid */}
            <div
              style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}
              className="certs-grid"
            >
              {certificates.map((cert, i) => (
                <motion.div
                  key={cert.id}
                  className="cert-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  onClick={() => setSelected(cert)}
                  whileHover={{ y: -6 }}
                >
                  <div style={{ height: "160px", background: `linear-gradient(135deg, ${categoryColors[cert.category] || "#6366f1"}20, transparent)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", borderBottom: "1px solid var(--glass-border)" }}>
                    <MdSchool size={56} style={{ color: "var(--text-secondary)" }} />
                    <div style={{ position: "absolute", top: "12px", right: "12px", padding: "3px 10px", borderRadius: "50px", fontSize: "0.7rem", fontWeight: "700", background: `${categoryColors[cert.category] || "#6366f1"}20`, color: categoryColors[cert.category] || "#6366f1", border: `1px solid ${categoryColors[cert.category] || "#6366f1"}30` }}>
                      {cert.category}
                    </div>
                  </div>
                  <div style={{ padding: "20px" }}>
                    <h3 style={{ fontWeight: "700", fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: "6px", lineHeight: "1.4" }}>
                      {cert.title}
                    </h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
                      <MdVerified size={14} style={{ color: "#10b981" }} />
                      <span style={{ color: "var(--accent-indigo)", fontSize: "0.82rem", fontWeight: "600" }}>{cert.issuer}</span>
                    </div>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.78rem" }}>Issued {cert.date}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
              {selected && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelected(null)}
                  style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(10px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    onClick={(e) => e.stopPropagation()}
                    style={{ background: "var(--bg-secondary)", border: "1px solid var(--glass-border)", borderRadius: "24px", padding: "36px", maxWidth: "500px", width: "100%", position: "relative" }}
                  >
                    <button onClick={() => setSelected(null)} aria-label="Close" style={{ position: "absolute", top: "16px", right: "16px", background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "10px", padding: "8px", cursor: "pointer", color: "var(--text-secondary)", display: "flex" }}>
                      <MdClose size={20} />
                    </button>
                    <div style={{ textAlign: "center", marginBottom: "24px", color: "var(--accent-violet)" }}>
                      <MdEmojiEvents size={64} />
                    </div>
                    <h3 style={{ fontSize: "1.3rem", fontWeight: "800", marginBottom: "12px", color: "var(--text-primary)" }}>{selected.title}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                      <MdVerified size={18} style={{ color: "#10b981" }} />
                      <span style={{ color: "var(--text-secondary)" }}>{selected.issuer}</span>
                    </div>
                    <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>Issued: {selected.date}</p>
                    {selected.verifyUrl && (
                      <a href={selected.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: "0.9rem" }}>
                        <MdOpenInNew size={18} />
                        <span>Verify Certificate</span>
                      </a>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) { .certs-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 500px) { .certs-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
