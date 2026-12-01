// Decode any image (png/jpg/webp) to raw RGB with the bundled ffmpeg (which has no rawvideo muxer): ffmpeg writes a
// plain rgb24 PNG to a temp file, and this module un-filters it with zlib. Optional `scale` = "W:H".
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawnSync } from 'node:child_process';
import { FFMPEG } from './audio-lib.mjs';

export const FF = FFMPEG;

export const decodePngRgb = (buf) => {
  let p = 8, w = 0, h = 0, ct = 2;
  const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), type = buf.toString('ascii', p + 4, p + 8), data = buf.subarray(p + 8, p + 8 + len);
    if (type === 'IHDR') { w = data.readUInt32BE(0); h = data.readUInt32BE(4); ct = data[9]; }
    if (type === 'IDAT') idat.push(data);
    p += 12 + len;
  }
  const bpp = ct === 6 ? 4 : 3, stride = w * bpp, raw = zlib.inflateSync(Buffer.concat(idat)), out = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? out[y * stride + x - bpp] : 0, b = y > 0 ? out[(y - 1) * stride + x] : 0, c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0;
      let v = line[x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      out[y * stride + x] = v & 255;
    }
  }
  if (bpp === 3) return { w, h, rgb: out };
  const rgb = Buffer.alloc(w * h * 3);
  for (let i = 0; i < w * h; i++) { rgb[i * 3] = out[i * 4]; rgb[i * 3 + 1] = out[i * 4 + 1]; rgb[i * 3 + 2] = out[i * 4 + 2]; }
  return { w, h, rgb };
};

export const readRgb = (file, scale) => {
  const tmp = path.join(os.tmpdir(), `pngrgb-${process.pid}-${Math.random().toString(36).slice(2)}.png`);
  const args = ['-hide_banner', '-loglevel', 'error', '-y', '-i', file, '-frames:v', '1'];
  if (scale) args.push('-vf', `scale=${scale}`);
  args.push('-pix_fmt', 'rgb24', tmp);
  spawnSync(FF, args);
  if (!fs.existsSync(tmp)) return null;
  const r = decodePngRgb(fs.readFileSync(tmp));
  fs.rmSync(tmp, { force: true });
  return r;
};
