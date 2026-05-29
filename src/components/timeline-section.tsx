"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GlassEffect } from "@/components/ui/liquid-glass";
import { RainBackground } from "@/components/rain-background";
import { portfolio } from "@/lib/data";
import { MapPin } from "lucide-react";

function TimelineCard({
  item,
  index,
  onActive,
}: {
  item: (typeof portfolio.experience)[0];
  index: number;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-35% 0px -35% 0px" });

  useEffect(() => {
    if (isInView) onActive(index);
  }, [isInView, index, onActive]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative pl-12 md:pl-20 pb-24 last:pb-8"
    >
      {/* Timeline dot */}
      <motion.div
        className="absolute left-0 top-2 w-5 h-5 rounded-full"
        animate={{
          scale: isInView ? 1.3 : 1,
          backgroundColor: isInView ? "rgba(100,160,255,0.5)" : "rgba(255,255,255,0.12)",
          borderColor: isInView ? "rgba(100,160,255,0.8)" : "rgba(255,255,255,0.3)",
          boxShadow: isInView ? "0 0 12px rgba(100,160,255,0.6)" : "none",
        }}
        style={{ border: "2px solid rgba(255,255,255,0.3)", backdropFilter: "blur(4px)" }}
        transition={{ duration: 0.4 }}
      />

      {/* Period label */}
      <div className="text-white/30 text-xs font-mono mb-3 tracking-wider">{item.period}</div>

      <GlassEffect className="rounded-2xl w-full max-w-2xl">
        <div className="p-6 md:p-8 text-white">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
            <div>
              <h3 className="text-2xl font-bold text-white/95">{item.role}</h3>
              <div className="flex items-center gap-2 mt-1 text-white/50 text-sm">
                <span className="font-medium text-white/70">{item.company}</span>
                <span>·</span>
                <MapPin className="w-3.5 h-3.5" />
                <span>{item.location}</span>
              </div>
            </div>
            {item.current && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 text-xs font-medium shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Current
              </span>
            )}
          </div>

          {/* Project tags */}
          {"project" in item && item.project && (
            <div className="flex gap-2 mb-4 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-400/20 text-blue-300/80 text-xs">
                {item.project}
              </span>
            </div>
          )}
          {"projects" in item && item.projects && (
            <div className="flex gap-2 mb-4 flex-wrap">
              {item.projects.map((p) => (
                <span
                  key={p}
                  className="px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-400/20 text-blue-300/80 text-xs"
                >
                  {p}
                </span>
              ))}
            </div>
          )}

          {/* Highlights */}
          <ul className="space-y-2">
            {item.highlights.map((h, i) => (
              <li key={i} className="flex gap-2 text-white/60 text-sm leading-relaxed">
                <span className="text-blue-400/50 mt-1.5 shrink-0">▸</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </GlassEffect>
    </motion.div>
  );
}

export function TimelineSection() {
  const [, setActiveIndex] = useState(0);

  return (
    <div className="relative min-h-screen" style={{ background: "rgb(6, 10, 22)" }}>
      {/* Rain background */}
      <RainBackground />

      {/* Depth overlays */}
      <div className="fixed inset-0 z-[1] pointer-events-none bg-gradient-to-b from-black/50 via-transparent to-black/40" />
      <div className="fixed inset-0 z-[1] pointer-events-none bg-gradient-to-r from-black/40 to-transparent" />

      {/* Scrollable content */}
      <div className="relative z-10 min-h-screen pt-28 pb-16 px-6 md:px-16 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-white/30 text-xs font-mono tracking-widest uppercase mb-2">
            Career Timeline
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white">Experience</h1>
          <div className="mt-4 h-px w-24 bg-gradient-to-r from-blue-400/40 to-transparent" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[9px] top-2 bottom-0 w-px bg-gradient-to-b from-blue-400/30 via-white/10 to-transparent" />

          {portfolio.experience.map((item, i) => (
            <TimelineCard key={i} item={item} index={i} onActive={setActiveIndex} />
          ))}
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-8"
        >
          <p className="text-white/30 text-xs font-mono tracking-widest uppercase mb-6">
            Achievements
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {portfolio.achievements.map((a, i) => (
              <GlassEffect key={i} className="rounded-2xl">
                <div className="p-5">
                  <p className="text-white/90 font-semibold text-sm">{a.title}</p>
                  <p className="text-white/45 text-xs mt-1">{a.detail}</p>
                </div>
              </GlassEffect>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
