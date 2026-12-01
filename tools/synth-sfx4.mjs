// Story 4 (सुरंग 33) sounds that free libraries don't have: the Kalka-Shimla toy train (open air and
// inside the tunnel), its diesel horn, a phone ringing/vibrating at 3:33, the call picking up, frost.
//   node tools/synth-sfx4.mjs
// Seeded random, so re-running writes the same files (tools/synth-sfx2.mjs is Story 2's set).
import fs from 'node:fs';
import path from 'node:path';
import { SR, root, biquad, filter } from './audio-lib.mjs';

const TAU = Math.PI * 2;
let seed = 20261027;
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

// Long, dark tunnel reverb: a bank of feedback combs.
function tunnelVerb(s, wet = 0.6, fb = 0.78) {
  const out = Float32Array.from(s);
  for (const d of [0.083, 0.117, 0.151, 0.197, 0.241]) {
    const n = Math.round(d * SR), c = new Float32Array(s.length);
    for (let i = 0; i < s.length; i++) c[i] = s[i] + (i >= n ? c[i - n] * fb : 0);
    const lp = filter(c, biquad('lp', 1400));
    for (let i = 0; i < s.length; i++) out[i] += lp[i] * wet * 0.2;
  }
  return out;
}

// Make a render of length L+X loop seamlessly: fold the last X seconds back over the start.
const loopFold = (s, sec) => {
  const x = Math.round(sec * SR), L = s.length - x, out = new Float32Array(L);
  for (let i = 0; i < L; i++) out[i] = i < x ? s[i] * (i / x) + s[L + i] * (1 - i / x) : s[i];
  return out;
};

// One wheel over a rail joint: a dull thump, a short knock, a little metal ring.
function clack(s, at, gain = 1) {
  const i0 = Math.round(at * SR), n = Math.round(0.09 * SR);
  for (let i = 0; i < n && i0 + i < s.length; i++) {
    const e = Math.exp(-i / (0.012 * SR));
    s[i0 + i] += gain * (noise() * e * 0.5 + Math.sin((TAU * 85 * i) / SR) * Math.exp(-i / (0.03 * SR)) * 0.9);
  }
  modes(s, at, [1830, 2870, 4120], [0.06, 0.04, 0.025], [60, 80, 110], gain);
}

// The toy train rolling: rumble, wheel hiss, "ta-tak … ta-tak" over the joints, an occasional flange squeal.
function train({ sec = 8, tunnel = false }) {
  const X = 1.0, s = buf(sec + X);
  let brown = 0;
  const rumble = new Float32Array(s.length), hiss = new Float32Array(s.length);
  for (let i = 0; i < s.length; i++) {
    brown = brown * 0.995 + noise() * 0.05;
    rumble[i] = brown;
    hiss[i] = noise();
  }
  const r = filter(rumble, biquad('lp', tunnel ? 220 : 160), biquad('hp', 25));
  const h = filter(hiss, biquad('bp', tunnel ? 1800 : 3600, 0.8));
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, sway = 0.8 + 0.2 * Math.sin(TAU * 0.5 * t);
    s[i] += r[i] * (tunnel ? 5.5 : 3.2) * sway + h[i] * (tunnel ? 0.05 : 0.035) * sway;
  }
  // Two bogies per coach: "ta-tak" (axles 0.13s apart), then the next bogie 0.5s later. Period 1.0s divides sec.
  for (let p = 0; p < sec + X; p += 1.0) {
    for (const [d, g] of [[0, 1], [0.13, 0.8], [0.5, 0.9], [0.63, 0.7]]) clack(s, p + d, g * (tunnel ? 1.3 : 1));
  }
  if (!tunnel) {
    const i0 = Math.round(2.6 * SR), n = Math.round(1.8 * SR);
    for (let i = 0; i < n; i++) {
      const t = i / SR, env = Math.sin((Math.PI * i) / n) ** 2;
      s[i0 + i] += Math.sin(TAU * (2750 + 30 * Math.sin(TAU * 5 * t)) * t) * env * 0.025;
    }
  }
  return loopFold(tunnel ? tunnelVerb(s, 0.9, 0.8) : s, X);
}

// ZDM3 diesel horn on a hill line: a three-note chord, a little breath, echoing back off the mountains.
function horn() {
  const s = buf(4.2), len = 1.7;
  for (const [f, g] of [[311, 1], [392, 0.85], [466, 0.7]]) {
    for (let k = 1; k <= 9; k++) {
      const w = (TAU * f * k * (1 + (rand() - 0.5) * 0.002)) / SR;
      for (let i = 0; i < len * SR; i++) {
        const t = i / SR, env = Math.min(1, t / 0.06) * Math.min(1, (len - t) / 0.35);
        s[i] += (g / k) * Math.sin(w * i * (1 + 0.003 * Math.sin(TAU * 4 * t))) * env * 0.12;
      }
    }
  }
  const dry = filter(s, biquad('lp', 3200), biquad('hp', 120));
  const out = Float32Array.from(dry);
  for (const [d, g] of [[0.42, 0.35], [0.86, 0.18], [1.4, 0.08]]) {
    const n = Math.round(d * SR), lp = filter(dry, biquad('lp', 1500));
    for (let i = n; i < out.length; i++) out[i] += lp[i - n] * g;
  }
  return out;
}

// A phone face-down on a wooden bedside table at 3:33: buzz-buzz … buzz-buzz …, three times.
function vibrate() {
  const s = buf(6.6);
  for (let c = 0; c < 3; c++) {
    for (const b of [0, 0.7]) {
      const at = c * 2.2 + b, i0 = Math.round(at * SR), n = Math.round(0.45 * SR);
      for (let i = 0; i < n; i++) {
        const t = i / SR, env = Math.min(1, t / 0.02) * Math.min(1, (0.45 - t) / 0.03);
        const motor = Math.sign(Math.sin(TAU * 158 * t)) * 0.3 + Math.sin(TAU * 158 * t) * 0.5;
        s[i0 + i] += (motor + noise() * 0.6 * (0.5 + 0.5 * Math.sin(TAU * 158 * t))) * env;
      }
    }
  }
  return filter(s, biquad('hp', 90), biquad('lp', 2400));
}

// The ringtone itself: a soft four-note marimba figure, three times.
function ring() {
  const s = buf(6.6);
  for (let c = 0; c < 3; c++) {
    [659, 988, 831, 1319].forEach((f, k) => {
      const at = c * 2.2 + k * 0.17;
      modes(s, at, [f, f * 2, f * 4.1], [0.5, 0.18, 0.05], [9, 14, 30], 1, 1.2);
    });
  }
  return s;
}

// The call picking up: a soft click and the faint hiss of an open line.
function pick() {
  const s = buf(0.9);
  for (let i = 0; i < 0.004 * SR; i++) s[i] += noise() * (1 - i / (0.004 * SR));
  modes(s, 0.01, [1200, 1800], [0.25, 0.1], [40, 60], 1, 0.3);
  const hiss = filter(Float32Array.from(s, () => noise()), biquad('hp', 1500), biquad('lp', 5000));
  for (let i = Math.round(0.05 * SR); i < s.length; i++) s[i] += hiss[i] * 0.03 * Math.min(1, (s.length - i) / (0.3 * SR));
  return s;
}

// Frost spreading over a hand: hundreds of tiny ice ticks, thickening, then thinning out.
function frost() {
  const s = buf(2.2);
  for (let k = 0; k < 420; k++) {
    const u = rand(), at = 2.0 * Math.sqrt(u), g = (0.2 + rand() * 0.8) * Math.sin(Math.PI * Math.min(1, at / 2.0));
    const i0 = Math.round(at * SR), n = Math.round(0.004 * SR);
    for (let i = 0; i < n && i0 + i < s.length; i++) s[i0 + i] += noise() * g * Math.exp(-i / (0.0008 * SR));
  }
  return filter(s, biquad('hp', 2500), biquad('lp', 11000));
}

// Part 2: hill dogs backing away from her, tails down — four high, wavering whines and a short yelp.
function whimper() {
  const s = buf(4.2);
  [[0.1, 0.7, 680, 980], [1.0, 0.55, 760, 1050], [1.8, 0.9, 640, 920], [3.0, 0.35, 900, 1300]].forEach(([at, len, f0, f1]) => {
    const i0 = Math.round(at * SR), n = Math.round(len * SR);
    let ph = 0;
    for (let i = 0; i < n; i++) {
      const u = i / n, env = Math.sin(Math.PI * u) ** 1.5;
      const f = f0 + (f1 - f0) * Math.sin(Math.PI * u * 0.8) + 25 * Math.sin(TAU * 8 * (i / SR));
      ph += (TAU * f) / SR;
      s[i0 + i] += env * (Math.sin(ph) * 0.6 + Math.sin(2 * ph) * 0.25 + Math.sin(3 * ph) * 0.08 + noise() * 0.08);
    }
  });
  return filter(s, biquad('hp', 300), biquad('lp', 4200));
}

// Part 2: an Instagram-style notification at 3:35 — two soft bell notes.
function ping() {
  const s = buf(1.0);
  modes(s, 0.0, [1318, 2636], [0.5, 0.12], [12, 20], 1, 0.8);
  modes(s, 0.09, [1760, 3520], [0.5, 0.1], [10, 18], 1, 0.8);
  return s;
}

// Part 3: inside a hill taxi — engine drone with a slow RPM wobble, road rumble, tyre hiss. Loops (8s).
function carInterior() {
  const X = 1.0, sec = 8, s = buf(sec + X);
  let brown = 0, ph = 0;
  const road = new Float32Array(s.length), hiss = new Float32Array(s.length);
  for (let i = 0; i < s.length; i++) { brown = brown * 0.996 + noise() * 0.04; road[i] = brown; hiss[i] = noise(); }
  const r = filter(road, biquad('lp', 380), biquad('hp', 30)), h = filter(hiss, biquad('bp', 1400, 0.7));
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, f = 74 + 4 * Math.sin(TAU * 0.13 * t) + 2 * Math.sin(TAU * 0.41 * t);
    ph += (TAU * f) / SR;
    s[i] = Math.sin(ph) * 0.35 + Math.sin(2 * ph) * 0.2 + Math.sin(3 * ph) * 0.08 + r[i] * 2.6 + h[i] * 0.02;
  }
  return loopFold(s, X);
}

// Part 3: one gunshot in the hills a hundred years ago — a crack, a boom, the valley throwing it back.
function gunshot() {
  const s = buf(4.0);
  for (let i = 0; i < 0.006 * SR; i++) s[i] += noise();
  const boom = new Float32Array(Math.round(0.4 * SR));
  for (let i = 0; i < boom.length; i++) boom[i] = noise() * Math.exp(-i / (0.07 * SR)) + Math.sin((TAU * 58 * i) / SR) * Math.exp(-i / (0.12 * SR)) * 0.8;
  const b = filter(boom, biquad('lp', 1200));
  for (let i = 0; i < b.length; i++) s[i] += b[i];
  const dry = Float32Array.from(s), out = Float32Array.from(s);
  for (const [d, g, f] of [[0.55, 0.4, 1100], [1.25, 0.25, 800], [2.1, 0.12, 600]]) {
    const n = Math.round(d * SR), lp = filter(dry, biquad('lp', f));
    for (let i = n; i < out.length; i++) out[i] += lp[i - n] * g;
  }
  return out;
}

writeWav('soundeffect/foley/toy-train-run.wav', train({ sec: 8 }), 0.9);
writeWav('soundeffect/foley/toy-train-tunnel.wav', train({ sec: 8, tunnel: true }), 0.9);
writeWav('soundeffect/foley/train-horn-hills.wav', horn(), 0.9);
writeWav('soundeffect/foley/phone-vibrate.wav', vibrate(), 0.8);
writeWav('soundeffect/foley/phone-ring-soft.wav', ring(), 0.7);
writeWav('soundeffect/foley/call-pick.wav', pick(), 0.6);
writeWav('soundeffect/foley/frost-crackle.wav', frost(), 0.7);
writeWav('soundeffect/foley/dog-whimper.wav', whimper(), 0.7);
writeWav('soundeffect/foley/notif-ping.wav', ping(), 0.6);
writeWav('soundeffect/foley/car-interior.wav', carInterior(), 0.8);
writeWav('soundeffect/foley/gunshot-hills.wav', gunshot(), 0.9);
