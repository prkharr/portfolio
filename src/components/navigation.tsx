"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
  { href: "/chat", label: "Chat AI" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <div
        className="relative flex items-center rounded-2xl"
        style={{
          boxShadow: "0 6px 24px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255,255,255,0.1)",
        }}
      >
        {/* Glass layers */}
        <div
          className="absolute inset-0 z-0 rounded-2xl overflow-hidden"
          style={{
            backdropFilter: "blur(14px) saturate(1.2)",
            filter: "url(#glass-distortion)",
            isolation: "isolate",
          }}
        />
        <div
          className="absolute inset-0 z-10 rounded-2xl"
          style={{
            border: "1px solid rgba(255,255,255,0.16)",
            boxShadow:
              "inset 1.5px 1.5px 1px rgba(255,255,255,0.4), inset -1px -1px 1px rgba(255,255,255,0.15)",
          }}
        />

        {/* Links */}
        <div className="relative z-30 flex items-center gap-1 px-2 py-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                pathname === link.href
                  ? "bg-white/20 text-white shadow-inner"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
