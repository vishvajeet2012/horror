// Re-encodes a master render into an upload-friendly copy (~8-9 Mbps, faststart). Audio is copied as-is,
// so run master-audio first. --gpu encodes on the NVIDIA card (h264_nvenc) instead of libx264.
//   node tools/instagram.mjs story1/video/part2/jawab-mat-dena-part2.mp4 [--gpu]
import { spawnSync } from 'node:child_process';
import { FFMPEG } from './audio-lib.mjs';
const input = process.argv[2];
const gpu = process.argv.includes('--gpu');
const output = input.replace(/\.mp4$/i, '-instagram.mp4');
const video = gpu
  ? ['-c:v', 'h264_nvenc', '-preset', 'p6', '-rc', 'vbr', '-cq', '23', '-b:v', '9M', '-maxrate', '12M', '-bufsize', '24M']
  : ['-c:v', 'libx264', '-preset', 'slow', '-crf', '22', '-maxrate', '12M', '-bufsize', '24M'];
const r = spawnSync(FFMPEG, [
  '-v', 'error', '-y', '-i', input, ...video, '-pix_fmt', 'yuv420p',
  '-movflags', '+faststart', '-c:a', 'copy', output,
], { stdio: 'inherit' });
if (r.status !== 0) process.exit(r.status ?? 1);
console.log(`-> ${output}`);
