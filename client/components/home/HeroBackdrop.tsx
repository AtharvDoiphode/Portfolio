"use client";

import { useEffect, useRef } from "react";

// Decorative hero background: square grid, one canvas (wave ribbons + constellations), glass shapes, dot matrix.
// Nothing here is interactive or announced.

type RGB = [number, number, number];
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
const mix = (a: RGB, b: RGB, t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",");

const RIBBONS = [
  { from: "left", c1: hex("#3B4BFF"), c2: hex("#9AA2FF"), cy: 0.47, seed: 0 },
  { from: "right", c1: hex("#F4A38C"), c2: hex("#C9B6F2"), cy: 0.6, seed: 2.1 },
] as const;

// Constellations as fractions of the hero box: top-right, left-middle, bottom-middle.
const STARS = [
  { pts: [[0.58, 0.18], [0.61, 0.2], [0.64, 0.22], [0.66, 0.25], [0.6, 0.26], [0.67, 0.33], [0.63, 0.3]], links: [[0, 1], [1, 2], [2, 3], [1, 4], [4, 6], [6, 5], [3, 5], [2, 6]] },
  { pts: [[0.33, 0.29], [0.35, 0.25], [0.37, 0.25], [0.34, 0.33]], links: [[0, 1], [1, 2], [0, 3]] },
  { pts: [[0.52, 0.85], [0.54, 0.79], [0.56, 0.84], [0.58, 0.82]], links: [[0, 1], [1, 2], [2, 3], [0, 2]] },
];

const PERIOD = 14000; // one full phase cycle, ms
const FRAME = 1000 / 45;

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, mobile: boolean) {
  ctx.clearRect(0, 0, w, h);
  const ph = (t / PERIOD) * Math.PI * 2;
  const lines = mobile ? 10 : 18;
  const reach = mobile ? 1 : 0.62; // how far each ribbon runs across the width
  const amp = (mobile ? 0.06 : 0.11) * h * (1 + 0.12 * Math.sin(ph * 0.5)); // gentle breathing
  const step = 6;
  const spread = h * (mobile ? 0.12 : 0.2); // how far the ribbon's lines fan apart

  ctx.globalCompositeOperation = "lighter";
  ctx.lineWidth = 1;
  for (const r of RIBBONS) {
    const len = w * reach;
    const x0 = r.from === "left" ? 0 : w - len;
    const cy = h * r.cy * (mobile ? 0.6 : 1); // mobile: keep ribbons up behind the badge, clear of the role list
    // Fade toward the ribbon's inner end so it dissolves behind the badge.
    for (let i = 0; i < lines; i++) {
      const k = i / (lines - 1);
      const g = ctx.createLinearGradient(x0, 0, x0 + len, 0);
      const c = mix(r.c1, r.c2, k);
      const a = 0.25 + 0.2 * Math.sin(k * Math.PI); // 25–45%
      const [near, far] = r.from === "left" ? [0, 1] : [1, 0];
      g.addColorStop(near, `rgba(${c},${a})`);
      g.addColorStop(0.65, `rgba(${c},${a * 0.8})`);
      g.addColorStop(far, `rgba(${c},0)`);
      ctx.strokeStyle = g;
      ctx.beginPath();
      for (let x = 0; x <= len; x += step) {
        const u = x / len; // 0 at the outer edge
        const px = r.from === "left" ? x0 + x : w - x;
        const env = Math.sin(u * Math.PI * 0.9 + 0.3); // ribbon swells in the middle
        const y = cy
          + amp * env * Math.sin(u * 5.2 + ph + r.seed + k * 0.55)
          + (k - 0.5) * spread * Math.sin(u * 3.1 - ph * 0.6 + r.seed);
        if (x === 0) ctx.moveTo(px, y); else ctx.lineTo(px, y);
      }
      ctx.stroke();
    }
    // A few glowing nodes riding the outer lines.
    for (const [k, u0] of [[0, 0.32], [1, 0.58], [0.5, 0.8]]) {
      const u = (u0 + (t / PERIOD) * 0.04) % 1;
      const x = r.from === "left" ? x0 + u * len : w - u * len;
      const env = Math.sin(u * Math.PI * 0.9 + 0.3);
      const y = cy + amp * env * Math.sin(u * 5.2 + ph + r.seed + k * 0.55)
        + (k - 0.5) * spread * Math.sin(u * 3.1 - ph * 0.6 + r.seed);
      const c = mix(r.c1, r.c2, k);
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 14);
      glow.addColorStop(0, `rgba(${c},0.55)`);
      glow.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(x - 14, y - 14, 28, 28);
      ctx.fillStyle = `rgba(${c},0.9)`;
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.globalCompositeOperation = "source-over";
  if (mobile) return;
  STARS.forEach((s, si) => {
    const tw = 0.3 * (0.65 + 0.35 * Math.sin(t / 1800 + si * 2)); // twinkle: opacity only, peaks at 30%
    ctx.strokeStyle = `rgba(201,182,242,${tw * 0.7})`;
    ctx.beginPath();
    for (const [a, b] of s.links) {
      ctx.moveTo(s.pts[a][0] * w, s.pts[a][1] * h);
      ctx.lineTo(s.pts[b][0] * w, s.pts[b][1] * h);
    }
    ctx.stroke();
    s.pts.forEach(([x, y], pi) => {
      ctx.fillStyle = `rgba(201,182,242,${tw * (0.7 + 0.3 * Math.sin(t / 1300 + pi))})`;
      ctx.beginPath();
      ctx.arc(x * w, y * h, 2, 0, Math.PI * 2);
      ctx.fill();
    });
  });
}

function WaveCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, mobile = false, raf = 0, last = 0, onScreen = true;
    const start = performance.now();

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = r.width; h = r.height; mobile = w < 760;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, w, h, still ? 0 : performance.now() - start, mobile);
    };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < FRAME - 2) return; // ~45 fps budget
      last = now;
      draw(ctx, w, h, now - start, mobile);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!still && onScreen && !document.hidden) raf = requestAnimationFrame(tick);
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); });
    io.observe(canvas);
    document.addEventListener("visibilitychange", run);
    run();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 size-full" />;
}

// Wireframe icosahedron, tilted and projected once at load. Edges join vertices 2 apart.
const PHI = (1 + Math.sqrt(5)) / 2;
const ICO = [[-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0], [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI], [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1]];
const project = ([x, y, z]: number[]) => {
  const a = 0.5, b = 0.35; // rotate around y, then x
  const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a);
  return `${(50 + x1 * 24).toFixed(1)} ${(50 + (y * Math.cos(b) - z1 * Math.sin(b)) * 24).toFixed(1)}`;
};
const ICO_PATH = ICO.flatMap((p, i) =>
  ICO.slice(i + 1).filter((q) => Math.abs(p.reduce((s, v, k) => s + (v - q[k]) ** 2, 0) - 4) < 0.01).map((q) => `M${project(p)}L${project(q)}`),
).join("");

export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* 1. square grid, faded at the edges */}
      <div
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_70%_65%_at_50%_45%,#000_35%,transparent_100%)]"
        style={{
          backgroundImage: "linear-gradient(rgb(247 243 245 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(247 243 245 / 0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          backgroundPosition: "center top",
        }}
      />
      {/* 5. dot matrix, top right */}
      <div
        className="absolute top-24 right-[clamp(24px,8vw,140px)] h-[120px] w-[220px] [mask-image:linear-gradient(to_left,#000,transparent)] max-md:hidden"
        style={{ backgroundImage: "radial-gradient(rgb(247 243 245 / 0.08) 1.5px, transparent 1.5px)", backgroundSize: "14px 14px" }}
      />
      {/* soft glow behind the badge */}
      <div className="absolute top-[300px] left-1/2 size-[400px] -translate-x-1/2 -translate-y-1/2 md:top-[45%] md:size-[700px]" style={{ background: "radial-gradient(closest-side, rgb(59 75 255 / 0.16), transparent)" }} />
      {/* 2 + 3. wave ribbons and constellations */}
      <WaveCanvas />
      {/* 4. glass shapes */}
      <svg viewBox="0 0 100 100" className="float-a absolute top-[44%] left-[3%] w-[70px] md:top-[64%] md:left-[36%] md:w-[110px]">
        <defs>
          <linearGradient id="hb-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8FF0D8" stopOpacity="0.45" />
            <stop offset="0.5" stopColor="#9AA2FF" stopOpacity="0.25" />
            <stop offset="1" stopColor="#F4A3C8" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <path d="M52 8C70 6 90 20 88 42C86 60 96 74 82 88C68 100 44 94 34 82C22 68 4 64 8 44C12 24 34 10 52 8Z" fill="url(#hb-glass)" stroke="rgb(247 243 245 / 0.35)" strokeWidth="0.8" />
        <path d="M30 26C38 18 50 16 58 18" fill="none" stroke="rgb(255 255 255 / 0.5)" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 100 100" className="float-b absolute top-[28%] left-[82%] w-[64px] md:top-[72%] md:left-[60%] md:w-[110px]">
        <path d={ICO_PATH} fill="none" stroke="rgb(201 182 242 / 0.4)" strokeWidth="0.7" />
      </svg>
    </div>
  );
}
