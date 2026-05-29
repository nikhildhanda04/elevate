"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { HeroScene } from "./iso/Scenes";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden px-5 pb-12 pt-32 sm:px-8 sm:pt-40"
    >
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-dotgrid opacity-60 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000,transparent)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-12%] -z-0 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-accent/[0.05] blur-[120px]" />

      <motion.div
        variants={container}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="relative mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <motion.span
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-medium tracking-wide text-muted"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Digital growth for local business
        </motion.span>

        <motion.h1
          variants={item}
          className="mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.03em] text-foreground sm:text-6xl md:text-7xl"
        >
          Get discovered{" "}
          <span className="text-accent">everywhere</span>
          <br className="hidden sm:block" /> your customers look.
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-2xl text-lg leading-relaxed text-muted"
        >
          Elevate puts hotels, cafés, and local brands on Google, travel
          platforms, and social — then runs it all from one dashboard. More
          visibility, more bookings, less busywork.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#contact"
            className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(27,54,255,0.28)] transition-transform duration-200 hover:scale-[1.03]"
          >
            Book a free growth audit
          </a>
          <a
            href="#services"
            className="rounded-full border border-line bg-surface px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground"
          >
            See how it works
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-7 flex items-center gap-3 text-sm text-muted"
        >
          <div className="flex -space-x-2">
            {["#111111", "#2a2a2a", "#6f6f6f", "#d9d9d9"].map((c) => (
              <span
                key={c}
                className="h-7 w-7 rounded-full border-2 border-background"
                style={{ background: c }}
              />
            ))}
          </div>
          Trusted by 120+ local businesses
        </motion.div>
      </motion.div>

      {/* isometric command-centre with parallax */}
      <motion.div
        style={reduce ? undefined : { y: sceneY, scale: sceneScale }}
        className="relative mx-auto mt-14 max-w-5xl"
      >
        <HeroScene />
      </motion.div>
    </section>
  );
}
