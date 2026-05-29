import { Reveal } from "./Reveal";

export default function CTASection() {
  return (
    <section id="contact" className="px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-foreground px-6 py-20 text-center sm:px-12">
          {/* faint technical grid + soft radial depth */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[680px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium tracking-wide text-white/70">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Now onboarding new businesses
            </span>

            <h2 className="mx-auto mt-7 max-w-3xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.02em] text-background sm:text-6xl">
              Ready to elevate your business?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/65">
              Book a free growth audit. We&apos;ll show you exactly where
              you&apos;re losing customers online — and how to win them back.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="mailto:hello@elevate.studio"
                className="rounded-full bg-background px-8 py-4 text-sm font-semibold text-foreground transition-transform duration-200 hover:scale-[1.03]"
              >
                Book a free growth audit
              </a>
              <a
                href="mailto:hello@elevate.studio"
                className="rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Talk to us
              </a>
            </div>
            <p className="mt-6 text-sm text-white/45">
              No commitment · Response within 24 hours
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
