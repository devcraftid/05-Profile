"use client";

import { motion } from "framer-motion";
import { MdOutlineDesignServices, MdOutlineWeb, MdEvent } from "react-icons/md";
import { FiStar } from "react-icons/fi";

import { personal } from "@/lib/data/personal";

const highlights = [
  { icon: <MdOutlineWeb size={20} color="var(--accent-primary)" />, title: "Web Development", desc: "React, Next.js & Tailwind" },
  { icon: <MdOutlineDesignServices size={20} color="var(--accent-primary)" />, title: "Backend API", desc: "Node.js & Express.js" },
  { icon: <MdEvent size={20} color="var(--accent-primary)" />, title: "Mobile Apps", desc: "Java, Kotlin & Flutter" },
];

export default function About() {
  return (
    <section id="about" className="section" style={{ background: "var(--bg-primary)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }} id="about-content">
          {/* Left: Photo and Stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.1 }}
            style={{ position: "relative", maxWidth: "450px", margin: "0 auto" }}
          >
            <motion.div
              style={{
                borderRadius: "24px",
                overflow: "hidden",
                background: "var(--bg-secondary)",
                aspectRatio: "4/5",
                position: "relative",
              }}
              whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(234, 179, 8, 0.15)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <motion.img 
                src="/img/profile-suit.png" 
                alt="Fadel Ripai" 
                style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=100&w=1200&auto=format&fit=crop";
                }} 
              />
            </motion.div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "24px", gap: "16px", flexWrap: "wrap" }}>
              <motion.a 
                href={personal.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary" 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                style={{ padding: "10px 24px", borderRadius: "8px", flex: "1", minWidth: "180px", textAlign: "center" }}
              >
                Download CV
              </motion.a>
              
              <div style={{ display: "flex", alignItems: "center", gap: "12px", background: "var(--bg-secondary)", padding: "10px 20px", borderRadius: "12px", border: "1px solid var(--glass-border)" }}>
                <span style={{ fontSize: "1.5rem", fontWeight: "800", color: "var(--accent-primary)", display: "flex", alignItems: "center", gap: "4px" }}>
                  1+ <FiStar size={16} />
                </span>
                <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: "1.2" }}>
                  Years of<br />Learning
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Text and Skills */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.2 }}
          >
            <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--accent-primary)", letterSpacing: "0.1em", marginBottom: "8px" }}>
              ABOUT ME
            </div>
            
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: "800", lineHeight: "1.1", marginBottom: "32px", color: "var(--text-primary)" }}>
              Fadel <br/>
              <span style={{ color: "var(--accent-primary)" }}>Ripai</span>
            </h2>

            <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: "1.8", marginBottom: "16px", whiteSpace: "pre-line" }}>
              {personal.bio}
            </p>

            <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: "1.8", marginBottom: "40px" }}>
              Saya memiliki ketertarikan kuat pada pengembangan Frontend Web dan Aplikasi Android. Terus mengeksplorasi teknologi baru dan membangun antarmuka yang estetik, responsif, serta berpusat pada pengguna. Siap berkontribusi dengan semangat belajar tinggi dan kemampuan adaptasi yang baik.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.3 + i * 0.1 }}
                  style={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "var(--bg-secondary)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: "1rem", fontWeight: "600", color: "var(--text-primary)" }}>{item.title}</div>
                    <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #about-content { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}

