// Story 7 (बत्ती मत बुझाना) Part 6 "ट्रक की रोशनी" custom SFX written to story7/voiceover/part6/fx/.
//   truck-idle.wav      distant heavy diesel truck engine low thrum ("घर्र्र", loopable 8s)
//   truck-horn.wav      JS1 sudden loud truck air horn blast ("पाँ…") cut sharp
//   truck-sputter.wav   headlights flickering / alternator coughing before JS3 (4.5s)
//   engine-cough.wav    JS3 mechanical engine choke ("खर-खर-खट")
//   engine-cutoff.wav   cliffhanger ignition click & spin-down ("खटक")
//   thappad.wav         close open-hand slap + body thud onto mud floor
//   chachi-shss.wav     breathy soft circling "शश्श्श…" from Chachi's wall shadow
//   node tools/synth-sfx7p6.mjs
import fs from 'node:fs';
import path from 'node:path';
import { SR, root, biquad, filter, writeWavStereo } from './audio-lib.mjs';

const TAU = Math.PI * 2;
let seed = 20261127;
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
  const rel = `story7/voiceover/part6/fx/${name}`;
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  writeWavStereo(path.join(root, rel), L.map((v) => v * g), R.map((v) => v * g));
  console.log(`ok  ${rel}  (${(L.length / SR).toFixed(2)}s)`);
};

// 1. Distant diesel truck idle ("घर्र्र", 8s loopable)
{
  const dur = 8.0, n = Math.round(dur * SR), m = buf(dur);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const rpm = 14.5 + 0.8 * Math.sin(TAU * 0.25 * t) + 0.35 * Math.sin(TAU * 1.1 * t);
    ph += (TAU * rpm) / SR;
    const chug = Math.sin(ph) + 0.55 * Math.sin(ph * 2) + 0.35 * Math.sin(ph * 3) + 0.25 * Math.sin(ph * 4);
    m[i] = chug * 0.45 + noise() * 0.14;
  }
  const f = filter(m, biquad('lp', 240), biquad('hp', 32));
  out('truck-idle.wav', f, f.map((v) => v * 0.9), 0.72);
}

// 2. Sudden loud truck horn ("पाँ…", cut dead sharp at 1.45s)
{
  const dur = 1.65, n = Math.round(dur * SR), m = buf(dur);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = t < 1.4 ? Math.min(1, t / 0.03) * (1 - 0.08 * t) : Math.max(0, 1 - (t - 1.4) / 0.04);
    const s1 = Math.sin(TAU * 233 * t) + 0.65 * Math.sin(TAU * 466 * t) + 0.45 * Math.sin(TAU * 699 * t);
    const s2 = Math.sin(TAU * 293.7 * t) + 0.6 * Math.sin(TAU * 587.4 * t) + 0.4 * Math.sin(TAU * 881 * t);
    m[i] = Math.tanh((s1 + s2) * 1.4) * env;
  }
  const f = filter(m, biquad('lp', 3200), biquad('hp', 140));
  out('truck-horn.wav', f, f.map((v) => v * 0.94), 0.92);
}

// 3. Engine sputtering & headlights weakening (4.5s)
{
  const dur = 4.5, n = Math.round(dur * SR), m = buf(dur);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const miss = (Math.sin(TAU * 2.2 * t) > -0.3 || Math.sin(TAU * 7.5 * t) > 0.2) ? 1 : 0.25;
    const rpm = (13 - t * 0.9 + (miss < 0.5 ? -3 : 1)) * 1.0;
    ph += (TAU * Math.max(4, rpm)) / SR;
    m[i] = (Math.sin(ph) + 0.6 * Math.sin(ph * 2) + noise() * 0.25) * miss;
  }
  const f = filter(m, biquad('lp', 420), biquad('hp', 35));
  out('truck-sputter.wav', f, f.map((v) => v * 0.92), 0.78);
}

// 4. Engine cough ("खर-खर-खट") for JS3
{
  const dur = 1.6, n = Math.round(dur * SR), m = buf(dur);
  [0.06, 0.34, 0.62].forEach((at, idx) => {
    const i0 = Math.round(at * SR);
    for (let j = 0; j < 0.22 * SR && i0 + j < n; j++) {
      const tt = j / SR;
      const tone = idx === 2 ? Math.sin(TAU * 135 * tt) * 0.8 + noise() * 0.9 : Math.sin(TAU * (82 - tt * 90) * tt) * 0.7 + noise() * 0.65;
      m[i0 + j] += tone * Math.exp(-tt * (idx === 2 ? 24 : 14));
    }
  });
  const f = filter(m, biquad('lp', 1800), biquad('hp', 55));
  out('engine-cough.wav', f, f, 0.9);
}

// 5. Ignition cutoff ("खटक")
{
  const dur = 1.1, n = Math.round(dur * SR), m = buf(dur);
  for (let j = 0; j < 0.14 * SR; j++) {
    const tt = j / SR;
    m[j] = (Math.sin(TAU * 420 * tt) * 0.7 + Math.sin(TAU * 1120 * tt) * 0.5 + noise() * 0.6) * Math.exp(-tt * 38);
  }
  for (let j = 0; j < 0.7 * SR; j++) {
    const tt = j / SR;
    m[j] += Math.sin(TAU * (52 * Math.max(0.1, 1 - tt * 1.4)) * tt) * 0.35 * (1 - tt / 0.7);
  }
  const f = filter(m, biquad('lp', 2200), biquad('hp', 50));
  out('engine-cutoff.wav', f, f, 0.85);
}

// 6. Close open-hand slap ("थप्पड़") + floor thud
{
  const dur = 0.75, n = Math.round(dur * SR), m = buf(dur);
  for (let j = 0; j < 0.12 * SR; j++) {
    const tt = j / SR;
    m[j] += (noise() * 0.95 + Math.sin(TAU * 190 * tt) * 0.5) * Math.exp(-tt * 42);
  }
  const f0 = Math.round(0.32 * SR);
  for (let j = 0; j < 0.25 * SR && f0 + j < n; j++) {
    const tt = j / SR;
    m[f0 + j] += (Math.sin(TAU * 68 * tt) * 0.75 + noise() * 0.3) * Math.exp(-tt * 16);
  }
  const f = filter(m, biquad('lp', 4800), biquad('hp', 45));
  out('thappad.wav', f, f.map((v) => v * 0.96), 0.92);
}

// 7. Chachi shadow breathy "शश्श्श…" circling L -> R
{
  const dur = 1.7, n = Math.round(dur * SR), m = buf(dur);
  const sh = biquad('bp', 3100, 1.4), hi = biquad('bp', 5400, 1.8);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = Math.sin(Math.PI * Math.min(1, t / 1.5)) ** 1.3;
    const x = noise();
    m[i] = (sh(x) * 0.85 + hi(x) * 0.4) * env;
  }
  const L = new Float32Array(n), R = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = i / n;
    L[i] = m[i] * Math.cos(p * (Math.PI / 2));
    R[i] = m[i] * Math.sin(p * (Math.PI / 2));
  }
  out('chachi-shss.wav', L, R, 0.78);
}

