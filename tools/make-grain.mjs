// Pre-renders film-grain frames as grayscale PNGs (fx/grain/g0..g11.png). Cycling these is far
// cheaper than an SVG turbulence filter on every frame.
//   node tools/make-grain.mjs
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { root } from './audio-lib.mjs';

const W = 432, H = 768, COUNT = 12;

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
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};

const out = path.join(root, 'fx', 'grain');
fs.mkdirSync(out, { recursive: true });
for (let n = 0; n < COUNT; n++) {
  const raw = Buffer.alloc((W + 1) * H);
  for (let y = 0; y < H; y++) {
    raw[y * (W + 1)] = 0; // filter: none
    for (let x = 0; x < W; x++) {
      // Sum of 3 uniforms ~ gaussian-ish grain around mid-grey.
      const v = (Math.random() + Math.random() + Math.random()) / 3;
      raw[y * (W + 1) + 1 + x] = Math.max(0, Math.min(255, Math.round((v - 0.5) * 2.2 * 128 + 128)));
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8; ihdr[9] = 0; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0; // 8-bit grayscale
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 6 })), chunk('IEND', Buffer.alloc(0)),
  ]);
  fs.writeFileSync(path.join(out, `g${n}.png`), png);
}
console.log(`${COUNT} grain frames -> fx/grain/`);
