"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { personal } from "@/lib/data/personal";

export default function Hero() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        paddingTop: "100px",
      }}
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          alignItems: "center",
          width: "100%",
        }}
        id="hero-content"
      >
        {/* Left: Text */}
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.1 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "16px",
              fontSize: "0.85rem",
              fontWeight: "600",
              letterSpacing: "0.1em",
              color: "var(--text-secondary)",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "var(--accent-primary)",
                display: "inline-block",
              }}
            />
            Halo, Saya
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.2 }}
            style={{
              fontSize: "clamp(2.5rem, 8vw, 5rem)",
              fontWeight: "800",
              lineHeight: "1.05",
              letterSpacing: "-0.02em",
              marginBottom: "24px",
              color: "var(--text-primary)",
            }}
          >
            Fadel
            <br />
            Ripai
          </motion.h1>

          {/* Typing animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.3 }}
            style={{
              fontSize: "1.2rem",
              marginBottom: "32px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "var(--text-secondary)",
            }}
          >
            <span>Seorang</span>
            <div style={{ borderBottom: "2px solid var(--accent-primary)", paddingBottom: "2px", color: "var(--text-primary)", fontWeight: "600" }}>
              <TypeAnimation
                sequence={[
                  "Event Organizer & Web Developer", 2000,
                  "UI/UX Designer", 2000,
                  "Frontend Engineer", 2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.4 }}
            style={{ display: "flex", gap: "16px", marginBottom: "32px" }}
          >
            {[
              { icon: FaLinkedin, href: personal.linkedin },
              { icon: SiInstagram, href: `https://instagram.com/${personal.instagram}` },
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  border: "1px solid var(--glass-border-strong)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-secondary)",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--text-secondary)"; e.currentTarget.style.color = "var(--text-primary)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--glass-border-strong)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.5 }}
            style={{
              fontSize: "1rem",
              color: "var(--text-secondary)",
              lineHeight: "1.8",
              maxWidth: "480px",
              marginBottom: "40px",
            }}
          >
            Saya membantu brand dan bisnis mewujudkan visi digital mereka melalui desain antarmuka yang intuitif dan solusi web yang robust.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.6 }}
            style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}
          >
            <motion.button onClick={() => handleScroll("portfolio")} className="btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              Lihat Portfolio <FiArrowRight />
            </motion.button>
            <motion.button onClick={() => handleScroll("contact")} className="btn-outline" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              Hubungi Saya
            </motion.button>
          </motion.div>
        </div>

        {/* Right: Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 60, damping: 12, delay: 0.4 }}
          style={{ display: "flex", justifyContent: "flex-end" }}
          className="hero-photo-col"
        >
          <motion.div
            style={{
              width: "100%",
              maxWidth: "400px",
              aspectRatio: "4/5",
              borderRadius: "24px",
              overflow: "hidden",
              background: "var(--bg-secondary)",
              position: "relative",
            }}
            whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(234, 179, 8, 0.15)" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {/* Placeholder image for hero photo */}
            <motion.img
              src="/img/profile.png"
              alt="Fadel Ripai"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "brightness(0.9) contrast(1.1)",
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              onError={(e) => {
                // fallback if profile.png doesn't exist
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=100&w=1200&auto=format&fit=crop";
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          color: "var(--text-muted)",
          fontSize: "0.75rem",
          letterSpacing: "0.1em",
          cursor: "pointer",
          zIndex: 1,
        }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={() => handleScroll("about")}
      >
        <div
          style={{
            width: "24px",
            height: "38px",
            border: "2px solid var(--text-muted)",
            borderRadius: "12px",
            display: "flex",
            justifyContent: "center",
            paddingTop: "6px",
          }}
        >
          <motion.div
            style={{ width: "4px", height: "8px", borderRadius: "2px", background: "var(--text-muted)" }}
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
        SCROLL DOWN
      </motion.div>

      <style>{`
        @media (max-width: 768px) {
          #hero-content {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          #hero-content > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-photo-col {
            justify-content: center !important;
            margin-top: 40px;
          }
        }
      `}</style>
    </section>
  );
}

