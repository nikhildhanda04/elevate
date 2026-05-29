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
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 26 26" fill="none" aria-hidden>
                <path d="M13 1.5 24.5 8 13 14.5 1.5 8 13 1.5Z" fill="#2a2a2a" />
                <path d="M1.5 8 13 14.5V24.5L1.5 18V8Z" fill="#111111" />
                <path d="M24.5 8 13 14.5V24.5L24.5 18V8Z" fill="#d9d9d9" />
                <circle cx="13" cy="8.2" r="2" fill="var(--color-accent)" />
              </svg>
              <span className="font-display text-xl font-semibold text-foreground">
                Elevate
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Digital growth for local business. Get found, get booked, and
              manage it all from one place.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-sm font-semibold text-foreground">
                {col.heading}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center">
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
      </div>
    </footer>
  );
}
