// Story 5 (उतारा) sounds that free libraries don't have: a dholak — one thaap (the low head, "dhum"),
// and a slow wedding-song beat on both heads that a house full of sleeping people should not be hearing.
//   node tools/synth-sfx5.mjs
// Seeded random, so re-running writes the same files (tools/synth-sfx4.mjs is Story 4's set).
import fs from 'node:fs';
import path from 'node:path';
import { SR, root, biquad, filter } from './audio-lib.mjs';

const TAU = Math.PI * 2;
let seed = 20261102;
const rand = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const noise = () => rand() * 2 - 1;
const buf = (sec) => new Float32Array(Math.round(sec * SR));

function writeWav(rel, samples, peakTo = 0.95) {
  let peak = 0;
  for (const s of samples) peak = Math.max(peak, Math.abs(s));
  const gain = peak > 0 ? peakTo / peak : 1;
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((s, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, s * gain)) * 32767), i * 2));
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVE', 8);
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write('data', 36); h.writeUInt32LE(data.length, 40);
  const out = path.join(root, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.concat([h, data]));
  console.log(`ok  ${rel}  (${(samples.length / SR).toFixed(1)}s)`);
}

// The big (bass) head: a palm slap, then a booming tone that bends down as the skin relaxes.
function dhum(s, at, g = 1) {
  const i0 = Math.round(at * SR);
  let ph = 0;
  for (let i = 0; i < 0.7 * SR && i0 + i < s.length; i++) {
    const t = i / SR, f = 70 + 55 * Math.exp(-t / 0.05);
    ph += (TAU * f) / SR;
    s[i0 + i] += g * (Math.sin(ph) * Math.exp(-t / 0.22) * 0.9 + Math.sin(2 * ph) * Math.exp(-t / 0.08) * 0.2);
  }
  for (let i = 0; i < 0.012 * SR; i++) s[i0 + i] += g * noise() * 0.5 * (1 - i / (0.012 * SR));
}

// The small (treble) head: a sharp finger "ta" — a ringing membrane plus a crack of noise.
function ta(s, at, g = 1) {
  const i0 = Math.round(at * SR);
  const fr = [430, 690, 980], am = [0.5, 0.3, 0.15];
  for (let i = 0; i < 0.3 * SR && i0 + i < s.length; i++) {
    const t = i / SR;
    let v = 0;
    fr.forEach((f, k) => { v += am[k] * Math.sin(TAU * f * t) * Math.exp(-t / (0.06 - k * 0.012)); });
    s[i0 + i] += g * (v + noise() * 0.35 * Math.exp(-t / 0.008));
  }
}

// One thaap, alone in the dark.
function thaap() {
  const s = buf(1.2);
  dhum(s, 0.02, 1);
  return filter(s, biquad('hp', 40), biquad('lp', 5000));
}

// A slow, dragging wedding-song beat: dhum . ta ta | dhum . ta . — four bars, a little uneven, as
// if whoever is playing is not quite alive.
function beat() {
  const sec = 8, s = buf(sec), bar = 1.9;
  for (let b = 0; b < 4; b++) {
    const t0 = 0.05 + b * bar + (rand() - 0.5) * 0.04;
    dhum(s, t0, 1);
    ta(s, t0 + bar * 0.5, 0.7);
    ta(s, t0 + bar * 0.68, 0.55);
    dhum(s, t0 + bar * 0.75, 0.6);
    if (b % 2) ta(s, t0 + bar * 0.88, 0.45);
  }
  return filter(s, biquad('hp', 40), biquad('lp', 5500));
}

// A lemon in the ritual circle turning black: one dry "चट्" — a crack and a short sizzle.
function chat() {
  const s = buf(0.5);
  for (let i = 0; i < 0.004 * SR; i++) s[i] += noise() * (1 - i / (0.004 * SR));
  const fizz = filter(Float32Array.from(s, () => noise()), biquad('bp', 3200, 1.2));
  for (let i = 0; i < s.length; i++) s[i] += fizz[i] * 0.25 * Math.exp(-i / (0.09 * SR));
  return filter(s, biquad('hp', 600));
}

// The Ojha's dhuni: a small fire of dung cakes and wood — a soft roar and random pops. Loops (6s).
function dhuni() {
  const X = 1.0, sec = 6, s = buf(sec + X);
  let brown = 0;
  for (let i = 0; i < s.length; i++) { brown = brown * 0.985 + noise() * 0.06; s[i] = brown * 0.6; }
  const roar = filter(s, biquad('lp', 700), biquad('hp', 60));
  for (let k = 0; k < 70; k++) {
    const i0 = Math.floor(rand() * (roar.length - 2000)), g = 0.2 + rand() * 0.8;
    for (let i = 0; i < 0.003 * SR; i++) roar[i0 + i] += noise() * g * Math.exp(-i / (0.0006 * SR));
  }
  const x = Math.round(X * SR), L = roar.length - x, out = new Float32Array(L);
  for (let i = 0; i < L; i++) out[i] = roar[i];
  for (let i = 0; i < x; i++) { const f = i / x; out[i] = roar[L + i] * (1 - f) + roar[i] * f; }
  return out;
}

// Part 5's mandap: a wedding shehnai over its sur (a held Sa), in a courtyard. A double reed: a bright
// harmonic stack through two nasal formants, a little breath, slow vibrato that opens up on long notes,
// meend (glides) from note to note, a breath between phrases. Not a real composition — just a slow
// Pilu-ish wedding phrase on komal ga and dha. ~33s, starts and ends on a rest so it can loop.
function shehnai() {
  const sa = 293.66, beat = 0.46;
  // [semitones from Sa (null = breath), beats]
  const tune = [
    [null, 1], [7, 1], [5, 0.5], [3, 0.5], [2, 1], [0, 2], [2, 0.5], [3, 0.5], [5, 1], [7, 2.5], [null, 0.5],
    [8, 0.5], [7, 0.5], [5, 0.5], [3, 0.5], [2, 1], [3, 1], [0, 3], [null, 1],
    [12, 1.5], [10, 0.5], [8, 1], [7, 1], [5, 0.5], [7, 0.5], [8, 1], [7, 2.5], [null, 0.5],
    [5, 0.5], [3, 0.5], [2, 0.5], [0, 0.5], [-2, 1], [0, 3.5], [null, 1],
    [3, 0.5], [5, 0.5], [7, 1], [10, 1], [8, 0.5], [7, 0.5], [5, 1], [7, 3], [null, 0.5],
    [8, 0.5], [7, 0.5], [5, 0.5], [3, 0.5], [2, 1.5], [3, 0.5], [2, 1], [0, 4], [null, 1.5],
  ];
  const sec = tune.reduce((a, [, b]) => a + b * beat, 0), s = buf(sec), breath = buf(sec);
  // Pitch and loudness curves, sample by sample: glide into each note, vibrato after it settles.
  let i0 = 0, prev = 0, ph = 0, vibPh = 0, amp = 0;
  for (const [n, b] of tune) {
    const len = Math.round(b * beat * SR);
    for (let i = 0; i < len && i0 + i < s.length; i++) {
      const t = i / SR, rest = n === null;
      const target = rest ? prev : n, glide = Math.min(1, t / 0.07);
      const semi = prev + (target - prev) * (1 - Math.pow(1 - glide, 3));
      const vibDepth = Math.min(1, Math.max(0, (t - 0.25) / 0.5)) * 0.18;
      vibPh += (TAU * 5.4) / SR;
      const f = sa * Math.pow(2, (semi + Math.sin(vibPh) * vibDepth) / 12);
      ph += (TAU * f) / SR;
      const want = rest ? 0 : (t > b * beat - 0.04 && i0 + len < s.length ? 0.85 : 1);
      amp += (want - amp) * (want > amp ? 0.0016 : 0.0009);
      let v = 0;
      for (let k = 1; k <= 18 && k * f < 9000; k++) v += Math.sin(k * ph) / Math.pow(k, 0.75);
      s[i0 + i] = v * amp;
      breath[i0 + i] = noise() * amp;
    }
    if (n !== null) prev = n;
    i0 += len;
  }
  const nasal = filter(s, biquad('bp', 1150, 2)), bright = filter(s, biquad('bp', 2700, 3));
  const air = filter(breath, biquad('bp', 3200, 0.9));
  // The sur: Sa held underneath the whole time by the second player, breathing slowly.
  let dph = 0;
  const out = new Float32Array(s.length);
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    dph += (TAU * sa) / SR;
    let d = 0;
    for (let k = 1; k <= 10; k++) d += Math.sin(k * dph) / Math.pow(k, 0.9);
    const dAmp = Math.min(1, t / 1.5, (sec - t) / 1.5) * (0.85 + 0.15 * Math.sin(TAU * 0.11 * t));
    out[i] = s[i] * 0.25 + nasal[i] * 1.6 + bright[i] * 0.8 + air[i] * 0.05 + d * dAmp * 0.06;
  }
  // The courtyard: a few early reflections off the walls.
  const wet = Float32Array.from(out);
  for (const [dt, g] of [[0.021, 0.35], [0.037, 0.28], [0.059, 0.22], [0.083, 0.16], [0.121, 0.1]]) {
    const d = Math.round(dt * SR);
    for (let i = d; i < out.length; i++) wet[i] += out[i - d] * g;
  }
  return filter(wet, biquad('hp', 200), biquad('lp', 8000));
}

// Alta being painted on: three slow wet strokes of a little cotton brush on skin.
function altaBrush() {
  const s = buf(2.0);
  for (const [at, len] of [[0.05, 0.42], [0.62, 0.5], [1.28, 0.55]]) {
    const i0 = Math.round(at * SR), n = Math.round(len * SR);
    for (let i = 0; i < n; i++) {
      const p = i / n, env = Math.sin(Math.PI * p) * (0.7 + 0.3 * Math.sin(TAU * 9 * p));
      s[i0 + i] += noise() * env;
    }
  }
  const hiss = filter(s, biquad('bp', 2400, 0.8)), squish = filter(s, biquad('lp', 700));
  return hiss.map((v, i) => v * 0.7 + squish[i] * 0.5);
}

// Glass bangles (choodiyan) knocking together: tiny bright inharmonic rings, a cluster per movement.
function choodi() {
  const s = buf(1.6), fr = [2870, 4130, 5590, 7020];
  for (const at of [0.03, 0.09, 0.13, 0.55, 0.6, 0.66, 0.72, 1.1, 1.17]) {
    const i0 = Math.round(at * SR), g = 0.4 + rand() * 0.6, detune = 0.97 + rand() * 0.06;
    for (let i = 0; i < 0.25 * SR && i0 + i < s.length; i++) {
      const t = i / SR;
      let v = 0;
      fr.forEach((f, k) => { v += Math.sin(TAU * f * detune * t) * Math.exp(-t / (0.05 - k * 0.008)) / (k + 1); });
      s[i0 + i] += g * (v + noise() * 0.2 * Math.exp(-t / 0.002));
    }
  }
  return filter(s, biquad('hp', 1500));
}

// The trailer's bus stopping hard in the dark: a squeal of brakes, the body lurching, the air brakes letting go.
function busBrake() {
  const s = buf(1.8);
  let ph = 0;
  for (let i = 0; i < 0.75 * SR; i++) {
    const t = i / SR, f = 2350 - 260 * t + 40 * Math.sin(TAU * 7 * t);
    ph += (TAU * f) / SR;
    s[i] += Math.sin(ph) * 0.35 * Math.min(1, t / 0.05) * Math.exp(-t / 0.5);
  }
  for (let i = 0; i < 0.5 * SR; i++) { const t = i / SR, j = Math.round(0.68 * SR) + i; s[j] += Math.sin(TAU * 55 * t) * Math.exp(-t / 0.12) * 0.9; }
  const air = Float32Array.from(s, () => noise());
  const hiss = filter(air, biquad('bp', 4200, 0.9));
  for (let i = 0; i < s.length; i++) { const t = i / SR - 0.85; if (t > 0) s[i] += hiss[i] * 0.6 * Math.min(1, t / 0.03) * Math.exp(-t / 0.35); }
  return filter(s, biquad('hp', 40));
}

// The bus's pneumatic door folding open: a hiss, then the clunk of it stopping.
function busDoor() {
  const s = buf(1.0), hiss = filter(Float32Array.from(s, () => noise()), biquad('bp', 3000, 0.8));
  for (let i = 0; i < s.length; i++) { const t = i / SR; s[i] += hiss[i] * 0.7 * Math.min(1, t / 0.02) * Math.exp(-t / 0.22); }
  const i0 = Math.round(0.38 * SR);
  for (let i = 0; i < 0.25 * SR; i++) { const t = i / SR; s[i0 + i] += (Math.sin(TAU * 120 * t) * 0.8 + noise() * 0.4 * Math.exp(-t / 0.004)) * Math.exp(-t / 0.06); }
  return filter(s, biquad('hp', 60));
}

// Order matters: the seeded random runs through these in sequence, so new sounds go at the end.
writeWav('soundeffect/foley/dholak-thaap.wav', thaap(), 0.9);
writeWav('soundeffect/foley/dholak-beat.wav', beat(), 0.85);
writeWav('soundeffect/foley/nimbu-chat.wav', chat(), 0.8);
writeWav('soundeffect/foley/dhuni-fire.wav', dhuni(), 0.7);
writeWav('soundeffect/foley/shehnai-wedding.wav', shehnai(), 0.8);
writeWav('soundeffect/foley/alta-brush.wav', altaBrush(), 0.6);
writeWav('soundeffect/foley/choodi.wav', choodi(), 0.7);
writeWav('soundeffect/foley/bus-brake.wav', busBrake(), 0.85);
writeWav('soundeffect/foley/bus-door.wav', busDoor(), 0.8);
