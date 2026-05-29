import { GlassEffect } from "@/components/ui/liquid-glass";
import { RainBackground } from "@/components/rain-background";
import { portfolio } from "@/lib/data";
import { GraduationCap, Trophy } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen relative overflow-hidden" style={{ background: "rgb(6, 10, 22)" }}>
      <RainBackground />

      {/* Subtle depth overlays */}
      <div className="fixed inset-0 z-[1] pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/30" />
      <div className="fixed inset-0 z-[1] pointer-events-none bg-gradient-to-r from-black/30 to-transparent" />

      <div className="relative z-10 pt-28 pb-16 px-4 md:px-8 max-w-5xl mx-auto space-y-12">
        {/* Page heading */}
        <div>
          <p className="text-white/30 text-xs font-mono tracking-widest uppercase mb-2">About Me</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white">Prakhar Pathak</h1>
          <div className="mt-4 h-px w-24 bg-gradient-to-r from-blue-400/40 to-transparent" />
        </div>

        {/* Bio */}
        <GlassEffect className="rounded-3xl w-full">
          <p className="text-white/75 text-base md:text-lg leading-relaxed font-light p-8 md:p-10">
            {portfolio.bio}
          </p>
        </GlassEffect>

        {/* Skills */}
        <section>
          <p className="text-white/30 text-xs font-mono tracking-widest uppercase mb-6">
            Skills &amp; Expertise
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolio.skills.map((skillGroup) => (
              <GlassEffect key={skillGroup.category} className="rounded-2xl">
                <div className="p-6">
                  <h3 className="text-white/90 font-semibold text-sm mb-3 tracking-wide">
                    {skillGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg text-xs text-white/60 font-mono"
                        style={{
                          background: "rgba(100,160,255,0.08)",
                          border: "1px solid rgba(100,160,255,0.15)",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassEffect>
            ))}
          </div>
        </section>

        {/* Education + Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education */}
          <section>
            <p className="text-white/30 text-xs font-mono tracking-widest uppercase mb-6 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Education
            </p>
            <div className="space-y-4">
              {portfolio.education.map((edu) => (
                <GlassEffect key={edu.institution} className="rounded-2xl">
                  <div className="p-6 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/15 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 text-blue-300/60" />
                    </div>
                    <div>
                      <p className="text-white/90 font-semibold text-sm">{edu.degree}</p>
                      <p className="text-white/50 text-xs mt-0.5">{edu.field}</p>
                      <p className="text-white/70 text-sm mt-1">{edu.institution}</p>
                      <p className="text-white/35 text-xs font-mono mt-1">{edu.period}</p>
                      {edu.current && (
                        <span className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/20 text-emerald-300 text-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Ongoing
                        </span>
                      )}
                    </div>
                  </div>
                </GlassEffect>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section>
            <p className="text-white/30 text-xs font-mono tracking-widest uppercase mb-6 flex items-center gap-2">
              <Trophy className="w-4 h-4" /> Achievements
            </p>
            <div className="space-y-4">
              {portfolio.achievements.map((a) => (
                <GlassEffect key={a.title} className="rounded-2xl">
                  <div className="p-6 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/15 flex items-center justify-center shrink-0">
                      <Trophy className="w-5 h-5 text-amber-300/60" />
                    </div>
                    <div>
                      <p className="text-white/90 font-semibold text-sm">{a.title}</p>
                      <p className="text-white/45 text-xs mt-1 leading-relaxed">{a.detail}</p>
                    </div>
                  </div>
                </GlassEffect>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
