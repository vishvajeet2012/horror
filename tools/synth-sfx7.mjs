// Story 7 (बत्ती मत बुझाना) sounds the libraries don't have, for the dark in Part 1:
//   soundeffect/foley/barefoot-steps.wav   slow bare feet on a mud floor, circling (stereo pan left → behind → right)
//   soundeffect/foley/old-snore.wav        an old woman's slow snoring, ~3 breaths (ends mid-breath: it stops)
//   soundeffect/foley/razai-drag.wav       a heavy quilt sliding slowly off someone's feet
//   node tools/synth-sfx7.mjs
// Seeded random, so re-running writes the same files.
import path from 'node:path';
import { SR, root, biquad, filter, writeWavStereo } from './audio-lib.mjs';

let seed = 20261107;
const rand = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const noise = () => rand() * 2 - 1;
const buf = (sec) => new Float32Array(Math.round(sec * SR));
const norm = (L, R, peakTo = 0.9) => {
  let pk = 0;
  for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  const g = pk > 0 ? peakTo / pk : 1;
  return [L.map((v) => v * g), R.map((v) => v * g)];
};
const out = (rel, L, R) => {
  const [l, r] = norm(L, R);
  writeWavStereo(path.join(root, rel), l, r);
  console.log(`ok  ${rel}  (${(L.length / SR).toFixed(1)}s)`);
};

// Bare feet: each step = a soft low thud of the heel + a dry scuff of grit, then the toes.
{
  const dur = 6.4, n = Math.round(dur * SR), mono = buf(dur);
  const steps = 9;
  for (let k = 0; k < steps; k++) {
    const at = 0.25 + k * 0.68 + (rand() - 0.5) * 0.08;
    const i0 = Math.round(at * SR);
    for (let j = 0; j < 0.16 * SR && i0 + j < n; j++) {
      const tt = j / SR;
      mono[i0 + j] += Math.sin(2 * Math.PI * (70 + 40 * Math.exp(-tt * 30)) * tt) * Math.exp(-tt * 34) * 0.9;
    }
    const s0 = i0 + Math.round(0.05 * SR);
    for (let j = 0; j < 0.22 * SR && s0 + j < n; j++) mono[s0 + j] += noise() * 0.35 * Math.exp(-(j / SR) * 16);
    const t0 = i0 + Math.round(0.18 * SR);
    for (let j = 0; j < 0.08 * SR && t0 + j < n; j++) mono[t0 + j] += noise() * 0.18 * Math.exp(-(j / SR) * 40);
  }
  const f = filter(mono, biquad('lp', 2600), biquad('hp', 45));
  // Pan: left → behind (both, quieter, duller) → right.
  const L = new Float32Array(n), R = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = i / n; const pan = p < 0.5 ? -1 + p * 2 : (p - 0.5) * 2; // -1 … 1
    const behind = 1 - 0.35 * Math.exp(-((p - 0.5) ** 2) / 0.02);
    L[i] = f[i] * behind * Math.sqrt((1 - pan) / 2);
    R[i] = f[i] * behind * Math.sqrt((1 + pan) / 2);
  }
  out('soundeffect/foley/barefoot-steps.wav', L, R);
}

// Old woman snoring: a throaty flutter on the in-breath, a soft whistle out; the last one cut short.
{
  const dur = 8.0, n = Math.round(dur * SR), m = buf(dur);
  const breaths = [[0.2, 1.4, 1.1], [3.0, 1.5, 1.2], [5.8, 0.9, 0]]; // start, in, out (last: in cut off)
  let ph = 0;
  for (const [at, inn, outt] of breaths) {
    const i0 = Math.round(at * SR), ni = Math.round(inn * SR), no = Math.round(outt * SR);
    for (let j = 0; j < ni; j++) {
      const p = j / ni, env = Math.sin(Math.PI * p) ** 1.4;
      ph += (2 * Math.PI * (34 + 10 * Math.sin(p * Math.PI))) / SR;
      const flutter = 0.6 + 0.4 * Math.sign(Math.sin(ph));
      m[i0 + j] += (noise() * 0.5 + Math.sin(ph * 3) * 0.3) * flutter * env;
    }
    for (let j = 0; j < no; j++) {
      const p = j / no, env = Math.sin(Math.PI * p) * 0.35;
      m[i0 + ni + Math.round(0.15 * SR) + j] += noise() * env * 0.4;
    }
  }
  const f = filter(m, biquad('lp', 900), biquad('hp', 40));
  out('soundeffect/foley/old-snore.wav', f, f.map((v) => v * 0.92));
}

// A heavy razai sliding slowly: soft cloth noise with a slow swell, a little catch near the end.
{
  const dur = 3.0, n = Math.round(dur * SR), m = buf(dur);
  for (let i = 0; i < n; i++) {
    const p = i / n;
    const env = Math.sin(Math.PI * Math.min(1, p * 1.1)) * (0.6 + 0.4 * Math.sin(p * 9));
    m[i] = noise() * env * (p > 0.78 && p < 0.84 ? 1.6 : 1);
  }
  const f = filter(m, biquad('bp', 700, 0.6), biquad('lp', 2400));
  out('soundeffect/foley/razai-drag.wav', f, f.map((v) => v * 0.85));
}
