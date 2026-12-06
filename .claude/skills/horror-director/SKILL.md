---
name: horror-director
description: HauntedToons horror director + writer for g:\horror. Use when writing, reviewing, or directing any horror story, series bible, part script (story*/scriptStory/partNN-script.md), voiceover JSON, shot plan, sound plan, or re-cut of a horror Reel/YouTube video — "nayi story", "script likh", "part bana", "director pass", "review kar", "dar badha", "jump scare", "cliffhanger", "hook", "S1 P1 jaisa", "horror", "dread", "story 9". Combines horror craft (dread/terror ordering, monster rules, uncanny, recovery), film-director dramaturgy (scene formula, three details, Murch, rhythm ladder, shot cards, retention pass) and the channel's STRICT AGENTS.md rules. NOT for comedy stories (no narrator there) and NOT for rendering (render steps live in agent memory).
---

# Horror Director (HauntedToons)

Ek hi skill jo **kahani likhta hai, use direct karta hai, aur render se pehle jaanchta hai**. Teen parton se bana:
1. **Channel ke STRICT niyam** (`AGENTS.md`). Ye hamesha jeette hain.
2. **Horror craft**: dread → terror → gross-out ka kram, monster rules, uncanny, recovery, serial ke niyam. `references/horror-craft.md`
3. **Director ki dramaturgy**: scene formula, har shot ki teen details, three-jobs rule, Murch Rule of Six, rhythm ladder, shot card, retention pass, sound arc. `references/director-dramaturgy.md`

Conflict ho to kram: **AGENTS.md > user ka naya hukm > is skill ke references**. AGENTS.md ka koi rule todna pade to user se poochho.

## Kab kya padhna hai

| Kaam | Padho |
|---|---|
| Koi bhi kaam shuru | `AGENTS.md` ke "Reel retention rules", "HAR PART = S1 P1 STANDARD", "Story kaisi honi chahiye", "Sound & music" |
| Nayi story / bible | `references/horror-craft.md` + `references/workflow.md` §1 |
| Part script likhna | `references/workflow.md` §2 + `references/director-dramaturgy.md` §1–§6 |
| Shot / visual plan (Remotion scenes) | `references/director-dramaturgy.md` §3–§8 |
| Sound plan | `references/director-dramaturgy.md` §9 + AGENTS.md "Sound & music" |
| Review / score | `references/review-scorecard.md` (naya agent chalaao, khud review mat karo) |

## Workflow (short)

1. **Context:** `memory_project_context("horror")` (RustGraph) + jis story par kaam hai uska `series-bible.md` aur pichhle parts padho. Pichhli stories ke twist/mechanics ki list AGENTS.md mein hai: dohraana mana.
2. **Bible pehle** (nayi story): lore sheet (niyam + pehli baar kab bola + kab dohraaya), kirdaar/awaazein, parts ka naksha (raaz → cliff → teaser → agla part jawab), clue map, awaaz ka safar, repetition budget. Template: `references/workflow.md` §1.
3. **Har part ki ek saaf script** `story*/scriptStory/partNN-script.md`: beat table (t, kaun·fx, line, screen, awaaz) + jump scare table + **S1 P1 12-check table** + retention jaanch. Patch tables (v2/v3) kabhi mat chipkao; poori file dobara likho.
4. **Director pass** har part par (`references/director-dramaturgy.md`): five anchors, har block "kya deta hai", har scare ki taiyaari → jhatka → baad, sound arc.
5. **Independent review** (naya agent, `references/review-scorecard.md`): Dar/Suspense/Intezaar/Thrill/Clarity har part ≥ 9, finale-only table, S1 P1 table. Kam aaye to fix → dobara review.
6. **User ko imaandaari se** nambar + bache risk batao. Guarantee mat do.
7. **Memory:** RustGraph mein faisla/todo likho (`memory_add_item`, `memory_set_status`), session episode `memory_ingest`.

Script ke baad production (TTS → fx → timeline → stills → cloud render) AGENTS.md ke "Render se pehle checklist" se. **Local PC par render kabhi nahi.**

## Har part ke 10 sawaal (jaldi jaanch, likhne se pehle aur baad)

1. Pehli awaaz ≤ 0.3s khatre ki, `far` se? Aakhri awaaz wahi take (loop)?
2. Frame 0 par asli shot + bada hook "आज रात / आप…" jo viewer par **abhi** lagu?
3. Ek jagah, ek raat, ek khatra 5s mein samajh aaya?
4. Monster ke niyam **istemaal se pehle** bole gaye, aur kahin toote nahi? (horror-craft §2)
5. Dread middle ko utha raha hai, terror kam aur jaan-boojh kar? Har terror ke baad recovery / jhoothi rahat? (horror-craft §1, §4)
6. ≥ 3 jump scare, alag-alag kism, pehla 45–60s, beech mein ≥ 25s, sabse bade se pehle ≥ 3s sannata?
7. Har block (5–10s) koi naya "gift" deta hai? Do padosi block ek jaisa dar to nahi de rahe? (dramaturgy §6)
8. Har shot mein teen details: mahaul ka dabaav + shareer ki chhoti harkat + awaaz/visual motif? (dramaturgy §2)
9. Ek uncanny beat (jaani-pehchaani cheez + ek galti) har part mein? (horror-craft §3)
10. Cliff niyam badalta / naya sawaal kholta hai, end card teaser ka jawab agla part **sach mein** deta hai?
11. **S1 P1 ka drone** (`low-drone-loop`) frame 0 se ant tak lagaatar, climax tak badhta hua, kabhi cut nahi? (AGENTS Sound rule 8)

## Credits

`references/horror-craft.md` adapts ideas from **story-skills** by Daniel Dewhurst (MIT, https://github.com/danjdewhurst/story-skills, `skills/genre-craft/references/horror.md`, `serial-episodic.md`).
`references/director-dramaturgy.md` adapts methods from **Visual Skills** by Serge Shima (CC BY 4.0, https://github.com/smixs/visual-skills, `video/references/dramaturgy.md`, `retention.md`, `patterns-and-genres.md`). Rewritten and changed for HauntedToons; see each file's footer.
