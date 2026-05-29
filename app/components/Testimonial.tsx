import { Reveal, RevealGroup, RevealItem } from "./Reveal";

export default function Testimonial() {
  return (
    <section className="bg-surface-2 py-36 sm:py-44">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <RevealGroup className="flex justify-center gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <RevealItem key={i}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                <path
                  d="M12 2 14.9 8.6 22 9.3 16.7 14 18.2 21 12 17.3 5.8 21 7.3 14 2 9.3 9.1 8.6Z"
                  fill="var(--color-accent)"
                />
              </svg>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal delay={0.05}>
          <blockquote className="mt-10 font-display text-2xl font-extrabold leading-[1.25] tracking-[-0.02em] text-foreground sm:text-4xl">
            “Within three months our weekends were fully booked and direct
            reservations doubled. For the first time, our online presence
            actually looks like the place we built.”
          </blockquote>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-9 flex items-center justify-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground font-display text-lg font-semibold text-background">
              M
            </span>
            <div className="text-left">
              <div className="font-medium text-foreground">Maya Rao</div>
              <div className="text-sm text-muted">Owner, The Cedar House — Manali</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
