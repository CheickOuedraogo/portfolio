"use client";

import { useEffect, useRef, useState } from "react";
import { formatNumber, formatPercent, type Locale } from "@/lib/i18n";
import { decodeF16, INK_MULTIPLICATIONS, INK_PARAMS, makeInkNet, toMnist, type InkResult } from "@/lib/ink/net";

const T = {
  fr: { pad: "Zone de dessin : tracez un chiffre de 0 à 9", hint: "Souris ou doigt", clear: "Effacer", waiting: "en attente", draw: "Tracez un chiffre de 0 à 9", conf: "confiance", second: "2e choix", loading: "chargement des poids…", stack: "Activations réelles des couches, empilées en perspective", cap: "activations réelles, couche par couche", input: "entrée · 28 × 28", c1: "conv 1 · 32 cartes 13 × 13", c2: "conv 2 · 64 cartes 5 × 5", d: "dense · 128 neurones", params: "paramètres", mults: "multiplications par passage", last: "dernière inférence", acc: "précision (test MNIST)", deps: "dépendances", none: "aucune", probs: "Probabilités par chiffre" },
  en: { pad: "Drawing area: draw a digit from 0 to 9", hint: "Mouse or finger", clear: "Clear", waiting: "waiting", draw: "Draw a digit from 0 to 9", conf: "confidence", second: "2nd choice", loading: "loading weights…", stack: "Real layer activations, stacked in perspective", cap: "real activations, layer by layer", input: "input · 28 × 28", c1: "conv 1 · 32 maps 13 × 13", c2: "conv 2 · 64 maps 5 × 5", d: "dense · 128 units", params: "parameters", mults: "multiplications per pass", last: "last inference", acc: "accuracy (MNIST test)", deps: "dependencies", none: "none", probs: "Probability per digit" },
};

const paintMaps = (c: HTMLCanvasElement, data: Float32Array, n: number, s: number, cols: number) => {
  const g = c.getContext("2d")!;
  const im = g.createImageData(c.width, c.height);
  let m = 1e-6;
  for (const v of data) if (v > m) m = v;
  const cell = s + 1;
  for (let k = 0; k < n; k++) {
    const ox = (k % cols) * cell, oy = Math.floor(k / cols) * cell;
    for (let y = 0; y < s; y++)
      for (let x = 0; x < s; x++) {
        const i = ((oy + y) * c.width + ox + x) * 4;
        im.data[i] = 255;
        im.data[i + 1] = 79;
        im.data[i + 2] = 0;
        im.data[i + 3] = Math.round(Math.min(1, data[k * s * s + y * s + x] / m) * 255);
      }
  }
  g.putImageData(im, 0, 0);
};

const paintInput = (c: HTMLCanvasElement, x: Float32Array) => {
  const g = c.getContext("2d")!;
  const im = g.createImageData(28, 28);
  for (let i = 0; i < 784; i++) {
    im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = 255;
    im.data[i * 4 + 3] = Math.round(Math.min(1, x[i]) * 255);
  }
  g.putImageData(im, 0, 0);
};

/** A "3" drawn on load so the lab opens mid-use. */
const seed = (g: CanvasRenderingContext2D) => {
  g.beginPath();
  g.moveTo(92, 78);
  g.bezierCurveTo(130, 44, 196, 56, 186, 104);
  g.bezierCurveTo(180, 132, 150, 142, 128, 142);
  g.moveTo(128, 142);
  g.bezierCurveTo(196, 140, 204, 214, 150, 226);
  g.bezierCurveTo(124, 232, 100, 224, 86, 206);
  g.stroke();
};

export function DigitsLab({ locale }: { locale: Locale }) {
  const t = T[locale];
  const pad = useRef<HTMLCanvasElement>(null);
  const cIn = useRef<HTMLCanvasElement>(null);
  const cA1 = useRef<HTMLCanvasElement>(null);
  const cA2 = useRef<HTMLCanvasElement>(null);
  const cH = useRef<HTMLCanvasElement>(null);
  const net = useRef<((x: Float32Array) => InkResult) | null>(null);
  const [result, setResult] = useState<InkResult | null>(null);
  const [ms, setMs] = useState(0);
  const [ready, setReady] = useState(false);

  const g = () => pad.current!.getContext("2d", { willReadFrequently: true })!;
  const brush = (ctx: CanvasRenderingContext2D) => {
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 22;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  };
  const blank = () => {
    const ctx = g();
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, 280, 280);
  };

  const infer = () => {
    if (!net.current) return;
    const src = g().getImageData(0, 0, 280, 280).data;
    const gray = new Float32Array(78400);
    for (let i = 0; i < 78400; i++) gray[i] = src[i * 4] / 255;
    const x = toMnist(gray, 280, 280);
    for (const c of [cIn, cA1, cA2, cH]) c.current?.getContext("2d")?.clearRect(0, 0, c.current.width, c.current.height);
    if (!x) {
      setResult(null);
      setMs(0);
      return;
    }
    const s0 = performance.now();
    const r = net.current(x);
    setMs(performance.now() - s0);
    setResult(r);
    paintInput(cIn.current!, x);
    paintMaps(cA1.current!, r.act1, 32, 13, 6);
    paintMaps(cA2.current!, r.act2, 64, 5, 8);
    paintMaps(cH.current!, r.hidden, 128, 1, 16);
  };

  useEffect(() => {
    blank();
    const ctx = g();
    brush(ctx);
    seed(ctx);
    let alive = true;
    fetch("/labs/ink/weights.f16")
      .then((r) => r.arrayBuffer())
      .then((buf) => {
        if (!alive) return;
        net.current = makeInkNet(decodeF16(buf));
        setReady(true);
        infer();
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const cv = pad.current!;
    let down = false, last: [number, number] = [0, 0], queued = false;
    const at = (e: PointerEvent): [number, number] => {
      const r = cv.getBoundingClientRect();
      return [((e.clientX - r.left) * 280) / r.width, ((e.clientY - r.top) * 280) / r.height];
    };
    const schedule = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        infer();
      });
    };
    const line = (a: [number, number], b: [number, number]) => {
      const ctx = g();
      brush(ctx);
      ctx.beginPath();
      ctx.moveTo(...a);
      ctx.lineTo(...b);
      ctx.stroke();
    };
    const onDown = (e: PointerEvent) => {
      down = true;
      last = at(e);
      cv.setPointerCapture(e.pointerId);
      line(last, last);
      schedule();
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const p = at(e);
      line(last, p);
      last = p;
      schedule();
    };
    const onUp = () => (down = false);
    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerup", onUp);
    cv.addEventListener("pointercancel", onUp);
    return () => {
      cv.removeEventListener("pointerdown", onDown);
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerup", onUp);
      cv.removeEventListener("pointercancel", onUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const order = result ? result.probs.map((p, i) => [p, i] as const).sort((a, b) => b[0] - a[0]) : null;
  const layer = (ref: React.RefObject<HTMLCanvasElement | null>, w: number, h: number, z: number, label: string, half = false) => (
    <div className="layer" style={{ transform: `translateZ(${z}px)`, ...(half ? { bottom: "50%" } : {}) }}>
      <canvas ref={ref} width={w} height={h} />
      <span className="mono">{label}</span>
    </div>
  );

  return (
    <>
      <div className="lab">
        <div className="pad">
          <canvas ref={pad} width={280} height={280} aria-label={t.pad} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <span className="note">{ready ? t.hint : t.loading}</span>
            <button className="kbtn" type="button" onClick={() => { blank(); infer(); }}>{t.clear}</button>
          </div>
        </div>
        <div className="verdict" aria-live="polite">
          <div className="big mono">{order ? order[0][1] : "?"}</div>
          <div className="conf">{order ? `${t.conf} ${formatPercent(locale, order[0][0])}` : t.waiting}</div>
          <div className="alt">{order ? `${t.second} : ${order[1][1]} (${formatPercent(locale, order[1][0])})` : t.draw}</div>
          <ol className="bars mono" aria-label={t.probs} start={0}>
            {Array.from({ length: 10 }, (_, i) => {
              const p = result?.probs[i] ?? 0;
              return (
                <li key={i} className={`bar${order && order[0][1] === i ? " top" : ""}`}>
                  <span>{i}</span>
                  <i><b style={{ width: `${(p * 100).toFixed(1)}%` }} /></i>
                  <em>{result ? formatPercent(locale, p) : "–"}</em>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="stack" role="img" aria-label={t.stack}>
          <div className="layers">
            {layer(cIn, 28, 28, 0, t.input)}
            {layer(cA1, 84, 84, 55, t.c1)}
            {layer(cA2, 48, 48, 110, t.c2)}
            {layer(cH, 32, 16, 165, t.d, true)}
          </div>
          <span className="cap mono">{t.cap}</span>
        </div>
      </div>
      <dl className="readout mono">
        <div><dt>{t.params}</dt><dd>{formatNumber(locale, INK_PARAMS)}</dd></div>
        <div><dt>{t.mults}</dt><dd>{formatNumber(locale, INK_MULTIPLICATIONS)}</dd></div>
        <div><dt>{t.last}</dt><dd>{ms ? `${ms.toLocaleString(locale === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: 1 })} ms` : "–"}</dd></div>
        <div><dt>{t.acc}</dt><dd>{locale === "fr" ? "99,55 %" : "99.55%"}</dd></div>
        <div><dt>{t.deps}</dt><dd>{t.none}</dd></div>
      </dl>
    </>
  );
}
