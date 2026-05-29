"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Platforms", href: "#platforms" },
  { label: "Results", href: "#results" },
  { label: "Process", href: "#process" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-8 ${
          scrolled
            ? "my-3 rounded-full border border-line bg-surface/80 py-3 shadow-[0_8px_30px_rgba(18,17,16,0.06)] backdrop-blur-md"
            : "my-4 border border-transparent py-4"
        }`}
      >
        <a href="#top" className="flex items-center gap-2">
          <Mark />
          <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Elevate
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform duration-200 hover:scale-[1.03]"
        >
          Book a free audit
        </a>
      </div>
    </header>
  );
}

function Mark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
      <path d="M13 1.5 24.5 8 13 14.5 1.5 8 13 1.5Z" fill="#2a2a2a" />
      <path d="M1.5 8 13 14.5V24.5L1.5 18V8Z" fill="#111111" />
      <path d="M24.5 8 13 14.5V24.5L24.5 18V8Z" fill="#d9d9d9" />
      <circle cx="13" cy="8.2" r="2" fill="var(--color-accent)" />
    </svg>
  );
}
