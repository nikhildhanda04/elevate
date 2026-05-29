import { Reveal } from "./Reveal";

export default function Statement() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-28 text-center sm:px-8 sm:py-36">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
          The opportunity
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mx-auto mt-6 max-w-4xl font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-5xl">
          Most customers decide before they ever call. We make sure your
          business is the one they{" "}
          <span className="text-accent">find, trust, and book.</span>
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
          Search, maps, reviews, social feeds, travel apps — your next guest is
          already there. Elevate makes you present and convincing across all of
          it, so attention turns into bookings.
        </p>
      </Reveal>
    </section>
  );
}
