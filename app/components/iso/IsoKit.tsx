import type { CSSProperties, ReactNode } from "react";

// Isometric (2:1 dimetric) projection. World axes: +u right-back, +v left-back,
// +z up. Flat wireframe UI is drawn in local (u, v) and sheared onto an iso
// top-face via an SVG matrix. Strokes use vector-effect:non-scaling-stroke so
// linework stays a precise, consistent thinness regardless of the shear.
const K = 0.866; // cos(30deg)
const J = 0.5; // sin(30deg)
const NS = "non-scaling-stroke" as const;

export function isoMatrix(ox: number, oy: number, s: number) {
  return `matrix(${K * s}, ${J * s}, ${-K * s}, ${J * s}, ${ox}, ${oy})`;
}

export function toScreen(
  u: number,
  v: number,
  ox: number,
  oy: number,
  s: number,
) {
  return [ox + K * s * u - K * s * v, oy + J * s * u + J * s * v] as const;
}

const poly = (pts: ReadonlyArray<readonly [number, number]>) =>
  pts.map((p) => `${p[0]},${p[1]}`).join(" ");

/** Soft ambient-occlusion style shadow (stacked low-opacity ellipses, no filters). */
function SoftShadow({
  cx,
  cy,
  rx,
}: {
  cx: number;
  cy: number;
  rx: number;
}) {
  const ry = rx * 0.34;
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx * 1.08} ry={ry * 1.12} fill="#111111" opacity="0.03" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#111111" opacity="0.05" />
    </g>
  );
}

/** A faint isometric dot grid drawn in local coordinates (sheared into iso). */
function IsoGrid({ w, h, step = 26 }: { w: number; h: number; step?: number }) {
  const dots: Array<readonly [number, number]> = [];
  for (let u = step; u < w; u += step)
    for (let v = step; v < h; v += step) dots.push([u, v]);
  return (
    <g fill="var(--iso-line-soft)">
      {dots.map(([u, v], i) => (
        <circle key={i} cx={u} cy={v} r="1.1" />
      ))}
    </g>
  );
}

/**
 * A floating isometric wireframe panel. Thin outline, understated side depth,
 * soft shadow, optional dot grid, and optional slow float for parallax.
 */
export function IsoPanel({
  ox,
  oy,
  s,
  w,
  h,
  thickness = 10,
  grid = false,
  floatDelay,
  floatDuration,
  shadow = true,
  children,
}: {
  ox: number;
  oy: number;
  s: number;
  w: number;
  h: number;
  thickness?: number;
  grid?: boolean;
  floatDelay?: number;
  floatDuration?: number;
  shadow?: boolean;
  children?: ReactNode;
}) {
  const A = toScreen(0, 0, ox, oy, s);
  const B = toScreen(w, 0, ox, oy, s);
  const C = toScreen(w, h, ox, oy, s);
  const D = toScreen(0, h, ox, oy, s);
  const t = thickness;
  const down = (p: readonly [number, number]) => [p[0], p[1] + t] as const;

  const shadowEl = shadow ? (
    <SoftShadow cx={ox} cy={C[1] + t + 8} rx={(B[0] - D[0]) / 2} />
  ) : null;

  const body = (
    <>
      <polygon points={poly([D, C, down(C), down(D)])} fill="var(--iso-side-l)" stroke="var(--iso-line)" strokeWidth="1" vectorEffect={NS} />
      <polygon points={poly([B, C, down(C), down(B)])} fill="var(--iso-side-r)" stroke="var(--iso-line)" strokeWidth="1" vectorEffect={NS} />
      <polygon points={poly([A, B, C, D])} fill="var(--iso-paper)" stroke="var(--iso-line)" strokeWidth="1.4" vectorEffect={NS} strokeLinejoin="round" />
      <g transform={isoMatrix(ox, oy, s)}>
        {grid ? <IsoGrid w={w} h={h} /> : null}
        {children}
      </g>
    </>
  );

  if (floatDuration) {
    const style: CSSProperties = {
      animationDelay: `${floatDelay ?? 0}s`,
      animationDuration: `${floatDuration}s`,
      transformBox: "fill-box",
    };
    return (
      <g>
        {shadowEl}
        <g className="animate-float" style={style}>
          {body}
        </g>
      </g>
    );
  }
  return (
    <g>
      {shadowEl}
      {body}
    </g>
  );
}

/** A connection node in screen space. Active nodes glow accent with a soft ring pulse. */
export function IsoNode({
  x,
  y,
  r = 4.5,
  active = false,
}: {
  x: number;
  y: number;
  r?: number;
  active?: boolean;
}) {
  if (active) {
    return (
      <g>
        <circle cx={x} cy={y} r={r * 2.6} fill="none" stroke="var(--iso-accent)" strokeWidth="1.2" className="iso-ring" vectorEffect={NS} />
        <circle cx={x} cy={y} r={r} fill="var(--iso-accent)" className="iso-pulse" />
      </g>
    );
  }
  return (
    <circle cx={x} cy={y} r={r} fill="var(--iso-paper)" stroke="var(--iso-line)" strokeWidth="1.4" vectorEffect={NS} />
  );
}

type PathVariant = "idle" | "accent" | "trace";

/** A thin connection path between nodes. */
export function IsoPath({
  d,
  variant = "idle",
}: {
  d: string;
  variant?: PathVariant;
}) {
  const common = {
    d,
    fill: "none",
    strokeLinecap: "round" as const,
    vectorEffect: NS,
  };
  if (variant === "trace") {
    return <path {...common} stroke="var(--iso-accent)" strokeWidth="1.6" className="iso-trace" />;
  }
  if (variant === "accent") {
    return <path {...common} stroke="var(--iso-accent)" strokeWidth="1.6" />;
  }
  return <path {...common} stroke="var(--iso-line)" strokeWidth="1.4" strokeDasharray="2 7" />;
}
