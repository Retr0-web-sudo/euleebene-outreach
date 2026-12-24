"use client";

import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/*  Brand mark                                                         */
/* ------------------------------------------------------------------ */

export function SproutMark({ className = "", size = 28 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path d="M16 29V14.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M16 19.5C10.2 19.5 6.6 16 6.6 10.2 12.4 10.2 16 13.7 16 19.5Z" fill="currentColor" />
      <path
        d="M16 15.4C21.8 15.4 25.4 11.9 25.4 6.1 19.6 6.1 16 9.6 16 15.4Z"
        fill="var(--gold-bright, #F6CC86)"
      />
      <circle cx="25.8" cy="21.6" r="1.5" fill="var(--rose, #E29B82)" />
      <circle cx="7.2" cy="24.6" r="1.1" fill="var(--gold-bright, #F6CC86)" opacity=".7" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Line icons                                                         */
/* ------------------------------------------------------------------ */

export type IconName =
  | "shield"
  | "door"
  | "candle"
  | "drop"
  | "sprout"
  | "arrow"
  | "arrowUp"
  | "check"
  | "phone"
  | "mail"
  | "copy"
  | "whatsapp"
  | "heart"
  | "leaf"
  | "mother"
  | "mind"
  | "hands"
  | "file"
  | "lock";

export function Icon({ name, size = 24, className = "" }: { name: IconName; size?: number; className?: string }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    className,
  };
  switch (name) {
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l7 2.8v5.4c0 4.9-3.1 7.5-7 9.3-3.9-1.8-7-4.4-7-9.3V5.8L12 3z" />
          <path d="M9 12.2l2.1 2.1 4-4.1" />
        </svg>
      );
    case "door":
      return (
        <svg {...common}>
          <path d="M5.5 21V10.5a6.5 6.5 0 0 1 13 0V21" />
          <path d="M3 21h18" />
          <path d="M12 16.6s-2.5-1.5-2.5-3.2a1.45 1.45 0 0 1 2.5-.95 1.45 1.45 0 0 1 2.5.95c0 1.7-2.5 3.2-2.5 3.2z" />
        </svg>
      );
    case "candle":
      return (
        <svg {...common}>
          <path d="M6.5 21h11" />
          <path d="M10 21v-7.2h4V21" />
          <path d="M12 13.8c-2.1-1.6-2.3-4.4 0-6.9 2.3 2.5 2.1 5.3 0 6.9z" />
          <path d="M12 3.2v1.4M8.2 4.8l.9 1.1M15.8 4.8l-.9 1.1" />
        </svg>
      );
    case "drop":
      return (
        <svg {...common}>
          <path d="M12 3.4c3.4 4.4 5.2 7 5.2 9.6a5.2 5.2 0 0 1-10.4 0c0-2.6 1.8-5.2 5.2-9.6z" />
          <path d="M4 20.6c1.3-.9 2.6-.9 4 0s2.7.9 4 0 2.7-.9 4 0 2.7.9 4 0" />
        </svg>
      );
    case "sprout":
      return (
        <svg {...common}>
          <path d="M12 21v-8.5" />
          <path d="M12 14.5c-3.8 0-6-2.1-6-5.9 3.8 0 6 2.1 6 5.9z" />
          <path d="M12 11.5c3.8 0 6-2.1 6-5.9-3.8 0-6 2.1-6 5.9z" />
          <path d="M7 21h10" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5" />
        </svg>
      );
    case "arrowUp":
      return (
        <svg {...common}>
          <path d="M12 19.5v-15M5.5 11L12 4.5 18.5 11" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="M4.5 12.5l4.6 4.6L19.5 6.5" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M7.1 3.8l2.4-.4 1.8 4-1.9 1.6a12.4 12.4 0 0 0 5.6 5.6l1.6-1.9 4 1.8-.4 2.4a2 2 0 0 1-2.1 1.7C10.3 18.2 5.8 13.7 5.4 5.9a2 2 0 0 1 1.7-2.1z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M4 7.5l8 6 8-6" />
        </svg>
      );
    case "copy":
      return (
        <svg {...common}>
          <rect x="8" y="8" width="12" height="12" rx="2.2" />
          <path d="M16 8V6.2A2.2 2.2 0 0 0 13.8 4H6.2A2.2 2.2 0 0 0 4 6.2v7.6A2.2 2.2 0 0 0 6.2 16H8" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12.04 2.5a9.4 9.4 0 0 0-8.1 14.16L2.5 21.5l4.98-1.4A9.4 9.4 0 1 0 12.04 2.5zm0 1.8a7.6 7.6 0 0 1 6.42 11.66 7.6 7.6 0 0 1-10.6 2.38l-.36-.22-2.92.82.83-2.84-.24-.37A7.6 7.6 0 0 1 12.04 4.3zm-3.2 3.7c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.66 2.66 4.12 3.62 2.04.8 2.46.64 2.9.6.44-.04 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-1.94-1.2 7.3 7.3 0 0 1-1.34-1.67c-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.52-1.3-.72-1.78-.18-.44-.36-.46-.52-.46h-.44z" />
        </svg>
      );
    case "heart":
      return (
        <svg {...common}>
          <path d="M12 20.2S4 15.6 4 9.7A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 8 2.1c0 5.9-8 10.5-8 10.5z" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common}>
          <path d="M5 19C5 10.5 10.5 5 19 5c0 8.5-5.5 14-14 14z" />
          <path d="M5 19c3.5-4.5 7-7.5 10.5-9.5" />
        </svg>
      );
    case "mother":
      return (
        <svg {...common}>
          <circle cx="9" cy="6.6" r="2.4" />
          <path d="M4.9 21v-6.1c0-2.4 1.8-4.3 4.1-4.3s4.1 1.9 4.1 4.3V15" />
          <circle cx="17.1" cy="11.8" r="1.9" />
          <path d="M13.9 21v-4.4c0-1.8 1.4-3.2 3.2-3.2s3.2 1.4 3.2 3.2V21" />
        </svg>
      );
    case "mind":
      return (
        <svg {...common}>
          <path d="M12 20.2S4 15.6 4 9.7A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 8 2.1c0 5.9-8 10.5-8 10.5z" />
          <path d="M7.6 12h2.1l1.2-2.3 2 4.1 1.3-2.2h2.2" />
        </svg>
      );
    case "hands":
      return (
        <svg {...common}>
          <path d="M3.6 13.8c2.3-.9 4.4-.4 6 1.2l1.6 1.6a1.2 1.2 0 0 0 1.6 0l1.6-1.6c1.6-1.6 3.7-2.1 6-1.2" />
          <path d="M3.6 13.8v3.4c0 2.4 1.9 4.3 4.3 4.3h8.2c2.4 0 4.3-1.9 4.3-4.3v-3.4" />
          <path d="M12 10.2c-2.2-1.8-2.4-4.7 0-7.4 2.4 2.7 2.2 5.6 0 7.4z" />
        </svg>
      );
    case "file":
      return (
        <svg {...common}>
          <path d="M6 3h8.5L19 7.5V21H6z" />
          <path d="M14.5 3v4.5H19" />
          <path d="M9 12h7M9 16h5" />
        </svg>
      );
    case "lock":
      return (
        <svg {...common}>
          <rect x="5" y="10.5" width="14" height="10" rx="2" />
          <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
          <path d="M12 14.5v2.4" />
        </svg>
      );
  }
}

/* ------------------------------------------------------------------ */
/*  Ambient canvas: drifting seeds of light                            */
/* ------------------------------------------------------------------ */

type Seed = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
  hue: "gold" | "rose" | "bone";
  phase: number;
};

export function AmbientCanvas({ className = "", density = 1 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let w = 0;
    let h = 0;
    let seeds: Seed[] = [];
    let visible = true;
    let reduced = reduce.matches;

    const colors: Record<Seed["hue"], string> = {
      gold: "237,182,96",
      rose: "226,155,130",
      bone: "247,239,226",
    };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, Math.max(22, (w * h) / 24000)) * density);
      seeds = Array.from({ length: count }, () => {
        const pick = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -0.08 - Math.random() * 0.22,
          r: 0.6 + Math.random() * 1.7,
          a: 0.18 + Math.random() * 0.5,
          hue: pick < 0.62 ? "gold" : pick < 0.84 ? "rose" : "bone",
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      // hairlines between near seeds
      for (let i = 0; i < seeds.length; i++) {
        const p = seeds[i];
        for (let j = i + 1; j < seeds.length; j++) {
          const q = seeds[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 115 * 115) {
            const d = Math.sqrt(d2);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(237,182,96,${0.085 * (1 - d / 115)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      for (const p of seeds) {
        const twinkle = reduced ? 1 : 0.72 + 0.28 * Math.sin(t * 0.0009 + p.phase);
        ctx.beginPath();
        ctx.fillStyle = `rgba(${colors[p.hue]},${p.a * twinkle})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = (t: number) => {
      if (!visible || document.hidden) return;
      if (!reduced) {
        for (const p of seeds) {
          p.x += p.vx + Math.sin(t * 0.0004 + p.phase) * 0.06;
          p.y += p.vy;
          if (p.y < -12) {
            p.y = h + 12;
            p.x = Math.random() * w;
          }
          if (p.x < -12) p.x = w + 12;
          if (p.x > w + 12) p.x = -12;
        }
      }
      drawFrame(t);
      if (!reduced) raf = requestAnimationFrame(step);
      else raf = 0;
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (reduced) {
        drawFrame(0);
      } else {
        raf = requestAnimationFrame(step);
      }
    };

    build();
    start();

    const ro = new ResizeObserver(() => {
      build();
      if (reduced) drawFrame(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else cancelAnimationFrame(raf);
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else start();
    };
    document.addEventListener("visibilitychange", onVis);

    const onReduce = () => {
      reduced = reduce.matches;
      build();
      start();
    };
    reduce.addEventListener?.("change", onReduce);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      reduce.removeEventListener?.("change", onReduce);
    };
  }, [density]);

  return <canvas ref={ref} className={`ambient ${className}`} aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/*  Verse tree: cut stump, roots to water, new shoots                  */
/* ------------------------------------------------------------------ */

function Leaf({ x, y, rotate, scale = 1, filled = false, tone = "gold" }: { x: number; y: number; rotate: number; scale?: number; filled?: boolean; tone?: "gold" | "rose" | "bone" }) {
  const fill = tone === "gold" ? "var(--gold)" : tone === "rose" ? "var(--rose)" : "var(--bone)";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M0 0C10-13 28-15 42-4 30 10 12 11 0 0Z"
        fill={filled ? fill : "none"}
        fillOpacity={filled ? 0.9 : 1}
        stroke={fill}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M2 0C14-3 26-4 37-4" stroke={filled ? "var(--night, #150B11)" : fill} strokeOpacity={filled ? 0.55 : 0.8} strokeWidth="1.1" strokeLinecap="round" fill="none" />
    </g>
  );
}

export function VerseTree({ className = "" }: { className?: string }) {
  return (
    <svg className={`verse-tree ${className}`} viewBox="0 0 460 560" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="vt-halo" cx="50%" cy="44%" r="55%">
          <stop offset="0%" stopColor="#EDB660" stopOpacity=".22" />
          <stop offset="55%" stopColor="#C0643F" stopOpacity=".08" />
          <stop offset="100%" stopColor="#150B11" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* halo */}
      <circle cx="230" cy="236" r="208" fill="url(#vt-halo)" />
      <circle cx="230" cy="236" r="186" stroke="#EDB660" strokeOpacity=".38" strokeWidth="1.1" />
      <circle cx="230" cy="236" r="170" stroke="#EDB660" strokeOpacity=".16" strokeWidth="1" strokeDasharray="2 7" strokeLinecap="round" />

      {/* stars / seeds */}
      <g fill="#EDB660">
        <circle cx="84" cy="118" r="2" opacity=".8" />
        <circle cx="352" cy="86" r="1.5" opacity=".6" />
        <circle cx="392" cy="176" r="2.2" opacity=".5" />
        <circle cx="60" cy="262" r="1.4" opacity=".55" />
        <circle cx="318" cy="132" r="1.2" opacity=".7" />
        <circle cx="128" cy="64" r="1.3" opacity=".5" />
        <circle cx="404" cy="310" r="1.6" opacity=".45" />
        <circle cx="48" cy="170" r="1.1" opacity=".5" />
      </g>

      {/* water ripples */}
      <g stroke="#EDB660" strokeLinecap="round">
        <path d="M28 500c34-10 62-10 96 0s62 10 96 0 62-10 96 0 62 10 96 0 40-7 58-3" strokeOpacity=".5" strokeWidth="1.4" />
        <path d="M62 520c26-7 48-7 74 0s48 7 74 0 48-7 74 0 48 7 74 0 28-5 42-2" strokeOpacity=".3" strokeWidth="1.2" />
        <path d="M108 540c20-5 36-5 56 0s36 5 56 0 36-5 56 0 28 4 44 1" strokeOpacity=".18" strokeWidth="1" />
        <ellipse cx="230" cy="504" rx="86" ry="10" strokeOpacity=".22" strokeWidth="1" />
      </g>

      {/* roots reaching to the water */}
      <g stroke="#EDB660" strokeOpacity=".8" strokeWidth="1.7" strokeLinecap="round">
        <path d="M212 414c-14 26-44 34-64 74-6 12-8 22-10 32" />
        <path d="M248 414c16 28 48 36 66 78 5 11 6 20 8 28" />
        <path d="M226 418c-2 28-8 54-2 84" />
        <path d="M201 446c-18 6-30 18-40 36" strokeOpacity=".5" strokeWidth="1.3" />
        <path d="M258 448c18 8 30 20 38 36" strokeOpacity=".5" strokeWidth="1.3" />
        <path d="M184 478c-12 4-20 12-26 24" strokeOpacity=".4" strokeWidth="1.2" />
        <path d="M284 482c12 4 20 12 24 22" strokeOpacity=".4" strokeWidth="1.2" />
      </g>

      {/* stump */}
      <g>
        <path d="M198 414c2-30 2-58-6-86h76c-8 28-8 56-6 86-20 7-44 7-64 0z" fill="#EDB660" fillOpacity=".1" stroke="#EDB660" strokeWidth="1.8" strokeLinejoin="round" />
        <ellipse cx="230" cy="328" rx="38" ry="10.5" fill="#1E1018" stroke="#EDB660" strokeWidth="1.8" />
        <ellipse cx="230" cy="328" rx="23" ry="6" stroke="#EDB660" strokeOpacity=".55" strokeWidth="1.1" />
        <ellipse cx="230" cy="328" rx="9" ry="2.4" stroke="#EDB660" strokeOpacity=".5" strokeWidth="1" />
        {/* bark lines */}
        <path d="M212 352c2 16 2 34 0 50M232 352c1 18 1 38 0 54M248 348c2 16 2 36 0 50" stroke="#EDB660" strokeOpacity=".28" strokeWidth="1.1" strokeLinecap="round" />
      </g>

      {/* central shoot */}
      <g className="sway sway-1">
        <path d="M230 318c-4-42 6-84 22-124 6-15 12-26 20-36" stroke="#EDB660" strokeWidth="2" strokeLinecap="round" />
        <Leaf x={252} y={206} rotate={-56} scale={0.82} filled tone="gold" />
        <Leaf x={242} y={248} rotate={-118} scale={0.72} tone="gold" />
        <Leaf x={256} y={176} rotate={-40} scale={0.74} filled tone="rose" />
        <Leaf x={268} y={150} rotate={-72} scale={0.62} tone="bone" />
      </g>

      {/* right shoot */}
      <g className="sway sway-2">
        <path d="M252 320c16-34 44-62 78-82 14-8 28-12 42-14" stroke="#EDB660" strokeWidth="1.9" strokeLinecap="round" />
        <Leaf x={292} y={282} rotate={-36} scale={0.8} filled tone="gold" />
        <Leaf x={322} y={258} rotate={-66} scale={0.74} tone="gold" />
        <Leaf x={352} y={236} rotate={-24} scale={0.66} filled tone="gold" />
        <Leaf x={300} y={270} rotate={48} scale={0.56} tone="rose" />
      </g>

      {/* left shoot */}
      <g className="sway sway-3">
        <path d="M208 322c-16-38-42-70-76-94-12-8-24-13-36-16" stroke="#EDB660" strokeWidth="1.9" strokeLinecap="round" />
        <Leaf x={182} y={286} rotate={-146} scale={0.8} filled tone="gold" />
        <Leaf x={152} y={262} rotate={-112} scale={0.72} tone="rose" />
        <Leaf x={120} y={234} rotate={-158} scale={0.66} filled tone="rose" />
        <Leaf x={168} y={272} rotate={-62} scale={0.52} tone="gold" />
      </g>

      {/* small sprout at the base */}
      <g>
        <path d="M184 414c-4-16-12-26-24-34M184 414c6-12 14-20 26-24" stroke="#EDB660" strokeOpacity=".7" strokeWidth="1.4" strokeLinecap="round" />
        <Leaf x={160} y={382} rotate={-142} scale={0.5} filled tone="gold" />
        <Leaf x={210} y={392} rotate={-32} scale={0.5} filled tone="rose" />
      </g>

      {/* falling drops */}
      <g fill="#E29B82">
        <path d="M112 338c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z" opacity=".75" />
        <path d="M356 372c3 5 5 7 5 10a5 5 0 0 1-10 0c0-3 2-5 5-10z" opacity=".55" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Arch scenes for interior page heroes                               */
/* ------------------------------------------------------------------ */

function SmallSprout({ x, y, h, lean = 0, tone = "gold", leaves = 3 }: { x: number; y: number; h: number; lean?: number; tone?: "gold" | "rose" | "bone"; leaves?: number }) {
  const topX = x + lean;
  const topY = y - h;
  const l1 = { x: x + lean * 0.35, y: y - h * 0.42 };
  const l2 = { x: x + lean * 0.72, y: y - h * 0.74 };
  const l3 = { x: topX, y: topY };
  return (
    <g>
      <path d={`M${x} ${y}C${x + lean * 0.1} ${y - h * 0.35} ${x + lean * 0.55} ${y - h * 0.7} ${topX} ${topY}`} stroke="#EDB660" strokeWidth="1.8" strokeLinecap="round" />
      <Leaf x={l1.x} y={l1.y} rotate={-138} scale={0.56} filled tone={tone} />
      {leaves > 1 && <Leaf x={l1.x} y={l1.y} rotate={-38} scale={0.5} tone="gold" />}
      {leaves > 2 && <Leaf x={l2.x} y={l2.y} rotate={-150} scale={0.48} filled tone={tone === "gold" ? "rose" : "gold"} />}
      {leaves > 3 && <Leaf x={l2.x} y={l2.y} rotate={-52} scale={0.44} tone="gold" />}
      <Leaf x={l3.x} y={l3.y} rotate={-118} scale={0.5} filled tone="gold" />
      <Leaf x={l3.x} y={l3.y} rotate={-32} scale={0.46} filled tone={tone} />
    </g>
  );
}

export function ArchOutline({ inner = false }: { inner?: boolean }) {
  return inner ? (
    <path d="M62 522V246a168 168 0 0 1 336 0v276" stroke="#EDB660" strokeOpacity=".22" strokeWidth="1" strokeDasharray="2 8" strokeLinecap="round" />
  ) : (
    <path d="M38 522V242a202 202 0 0 1 404 0v280" stroke="#EDB660" strokeOpacity=".5" strokeWidth="1.4" />
  );
}

export type ArchVariant = "pilot" | "give" | "volunteer" | "partner" | "involved";

export function ArchScene({ variant, className = "" }: { variant: ArchVariant; className?: string }) {
  return (
    <svg className={`arch-scene ${className}`} viewBox="0 0 480 580" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={`as-glow-${variant}`} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#EDB660" stopOpacity=".2" />
          <stop offset="60%" stopColor="#C0643F" stopOpacity=".07" />
          <stop offset="100%" stopColor="#150B11" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`as-clip-${variant}`}>
          <path d="M40 522V242a200 200 0 0 1 400 0v280Z" />
        </clipPath>
      </defs>

      <circle cx="240" cy="262" r="212" fill={`url(#as-glow-${variant})`} />
      <ArchOutline />
      <ArchOutline inner />

      <g clipPath={`url(#as-clip-${variant})`}>
        {/* water / ground lines common to every scene */}
        <g stroke="#EDB660" strokeLinecap="round">
          <path d="M60 512c30-8 54-8 84 0s54 8 84 0 54-8 84 0 54 8 84 0" strokeOpacity=".38" strokeWidth="1.3" />
          <path d="M96 530c22-6 40-6 62 0s40 6 62 0 40-6 62 0 40 6 62 0" strokeOpacity=".2" strokeWidth="1.1" />
          <ellipse cx="240" cy="514" rx="120" ry="12" strokeOpacity=".16" strokeWidth="1" />
        </g>

        {variant === "pilot" && (
          <g>
            <circle cx="240" cy="286" r="104" fill="#EDB660" fillOpacity=".06" />
            <circle cx="240" cy="286" r="104" stroke="#EDB660" strokeOpacity=".22" strokeWidth="1" strokeDasharray="2 7" />
            <SmallSprout x={136} y={508} h={210} lean={-16} tone="gold" leaves={3} />
            <SmallSprout x={198} y={508} h={292} lean={12} tone="rose" leaves={4} />
            <SmallSprout x={262} y={508} h={236} lean={-8} tone="gold" leaves={3} />
            <SmallSprout x={330} y={508} h={182} lean={20} tone="rose" leaves={3} />
            <g fill="#EDB660">
              <circle cx="112" cy="188" r="2" opacity=".7" />
              <circle cx="374" cy="156" r="1.6" opacity=".6" />
              <circle cx="352" cy="232" r="2.2" opacity=".45" />
              <circle cx="146" cy="128" r="1.4" opacity=".55" />
            </g>
          </g>
        )}

        {variant === "give" && (
          <g>
            <circle cx="240" cy="286" r="104" fill="#EDB660" fillOpacity=".06" />
            <circle cx="240" cy="286" r="104" stroke="#EDB660" strokeOpacity=".22" strokeWidth="1" strokeDasharray="2 7" />
            {/* pitcher */}
            <g stroke="#EDB660" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
              <path d="M154 232c-28 10-42 44-34 78 8 30 36 40 58 32 22 8 50-2 58-32 8-34-6-68-34-78" fill="#EDB660" fillOpacity=".09" />
              <path d="M164 232h34l-4 16h-26l-4-16z" fill="#1E1018" />
              <path d="M198 242c26 4 40 24 34 50-4 18-18 28-34 30" strokeOpacity=".7" />
              <path d="M150 270c12 8 26 10 44 4" strokeOpacity=".3" strokeWidth="1.2" />
              <path d="M146 300c16 8 34 10 52 2" strokeOpacity=".3" strokeWidth="1.2" />
            </g>
            {/* pouring stream + drops */}
            <path d="M206 262C252 296 278 352 286 442" stroke="#E29B82" strokeWidth="2" strokeLinecap="round" strokeOpacity=".85" />
            <g fill="#E29B82">
              <path d="M232 326c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z" opacity=".8" />
              <path d="M270 392c3 5 5 7 5 10a5 5 0 0 1-10 0c0-3 2-5 5-10z" opacity=".65" />
              <path d="M300 452c3 5 5 7 5 10a5 5 0 0 1-10 0c0-3 2-5 5-10z" opacity=".5" />
            </g>
            {/* sprout drinking the water */}
            <SmallSprout x={300} y={508} h={92} lean={-12} tone="gold" leaves={3} />
            <ellipse cx="298" cy="508" rx="46" ry="7" stroke="#EDB660" strokeOpacity=".4" strokeWidth="1.1" />
            <g fill="#EDB660">
              <circle cx="120" cy="172" r="2" opacity=".6" />
              <circle cx="356" cy="182" r="1.7" opacity=".55" />
              <circle cx="132" cy="356" r="1.5" opacity=".45" />
            </g>
          </g>
        )}

        {variant === "volunteer" && (
          <g>
            {/* lamp */}
            <circle cx="240" cy="300" r="108" fill="#EDB660" fillOpacity=".07" />
            <circle cx="240" cy="300" r="108" stroke="#EDB660" strokeOpacity=".2" strokeWidth="1" strokeDasharray="2 7" />
            <g stroke="#EDB660" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {/* rays */}
              <g strokeOpacity=".65">
                <path d="M240 168v-22M198 180l-12-18M282 180l12-18M166 214l-18-12M314 214l18-12M160 256h-22M320 256h22" />
              </g>
              {/* flame */}
              <path d="M240 306c-24-20-28-52-6-84 8 18 26 26 26 50 0 18-10 30-20 34z" fill="#EDB660" fillOpacity=".92" stroke="none" />
              <path d="M240 302c-10-9-12-24-2-38 4 10 12 14 12 26 0 8-4 12-10 12z" fill="#FBEBD0" stroke="none" />
              {/* lamp body */}
              <ellipse cx="240" cy="386" rx="106" ry="18" fill="#1E1018" />
              <path d="M134 386c8 42 48 66 106 66s98-24 106-66" fill="#EDB660" fillOpacity=".1" />
              <path d="M240 452v30M196 492h88" />
              <path d="M118 356c-14 8-18 20-8 34 6 8 16 12 26 12" strokeOpacity=".75" />
              <path d="M180 398c14 14 36 22 60 22s46-8 60-22" strokeOpacity=".35" strokeWidth="1.2" />
            </g>
            <g fill="#EDB660">
              <circle cx="130" cy="182" r="2" opacity=".65" />
              <circle cx="356" cy="150" r="1.6" opacity=".55" />
              <circle cx="378" cy="248" r="2" opacity=".45" />
              <circle cx="104" cy="268" r="1.4" opacity=".5" />
            </g>
          </g>
        )}

        {variant === "partner" && (
          <g>
            <circle cx="240" cy="296" r="104" fill="#EDB660" fillOpacity=".06" />
            <circle cx="240" cy="296" r="104" stroke="#EDB660" strokeOpacity=".22" strokeWidth="1" strokeDasharray="2 7" />
            {/* two branches leaning together, crowns meeting */}
            <g stroke="#EDB660" strokeWidth="2" strokeLinecap="round">
              <path d="M156 508C160 420 184 330 226 236c10-22 22-38 36-52" />
              <path d="M324 508C320 420 296 330 254 236c-10-22-22-38-36-52" />
              <path d="M252 204c-8-10-14-22-14-36M262 190c8-6 18-10 28-10" strokeOpacity=".7" strokeWidth="1.5" />
            </g>
            <Leaf x={196} y={356} rotate={-128} scale={0.68} filled tone="gold" />
            <Leaf x={212} y={298} rotate={-46} scale={0.58} tone="gold" />
            <Leaf x={284} y={356} rotate={-52} scale={0.68} filled tone="rose" />
            <Leaf x={268} y={298} rotate={-134} scale={0.58} tone="rose" />
            <Leaf x={244} y={214} rotate={-126} scale={0.56} filled tone="gold" />
            <Leaf x={266} y={188} rotate={-34} scale={0.56} filled tone="rose" />
            {/* roots meeting */}
            <g stroke="#EDB660" strokeOpacity=".65" strokeWidth="1.5" strokeLinecap="round">
              <path d="M156 508c16 10 36 14 56 6M324 508c-16 10-36 14-56 6" />
            </g>
            {/* shared knot */}
            <circle cx="240" cy="496" r="12" stroke="#EDB660" strokeOpacity=".7" strokeWidth="1.3" />
            <circle cx="240" cy="496" r="3.2" fill="#EDB660" fillOpacity=".8" />
            <g fill="#EDB660">
              <circle cx="122" cy="170" r="2" opacity=".65" />
              <circle cx="360" cy="170" r="2" opacity=".65" />
              <circle cx="392" cy="264" r="1.6" opacity=".5" />
              <circle cx="88" cy="264" r="1.6" opacity=".5" />
            </g>
          </g>
        )}

        {variant === "involved" && (
          <g>
            {/* three hanging lanterns: give, volunteer, partner */}
            <g stroke="#EDB660" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M240 88v40M120 130v72M360 130v100" strokeOpacity=".55" />
              {/* centre lantern */}
              <g>
                <path d="M212 146h56M218 146l-8 28h44l-8-28" fill="#EDB660" fillOpacity=".12" />
                <path d="M210 174h60v74h-60z" fill="#EDB660" fillOpacity=".1" />
                <path d="M204 248h72M216 262h48l-8 18h-32l-8-18z" />
                <circle cx="240" cy="206" r="16" fill="#EDB660" fillOpacity=".9" stroke="none" />
                <circle cx="240" cy="206" r="26" strokeOpacity=".35" strokeDasharray="2 6" />
              </g>
              {/* left lantern */}
              <g>
                <path d="M96 222h48M102 222l-7 24h38l-7-24" fill="#EDB660" fillOpacity=".12" />
                <path d="M94 246h52v60h-52z" fill="#EDB660" fillOpacity=".1" />
                <path d="M90 312h60M100 324h40l-6 14h-28l-6-14z" />
                <circle cx="120" cy="272" r="13" fill="#E29B82" fillOpacity=".9" stroke="none" />
                <circle cx="120" cy="272" r="22" strokeOpacity=".35" strokeDasharray="2 6" />
              </g>
              {/* right lantern */}
              <g>
                <path d="M336 250h48M342 250l-7 24h38l-7-24" fill="#EDB660" fillOpacity=".12" />
                <path d="M334 274h52v60h-52z" fill="#EDB660" fillOpacity=".1" />
                <path d="M330 340h60M340 352h40l-6 14h-28l-6-14z" />
                <circle cx="360" cy="300" r="13" fill="#EDB660" fillOpacity=".9" stroke="none" />
                <circle cx="360" cy="300" r="22" strokeOpacity=".35" strokeDasharray="2 6" />
              </g>
            </g>
            <g fill="#EDB660">
              <circle cx="96" cy="404" r="2" opacity=".55" />
              <circle cx="386" cy="404" r="2" opacity=".55" />
              <circle cx="240" cy="430" r="1.6" opacity=".5" />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
}
