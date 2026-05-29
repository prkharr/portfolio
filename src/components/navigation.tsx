"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return pathname === href;
}

const glassStyle: React.CSSProperties = {
  backdropFilter: "blur(14px) saturate(1.2)",
  filter: "url(#glass-distortion)",
  isolation: "isolate",
};
const rimStyle: React.CSSProperties = {
  border: "1px solid rgba(255,255,255,0.15)",
  boxShadow:
    "inset 1.5px 1.5px 1px rgba(255,255,255,0.38), inset -1px -1px 1px rgba(255,255,255,0.14)",
};

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ── Desktop nav (md+) ── */}
      <nav
        className="hidden md:flex fixed top-4 left-1/2 -translate-x-1/2 z-50"
        style={{ boxShadow: "0 6px 24px rgba(0,0,0,0.25)" }}
      >
        <div className="relative flex items-center rounded-2xl">
          <div className="absolute inset-0 z-0 rounded-2xl overflow-hidden" style={glassStyle} />
          <div className="absolute inset-0 z-10 rounded-2xl" style={rimStyle} />
          <div className="relative z-30 flex items-center gap-1 px-2 py-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive(pathname, link.href)
                    ? "bg-white/20 text-white"
                    : "text-white/55 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Mobile nav (< md) ── */}
      <nav className="md:hidden fixed top-4 left-4 right-4 z-50">
        {/* Top bar */}
        <div
          className="relative flex items-center justify-between rounded-2xl px-4 py-2.5"
          style={{ boxShadow: "0 6px 24px rgba(0,0,0,0.3)" }}
        >
          <div className="absolute inset-0 z-0 rounded-2xl overflow-hidden" style={glassStyle} />
          <div className="absolute inset-0 z-10 rounded-2xl" style={rimStyle} />
          <span className="relative z-30 text-white/70 text-sm font-semibold tracking-wide">
            Prakhar Pathak
          </span>
          <button
            onClick={() => setOpen((p) => !p)}
            className="relative z-30 w-8 h-8 flex items-center justify-center rounded-lg transition-colors hover:bg-white/10"
          >
            {open ? (
              <X className="w-4 h-4 text-white/70" />
            ) : (
              <Menu className="w-4 h-4 text-white/70" />
            )}
          </button>
        </div>

        {/* Dropdown menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="mt-2 rounded-2xl overflow-hidden"
              style={{
                background: "rgba(6,10,22,0.85)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
              }}
            >
              <div className="p-2">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive(pathname, link.href)
                        ? "bg-white/12 text-white"
                        : "text-white/55 hover:text-white hover:bg-white/8"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
