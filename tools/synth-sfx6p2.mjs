// Story 6 (चौथा कंधा) Part 2 v2 sounds the libraries don't have. All written to story6/voiceover/part2/fx/.
//   chhote-qadam.wav  the sound-only scare: small bare feet coming out of the dark (far left, unclear) to Papa's cot,
//                     closer and closer… and then they just stop (no step away). From barefoot-steps.wav, pitched up
//                     (a child's weight), the gaps made shorter and lighter.
//   rassi-chirr.wav   the cot's jute ropes taking a weight: "चिर्र्…"
//   dhapp.wav         JS1's false scare: a folded bundle of kafan falling off the top shelf: "धप्प"
//   kafan-ffrr.wav    JS1: a long hanging kafan swinging hard at the camera: "फ़्फ़्र्र"
//   lakdi-kadak.wav   JS2 / JS3: bamboo cracking under a jerk or a load: "कड़क"
//   baans-darar.wav   the cliffhanger: bamboo scraping in the gap between the door leaves, right behind Manu's back
//                     (close, centre, a little to the left): "ख्र्र्र…"
//   node tools/synth-sfx6p2.mjs
// Seeded random, so re-running writes the same files.
import path from 'node:path';
import { SR, root, biquad, filter, decodeMono, writeWavStereo } from './audio-lib.mjs';

const TAU = Math.PI * 2;
let seed = 20261114;
const rand = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const noise = () => rand() * 2 - 1;
const buf = (sec) => new Float32Array(Math.round(sec * SR));
const out = (name, L, R = L, peakTo = 0.9) => {
  let pk = 0;
  for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  const g = pk > 0 ? peakTo / pk : 1;
  const rel = `story6/voiceover/part2/fx/${name}`;
  writeWavStereo(path.join(root, rel), L.map((v) => v * g), R.map((v) => v * g));
  console.log(`ok  ${rel}  (${(L.length / SR).toFixed(2)}s)`);
};
const panned = (s, pan) => {
  const L = new Float32Array(s.length), R = new Float32Array(s.length);
  for (let i = 0; i < s.length; i++) {
    const p = ((pan(i) + 1) / 2) * (Math.PI / 2);
    L[i] = s[i] * Math.cos(p);
    R[i] = s[i] * Math.sin(p);
  }
  return [L, R];
};
const roomy = (s, taps) => {
  const o = Float32Array.from(s);
  for (const [dt, g] of taps) {
    const d = Math.round(dt * SR);
    for (let i = d; i < o.length; i++) o[i] += s[i - d] * g;
  }
  return o;
};
const pad = (s, sec) => { const o = new Float32Array(s.length + Math.round(sec * SR)); o.set(s); return o; };

// ---------- Small bare feet in the dark, to Papa's cot… then nothing ----------
{
  // Find the footfalls in the recording, keep each one short, re-space them at a child's pace.
  const src = decodeMono(path.join(root, 'soundeffect/foley/barefoot-steps.wav'), 'asetrate=55566,aresample=44100');
  const env = [], hop = Math.round(0.01 * SR);
  for (let i = 0; i + hop <= src.length; i += hop) { let e = 0; for (let j = i; j < i + hop; j++) e += src[j] * src[j]; env.push(Math.sqrt(e / hop)); }
  const pk = Math.max(...env), onsets = [];
  for (let k = 1; k < env.length; k++) if (env[k] > pk * 0.35 && env[k - 1] <= pk * 0.35 && (!onsets.length || k - onsets[onsets.length - 1] > 18)) onsets.push(k);
  const step = (k) => src.slice(Math.max(0, onsets[k % onsets.length] * hop - Math.round(0.01 * SR)), onsets[k % onsets.length] * hop + Math.round(0.16 * SR));
  const n = 9, dur = 3.6, s = buf(dur);
  let at = 0.1;
  for (let k = 0; k < n; k++) {
    const st = step(k), i0 = Math.round(at * SR), g = 0.35 + 0.65 * (k / (n - 1));
    for (let i = 0; i < st.length && i0 + i < s.length; i++) s[i0 + i] += st[i] * g * Math.min(1, (st.length - i) / (0.04 * SR));
    at += 0.36 - k * 0.006 + (rand() - 0.5) * 0.05;
  }
  const soft = filter(s, biquad('hp', 140), biquad('lp', 5200));
  const r = roomy(pad(soft, 0.5), [[0.017, 0.3], [0.031, 0.2], [0.053, 0.12]]);
  // Out of the dark on the left, closer, ending just right of centre (Papa's cot).
  const [L, R] = panned(r, (i) => -0.85 + 1.15 * Math.min(1, i / (dur * SR * 0.9)));
  out('chhote-qadam.wav', L, R, 0.8);
}

// ---------- The cot's ropes taking a weight: "चिर्र्…" ----------
{
  const dur = 1.3, s = buf(dur), b1 = biquad('bp', 1250, 7), b2 = biquad('bp', 2350, 9), b3 = biquad('bp', 640, 5);
  let ph = 0;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, u = t / dur;
    const rate = 70 + 60 * Math.sin(Math.PI * u) + 15 * Math.sin(TAU * 3 * t);
    ph += rate / SR;
    const pulse = ph % 1 < 0.08 ? (1 - (ph % 1) / 0.08) : 0;
    const env = Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.7;
    const x = pulse * (0.7 + 0.3 * rand()) + noise() * 0.04;
    s[i] = (b1(x) * 1.0 + b2(x) * 0.6 + b3(x) * 0.7) * env;
  }
  const r = roomy(pad(s, 0.3), [[0.012, 0.25], [0.027, 0.15]]);
  const [L, R] = panned(r, () => 0.25);
  out('rassi-chirr.wav', L, R, 0.7);
}

// ---------- A folded bundle of kafan dropping off the shelf: "धप्प" ----------
{
  const s = buf(0.9), lp = biquad('lp', 320), bp = biquad('bp', 900, 0.8);
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    const thump = Math.sin(TAU * (70 + 90 * Math.exp(-t * 30)) * t) * Math.exp(-t * 16);
    const cloth = noise() * Math.exp(-t * 22) * (t < 0.004 ? t / 0.004 : 1);
    s[i] = thump * 1.0 + lp(cloth) * 1.4 + bp(cloth) * 0.35;
  }
  // A softer second settle as the folds slump.
  for (let i = 0; i < 0.2 * SR; i++) { const t = i / SR; s[Math.round(0.12 * SR) + i] += biquad('lp', 400)(noise()) * Math.exp(-t * 30) * 0.3; }
  const r = roomy(pad(s, 0.3), [[0.015, 0.25], [0.034, 0.15]]);
  out('dhapp.wav', r, r.map((v) => v * 0.9), 0.85);
}

// ---------- A hanging kafan swinging hard at us: "फ़्फ़्र्र" ----------
{
  const dur = 1.1, s = buf(dur), bp = biquad('bp', 1100, 0.7), hp = biquad('hp', 2500), lp = biquad('lp', 260);
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, u = t / dur;
    const env = Math.min(1, t / 0.12) ** 2 * Math.exp(-Math.max(0, t - 0.18) * 5);
    const flutter = 0.55 + 0.45 * Math.abs(Math.sin(TAU * (18 - 8 * u) * t));
    const x = noise();
    s[i] = (bp(x) * 1.0 + hp(x) * 0.35 + lp(x) * 1.2) * env * flutter;
  }
  const [L, R] = panned(s, (i) => 0.6 - 0.6 * Math.min(1, i / (0.3 * SR)));
  out('kafan-ffrr.wav', L, R, 0.85);
}

// ---------- Bamboo cracking: "कड़क" ----------
{
  const s = buf(1.0);
  // The crack: a hard transient, then a few splintering clicks, with a hollow woody ring.
  for (let i = 0; i < 0.004 * SR; i++) s[i] += noise() * (1 - i / (0.004 * SR)) * 1.4;
  for (let k = 0; k < 9; k++) {
    const i0 = Math.round((0.006 + k * 0.011 + rand() * 0.006) * SR), g = 0.9 * Math.exp(-k * 0.35);
    for (let i = 0; i < 0.006 * SR; i++) s[i0 + i] += noise() * g * (1 - i / (0.006 * SR));
  }
  for (const [f, a, d] of [[520, 0.55, 22], [910, 0.4, 28], [1480, 0.3, 36], [2300, 0.18, 45], [260, 0.45, 18]]) {
    for (let i = 0; i < 0.6 * SR; i++) s[i] += Math.sin((TAU * f * i) / SR) * a * Math.exp(-(i / SR) * d);
  }
  const d = filter(s, biquad('hp', 90)).map((v) => Math.tanh(v * 1.8));
  out('lakdi-kadak.wav', d, d.map((v) => v * 0.94), 0.95);
}

// ---------- Bamboo scraping in the gap between the door leaves, right behind his back ----------
{
  const dur = 1.9, s = buf(dur), body = biquad('bp', 520, 1.3), grit = biquad('bp', 1900, 1.2), knock = biquad('bp', 210, 5);
  let stick = 1, brown = 0;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    if (i % 640 === 0) stick = 0.35 + rand() * 0.65;
    brown = brown * 0.95 + noise() * 0.12;
    const judder = 0.35 + 0.65 * Math.max(0, Math.sin(TAU * (28 + 10 * Math.sin(TAU * 0.9 * t)) * t)) ** 2 * stick;
    const env = Math.min(1, t / 0.25) * Math.min(1, (dur - t) / 0.35);
    const x = noise();
    const node = ((t * 2.6) % 1) < 0.025 ? noise() * 4 : 0;
    s[i] = (body(x + brown) * 1.5 + grit(x) * 0.7 * stick) * judder * env + knock(node) * env;
  }
  // Wood against wood, close: less muffled than through the wall, a short boxy reflection.
  const w = filter(s, biquad('lp', 3200), biquad('hp', 80));
  const r = roomy(pad(w, 0.25), [[0.008, 0.35], [0.019, 0.2]]);
  const [L, R] = panned(r, () => -0.25);
  out('baans-darar.wav', L, R, 0.85);
}
