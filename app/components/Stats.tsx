import { RevealGroup, RevealItem } from "./Reveal";

const stats = [
  { value: "2.4×", label: "more direct bookings", sub: "within the first 90 days" },
  { value: "4.8★", label: "average review rating", sub: "across Google & travel apps" },
  { value: "3×", label: "social media reach", sub: "from consistent content" },
  { value: "12 hrs", label: "saved every week", sub: "managed from one dashboard" },
];

export default function Stats() {
  return (
    <section id="results" className="bg-foreground py-24 text-background sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/50">
            Results
          </p>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.02em] sm:text-5xl">
            Numbers our clients
            <br /> actually feel.
          </h2>
        </div>

        <RevealGroup className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <RevealItem key={s.label}>
              <div className="border-t border-white/15 pt-6">
                <div className="font-display text-6xl font-semibold tracking-tight text-accent">
                  {s.value}
                </div>
                <div className="mt-4 text-lg font-medium text-background">
                  {s.label}
                </div>
                <div className="mt-1 text-sm text-white/55">{s.sub}</div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
