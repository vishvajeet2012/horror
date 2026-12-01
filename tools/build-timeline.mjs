// Builds the Remotion timeline (line start/end, scenes, caption chunks) from the VO config + fx durations.
//   node tools/build-timeline.mjs story1/scriptStory/part1-voiceover.json
// Writes src/generated/<compositionId>.json (compositionId from cfg.composition, default "S1P1").
import fs from 'node:fs';
import path from 'node:path';
import { SR, root, decodeMono, trimSilence } from './audio-lib.mjs';

const fps = 30;
const file = path.resolve(process.argv[2]);
const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
const voDir = path.resolve(path.dirname(file), cfg.outDir);
const durations = JSON.parse(fs.readFileSync(path.join(voDir, 'fx', 'durations.json'), 'utf8'));
const publicVoDir = path.relative(root, path.join(voDir, 'fx')).replace(/\\/g, '/');

// Split a line into phrases at punctuation, then each phrase into evenly sized chunks of at most
// 3 words (so no orphan "थे।" chunks). Each chunk's time share is proportional to its letters plus
// a pause weight for "…" / "।".
function captionChunks(text, start, dur) {
  const words = text.replace(/\[[^\]]*\]/g, '').trim().split(/\s+/).filter(Boolean);
  const phrases = [];
  let cur = [];
  for (const w of words) {
    cur.push(w);
    if (/[…।?,]$/.test(w)) { phrases.push(cur); cur = []; }
  }
  if (cur.length) phrases.push(cur);
  const chunks = [];
  for (const p of phrases) {
    const k = Math.ceil(p.length / 3);
    let i = 0;
    for (let c = 0; c < k; c++) {
      const size = Math.round((p.length - i) / (k - c));
      chunks.push(p.slice(i, i + size).join(' '));
      i += size;
    }
  }
  const weight = (c) => c.replace(/[\s…।?,]/g, '').length + (c.endsWith('…') ? 5 : 0) + (/[।?]$/.test(c) ? 3 : 0);
  const total = chunks.reduce((a, c) => a + weight(c), 0);
  let t = start;
  return chunks.map((c) => {
    const d = (dur * weight(c)) / total;
    const out = { text: c, start: +t.toFixed(3), end: +(t + d).toFixed(3) };
    t += d;
    return out;
  });
}

// Lip-sync (cfg.lipsync): how open the speaker's mouth is on each video frame of the line, 0..1, from the
// loudness of the dry take (trimmed exactly like voice-fx trims it, so frame 0 is the first sound).
function mouthEnvelope(s) {
  const sig = trimSilence(decodeMono(path.join(voDir, `${s.source ?? s.id}.mp3`)));
  const hop = SR / fps, env = [];
  for (let i = 0; i + hop <= sig.length; i += hop) {
    let e = 0;
    for (let j = Math.floor(i); j < Math.floor(i + hop); j++) e += sig[j] * sig[j];
    env.push(Math.sqrt(e / hop));
  }
  const ref = [...env].sort((a, b) => a - b)[Math.floor(env.length * 0.9)] || 1;
  return env.map((v) => +Math.min(1, Math.max(0, (v / ref - 0.12) / 0.88)).toFixed(2));
}

// Overlay lines ({ ref, edge, offset }) play on top of another line and do not move the clock;
// they get no captions (the main line already shows the words).
let t = 0;
const segments = [];
for (const s of cfg.segments) {
  const d = durations[s.id];
  if (!d) throw new Error(`No fx duration for ${s.id}. Run voice-fx first.`);
  let start;
  if (s.overlay) {
    const ref = segments.find((x) => x.id === s.overlay.ref);
    if (!ref) throw new Error(`${s.id}: overlay ref ${s.overlay.ref} must come earlier`);
    start = ref[s.overlay.edge ?? 'start'] + (s.overlay.offset ?? 0);
  } else {
    t += s.pauseBefore ?? 0.4;
    start = t;
    t += d.speech + (s.tail ?? 0);
  }
  segments.push({
    id: s.id, voice: s.voice, fx: s.fx ?? 'narrator', scene: s.scene ?? segments[segments.length - 1]?.scene,
    file: `${publicVoDir}/${s.id}.wav`, overlay: !!s.overlay,
    start: +start.toFixed(3), end: +(start + d.speech).toFixed(3), fileDuration: d.file,
    captions: s.overlay || s.noCaption ? [] : captionChunks(s.captionText ?? s.text ?? '', start, d.speech),
    ...(cfg.lipsync ? { mouth: mouthEnvelope(s) } : {}),
  });
}

// A scene starts a little after the previous line ends (cut in the silence) and runs until the next scene.
const scenes = [];
const main = segments.filter((s) => !s.overlay);
main.forEach((s, i) => {
  if (scenes.length && scenes[scenes.length - 1].id === s.scene) return;
  const prevEnd = i === 0 ? 0 : main[i - 1].end;
  const start = i === 0 ? 0 : prevEnd + Math.min(0.35, (s.start - prevEnd) / 2);
  if (scenes.length) scenes[scenes.length - 1].end = +start.toFixed(3);
  scenes.push({ id: s.scene, start: +start.toFixed(3), end: 0 });
});
scenes[scenes.length - 1].end = +t.toFixed(3);

const out = { fps, duration: +t.toFixed(3), durationInFrames: Math.ceil(t * fps), segments, scenes };
const outFile = path.join(root, 'src', 'generated', `${cfg.composition ?? 'S1P1'}.json`);
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(out, null, 2) + '\n');
console.log(`${segments.length} lines, ${scenes.length} scenes, ${t.toFixed(1)}s -> ${path.relative(root, outFile)}`);
for (const sc of scenes) console.log(`  ${sc.id.padEnd(16)} ${sc.start.toFixed(1).padStart(6)} - ${sc.end.toFixed(1)}`);
