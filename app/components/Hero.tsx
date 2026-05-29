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
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40"
    >
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-dotgrid opacity-60 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000,transparent)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-12%] -z-0 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-accent/[0.05] blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* text */}
        <motion.div
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="show"
          className="flex flex-col items-start text-left"
        >
          <motion.h1
            variants={item}
            className="font-display text-5xl font-semibold leading-[0.98] tracking-[-0.03em] text-foreground sm:text-6xl md:text-7xl"
          >
            Get discovered{" "}
            <span className="text-accent">everywhere</span> your customers look.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted"
          >
            Elevate puts hotels, cafés, and local brands on Google, travel
            platforms, and social — then runs it all from one dashboard. More
            visibility, more bookings, less busywork.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-[0_10px_40px_rgba(250,204,21,0.22)] transition-transform duration-200 hover:scale-[1.03]"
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
            className="mt-9 flex items-center gap-3 text-sm text-muted"
          >
            <div className="flex -space-x-2">
              {["#facc15", "#ca8a04", "#525252", "#262626"].map((c) => (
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
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.25 }}
          className="relative"
        >
          <HeroScene />
        </motion.div>
      </div>
    </section>
  );
}
