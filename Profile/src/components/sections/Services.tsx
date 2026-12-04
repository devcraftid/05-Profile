"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { services } from "@/lib/data/experience";
import SectionHeader from "@/components/common/SectionHeader";
import { MdPhoneAndroid, MdLanguage, MdSettings, MdStorage, MdLink, MdColorLens } from "react-icons/md";

const iconMap: Record<string, React.ReactNode> = {
  MdPhoneAndroid: <MdPhoneAndroid />,
  MdLanguage: <MdLanguage />,
  MdSettings: <MdSettings />,
  MdStorage: <MdStorage />,
  MdLink: <MdLink />,
  MdColorLens: <MdColorLens />,
};

export default function Services() {
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const check = () => {
      if (window.innerWidth <= 600) setCols(1);
      else if (window.innerWidth <= 900) setCols(2);
      else setCols(3);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section
      style={{
        padding: "100px 0",
        background: "linear-gradient(to bottom, transparent, rgba(139,92,246,0.03), transparent)",
      }}
    >
      <div className="container">
        <SectionHeader
          tag="✦ WHAT I DO"
          title="Services I"
          titleHighlight="Offer"
          subtitle="End-to-end development services tailored to your needs"
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gap: "24px",
          }}
        >
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{
                y: -8,
                boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 40px ${service.color}25`,
                borderColor: service.color + "40",
              }}
              style={{
                padding: "36px 28px",
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
                borderRadius: "20px",
                transition: "all 0.3s",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Background glow */}
              <div
                style={{
                  position: "absolute",
                  top: "-40px",
                  right: "-40px",
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${service.color}15, transparent 70%)`,
                  pointerEvents: "none",
                }}
              />

              {/* Icon */}
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  background: `${service.color}15`,
                  border: `1px solid ${service.color}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.6rem",
                  marginBottom: "20px",
                }}
              >
                {iconMap[service.icon] || <MdSettings />}
              </div>

              <h3 style={{ fontWeight: "700", fontSize: "1.05rem", marginBottom: "12px", color: "var(--text-primary)" }}>
                {service.title}
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.7" }}>
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
