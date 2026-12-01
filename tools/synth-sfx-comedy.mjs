// Comedy Story 1 (डॉक्टर साहिबा का बर्थडे) sounds that free libraries don't have: टर्रू's "टर्र", Khanna Ma'am's
// glasses glint, "Happy Birthday" plucked on a ukulele, the lab fridge opening, Riya crunching chips.
//   node tools/synth-sfx-comedy.mjs
// Seeded random, so re-running writes the same files.
import fs from 'node:fs';
import path from 'node:path';
import { SR, root, biquad, filter } from './audio-lib.mjs';

const TAU = Math.PI * 2;
let seed = 20261029;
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

// Adds a decaying sum of sine modes into `s` starting at `at` seconds.
function modes(s, at, freqs, amps, decays, gain = 1, len = 0.6) {
  const i0 = Math.round(at * SR), n = Math.min(s.length - i0, Math.round(len * SR));
  for (let k = 0; k < freqs.length; k++) {
    const w = (TAU * freqs[k]) / SR, ph = rand() * TAU;
    for (let i = 0; i < n; i++) s[i0 + i] += gain * amps[k] * Math.sin(w * i + ph) * Math.exp((-decays[k] * i) / SR);
  }
}

// A cartoon frog: a buzzy throat tone rolled ~30 times a second (the "र्र"), pitch dipping, through two
// mouth formants. `parts` = [start, length, pitch] per syllable, so one call makes "टर्र" or "रि-बिट".
function croak(parts) {
  const s = buf(parts.reduce((a, [at, len]) => Math.max(a, at + len), 0) + 0.15);
  for (const [at, len, f0] of parts) {
    const i0 = Math.round(at * SR), n = Math.round(len * SR);
    let ph = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR, u = i / n;
      ph += (TAU * f0 * (1 - 0.25 * u)) / SR;
      let saw = 0;
      for (let k = 1; k <= 12; k++) saw += Math.sin(ph * k) / k;
      const roll = Math.max(0, Math.sin(TAU * 31 * t)) ** 3;
      const env = Math.min(1, t / 0.012) * Math.min(1, (n - i) / (0.03 * SR));
      s[i0 + i] += saw * (0.25 + 0.75 * roll) * env;
    }
  }
  const a = filter(s, biquad('bp', 520, 2.2)), b = filter(s, biquad('bp', 1250, 3));
  return a.map((v, i) => v + b[i] * 0.6);
}

// Khanna Ma'am pushing her glasses down: a tiny bright glint, two notes.
function ting() {
  const s = buf(0.9);
  modes(s, 0, [3520, 5274, 7040, 9960], [0.5, 0.25, 0.15, 0.08], [9, 14, 20, 30], 1, 0.9);
  modes(s, 0.07, [4186, 6272], [0.25, 0.1], [12, 22], 1, 0.8);
  return s;
}

// Karplus-Strong plucked string into `s` at `at` seconds.
function pluck(s, at, freq, gain = 1, decay = 0.996, len = 1.6) {
  const N = Math.max(2, Math.round(SR / freq)), ring = Float32Array.from({ length: N }, () => noise());
  const i0 = Math.round(at * SR), n = Math.min(s.length - i0, Math.round(len * SR));
  let prev = 0;
  for (let i = 0; i < n; i++) {
    const k = i % N, v = ring[k];
    ring[k] = decay * 0.5 * (v + prev);
    prev = v;
    s[i0 + i] += v * gain * Math.min(1, i / 30);
  }
}

// "Happy Birthday" (traditional, public domain) on a ukulele: plucked melody, strummed chords, 3/4.
function happyBirthday() {
  const beat = 0.42, hz = (m) => 440 * 2 ** ((m - 69) / 12);
  const C4 = 60, D4 = 62, E4 = 64, F4 = 65, G4 = 67, A4 = 69, Bb4 = 70, C5 = 72;
  const tune = [
    [C4, 0.75], [C4, 0.25], [D4, 1], [C4, 1], [F4, 1], [E4, 2],
    [C4, 0.75], [C4, 0.25], [D4, 1], [C4, 1], [G4, 1], [F4, 2],
    [C4, 0.75], [C4, 0.25], [C5, 1], [A4, 1], [F4, 1], [E4, 1], [D4, 2],
    [Bb4, 0.75], [Bb4, 0.25], [A4, 1], [F4, 1], [G4, 1], [F4, 3],
  ];
  const CH = { F: [65, 69, 72, 77], C: [60, 64, 67, 72], Bb: [58, 65, 70, 74] };
  const chords = [[1, 'F'], [4, 'C'], [7, 'C'], [10, 'F'], [13, 'F'], [16, 'Bb'], [19, 'F'], [21, 'C'], [22, 'F']];
  const total = tune.reduce((a, [, b]) => a + b, 0);
  const s = buf(total * beat + 2.2);
  let b = 0;
  for (const [m, len] of tune) { pluck(s, b * beat, hz(m + 12), 0.9, 0.997, 1.4); b += len; }
  for (const [at, c] of chords) {
    CH[c].forEach((m, k) => pluck(s, at * beat + k * 0.018, hz(m), 0.35, 0.995, 1.2));
    CH[c].forEach((m, k) => pluck(s, (at + 1.5) * beat + k * 0.014, hz(m), 0.18, 0.994, 0.8));
  }
  return filter(s, biquad('hp', 120), biquad('lp', 6000));
}

// The lab fridge: the rubber seal letting go ("thup"), a rattle of glass jars, the compressor hum.
function fridgeOpen() {
  const s = buf(1.6);
  for (let i = 0; i < 0.09 * SR; i++) s[i] += noise() * Math.exp(-i / (0.018 * SR)) * 0.8 + Math.sin((TAU * 70 * i) / SR) * Math.exp(-i / (0.04 * SR));
  for (const at of [0.12, 0.16, 0.23]) modes(s, at, [2350, 3410, 5120], [0.12, 0.08, 0.05], [40, 55, 70], 1, 0.3);
  for (let i = Math.round(0.2 * SR); i < s.length; i++) {
    const t = i / SR, e = Math.min(1, (t - 0.2) / 0.3) * Math.min(1, (1.6 - t) / 0.3);
    s[i] += (Math.sin(TAU * 100 * t) * 0.12 + Math.sin(TAU * 200 * t) * 0.05 + noise() * 0.02) * e;
  }
  return filter(s, biquad('hp', 50));
}

// Riya with the chips: a fistful of crunchy bites.
function crunch() {
  const s = buf(1.4);
  for (const at of [0.0, 0.32, 0.58, 0.9]) {
    const i0 = Math.round(at * SR);
    for (let g = 0; g < 26; g++) {
      const j = i0 + Math.round(rand() * 0.16 * SR), n = Math.round((0.002 + rand() * 0.006) * SR), a = 0.3 + rand() * 0.7;
      for (let i = 0; i < n && j + i < s.length; i++) s[j + i] += noise() * a * Math.exp(-i / (0.0015 * SR));
    }
  }
  return filter(s, biquad('hp', 1200), biquad('lp', 9000));
}

writeWav('soundeffect/comedy/frog-tarr.wav', croak([[0, 0.34, 150]]), 0.9);
writeWav('soundeffect/comedy/frog-ribbit.wav', croak([[0, 0.16, 170], [0.22, 0.22, 140]]), 0.9);
writeWav('soundeffect/comedy/glasses-ting.wav', ting(), 0.7);
writeWav('sound/music/happy-birthday-ukulele.wav', happyBirthday(), 0.85);
writeWav('soundeffect/comedy/fridge-open.wav', fridgeOpen(), 0.8);
writeWav('soundeffect/comedy/chips-crunch.wav', crunch(), 0.8);
