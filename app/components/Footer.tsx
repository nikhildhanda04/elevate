"use client";

import { Reveal, RevealItem } from "./Reveal";

const columns = [
  {
    heading: "Services",
    links: ["Google presence", "Travel platforms", "Social media", "Websites", "Dashboard"],
  },
  {
    heading: "Company",
    links: ["About", "Work", "Process", "Careers"],
  },
  {
    heading: "Connect",
    links: ["Instagram", "LinkedIn", "X / Twitter", "hello@elevate.studio"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-16">
          <Reveal>
            <div>
              <div className="flex items-center gap-2">
                <svg width="24" height="24" viewBox="0 0 26 26" fill="none" aria-hidden>
                  <path d="M13 1.5 24.5 8 13 14.5 1.5 8 13 1.5Z" fill="#525252" />
                  <path d="M1.5 8 13 14.5V24.5L1.5 18V8Z" fill="#f5f5f5" />
                  <path d="M24.5 8 13 14.5V24.5L24.5 18V8Z" fill="#262626" />
                  <circle cx="13" cy="8.2" r="2" fill="var(--color-accent)" />
                </svg>
                <span className="font-display text-xl font-extrabold tracking-tight text-foreground">
                  Elevate
                </span>
              </div>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
                Digital growth for local business. Get found, get booked, and
                manage it all from one place.
              </p>
            </div>
          </Reveal>

          {columns.map((col, i) => (
            <Reveal key={col.heading} delay={0.06 * (i + 1)} y={20}>
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  {col.heading}
                </h4>
                <ul className="mt-5 space-y-3.5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-muted transition-colors hover:text-accent"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-10 text-sm text-muted sm:mt-20 sm:flex-row sm:items-center sm:pt-12">
            <p>© {new Date().getFullYear()} Elevate Studio. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="transition-colors hover:text-foreground">
                Privacy
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                Terms
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
