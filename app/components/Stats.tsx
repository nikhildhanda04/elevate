import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const stats = [
  { value: "2.4×", label: "more direct bookings", sub: "within the first 90 days" },
  { value: "4.8★", label: "average review rating", sub: "across Google & travel apps" },
  { value: "3×", label: "social media reach", sub: "from consistent content" },
  { value: "12 hrs", label: "saved every week", sub: "managed from one dashboard" },
];

export default function Stats() {
  return (
    <section id="results" className="border-y border-line bg-surface-2 py-32 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
              Results
            </p>
            <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.02em] text-foreground sm:text-5xl">
              Numbers our clients
              <br /> actually feel.
            </h2>
          </div>
        </Reveal>

        <RevealGroup className="mt-20 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <RevealItem key={s.label}>
              <div className="border-t border-line pt-6">
                <div className="font-display text-6xl font-extrabold tracking-tight text-accent">
                  {s.value}
                </div>
                <div className="mt-4 text-lg font-medium text-foreground">
                  {s.label}
                </div>
                <div className="mt-1 text-sm text-muted">{s.sub}</div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
