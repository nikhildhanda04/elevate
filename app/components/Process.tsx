"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Reveal } from "./Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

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
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.35"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="mx-auto max-w-7xl px-5 py-36 sm:px-8 sm:py-44"
    >
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
          How it works
        </p>
        <h2 className="mt-6 max-w-2xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.02em] text-foreground sm:text-5xl">
          A clear path from invisible to fully booked.
        </h2>
      </Reveal>

      <div className="relative mt-24 md:mt-32">
        {/* scroll-driven progress rail */}
        <div
          className="absolute bottom-0 left-[1.35rem] top-0 hidden w-px bg-line md:block"
          aria-hidden
        >
          <motion.div
            className="h-full w-full origin-top bg-accent"
            style={reduce ? { scaleY: 1 } : { scaleY: lineScale }}
          />
        </div>

        <ol className="relative space-y-0">
          {steps.map((step, i) => (
            <ProcessStep key={step.no} step={step} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
}) {
  const reduce = useReducedMotion();

  return (
    <li className="relative border-t border-line py-16 first:border-t-0 first:pt-0 md:py-24">
      <motion.div
        className="grid gap-6 md:grid-cols-[5.5rem_1fr] md:gap-12 lg:grid-cols-[7rem_1fr]"
        initial={reduce ? false : { opacity: 0, x: -28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "0px 0px -18% 0px" }}
        transition={{ duration: 0.75, delay: index * 0.06, ease: EASE }}
      >
        {/* step marker */}
        <div className="flex items-start gap-4 md:block">
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center md:absolute md:left-0 md:top-0">
            <span className="absolute inset-0 rounded-full border border-line bg-background md:bg-surface" />
            <span className="relative font-display text-sm font-semibold tabular-nums text-accent">
              {step.no}
            </span>
          </span>
          <span className="font-display text-5xl font-semibold leading-none tracking-tight text-foreground/10 sm:text-6xl md:hidden">
            {step.no}
          </span>
        </div>

        <div className="md:pl-4">
          <motion.h3
            className="font-display text-2xl font-extrabold tracking-[-0.02em] text-foreground sm:text-3xl"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
          >
            {step.title}
          </motion.h3>
          <motion.p
            className="mt-4 max-w-xl text-lg leading-relaxed text-muted"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
          >
            {step.body}
          </motion.p>
          <motion.div
            className="mt-6 h-px max-w-md bg-gradient-to-r from-accent/80 to-transparent"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            style={{ originX: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            aria-hidden
          />
        </div>
      </motion.div>
    </li>
  );
}
