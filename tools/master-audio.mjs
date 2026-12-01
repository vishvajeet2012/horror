// Masters a rendered mix (loudness + lookahead peak limiter) and muxes it onto existing video files
// without re-rendering frames.
//   node tools/master-audio.mjs <mix.wav> <video.mp4> [more videos...]
// Each video is rewritten in place (video stream copied, new AAC audio).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { root, FFMPEG } from './audio-lib.mjs';

const SR = 48000;
const TARGET_RMS_DB = -16; // speech-gated RMS, roughly -14..-15 LUFS: loud enough for phones
const CEILING = 10 ** (-1 / 20); // -1 dBFS

const [mixFile, ...videos] = process.argv.slice(2);
const r = spawnSync(FFMPEG, ['-v', 'error', '-i', mixFile, '-f', 'wav', '-c:a', 'pcm_s16le', '-ac', '2', '-ar', String(SR), 'pipe:1'], { maxBuffer: 1 << 30 });
if (r.status !== 0) throw new Error(String(r.stderr));
const buf = r.stdout, start = buf.indexOf('data', 12) + 8, n = Math.floor((buf.length - start) / 4);
const L = new Float32Array(n), R = new Float32Array(n);
for (let i = 0; i < n; i++) { L[i] = buf.readInt16LE(start + i * 4) / 32768; R[i] = buf.readInt16LE(start + i * 4 + 2) / 32768; }

// 1. Gated loudness: mean power of 400ms blocks louder than -45 dBFS.
const block = Math.round(0.4 * SR);
let pw = 0, cnt = 0;
for (let s = 0; s + block <= n; s += block) {
  let p = 0;
  for (let i = s; i < s + block; i++) p += (L[i] * L[i] + R[i] * R[i]) / 2;
  p /= block;
  if (p > 10 ** (-45 / 10)) { pw += p; cnt++; }
}
const before = 10 * Math.log10(pw / cnt);
const gain = 10 ** ((TARGET_RMS_DB - before) / 20);

// 2. Lookahead limiter: forward sliding-min of needed gain, smoothed attack, 120ms release.
const look = Math.round(0.005 * SR), rel = 1 / (0.12 * SR);
const need = new Float32Array(n);
for (let i = 0; i < n; i++) {
  const pk = Math.max(Math.abs(L[i]), Math.abs(R[i])) * gain;
  need[i] = pk > CEILING ? CEILING / pk : 1;
}
const minAhead = new Float32Array(n);
const dq = [];
for (let i = n - 1; i >= 0; i--) { // min over [i, i + 2*look]
  while (dq.length && need[dq[dq.length - 1]] >= need[i]) dq.pop();
  dq.push(i);
  while (dq[0] > i + 2 * look) dq.shift();
  minAhead[i] = need[dq[0]];
}
let acc = 0, g = 1, reduced = 0;
const out = Buffer.alloc(44 + n * 4);
for (let i = 0; i < n; i++) {
  acc += minAhead[i] - (i >= look ? minAhead[i - look] : 1);
  const smooth = (acc + look) / look; // box average over the last `look` samples (pre-filled with 1)
  g = Math.min(smooth, g + rel);
  if (g < 0.999) reduced++;
  const l = Math.max(-CEILING, Math.min(CEILING, L[i] * gain * g));
  const rr = Math.max(-CEILING, Math.min(CEILING, R[i] * gain * g));
  out.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
  out.writeInt16LE(Math.round(rr * 32767), 46 + i * 4);
}
out.write('RIFF', 0); out.writeUInt32LE(36 + n * 4, 4); out.write('WAVE', 8);
out.write('fmt ', 12); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22);
out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34);
out.write('data', 36); out.writeUInt32LE(n * 4, 40);
const mastered = path.join(root, 'out', path.basename(mixFile).replace(/\.(wav|mp4)$/i, '') + '-mastered.wav');
fs.writeFileSync(mastered, out);
console.log(`loudness ${before.toFixed(1)} -> ${TARGET_RMS_DB} dB (gain ${(20 * Math.log10(gain)).toFixed(1)} dB), limiter active ${((100 * reduced) / n).toFixed(2)}% of samples`);

for (const v of videos) {
  // The remux goes to the system temp folder (another drive), then is copied over the original, so a
  // nearly full project drive never has to hold two copies of the video at once.
  const tmp = path.join(os.tmpdir(), `${path.basename(v, '.mp4')}-${process.pid}.remux.mp4`);
  const m = spawnSync(FFMPEG, ['-v', 'error', '-y', '-i', v, '-i', mastered, '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', tmp]);
  if (m.status !== 0) throw new Error(String(m.stderr));
  fs.copyFileSync(tmp, v);
  fs.rmSync(tmp, { force: true });
  console.log(`muxed -> ${v}`);
}
