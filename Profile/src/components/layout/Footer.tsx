"use client";

import { motion } from "framer-motion";
import { personal } from "@/lib/data/personal";
import {
  SiGithub,
  SiInstagram,
  SiWhatsapp,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";

const socialLinks = [
  { icon: SiGithub, href: personal.github, label: "GitHub", color: "#ffffff" },
  { icon: FaLinkedin, href: personal.linkedin, label: "LinkedIn", color: "#0A66C2" },
  { icon: SiInstagram, href: `https://instagram.com/${personal.instagram}`, label: "Instagram", color: "#E1306C" },
  { icon: SiWhatsapp, href: `https://wa.me/62${personal.whatsapp.replace(/^0/, "")}`, label: "WhatsApp", color: "#25D366" },
  { icon: MdEmail, href: `mailto:${personal.email}`, label: "Email", color: "#EA4335" },
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      style={{
        background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
        borderTop: "1px solid var(--glass-border)",
        padding: "60px 0 32px",
      }}
    >
      <div className="container">
        {/* Top Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "40px",
            marginBottom: "48px",
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{ fontWeight: "800", fontSize: "1.5rem", marginBottom: "12px" }}
              className="gradient-text"
            >
              {personal.name}
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.7", maxWidth: "280px" }}>
              Mahasiswa · Tech Enthusiast · Lifelong Learner
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "16px",
                padding: "6px 14px",
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.2)",
                borderRadius: "50px",
                fontSize: "0.8rem",
                color: "#10b981",
                fontWeight: "600",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#10b981",
                  display: "inline-block",
                  boxShadow: "0 0 8px #10b981",
                }}
              />
              Sedang Belajar & Berkembang
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontWeight: "700",
                fontSize: "0.85rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
                marginBottom: "16px",
              }}
            >
              Quick Links
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "var(--text-secondary)",
                      cursor: "pointer",
                      fontSize: "0.9rem",
                      fontFamily: "inherit",
                      padding: "0",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-indigo)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{
                fontWeight: "700",
                fontSize: "0.85rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
                marginBottom: "16px",
              }}
            >
              Hubungi Saya
            </h4>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
              <MdEmail size={16} /> {personal.email}
            </p>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
              <SiWhatsapp size={16} /> {personal.whatsapp}
            </p>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
              <SiInstagram size={16} /> @{personal.instagram}
            </p>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "8px" }}>
              <MdLocationOn size={16} /> {personal.location}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: "linear-gradient(to right, transparent, var(--glass-border), transparent)",
            marginBottom: "32px",
          }}
        />

        {/* Bottom Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
            © {new Date().getFullYear()} {personal.name}. All rights reserved. Designed & Built in Indonesia.
          </p>

          {/* Social Icons */}
          <div style={{ display: "flex", gap: "12px" }}>
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-secondary)",
                  transition: "all 0.2s",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = social.color;
                  e.currentTarget.style.borderColor = social.color + "40";
                  e.currentTarget.style.boxShadow = `0 0 20px ${social.color}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--text-secondary)";
                  e.currentTarget.style.borderColor = "var(--glass-border)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
