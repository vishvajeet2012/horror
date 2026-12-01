// Fish Audio TTS helper. Reads FISH_API_KEY from horror/.env.
//
//   node tools/fish-tts.mjs <segments.json> [--only seg01,seg05] [--force]
//
// segments.json: { voices: { NARRATOR: { id, speed } ... }, outDir, segments: [{ id, voice, text, emotion?, speed? }] }
// Segments with "reuse" (an earlier part's fx wav), "source" (another line's mp3) or "sfx" (a recorded
// sound, e.g. a real laugh) are skipped here.
// Writes <outDir>/<id>.mp3 and skips files that already exist unless --force is given.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function loadKey() {
  const env = fs.readFileSync(path.join(root, '.env'), 'utf8');
  const m = env.match(/^FISH_API_KEY=(.+)$/m);
  if (!m) throw new Error('FISH_API_KEY missing in .env');
  return m[1].trim();
}

// s2.1-pro-free = $0 dev model (fair use). s1 is deprecated and has no Hindi support.
export async function tts({ key, text, voiceId, model = 's2.1-pro-free', speed = 1, out }) {
  const res = await fetch('https://api.fish.audio/v1/tts', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', model },
    body: JSON.stringify({
      text,
      reference_id: voiceId,
      format: 'mp3',
      mp3_bitrate: 192,
      normalize: true,
      latency: 'normal',
      prosody: { speed, volume: 0 },
    }),
  });
  if (!res.ok) throw new Error(`Fish TTS ${res.status}: ${await res.text()}`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const file = path.resolve(args[0]);
  const onlyIdx = args.indexOf('--only');
  const only = onlyIdx >= 0 ? new Set(args[onlyIdx + 1].split(',')) : null;
  const force = args.includes('--force');

  const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
  const outDir = path.resolve(path.dirname(file), cfg.outDir);
  const key = loadKey();

  for (const seg of cfg.segments) {
    if (only && !only.has(seg.id)) continue;
    if (seg.reuse || seg.source || seg.sfx) continue; // audio comes from another line / an earlier part / a recording
    const out = path.join(outDir, `${seg.id}.mp3`);
    if (!force && fs.existsSync(out)) { console.log(`skip ${seg.id} (exists)`); continue; }
    const v = cfg.voices[seg.voice];
    if (!v) throw new Error(`Unknown voice ${seg.voice} in ${seg.id}`);
    // S2.x free-form style cue, e.g. "[whispering, scared] ...". Set "emotionTags": false if a voice reads them aloud.
    const text = seg.emotion && cfg.emotionTags !== false ? `[${seg.emotion}] ${seg.text}` : seg.text;
    await tts({ key, text, voiceId: v.id, model: cfg.model, speed: seg.speed ?? v.speed ?? 1, out });
    console.log(`ok   ${seg.id}  [${seg.voice}]  ${seg.text.slice(0, 40)}`);
  }
}
