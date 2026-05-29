"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Link from "next/link";
import Globe from "@/components/ui/globe";
import { GlassEffect, GlassButton } from "@/components/ui/liquid-glass";
import { portfolio } from "@/lib/data";
import {
  Brain, Code2, Database, Cloud, BarChart3, Layers,
  ArrowRight, MessageSquare, Calendar, Building2, Trophy, Award,
} from "lucide-react";

const skillIcons = [
  { icon: Brain, label: "AI / ML" },
  { icon: Code2, label: "Python" },
  { icon: Database, label: "Data" },
  { icon: Cloud, label: "AWS" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Layers, label: "Pipelines" },
];

const statCards = [
  { icon: Calendar, value: "3.6+", label: "Years Exp",    bg: "rgba(59,130,246,0.1)",  border: "rgba(59,130,246,0.2)",  text: "rgba(147,197,253,0.8)" },
  { icon: Building2, value: "IQVIA",  label: "Current Co.", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.2)", text: "rgba(110,231,183,0.8)" },
  { icon: Trophy,    value: "Award",  label: "IQVIA Impact",bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.2)", text: "rgba(252,211,77,0.8)"  },
  { icon: Award,     value: "OCI",    label: "Gen AI Cert", bg: "rgba(139,92,246,0.1)", border: "rgba(139,92,246,0.2)", text: "rgba(196,181,253,0.8)" },
];

export function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring over raw scroll
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 22, restDelta: 0.001 });

  // Globe: slides from right → center, scales up then stabilises
  const globeX     = useTransform(smooth, [0, 0.5],         ["25vw", "0vw"]);
  const globeScale = useTransform(smooth, [0, 0.5, 0.8, 1], [1, 1.35, 1.2, 1.15]);
  const globeOpacity = useTransform(smooth, [0.85, 1],       [1, 0.7]);

  // Ambient glow follows globe
  const glowX  = useTransform(smooth, [0, 0.5],  ["25vw", "0vw"]);
  const glowOp = useTransform(smooth, [0, 0.5, 1],[0.12, 0.28, 0.22]);

  // Left text column: slide left and fade out
  const leftOpacity = useTransform(smooth, [0, 0.32], [1, 0]);
  const leftX       = useTransform(smooth, [0, 0.32], [0, -80]);

  // Stat cards: fade up after globe centres
  const statsOpacity = useTransform(smooth, [0.48, 0.68], [0, 1]);
  const statsY       = useTransform(smooth, [0.48, 0.68], [44, 0]);

  // Bio tagline + CTA: last to appear
  const tagOpacity = useTransform(smooth, [0.65, 0.82], [0, 1]);
  const tagY       = useTransform(smooth, [0.65, 0.82], [32, 0]);

  // Scroll indicator fades on first scroll
  const scrollHintOp = useTransform(smooth, [0, 0.08], [1, 0]);

  return (
    <div ref={containerRef} style={{ height: "300vh" }}>
      <div
        className="sticky top-0 h-screen overflow-hidden flex items-center justify-center"
        style={{ background: "rgb(6, 10, 22)" }}
      >
        {/* Ambient glow that tracks the globe */}
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 700, height: 700,
            left: "50%",
            top: "50%",
            marginLeft: -350,
            marginTop: -350,
            background: "radial-gradient(circle, rgba(40,90,200,0.22) 0%, rgba(20,50,120,0.08) 55%, transparent 72%)",
            x: glowX,
            opacity: glowOp,
          }}
        />

        {/* ── Left text column ── */}
        <motion.div
          className="absolute left-8 md:left-14 flex flex-col gap-5 max-w-sm md:max-w-md z-10"
          style={{ opacity: leftOpacity, x: leftX }}
        >
          <div
            className="px-3 py-1.5 rounded-full text-white/45 text-xs font-mono tracking-widest uppercase w-fit"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            {portfolio.company} · {portfolio.location}
          </div>

          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.04]">
              {portfolio.name.split(" ").map((w, i) => (
                <span key={i} className="block">{w}</span>
              ))}
            </h1>
            <p className="text-white/45 text-base md:text-lg font-light mt-3 tracking-wide">
              {portfolio.title}
            </p>
          </div>

          <div className="w-12 h-px bg-gradient-to-r from-blue-400/50 to-transparent" />

          <GlassEffect className="rounded-2xl">
            <p className="text-white/55 text-sm leading-relaxed p-5">
              {portfolio.bio.slice(0, 185)}…
            </p>
          </GlassEffect>

          <div className="flex gap-3 flex-wrap">
            <Link href="/experience">
              <GlassButton>
                <span className="text-white text-sm font-medium flex items-center gap-2">
                  View Work <ArrowRight className="w-4 h-4" />
                </span>
              </GlassButton>
            </Link>
            <Link href="/chat">
              <GlassButton>
                <span className="text-white text-sm font-medium flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" /> Ask AI
                </span>
              </GlassButton>
            </Link>
          </div>

          <GlassEffect className="rounded-2xl">
            <div className="flex items-center gap-4 px-5 py-3.5">
              {skillIcons.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 group cursor-default">
                  <Icon className="w-5 h-5 text-white/35 group-hover:text-blue-300 transition-colors duration-300" />
                  <span className="text-white/20 text-[10px] group-hover:text-white/45 transition-colors duration-300">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </GlassEffect>
        </motion.div>

        {/* ── Globe – base is screen-centre; x moves it right at scroll=0 ── */}
        <motion.div
          className="absolute z-20"
          style={{
            left: "50%",
            top: "50%",
            marginLeft: -170,   // half of globe size 340
            marginTop: -170,
            x: globeX,
            scale: globeScale,
            opacity: globeOpacity,
          }}
        >
          <Globe size={340} />
        </motion.div>

        {/* ── Stat cards – appear after globe centres ── */}
        <motion.div
          className="absolute bottom-24 flex gap-3 flex-wrap justify-center px-4 z-10"
          style={{ opacity: statsOpacity, y: statsY }}
        >
          {statCards.map(({ icon: Icon, value, label, bg, border, text }) => (
            <GlassEffect key={label} className="rounded-2xl">
              <div className="flex items-center gap-3 px-5 py-3.5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: bg, border: `1px solid ${border}` }}
                >
                  <Icon style={{ color: text }} className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-white/90 font-bold text-sm leading-none">{value}</p>
                  <p className="text-white/35 text-xs mt-1">{label}</p>
                </div>
              </div>
            </GlassEffect>
          ))}
        </motion.div>

        {/* ── Bio tagline + Chat CTA – last phase ── */}
        <motion.div
          className="absolute bottom-6 flex flex-col items-center gap-3 z-10 px-4"
          style={{ opacity: tagOpacity, y: tagY }}
        >
          <p className="text-white/30 text-xs font-mono tracking-widest text-center">
            AI-driven analytics in global life sciences
          </p>
          <Link href="/chat">
            <GlassButton>
              <span className="text-white text-sm font-medium flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> Chat with Portfolio AI
              </span>
            </GlassButton>
          </Link>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/15 text-xs font-mono tracking-widest animate-bounce z-10"
          style={{ opacity: scrollHintOp }}
        >
          SCROLL ↓
        </motion.div>
      </div>
    </div>
  );
}
