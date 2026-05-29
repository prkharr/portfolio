"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassEffect } from "@/components/ui/liquid-glass";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  ArrowUpIcon, Briefcase, GraduationCap, Lightbulb,
  Trophy, Code2, Brain, RotateCcw, Bot,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
}

const QUICK_QUESTIONS = [
  { icon: Briefcase,     label: "Current Role",  q: "What is Prakhar's current role and key responsibilities at IQVIA?" },
  { icon: Code2,         label: "Tech Skills",   q: "What are Prakhar's main technical skills and programming languages?" },
  { icon: Briefcase,     label: "Experience",    q: "Tell me about Prakhar's full work experience at IQVIA." },
  { icon: GraduationCap, label: "Education",     q: "What is Prakhar's educational background?" },
  { icon: Trophy,        label: "Achievements",  q: "What are Prakhar's key achievements and awards?" },
  { icon: Brain,         label: "AI Projects",   q: "What AI and machine learning projects has Prakhar worked on?" },
  { icon: Lightbulb,     label: "Strengths",     q: "What makes Prakhar stand out as a professional?" },
];

function useAutoResize(minH = 52, maxH = 160) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const adjust = useCallback(
    (reset?: boolean) => {
      const el = ref.current;
      if (!el) return;
      if (reset) { el.style.height = `${minH}px`; return; }
      el.style.height = `${minH}px`;
      el.style.height = `${Math.min(el.scrollHeight, maxH)}px`;
    },
    [minH, maxH]
  );
  return { ref, adjust };
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-blue-300/60"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.18 }}
        />
      ))}
    </div>
  );
}

interface ChatSectionProps {
  id?: string;
}

export function ChatSection({ id }: ChatSectionProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const { ref: textareaRef, adjust } = useAutoResize();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages]);

  const send = useCallback(
    async (text?: string) => {
      const content = (text ?? input).trim();
      if (!content || loading) return;

      const userMsg: Message = { id: `u-${Date.now()}`, role: "user", content };
      const aiId = `a-${Date.now() + 1}`;
      const aiMsg: Message = { id: aiId, role: "assistant", content: "", streaming: true };

      setMessages((prev) => [...prev, userMsg, aiMsg]);
      setInput("");
      adjust(true);
      setLoading(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [...messages, userMsg].map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        if (!res.ok || !res.body) throw new Error("Bad response");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let full = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          full += decoder.decode(value, { stream: true });
          setMessages((prev) =>
            prev.map((m) => (m.id === aiId ? { ...m, content: full } : m))
          );
        }

        setMessages((prev) =>
          prev.map((m) => (m.id === aiId ? { ...m, streaming: false } : m))
        );
      } catch {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiId
              ? { ...m, content: "Sorry, I couldn't reach the AI. Please check that GOOGLE_AI_API_KEY is set and try again.", streaming: false }
              : m
          )
        );
      } finally {
        setLoading(false);
      }
    },
    [input, loading, messages, adjust]
  );

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const isEmpty = messages.length === 0;

  return (
    <section
      id={id}
      className="relative flex flex-col"
      style={{ background: "rgb(6,10,22)", height: "100svh" }}
    >
      {/* Subtle top separator glow */}
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(59,130,246,0.3), transparent)" }} />

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(30,60,180,0.08) 0%, transparent 70%)" }} />

      {/* Header */}
      <div className="relative z-10 pt-16 pb-4 px-4 text-center shrink-0">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
          style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
          <Bot className="w-3.5 h-3.5 text-blue-300/70" />
          <span className="text-blue-300/70 text-xs font-mono tracking-widest uppercase">Portfolio AI</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">Ask Prakhar</h2>
        <p className="text-white/35 text-sm mt-2">
          Ask anything about his background, skills, or experience
        </p>
      </div>

      {/* Messages area — fills remaining space, internally scrollable, anchored to bottom */}
      <div
        ref={messagesRef}
        className="relative z-10 flex-1 overflow-y-auto px-4 max-w-3xl w-full mx-auto min-h-0 flex flex-col"
      >
        {isEmpty ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center flex-1 py-10 gap-3"
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
              <Bot className="w-8 h-8 text-blue-300/60" />
            </div>
            <p className="text-white/40 text-sm text-center max-w-xs leading-relaxed">
              Hi! I know everything about Prakhar&apos;s professional background.
              Pick a question below or type your own.
            </p>
          </motion.div>
        ) : (
          <div className="mt-auto space-y-4 py-4">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}
                >
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mr-2 mt-1"
                      style={{ background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.2)" }}>
                      <Bot className="w-3.5 h-3.5 text-blue-300/70" />
                    </div>
                  )}
                  <GlassEffect
                    className={cn(
                      "rounded-2xl max-w-[80%]",
                      msg.role === "user" && "rounded-tr-sm"
                    )}
                    style={msg.role === "user"
                      ? { boxShadow: "0 0 0 1px rgba(59,130,246,0.2), 0 4px 12px rgba(0,0,0,0.3)" }
                      : undefined
                    }
                  >
                    {msg.streaming && !msg.content ? (
                      <TypingIndicator />
                    ) : (
                      <div className="px-4 py-3">
                        <p className={cn(
                          "text-sm leading-relaxed whitespace-pre-wrap",
                          msg.role === "user" ? "text-white/90" : "text-white/75"
                        )}>
                          {msg.content}
                          {msg.streaming && (
                            <motion.span
                              className="inline-block w-0.5 h-3.5 bg-blue-300/60 ml-0.5 align-text-bottom"
                              animate={{ opacity: [1, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity }}
                            />
                          )}
                        </p>
                      </div>
                    )}
                  </GlassEffect>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="relative z-10 px-4 pb-6 pt-3 max-w-3xl w-full mx-auto shrink-0">
        {isEmpty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2 justify-center mb-4"
          >
            {QUICK_QUESTIONS.map(({ icon: Icon, label, q }) => (
              <button
                key={label}
                onClick={() => send(q)}
                disabled={loading}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-white/55 transition-all duration-300 hover:text-white disabled:opacity-40"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <Icon className="w-3 h-3" />
                {label}
              </button>
            ))}
          </motion.div>
        )}

        <GlassEffect className="rounded-2xl">
          <div className="relative">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => { setInput(e.target.value); adjust(); }}
              onKeyDown={handleKey}
              placeholder="Ask about Prakhar's background, skills, or experience…"
              disabled={loading}
              className={cn(
                "w-full px-4 pt-3.5 pb-12 resize-none border-none bg-transparent",
                "text-white/80 text-sm placeholder:text-white/20",
                "focus-visible:ring-0 focus-visible:ring-offset-0",
                "min-h-[52px] disabled:opacity-60"
              )}
              style={{ overflow: "hidden" }}
            />
            <div className="absolute bottom-0 inset-x-0 flex items-center justify-between px-3 pb-3">
              {!isEmpty && (
                <button
                  onClick={() => setMessages([])}
                  className="flex items-center gap-1 text-white/25 hover:text-white/60 text-xs transition-colors"
                >
                  <RotateCcw className="w-3 h-3" /> New chat
                </button>
              )}
              <div className="ml-auto">
                <button
                  onClick={() => send()}
                  disabled={!input.trim() || loading}
                  className={cn(
                    "w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300",
                    input.trim() && !loading
                      ? "bg-blue-500/70 text-white hover:bg-blue-400/80"
                      : "bg-white/5 text-white/20 cursor-not-allowed"
                  )}
                >
                  <ArrowUpIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </GlassEffect>

        <p className="text-center text-white/15 text-xs mt-3 font-mono">
          Powered by Google Gemini · Prakhar&apos;s Portfolio AI
        </p>
      </div>
    </section>
  );
}
