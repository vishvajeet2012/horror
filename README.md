# Horror Reels — Hindi (Remotion)

## Folder structure
```
horror/
├── .env                      # FISH_API_KEY (gitignored — kabhi commit/share mat karna)
├── ASSET-CREDITS.md          # har sound ka source + license
├── fonts/                    # Devanagari fonts (Google Fonts, OFL)
├── sound/                    # shared background beds (ambience, drones, music)
├── soundeffect/              # shared SFX (impacts, risers, foley, human, glitch)
├── src/                      # Remotion video code
│   ├── lib/                  #   reusable: props (diya, darwaza, khaat, photo…), effects, captions
│   ├── s1p1/                 #   Story 1 Part 1: shots + sound design + overlays
│   └── generated/            #   auto-built timelines (mat chhedo)
├── tools/                    # pipeline scripts (neeche dekho)
├── public/                   # auto-copied assets for Remotion (gitignored)
└── story1/                   # "जवाब मत देना" (5-part series)
    ├── scriptStory/
    │   ├── series-bible.md       # poori series: characters, rules, 5 parts ka arc
    │   ├── part1-script.md       # Part 1 human-readable script
    │   └── part1-voiceover.json  # ⭐ Part 1 ki asli script: lines, voices, pauses, fx
    ├── voiceover/
    │   ├── _casting/             # voice test samples
    │   └── part1/                # Fish MP3s + fx/ (spatial WAVs)
    ├── visuals/part1/            # (optional) AI image prompts
    └── video/part1/              # ✅ final rendered reel
```

## Pipeline (Part 1)
| Step | Command | Kya karta hai |
|---|---|---|
| 1 | `npm run vo:s1p1` | Fish Audio se voice lines (sirf missing wali; `--force --only id1,id2` se dobara) |
| 2 | `npm run fx:s1p1` | Har awaaz ko jagah deta hai: door / darwaze ke peeche / kaan ke paas |
| 3 | `npm run timeline:s1p1` | Line timings + scenes + captions → `src/generated/S1P1.json` |
| 4 | `npm run studio` | Remotion Studio me preview |
| 5 | `npm run render:s1p1` | Video frames render (~40 min, 4-core machine) |
| 6 | `npm run instagram:s1p1` | Upload-size copy (~155 MB) |
| 7 | `npm run audio:s1p1` | Audio mix + mastering (limiter, loudness) → dono MP4 me mux. **Sirf audio badla ho toh sirf ye chalao** (~10 min) |

### Part 2–5
Same pipeline, `s1pN` naam ke saath (`s1p2` … `s1p5`). Code: `src/s1pN/`, props: `src/lib/props*.tsx`, room: `src/lib/room.tsx`. Example (Part 2): `vo:s1p2` → `fx:s1p2` → `timeline:s1p2` → `render:s1p2` (~27 min) → `master:s1p2` (rendered MP4 ka audio master karke wapas usi me) → `instagram:s1p2`.
- **Sirf sound badla, timing nahi** (timeline ka total same)? Video dobara render mat karo: `remotion render S1P2 out/s1p2-mix.wav --codec=wav`, phir `node tools/master-audio.mjs out/s1p2-mix.wav <master.mp4> <instagram.mp4>`.
- VO JSON me: `reuse` = pichhle part ka processed clip (recap), `source` = doosri line ki recording alag fx ke saath, `overlay` = kisi line ke upar saath me bajna (clock nahi badhta).

### Story 2 — "कठपुतली" (`story2/`)
Same pipeline, `s2pN` naam se. Part 1: `vo:s2p1` → `fx:s2p1` → `timeline:s2p1` → `studio` (preview) → `render:s2p1` → `master:s2p1` → `instagram:s2p1`.
- Code: `src/s2p1/`, props: `src/lib/kp-*.tsx` (people, puppets, places) + `src/lib/footage.tsx` (CAM 2 overlay).
- Story 2 ke sounds: `npm run sfx:s2` (ghunghroo, wood टक, करररक, mandir ghanti, thread, boli hansi — seeded, har baar same file).
- Naye voice fx: `room` (haveli ke kamre me, RMS se level), `footage` (doosre ke camera ka mic), `boli` (kathputliwale ki seeti).
- Casting: `story2/voiceover/_casting/README.md`.

### Comedy 1 — "डॉक्टर साहिबा का बर्थडे" (`comedy/story1/`)
Ek hi ~5:20 video, **koi narrator nahi** (sirf kirdaar bolte hain). Cartoon style (cover option 1), HauntedToons branding.
`sfx:c1` → `vo:c1` → `fx:c1` → `timeline:c1` → `studio` (composition `C1`) → `render:c1` → `master:c1` → `instagram:c1`.
- Script: `comedy/story1/scriptStory/doctor-sahiba-ka-birthday-comedy.md`, audio ki asli script: `voiceover.json` (`"lipsync": true` → timeline me har line ka muh khulne ka envelope).
- Code: `src/c1/Comedy.tsx`, cast: `src/lib/toon.tsx` (अपर्णा/अर्शिता/रिया, खन्ना मैम, टर्रू; poses data hain, muh `tl.mouth()` se), sets: `src/lib/toon-places.tsx`.
- Voice fx `toon` (paas, chhota kamra, RMS se level). Sounds: Mixkit comedy SFX + music (`download-assets.mjs`), baaki `npm run sfx:c1`.
- Preview: `node tools/stills.mjs C1Sheet 0 0.034 0.067 --png` (ek page pe 9 pal). Covers: `ComedyCovers` (4 art styles).
- Casting samples: `comedy/story1/voiceover/_casting/` (har kirdaar ki 3 awaazein).

**Ek line badalni hai?** `part1-voiceover.json` me text badlo, phir:
`node tools/fish-tts.mjs story1/scriptStory/part1-voiceover.json --force --only s04-raat` → step 2, 3, 5, 6, 7.
Visuals khud shift ho jaate hain, kyunki har event kisi shabd se juda hai (jaise "बुझ" pe diya bujhna).

## Tools
- `tools/fish-tts.mjs` — Fish Audio TTS. Model `s2.1-pro-free` ($0). Emotion `[bracket]` me (S2 syntax).
- `tools/voice-fx.mjs` — reverb, door-muffle, stereo placement (Node DSP; Remotion ke ffmpeg me ye filters nahi hain).
- `tools/build-timeline.mjs` — timeline + caption chunks.
- `tools/stills.mjs S1P1 0 12.5 60` — kuch seconds ki preview images `out/stills/` me.
- `tools/download-assets.mjs`, `tools/synth-sfx.mjs`, `tools/mixkit-catalog.mjs` — sound library.

> Note: Fish ka purana `s1` model Hindi support nahi karta. Hamesha S2.x use karo.
