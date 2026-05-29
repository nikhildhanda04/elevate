import { Reveal } from "./Reveal";

const platforms = [
  "Google Business",
  "Google Maps",
  "MakeMyTrip",
  "Booking.com",
  "TripAdvisor",
  "Instagram",
  "Facebook",
  "Zomato",
  "Goibibo",
  "Agoda",
];

export default function PlatformStrip() {
  return (
    <section id="platforms" className="border-y border-line bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="text-center text-sm font-medium uppercase tracking-[0.18em] text-muted">
            Your business, live on every platform that matters
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.08} y={20}>
        <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-12 pr-12">
          {[...platforms, ...platforms].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap font-display text-2xl font-extrabold text-muted transition-colors hover:text-accent"
            >
              {name}
            </span>
          ))}
        </div>
        </div>
      </Reveal>
    </section>
  );
}
