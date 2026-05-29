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
  { icon: Brain,     label: "AI / ML"    },
  { icon: Code2,     label: "Python"     },
  { icon: Database,  label: "Data"       },
  { icon: Cloud,     label: "AWS"        },
  { icon: BarChart3, label: "Analytics"  },
  { icon: Layers,    label: "Pipelines"  },
];

const statCards = [
  { icon: Calendar,  value: "3.6+",  label: "Years Exp",    bg: "rgba(59,130,246,0.1)",  border: "rgba(59,130,246,0.2)",  clr: "rgba(147,197,253,0.85)" },
  { icon: Building2, value: "IQVIA", label: "Current Co.",  bg: "rgba(16,185,129,0.1)",  border: "rgba(16,185,129,0.2)",  clr: "rgba(110,231,183,0.85)" },
  { icon: Trophy,    value: "Award", label: "IQVIA Impact",  bg: "rgba(245,158,11,0.1)",  border: "rgba(245,158,11,0.2)",  clr: "rgba(252,211,77,0.85)"  },
  { icon: Award,     value: "OCI",   label: "Gen AI Cert",  bg: "rgba(139,92,246,0.1)",  border: "rgba(139,92,246,0.2)",  clr: "rgba(196,181,253,0.85)" },
];

/* ─── Desktop scroll-animated hero ─────────────────────── */
function DesktopHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 22, restDelta: 0.001 });

  const globeX     = useTransform(smooth, [0, 0.5],           ["25vw",  "0vw"]);
  const globeScale = useTransform(smooth, [0, 0.5, 0.8, 1],   [1, 1.35, 1.2,  1.15]);
  const globeOp    = useTransform(smooth, [0.85, 1],           [1, 0.65]);

  const glowX  = useTransform(smooth, [0, 0.5],       ["25vw", "0vw"]);
  const glowOp = useTransform(smooth, [0, 0.5, 1],    [0.12, 0.28, 0.2]);

  const leftOp = useTransform(smooth, [0, 0.32], [1, 0]);
  const leftX  = useTransform(smooth, [0, 0.32], [0, -80]);

  const statsOp = useTransform(smooth, [0.48, 0.68], [0, 1]);
  const statsY  = useTransform(smooth, [0.48, 0.68], [44, 0]);

  const tagOp = useTransform(smooth, [0.65, 0.82], [0, 1]);
  const tagY  = useTransform(smooth, [0.65, 0.82], [32, 0]);

  const hintOp = useTransform(smooth, [0, 0.08], [1, 0]);

  return (
    <div ref={containerRef} style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center" style={{ background: "rgb(6,10,22)" }}>

        {/* Ambient glow tracking globe */}
        <motion.div className="absolute rounded-full pointer-events-none" style={{
          width: 700, height: 700, left: "50%", top: "50%",
          marginLeft: -350, marginTop: -350,
          background: "radial-gradient(circle, rgba(40,90,200,0.22) 0%, rgba(20,50,120,0.08) 55%, transparent 72%)",
          x: glowX, opacity: glowOp,
        }} />

        {/* Left text */}
        <motion.div className="absolute left-6 lg:left-14 flex flex-col gap-4 lg:gap-5 max-w-xs lg:max-w-md z-10"
          style={{ opacity: leftOp, x: leftX }}>
          <div className="px-3 py-1.5 rounded-full text-white/45 text-xs font-mono tracking-widest uppercase w-fit"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
            {portfolio.company} · {portfolio.location}
          </div>
          <div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white tracking-tight leading-[1.04]">
              {portfolio.name.split(" ").map((w, i) => <span key={i} className="block">{w}</span>)}
            </h1>
            <p className="text-white/45 text-sm lg:text-lg font-light mt-3 tracking-wide">{portfolio.title}</p>
          </div>
          <div className="w-12 h-px bg-gradient-to-r from-blue-400/50 to-transparent" />
          <GlassEffect className="rounded-2xl">
            <p className="text-white/55 text-sm leading-relaxed p-4 lg:p-5">{portfolio.bio.slice(0, 175)}…</p>
          </GlassEffect>
          <div className="flex gap-3 flex-wrap">
            <Link href="/experience"><GlassButton>
              <span className="text-white text-sm font-medium flex items-center gap-2">View Work <ArrowRight className="w-4 h-4" /></span>
            </GlassButton></Link>
            <Link href="/#chat"><GlassButton>
              <span className="text-white text-sm font-medium flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Ask AI</span>
            </GlassButton></Link>
          </div>
          <GlassEffect className="rounded-2xl">
            <div className="flex items-center gap-3 lg:gap-4 px-4 lg:px-5 py-3">
              {skillIcons.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1 group cursor-default">
                  <Icon className="w-4 h-4 lg:w-5 lg:h-5 text-white/35 group-hover:text-blue-300 transition-colors" />
                  <span className="text-white/20 text-[9px] lg:text-[10px] group-hover:text-white/45 transition-colors">{label}</span>
                </div>
              ))}
            </div>
          </GlassEffect>
        </motion.div>

        {/* Globe */}
        <motion.div className="absolute z-20" style={{ left: "50%", top: "50%", marginLeft: -170, marginTop: -170, x: globeX, scale: globeScale, opacity: globeOp }}>
          <Globe size={340} />
        </motion.div>

        {/* Stat cards */}
        <motion.div className="absolute bottom-20 flex gap-3 flex-wrap justify-center px-4 z-10"
          style={{ opacity: statsOp, y: statsY }}>
          {statCards.map(({ icon: Icon, value, label, bg, border, clr }) => (
            <GlassEffect key={label} className="rounded-2xl">
              <div className="flex items-center gap-3 px-4 py-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: bg, border: `1px solid ${border}` }}>
                  <Icon style={{ color: clr }} className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-white/90 font-bold text-sm leading-none">{value}</p>
                  <p className="text-white/35 text-xs mt-0.5">{label}</p>
                </div>
              </div>
            </GlassEffect>
          ))}
        </motion.div>

        {/* Tagline + chat CTA */}
        <motion.div className="absolute bottom-5 flex flex-col items-center gap-3 z-10 px-4"
          style={{ opacity: tagOp, y: tagY }}>
          <p className="text-white/28 text-xs font-mono tracking-widest text-center">AI-driven analytics in global life sciences</p>
          <Link href="/#chat"><GlassButton>
            <span className="text-white text-sm font-medium flex items-center gap-2">
              <MessageSquare className="w-4 h-4" /> Chat with Portfolio AI
            </span>
          </GlassButton></Link>
        </motion.div>

        {/* Scroll hint */}
        <motion.div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/15 text-xs font-mono tracking-widest animate-bounce z-10"
          style={{ opacity: hintOp }}>
          SCROLL ↓
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Mobile static hero ────────────────────────────────── */
function MobileHero() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start pt-24 pb-10 px-5 gap-6"
      style={{ background: "rgb(6,10,22)" }}>

      <div
        className="px-3 py-1.5 rounded-full text-white/45 text-xs font-mono tracking-widest uppercase"
        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
        {portfolio.company} · {portfolio.location}
      </div>

      {/* Globe */}
      <div className="relative flex items-center justify-center">
        <div className="absolute rounded-full" style={{
          width: 320, height: 320,
          background: "radial-gradient(circle, rgba(40,90,200,0.18) 0%, transparent 70%)",
        }} />
        <Globe size={220} />
      </div>

      {/* Name */}
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white tracking-tight leading-[1.05]">
          {portfolio.name.split(" ").map((w, i) => <span key={i} className="block">{w}</span>)}
        </h1>
        <p className="text-white/45 text-base font-light mt-2">{portfolio.title}</p>
      </div>

      <div className="w-12 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />

      <GlassEffect className="rounded-2xl w-full">
        <p className="text-white/55 text-sm leading-relaxed p-5">{portfolio.bio.slice(0, 200)}…</p>
      </GlassEffect>

      {/* Stat cards 2×2 */}
      <div className="grid grid-cols-2 gap-3 w-full">
        {statCards.map(({ icon: Icon, value, label, bg, border, clr }) => (
          <GlassEffect key={label} className="rounded-2xl">
            <div className="flex items-center gap-2.5 p-3.5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: bg, border: `1px solid ${border}` }}>
                <Icon style={{ color: clr }} className="w-4 h-4" />
              </div>
              <div>
                <p className="text-white/90 font-bold text-sm leading-none">{value}</p>
                <p className="text-white/35 text-[11px] mt-0.5">{label}</p>
              </div>
            </div>
          </GlassEffect>
        ))}
      </div>

      {/* CTAs */}
      <div className="flex gap-3 w-full">
        <Link href="/experience" className="flex-1"><GlassButton>
          <span className="text-white text-sm font-medium flex items-center justify-center gap-2 w-full">
            View Work <ArrowRight className="w-4 h-4" />
          </span>
        </GlassButton></Link>
        <Link href="/#chat" className="flex-1"><GlassButton>
          <span className="text-white text-sm font-medium flex items-center justify-center gap-2 w-full">
            <MessageSquare className="w-4 h-4" /> Ask AI
          </span>
        </GlassButton></Link>
      </div>

      {/* Skills dock */}
      <GlassEffect className="rounded-2xl w-full">
        <div className="flex items-center justify-between px-4 py-3">
          {skillIcons.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1 cursor-default">
              <Icon className="w-5 h-5 text-white/35" />
              <span className="text-white/20 text-[9px]">{label}</span>
            </div>
          ))}
        </div>
      </GlassEffect>

      <div className="text-white/15 text-xs font-mono tracking-widest animate-bounce">SCROLL ↓</div>
    </div>
  );
}

/* ─── Export ─────────────────────────────────────────────── */
export function HeroScroll() {
  return (
    <>
      <div className="hidden md:block"><DesktopHero /></div>
      <div className="md:hidden"><MobileHero /></div>
    </>
  );
}
