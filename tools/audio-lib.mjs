// Shared audio helpers: decode via Remotion's bundled ffmpeg, write WAV, basic DSP.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SR = 44100;

export function findFfmpeg() {
  if (process.env.FFMPEG_PATH && fs.existsSync(process.env.FFMPEG_PATH)) return process.env.FFMPEG_PATH;
  const candidates = [
    'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe',
    'node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg',
    'node_modules/@remotion/compositor-linux-arm64-gnu/ffmpeg',
    'node_modules/@remotion/compositor-darwin-arm64/ffmpeg',
    'node_modules/@remotion/compositor-darwin-x64/ffmpeg',
  ];
  for (const rel of candidates) {
    const full = path.join(root, rel);
    if (fs.existsSync(full)) return full;
  }
  return 'ffmpeg';
}

export const FFMPEG = findFfmpeg();

// Decode any audio file to mono Float32Array @ 44.1k. Optional extra ffmpeg audio filter (-af).
export function decodeMono(file, af) {
  // The bundled ffmpeg has no raw muxers, so pipe a 16-bit WAV and skip to its "data" chunk.
  const args = ['-v', 'error', '-i', file, ...(af ? ['-af', af] : []), '-f', 'wav', '-c:a', 'pcm_s16le', '-ac', '1', '-ar', String(SR), 'pipe:1'];
  const r = spawnSync(FFMPEG, args, { maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(`ffmpeg failed on ${file}: ${r.stderr}`);
  const b = r.stdout, start = b.indexOf('data', 12) + 8;
  const out = new Float32Array(Math.floor((b.length - start) / 2));
  for (let i = 0; i < out.length; i++) out[i] = b.readInt16LE(start + i * 2) / 32768;
  return out;
}

export function writeWavStereo(file, L, R) {
  const n = L.length, data = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) {
    data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32767), i * 4);
    data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32767), i * 4 + 2);
  }
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVE', 8);
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22);
  h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34);
  h.write('data', 36); h.writeUInt32LE(data.length, 40);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.concat([h, data]));
}

export function wavDuration(file) {
  const fd = fs.openSync(file, 'r'), h = Buffer.alloc(44);
  fs.readSync(fd, h, 0, 44, 0); fs.closeSync(fd);
  return h.readUInt32LE(40) / h.readUInt32LE(28);
}

// RBJ biquad (lp / hp / bp), fixed coefficients.
export function biquad(type, freq, q = 0.707) {
  const w = (2 * Math.PI * freq) / SR, c = Math.cos(w), a = Math.sin(w) / (2 * q);
  let b0, b1, b2;
  if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; }
  else if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; }
  else { b0 = a; b1 = 0; b2 = -a; }
  const a0 = 1 + a, a1 = -2 * c, a2 = 1 - a;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return (x) => {
    const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    x2 = x1; x1 = x; y2 = y1; y1 = y;
    return y;
  };
}

export const filter = (sig, ...stages) => {
  const out = Float32Array.from(sig);
  for (const st of stages) for (let i = 0; i < out.length; i++) out[i] = st(out[i]);
  return out;
};

// Trim leading/trailing silence, keeping `pad` seconds.
export function trimSilence(sig, thresh = 0.01, pad = 0.03) {
  let s = 0, e = sig.length - 1;
  while (s < sig.length && Math.abs(sig[s]) < thresh) s++;
  while (e > s && Math.abs(sig[e]) < thresh) e--;
  const p = Math.round(pad * SR);
  return sig.slice(Math.max(0, s - p), Math.min(sig.length, e + p));
}

export function peakNormalize(sig, target = 0.89) {
  let pk = 0;
  for (const v of sig) pk = Math.max(pk, Math.abs(v));
  const g = pk > 0 ? target / pk : 1;
  return sig.map((v) => v * g);
}

// Median F0 (Hz) + jitter via autocorrelation on voiced 40ms frames.
export function pitchStats(sig) {
  const N = 1764, hop = 882, minLag = Math.floor(SR / 400), maxLag = Math.floor(SR / 70);
  const f0s = [];
  for (let s = 0; s + N + maxLag < sig.length; s += hop) {
    let energy = 0;
    for (let i = 0; i < N; i++) energy += sig[s + i] ** 2;
    if (energy / N < 1e-4) continue;
    let best = 0, bestLag = 0;
    for (let lag = minLag; lag <= maxLag; lag++) {
      let acc = 0;
      for (let i = 0; i < N; i++) acc += sig[s + i] * sig[s + i + lag];
      if (acc > best) { best = acc; bestLag = lag; }
    }
    if (best / energy > 0.5) f0s.push(SR / bestLag);
  }
  if (f0s.length < 3) return { f0: 0, jitter: 0, voiced: f0s.length };
  const sorted = [...f0s].sort((a, b) => a - b);
  let jit = 0;
  for (let i = 1; i < f0s.length; i++) jit += Math.abs(f0s[i] - f0s[i - 1]) / f0s[i - 1];
  return { f0: sorted[Math.floor(sorted.length / 2)], jitter: jit / (f0s.length - 1), voiced: f0s.length };
}
