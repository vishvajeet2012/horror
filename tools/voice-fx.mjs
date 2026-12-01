// Places each voice line "in the room": distance, walls, doors, direction. Headphones recommended.
//   node tools/voice-fx.mjs story1/scriptStory/part1-voiceover.json
// Reads <outDir>/<id>.mp3, writes <outDir>/fx/<id>.wav (stereo) + <outDir>/fx/durations.json.
// "speech" in durations.json is the dry speech length (timeline uses it); reverb tails may ring past it.
import fs from 'node:fs';
import path from 'node:path';
import { SR, root, decodeMono, writeWavStereo, biquad, filter, trimSilence, peakNormalize } from './audio-lib.mjs';

// Freeverb-style stereo reverb. Returns [wetL, wetR].
function reverb(sig, { room = 0.84, damp = 0.3, predelay = 0.02 }) {
  const combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617];
  const aps = [556, 441, 341, 225];
  const pd = Math.round(predelay * SR);
  const run = (spread) => {
    const out = new Float32Array(sig.length);
    const cb = combs.map((d) => ({ buf: new Float32Array(d + spread), i: 0, store: 0 }));
    const ab = aps.map((d) => ({ buf: new Float32Array(d + spread), i: 0 }));
    for (let n = 0; n < sig.length; n++) {
      const x = (n >= pd ? sig[n - pd] : 0) * 0.015;
      let acc = 0;
      for (const c of cb) {
        const y = c.buf[c.i];
        c.store = y * (1 - damp) + c.store * damp;
        c.buf[c.i] = x + c.store * room;
        c.i = (c.i + 1) % c.buf.length;
        acc += y;
      }
      for (const a of ab) {
        const b = a.buf[a.i];
        a.buf[a.i] = acc + b * 0.5;
        a.i = (a.i + 1) % a.buf.length;
        acc = b - acc;
      }
      out[n] = acc;
    }
    return out;
  };
  return [run(0), run(23)];
}

const pad = (sig, sec) => { const o = new Float32Array(sig.length + Math.round(sec * SR)); o.set(sig); return o; };
const delay = (sig, sec) => { const d = Math.round(sec * SR), o = new Float32Array(sig.length); for (let i = d; i < o.length; i++) o[i] = sig[i - d]; return o; };
const sat = (sig, drive) => sig.map((v) => Math.tanh(v * drive) / Math.tanh(drive));
const mix = (a, b, gb = 1) => a.map((v, i) => v + (b[i] ?? 0) * gb);

// Puppeteer's "boli" (reed whistle) voice: pitched up 4 semitones, squeezed through a narrow nasal
// band and overdriven into a buzzing kazoo, with a little of the clean voice left for intelligibility.
const boliVoice = (src) => {
  const up = trimSilence(decodeMono(src, 'asetrate=55566,aresample=44100,atempo=0.794'));
  const buzz = sat(filter(up, biquad('bp', 1900, 3.5), biquad('bp', 1900, 2.5)), 6);
  const clean = filter(up, biquad('hp', 400), biquad('lp', 5000));
  const v = new Float32Array(up.length);
  for (let i = 0; i < v.length; i++) v[i] = buzz[i] * 0.55 + clean[i] * 0.45;
  return v;
};

const PRESETS = {
  // Narrator: clean, centered, a hint of the room so he sits inside the scene.
  narrator(dry) {
    const s = filter(dry, biquad('hp', 80));
    const x = pad(s, 0.4), [wl, wr] = reverb(x, { room: 0.55, damp: 0.5, predelay: 0.01 });
    return [mix(x, wl, 0.6), mix(x, wr, 0.6)];
  },
  // From across the courtyard: thin, distant, mostly reverb, off to the left.
  far(dry) {
    const s = filter(dry, biquad('hp', 300), biquad('lp', 2000), biquad('lp', 2600));
    const x = pad(s, 1.6), [wl, wr] = reverb(x, { room: 0.9, damp: 0.25, predelay: 0.045 });
    const L = mix(x.map((v) => v * 0.45), wl, 3.2), R = mix(x.map((v) => v * 0.18), wr, 2.4);
    return [L.map((v) => v * 0.8), R.map((v) => v * 0.8)];
  },
  // Story 5: from high up in the peepal over your head: clear, but out in the open night air with a long
  // soft tail. Centred and mono-safe, so a laugh up there still carries on a phone speaker.
  above(dry) {
    const s = filter(dry, biquad('hp', 180), biquad('lp', 6500));
    const x = pad(s, 1.6), [wl, wr] = reverb(x, { room: 0.8, damp: 0.45, predelay: 0.04 });
    // Wet kept low enough that each "ha" of a laugh stays distinct instead of washing into one hiss.
    return [mix(x, wl, 0.6), mix(x, wr, 0.6)];
  },
  // Right behind the wooden door: muffled, close, slightly left of centre.
  door(dry) {
    const s = filter(dry, biquad('hp', 120), biquad('lp', 850), biquad('lp', 1100));
    const x = pad(s, 0.5), [wl, wr] = reverb(x, { room: 0.6, damp: 0.4, predelay: 0.008 });
    return [mix(x.map((v) => v * 1.0), wl, 0.9), mix(x.map((v) => v * 0.75), wr, 0.9)];
  },
  // Inside the room, behind you: dry, intimate, a little dark, pulled right with a Haas delay.
  close(dry) {
    const s = filter(dry, biquad('hp', 90), biquad('lp', 5500));
    const x = pad(s, 0.3);
    return [delay(x, 0.014).map((v) => v * 0.55), x.map((v) => v * 1.0)];
  },
  // Flashback memory: band-limited, warm, a little worn.
  memory(dry) {
    const s = sat(filter(dry, biquad('hp', 250), biquad('lp', 4200)), 1.6);
    const x = pad(s, 0.8), [wl, wr] = reverb(x, { room: 0.75, damp: 0.35, predelay: 0.02 });
    return [mix(x, wl, 1.3), mix(x, wr, 1.3)];
  },
  // Old cassette: band-limited, a little saturated, wow/flutter (wobbling delay) and tape hiss.
  cassette(dry) {
    const s = sat(filter(dry, biquad('hp', 320), biquad('lp', 3400), biquad('lp', 3800)), 1.5);
    const x = pad(s, 0.4), out = new Float32Array(x.length), hiss = filter(Float32Array.from(x, () => Math.random() * 2 - 1), biquad('hp', 2500), biquad('lp', 7000));
    for (let i = 0; i < x.length; i++) {
      const t = i / SR;
      const d = (0.004 + 0.0012 * Math.sin(2 * Math.PI * 0.6 * t) + 0.00015 * Math.sin(2 * Math.PI * 6.3 * t)) * SR;
      const p = i - d, i0 = Math.floor(p), f = p - i0;
      const v = i0 >= 0 && i0 + 1 < x.length ? x[i0] * (1 - f) + x[i0 + 1] * f : 0;
      out[i] = v + hiss[i] * 0.02;
    }
    return [out, out];
  },
  // From deep inside a stone well: dark, a fast flutter echo off the round shaft, long tail.
  well(dry) {
    const s = filter(dry, biquad('hp', 120), biquad('lp', 2400));
    const x = pad(s, 2.4), echo = new Float32Array(x.length), d = Math.round(0.038 * SR);
    for (let i = 0; i < x.length; i++) echo[i] = x[i] + (i >= d ? echo[i - d] * 0.55 : 0);
    const [wl, wr] = reverb(echo, { room: 0.93, damp: 0.35, predelay: 0.06 });
    return [mix(echo.map((v) => v * 0.35), wl, 2.6), mix(echo.map((v) => v * 0.35), wr, 2.6)];
  },
  // Cassette whose tape gets chewed after `seg.chewAt`: it drags (pitch sinks, wobbles), drops out, dies.
  'cassette-chew'(dry, src, seg) {
    const words = seg.text.replace(/\[[^\]]*\]/g, '').trim().split(/\s+/);
    const w = (x) => x.replace(/[\s…।?,—]/g, '').length + (x.endsWith('…') ? 5 : 0) + (/[।?]$/.test(x) ? 3 : 0);
    const idx = words.findIndex((x) => x.includes(seg.chewAt));
    const at = (words.slice(0, idx + 1).reduce((a, x) => a + w(x), 0) / words.reduce((a, x) => a + w(x), 0)) * dry.length;
    const out = [];
    for (let i = 0; i < at; i++) out.push(dry[i]);
    let p = at;
    for (let i = 0; i < 1.7 * SR && p < dry.length - 1; i++) {
      const t = i / SR, rate = Math.max(0.35, 1 - 0.5 * t) + 0.18 * Math.sin(2 * Math.PI * 5 * t);
      const i0 = Math.floor(p), f = p - i0, gate = Math.sin(2 * Math.PI * 9 * t + 1) > -0.4 || t < 0.3 ? 1 : 0.1;
      out.push((dry[i0] * (1 - f) + dry[i0 + 1] * f) * gate * Math.min(1, (1.7 - t) / 0.3));
      p += rate;
    }
    const warped = Float32Array.from(out);
    return [...PRESETS.cassette(warped), warped.length];
  },
  // Not really Nani: the same tape sound, but a semitone lower and ~6% slower. Just "off" enough.
  'fake-nani'(dry, src) {
    const low = peakNormalize(trimSilence(decodeMono(src, 'asetrate=41630,aresample=44100')), 0.89);
    return [...PRESETS.cassette(low), low.length];
  },
  boli(dry, src) {
    const v = boliVoice(src);
    const x = pad(v, 0.4), [wl, wr] = reverb(x, { room: 0.6, damp: 0.4, predelay: 0.01 });
    return [mix(x, wl, 0.6), mix(x, wr, 0.6), v.length];
  },
  // The same whistle voice from somewhere high up in the dark: darker, far, mostly a big room.
  'boli-ceiling'(dry, src) {
    const v = filter(boliVoice(src), biquad('lp', 3800));
    const x = pad(v, 2.2), [wl, wr] = reverb(x, { room: 0.9, damp: 0.3, predelay: 0.04 });
    return [mix(x.map((s) => s * 0.6), wl, 2.2), mix(x.map((s) => s * 0.6), wr, 2.2), v.length];
  },
  // Sunny's own voice coming back as the boli, over the call: the whistle voice through the phone band.
  'phone-boli'(dry, src) {
    const v = boliVoice(src);
    return [...PRESETS.phone(v), v.length];
  },
  // The Sutradhar in the same room: the whistle voice with his own voice an octave down under it, and
  // a long, deep echo.
  'boli-deep'(dry, src) {
    const v = boliVoice(src), low = filter(trimSilence(decodeMono(src, 'asetrate=33075,aresample=44100,atempo=1.333')), biquad('lp', 1800));
    const n = Math.max(v.length, low.length), m = new Float32Array(n);
    for (let i = 0; i < n; i++) m[i] = (v[i] ?? 0) * 0.7 + (low[i] ?? 0) * 0.6;
    const x = pad(m, 2.0), echo = new Float32Array(x.length), d = Math.round(0.21 * SR);
    for (let i = 0; i < x.length; i++) echo[i] = x[i] + (i >= d ? echo[i - d] * 0.35 : 0);
    const [wl, wr] = reverb(echo, { room: 0.88, damp: 0.35, predelay: 0.03 });
    return [mix(echo, wl, 1.4), mix(echo, wr, 1.4), n];
  },
  // Abhay at the very end: his own voice, with the boli already in it, half and half.
  'boli-light'(dry, src) {
    const v = boliVoice(src), n = Math.max(dry.length, v.length), m = new Float32Array(n);
    const clean = filter(dry, biquad('hp', 90));
    for (let i = 0; i < n; i++) m[i] = (clean[i] ?? 0) * 0.6 + (v[i] ?? 0) * 0.55;
    const x = pad(m, 0.6), [wl, wr] = reverb(x, { room: 0.65, damp: 0.4, predelay: 0.015 });
    return [mix(x, wl, 0.7), mix(x, wr, 0.7), n];
  },
  // Munia set free: soft, bright, echoing away (centred, so it stays clean on a phone speaker).
  echo(dry) {
    const s = filter(dry, biquad('hp', 200), biquad('lp', 7500));
    const x = pad(s, 2.4), e = new Float32Array(x.length), d = Math.round(0.32 * SR);
    for (let i = 0; i < x.length; i++) e[i] = x[i] + (i >= d ? e[i - d] * 0.45 : 0);
    const [wl, wr] = reverb(e, { room: 0.86, damp: 0.25, predelay: 0.03 });
    return [mix(e, wl, 1.2), mix(e, wr, 1.2)];
  },
  // A video call through the phone speaker: narrow band, squashed, a little digital grit, tiny room.
  phone(dry) {
    const band = sat(filter(dry, biquad('hp', 420), biquad('hp', 420), biquad('lp', 3300), biquad('lp', 3300)), 2.6);
    const q = 2 ** 8, x = pad(band.map((v) => Math.round(v * q) / q), 0.3);
    const [wl] = reverb(x, { room: 0.35, damp: 0.6, predelay: 0.004 });
    const m = mix(x, wl, 0.35);
    return [m, m];
  },
  // Right at your ear: dry and intimate, equal-power panned by seg.pan (-1 left .. 1 right). No
  // inter-channel delay, so it stays clean on a mono phone speaker.
  ear(dry, src, seg) {
    const s = filter(dry, biquad('hp', 100), biquad('lp', 7000));
    const x = pad(s, 0.3), p = (((seg.pan ?? 0.8) + 1) / 2) * (Math.PI / 2);
    const [wl, wr] = reverb(x, { room: 0.4, damp: 0.6, predelay: 0.003 });
    return [mix(x.map((v) => v * Math.cos(p)), wl, 0.25), mix(x.map((v) => v * Math.sin(p)), wr, 0.25)];
  },
  // In the haveli with you: old stone walls, a bare high-ceilinged room. More room than the narrator, still close.
  room(dry) {
    const s = filter(dry, biquad('hp', 110), biquad('lp', 6000));
    const x = pad(s, 0.9), [wl, wr] = reverb(x, { room: 0.82, damp: 0.3, predelay: 0.025 });
    // Dry voice identical in both channels: an inter-channel delay would comb-filter on mono phone speakers.
    return [mix(x, wl, 1.1), mix(x, wr, 1.1)];
  },
  // Recorded on someone else's camera: cheap mic band, compressed and crushed, mic hiss, a small room.
  // Opt-in: a segment that sets seg.pan (-1 left .. 1 right) is equal-power panned like `ear` (where in the room
  // the person was when the phone heard them). No footage segment carried `pan` before this, so older output is mono as before.
  footage(dry, src, seg) {
    const band = sat(filter(dry, biquad('hp', 280), biquad('lp', 3800), biquad('lp', 4200)), 2.2);
    const x = pad(band, 0.5), [wl] = reverb(x, { room: 0.5, damp: 0.5, predelay: 0.006 });
    const hiss = filter(Float32Array.from(x, () => Math.random() * 2 - 1), biquad('hp', 1800), biquad('lp', 6500));
    const q = 2 ** 9, out = new Float32Array(x.length);
    for (let i = 0; i < x.length; i++) out[i] = Math.round((x[i] + wl[i] * 0.5) * q) / q + hiss[i] * 0.025;
    if (seg?.pan === undefined) return [out, out];
    const p = ((seg.pan + 1) / 2) * (Math.PI / 2);
    return [out.map((v) => v * Math.cos(p)), out.map((v) => v * Math.sin(p))];
  },
  // Jumpscare voice: the original with a pitched-down copy under it, saturated, dead centre and close.
  demon(dry, src, seg) {
    // The low copy is decoded from the whole file; cut it to the (maxLen-trimmed) dry line so it can't run on.
    const low = trimSilence(decodeMono(src, [seg.af, 'asetrate=35280,aresample=44100,atempo=1.25'].filter(Boolean).join(','))).slice(0, dry.length);
    const n = Math.max(dry.length, low.length);
    const v = new Float32Array(n);
    for (let i = 0; i < n; i++) v[i] = (dry[i] ?? 0) * 0.55 + (low[i] ?? 0) * 0.9;
    const s = sat(filter(v, biquad('hp', 80)), 2.4);
    const x = pad(s, 0.4), [wl, wr] = reverb(x, { room: 0.5, damp: 0.5, predelay: 0.005 });
    return [mix(x, wl, 0.5), mix(delay(x, 0.006), wr, 0.5), n];
  },
  // Whisper circling the head (L -> R -> L) with a pitched-down "second voice" underneath.
  'whisper-around'(dry, src, seg) {
    const s = filter(dry, biquad('hp', 120));
    const low = filter(trimSilence(decodeMono(src, [seg.af, 'asetrate=35280,aresample=44100,atempo=1.25'].filter(Boolean).join(','))), biquad('lp', 3000));
    const n = s.length + Math.round(0.5 * SR), L = new Float32Array(n), R = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / SR, p = (Math.sin(2 * Math.PI * 0.22 * t - Math.PI / 2) + 1) / 2; // 0 = left, 1 = right
      const v = s[i] ?? 0, u = low[i] ?? 0;
      L[i] = v * Math.cos((p * Math.PI) / 2) + u * 0.4 * Math.sin((p * Math.PI) / 2);
      R[i] = v * Math.sin((p * Math.PI) / 2) + u * 0.4 * Math.cos((p * Math.PI) / 2);
    }
    return [L, R];
  },
  // Story 4: Apvarg tells the story from inside Tunnel 33. The narrator, plus a faint, dark echo far
  // behind him that only a careful listener notices. It grows part by part: seg.surang (0.22 in Part 1).
  'narrator-surang'(dry, src, seg) {
    const g = seg.surang ?? 0.22;
    const s = filter(dry, biquad('hp', 80));
    const x = pad(s, 1.4), [wl, wr] = reverb(x, { room: 0.55, damp: 0.5, predelay: 0.01 });
    const far = filter(delay(x, 0.16), biquad('lp', 1800));
    const [tl, tr] = reverb(far, { room: 0.9, damp: 0.4, predelay: 0.02 });
    return [x.map((v, i) => v + wl[i] * 0.6 + tl[i] * g), x.map((v, i) => v + wr[i] * 0.6 + tr[i] * g)];
  },
  // Out in the open on a hillside: dry and close, a faint slap-back off the far slope, a little air. Mono-safe.
  outdoor(dry) {
    const s = filter(dry, biquad('hp', 100), biquad('lp', 7000));
    const x = pad(s, 1.0), slap = filter(delay(x, 0.28), biquad('lp', 1600));
    const [wl, wr] = reverb(x, { room: 0.4, damp: 0.6, predelay: 0.01 });
    return [x.map((v, i) => v + slap[i] * 0.12 + wl[i] * 0.3), x.map((v, i) => v + slap[i] * 0.12 + wr[i] * 0.3)];
  },
  // A small wooden toy-train compartment: close, a short boxy reflection, mono-safe.
  cabin(dry) {
    const s = filter(dry, biquad('hp', 110), biquad('lp', 6500));
    const x = pad(s, 0.5), [wl, wr] = reverb(x, { room: 0.5, damp: 0.55, predelay: 0.006 });
    return [mix(x, wl, 0.55), mix(x, wr, 0.55)];
  },
  // Comedy dialogue: close and bright, just enough of a small room that it isn't dead dry. Mono-safe.
  toon(dry) {
    const s = filter(dry, biquad('hp', 100), biquad('lp', 8000));
    const x = pad(s, 0.4), [wl, wr] = reverb(x, { room: 0.42, damp: 0.6, predelay: 0.005 });
    return [mix(x, wl, 0.35), mix(x, wr, 0.35)];
  },
  // Inside a kilometre of stone tunnel: dark, a long slap-back off the far wall, a big tail; panned by seg.pan.
  tunnel(dry, src, seg) {
    const s = filter(dry, biquad('hp', 140), biquad('lp', 3200));
    const x = pad(s, 2.2), e = new Float32Array(x.length), d = Math.round(0.11 * SR);
    for (let i = 0; i < x.length; i++) e[i] = x[i] + (i >= d ? e[i - d] * 0.42 : 0);
    const [wl, wr] = reverb(e, { room: 0.9, damp: 0.45, predelay: 0.03 });
    const p = (((seg.pan ?? 0) + 1) / 2) * (Math.PI / 2);
    return [mix(x.map((v) => v * Math.cos(p) * 1.2), wl, 1.6), mix(x.map((v) => v * Math.sin(p) * 1.2), wr, 1.6)];
  },
  // Dishu calling from inside the tunnel: the tunnel first, then squeezed through the phone band.
  'phone-tunnel'(dry, src, seg) {
    const [L, R] = PRESETS.tunnel(dry, src, { ...seg, pan: 0 });
    return [...PRESETS.phone(L.map((v, i) => (v + R[i]) / 2)), dry.length];
  },
};

// Output peak per preset: distance has to be audible as loudness, not just tone.
// The far call still has to be intelligible over the room tone, so it is only ~4 dB under the narrator.
const LEVEL = {
  narrator: 0.74, far: 0.5, door: 0.62, close: 0.72, memory: 0.66, 'whisper-around': 0.78,
  cassette: 0.62, 'cassette-chew': 0.62, 'fake-nani': 0.62, well: 0.55, demon: 0.95, boli: 0.8,
  room: 0.7, footage: 0.6, 'boli-ceiling': 0.75, phone: 0.6, ear: 0.78, 'phone-boli': 0.75, 'boli-deep': 0.9, 'boli-light': 0.8, echo: 0.7,
  'narrator-surang': 0.74, cabin: 0.7, tunnel: 0.55, 'phone-tunnel': 0.6, outdoor: 0.72, toon: 0.75, above: 0.8,
};
// Some voices are too dynamic for a peak level to say how loud they sound (Kesar Bai's slow, breathy
// lines came out ~7 dB under the narrator). These are set by speech-gated RMS instead (dBFS), peak-capped.
const RMS_TARGET = { room: -17, footage: -17.5, phone: -17, cabin: -17, 'phone-tunnel': -18, outdoor: -17, toon: -17, above: -16.5 };
const gatedRms = (L, R) => {
  const w = Math.round(0.05 * SR);
  let p = 0, c = 0;
  for (let i = 0; i + w <= L.length; i += w) {
    let e = 0;
    for (let j = i; j < i + w; j++) e += (L[j] * L[j] + R[j] * R[j]) / 2;
    e /= w;
    if (e > 1e-5) { p += e; c++; }
  }
  return c ? 10 * Math.log10(p / c) : -99;
};

const file = path.resolve(process.argv[2]);
const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
const voDir = path.resolve(path.dirname(file), cfg.outDir), fxDir = path.join(voDir, 'fx');
const durations = {};

for (const seg of cfg.segments) {
  // "reuse": copy an already-processed wav from an earlier part (recaps), keeping its timing.
  if (seg.reuse) {
    const from = path.join(root, seg.reuse);
    fs.mkdirSync(fxDir, { recursive: true });
    fs.copyFileSync(from, path.join(fxDir, `${seg.id}.wav`));
    const srcDur = JSON.parse(fs.readFileSync(path.join(path.dirname(from), 'durations.json'), 'utf8'));
    const base = path.basename(from, '.wav');
    let dur = srcDur[base];
    if (!dur) {
      const v1 = path.join(path.dirname(from), 'durations-v1.json');
      if (fs.existsSync(v1)) dur = JSON.parse(fs.readFileSync(v1, 'utf8'))[base];
    }
    if (!dur) throw new Error(`No duration for reused ${seg.reuse}`);
    durations[seg.id] = dur;
    console.log(`ok  ${seg.id.padEnd(20)} reuse ${seg.reuse}`);
    continue;
  }
  // "source": process another line's recording (e.g. the same words, but from behind the door).
  // "sfx": a recorded sound (path from the project root) instead of a TTS take, e.g. a real laugh or sob;
  // "af" is an ffmpeg filter applied while decoding it (trim, slow down, pitch down).
  const src = seg.sfx ? path.join(root, seg.sfx) : path.join(voDir, `${seg.source ?? seg.id}.mp3`);
  let dry = peakNormalize(trimSilence(decodeMono(src, seg.af)), 0.89);
  if (seg.maxLen && dry.length > seg.maxLen * SR) {
    // Safety net for runaway TTS takes (laughs/sobs): cut with a short fade.
    const n = Math.round(seg.maxLen * SR), fade = Math.round(0.2 * SR);
    dry = dry.slice(0, n).map((v, i) => v * Math.min(1, (n - i) / fade));
  }
  const preset = PRESETS[seg.fx ?? 'narrator'];
  if (!preset) throw new Error(`Unknown fx "${seg.fx}" in ${seg.id}`);
  // A preset may return a third value: the speech length after it re-timed the voice (chew, fake-nani, demon).
  let [L, R, speechLen] = preset(dry, src, seg);
  if (speechLen !== undefined) dry = new Float32Array(speechLen);
  // Trim the silent reverb tail, then normalise both channels together.
  let end = L.length - 1;
  while (end > dry.length && Math.abs(L[end]) < 0.002 && Math.abs(R[end]) < 0.002) end--;
  L = L.slice(0, end + 1); R = R.slice(0, end + 1);
  let pk = 0;
  for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  const fxName = seg.fx ?? 'narrator';
  // seg.rms (dBFS) overrides the preset for one line, e.g. a distant song that must still carry.
  const target = seg.rms ?? RMS_TARGET[fxName];
  // RMS-levelled voices are not capped by their loudest peak (a peaky old voice would stay ~5 dB quiet);
  // instead peaks above the knee are rounded off softly, so nothing passes 0.98.
  const g = target !== undefined ? 10 ** ((target - gatedRms(L, R)) / 20) : LEVEL[fxName] / pk;
  const knee = 0.7, room = 0.98 - knee;
  const soft = (v) => (Math.abs(v) <= knee ? v : Math.sign(v) * (knee + room * Math.tanh((Math.abs(v) - knee) / room)));
  writeWavStereo(path.join(fxDir, `${seg.id}.wav`), L.map((v) => soft(v * g)), R.map((v) => soft(v * g)));
  durations[seg.id] = { speech: +(dry.length / SR).toFixed(3), file: +(L.length / SR).toFixed(3) };
  console.log(`ok  ${seg.id.padEnd(20)} ${(seg.fx ?? 'narrator').padEnd(15)} speech ${durations[seg.id].speech}s`);
}
fs.writeFileSync(path.join(fxDir, 'durations.json'), JSON.stringify(durations, null, 2) + '\n');
