// Real Survival Video 1 ("बच्चे की आवाज़") — Full YouTube Spatial SFX -> real-survival/video1/voiceover/fx/.
//   baby-cry-far.wav       distant echoing toddler cry deep in misty left ravine
//   baby-cry-right.wav     exact same hypnotic loop cry snapping close RIGHT ridge (JS1 / Loop check)
//   cry-to-predator.wav    sweet cry snapping mid-sob into beast shriek (JS2)
//   twig-ambush.wav        crisp dry pine twig crack + wing rush
//   torch-click.wav        tactical metal flashlight click
//   torch-flicker.wav      battery contact buzz & drop
//   campfire-loop.wav      mountain wood fire crackle loop (6s)
//   cabin-rain-loop.wav    soft night drizzle + swaying window draft inside timber checkpost (6s)
//   bridge-creak.wav       wet wooden plank groan + steel suspension cable creak over canyon
//   shelter-hinge.wav      rusted tin shelter door whine + metallic clang
//   walkie-squelch.wav     handheld ranger radio squelch pop & burst
//   jeep-approach.wav      distant switchback mountain jeep engine & warning horn echo
//   imposing-rumble.wav    heavy wet breathing + 38Hz towering predator chest rumble (JS3 finale)
//   node tools/synth-sfx-rs1.mjs
import fs from 'node:fs';
import path from 'node:path';
import { SR, root, biquad, decodeMono, filter, peakNormalize, trimSilence, writeWavStereo } from './audio-lib.mjs';

const TAU = Math.PI * 2;
let seed = 20261129;
const rand = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const noise = () => rand() * 2 - 1;
const buf = (sec) => new Float32Array(Math.round(sec * SR));
const out = (name, L, R = L, peakTo = 0.88) => {
  let pk = 0;
  for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  const g = pk > 0 ? peakTo / pk : 1;
  const rel = `real-survival/video1/voiceover/fx/${name}`;
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  writeWavStereo(path.join(root, rel), L.map((v) => v * g), R.map((v) => v * g));
  console.log(`ok  ${rel}  (${(L.length / SR).toFixed(2)}s)`);
};

const rawCry = trimSilence(
  decodeMono(path.join(root, 'soundeffect/human/sad-crying.mp3'), 'atrim=0.4:3.0,asetrate=53988,aresample=44100,atempo=0.817'),
  0.008,
  0.05,
);
const cryBase = peakNormalize(filter(rawCry, biquad('hp', 280), biquad('lp', 3400)), 0.85);
const monster = peakNormalize(trimSilence(decodeMono(path.join(root, 'soundeffect/human/monster-scream.mp3')), 0.008, 0.03), 0.92);

// 1. Far misty left valley cry with slap-back echo
{
  const dur = Math.max(2.6, cryBase.length / SR + 1.1), n = Math.round(dur * SR);
  const e = buf(dur), d1 = Math.round(0.24 * SR), d2 = Math.round(0.56 * SR);
  for (let i = 0; i < n; i++) e[i] = (cryBase[i] ?? 0) + (i >= d1 ? (cryBase[i - d1] ?? 0) * 0.42 : 0) + (i >= d2 ? (cryBase[i - d2] ?? 0) * 0.18 : 0);
  const f = filter(e, biquad('hp', 340), biquad('lp', 2200));
  out('baby-cry-far.wav', f.map((v) => v * 0.92), f.map((v) => v * 0.28), 0.72);
}

// 2. Same loop pattern closer right
{
  const dur = Math.max(2.0, cryBase.length / SR + 0.5), n = Math.round(dur * SR);
  const e = buf(dur), d = Math.round(0.14 * SR);
  for (let i = 0; i < n; i++) e[i] = (cryBase[i] ?? 0) + (i >= d ? (cryBase[i - d] ?? 0) * 0.25 : 0);
  const f = filter(e, biquad('hp', 260), biquad('lp', 4200));
  out('baby-cry-right.wav', f.map((v) => v * 0.22), f.map((v) => v * 0.96), 0.88);
}

// 3. Cry snapping into scream (JS2)
{
  const cutAt = Math.min(cryBase.length, Math.round(0.62 * SR));
  const splitLen = Math.min(monster.length, Math.round(1.45 * SR));
  const total = cutAt + splitLen, L = new Float32Array(total), R = new Float32Array(total);
  for (let i = 0; i < cutAt; i++) {
    const fadeOut = i > cutAt - 800 ? (cutAt - i) / 800 : 1;
    const v = cryBase[i] * 0.72 * fadeOut;
    L[i] = v * 0.85; R[i] = v * 0.85;
  }
  for (let i = 0; i < splitLen; i++) {
    const tt = i / SR;
    const env = Math.min(1, tt / 0.015) * Math.exp(-tt * 1.15);
    const rasp = (Math.sin(TAU * 92 * tt) + 0.6 * Math.sin(TAU * 138 * tt) + noise() * 0.35) * 0.45;
    const sc = Math.tanh((monster[i] * 1.1 + rasp) * 1.5) * env;
    L[cutAt + i] = sc * 0.96; R[cutAt + i] = sc * 0.92;
  }
  out('cry-to-predator.wav', L, R, 0.94);
}

// 4. Branch snap + owl burst
{
  const dur = 1.15, n = Math.round(dur * SR), L = buf(dur), R = buf(dur);
  [0.02, 0.09].forEach((at, k) => {
    const i0 = Math.round(at * SR);
    for (let j = 0; j < Math.round(0.11 * SR) && i0 + j < n; j++) {
      const tt = j / SR;
      const snap = (Math.sin(TAU * (1350 - k * 350) * tt) * 0.45 + noise()) * Math.exp(-tt * 65);
      L[i0 + j] += snap * (k === 0 ? 0.95 : 0.4);
      R[i0 + j] += snap * (k === 0 ? 0.45 : 0.98);
    }
  });
  for (let i = 0; i < n; i++) {
    const tt = i / SR;
    const pan = Math.min(1, tt / 0.8);
    const rush = noise() * Math.sin(Math.min(Math.PI, (tt / dur) * Math.PI)) * 0.42;
    L[i] += rush * (1 - pan * 0.65); R[i] += rush * (0.35 + pan * 0.65);
  }
  out('twig-ambush.wav', filter(L, biquad('hp', 220)), filter(R, biquad('hp', 220)), 0.92);
}

// 5. Torch click + failing bulb
{
  const dur = 0.25, L = buf(dur);
  for (let i = 0; i < Math.round(0.06 * SR); i++) {
    const tt = i / SR;
    L[i] = (Math.sin(TAU * 2200 * tt) * 0.6 + Math.sin(TAU * 480 * tt) * 0.5 + noise() * 0.7) * Math.exp(-tt * 95);
  }
  out('torch-click.wav', L, L.map((v) => v * 0.95), 0.85);
}
{
  const dur = 2.8, n = Math.round(dur * SR), m = buf(dur);
  for (let i = 0; i < n; i++) {
    const tt = i / SR;
    const gate = Math.sin(TAU * 4.5 * tt) > 0.25 || Math.sin(TAU * 13 * tt) > 0.5 ? 1 : 0.08;
    m[i] = (noise() * 0.65 + Math.sin(TAU * 100 * tt) * 0.35) * gate * (0.6 + 0.4 * Math.sin(TAU * 1.9 * tt));
  }
  const f = filter(m, biquad('bp', 1400, 1.2));
  out('torch-flicker.wav', f, f, 0.65);
}

// 6. Campfire crackle & interior cabin drizzle
{
  const dur = 6.0, n = Math.round(dur * SR), L = buf(dur), R = buf(dur);
  for (let i = 0; i < n; i++) {
    L[i] = noise() * 0.14; R[i] = noise() * 0.14;
    if (rand() < 0.0018) {
      const side = rand() > 0.5 ? L : R;
      const len = Math.min(n - i, Math.round(0.03 * SR));
      for (let j = 0; j < len; j++) side[i + j] += (noise() * 0.85 + Math.sin(TAU * 1600 * (j / SR)) * 0.4) * Math.exp(-(j / SR) * 140);
    }
  }
  out('campfire-loop.wav', filter(L, biquad('hp', 140), biquad('lp', 6500)), filter(R, biquad('hp', 140), biquad('lp', 6500)), 0.72);
}
{
  const dur = 6.0, n = Math.round(dur * SR), L = buf(dur), R = buf(dur);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const pat = 0.7 + 0.3 * Math.sin(TAU * 0.4 * t);
    L[i] = noise() * 0.22 * pat; R[i] = noise() * 0.22 * pat;
  }
  out('cabin-rain-loop.wav', filter(L, biquad('lp', 900)), filter(R, biquad('lp', 950)), 0.45);
}

// 7. Wooden suspension bridge plank creak + cable groan & rusted tin door whine
{
  const dur = 2.6, n = Math.round(dur * SR), L = buf(dur), R = buf(dur);
  [0.2, 0.95, 1.8].forEach((at, k) => {
    const i0 = Math.round(at * SR);
    for (let j = 0; j < Math.round(0.35 * SR) && i0 + j < n; j++) {
      const tt = j / SR;
      const f0 = 115 + k * 25 + Math.sin(tt * 28) * 18;
      const v = Math.tanh((Math.sin(TAU * f0 * tt) + 0.6 * Math.sin(TAU * f0 * 2.1 * tt)) * 2.2) * Math.exp(-tt * 7);
      L[i0 + j] += v * 0.8; R[i0 + j] += v * 0.8;
    }
  });
  out('bridge-creak.wav', filter(L, biquad('hp', 80), biquad('lp', 1800)), filter(R, biquad('hp', 80), biquad('lp', 1800)), 0.75);
}
{
  const dur = 1.6, n = Math.round(dur * SR), m = buf(dur);
  for (let i = 0; i < n; i++) {
    const tt = i / SR;
    const f0 = 360 + tt * 120 + Math.sin(tt * 40) * 14;
    m[i] = (Math.sin(TAU * f0 * tt) * 0.55 + Math.sin(TAU * f0 * 3.1 * tt) * 0.35 + noise() * 0.15) * Math.exp(-tt * 2.2);
  }
  out('shelter-hinge.wav', filter(m, biquad('hp', 200)), filter(m, biquad('hp', 200)), 0.75);
}

// 8. Walkie squelch, jeep approach & imposing chest rumble
{
  const dur = 0.55, n = Math.round(dur * SR), m = buf(dur);
  for (let i = 0; i < n; i++) {
    const tt = i / SR;
    const pop = tt < 0.08 ? Math.sin(TAU * 1450 * tt) * Math.exp(-tt * 30) : 0;
    m[i] = pop * 0.8 + noise() * (tt < 0.25 ? 0.55 : 0.2) * Math.exp(-tt * 5);
  }
  const f = filter(m, biquad('bp', 1750, 1.4));
  out('walkie-squelch.wav', f, f, 0.85);
}
{
  const dur = 3.2, n = Math.round(dur * SR), m = buf(dur);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const tt = i / SR;
    const swell = Math.min(1, tt / 1.4) * Math.min(1, (dur - tt) / 0.6);
    ph += (TAU * (24 + tt * 2.5)) / SR;
    const eng = (Math.sin(ph) + 0.5 * Math.sin(ph * 2) + noise() * 0.16) * 0.45 * swell;
    const horn = tt > 0.9 && tt < 1.55 ? (Math.sin(TAU * 392 * tt) + 0.6 * Math.sin(TAU * 494 * tt)) * 0.35 : 0;
    m[i] = eng + horn;
  }
  out('jeep-approach.wav', filter(m, biquad('lp', 2400)), filter(m, biquad('lp', 2400)), 0.78);
}
{
  const dur = 5.5, n = Math.round(dur * SR), L = buf(dur), R = buf(dur);
  for (let i = 0; i < n; i++) {
    const tt = i / SR;
    const rise = Math.min(1, tt / 1.8) * (tt > 4.6 ? Math.max(0, 1 - (tt - 4.6) / 0.9) : 1);
    const breathPhase = (tt * 0.55) % 1;
    const breathEnv = breathPhase < 0.45 ? Math.sin((breathPhase / 0.45) * Math.PI) : Math.sin(((breathPhase - 0.45) / 0.55) * Math.PI) * 0.65;
    const wetBreath = noise() * breathEnv * 0.45;
    const chestSub = (Math.sin(TAU * 38 * tt) + 0.55 * Math.sin(TAU * 57 * tt) + 0.35 * Math.sin(TAU * 76 * tt)) * (0.35 + 0.65 * Math.min(1, tt / 3.0));
    const pan = 0.5 + 0.35 * Math.sin(TAU * 0.25 * tt);
    const sig = (chestSub * 0.72 + wetBreath * 0.55) * rise;
    L[i] = sig * (1 - pan * 0.25);
    R[i] = sig * (0.75 + pan * 0.25);
  }
  out('imposing-rumble.wav', filter(L, biquad('lp', 950)), filter(R, biquad('lp', 950)), 0.92);
}
