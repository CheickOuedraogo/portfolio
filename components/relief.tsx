"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";

type Labels = { place: string; coords: string; clock: string; render: string; perFrame: string; vertices: string; available: string; availability: string; aria: string };

const LABELS: Record<Locale, Labels> = {
  fr: { place: "BOBO-DIOULASSO", coords: "11,18° N · 4,30° O", clock: "heure locale", render: "rendu", perFrame: "ms/image", vertices: "sommets par image", available: "disponible", availability: "stage · freelance · emploi", aria: "Relief rendu en temps réel, avec une ligne de balayage orange" },
  en: { place: "BOBO-DIOULASSO", coords: "11.18° N · 4.30° W", clock: "local time", render: "render", perFrame: "ms/frame", vertices: "vertices per frame", available: "available", availability: "internship · freelance · full-time", aria: "Terrain rendered in real time, with an orange scan line" },
};

/** Value noise + fBm, seeded, so the relief is the same on every visit. */
const makeNoise = () => {
  const P = new Uint8Array(512);
  let s = 1234567;
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) P[i] = p[i & 255];
  const fade = (t: number) => t * t * (3 - 2 * t);
  const hash = (x: number, y: number) => P[(P[x & 255] + y) & 511] / 255;
  const vnoise = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    const u = fade(xf), v = fade(yf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  return (x: number, y: number) => {
    let v = 0, a = 0.5, f = 1;
    for (let o = 0; o < 5; o++) {
      v += a * vnoise(x * f, y * f);
      f *= 2.03;
      a *= 0.5;
    }
    return v;
  };
};

export function Relief({ locale }: { locale: Locale }) {
  const L = LABELS[locale];
  const scope = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fps = useRef<HTMLElement>(null);
  const ms = useRef<HTMLElement>(null);
  const verts = useRef<HTMLElement>(null);
  const clock = useRef<HTMLElement>(null);

  useEffect(() => {
    const cv = canvas.current!;
    const box = scope.current!;
    const ctx = cv.getContext("2d")!;
    const fbm = makeNoise();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, px = 0.5, frames = 0, acc = 0, last = performance.now(), raf = 0, visible = true;
    const t0 = performance.now();

    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(2, devicePixelRatio || 1);
      W = r.width;
      H = r.height;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(performance.now());
    };
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width;
      if (reduce) draw(performance.now());
    };

    const draw = (now: number) => {
      const s0 = performance.now();
      const bg = getComputedStyle(box).backgroundColor;
      const ink = getComputedStyle(document.body).color;
      const t = reduce ? 0 : (now - t0) / 1000;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      const rows = W < 600 ? 34 : 52, step = W < 600 ? 6 : 4, top = H * 0.16, gap = (H * 0.78) / rows, amp = H * 0.34;
      const scan = Math.floor((t * 6) % rows);
      let n = 0;
      for (let r = 0; r < rows; r++) {
        const y0 = top + r * gap, depth = r / rows, pts: number[] = [];
        for (let x = 0; x <= W + step; x += step) {
          const nx = x / W;
          const env = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, nx))), 2.2);
          const h = fbm(nx * 3.2 + px * 0.8, r * 0.09 + t * 0.08);
          const bump = Math.exp(-((nx - 0.64) ** 2) / 0.02) * 0.55 + Math.exp(-((nx - 0.3) ** 2) / 0.05) * 0.25;
          pts.push(x, y0 - (h * 0.7 + bump * h) * amp * env * (0.35 + depth * 0.65));
          n++;
        }
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let i = 0; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.beginPath();
        for (let i = 0; i < pts.length; i += 2) (i ? ctx.lineTo : ctx.moveTo).call(ctx, pts[i], pts[i + 1]);
        const hot = r === scan && !reduce;
        ctx.strokeStyle = hot ? "#ff4f00" : ink;
        ctx.globalAlpha = hot ? 1 : 0.25 + depth * 0.75;
        ctx.lineWidth = hot ? 2 : 1;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      const mx = px * W;
      ctx.strokeStyle = "#ff4f00";
      ctx.globalAlpha = 0.5;
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.moveTo(mx, 0);
      ctx.lineTo(mx, H);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      frames++;
      acc += performance.now() - s0;
      if (now - last > 500 || reduce) {
        if (fps.current) fps.current.textContent = reduce ? "–" : String(Math.round((frames * 1000) / (now - last)));
        if (ms.current) ms.current.textContent = (acc / frames).toFixed(1);
        if (verts.current) verts.current.textContent = n.toLocaleString(locale === "fr" ? "fr-FR" : "en-US");
        frames = 0;
        acc = 0;
        last = now;
      }
    };
    const loop = (now: number) => {
      if (visible) draw(now);
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    cv.addEventListener("pointermove", onMove);
    if (!reduce) raf = requestAnimationFrame(loop);

    const pad = (v: number) => String(v).padStart(2, "0");
    const tick = () => {
      const d = new Date();
      if (clock.current) clock.current.textContent = `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
    };
    tick();
    const timer = setInterval(tick, 1000);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
      ro.disconnect();
      io.disconnect();
      cv.removeEventListener("pointermove", onMove);
    };
  }, [locale]);

  return (
    <div className="scope" ref={scope}>
      <canvas ref={canvas} role="img" aria-label={L.aria} />
      <div className="hud tl mono">{L.place}<br /><b>{L.coords}</b></div>
      <div className="hud tr mono">{L.clock}<br /><b ref={clock}>--:--:--</b> GMT</div>
      <div className="hud bl mono">
        {L.render} <b ref={fps}>--</b> i/s · <b ref={ms}>--</b> {L.perFrame}<br /><b ref={verts}>--</b> {L.vertices}
      </div>
      <div className="hud br mono">{L.available}<br /><b>{L.availability}</b></div>
    </div>
  );
}
