// Story 7 (बत्ती मत बुझाना) Part 2 sounds the libraries don't have.
//   story7/voiceover/part2/lori-wall.wav    VO source: a young woman humming an old slow lullaby, wordless, heard
//                                           through a mud wall (voice-fx then circles it: whisper-around)
//   story7/voiceover/part2/lori-munni.wav   VO source: the same tune hummed by a child, flat, hollow, no vibrato
//   story7/voiceover/part2/fx/wall-breath.wav      a small child breathing inside the wall, left → at your ear
//   story7/voiceover/part2/fx/soot-write.wav       a fingertip writing on lantern soot: "सर्र… सर्र…"
//   story7/voiceover/part2/fx/nail-khurchan.wav    one sharp nail scratching four fast strokes into soot (JS2)
//   story7/voiceover/part2/fx/wall-drag.wav        small hands dragged along a mud wall: a long "घर्र्र्"
//   story7/voiceover/part2/fx/lantern-khann.wav    an elbow knocks the hurricane lantern: "खन्न" + glass rattle (JS3)
//   story7/voiceover/part2/fx/sniff.wav            short sniffs at someone's hair, then one long breath in
//   story7/voiceover/part2/fx/flour-eat.wav        a clay lid lifted, a fist in dry flour, slow munching
//   story7/voiceover/part2/fx/wick-turn.wav        the lantern's wick knob turned down: small ratchet clicks
//   node tools/synth-sfx7p2.mjs
// Seeded random, so re-running writes the same files.
import path from 'node:path';
import { SR, root, biquad, filter, decodeMono, writeWavStereo } from './audio-lib.mjs';

const TAU = Math.PI * 2;
let seed = 20261110;
const rand = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const noise = () => rand() * 2 - 1;
const buf = (sec) => new Float32Array(Math.round(sec * SR));
const norm = (L, R, peakTo = 0.9) => {
  let pk = 0;
  for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  const g = pk > 0 ? peakTo / pk : 1;
  return [L.map((v) => v * g), R.map((v) => v * g)];
};
const out = (rel, L, R = L, peakTo = 0.9) => {
  const [l, r] = norm(L, R, peakTo);
  writeWavStereo(path.join(root, rel), l, r);
  console.log(`ok  ${rel}  (${(L.length / SR).toFixed(1)}s)`);
};
// A smooth random walk (for jitter / drift), ~rate Hz.
const walker = (rate) => {
  let v = 0, target = 0, n = 0;
  const hop = Math.max(1, Math.round(SR / rate));
  return () => {
    if (n++ % hop === 0) target = noise();
    v += (target - v) * (1 / hop) * 3;
    return v;
  };
};
const P2 = 'story7/voiceover/part2';
const FX = `${P2}/fx`;

// ---------- The lullaby ----------
// Wordless, slow, rocking; an old desert-lullaby feel on komal ga / komal ni. [semitones from Sa | null = breath, beats].
const LORI = [
  [null, 0.4], [0, 1.5], [2, 0.5], [3, 1], [2, 1], [0, 2], [null, 0.6],
  [3, 1], [5, 1], [3, 0.5], [2, 0.5], [0, 1], [-2, 1], [0, 2.6], [null, 0.4],
];
// sa = pitch of Sa (Hz); beat (s); child = flat, hollow, no vibrato, slightly off pitch.
function hum({ sa, beat, child }) {
  const sec = LORI.reduce((a, [, b]) => a + b * beat, 0), n = Math.round(sec * SR);
  const src = new Float32Array(n), air = new Float32Array(n), open = new Float32Array(n);
  const jit = walker(18), drift = walker(0.7), shim = walker(9);
  let i0 = 0, prev = LORI.find(([s]) => s !== null)[0], ph = 0, vib = 0, amp = 0, op = 0;
  for (const [note, b] of LORI) {
    const len = Math.round(b * beat * SR), rest = note === null;
    for (let i = 0; i < len && i0 + i < n; i++) {
      const t = i / SR, dur = b * beat;
      const target = rest ? prev : note, glide = Math.min(1, t / (child ? 0.05 : 0.12));
      const semi = prev + (target - prev) * (1 - (1 - glide) ** 3);
      vib += (TAU * 5.1) / SR;
      const vd = child ? 0 : Math.min(1, Math.max(0, (t - 0.3) / 0.5)) * 0.22;
      const cents = (child ? 22 * drift() : 6 * drift()) / 100 + jit() * 0.06;
      const f = sa * 2 ** ((semi + Math.sin(vib) * vd + cents) / 12);
      ph += (TAU * f) / SR;
      // Each note swells in and sags a little at its end (a lullaby: soft, breathy). The child doesn't swell.
      const want = rest ? 0 : child ? 0.8 : 0.75 + 0.25 * Math.sin(Math.PI * Math.min(1, t / dur));
      amp += (want - amp) * (want > amp ? 0.0012 : 0.0007);
      let v = 0;
      for (let k = 1; k <= 24 && k * f < 6000; k++) v += Math.sin(k * ph) / k ** 1.45;
      src[i0 + i] = v * amp * (1 + 0.05 * shim());
      // Breath: aspiration with every glottal cycle; a breath in during rests.
      const pulse = 0.5 + 0.5 * Math.cos(ph);
      air[i0 + i] = noise() * (amp * (child ? 0.5 : 0.25) * pulse + (rest ? 0.18 * Math.sin(Math.PI * (t / dur)) : 0));
      // Long notes open from "mmm" to "ũũ".
      const wantOpen = !rest && dur >= 0.9 ? Math.min(1, Math.max(0, (t - 0.35) / 0.4)) * 0.8 : 0;
      op += (wantOpen - op) * 0.0005;
      open[i0 + i] = op;
    }
    if (!rest) prev = note;
    i0 += len;
  }
  // Nasal murmur (closed lips) and the open ũ, crossfaded by `open`.
  const m1 = filter(src, biquad('bp', child ? 360 : 270, 2.6)), m2 = filter(src, biquad('bp', 2300, 5));
  const u1 = filter(src, biquad('bp', child ? 420 : 330, 2.2)), u2 = filter(src, biquad('bp', child ? 1000 : 820, 3.5)), u3 = filter(src, biquad('bp', 2700, 5));
  const breath = filter(air, biquad('bp', child ? 2600 : 1800, 0.8));
  const v = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const o = open[i];
    v[i] = (m1[i] * 1.0 + m2[i] * 0.06) * (1 - o) + (u1[i] * 0.85 + u2[i] * 0.42 + u3[i] * 0.08) * o + src[i] * 0.04 + breath[i] * (child ? 0.5 : 0.28);
  }
  return v;
}
{
  // Badki inside the wall: through a foot of packed mud, a little hollow cavity ringing.
  const v = hum({ sa: 220, beat: 0.47, child: false });
  const mud = filter(v, biquad('lp', 950), biquad('lp', 1300), biquad('hp', 120));
  const cav = Float32Array.from(mud);
  for (const [dt, g] of [[0.011, 0.35], [0.019, 0.22], [0.031, 0.14]]) {
    const d = Math.round(dt * SR);
    for (let i = d; i < cav.length; i++) cav[i] += mud[i - d] * g;
  }
  out(`${P2}/lori-wall.wav`, cav);
}
{
  // Khaali Munni: the same tune, a child, flat and hollow (no swell, no vibrato), a touch out of tune.
  const v = hum({ sa: 294, beat: 0.47, child: true });
  out(`${P2}/lori-munni.wav`, filter(v, biquad('hp', 150), biquad('lp', 5000)));
}

// ---------- The wall breathing ----------
{
  const b = decodeMono(path.join(root, 'soundeffect/human/child-breath.wav'));
  const two = new Float32Array(b.length * 2);
  two.set(b); two.set(b, b.length);
  const mud = filter(two, biquad('lp', 1500), biquad('hp', 90));
  const n = mud.length, L = new Float32Array(n), R = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = i / n, pan = -1 + 0.8 * p; // hard left (inside the wall) → just left of centre (at your pillow)
    const g = (0.45 + 0.55 * p) * Math.min(1, i / (0.4 * SR));
    L[i] = mud[i] * g * Math.sqrt((1 - pan) / 2);
    R[i] = mud[i] * g * Math.sqrt((1 + pan) / 2);
  }
  out(`${FX}/wall-breath.wav`, L, R, 0.8);
}

// ---------- A fingertip on soot ----------
{
  const s = buf(6.5), bp = biquad('bp', 2600, 0.9), bp2 = biquad('bp', 5200, 1.6), lp = biquad('lp', 700);
  let t0 = 0.05;
  while (t0 < 6.2) {
    const len = 0.32 + rand() * 0.4, i0 = Math.round(t0 * SR), n = Math.round(len * SR), g = 0.6 + rand() * 0.4;
    for (let i = 0; i < n && i0 + i < s.length; i++) {
      const u = i / n, env = Math.sin(Math.PI * u) ** 0.8 * (0.75 + 0.25 * Math.sin(TAU * 11 * u));
      const grit = rand() < 0.004 ? noise() * 3 : 0;
      const x = noise();
      s[i0 + i] += (bp(x) * 0.9 + bp2(x + grit) * 0.35 + lp(x) * 0.15) * env * g;
    }
    t0 += len + 0.12 + rand() * 0.28;
  }
  // Close, slightly right (the soot is above the lantern on his right).
  out(`${FX}/soot-write.wav`, s.map((v) => v * 0.8), s, 0.8);
}

// ---------- One sharp nail, four fast strokes (JS2 "खुरचन") ----------
{
  const s = buf(1.5), bp1 = biquad('bp', 3100, 6), bp2 = biquad('bp', 1200, 4), hp = biquad('hp', 400);
  for (const [at, len, f0] of [[0.0, 0.26, 3300], [0.3, 0.18, 2900], [0.52, 0.3, 3600], [0.88, 0.42, 3100]]) {
    const i0 = Math.round(at * SR), n = Math.round(len * SR);
    let ph = 0, stick = 1;
    for (let i = 0; i < n; i++) {
      const u = i / n, t = i / SR;
      if (i % 380 === 0) stick = 0.5 + rand() * 0.5;
      const slip = Math.max(0, Math.sin(TAU * (70 + 40 * u) * t)) ** 3 * stick;
      ph += (TAU * (f0 + 500 * Math.sin(TAU * 6 * t) - 400 * u)) / SR;
      const x = noise();
      s[i0 + i] += (bp1(x) * 2.2 * slip + bp2(x) * 0.8 * slip + Math.sin(ph) * 0.45 * (0.4 + 0.6 * slip) + hp(x) * 0.12) * Math.min(1, u / 0.04, (1 - u) / 0.12);
    }
  }
  const d = s.map((v) => Math.tanh(v * 3));
  out(`${FX}/nail-khurchan.wav`, d, d.map((v) => v * 0.9), 0.95);
}

// ---------- Small hands dragged along a mud wall ("घर्र्र्") ----------
{
  const dur = 4.2, s = buf(dur), lp = biquad('lp', 520), bp = biquad('bp', 1600, 1.2);
  let brown = 0, stick = 1;
  for (let i = 0; i < s.length; i++) {
    const t = i / SR, p = t / dur;
    brown = brown * 0.97 + noise() * 0.1;
    if (i % 900 === 0) stick = 0.4 + rand() * 0.6;
    const judder = 0.55 + 0.45 * Math.max(0, Math.sin(TAU * (26 + 8 * Math.sin(TAU * 0.6 * t)) * t)) * stick;
    const env = Math.min(1, t / 0.25) * Math.min(1, (dur - t) / 0.5) * (0.8 + 0.2 * Math.sin(TAU * 1.3 * t));
    const squeak = p > 0.62 && p < 0.7 ? Math.sin(TAU * 1900 * t) * 0.25 * Math.sin(Math.PI * (p - 0.62) / 0.08) : 0;
    s[i] = (lp(brown) * 2.4 + bp(noise()) * 0.35) * judder * env + squeak;
  }
  // It moves left, toward the corner.
  const n = s.length, L = new Float32Array(n), R = new Float32Array(n);
  for (let i = 0; i < n; i++) { const pan = 0.3 - 0.9 * (i / n); L[i] = s[i] * Math.sqrt((1 - pan) / 2); R[i] = s[i] * Math.sqrt((1 + pan) / 2); }
  out(`${FX}/wall-drag.wav`, L, R, 0.85);
}

// ---------- The lantern knocked: "खन्न" ----------
{
  const s = buf(2.2);
  const strike = (at, g) => {
    const i0 = Math.round(at * SR);
    // Tin body: inharmonic partials, fast decay; a dull thunk under it.
    for (const [f, a, d] of [[520, 0.6, 9], [1310, 0.45, 12], [2470, 0.3, 16], [3920, 0.18, 22], [5650, 0.1, 30]]) {
      for (let i = 0; i < 0.6 * SR && i0 + i < s.length; i++) s[i0 + i] += Math.sin((TAU * f * i) / SR) * a * g * Math.exp(-(i / SR) * d);
    }
    for (let i = 0; i < 0.12 * SR && i0 + i < s.length; i++) { const t = i / SR; s[i0 + i] += Math.sin(TAU * (95 + 60 * Math.exp(-t * 40)) * t) * 0.8 * g * Math.exp(-t * 30); }
    // Glass chimney: thin, long, beating ring.
    for (const [f, a, d] of [[1862, 0.3, 3.2], [1871, 0.25, 3.0], [4140, 0.16, 4.5], [6230, 0.08, 6]]) {
      for (let i = 0; i < 1.6 * SR && i0 + i < s.length; i++) s[i0 + i] += Math.sin((TAU * f * i) / SR) * a * g * Math.exp(-(i / SR) * d);
    }
    for (let i = 0; i < 0.01 * SR; i++) s[i0 + i] += noise() * g * (1 - i / (0.01 * SR));
  };
  strike(0, 1);
  strike(0.24, 0.45);
  // The glass rattling in its wire cage as the lantern rocks.
  for (let k = 0; k < 14; k++) {
    const at = 0.32 + k * 0.05 + rand() * 0.02, g = 0.25 * (1 - k / 14), i0 = Math.round(at * SR);
    for (let i = 0; i < 0.03 * SR; i++) s[i0 + i] += (Math.sin((TAU * 3300 * i) / SR) * 0.6 + noise() * 0.4) * g * Math.exp(-(i / SR) * 120);
  }
  const d = filter(s, biquad('hp', 60));
  out(`${FX}/lantern-khann.wav`, d, d.map((v) => v * 0.92), 0.95);
}

// ---------- Sniffing ----------
{
  const s = buf(2.2), bp = biquad('bp', 3600, 1.1), bp2 = biquad('bp', 1200, 1.5);
  for (const [at, len, g] of [[0.05, 0.16, 0.8], [0.32, 0.14, 0.7], [0.58, 0.17, 0.85], [1.0, 0.7, 1]]) {
    const i0 = Math.round(at * SR), n = Math.round(len * SR);
    for (let i = 0; i < n; i++) {
      const u = i / n, env = len < 0.3 ? Math.min(1, u / 0.15) * (1 - u) ** 1.5 : Math.sin(Math.PI * u) ** 1.3;
      const x = noise();
      s[i0 + i] += (bp(x) + bp2(x) * 0.5) * env * g;
    }
  }
  out(`${FX}/sniff.wav`, s, s.map((v) => v * 0.85), 0.7);
}

// ---------- A clay lid, a fist in dry flour, munching ----------
{
  const s = buf(5.0), lid = biquad('bp', 380, 2), pow = biquad('bp', 1500, 0.7), chew = biquad('lp', 900), click = biquad('bp', 2400, 3);
  // The lid: a rough clay scrape and a soft knock as it's set down.
  for (let i = 0; i < 0.45 * SR; i++) { const u = i / (0.45 * SR); s[i] += lid(noise()) * Math.sin(Math.PI * u) * 1.6 * (0.6 + 0.4 * Math.sin(TAU * 30 * u)); }
  for (let i = 0; i < 0.1 * SR; i++) { const t = i / SR; s[Math.round(0.5 * SR) + i] += Math.sin(TAU * 180 * t) * Math.exp(-t * 50) * 0.7; }
  // Two fistfuls of flour (powdery hush), each followed by slow munching.
  for (const at of [0.75, 2.85]) {
    const i0 = Math.round(at * SR);
    for (let i = 0; i < 0.3 * SR; i++) { const u = i / (0.3 * SR); s[i0 + i] += pow(noise()) * Math.sin(Math.PI * u) * 0.9; }
    for (let k = 0; k < 5; k++) {
      const c0 = i0 + Math.round((0.45 + k * 0.36) * SR);
      for (let i = 0; i < 0.14 * SR; i++) { const u = i / (0.14 * SR); s[c0 + i] += (chew(noise()) * 1.4 + (rand() < 0.01 ? click(noise()) * 2 : 0)) * Math.sin(Math.PI * u) ** 2 * 0.8; }
    }
  }
  out(`${FX}/flour-eat.wav`, s, s.map((v) => v * 0.9), 0.75);
}

// ---------- The wick knob: small ratchet clicks ----------
{
  const s = buf(1.2);
  for (let k = 0; k < 7; k++) {
    const i0 = Math.round((0.05 + k * 0.14 + rand() * 0.02) * SR);
    for (let i = 0; i < 0.04 * SR; i++) { const t = i / SR; s[i0 + i] += (Math.sin(TAU * 2250 * t) * 0.5 + noise() * 0.5) * Math.exp(-t * 160); }
  }
  out(`${FX}/wick-turn.wav`, filter(s, biquad('hp', 600)), undefined, 0.6);
}
