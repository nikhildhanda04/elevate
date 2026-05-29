"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Platforms", href: "#platforms" },
  { label: "Results", href: "#results" },
  { label: "Process", href: "#process" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={reduce ? false : { y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-8 ${
          scrolled
            ? "my-3 rounded-full border border-line bg-surface/90 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
            : "my-5 border border-transparent py-4"
        }`}
      >
        <a href="#top" className="flex items-center gap-2">
          <Mark />
          <span className="font-display text-2xl font-extrabold tracking-tight text-foreground">
            Elevate
          </span>
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.06, ease: EASE }}
            >
              {l.label}
            </motion.a>
          ))}
        </nav>

        <motion.a
          href="#contact"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-transform duration-200 hover:scale-[1.03]"
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
        >
          Book a free audit
        </motion.a>
      </div>
    </motion.header>
  );
}

function Mark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
      <path d="M13 1.5 24.5 8 13 14.5 1.5 8 13 1.5Z" fill="#525252" />
      <path d="M1.5 8 13 14.5V24.5L1.5 18V8Z" fill="#f5f5f5" />
      <path d="M24.5 8 13 14.5V24.5L24.5 18V8Z" fill="#262626" />
      <circle cx="13" cy="8.2" r="2" fill="var(--color-accent)" />
    </svg>
  );
}
