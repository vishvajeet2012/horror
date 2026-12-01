// Story 6 (चौथा कंधा) Part 1 v2 sounds the libraries don't have. All written to story6/voiceover/part1/fx/.
//   baans-khrr.wav     JS2 aftermath: a bamboo pole scraped along the outside of the wall, right behind Manu's head,
//                      heard through brick and plaster ("ख्र्र्र…"), passing left → right on headphones
//   baans-charr.wav    the bier's bamboo creaking far off down the lane, far left ("चर्र… चर्र…"), from creaky-wood.mp3
//   pankha-chal.wav    the ceiling fan turning slowly: a loose blade ticking "ठक" every turn (loopable, 4 s)
//   pankha-ruk.wav     the same fan winding down and stopping: "ठक… ठक…… ठक" (the hush before the chant)
//   khaat-gharr.wav    the rope cot dragged round on the stone floor ("घर्र्र्")
//   hit-low.wav        JS1: hard-horror-hit pushed down under a low-pass, so it lands as a felt thud, not a crash
//   kundi-rattle.wav   JS3: the iron chain-latch (saankal) jumping and rattling when the door is slammed inward
//   pankhudi-sarr.wav  marigold petals sliding in over the stone threshold (a soft dry "सर्र")
//   node tools/synth-sfx6p1.mjs
// Seeded random, so re-running writes the same files.
import path from 'node:path';
import { SR, root, biquad, filter, decodeMono, writeWavStereo } from './audio-lib.mjs';

const TAU = Math.PI * 2;
let seed = 20261113;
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
  const rel = `story6/voiceover/part1/fx/${name}`;
  writeWavStereo(path.join(root, rel), L.map((v) => v * g), R.map((v) => v * g));
  console.log(`ok  ${rel}  (${(L.length / SR).toFixed(2)}s)`);
};
// Equal-power pan of a mono signal; pan(i) in -1 (left) .. 1 (right).
const panned = (s, pan) => {
  const L = new Float32Array(s.length), R = new Float32Array(s.length);
  for (let i = 0; i < s.length; i++) {
    const p = ((pan(i) + 1) / 2) * (Math.PI / 2);
    L[i] = s[i] * Math.cos(p);
    R[i] = s[i] * Math.sin(p);
  }
  return [L, R];
};
// A few early reflections + a decaying tail made of spaced delays: cheap "distance".
const roomy = (s, taps) => {
  const o = Float32Array.from(s);
  for (const [dt, g] of taps) {
    const d = Math.round(dt * SR);
    for (let i = d; i < o.length; i++) o[i] += s[i - d] * g;
  }
  return o;
};
const pad = (s, sec) => { const o = new Float32Array(s.length + Math.round(sec * SR)); o.set(s); return o; };

// ---------- Bamboo scraped along the outside of the wall, behind his head (L → R) ----------
{
  const dur = 2.6, s = buf(dur), body = biquad('bp', 420, 1.4), grit = biquad('bp', 1500, 1.1), knock = biquad('bp', 190, 5);
  let stick = 1, brown = 0;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    if (i % 700 === 0) stick = 0.35 + rand() * 0.65;
    brown = brown * 0.96 + noise() * 0.12;
    // Stick-slip of a dry bamboo node catching on the brick joints: a rasping judder ~ 30-45 Hz.
    const judder = 0.4 + 0.6 * Math.max(0, Math.sin(TAU * (32 + 12 * Math.sin(TAU * 0.7 * t)) * t)) ** 2 * stick;
    const env = Math.min(1, t / 0.35) * Math.min(1, (dur - t) / 0.6) * (0.85 + 0.15 * Math.sin(TAU * 2.1 * t));
    const x = noise();
    // Every brick joint: a hollow "tok" in the bamboo.
    const joint = ((t * 3.1) % 1) < 0.02 ? noise() * 4 : 0;
    s[i] = (body(x + brown) * 1.6 + grit(x) * 0.5 * stick) * judder * env + knock(joint) * env * 0.9;
  }
  // Through the wall: no highs, a little thicker in the lows.
  const wall = filter(s, biquad('lp', 1100), biquad('lp', 1500), biquad('hp', 70));
  const [L, R] = panned(roomy(pad(wall, 0.3), [[0.013, 0.3], [0.027, 0.18]]), (i) => -0.95 + 1.9 * Math.min(1, i / (dur * SR)));
  out('baans-khrr.wav', L, R, 0.85);
}

// ---------- The bier's bamboo creaking far down the lane, far left ----------
{
  const c = decodeMono(path.join(root, 'soundeffect/foley/creaky-wood.mp3'));
  const a = c.slice(Math.round(0.42 * SR), Math.round(1.9 * SR));
  const s = buf(3.6);
  for (const [at, g] of [[0.05, 1], [1.7, 0.85]]) {
    const i0 = Math.round(at * SR);
    for (let i = 0; i < a.length && i0 + i < s.length; i++) s[i0 + i] += a[i] * g * Math.min(1, i / (0.03 * SR)) * Math.min(1, (a.length - i) / (0.15 * SR));
  }
  const far = filter(s, biquad('hp', 260), biquad('lp', 1900), biquad('lp', 2400));
  const tail = roomy(pad(far, 0.8), [[0.041, 0.45], [0.077, 0.35], [0.113, 0.28], [0.161, 0.2], [0.227, 0.14], [0.31, 0.09]]);
  const L = tail.map((v) => v * 1.0), R = tail.map((v) => v * 0.32);
  out('baans-charr.wav', L, R, 0.7);
}

// ---------- The ceiling fan: a loose blade ticking every turn ----------
// tick(rev): one "ठक" of the loose blade + a short swish of air; the hum under it follows the speed.
const tickAt = (s, i0, g) => {
  for (let i = 0; i < 0.09 * SR && i0 + i < s.length; i++) {
    const t = i / SR;
    s[i0 + i] += (Math.sin(TAU * 310 * t) * 0.6 + Math.sin(TAU * 740 * t) * 0.35 + noise() * 0.35) * Math.exp(-t * 55) * g;
  }
};
{
  // Running: 0.75 turns/s, 3 turns in 4 s (loops cleanly), three blades = three air swishes per turn.
  const dur = 4, s = buf(dur), air = biquad('bp', 900, 0.6), hum = biquad('lp', 160);
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    const sw = 0.5 + 0.5 * Math.cos(TAU * 0.75 * 3 * t);
    s[i] = air(noise()) * 0.1 * sw + hum(noise()) * 0.05 + Math.sin(TAU * 50 * t) * 0.012;
  }
  for (let k = 0; k < 3; k++) tickAt(s, Math.round((0.2 + k / 0.75) * SR), 0.55);
  const f = filter(s, biquad('lp', 3000));
  out('pankha-chal.wav', f, f.map((v) => v * 0.95), 0.45);
}
{
  // Winding down from 0.75 turns/s to a stop in ~3.6 s; the ticks spread out: ठक.ठक..ठक….ठक…… ठक.
  const dur = 4.4, s = buf(dur), air = biquad('bp', 900, 0.6), hum = biquad('lp', 160);
  let rev = 0, nextTick = 0.2;
  const speed = (t) => 0.75 * Math.max(0, 1 - t / 3.6) ** 1.6;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, v = speed(t);
    rev += v / SR;
    const sw = 0.5 + 0.5 * Math.cos(TAU * 3 * rev);
    s[i] = air(noise()) * 0.1 * sw * (v / 0.75) + hum(noise()) * 0.05 * (v / 0.75) + Math.sin(TAU * 50 * t) * 0.012 * (v / 0.75);
    if (rev >= nextTick) { tickAt(s, i, 0.55 * (0.6 + 0.4 * v / 0.75)); nextTick += 1; }
  }
  // The very last tick: the blade settling back.
  tickAt(s, Math.round(3.75 * SR), 0.3);
  const f = filter(s, biquad('lp', 3000));
  out('pankha-ruk.wav', f, f.map((v) => v * 0.95), 0.45);
}

// ---------- The cot dragged round on the stone floor: "घर्र्र्" ----------
{
  const dur = 1.35, s = buf(dur), wood = biquad('bp', 230, 2.2), scrape = biquad('bp', 820, 1.2), low = biquad('lp', 120);
  let stick = 1;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR;
    if (i % 520 === 0) stick = 0.3 + rand() * 0.7;
    const judder = Math.max(0, Math.sin(TAU * (24 + 10 * Math.sin(TAU * 1.1 * t)) * t)) ** 3 * stick;
    const env = Math.min(1, t / 0.08) * Math.min(1, (dur - t) / 0.25);
    const x = noise();
    s[i] = (wood(x) * 2.2 * judder + scrape(x) * 0.45 * (0.3 + judder) + low(x) * 0.6 * judder) * env;
  }
  // A bump as the leg drops back on the floor.
  for (let i = 0; i < 0.12 * SR; i++) { const t = i / SR; s[Math.round(1.18 * SR) + i] += Math.sin(TAU * (120 + 80 * Math.exp(-t * 40)) * t) * Math.exp(-t * 28) * 0.9; }
  const r = roomy(pad(s, 0.4), [[0.019, 0.25], [0.043, 0.15]]);
  out('khaat-gharr.wav', r, r.map((v) => v * 0.9), 0.85);
}

// ---------- JS1: the hit, low-passed ----------
{
  const h = decodeMono(path.join(root, 'soundeffect/impacts/hard-horror-hit.mp3'));
  const lowd = filter(h, biquad('lp', 420), biquad('lp', 520), biquad('hp', 28));
  // A little saturation so the thud still punches on a phone speaker.
  const d = lowd.map((v) => Math.tanh(v * 2.2));
  out('hit-low.wav', d, d, 0.95);
}

// ---------- JS3: the saankal (chain latch) jumping and rattling ----------
{
  const s = buf(1.2);
  const clink = (at, g) => {
    const i0 = Math.round(at * SR);
    for (const [f, a, d] of [[1460, 0.5, 28], [2730, 0.4, 34], [4110, 0.3, 40], [5890, 0.18, 55], [890, 0.25, 22]]) {
      const ff = f * (0.97 + rand() * 0.06);
      for (let i = 0; i < 0.25 * SR && i0 + i < s.length; i++) s[i0 + i] += Math.sin((TAU * ff * i) / SR) * a * g * Math.exp(-(i / SR) * d);
    }
    for (let i = 0; i < 0.006 * SR && i0 + i < s.length; i++) s[i0 + i] += noise() * g * 0.8;
  };
  clink(0, 1);
  let at = 0.06;
  for (let k = 0; k < 11; k++) { clink(at, 0.75 * (1 - k / 12) ** 1.4); at += 0.045 + rand() * 0.06 + k * 0.008; }
  const d = filter(s, biquad('hp', 300));
  out('kundi-rattle.wav', d.map((v) => v * 0.9), d, 0.9);
}

// ---------- Petals sliding in over the threshold ----------
{
  const dur = 1.6, s = buf(dur), bp = biquad('bp', 3200, 0.9), bp2 = biquad('bp', 1400, 1.2);
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, env = Math.sin(Math.PI * Math.min(1, t / dur)) ** 1.2 * (0.6 + 0.4 * Math.abs(Math.sin(TAU * 2.3 * t)));
    const x = noise();
    s[i] = (bp(x) * 0.7 + bp2(x) * 0.4) * env;
  }
  out('pankhudi-sarr.wav', s, s.map((v) => v * 0.9), 0.5);
}
