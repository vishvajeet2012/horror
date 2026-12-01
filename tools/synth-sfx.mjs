// Procedurally generates horror SFX that free libraries don't have (no license issues — we made them).
//   node tools/synth-sfx.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SR = 44100;
const TAU = Math.PI * 2;

function writeWav(rel, samples) {
  const data = Buffer.alloc(samples.length * 2);
  let peak = 0;
  for (const s of samples) peak = Math.max(peak, Math.abs(s));
  const gain = peak > 0.98 ? 0.98 / peak : 1;
  samples.forEach((s, i) => data.writeInt16LE(Math.round(s * gain * 32767), i * 2));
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

// RBJ biquad, coefficients recomputed per sample so the cutoff can sweep.
function biquad(type) {
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return (x, freq, q) => {
    const w = (TAU * freq) / SR, c = Math.cos(w), a = Math.sin(w) / (2 * q);
    let b0, b1, b2;
    if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; }
    else { b0 = a; b1 = 0; b2 = -a; } // band-pass
    const a0 = 1 + a, a1 = -2 * c, a2 = 1 - a;
    const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    x2 = x1; x1 = x; y2 = y1; y1 = y;
    return y;
  };
}

const noise = () => Math.random() * 2 - 1;
const buf = (sec) => new Float32Array(Math.round(sec * SR));

// 1. Power cut: Indian 50Hz mains hum + bulb flicker, then abrupt death with a low thump.
{
  const s = buf(2.6), cutAt = 1.7 * SR, lp = biquad('lp');
  let flicker = 1;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    if (i < cutAt) {
      if (i % 800 === 0) flicker = Math.random() < 0.25 ? 0.15 + Math.random() * 0.3 : 1;
      const hum = Math.sin(TAU * 50 * t) * 0.5 + Math.sin(TAU * 100 * t) * 0.35 + Math.sin(TAU * 150 * t) * 0.2;
      const buzz = Math.sign(Math.sin(TAU * 100 * t)) * 0.12 + lp(noise(), 3000, 0.7) * 0.08;
      s[i] = (hum + buzz) * flicker * Math.min(1, t / 0.15) * 0.6;
    } else {
      const d = (i - cutAt) / SR;
      s[i] = Math.sin(TAU * (60 - d * 40) * d) * Math.exp(-d * 9) * 0.9 + (d < 0.004 ? noise() * 0.5 : 0);
    }
  }
  writeWav('soundeffect/glitch/power-cut.wav', s);
}

// 2. Sub boom: falling sine (90 -> 28Hz) + low-passed noise burst. Use on title card / final cut.
{
  const s = buf(4.5), lp = biquad('lp');
  let ph = 0;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, f = 28 + 62 * Math.exp(-t * 3);
    ph += (TAU * f) / SR;
    s[i] = Math.sin(ph) * Math.exp(-t * 1.1) + lp(noise(), 400, 0.7) * Math.exp(-t * 6) * 1.5;
  }
  writeWav('soundeffect/impacts/sub-boom.wav', s);
}

// 3. Tinnitus ring: high whine after a shock moment (ears ringing). Keep it quiet in the mix.
{
  const s = buf(5);
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, env = Math.min(1, t / 0.05) * Math.exp(-t * 0.6);
    s[i] = (Math.sin(TAU * 6800 * t) * 0.6 + Math.sin(TAU * 6813 * t) * 0.4) * env * 0.35;
  }
  writeWav('soundeffect/human/tinnitus-ring.wav', s);
}

// 4. Reverse riser: band-passed noise sweeping up + rising tone, ends abruptly (put right before a hit).
{
  const s = buf(4), bp = biquad('bp');
  let ph = 0;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, p = t / 4, env = Math.pow(p, 2.5);
    ph += (TAU * (80 + 700 * p * p)) / SR;
    s[i] = (bp(noise(), 200 + 5000 * p * p, 4) * 2.5 + Math.sin(ph) * 0.4) * env;
  }
  writeWav('soundeffect/risers/reverse-riser.wav', s);
}

// 5. Seamless 30s low drone loop: every partial completes whole cycles in 30s, so it loops without a click.
{
  const s = buf(30);
  const parts = [[55, 0.5], [55.4, 0.45], [82.4, 0.25], [110.7, 0.12], [164.8, 0.06]];
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, lfo = 0.75 + 0.25 * Math.sin(TAU * 0.1 * t);
    let v = 0;
    for (const [f, a] of parts) v += Math.sin(TAU * f * t) * a;
    s[i] = v * lfo * 0.5;
  }
  writeWav('sound/drones/low-drone-loop.wav', s);
}

// 7. Head against a mud wall: one dull, close thud (no ring). Repeat it in the edit.
{
  const s = buf(0.6), lp = biquad('lp');
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    s[i] = Math.sin(TAU * (95 - 40 * t) * t) * Math.exp(-t * 22) * 0.9 + lp(noise(), 600, 0.7) * Math.exp(-t * 45) * 1.2;
  }
  writeWav('soundeffect/human/head-knock.wav', s);
}

// 8. Tape hiss bed: bright band-limited noise with slow level wobble (loopable, 10s).
{
  const s = buf(10), hp = biquad('lp'), bp = biquad('bp');
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, n = noise();
    s[i] = (bp(n, 5000, 0.6) * 0.6 + (n - hp(n, 3000, 0.7)) * 0.15) * (0.8 + 0.2 * Math.sin(TAU * 0.6 * t)) * Math.min(1, t / 0.05, (10 - t) / 0.05);
  }
  writeWav('soundeffect/glitch/tape-hiss.wav', s);
}

// 9. Tape stop: motor winding down (falling hum) + mechanical clunk.
{
  const s = buf(1.0), lp = biquad('lp');
  let ph = 0;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, f = 180 * Math.max(0, 1 - t / 0.45);
    ph += (TAU * f) / SR;
    const motor = t < 0.45 ? Math.sin(ph) * 0.25 * (1 - t / 0.45) : 0;
    const k = t - 0.5, clunk = k >= 0 ? (Math.sin(TAU * 140 * k) * 0.7 + lp(noise(), 1800, 0.7)) * Math.exp(-k * 30) : 0;
    s[i] = motor + clunk;
  }
  writeWav('soundeffect/foley/tape-stop.wav', s);
}

// 10. Jumpscare door bang: the Mixkit knock, normalised, with a low boom and a crack under it, saturated.
{
  const { decodeMono } = await import('./audio-lib.mjs');
  const knock = decodeMono(path.join(root, 'soundeffect/foley/knocking-wooden-door.mp3'));
  let pk = 0;
  for (const v of knock) pk = Math.max(pk, Math.abs(v));
  const s = buf(1.6), lp = biquad('lp');
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    const k = (knock[i] ?? 0) / pk;
    const boom = Math.sin(TAU * (58 - 18 * t) * t) * Math.exp(-t * 5.5);
    const crack = lp(noise(), 1600, 0.7) * Math.exp(-t * 28);
    s[i] = Math.tanh((k * 1.0 + boom * 0.9 + crack * 1.2) * 1.8);
  }
  writeWav('soundeffect/impacts/door-bang.wav', s);
}

// 11. Nails dragged down a wooden door from outside: stick-slip bursts of resonant noise, ~2.4s.
{
  const s = buf(2.4), bp1 = biquad('bp'), bp2 = biquad('bp'), lp = biquad('lp');
  let stick = 0;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    if (i % 600 === 0) stick = 0.4 + Math.random() * 0.6;
    const slip = Math.pow(Math.max(0, Math.sin(TAU * (38 + 12 * Math.sin(TAU * 0.7 * t)) * t)), 3) * stick;
    const n = noise();
    const body = bp1(n, 900 + 300 * Math.sin(TAU * 0.5 * t), 5) * 1.8 + bp2(n, 3200 - 800 * t / 2.4, 9) * 1.2;
    s[i] = (body * slip + lp(n, 250, 0.7) * 0.25) * Math.min(1, t / 0.08, (2.4 - t) / 0.25);
  }
  // Squash it so the scratch is dense and loud (a scare, not a texture).
  for (let i = 0; i < s.length; i++) s[i] = Math.tanh(s[i] * 3.5);
  writeWav('soundeffect/foley/nail-scratch.wav', s);
}

// 12. Tape getting chewed: warbling high squeal + crinkle, ~1.1s.
{
  const s = buf(1.1), hp = biquad('bp');
  let ph = 0;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, f = 2600 + 900 * Math.sin(TAU * 7 * t) + 1200 * t;
    ph += (TAU * f) / SR;
    const crinkle = Math.random() < 0.02 ? noise() * 2 : 0;
    s[i] = (Math.sin(ph) * 0.35 + hp(noise() + crinkle, 4500, 2) * 0.8) * Math.min(1, t / 0.03, (1.1 - t) / 0.15);
  }
  writeWav('soundeffect/glitch/tape-chew.wav', s);
}

// 13. A single drip far down a well: tiny pitched plink with flutter echoes off the shaft.
{
  const s = buf(1.8);
  const plink = (t) => (t >= 0 && t < 0.05 ? Math.sin(TAU * (1400 - 9000 * t) * t) * Math.exp(-t * 70) : 0);
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    let v = 0;
    for (let k = 0; k < 14; k++) v += plink(t - 0.03 - k * 0.042) * Math.pow(0.72, k);
    s[i] = v * 0.9;
  }
  writeWav('soundeffect/foley/well-drip.wav', s);
}

// 6. Diya flame flutter: soft low-passed noise puffs, loop under the courtyard shots.
{
  const s = buf(10), lp = biquad('lp');
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    const flutter = 0.5 + 0.5 * Math.sin(TAU * 0.7 * t) * Math.sin(TAU * 1.9 * t + 1);
    s[i] = lp(noise(), 350, 0.8) * (0.3 + 0.7 * flutter) * 0.8 * Math.min(1, t / 0.5, (10 - t) / 0.5);
  }
  writeWav('soundeffect/foley/diya-flame-flutter.wav', s);
}
