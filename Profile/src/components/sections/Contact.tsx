"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { personal } from "@/lib/data/personal";
import SectionHeader from "@/components/common/SectionHeader";
import {
  SiGithub,
  SiInstagram,
  SiWhatsapp,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { MdEmail, MdSend, MdLocationOn, MdPhone } from "react-icons/md";

const contactLinks = [
  {
    icon: SiWhatsapp,
    label: "WhatsApp",
    value: personal.whatsapp,
    href: `https://wa.me/62${personal.whatsapp.replace(/^0/, "")}?text=Halo%20Fadel%2C%20saya%20ingin%20berdiskusi%20tentang%20project!`,
    color: "#25D366",
    description: "Chat langsung via WhatsApp",
  },
  {
    icon: MdEmail,
    label: "Gmail",
    value: personal.email,
    href: `mailto:${personal.email}?subject=Project%20Inquiry`,
    color: "#EA4335",
    description: "Kirim email ke saya",
  },
  {
    icon: SiInstagram,
    label: "Instagram",
    value: `@${personal.instagram}`,
    href: `https://instagram.com/${personal.instagram}`,
    color: "#E1306C",
    description: "Follow & DM di Instagram",
  },
  {
    icon: SiGithub,
    label: "GitHub",
    value: personal.githubUsername,
    href: personal.github,
    color: "#ffffff",
    description: "Lihat repository saya",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Fadel Ripai",
    href: personal.linkedin,
    color: "#0A66C2",
    description: "Connect secara profesional",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact dari ${form.name}`);
    const body = encodeURIComponent(
      `Nama: ${form.name}\nEmail: ${form.email}\n\nPesan:\n${form.message}`
    );
    window.open(`mailto:${personal.email}?subject=${subject}&body=${body}`, "_blank");
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleWhatsApp = () => {
    const num = `62${personal.whatsapp.replace(/^0/, "")}`;
    window.open(`https://wa.me/${num}?text=Halo%20Fadel%2C%20saya%20tertarik%20untuk%20berdiskusi!`, "_blank");
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          tag="✦ HUBUNGI SAYA"
          title="Let's Work"
          titleHighlight="Together"
          subtitle="Punya ide project atau ingin berkolaborasi? Saya siap membantu!"
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "start",
          }}
          className="contact-grid-layout"
        >
          {/* Left: Info + Links */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Info Card */}
            <div
              style={{
                padding: "36px",
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
                borderRadius: "24px",
                marginBottom: "24px",
              }}
            >
              <h3 style={{ fontWeight: "800", fontSize: "1.3rem", marginBottom: "12px", color: "var(--text-primary)" }}>
                Mari berkolaborasi!
              </h3>
              <p style={{ color: "var(--text-secondary)", lineHeight: "1.8", marginBottom: "24px", fontSize: "0.95rem" }}>
                Sebagai mahasiswa semester 6, saya sangat terbuka untuk proyek freelance, pembuatan website custom, pengembangan aplikasi, maupun kerja sama tim.
                Jangan ragu untuk menyapa!
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                  <MdEmail size={18} style={{ color: "var(--accent-indigo)", flexShrink: 0 }} />
                  {personal.email}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                  <MdPhone size={18} style={{ color: "var(--accent-indigo)", flexShrink: 0 }} />
                  {personal.whatsapp}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                  <MdLocationOn size={18} style={{ color: "var(--accent-indigo)", flexShrink: 0 }} />
                  {personal.location}
                </div>
              </div>

              {/* Quick WhatsApp button */}
              <motion.button
                onClick={handleWhatsApp}
                className="btn-primary"
                style={{ marginTop: "24px", width: "100%", justifyContent: "center", background: "linear-gradient(135deg, #25D366, #128C7E)" }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                id="contact-whatsapp-quick"
              >
                <SiWhatsapp size={20} />
                <span>Chat via WhatsApp</span>
              </motion.button>
            </div>

            {/* Social Links */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {contactLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{
                    x: 6,
                    borderColor: link.color + "40",
                    boxShadow: `0 4px 20px ${link.color}20`,
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "14px 20px",
                    background: "var(--glass-bg)",
                    border: "1px solid var(--glass-border)",
                    borderRadius: "14px",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                >
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "12px",
                      background: link.color + "15",
                      border: `1px solid ${link.color}30`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <link.icon size={20} style={{ color: link.color }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: "700", fontSize: "0.9rem", color: "var(--text-primary)" }}>
                      {link.label}
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {link.value}
                    </div>
                  </div>
                  <span style={{ color: "var(--text-muted)", fontSize: "1.1rem", flexShrink: 0 }}>→</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit}
              style={{
                padding: "40px",
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
                borderRadius: "24px",
              }}
            >
              <h3 style={{ fontWeight: "800", fontSize: "1.3rem", marginBottom: "28px", color: "var(--text-primary)" }}>
                Kirim Pesan 📬
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div>
                  <label
                    htmlFor="contact-name"
                    style={{ display: "block", fontWeight: "600", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "8px" }}
                  >
                    Nama Anda *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nama lengkap anda"
                    className="form-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    style={{ display: "block", fontWeight: "600", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "8px" }}
                  >
                    Alamat Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="email@anda.com"
                    className="form-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    style={{ display: "block", fontWeight: "600", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "8px" }}
                  >
                    Pesan *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Ceritakan tentang project atau ide kamu..."
                    className="form-input"
                    style={{ resize: "vertical" }}
                  />
                </div>

                <motion.button
                  type="submit"
                  className="btn-primary"
                  style={{ justifyContent: "center" }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  id="contact-submit"
                >
                  {submitted ? (
                    <><span>✓ Pesan Terkirim!</span></>
                  ) : (
                    <>
                      <MdSend size={20} />
                      <span>Kirim Pesan</span>
                    </>
                  )}
                </motion.button>

                <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "0.8rem" }}>
                  Biasanya merespons dalam 24 jam ⚡
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
