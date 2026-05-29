import { GlassEffect, GlassButton } from "@/components/ui/liquid-glass";
import { RainBackground } from "@/components/rain-background";
import { portfolio } from "@/lib/data";
import { Mail, Phone, ExternalLink, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <main
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "rgb(6, 10, 22)" }}
    >
      <RainBackground />

      {/* Depth overlays */}
      <div className="fixed inset-0 z-[1] pointer-events-none bg-gradient-to-br from-black/50 via-transparent to-black/40" />

      <div className="relative z-10 pt-24 pb-16 px-4 w-full max-w-2xl mx-auto flex flex-col items-center gap-6">
        {/* Heading */}
        <div className="text-center">
          <p className="text-white/30 text-xs font-mono tracking-widest uppercase mb-2">
            Let&apos;s Connect
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white">Contact</h1>
          <div className="mt-4 h-px w-16 mx-auto bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
        </div>

        {/* Main card */}
        <GlassEffect className="rounded-3xl w-full">
          <div className="p-8 md:p-10 space-y-4">
            <p className="text-white/50 text-sm leading-relaxed text-center mb-6">
              Open to collaborations in AI/ML, data engineering, and life sciences analytics.
            </p>

            {/* Email */}
            <a
              href={`mailto:${portfolio.email}`}
              className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group"
              style={{ border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/15 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-blue-300/70" />
              </div>
              <div className="flex-1">
                <p className="text-white/30 text-xs uppercase tracking-wider font-mono">Email</p>
                <p className="text-white/85 text-sm font-medium mt-0.5">{portfolio.email}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-white/15 group-hover:text-white/50 transition-colors" />
            </a>

            {/* Phone */}
            <a
              href={`tel:${portfolio.phone}`}
              className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group"
              style={{ border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-400/15 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-emerald-300/70" />
              </div>
              <div className="flex-1">
                <p className="text-white/30 text-xs uppercase tracking-wider font-mono">Phone</p>
                <p className="text-white/85 text-sm font-medium mt-0.5">{portfolio.phone}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-white/15 group-hover:text-white/50 transition-colors" />
            </a>

            {/* LinkedIn */}
            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group"
              style={{ border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/15 flex items-center justify-center shrink-0 text-sky-300/70 font-bold text-sm tracking-tight">
                in
              </div>
              <div className="flex-1">
                <p className="text-white/30 text-xs uppercase tracking-wider font-mono">LinkedIn</p>
                <p className="text-white/85 text-sm font-medium mt-0.5">Prakhar Pathak</p>
              </div>
              <ExternalLink className="w-4 h-4 text-white/15 group-hover:text-white/50 transition-colors" />
            </a>

            {/* Location */}
            <div
              className="flex items-center gap-4 p-4 rounded-2xl"
              style={{ border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-400/15 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-rose-300/70" />
              </div>
              <div className="flex-1">
                <p className="text-white/30 text-xs uppercase tracking-wider font-mono">Location</p>
                <p className="text-white/85 text-sm font-medium mt-0.5">{portfolio.location}</p>
              </div>
            </div>
          </div>
        </GlassEffect>

        {/* CTA */}
        <GlassButton href={`mailto:${portfolio.email}`}>
          <span className="text-white text-sm font-medium flex items-center gap-2">
            <Send className="w-4 h-4" /> Send an Email
          </span>
        </GlassButton>
      </div>
    </main>
  );
}
