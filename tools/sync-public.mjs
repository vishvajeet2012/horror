// Mirrors shared assets into public/ (Remotion's static folder), copying only new/changed files.
//   node tools/sync-public.mjs
import fs from 'node:fs';
import path from 'node:path';
import { root } from './audio-lib.mjs';

const SOURCES = ['sound', 'soundeffect', 'fonts', 'fx', 'story1/voiceover/part1/fx', 'story1/voiceover/part2/fx', 'story1/voiceover/part3/fx', 'story1/voiceover/part4/fx', 'story1/voiceover/part5/fx', 'story1/voiceover/part6/fx', 'story1/visuals', 'story2/voiceover/part1/fx', 'story2/voiceover/part2/fx', 'story2/voiceover/part3/fx', 'story2/voiceover/part4/fx', 'story2/voiceover/part5/fx', 'story3/voiceover/part1/fx', 'story3/voiceover/part2/fx', 'story3/voiceover/part3/fx', 'story3/voiceover/part4/fx', 'story3/voiceover/part5/fx', 'story4/voiceover/part1/fx', 'story4/voiceover/part2/fx', 'story4/voiceover/part3/fx', 'story4/voiceover/part4/fx', 'story4/voiceover/part5/fx', 'comedy/story1/voiceover/fx', 'story1/voiceover/ig-story/fx', 'story1/voiceover/youtube-postcredit/fx', 'story1/voiceover/ig-follow/fx', 'story4/voiceover/ig-story/fx', 'story5/voiceover/part1/fx', 'story5/voiceover/part2/fx', 'story5/voiceover/part3/fx', 'story5/voiceover/part4/fx', 'story5/voiceover/part5/fx', 'story5/voiceover/ig-story/fx', 'story5/voiceover/ig-yt-story/fx', 'story6/voiceover/ig-story/fx', 'story6/voiceover/part1/fx', 'story6/voiceover/part2/fx', 'story6/voiceover/part3/fx', 'story6/voiceover/part4/fx', 'story6/voiceover/part5/fx', 'story6/voiceover/part6/fx', 'story7/voiceover/part1/fx', 'story7/voiceover/trailer3/fx', 'story7/visuals', 'story7/voiceover/part2/fx', 'story7/voiceover/part3/fx', 'story7/voiceover/part4/fx', 'story7/voiceover/part5/fx', 'story7/voiceover/part6/fx', 'story7/voiceover/part7/fx', 'story8/voiceover/part1/fx', 'story8/voiceover/part2/fx', 'story8/voiceover/part3/fx', 'story8/voiceover/part4/fx', 'story8/voiceover/part5/fx', 'story9/voiceover/part1/fx', 'real-survival/video1/voiceover/fx', 'real-places/video1/voiceover/fx', 'real-places/video2/voiceover/fx', 'story10/voiceover/part1/fx', 'story11/voiceover/part1/fx'];
const EXT = /\.(mp3|wav|ttf|otf|png|jpe?g|webp|mp4)$/i;
let copied = 0, kept = 0;

function sync(rel) {
  const src = path.join(root, rel);
  if (!fs.existsSync(src)) return;
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    const r = path.join(rel, ent.name);
    if (ent.isDirectory()) { sync(r); continue; }
    if (!EXT.test(ent.name)) continue;
    const from = path.join(root, r), to = path.join(root, 'public', r);
    const a = fs.statSync(from), b = fs.existsSync(to) ? fs.statSync(to) : null;
    if (b && b.size === a.size && b.mtimeMs >= a.mtimeMs) { kept++; continue; }
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
    copied++;
  }
}

SOURCES.forEach(sync);
console.log(`public/: ${copied} copied, ${kept} up to date`);
