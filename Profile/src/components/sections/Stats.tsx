"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { stats } from "@/lib/data/personal";
import SectionHeader from "@/components/common/SectionHeader";
import { MdRocketLaunch, MdEmojiEmotions, MdTimer, MdBuild } from "react-icons/md";

function AnimatedCounter({
  end,
  duration = 2000,
  suffix = "",
}: {
  end: number;
  duration?: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return (
    <div ref={ref}>
      <span>{count}</span>
      <span>{suffix}</span>
    </div>
  );
}

const statColors = [
  { bg: "rgba(99,102,241,0.1)", border: "rgba(99,102,241,0.2)", glow: "rgba(99,102,241,0.3)", icon: <MdRocketLaunch color="var(--accent-indigo)" /> },
  { bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.2)", glow: "rgba(16,185,129,0.3)", icon: <MdEmojiEmotions color="#10b981" /> },
  { bg: "rgba(139,92,246,0.1)", border: "rgba(139,92,246,0.2)", glow: "rgba(139,92,246,0.3)", icon: <MdTimer color="#8b5cf6" /> },
  { bg: "rgba(6,182,212,0.1)", border: "rgba(6,182,212,0.2)", glow: "rgba(6,182,212,0.3)", icon: <MdBuild color="#06b6d4" /> },
];

export default function Stats() {
  return (
    <section
      style={{
        padding: "80px 0",
        position: "relative",
        background: "linear-gradient(to bottom, transparent, rgba(99,102,241,0.04), transparent)",
      }}
    >
      <div className="container">
        <SectionHeader
          tag="✦ NUMBERS"
          title="Stats &"
          titleHighlight="Achievements"
          subtitle="A quick overview of my development journey so far"
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "24px",
          }}
          className="stats-grid"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{
                y: -8,
                boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 40px ${statColors[i].glow}`,
                transition: { duration: 0.2 },
              }}
              style={{
                padding: "36px 24px",
                background: statColors[i].bg,
                border: `1px solid ${statColors[i].border}`,
                borderRadius: "20px",
                textAlign: "center",
                cursor: "default",
                transition: "all 0.3s",
                backdropFilter: "blur(8px)",
              }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>
                {statColors[i].icon}
              </div>
              <div
                style={{
                  fontSize: "3rem",
                  fontWeight: "900",
                  lineHeight: "1",
                  marginBottom: "8px",
                  background: "linear-gradient(135deg, var(--accent-indigo), var(--accent-violet))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div
                style={{
                  fontSize: "0.9rem",
                  color: "var(--text-secondary)",
                  fontWeight: "600",
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
