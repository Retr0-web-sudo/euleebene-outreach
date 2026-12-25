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
