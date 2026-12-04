"use client";

import { motion } from "framer-motion";
import { ReactNode, CSSProperties } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  glowColor?: string;
  delay?: number;
  hover?: boolean;
}

export default function GlowCard({
  children,
  className = "",
  style,
  glowColor = "var(--glow-indigo)",
  delay = 0,
  hover = true,
}: GlowCardProps) {
  return (
    <motion.div
      className={`glass-card ${className}`}
      style={{
        ...style,
        "--glow-color": glowColor,
      } as CSSProperties}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={
        hover
          ? {
              y: -6,
              boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${glowColor}`,
              borderColor: "rgba(99,102,241,0.4)",
              transition: { duration: 0.2 },
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
