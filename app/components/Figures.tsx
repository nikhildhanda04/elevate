import type { ReactNode } from "react";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const ACCENT = "#facc15";
const LINE = "#262626";
const NODE = "#0c0c0c";
const NODE_STROKE = "#4a4a4a";
const NS = "non-scaling-stroke";
const glow = { filter: "drop-shadow(0 0 6px rgba(250,204,21,0.55))" };

function Figure({
  fig,
  title,
  desc,
  children,
}: {
  fig: string;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-accent/40">
      <div className="relative aspect-[4/3] overflow-hidden">
        <span className="absolute left-4 top-4 z-10 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Fig. {fig}
        </span>
        {children}
      </div>
      <div className="border-t border-line px-5 py-4">
        <h3 className="font-display text-base font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{desc}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------- Fig 0.2 — Reach (radar) */
function FigReach() {
  const cx = 200;
  const cy = 150;
  const nodes: Array<[number, number, boolean]> = [
    [305, 92, false],
    [96, 118, false],
    [300, 196, true],
    [132, 212, false],
    [208, 34, false],
  ];
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="reachGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.22" />
          <stop offset="55%" stopColor={ACCENT} stopOpacity="0.04" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="20" y="0" width="360" height="300" fill="url(#reachGlow)" />
      {/* crosshair guides */}
      <line x1={cx} y1="20" x2={cx} y2="280" stroke={LINE} strokeWidth="1" opacity="0.5" vectorEffect={NS} />
      <line x1="40" y1={cy} x2="360" y2={cy} stroke={LINE} strokeWidth="1" opacity="0.5" vectorEffect={NS} />
      {/* rings */}
      {[150, 112, 74, 38].map((r) => (
        <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke={LINE} strokeWidth="1" vectorEffect={NS} />
      ))}
      {/* broadcast lines + nodes */}
      {nodes.map(([x, y, accent], i) => (
        <g key={i}>
          <line x1={cx} y1={cy} x2={x} y2={y} stroke={LINE} strokeWidth="1" vectorEffect={NS} />
          {accent ? (
            <circle cx={x} cy={y} r="4.5" fill={ACCENT} style={glow} />
          ) : (
            <circle cx={x} cy={y} r="4" fill={NODE} stroke={NODE_STROKE} strokeWidth="1.2" vectorEffect={NS} />
          )}
        </g>
      ))}
      {/* expanding broadcast ring */}
      <circle cx={cx} cy={cy} r="38" fill="none" stroke={ACCENT} strokeWidth="1.4" className="iso-ring" vectorEffect={NS} />
      {/* core */}
      <circle cx={cx} cy={cy} r="6" fill={ACCENT} className="iso-pulse" style={glow} />
    </svg>
  );
}

/* --------------------------------------------- Fig 0.3 — Pipeline (network) */
function FigPipeline() {
  const hub: [number, number] = [322, 150];
  const src: Array<[number, number]> = [
    [64, 86],
    [56, 168],
    [92, 238],
  ];
  const mid: Array<[number, number]> = [
    [186, 128],
    [196, 214],
  ];
  const edges: Array<[[number, number], [number, number]]> = [
    [src[0], mid[0]],
    [src[1], mid[0]],
    [src[1], mid[1]],
    [src[2], mid[1]],
  ];
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="pipeGlow" cx="80%" cy="50%" r="55%">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.2" />
          <stop offset="60%" stopColor={ACCENT} stopOpacity="0.03" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="400" height="300" fill="url(#pipeGlow)" />
      {/* faint grid */}
      {[60, 150, 240].map((y) => (
        <line key={y} x1="30" y1={y} x2="370" y2={y} stroke={LINE} strokeWidth="1" opacity="0.4" vectorEffect={NS} />
      ))}
      {/* edges */}
      {edges.map(([a, b], i) => (
        <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={LINE} strokeWidth="1.2" vectorEffect={NS} />
      ))}
      {/* traced edges into hub (accent) */}
      <path d={`M${mid[0][0]} ${mid[0][1]} L${hub[0]} ${hub[1]}`} fill="none" stroke={ACCENT} strokeWidth="1.6" className="iso-trace" vectorEffect={NS} style={glow} />
      <path d={`M${mid[1][0]} ${mid[1][1]} L${hub[0]} ${hub[1]}`} fill="none" stroke={ACCENT} strokeWidth="1.6" className="iso-trace" vectorEffect={NS} style={glow} />
      {/* source + mid nodes */}
      {[...src, ...mid].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.5" fill={NODE} stroke={NODE_STROKE} strokeWidth="1.2" vectorEffect={NS} />
      ))}
      {/* hub */}
      <circle cx={hub[0]} cy={hub[1]} r="20" fill="none" stroke={ACCENT} strokeWidth="1.4" className="iso-ring" vectorEffect={NS} />
      <circle cx={hub[0]} cy={hub[1]} r="7" fill={ACCENT} className="iso-pulse" style={glow} />
    </svg>
  );
}

/* ------------------------------------------------- Fig 0.4 — Growth (chart) */
function FigGrowth() {
  const pts = "50,238 110,206 160,222 220,160 280,176 344,86";
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="growthArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.22" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* grid */}
      {[80, 130, 180, 230].map((y) => (
        <line key={y} x1="40" y1={y} x2="360" y2={y} stroke={LINE} strokeWidth="1" opacity="0.45" vectorEffect={NS} />
      ))}
      <line x1="50" y1="250" x2="350" y2="250" stroke={LINE} strokeWidth="1" vectorEffect={NS} />
      {/* area */}
      <polygon points={`50,260 ${pts} 344,260`} fill="url(#growthArea)" />
      {/* line */}
      <polyline points={pts} fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={glow} />
      {/* endpoint */}
      <circle cx="344" cy="86" r="16" fill="none" stroke={ACCENT} strokeWidth="1.4" className="iso-ring" vectorEffect={NS} />
      <circle cx="344" cy="86" r="5" fill={ACCENT} className="iso-pulse" style={glow} />
    </svg>
  );
}

export default function Figures() {
  return (
    <section
      id="figures"
      className="relative overflow-hidden border-y border-line py-24 sm:py-32"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-accent/[0.04] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Under the hood
          </p>
          <h2 className="mt-6 max-w-2xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.02em] text-foreground sm:text-5xl">
            Built like infrastructure for your growth.
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <RevealItem>
            <Figure
              fig="0.2"
              title="Reach"
              desc="Broadcast across every platform travellers actually use."
            >
              <FigReach />
            </Figure>
          </RevealItem>
          <RevealItem>
            <Figure
              fig="0.3"
              title="Pipeline"
              desc="Every channel feeds into one connected system."
            >
              <FigPipeline />
            </Figure>
          </RevealItem>
          <RevealItem>
            <Figure
              fig="0.4"
              title="Growth"
              desc="Attention compounds into steady, direct bookings."
            >
              <FigGrowth />
            </Figure>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
