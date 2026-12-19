"use client";

import { useEffect, useRef } from "react";

// Decorative hero background: grid, vignettes, one canvas (silk ribbons, sparkles, constellations),
// glass shapes, dot matrix, "+" marks and brackets. Nothing here is interactive or announced.

type RGB = [number, number, number];
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
const lerp = (a: RGB, b: RGB, t: number): RGB => a.map((v, i) => Math.round(v + (b[i] - v) * t)) as RGB;
const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

const BLUE = hex("#5B6CFF"), VIOLET = hex("#A78BFA");
const RIBBONS = [
  { left: true, c1: hex("#3B4BFF"), c2: hex("#8FB4FF"), cy: 0.45, seed: 0 },
  { left: false, c1: hex("#F4A38C"), c2: hex("#C9B6F2"), cy: 0.5, seed: 2.3 },
];

// Constellations as fractions of the hero box: top-right, left-middle, bottom-middle.
const STARS = [
  { pts: [[0.58, 0.18], [0.61, 0.2], [0.64, 0.22], [0.66, 0.25], [0.6, 0.26], [0.67, 0.33], [0.63, 0.3]], links: [[0, 1], [1, 2], [2, 3], [1, 4], [4, 6], [6, 5], [3, 5], [2, 6]] },
  { pts: [[0.33, 0.29], [0.35, 0.25], [0.37, 0.25], [0.34, 0.33]], links: [[0, 1], [1, 2], [0, 3]] },
  { pts: [[0.52, 0.85], [0.54, 0.79], [0.56, 0.84], [0.58, 0.82]], links: [[0, 1], [1, 2], [2, 3], [0, 2]] },
];

const TRAVEL = 9000; // ms for a wave to travel one cycle sideways
const FADE = 12000; // ms for the colour cross-fade there and back
const FRAME = 1000 / 45;

type Particle = { r: number; u: number; k: number; v: number; tw: number; s: number; node: boolean };
const makeParticles = (n: number): Particle[] =>
  Array.from({ length: n }, (_, i) => ({
    r: i % 2, u: Math.random(), k: Math.random(), v: 0.000025 + Math.random() * 0.00003,
    tw: Math.random() * 6.28, s: 1 + Math.random() * 1.5, node: i % 10 === 0,
  }));

// Soft glow sprite, rendered once.
function glowSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(225,228,255,1)");
  grd.addColorStop(0.25, "rgba(170,180,255,0.45)");
  grd.addColorStop(1, "rgba(170,180,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return c;
}

type Frame = { w: number; h: number; mobile: boolean; ph: number; amp: number; spread: number };
// y of line k (0..1) at u (0 = outer edge, 1 = inner end behind the badge). The cos term pinches the lines: the silk twist.
function ribbonY(f: Frame, r: (typeof RIBBONS)[number], u: number, k: number) {
  const cy = f.h * r.cy * (f.mobile ? 0.62 : 1); // mobile: keep ribbons up behind the badge, clear of the role list
  const env = 0.55 + 0.45 * Math.sin(u * Math.PI);
  return cy
    + f.amp * env * Math.sin(u * 4.4 - f.ph + r.seed)
    + (k - 0.5) * f.spread * Math.cos(u * 3.2 - f.ph * 0.6 + r.seed)
    + f.amp * 0.12 * Math.sin(u * 9 - f.ph + k * 2.4);
}

function draw(ctx: CanvasRenderingContext2D, glow: HTMLCanvasElement, parts: Particle[], w: number, h: number, t: number, mobile: boolean) {
  ctx.clearRect(0, 0, w, h);
  const f: Frame = {
    w, h, mobile,
    ph: (t / TRAVEL) * Math.PI * 2,
    amp: h * (mobile ? 0.06 : 0.1) * (1 + 0.15 * Math.sin(t / 5200)), // gentle breathing
    spread: h * (mobile ? 0.12 : 0.22),
  };
  const m = 0.5 - 0.5 * Math.cos((t / FADE) * Math.PI * 2); // 0 = own colours, 1 = blue/violet
  const lines = mobile ? 10 : 18;
  const len = w * (mobile ? 0.75 : 0.55); // both ribbons reach just past the centre, behind the badge
  const step = mobile ? 8 : 6;

  ctx.globalCompositeOperation = "lighter";
  ctx.lineWidth = 1;
  const cols = RIBBONS.map((r) => [lerp(r.c1, BLUE, m), lerp(r.c2, VIOLET, m)] as const);
  RIBBONS.forEach((r, ri) => {
    const [c1, c2] = cols[ri];
    const x0 = r.left ? 0 : w;
    const dir = r.left ? 1 : -1;
    // Soft glow band under the lines: two wide, faint strokes along the ribbon's middle.
    for (const [lw, a] of [[f.spread * 0.9, 0.09], [f.spread * 0.35, 0.12]]) {
      const g = ctx.createLinearGradient(x0, 0, x0 + dir * len, 0);
      g.addColorStop(0, rgba(c1, a));
      g.addColorStop(0.8, rgba(c2, a));
      g.addColorStop(1, rgba(c2, 0));
      ctx.strokeStyle = g;
      ctx.lineWidth = lw;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let x = 0; x <= len; x += step * 2) {
        const y = ribbonY(f, r, x / len, 0.5);
        if (x === 0) ctx.moveTo(x0, y); else ctx.lineTo(x0 + dir * x, y);
      }
      ctx.stroke();
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < lines; i++) {
      const k = i / (lines - 1);
      const c = lerp(c1, c2, k);
      const a = 0.18 + 0.27 * Math.sin(k * Math.PI); // capped at 45%
      const g = ctx.createLinearGradient(x0, 0, x0 + dir * len, 0);
      g.addColorStop(0, rgba(c, a));
      g.addColorStop(0.85, rgba(c, a));
      g.addColorStop(1, rgba(c, 0));
      ctx.strokeStyle = g;
      ctx.beginPath();
      for (let x = 0; x <= len; x += step) {
        const y = ribbonY(f, r, x / len, k);
        if (x === 0) ctx.moveTo(x0, y); else ctx.lineTo(x0 + dir * x, y);
      }
      ctx.stroke();
    }
  });

  // Sparkles riding the ribbons, drifting inward and twinkling (0.2–0.9); a few nodes with a soft glow (≤ 60%).
  for (const p of parts) {
    const r = RIBBONS[p.r];
    const u = (p.u + p.v * t) % 1;
    const x = r.left ? u * len : w - u * len;
    const y = ribbonY(f, r, u, p.k);
    const fade = Math.min(1, (1 - u) * 3);
    const a = (0.2 + 0.7 * (0.5 + 0.5 * Math.sin(t / 700 + p.tw))) * fade;
    if (p.node) {
      ctx.globalAlpha = 0.6 * a;
      ctx.drawImage(glow, x - 24, y - 24, 48, 48);
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = rgba(lerp(cols[p.r][1], [255, 255, 255], 0.55), a);
    ctx.beginPath();
    ctx.arc(x, y, p.node ? 2.5 : p.s, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalCompositeOperation = "source-over";
  if (mobile) return;
  ctx.lineWidth = 1;
  STARS.forEach((s, si) => {
    const tw = 0.3 * (0.65 + 0.35 * Math.sin(t / 1800 + si * 2)); // opacity only, peaks at 30%
    const dx = 6 * Math.sin(t / 16000 + si), dy = 5 * Math.cos(t / 19000 + si); // very slow drift
    ctx.strokeStyle = `rgba(201,182,242,${tw * 0.7})`;
    ctx.beginPath();
    for (const [a, b] of s.links) {
      ctx.moveTo(s.pts[a][0] * w + dx, s.pts[a][1] * h + dy);
      ctx.lineTo(s.pts[b][0] * w + dx, s.pts[b][1] * h + dy);
    }
    ctx.stroke();
    s.pts.forEach(([x, y], pi) => {
      ctx.fillStyle = `rgba(201,182,242,${tw * (0.7 + 0.3 * Math.sin(t / 1300 + pi))})`;
      ctx.beginPath();
      ctx.arc(x * w + dx, y * h + dy, 2, 0, Math.PI * 2);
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
    const glow = glowSprite();
    let parts: Particle[] = [];
    let w = 0, h = 0, mobile = false, raf = 0, last = 0, onScreen = true, ready = false, alive = true;
    const start = performance.now();
    const now = () => (still ? 2500 : performance.now() - start); // reduced motion: one fixed frame

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = r.width; h = r.height;
      if (!parts.length || mobile !== w < 760) parts = makeParticles(w < 760 ? 25 : 60);
      mobile = w < 760;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, glow, parts, w, h, now(), mobile);
    };
    const tick = (ts: number) => {
      raf = requestAnimationFrame(tick);
      if (ts - last < FRAME - 2) return; // ~45 fps budget
      last = ts;
      draw(ctx, glow, parts, w, h, now(), mobile);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (ready && !still && onScreen && !document.hidden) raf = requestAnimationFrame(tick);
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); });
    io.observe(canvas);
    document.addEventListener("visibilitychange", run);
    // Start moving only once the page has loaded and gone idle: the first frame is drawn now, static.
    const go = () => { if (alive) { ready = true; run(); } };
    const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 3000 }) : setTimeout(go, 1500));
    if (document.readyState === "complete") idle(); else window.addEventListener("load", idle, { once: true });
    return () => {
      alive = false;
      window.removeEventListener("load", idle);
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

// Faint "+" marks and corner brackets (desktop), as % of the hero box.
const MARKS: { k: "+" | "tl" | "br" | "tr"; x: number; y: number }[] = [
  { k: "+", x: 71, y: 21 }, { k: "+", x: 93, y: 44 }, { k: "+", x: 29, y: 66 },
  { k: "tl", x: 9.5, y: 33 }, { k: "br", x: 13, y: 52 }, { k: "tr", x: 66, y: 70 }, { k: "tl", x: 72, y: 66 },
];
const BRACKET = { tl: "M1 13V1h12", br: "M13 1v12H1", tr: "M1 1h12v12" };

export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* soft violet / blue / coral corner vignettes on the navy base */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 0% 0%, rgb(167 139 250 / 0.13), transparent 40%), radial-gradient(circle at 0% 100%, rgb(59 75 255 / 0.14), transparent 42%), radial-gradient(circle at 100% 100%, rgb(244 163 140 / 0.13), transparent 42%), radial-gradient(circle at 100% 0%, rgb(91 108 255 / 0.08), transparent 35%)" }}
      />
      {/* 1. square grid, faded at the edges */}
      <div
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_70%_65%_at_50%_45%,#000_35%,transparent_100%)]"
        style={{
          backgroundImage: "linear-gradient(rgb(247 243 245 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(247 243 245 / 0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          backgroundPosition: "center top",
        }}
      />
      {/* 5. dot matrix, top right, plus faint marks */}
      <div
        className="absolute top-24 right-[clamp(24px,8vw,140px)] h-[120px] w-[220px] [mask-image:linear-gradient(to_left,#000,transparent)] max-md:hidden"
        style={{ backgroundImage: "radial-gradient(rgb(247 243 245 / 0.08) 1.5px, transparent 1.5px)", backgroundSize: "14px 14px" }}
      />
      {MARKS.map((mk, i) => (
        <svg key={i} viewBox="0 0 14 14" className="absolute size-3.5 max-md:hidden" style={{ left: `${mk.x}%`, top: `${mk.y}%` }}>
          <path d={mk.k === "+" ? "M7 1v12M1 7h12" : BRACKET[mk.k]} fill="none" stroke="rgb(247 243 245 / 0.18)" strokeWidth="1" />
        </svg>
      ))}
      {/* blue glow behind the badge */}
      <div className="absolute top-[300px] left-1/2 size-[400px] -translate-x-1/2 -translate-y-1/2 md:top-[45%] md:size-[700px]" style={{ background: "radial-gradient(closest-side, rgb(59 75 255 / 0.16), transparent)" }} />
      {/* 2 + 3. silk ribbons, sparkles and constellations */}
      <WaveCanvas />
      {/* dark halo so the badge pops off the ribbons */}
      <div className="absolute top-[300px] left-1/2 h-[480px] w-[400px] -translate-x-1/2 -translate-y-1/2 md:top-[400px] md:h-[640px] md:w-[520px]" style={{ background: "radial-gradient(closest-side, rgb(20 17 43 / 0.6), rgb(20 17 43 / 0.3) 70%, transparent)" }} />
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
      <svg viewBox="0 0 100 100" className="float-c absolute top-[18%] left-[5%] w-[34px] md:top-[38%] md:left-[64%] md:w-[56px]">
        <path d="M48 4L86 44L58 96L16 58Z" fill="rgb(143 240 216 / 0.16)" stroke="rgb(247 243 245 / 0.35)" strokeWidth="1" />
        <path d="M48 4L58 96M16 58L86 44" fill="none" stroke="rgb(201 182 242 / 0.35)" strokeWidth="0.8" />
        <path d="M48 4L86 44L58 96Z" fill="rgb(167 139 250 / 0.18)" />
      </svg>
      <svg viewBox="0 0 100 100" className="float-b absolute top-[28%] left-[82%] w-[64px] md:top-[72%] md:left-[60%] md:w-[110px]">
        <path d={ICO_PATH} fill="none" stroke="rgb(201 182 242 / 0.4)" strokeWidth="0.7" />
      </svg>
    </div>
  );
}
