// Renders preview stills (half size) at given seconds, bundling once.
//   node tools/stills.mjs S1P1 0 3.5 11 ...        (--png: full-size PNGs instead of half-size JPEGs; --gpu: Chrome on the GPU)
// The bundle (a full copy of public/, ~0.5 GB) goes to out/stills-bundle and is deleted afterwards, so
// previews don't pile up in the system temp folder on C:.
import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { root } from './audio-lib.mjs';

const args = process.argv.slice(2), png = args.includes('--png'), gpu = args.includes('--gpu');
const [id, ...secs] = args.filter((a) => a !== '--png' && a !== '--gpu');
const chromiumOptions = gpu ? { gl: 'angle' } : {};
// STILLS_BUNDLE_DIR moves the bundle elsewhere (e.g. a temp folder on another drive when G: is nearly full).
// STILLS_ENTRY bundles another entry file instead of src/index.ts (a dev entry for a part that is not in Root.tsx yet,
// so a half-finished part can be previewed without breaking renders that bundle the main Root).
const outDir = path.join(process.env.STILLS_BUNDLE_DIR ?? path.join(root, 'out'), `stills-bundle-${process.pid}-${Date.now()}`);
fs.rmSync(outDir, { recursive: true, force: true });
try {
  const serveUrl = await bundle({ entryPoint: path.join(root, process.env.STILLS_ENTRY ?? 'src/index.ts'), publicDir: path.join(root, 'public'), outDir });
  const composition = await selectComposition({ serveUrl, id, chromiumOptions });
  for (const s of secs) {
    const frame = Math.min(composition.durationInFrames - 1, Math.round(Number(s) * composition.fps));
    const output = path.join(root, 'out', 'stills', `${id}-${String(s).padStart(6, '0')}.${png ? 'png' : 'jpg'}`);
    await renderStill({ composition, serveUrl, output, frame, ...(png ? { imageFormat: 'png', scale: 1 } : { imageFormat: 'jpeg', jpegQuality: 80, scale: 0.5 }), timeoutInMilliseconds: 120000, chromiumOptions });
    console.log(`ok ${s}s -> ${path.relative(root, output)}`);
  }
} finally {
  fs.rmSync(outDir, { recursive: true, force: true });
}
