// Story 6 (चौथा कंधा) Part 3 v2 sounds the libraries don't have. Written to story6/voiceover/part3/fx/.
//   tanpura-yaad.wav  the only music in the part: a soft tanpura drone under Amma's remembered rule (the
//                     "memory" beat, S1 P1's music-only-in-memory rule). Four strings plucked in turn, Pa Sa Sa
//                     low-Sa, each ringing long with the buzzy jawari shimmer; ~9 s, quiet, cut hard in the edit.
//   node tools/synth-sfx6p3.mjs
// Seeded random, so re-running writes the same file.
import path from 'node:path';
import { SR, root, writeWavStereo } from './audio-lib.mjs';

const TAU = Math.PI * 2;
let seed = 20261115;
const rand = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const LEN = 9.0;
const n = Math.round(LEN * SR);
const L = new Float32Array(n), R = new Float32Array(n);

// One pluck: a harmonic-rich string with a slow decay; the jawari makes the upper partials swell and shimmer a
// moment after the attack instead of dying first.
const pluck = (t0, f, gain, pan) => {
  const i0 = Math.round(t0 * SR);
  const det = 1 + (rand() - 0.5) * 0.0015;
  const pl = Math.cos(((pan + 1) / 2) * (Math.PI / 2)), pr = Math.sin(((pan + 1) / 2) * (Math.PI / 2));
  for (let i = i0; i < n; i++) {
    const t = (i - i0) / SR;
    const env = Math.min(1, t / 0.01) * Math.exp(-t / 3.2);
    if (env < 1e-4) break;
    const jaw = 0.35 + 0.65 * Math.sin(Math.min(1, t / 1.6) * Math.PI) ** 2;
    let v = 0;
    for (let h = 1; h <= 14; h++) {
      const amp = (1 / h) * (h > 3 ? jaw : 1) * (h % 2 ? 1 : 0.8);
      v += amp * Math.sin(TAU * f * det * h * t + h * 0.7);
    }
    v *= env * gain;
    L[i] += v * pl;
    R[i] += v * pr;
  }
};

// Sa = C#3 (a low, warm drone that sits under an old woman's voice); Pa a fourth below Sa, then Sa, Sa, low Sa.
const SA = 138.59;
const strings = [[SA * 0.75, -0.35], [SA, 0.15], [SA, 0.3], [SA / 2, -0.1]];
for (let c = 0; c * 4.4 < LEN; c++) {
  strings.forEach(([f, pan], k) => pluck(c * 4.4 + k * 1.1 + (rand() - 0.5) * 0.03, f, k === 3 ? 0.9 : 0.6, pan));
}

let pk = 0;
for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
const g = 0.7 / pk;
// A short fade at both ends so the hard cut in the edit is the only cut.
const fade = Math.round(0.4 * SR);
for (let i = 0; i < n; i++) {
  const e = Math.min(1, i / fade, (n - 1 - i) / fade);
  L[i] *= g * e;
  R[i] *= g * e;
}
const rel = 'story6/voiceover/part3/fx/tanpura-yaad.wav';
writeWavStereo(path.join(root, rel), L, R);
console.log(`ok  ${rel}  (${LEN.toFixed(2)}s)`);
