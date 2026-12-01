// Turns images drawn on a flat green (#00FF00) background into real transparent PNGs.
// AI image tools (Grok etc.) often fake transparency with a baked-in checkerboard, so characters are generated on
// flat green instead and keyed here. Uses the bundled ffmpeg only to decode (any of png/jpg/webp) to raw RGB.
//   node tools/key-green.mjs <dir> <name> [<name> ...]
//   -> <dir>/keyed/<name>.png (the source may be <name>.png / .jpg / .jpeg / .webp)
// Key: how much green dominates red and blue. Soft edge between KEY_LO and KEY_HI; green spill on the edges is
// pulled back to the larger of red/blue so the outline doesn't glow green.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { readRgb } from './png-rgb.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KEY_LO = 28, KEY_HI = 80;

const [dirArg, ...names] = process.argv.slice(2);
if (!dirArg || names.length === 0) {
  console.error('usage: node tools/key-green.mjs <dir> <name> [<name> ...]');
  process.exit(1);
}
const dir = path.resolve(dirArg);
fs.mkdirSync(path.join(dir, 'keyed'), { recursive: true });

const CRC = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};
const writePngRgba = (file, w, h, rgba) => {
  const raw = Buffer.alloc(h * (w * 4 + 1));
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  fs.writeFileSync(file, Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ]));
};

for (const name of names) {
  const src = ['png', 'jpg', 'jpeg', 'webp'].map((e) => path.join(dir, `${name}.${e}`)).find((f) => fs.existsSync(f));
  if (!src) { console.log(`skip  ${name} (not found)`); continue; }
  const img = readRgb(src);
  if (!img) { console.log(`skip  ${name} (decode failed)`); continue; }
  const { w, h, rgb } = img;
  const out = Buffer.alloc(w * h * 4);
  let cut = 0;
  for (let i = 0; i < w * h; i++) {
    let r = rgb[i * 3], g = rgb[i * 3 + 1], b = rgb[i * 3 + 2];
    const dom = g - Math.max(r, b);
    const k = Math.min(1, Math.max(0, (dom - KEY_LO) / (KEY_HI - KEY_LO)));
    if (dom > 0) g = Math.max(r, b) + Math.round(dom * (1 - k) * 0.3); // despill
    // The AI tool's small mark in the bottom-right corner (e.g. "Grok") is cleared outright.
    const x = i % w, y = Math.floor(i / w);
    const mark = x > w * 0.8 && y > h * 0.94;
    const a = mark ? 0 : Math.round(255 * (1 - k));
    if (a === 0) cut++;
    out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b; out[i * 4 + 3] = a;
  }
  const dst = path.join(dir, 'keyed', `${name}.png`);
  writePngRgba(dst, w, h, out);
  console.log(`ok    ${name}  ${w}x${h}  ${Math.round((cut / (w * h)) * 100)}% transparent -> ${path.relative(root, dst)}`);
}
