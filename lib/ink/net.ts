/**
 * Ink's CNN, run by hand: conv(1→32, 3×3) → ReLU → maxpool 2 → conv(32→64, 3×3) → ReLU → maxpool 2
 * → dense(1600→128) → ReLU → dense(128→10). Weights are the trained PyTorch ones, stored as
 * little-endian float16 in public/labs/ink/weights.f16, in this order. Checked against PyTorch to 1e-2.
 */
export type InkResult = {
  act1: Float32Array; // 32 × 13 × 13
  act2: Float32Array; // 64 × 5 × 5
  hidden: Float32Array; // 128
  probs: number[]; // 10
};

export const INK_PARAMS = 225_034;
export const INK_MULTIPLICATIONS = 26 * 26 * 32 * 9 + 11 * 11 * 64 * 32 * 9 + 1600 * 128 + 128 * 10;

const half = (h: number) => {
  const s = h & 0x8000 ? -1 : 1;
  const e = (h >> 10) & 31;
  const f = h & 1023;
  if (e === 0) return s * f * 5.960464477539063e-8;
  if (e === 31) return f ? NaN : s * Infinity;
  return s * (1 + f / 1024) * 2 ** (e - 15);
};

export const decodeF16 = (buf: ArrayBuffer) => {
  const view = new DataView(buf);
  const out = new Float32Array(buf.byteLength / 2);
  for (let i = 0; i < out.length; i++) out[i] = half(view.getUint16(i * 2, true));
  return out;
};

const convRelu = (inp: Float32Array, C: number, H: number, W: number, w: Float32Array, b: Float32Array, O: number) => {
  const h = H - 2;
  const wd = W - 2;
  const out = new Float32Array(O * h * wd);
  for (let k = 0; k < O; k++)
    for (let y = 0; y < h; y++)
      for (let x = 0; x < wd; x++) {
        let s = b[k];
        for (let c = 0; c < C; c++) {
          const ib = c * H * W;
          const wb = (k * C + c) * 9;
          for (let j = 0; j < 3; j++) {
            const r = ib + (y + j) * W + x;
            const q = wb + j * 3;
            s += inp[r] * w[q] + inp[r + 1] * w[q + 1] + inp[r + 2] * w[q + 2];
          }
        }
        out[(k * h + y) * wd + x] = s > 0 ? s : 0;
      }
  return out;
};

const pool = (a: Float32Array, C: number, H: number, W: number) => {
  const h = H >> 1;
  const w = W >> 1;
  const out = new Float32Array(C * h * w);
  for (let c = 0; c < C; c++)
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = (c * H + 2 * y) * W + 2 * x;
        out[(c * h + y) * w + x] = Math.max(a[i], a[i + 1], a[i + W], a[i + W + 1]);
      }
  return out;
};

const dense = (x: Float32Array, w: Float32Array, b: Float32Array, O: number, relu: boolean) => {
  const N = x.length;
  const out = new Float32Array(O);
  for (let k = 0; k < O; k++) {
    let s = b[k];
    const r = k * N;
    for (let i = 0; i < N; i++) s += x[i] * w[r + i];
    out[k] = relu && s < 0 ? 0 : s;
  }
  return out;
};

export const makeInkNet = (weights: Float32Array) => {
  if (weights.length !== INK_PARAMS) throw new Error(`Ink: ${weights.length} weights, expected ${INK_PARAMS}`);
  let o = 0;
  const take = (n: number) => {
    const a = weights.subarray(o, o + n);
    o += n;
    return a;
  };
  const w1 = take(288), b1 = take(32), w2 = take(18432), b2 = take(64);
  const w3 = take(204800), b3 = take(128), w4 = take(1280), b4 = take(10);
  return (x: Float32Array): InkResult => {
    const act1 = pool(convRelu(x, 1, 28, 28, w1, b1, 32), 32, 26, 26);
    const act2 = pool(convRelu(act1, 32, 13, 13, w2, b2, 64), 64, 11, 11);
    const hidden = dense(act2, w3, b3, 128, true);
    const scores = dense(hidden, w4, b4, 10, false);
    const m = Math.max(...scores);
    const e = Array.from(scores, (s) => Math.exp(s - m));
    const z = e.reduce((a, v) => a + v, 0);
    return { act1, act2, hidden, probs: e.map((v) => v / z) };
  };
};

/** MNIST preprocessing, ported from Ink's canvas.js: crop, fit in 20×20, centre by centre of mass in 28×28. */
export const toMnist = (gray: Float32Array, width: number, height: number) => {
  let minX = width, minY = height, maxX = -1, maxY = -1;
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      if (gray[y * width + x] > 0.08) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
  if (maxX < 0) return null;
  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const scale = 20 / Math.max(bw, bh);
  const nW = Math.max(1, Math.round(bw * scale));
  const nH = Math.max(1, Math.round(bh * scale));
  const offX = Math.floor((28 - nW) / 2);
  const offY = Math.floor((28 - nH) / 2);
  const img = new Float32Array(784);
  for (let ty = 0; ty < nH; ty++)
    for (let tx = 0; tx < nW; tx++) {
      const x0 = minX + Math.floor((tx * bw) / nW);
      const x1 = minX + Math.max(x0 - minX + 1, Math.ceil(((tx + 1) * bw) / nW));
      const y0 = minY + Math.floor((ty * bh) / nH);
      const y1 = minY + Math.max(y0 - minY + 1, Math.ceil(((ty + 1) * bh) / nH));
      let s = 0;
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) s += gray[y * width + x];
      img[(offY + ty) * 28 + offX + tx] = s / ((x1 - x0) * (y1 - y0));
    }
  let t = 0, cx = 0, cy = 0;
  for (let y = 0; y < 28; y++)
    for (let x = 0; x < 28; x++) {
      const v = img[y * 28 + x];
      t += v;
      cx += v * x;
      cy += v * y;
    }
  const sx = Math.round(14 - cx / t);
  const sy = Math.round(14 - cy / t);
  const out = new Float32Array(784);
  for (let y = 0; y < 28; y++)
    for (let x = 0; x < 28; x++) {
      const nx = x + sx;
      const ny = y + sy;
      if (nx >= 0 && nx < 28 && ny >= 0 && ny < 28) out[ny * 28 + nx] = img[y * 28 + x];
    }
  return out;
};
