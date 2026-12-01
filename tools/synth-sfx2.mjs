// Story 2 (कठपुतली) sounds that free libraries don't have: ghunghroo, puppet wood, mandir ghanti, thread, boli.
//   node tools/synth-sfx2.mjs
// Seeded random, so re-running writes the same files (tools/synth-sfx.mjs is Story 1's set).
import fs from 'node:fs';
import path from 'node:path';
import { SR, root, biquad, filter } from './audio-lib.mjs';

const TAU = Math.PI * 2;
let seed = 20261014;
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
function modes(s, at, freqs, amps, decays, gain = 1, len = 1.2) {
  const i0 = Math.round(at * SR), n = Math.min(s.length - i0, Math.round(len * SR));
  const ph = freqs.map(() => rand() * TAU);
  for (let k = 0; k < freqs.length; k++) {
    const w = (TAU * freqs[k]) / SR;
    for (let i = 0; i < n; i++) s[i0 + i] += gain * amps[k] * Math.sin(w * i + ph[k]) * Math.exp((-decays[k] * i) / SR);
  }
}

// Small, short early reflections so dry synth hits sit in a room.
function room(s, wet = 0.35, taps = [0.011, 0.019, 0.027, 0.041, 0.058, 0.077]) {
  const out = Float32Array.from(s);
  taps.forEach((d, k) => {
    const o = Math.round(d * SR), g = wet * Math.pow(0.72, k);
    for (let i = o; i < s.length; i++) out[i] += s[i - o] * g;
  });
  return out;
}

// One ankle full of ghunghroo landing: a dozen tiny brass bells, each rattled 2-4 times by its pellet.
function chhan(s, at, gain = 1) {
  for (let b = 0; b < 12; b++) {
    const f = 2600 + rand() * 3800;
    const hits = 2 + Math.floor(rand() * 3);
    let t = at + rand() * 0.02;
    for (let h = 0; h < hits; h++) {
      const g = gain * (0.25 + rand() * 0.35) * Math.pow(0.55, h);
      modes(s, t, [f, f * 1.47, f * 2.09, f * 2.56], [1, 0.6, 0.35, 0.2], [14, 19, 26, 34].map((d) => d * (0.8 + rand() * 0.5)), g, 0.6);
      t += 0.018 + rand() * 0.05;
    }
  }
  // the strike itself: a short bright click
  const i0 = Math.round(at * SR), hp = biquad('hp', 3500);
  for (let i = 0; i < 0.012 * SR && i0 + i < s.length; i++) s[i0 + i] += hp(noise()) * gain * 0.5 * (1 - i / (0.012 * SR));
}

// Light hollow wood knocking on wood: a puppet's joint. `pitch` scales the modes.
function tak(s, at, gain = 1, pitch = 1) {
  modes(s, at, [610, 1330, 2240, 3480].map((f) => f * pitch), [1, 0.75, 0.45, 0.25], [55, 70, 95, 130], gain, 0.25);
  const i0 = Math.round(at * SR), bp = biquad('bp', 2600 * pitch, 1.2);
  for (let i = 0; i < 0.004 * SR && i0 + i < s.length; i++) s[i0 + i] += bp(noise()) * gain * 1.6;
}

// Stick-slip creak: a pulse train whose rate follows `rate(t)`, rung through two wooden resonances.
function creak(s, at, dur, rate, gain = 1, body = [420, 1100]) {
  const i0 = Math.round(at * SR), n = Math.round(dur * SR), pulses = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    ph += rate(t) / SR;
    if (ph >= 1) { ph -= 1; pulses[i] = 0.6 + rand() * 0.4; }
  }
  const a = filter(pulses, biquad('bp', body[0], 6)), b = filter(pulses, biquad('bp', body[1], 8));
  for (let i = 0; i < n && i0 + i < s.length; i++) {
    const env = Math.min(1, i / (0.05 * SR), (n - i) / (0.08 * SR));
    s[i0 + i] += (a[i] * 1.0 + b[i] * 0.7) * gain * env * 6;
  }
}

// Folds anything past `sec` back to the start, so a bed with ringing tails loops without a click.
const loopFold = (s, sec) => {
  const n = Math.round(sec * SR), out = s.slice(0, n);
  for (let i = n; i < s.length; i++) out[i - n] += s[i];
  return out;
};

// 1-2. Single "छन्" (two takes, so repeats don't sound copy-pasted).
for (const name of ['ghunghroo-chhan', 'ghunghroo-chhan-2']) {
  const s = buf(1.0);
  chhan(s, 0.01);
  writeWav(`soundeffect/foley/${name}.wav`, room(s, 0.3), 0.9);
}

// 3-4. A slow dance on the floor above: thud of a bare foot + ghunghroo, in a lazy, dragging taal.
//      "above" is heard through the ceiling (dark, mostly thuds); the plain one is in the same room.
{
  const beat = 0.8, bars = 5, len = beat * 4 * bars;           // 16s loop
  const pattern = [0, 1, 1.5, 2, 3, 3.33];                      // dha . dhin-dhin dha . tak-tak
  const bells = buf(len + 1.5), thuds = buf(len + 1.5);
  for (let b = 0; b < bars; b++) {
    for (const p of pattern) {
      const at = (b * 4 + p) * beat + (rand() - 0.5) * 0.04;
      const g = p % 1 === 0 ? 1 : 0.6;
      chhan(bells, at, g * (0.7 + rand() * 0.3));
      const i0 = Math.round(at * SR);
      for (let i = 0; i < 0.25 * SR; i++) {
        const t = i / SR;
        thuds[i0 + i] += g * (Math.sin(TAU * (75 - 60 * t) * t) * Math.exp(-t * 22) + noise() * 0.15 * Math.exp(-t * 60));
      }
    }
  }
  const near = loopFold(Float32Array.from(bells, (v, i) => v + thuds[i] * 0.35), len);
  writeWav('sound/ambience/ghunghroo-dance.wav', room(filter(near, biquad('hp', 90)), 0.45), 0.8);
  const ceil = filter(Float32Array.from(bells, (v, i) => v * 0.25 + thuds[i] * 1.2), biquad('lp', 1400), biquad('lp', 1800));
  writeWav('sound/ambience/ghunghroo-dance-above.wav', room(loopFold(ceil, len), 0.5), 0.8);
}

// 5-6. "टक": a puppet's wooden head/joint knocking (two pitches).
{
  const a = buf(0.4); tak(a, 0.005); writeWav('soundeffect/foley/wood-tak.wav', room(a, 0.4), 0.9);
  const b = buf(0.4); tak(b, 0.005, 1, 0.86); writeWav('soundeffect/foley/wood-tak-2.wav', room(b, 0.4), 0.9);
}

// 7. "करररक": hundreds of hanging puppets turning their heads at once. Dense wooden clatter swelling
//    and dying, a big friction creak through it, a low thump under the start and a rattle of bells.
{
  const len = 2.6, s = buf(len + 0.5);
  const env = (t) => (t < 0.06 ? t / 0.06 : t < 1.1 ? 1 : Math.max(0, 1 - (t - 1.1) / 1.1));
  let t = 0;
  while (t < len) {
    const rate = 40 + 260 * env(t);
    t += -Math.log(1 - rand()) / rate;
    if (t < len) tak(s, t, (0.2 + rand() * 0.8) * (0.3 + 0.7 * env(t)), 0.6 + rand() * 1.0);
  }
  creak(s, 0.02, 2.2, (u) => 25 + 70 * Math.sin(Math.PI * Math.min(1, u / 2.2)), 0.9);
  creak(s, 0.15, 1.6, (u) => 60 - 25 * u, 0.6, [300, 820]);
  for (let i = 0; i < 0.6 * SR; i++) { const u = i / SR; s[i] += Math.sin(TAU * (55 - 30 * u) * u) * Math.exp(-u * 5) * 0.9; }
  for (let k = 0; k < 5; k++) chhan(s, 0.05 + k * 0.09 + rand() * 0.05, 0.5);
  writeWav('soundeffect/foley/puppets-karak.wav', room(s.map((v) => Math.tanh(v * 1.4)), 0.5), 0.97);
}

// 8. A wooden neck turning slowly: a long dry creak that ends in "करक".
{
  const s = buf(1.7);
  creak(s, 0.0, 1.15, (u) => 14 + 55 * u, 1, [380, 980]);
  tak(s, 1.12, 1.2, 0.8); tak(s, 1.2, 0.9, 0.7);
  writeWav('soundeffect/foley/neck-creak.wav', room(s, 0.35), 0.92);
}

// 9. Mandir ki ghanti: a brass hand bell rung three times, ringing out. Each partial is a slightly
//    detuned pair, so it beats/wobbles like a real bell.
{
  const s = buf(7), f0 = 720;
  const ratios = [0.5, 1, 1.19, 1.5, 2.0, 2.52, 2.68, 3.01, 4.13];
  const amps = [0.3, 1, 0.55, 0.3, 0.5, 0.22, 0.28, 0.16, 0.1];
  const decays = [0.6, 0.9, 1.2, 1.6, 2.0, 2.8, 3.0, 3.8, 5.0];
  [0, 0.62, 1.24, 1.9].forEach((at, k) => {
    const g = k === 3 ? 0.55 : 1;
    const freqs = [], a = [], d = [];
    ratios.forEach((r, j) => {
      const beat = 0.8 + rand() * 2.5;
      freqs.push(f0 * r, f0 * r + beat); a.push(amps[j] * 0.5, amps[j] * 0.5); d.push(decays[j], decays[j]);
    });
    modes(s, at, freqs, a, d, g, 7 - at);
    const i0 = Math.round(at * SR), bp = biquad('bp', 3200, 1);
    for (let i = 0; i < 0.008 * SR; i++) s[i0 + i] += bp(noise()) * g * 0.8;
  });
  writeWav('soundeffect/foley/temple-bell.wav', room(s, 0.5, [0.03, 0.05, 0.08, 0.12, 0.17, 0.23]), 0.9);
}

// 10. Camera REC beep (two short soft beeps).
{
  const s = buf(0.4);
  for (const at of [0.0, 0.16]) {
    const i0 = Math.round(at * SR);
    for (let i = 0; i < 0.07 * SR; i++) { const t = i / SR; s[i0 + i] += Math.sin(TAU * 2950 * t) * Math.min(1, t / 0.004, (0.07 - t) / 0.01); }
  }
  writeWav('soundeffect/glitch/rec-beep.wav', s, 0.5);
}

// 11. Laptop trackpad click (press + release).
{
  const s = buf(0.25), bp = biquad('bp', 4200, 1.5);
  for (const [at, g] of [[0.005, 1], [0.075, 0.6]]) {
    const i0 = Math.round(at * SR);
    for (let i = 0; i < 0.006 * SR; i++) { const t = i / SR; s[i0 + i] += (bp(noise()) * 2 + Math.sin(TAU * 1800 * t) * 0.4) * g * Math.exp(-t * 900); }
  }
  writeWav('soundeffect/foley/laptop-click.wav', s, 0.6);
}

// 12. A thin thread pulled tight: friction hiss that tightens upward, with a faint whining tone.
{
  const s = buf(2.0), n = s.length;
  let ph = 0, prev = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR, u = t / 2.0;
    const f = 1400 + 2600 * u * u;
    ph += (TAU * f) / SR;
    const grain = 0.5 + 0.5 * Math.sin(TAU * (18 + 40 * u) * t);
    const fr = noise() - prev * 0.6; prev = fr;
    s[i] = (fr * 0.5 * grain + Math.sin(ph) * 0.18) * Math.min(1, t / 0.3) * Math.min(1, (2.0 - t) / 0.05);
  }
  writeWav('soundeffect/foley/thread-pull.wav', room(filter(s, biquad('hp', 900)), 0.3), 0.8);
}

// 13. The boli giggle: a puppeteer's reed whistle going "chee-chee-chee", buzzy and nasal.
{
  const s = buf(1.6);
  const syll = [[0.0, 0.13, 1], [0.17, 0.12, 0.9], [0.32, 0.12, 0.85], [0.48, 0.14, 0.75], [0.68, 0.22, 0.6]];
  let ph = 0;
  for (const [at, dur, g] of syll) {
    const i0 = Math.round(at * SR), n = Math.round(dur * SR);
    for (let i = 0; i < n; i++) {
      const u = i / n, f = 1500 + 900 * Math.sin(Math.PI * u) + 250 * (1 - u);
      ph += (TAU * f) / SR;
      const saw = ((ph / TAU) % 1) * 2 - 1;
      s[i0 + i] += saw * g * Math.sin(Math.PI * Math.min(1, u * 1.3));
    }
  }
  const nasal = filter(s, biquad('bp', 2100, 2.5), biquad('bp', 2100, 2));
  writeWav('soundeffect/human/boli-giggle.wav', room(nasal.map((v) => Math.tanh(v * 4)), 0.45), 0.85);
}

// ---------- Part 3 ----------

// 14. The Sutradhar's boli playing a dance: a buzzy reed-whistle tune in a dark scale, 8s loop.
{
  const len = 8, s = buf(len + 0.5), sa = 880;
  const scale = [0, 1, 3, 5, 7, 8, 10, 12];
  const tune = [[4, 0.3], [5, 0.3], [4, 0.4], [3, 1.0], [4, 0.3], [3, 0.3], [2, 0.4], [1, 1.0],
    [2, 0.3], [3, 0.3], [4, 0.4], [6, 1.0], [5, 0.3], [4, 0.3], [3, 0.4], [0, 1.0]];
  let t0 = 0, ph = 0, prevF = sa;
  for (const [deg, dur] of tune) {
    const f = sa * 2 ** (scale[deg] / 12), i0 = Math.round(t0 * SR), n = Math.round(dur * SR);
    for (let i = 0; i < n && i0 + i < s.length; i++) {
      const t = i / SR, glide = Math.min(1, t / 0.04);
      const ff = (prevF + (f - prevF) * glide) * (1 + 0.012 * Math.sin(TAU * 6 * t));
      ph += (TAU * ff) / SR;
      const env = Math.min(1, t / 0.015) * Math.min(1, (dur - t) / 0.05) * (0.8 + 0.2 * Math.sin(TAU * 11 * t));
      s[i0 + i] += (((ph / TAU) % 1) * 2 - 1) * env;
    }
    prevF = f; t0 += dur;
  }
  const nasal = filter(loopFold(s, len), biquad('bp', 2000, 1.8), biquad('bp', 2200, 1.4));
  writeWav('soundeffect/human/boli-tune.wav', room(nasal.map((v) => Math.tanh(v * 5)), 0.4), 0.8);
}

// 15. Shankh (conch) for the mangla aarti: a blown horn that scoops up into its note, breathy, 4s.
{
  const s = buf(4.2);
  let ph = 0;
  const breath = filter(Float32Array.from(s, () => noise()), biquad('bp', 900, 0.8));
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, f = 300 + 34 * Math.min(1, t / 0.35) - (t > 3.4 ? (t - 3.4) * 40 : 0) + Math.sin(TAU * 4.5 * t) * 1.5;
    ph += (TAU * f) / SR;
    let v = 0;
    [1, 0.7, 0.55, 0.35, 0.25, 0.15, 0.08].forEach((a, k) => { v += a * Math.sin(ph * (k + 1)); });
    const env = Math.min(1, t / 0.3) * Math.min(1, (4.0 - t) / 0.6);
    s[i] = (Math.tanh(v * 0.8) + breath[i] * 0.25) * Math.max(0, env);
  }
  writeWav('soundeffect/foley/shankh.wav', room(s, 0.5, [0.03, 0.06, 0.1, 0.15, 0.22, 0.3]), 0.85);
}

// 16. A mirror cracking: a quick crackle of sharp snaps, a thin glassy ring, a low knock under it.
{
  const s = buf(1.6);
  [0, 0.06, 0.1, 0.17, 0.21, 0.24, 0.33, 0.45].forEach((at, k) => {
    const i0 = Math.round(at * SR), g = k === 0 ? 1 : 0.4 + rand() * 0.5, hp = biquad('hp', 2500);
    for (let i = 0; i < 0.008 * SR; i++) s[i0 + i] += hp(noise()) * g * (1 - i / (0.008 * SR));
    modes(s, at, [2500, 4100, 6300, 8700].map((f) => f * (0.9 + rand() * 0.2)), [0.5, 0.4, 0.3, 0.2], [12, 16, 22, 30], g * 0.25, 1.0);
  });
  for (let i = 0; i < 0.3 * SR; i++) { const t = i / SR; s[i] += Math.sin(TAU * (110 - 60 * t) * t) * Math.exp(-t * 20) * 0.6; }
  writeWav('soundeffect/glitch/glass-crack.wav', room(s, 0.4), 0.95);
}

// ---------- Part 4 ----------

// 17. A chisel shaving wood: "स्स्र्र्र्र", three long strokes with stick-slip grain chatter.
{
  const s = buf(3.4);
  for (const [at, dur] of [[0.05, 0.9], [1.15, 0.8], [2.2, 1.0]]) {
    const i0 = Math.round(at * SR), n = Math.round(dur * SR), bp = biquad('bp', 3200, 1.2), lp = biquad('lp', 6000);
    for (let i = 0; i < n; i++) {
      const u = i / n, chatter = 0.55 + 0.45 * Math.sin(TAU * (60 + 40 * u) * (i / SR));
      s[i0 + i] += lp(bp(noise())) * chatter * Math.sin(Math.PI * u) * 1.6;
    }
    creak(s, at, dur, (u) => 90 + 60 * u, 0.25, [700, 1600]);
  }
  writeWav('soundeffect/foley/wood-carve.wav', room(s, 0.35), 0.85);
}

// 18. Termites in old wood: dense tiny dry ticks, 8s loop.
{
  const s = buf(8.3);
  let t = 0;
  while (t < 8) {
    t += -Math.log(1 - rand()) / 35;
    const i0 = Math.round(t * SR), g = 0.2 + rand() * 0.8, f = 2500 + rand() * 3500;
    for (let i = 0; i < 0.006 * SR; i++) s[i0 + i] += Math.sin((TAU * f * i) / SR) * Math.exp(-i / (0.0012 * SR)) * g;
  }
  writeWav('sound/ambience/termites.wav', loopFold(s, 8), 0.6);
}

// 19. Something breathing below, whistling on every breath: "फ़ीइइ… फ़ूउउ…", 6s loop.
{
  const s = buf(6);
  const breath = filter(Float32Array.from(s, () => noise()), biquad('bp', 1400, 1.5));
  let ph = 0;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, cyc = (t % 3) / 3, inhale = cyc < 0.45, u = inhale ? cyc / 0.45 : (cyc - 0.5) / 0.5;
    const env = cyc >= 0.45 && cyc < 0.5 ? 0 : Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
    const f = inhale ? 1500 + 500 * u : 1900 - 700 * u;
    ph += (TAU * f) / SR;
    s[i] = (breath[i] * 0.8 + Math.sin(ph) * 0.35) * env * (inhale ? 0.8 : 1);
  }
  writeWav('soundeffect/human/whistle-breath.wav', room(s, 0.5), 0.8);
}

// 20. A diya catching by itself: a soft whump of flame and a crackle.
{
  const s = buf(1.2), lp = biquad('lp', 900);
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    s[i] = lp(noise()) * Math.min(1, t / 0.05) * Math.exp(-t * 3) * 1.4 + (rand() < 0.002 ? noise() * 0.8 : 0) * Math.exp(-t * 2);
  }
  writeWav('soundeffect/foley/diya-ignite.wav', room(s, 0.3), 0.8);
}

// 21. A hollow wooden moan out of a puppet's dropped jaw: a low "oo" vowel sliding down, in a big room.
{
  const s = buf(3.2);
  let ph = 0;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, f = 150 - 45 * Math.min(1, t / 2.6) + Math.sin(TAU * 5 * t) * 2;
    ph += (TAU * f) / SR;
    s[i] = (((ph / TAU) % 1) * 2 - 1) * Math.min(1, t / 0.15) * Math.min(1, (3.1 - t) / 0.6);
  }
  const oo = filter(s, biquad('bp', 320, 3), biquad('lp', 900));
  writeWav('soundeffect/human/hollow-moan.wav', room(oo.map((v) => Math.tanh(v * 3)), 0.6, [0.04, 0.07, 0.11, 0.16, 0.23, 0.31]), 0.85);
}

// 22. A video call dropping: three falling tones, then line hiss cut.
{
  const s = buf(1.4);
  [[0, 620], [0.28, 520], [0.56, 420]].forEach(([at, f]) => {
    const i0 = Math.round(at * SR);
    for (let i = 0; i < 0.22 * SR; i++) { const t = i / SR; s[i0 + i] += Math.sin(TAU * f * t) * Math.min(1, t / 0.01, (0.22 - t) / 0.03); }
  });
  writeWav('soundeffect/glitch/call-end.wav', s, 0.5);
}

// ---------- Part 5 ----------

// 23. Silver scissors: "खच!" — two blades shearing (bright metallic scrape) and a snip.
{
  const s = buf(0.9), hp = biquad('hp', 3000);
  for (let i = 0; i < 0.12 * SR; i++) { const u = i / (0.12 * SR); s[i] += hp(noise()) * (0.4 + u) * 0.8; }
  modes(s, 0.12, [3100, 4700, 6900, 8300], [0.6, 0.5, 0.3, 0.2], [18, 24, 30, 40], 0.7, 0.7);
  const i0 = Math.round(0.12 * SR);
  for (let i = 0; i < 0.006 * SR; i++) s[i0 + i] += noise() * (1 - i / (0.006 * SR));
  writeWav('soundeffect/foley/scissors-snip.wav', room(s, 0.3), 0.9);
}

// 24. The bone whistle snapping: "कड़ाक!" — a hard dry crack with splinters and a thump.
{
  const s = buf(1.0);
  tak(s, 0.0, 1.6, 1.4); tak(s, 0.012, 1.2, 1.9); tak(s, 0.03, 0.8, 2.4);
  for (let k = 0; k < 6; k++) tak(s, 0.05 + k * 0.03 + rand() * 0.02, 0.3, 1.5 + rand());
  for (let i = 0; i < 0.25 * SR; i++) { const t = i / SR; s[i] += Math.sin(TAU * (90 - 50 * t) * t) * Math.exp(-t * 18) * 0.7; }
  writeWav('soundeffect/foley/bone-snap.wav', room(s.map((v) => Math.tanh(v * 1.5)), 0.4), 0.97);
}

// 25. Every puppet in the haveli dancing at once: a storm of ghunghroo swelling for 4s.
{
  const s = buf(4.6);
  let t = 0;
  while (t < 4.2) {
    t += -Math.log(1 - rand()) / (6 + 30 * Math.min(1, t / 3));
    chhan(s, t, 0.25 + rand() * 0.5 * Math.min(1, t / 2.5));
  }
  writeWav('soundeffect/foley/ghunghroo-storm.wav', room(s, 0.5), 0.9);
}

// 26. Lakhs of threads falling like rain: an airy hiss full of tiny dry ticks, fading out, 5s.
{
  const s = buf(5), air = filter(Float32Array.from(s, () => noise()), biquad('hp', 2500), biquad('lp', 9000));
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, env = Math.min(1, t / 0.4) * Math.max(0, 1 - t / 5);
    s[i] = air[i] * 0.5 * env + (rand() < 0.004 * env ? noise() * 0.8 : 0);
  }
  writeWav('soundeffect/foley/thread-rain.wav', s, 0.7);
}

// ---------- Story 3 (तेरह दिन) ----------

// 27. Paper tearing (the woodcut print ripping at the jumpscare): a fast crackle of fibres, 0.6s.
{
  const s = buf(0.7), hp = biquad('hp', 1800), bp = biquad('bp', 4200, 0.8);
  for (let i = 0; i < 0.6 * SR; i++) {
    const t = i / SR, env = Math.min(1, t / 0.02) * Math.max(0, 1 - t / 0.6);
    const crack = rand() < 0.08 ? noise() * 1.6 : noise() * 0.35;
    s[i] = (hp(crack) * 0.7 + bp(noise()) * 0.5) * env * (0.6 + 0.4 * Math.sin(TAU * 31 * t) ** 2);
  }
  writeWav('soundeffect/foley/paper-rip.wav', room(s, 0.25), 0.9);
}

// 28. Crow wings: six heavy flaps, then the scuff of landing on the parapet.
{
  const s = buf(1.4);
  for (let k = 0; k < 6; k++) {
    const bp = biquad('bp', 500 + k * 40, 0.9), i0 = Math.round(k * 0.13 * SR);
    for (let i = 0; i < 0.09 * SR; i++) { const u = i / (0.09 * SR); s[i0 + i] += bp(noise()) * Math.sin(Math.PI * u) * (1 - k * 0.08); }
  }
  const sc = biquad('bp', 2600, 1.2), j0 = Math.round(0.85 * SR);
  for (let i = 0; i < 0.12 * SR; i++) s[j0 + i] += sc(noise()) * 0.5 * (1 - i / (0.12 * SR));
  writeWav('soundeffect/foley/wing-flaps.wav', room(s, 0.3), 0.8);
}

// 29. A steel tumbler sliding across a wooden seat: a short metal scrape with a ring.
{
  const s = buf(0.9), bp = biquad('bp', 3200, 3), bp2 = biquad('bp', 5400, 4);
  for (let i = 0; i < 0.7 * SR; i++) { const u = i / (0.7 * SR), n = noise(); s[i] += (bp(n) + bp2(n) * 0.6) * Math.sin(Math.PI * u) * (0.6 + 0.4 * Math.sin(i / 300)); }
  modes(s, 0.68, [2400, 3900, 6100], [1, 0.5, 0.3], [30, 40, 60], 0.25, 0.3);
  writeWav('soundeffect/foley/glass-slide.wav', room(s, 0.3), 0.7);
}

// 30. Steel vessels knocking in the dark kitchen: one bright "खन".
{
  const s = buf(1.2);
  modes(s, 0, [1180, 2860, 4710, 6900], [1, 0.7, 0.45, 0.25], [6, 9, 14, 20], 1, 1.2);
  for (let i = 0; i < 0.004 * SR; i++) s[i] += noise() * 0.8;
  writeWav('soundeffect/foley/steel-clink.wav', room(s, 0.35), 0.8);
}

// 31. A silver anklet: a little shake of tiny bells, "छन… छन…".
{
  const s = buf(1.4);
  [0, 0.42].forEach((at) => {
    for (let b = 0; b < 9; b++) {
      const f = 4200 + rand() * 3600, t0 = at + rand() * 0.08;
      modes(s, t0, [f, f * 1.48], [0.5, 0.25], [28, 40], 0.4, 0.3);
    }
  });
  writeWav('soundeffect/foley/payal.wav', room(s, 0.4), 0.75);
}

// 32. Wet earth shifting: a slow, muffled squelch and crumble, 2.5s.
{
  const s = buf(2.5), lp = biquad('lp', 600), bp = biquad('bp', 1800, 1.4);
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, env = Math.min(1, t / 0.3) * Math.max(0, 1 - (t - 2.0) / 0.5);
    s[i] = (lp(noise()) * (0.6 + 0.4 * Math.sin(TAU * 2.3 * t)) + (rand() < 0.002 ? bp(noise()) * 3 : 0)) * env;
  }
  writeWav('soundeffect/foley/soil-shift.wav', s, 0.8);
}

// 33. A thud from under the earth: "धक" — a deep muffled knock and a crumble of soil after it, 1.4s.
{
  const s = buf(1.4), lp = biquad('lp', 220), lp2 = biquad('lp', 900);
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    const body = Math.sin(TAU * (46 + 34 * Math.exp(-t * 18)) * t) * Math.exp(-t * 7);
    const knock = lp(noise()) * Math.exp(-t * 30) * 2.5;
    const crumble = t > 0.08 ? lp2(noise()) * 0.25 * Math.exp(-(t - 0.08) * 4) * (rand() < 0.02 ? 3 : 1) : 0;
    s[i] = body + knock + crumble;
  }
  writeWav('soundeffect/foley/earth-thud.wav', s.map((v) => Math.tanh(v * 1.4)), 0.97);
}

// 34. A page of an old register turning: a dry papery swish with a little crackle, 0.6s.
{
  const s = buf(0.6), bp = biquad('bp', 2600, 0.7), hp = biquad('hp', 900);
  for (let i = 0; i < 0.5 * SR; i++) {
    const t = i / SR, env = Math.sin(Math.PI * Math.min(1, t / 0.5)) ** 1.5;
    s[i] = (bp(noise()) * 0.8 + hp(rand() < 0.03 ? noise() * 2 : 0)) * env;
  }
  writeWav('soundeffect/foley/page-turn.wav', room(s, 0.25), 0.7);
}

// 35. A small child breathing right behind you: slow, shaky, wet breaths in and out, 4.4s.
{
  const s = buf(4.4), bp = biquad('bp', 2200, 0.9), bp2 = biquad('bp', 4800, 1.5);
  for (const [at, len, inhale] of [[0.1, 0.9, true], [1.2, 1.0, false], [2.5, 0.9, true], [3.5, 0.8, false]]) {
    const i0 = Math.round(at * SR);
    for (let i = 0; i < len * SR; i++) {
      const u = i / (len * SR), env = Math.sin(Math.PI * u) ** (inhale ? 1.2 : 2) * (1 + 0.25 * Math.sin((TAU * 9 * i) / SR));
      s[i0 + i] += (bp(noise()) + bp2(noise()) * 0.4) * env * (inhale ? 0.8 : 1);
    }
  }
  writeWav('soundeffect/human/child-breath.wav', room(s, 0.2), 0.7);
}

// 36. A dip pen scratching across paper by itself: quick scratchy strokes, nib chatter, 4s.
{
  const s = buf(4.0), bp = biquad('bp', 3400, 1.1), hp = biquad('hp', 2000);
  let t0 = 0.05;
  while (t0 < 3.8) {
    const len = 0.12 + rand() * 0.22, i0 = Math.round(t0 * SR), n = Math.round(len * SR), g = 0.6 + rand() * 0.4;
    for (let i = 0; i < n && i0 + i < s.length; i++) {
      const u = i / n, env = Math.sin(Math.PI * u) ** 0.6, chatter = 0.55 + 0.45 * Math.sin((TAU * (90 + rand() * 4) * i) / SR) ** 2;
      s[i0 + i] += (bp(noise()) * 0.9 + hp(rand() < 0.01 ? noise() * 2 : 0)) * env * chatter * g;
    }
    t0 += len + 0.03 + rand() * 0.09;
  }
  writeWav('soundeffect/foley/pen-write.wav', room(s, 0.2), 0.75);
}

// 37. Heavy monsoon rain on a courtyard and a tin roof: a dense hiss with drops pattering through it, 8s loop.
{
  const s = buf(8.6), lp = biquad('lp', 5200), hp = biquad('hp', 300), bp = biquad('bp', 2600, 2);
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    s[i] = hp(lp(noise())) * (0.5 + 0.08 * Math.sin(TAU * 0.3 * t)) + (rand() < 0.0025 ? bp(noise()) * 6 : bp(0) * 0.6);
  }
  writeWav('sound/ambience/rain-loop.wav', loopFold(s, 8), 0.6);
}
