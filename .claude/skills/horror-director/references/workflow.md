# Workflow: bible → part script → director pass

Udaharan ke liye `story9/scriptStory/` (bible + parts) aur `story8/scriptStory/` dekho.

## 1. Series bible template (`story*/scriptStory/series-bible.md`)

1. **Header:** AGENTS.md ki warning line, format (9:16, Hindi, narrator), length target, labels (sirf "PART N"), jagah (raat, andhera).
2. **Title = hukm** + **P1 hook** (frame 0 text, "आज रात / आप…") + **takeaway dar** (viewer ke ghar ki cheez).
3. **Season goal** ek line.
4. **Kirdaar aur awaazein** table (naam, kaun, pehchaan ke nishaan, awaaz). Family tree se rishte ke shabd.
5. **🔒 Pakke niyam** table: `# | Hindi line | pehli baar | dohraav`. Bala kya kar sakti hai / kya nahi. **Villain ka kyun** ek line. Backstory saal ke saath (gap ho to ek line wajah).
6. **Parts ka naksha** table: `Part | naam | raat · ginti (title pill = shuruaati ginti) | ek bada raaz | cliffhanger | end-card teaser (agla part jawab de)`.
7. **Finale-only test** ek line (har hissa finale mein bola + dikha).
8. **Clue map** (Easter eggs: kahan dikhe, kahan khule).
9. **Awaaz ka safar:** pehli + aakhri awaaz (same take), har part mein far → door → close → ear.
10. **Visual/audio niyam:** insaan vs parchhaai ka farak, chehra kabhi poora nahi, music tracks.
11. **Repetition budget** table (har trick ≤ 2 baar) + **pichhli stories se takraav nahi** (AGENTS ki list se har ek jaancho).

## 2. Part script template (`partNN-script.md`)

Header: part ka naam, raat, ginti (shuru → ant), target length, ek jagah/ek raat, is part ke naye niyam + dohraaye niyam, pichhle teaser ka jawab.

**Five anchors** (director §7) + **part ka sawaal / inaam** (horror-craft §6).

**Beat table:** `t (s) | kaun · fx | line | screen / visual | awaaz`
- 0.0 frame 0 (shot + hook text) → ≤ 0.3s khatre ki awaaz (`far`) → hook line (caption hidden) → (P2+: recap ≤ 6s) → title ≤ 1.6s → setup ≤ 12s with tension beat → niyam ≤ 35s → JS1 45–60s → … → jhoothi rahat → ≥ 3s sannata → aam insaani line → bada JS → cliff → whisper CTA "भाग N+1… ठीक यहीं से शुरू होगा। फ़ॉलो कर लो।" → end card → loop seam (frame 0 shot) → wahi khatre ki awaaz.
- Lines Devanagari mein, wahi jo TTS bolega. fx presets: far / door / close / ear / memory / whisper-around / room.

**Jump scare table:** `# | t | kism (💥 / 🤫 / 🎭 / 👁️) | taiyaari → jhatka → baad`.

**S1 P1 12-check table** (AGENTS "HAR PART = S1 P1 STANDARD"): `# | check | ✅/❌ | kaise`. Ek bhi ❌ = theek karo ya user se poochho.

**Retention rules jaanch** (AGENTS 1–14) ek-ek line.

Finale ke liye upar se: **finale-only table** (ek line ka har hissa: bola? dikha? kahan?) + twist line screen par ≥ 2.5s + ~1.5s sannata aage-peeche + har bade kirdaar ka anjaam + aakhri hukm aam awaaz mein.

## 3. Director pass (har part par, script ke baad)

`director-dramaturgy.md` ka "Director check" + `horror-craft.md` ka "Horror audit". Nateeja script ke ant mein ek chhote "Director notes" section mein (block → gift table, peak/final image ka time). Patch table nahi: badlaav ho to beat table hi theek karo.

## 4. Script → production handoff

Script pass hone ke baad hi: `partN-voiceover.json` (script se 100% sync) → `npm run vo:sXpY` → `fx:` → `timeline:` → stills (`tools/stills.mjs`) → AGENTS "Render se pehle checklist" → cloud render (tareeka RustGraph `horror.rule.render-instabox`) → `tools/audio_check.py`. Naye part ka fx folder `tools/sync-public.mjs` SOURCES mein jodo.
