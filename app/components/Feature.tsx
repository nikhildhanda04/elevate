import type { ReactNode } from "react";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

export type FeatureProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  body: string;
  bullets: string[];
  scene: ReactNode;
  reverse?: boolean;
};

export default function Feature({
  index,
  eyebrow,
  title,
  body,
  bullets,
  scene,
  reverse = false,
}: FeatureProps) {
  return (
    <div className="grid items-center gap-14 py-28 md:grid-cols-2 md:gap-20 md:py-40">
      {/* copy */}
      <Reveal
        x={reverse ? 40 : -40}
        className={reverse ? "md:order-2" : "md:order-1"}
      >
        <div className="flex items-center gap-3 text-sm font-medium text-accent">
          <span className="tabular-nums text-muted">{index}</span>
          <span className="h-px w-8 bg-line" />
          {eyebrow}
        </div>
        <h2 className="mt-6 max-w-md font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.02em] text-foreground sm:text-5xl">
          {title}
        </h2>
        <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
          {body}
        </p>
        <RevealGroup className="mt-9 space-y-4">
          {bullets.map((b) => (
            <RevealItem key={b}>
              <div className="flex items-start gap-3 text-foreground">
                <Check />
                <span className="text-[15px] leading-snug">{b}</span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Reveal>

      {/* scene */}
      <Reveal
        x={reverse ? -40 : 40}
        delay={0.05}
        className={reverse ? "md:order-1" : "md:order-2"}
      >
        <div className="relative overflow-hidden rounded-card border border-line bg-surface-2 p-6 sm:p-10">
          <div className="pointer-events-none absolute inset-0 bg-dotgrid opacity-50" />
          <div className="relative">{scene}</div>
        </div>
      </Reveal>
    </div>
  );
}

function Check() {
  return (
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft">
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden>
        <path
          d="M2.5 6.2 4.8 8.5 9.5 3.5"
          stroke="var(--color-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
