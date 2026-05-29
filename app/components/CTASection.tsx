import { Reveal, RevealGroup, RevealItem } from "./Reveal";

export default function CTASection() {
  return (
    <section id="contact" className="px-5 py-32 sm:px-8 sm:py-44">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-24 text-center sm:px-12 sm:py-28">
          <div className="pointer-events-none absolute inset-0 bg-dotgrid opacity-40" />
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[680px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />

          <RevealGroup className="relative">
            <RevealItem>
            <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-xs font-medium tracking-wide text-muted">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Now onboarding new businesses
            </span>
            </RevealItem>

            <RevealItem>
            <h2 className="mx-auto mt-8 max-w-3xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.02em] text-foreground sm:text-6xl">
              Ready to elevate your business?
            </h2>
            </RevealItem>
            <RevealItem>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
              Book a free growth audit. We&apos;ll show you exactly where
              you&apos;re losing customers online — and how to win them back.
            </p>
            </RevealItem>

            <RevealItem>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:hello@elevate.studio"
                className="rounded-full bg-accent px-8 py-4 text-sm font-semibold text-accent-foreground shadow-[0_10px_40px_rgba(250,204,21,0.2)] transition-transform duration-200 hover:scale-[1.03]"
              >
                Book a free growth audit
              </a>
              <a
                href="mailto:hello@elevate.studio"
                className="rounded-full border border-line px-8 py-4 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Talk to us
              </a>
            </div>
            </RevealItem>
            <RevealItem>
            <p className="mt-8 text-sm text-muted">
              No commitment · Response within 24 hours
            </p>
            </RevealItem>
          </RevealGroup>
        </div>
      </Reveal>
    </section>
  );
}
