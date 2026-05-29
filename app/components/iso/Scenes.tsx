import { IsoPanel, IsoNode, IsoPath } from "./IsoKit";

/* ----------------------------------------------------------- wireframe kit */
// Drawn in local panel coordinates (sheared into iso by IsoPanel). All strokes
// use non-scaling-stroke for precise, consistent technical linework.

const LINE = "var(--iso-line)";
const LINE_SOFT = "var(--iso-line-soft)";
const INK = "var(--iso-ink)";
const INK2 = "var(--iso-ink-2)";
const PAPER2 = "var(--iso-paper-2)";
const ACCENT = "var(--iso-accent)";
const NS = "non-scaling-stroke";

function Box({
  x,
  y,
  w,
  h,
  rx = 8,
  fill = "none",
  stroke = LINE,
  sw = 1.4,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
  fill?: string;
  stroke?: string;
  sw?: number;
}) {
  return (
    <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={sw} vectorEffect={NS} />
  );
}

function Row({
  x,
  y,
  w,
  sw = 3,
  color = LINE,
}: {
  x: number;
  y: number;
  w: number;
  sw?: number;
  color?: string;
}) {
  return (
    <line x1={x} y1={y} x2={x + w} y2={y} stroke={color} strokeWidth={sw} strokeLinecap="round" vectorEffect={NS} />
  );
}

function Mag({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK2} strokeWidth="1.6" fill="none" vectorEffect={NS}>
      <circle cx={x} cy={y} r="5.5" vectorEffect={NS} />
      <line x1={x + 4} y1={y + 4} x2={x + 9} y2={y + 9} strokeLinecap="round" vectorEffect={NS} />
    </g>
  );
}

/* abstract geometric marks (replace playful icons) */
function MarkConcentric({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="13" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
      <circle cx={cx} cy={cy} r="7.5" fill="none" stroke={INK2} strokeWidth="1.4" vectorEffect={NS} />
      <circle cx={cx} cy={cy} r="3" fill={ACCENT} className="iso-pulse" />
    </g>
  );
}
function MarkGrid({ cx, cy }: { cx: number; cy: number }) {
  const o = 7;
  return (
    <g>
      <rect x={cx - o - 5} y={cy - o - 5} width="10" height="10" rx="2" fill={INK} />
      <rect x={cx + o - 5} y={cy - o - 5} width="10" height="10" rx="2" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
      <rect x={cx - o - 5} y={cy + o - 5} width="10" height="10" rx="2" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
      <rect x={cx + o - 5} y={cy + o - 5} width="10" height="10" rx="2" fill="none" stroke={INK2} strokeWidth="1.4" vectorEffect={NS} />
    </g>
  );
}
function MarkNodes({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <line x1={cx - 11} y1={cy + 8} x2={cx} y2={cy - 10} stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
      <line x1={cx} y1={cy - 10} x2={cx + 11} y2={cy + 8} stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
      <circle cx={cx} cy={cy - 10} r="3.5" fill="none" stroke={INK2} strokeWidth="1.4" vectorEffect={NS} />
      <circle cx={cx - 11} cy={cy + 8} r="3.5" fill={INK} />
      <circle cx={cx + 11} cy={cy + 8} r="3.5" fill="none" stroke={INK2} strokeWidth="1.4" vectorEffect={NS} />
    </g>
  );
}
function MarkStack({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <rect x={cx - 12} y={cy - 2} width="24" height="9" rx="2.5" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
      <rect x={cx - 12} y={cy - 9} width="24" height="9" rx="2.5" fill="none" stroke={INK2} strokeWidth="1.4" vectorEffect={NS} />
      <rect x={cx - 12} y={cy + 5} width="16" height="9" rx="2.5" fill={INK} />
    </g>
  );
}

/* small rating row (monochrome) */
function Rating({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={x + i * 11} y={y} width="7" height="7" rx="1.5" fill={i < 4 ? INK : "none"} stroke={i < 4 ? "none" : LINE} strokeWidth="1.4" vectorEffect={NS} />
      ))}
    </g>
  );
}

/* ============================================================== HERO SCENE */

export function HeroScene() {
  const hub: [number, number] = [389, 283];
  const modules: Array<{
    ox: number;
    oy: number;
    node: [number, number];
    mark: "grid" | "concentric" | "nodes" | "stack";
    dur: number;
    delay: number;
    trace?: boolean;
  }> = [
    { ox: 158, oy: 92, node: [163, 117], mark: "grid", dur: 11, delay: 0.2 },
    { ox: 508, oy: 72, node: [513, 97], mark: "concentric", dur: 12, delay: 0.8, trace: true },
    { ox: 92, oy: 232, node: [97, 257], mark: "nodes", dur: 13, delay: 0.5 },
    { ox: 566, oy: 212, node: [571, 237], mark: "stack", dur: 10.5, delay: 1.1 },
  ];

  return (
    <svg viewBox="0 0 720 600" className="h-auto w-full" role="img" aria-label="Isometric system diagram connecting a central management panel to Google, travel, social and website modules">
      {/* connection paths (behind panels) */}
      <IsoPath d={`M${hub[0]} ${hub[1]} Q 280 235 163 117`} variant="idle" />
      <IsoPath d={`M${hub[0]} ${hub[1]} Q 470 205 513 97`} variant="trace" />
      <IsoPath d={`M${hub[0]} ${hub[1]} Q 235 292 97 257`} variant="idle" />
      <IsoPath d={`M${hub[0]} ${hub[1]} Q 500 292 571 237`} variant="idle" />

      {/* central management panel */}
      <IsoPanel ox={372} oy={170} s={0.82} w={300} h={250} thickness={12} grid floatDuration={16} floatDelay={0}>
        {/* header */}
        <Box x={14} y={14} w={272} h={30} rx={8} fill={PAPER2} />
        <circle cx={30} cy={29} r="4" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
        <circle cx={46} cy={29} r="4" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
        <circle cx={62} cy={29} r="4" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
        <Row x={232} y={29} w={42} sw={6} color={LINE_SOFT} />
        {/* map */}
        <Box x={14} y={58} w={150} h={120} rx={10} />
        <path d="M34 150 Q 70 96 104 124 T 150 78" fill="none" stroke={ACCENT} strokeWidth="1.6" className="iso-trace" vectorEffect={NS} />
        <circle cx={34} cy={150} r="3.5" fill="none" stroke={INK2} strokeWidth="1.4" vectorEffect={NS} />
        <g>
          <circle cx={150} cy={78} r="9" fill="none" stroke={ACCENT} strokeWidth="1.3" className="iso-ring" vectorEffect={NS} />
          <circle cx={150} cy={78} r="3.5" fill={ACCENT} className="iso-pulse" />
        </g>
        {/* list */}
        {[58, 96, 134].map((y, i) => (
          <g key={y}>
            <Box x={176} y={y} w={110} h={32} rx={8} />
            <rect x={186} y={y + 8} width="5" height="16" rx="2.5" fill={i === 0 ? INK : LINE} />
            <Row x={200} y={y + 12} w={64} />
            <Row x={200} y={y + 22} w={40} color={LINE_SOFT} />
          </g>
        ))}
        {/* KPI strip */}
        <Box x={14} y={190} w={272} h={46} rx={10} fill={PAPER2} />
        {[28, 118, 208].map((x, i) => (
          <g key={x}>
            <Row x={x} y={205} w={36} color={LINE_SOFT} />
            {i === 1 ? (
              <Row x={x} y={220} w={50} sw={6} color={ACCENT} />
            ) : (
              <Row x={x} y={220} w={44} sw={6} color={INK2} />
            )}
          </g>
        ))}
      </IsoPanel>

      {/* hub node */}
      <IsoNode x={hub[0]} y={hub[1]} active />

      {/* satellite modules */}
      {modules.map((m) => (
        <g key={m.ox}>
          <IsoPanel ox={m.ox} oy={m.oy} s={0.78} w={72} h={58} thickness={9} floatDuration={m.dur} floatDelay={m.delay}>
            {m.mark === "grid" && <MarkGrid cx={36} cy={29} />}
            {m.mark === "concentric" && <MarkConcentric cx={36} cy={29} />}
            {m.mark === "nodes" && <MarkNodes cx={36} cy={29} />}
            {m.mark === "stack" && <MarkStack cx={36} cy={29} />}
          </IsoPanel>
          <IsoNode x={m.node[0]} y={m.node[1]} active={!!m.trace} />
        </g>
      ))}
    </svg>
  );
}

/* ========================================================== GOOGLE PRESENCE */

export function GoogleScene() {
  return (
    <svg viewBox="0 0 560 460" className="h-auto w-full" role="img" aria-label="Isometric wireframe of a Google business profile with map route and rating">
      <IsoPath d="M268 168 Q 205 128 156 108" variant="idle" />
      {/* insights layer (exploded above) */}
      <IsoPanel ox={120} oy={66} s={0.72} w={96} h={66} thickness={8} floatDuration={10} floatDelay={0.6}>
        <Row x={12} y={16} w={40} color={INK2} />
        <Row x={12} y={28} w={66} color={LINE_SOFT} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={12 + i * 18} y={56 - (i + 1) * 7} width="11" height={(i + 1) * 7} rx="2" fill={i === 3 ? INK : LINE} />
        ))}
      </IsoPanel>
      <IsoNode x={156} y={108} />

      {/* main profile panel */}
      <IsoPanel ox={300} oy={104} s={0.92} w={240} h={208} thickness={12} grid floatDuration={12} floatDelay={0}>
        <Box x={14} y={14} w={212} h={28} rx={8} fill={PAPER2} />
        <Mag x={28} y={28} />
        <Row x={46} y={28} w={150} color={LINE_SOFT} />
        {/* map */}
        <Box x={14} y={52} w={212} h={84} rx={10} />
        <path d="M36 124 Q 96 78 150 110 T 206 70" fill="none" stroke={ACCENT} strokeWidth="1.6" className="iso-trace" vectorEffect={NS} />
        <g>
          <circle cx={206} cy={70} r="9" fill="none" stroke={ACCENT} strokeWidth="1.3" className="iso-ring" vectorEffect={NS} />
          <circle cx={206} cy={70} r="3.5" fill={ACCENT} className="iso-pulse" />
        </g>
        {/* profile */}
        <Box x={14} y={146} w={212} h={48} rx={10} />
        <Box x={26} y={158} w={36} h={24} rx={6} stroke={INK2} />
        <Row x={74} y={163} w={120} color={INK2} />
        <Rating x={74} y={174} />
      </IsoPanel>
    </svg>
  );
}

/* ===================================================== OTA / TRAVEL PLATFORMS */

export function OtaScene() {
  return (
    <svg viewBox="0 0 560 460" className="h-auto w-full" role="img" aria-label="Isometric wireframe of a hotel listing with a connected booking module">
      <IsoPath d="M280 196 Q 200 150 150 116" variant="trace" />
      {/* booking module (exploded) */}
      <IsoPanel ox={112} oy={72} s={0.72} w={100} h={70} thickness={8} floatDuration={11} floatDelay={0.7}>
        <Row x={12} y={16} w={50} color={INK2} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box x={12} y={26 + i * 14} w={76} h={10} rx={3} />
          </g>
        ))}
      </IsoPanel>
      <IsoNode x={150} y={116} active />

      {/* main listing panel */}
      <IsoPanel ox={300} oy={100} s={0.92} w={240} h={210} thickness={12} grid floatDuration={12.5} floatDelay={0}>
        {/* photo */}
        <Box x={14} y={14} w={212} h={92} rx={10} fill={PAPER2} />
        <path d="M14 106 70 64 108 90 156 50 226 102 226 106Z" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
        <circle cx={188} cy={40} r="9" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
        {/* title + price */}
        <Row x={14} y={124} w={120} color={INK2} />
        <Row x={14} y={138} w={84} color={LINE_SOFT} />
        <Box x={168} y={116} w={58} h={26} rx={8} stroke={ACCENT} />
        <Row x={180} y={129} w={34} sw={6} color={ACCENT} />
        {/* room rows */}
        {[158, 184].map((y) => (
          <g key={y}>
            <Box x={14} y={y} w={212} h={20} rx={6} />
            <Row x={26} y={y + 10} w={96} color={LINE_SOFT} />
            <Box x={186} y={y + 4} w={30} h={12} rx={6} stroke={INK2} />
          </g>
        ))}
      </IsoPanel>
    </svg>
  );
}

/* ============================================================= SOCIAL MEDIA */

export function SocialScene() {
  return (
    <svg viewBox="0 0 560 460" className="h-auto w-full" role="img" aria-label="Isometric wireframe of a social post connected to a content scheduling calendar">
      <IsoPath d="M300 210 Q 360 188 408 176" variant="trace" />
      {/* feed panel (portrait) */}
      <IsoPanel ox={246} oy={108} s={0.92} w={150} h={236} thickness={12} grid floatDuration={12} floatDelay={0.2}>
        <circle cx={28} cy={30} r="10" fill="none" stroke={INK2} strokeWidth="1.4" vectorEffect={NS} />
        <Row x={46} y={26} w={70} color={INK2} />
        <Row x={46} y={36} w={48} color={LINE_SOFT} />
        <Box x={14} y={56} w={122} h={92} rx={10} fill={PAPER2} />
        <path d="M14 148 56 110 86 134 122 100 136 112 136 148Z" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
        <circle cx={28} cy={172} r="6" fill="none" stroke={INK2} strokeWidth="1.4" vectorEffect={NS} />
        <circle cx={52} cy={172} r="6" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
        <Row x={14} y={196} w={92} color={LINE_SOFT} />
        <Row x={14} y={208} w={64} color={LINE_SOFT} />
      </IsoPanel>

      {/* scheduling calendar (exploded) */}
      <IsoPanel ox={384} oy={150} s={0.78} w={168} h={150} thickness={10} floatDuration={10.5} floatDelay={0.9}>
        <Row x={14} y={18} w={70} color={INK2} />
        {Array.from({ length: 12 }).map((_, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const active = i === 5;
          return (
            <rect key={i} x={16 + col * 36} y={34 + row * 34} width="30" height="28" rx="6" fill={active ? ACCENT : "none"} stroke={active ? "none" : LINE} strokeWidth="1.4" vectorEffect={NS} className={active ? "iso-pulse" : undefined} />
          );
        })}
      </IsoPanel>
      <IsoNode x={408} y={176} active />
    </svg>
  );
}

/* ================================================================= WEBSITE */

export function WebScene() {
  return (
    <svg viewBox="0 0 560 460" className="h-auto w-full" role="img" aria-label="Isometric wireframe of a website with an exploded component layer and booking call to action">
      <IsoPath d="M286 150 Q 210 116 150 96" variant="idle" />
      {/* component layer (exploded) */}
      <IsoPanel ox={116} oy={58} s={0.7} w={96} h={62} thickness={8} floatDuration={10} floatDelay={0.7}>
        <Box x={12} y={12} w={36} h={36} rx={6} stroke={INK2} />
        <Row x={56} y={20} w={28} color={INK2} />
        <Row x={56} y={30} w={22} color={LINE_SOFT} />
        <Row x={56} y={40} w={26} color={LINE_SOFT} />
      </IsoPanel>
      <IsoNode x={150} y={96} />

      {/* browser panel */}
      <IsoPanel ox={300} oy={96} s={0.95} w={240} h={196} thickness={12} grid floatDuration={12} floatDelay={0}>
        <Box x={14} y={12} w={212} h={26} rx={8} fill={PAPER2} />
        <circle cx={28} cy={25} r="3.5" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
        <circle cx={40} cy={25} r="3.5" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
        <circle cx={52} cy={25} r="3.5" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
        <Box x={74} y={18} w={140} h={14} rx={7} />
        {/* hero block */}
        <Box x={14} y={48} w={212} h={78} rx={10} fill={PAPER2} />
        <Row x={28} y={68} w={118} sw={5} color={INK2} />
        <Row x={28} y={84} w={150} color={LINE_SOFT} />
        <Box x={28} y={96} w={70} h={18} rx={9} fill="none" stroke={ACCENT} />
        <Row x={42} y={105} w={42} sw={5} color={ACCENT} />
        {/* feature grid */}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box x={14 + i * 72} y={136} w={64} h={48} rx={8} />
            <circle cx={32 + i * 72} cy={152} r="6" fill={i === 0 ? INK : "none"} stroke={i === 0 ? "none" : LINE} strokeWidth="1.4" vectorEffect={NS} />
            <Row x={24 + i * 72} y={168} w={44} color={LINE_SOFT} />
            <Row x={24 + i * 72} y={176} w={30} color={LINE_SOFT} />
          </g>
        ))}
      </IsoPanel>
      <IsoNode x={336} y={206} active />
    </svg>
  );
}

/* =============================================================== DASHBOARD */

export function DashboardScene() {
  return (
    <svg viewBox="0 0 560 460" className="h-auto w-full" role="img" aria-label="Isometric wireframe management dashboard with exploded KPI layer, line chart and donut">
      <IsoPath d="M300 150 Q 360 120 408 100" variant="idle" />
      {/* exploded KPI layer floating above */}
      <IsoPanel ox={360} oy={70} s={0.74} w={150} h={56} thickness={8} floatDuration={10} floatDelay={0.8}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box x={12 + i * 46} y={12} w={38} h={32} rx={6} />
            <Row x={20 + i * 46} y={24} w={20} color={LINE_SOFT} />
            <Row x={20 + i * 46} y={34} w={26} sw={5} color={i === 0 ? ACCENT : INK2} />
          </g>
        ))}
      </IsoPanel>
      <IsoNode x={408} y={100} />

      {/* main dashboard panel */}
      <IsoPanel ox={300} oy={108} s={0.95} w={240} h={208} thickness={12} grid floatDuration={12.5} floatDelay={0}>
        {/* line chart */}
        <Box x={14} y={14} w={140} h={138} rx={10} />
        <path d="M28 132 56 104 84 116 112 78 138 92 150 66" fill="none" stroke={ACCENT} strokeWidth="1.8" strokeLinejoin="round" className="iso-trace" vectorEffect={NS} />
        <circle cx={28} cy={132} r="3" fill="none" stroke={LINE} strokeWidth="1.4" vectorEffect={NS} />
        {/* donut */}
        <Box x={166} y={14} w={60} h={138} rx={10} />
        <circle cx={196} cy={58} r="22" fill="none" stroke={LINE} strokeWidth="6" />
        <circle cx={196} cy={58} r="22" fill="none" stroke={ACCENT} strokeWidth="6" strokeDasharray="86 138" strokeLinecap="round" transform="rotate(-90 196 58)" />
        <Row x={176} y={96} w={40} color={LINE_SOFT} />
        <Row x={176} y={108} w={30} color={LINE_SOFT} />
        <Row x={176} y={120} w={36} color={LINE_SOFT} />
        {/* table rows */}
        {[166, 186].map((y) => (
          <g key={y}>
            <Box x={14} y={y} w={212} h={16} rx={5} />
            <Row x={24} y={y + 8} w={70} color={LINE_SOFT} />
            <Row x={150} y={y + 8} w={30} color={INK2} />
          </g>
        ))}
      </IsoPanel>
      {/* active chart endpoint node */}
      <IsoNode x={446} y={172} active />
    </svg>
  );
}
