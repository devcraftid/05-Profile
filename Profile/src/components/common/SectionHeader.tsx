"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  tag?: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  children?: ReactNode;
}

export default function SectionHeader({
  tag,
  title,
  titleHighlight,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  return (
    <motion.div
      className={`section-header ${align === "left" ? "text-left" : "text-center"}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
    >
      {tag && (
        <motion.div
          className="section-tag"
          style={{ display: "inline-flex", marginBottom: "16px" }}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {tag}
        </motion.div>
      )}
      <h2 className="section-title">
        {title}{" "}
        {titleHighlight && (
          <span className="gradient-text">{titleHighlight}</span>
        )}
      </h2>
      {subtitle && (
        <p className="section-subtitle" style={{ marginTop: "12px" }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
