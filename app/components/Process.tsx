import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const steps = [
  {
    no: "01",
    title: "Audit & strategy",
    body: "We map where you show up today, study your market, and build a clear growth plan.",
  },
  {
    no: "02",
    title: "Build & list",
    body: "Profiles, listings, social, and a booking-ready website — set up and optimised end to end.",
  },
  {
    no: "03",
    title: "Launch",
    body: "You go live everywhere at once, with consistent branding, photography, and messaging.",
  },
  {
    no: "04",
    title: "Grow & manage",
    body: "We run content, reviews, and campaigns — and report everything from one dashboard.",
  },
];

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
          How it works
        </p>
        <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.02em] text-foreground sm:text-5xl">
          A clear path from invisible to fully booked.
        </h2>
      </Reveal>

      <RevealGroup className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <RevealItem key={s.no}>
            <div className="group h-full rounded-card border border-line bg-surface p-7 transition-colors hover:border-accent">
              <div className="font-display text-2xl font-semibold text-accent">
                {s.no}
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {s.body}
              </p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
