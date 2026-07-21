"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/config";
import Logo from "@/components/Logo";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
          <Logo className="w-9 h-9" />
          <span className="font-display text-2xl tracking-wide uppercase">
            {SITE.name}
            <span className="text-signal">.</span>
            {SITE.nameAccent}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-400 tracking-wide">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact#audit"
          className="hidden md:inline-block bg-white text-black px-5 py-2.5 text-sm font-bold hover:bg-signal transition-colors"
        >
          Book a Growth Audit
        </Link>

        <button
          type="button"
          className="md:hidden text-white"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-ink px-6 py-6 flex flex-col gap-5 text-sm font-semibold text-gray-300">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="hover:text-white transition-colors">
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact#audit"
            onClick={() => setOpen(false)}
            className="bg-signal text-black px-5 py-3 text-center font-bold"
          >
            Book a Growth Audit
          </Link>
        </div>
      )}
    </header>
  );
}
