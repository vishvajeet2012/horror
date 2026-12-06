# AGENTS.md — Cloud Render & Story Production Guide (for any AI agent)

> ⚠️ **Koi bhi reel / part likhne, edit karne ya render karne se pehle neeche [Reel retention rules (STRICT)](#reel-retention-rules-strict) padho.** Ye rules optional nahi hain. Koi rule todna ho to pehle user se poochho.

## Video Rendering Rule (STRICT — NO LOCAL PC RENDER)

- `npx remotion render` ya `npm run render:*` **kabhi user ke local Windows PC par mat chalao** (jab tak user explicitly *"mere PC par render karo"* na bole). Render sirf cloud par hota hai.
- Cloud render ka poora tareeka (login, steps, timing) **agent memory (RustGraph, project `horror`, entity `horror.rule.render-instabox`)** mein hai. Wahan se padho. Is public file mein uski details mat likho.
- Chhote preview PNG stills (`tools/stills.mjs`) local par chal sakte hain: `STILLS_BUNDLE_DIR` aur `TEMP` ko `G:` ke bajaye kisi khaali drive par rakho, aur baad mein temp delete karo.

## GitHub & Secrets Rules (STRICT)

- **Public GitHub repo:** `github` remote → `https://github.com/vishvajeet2012/horror.git` (`main` branch).
- **STRICT rule — Videos aur secrets kabhi GitHub par NA jaayein:**
  - Koi bhi rendered video (`*.mp4`, `*.mov`, `*.mkv`, `*.webm`, `*.avi`, `out/`, `story*/video/`), generated stills/covers (`story*/stills/`, `real-*/**/stills/`, `story6/covers/`), ya secrets (`.env`, `.env.*`, cloud render ki key files, `.server/`, `*.key`, `*.pem`) **kabhi** commit ya GitHub par push mat karo.
  - Fallback cloud render (chhote reels ke liye): GitHub Actions ([render-video.yml](.github/workflows/render-video.yml)).
- **Voiceover / TTS & Code Push workflow:**
  - Local machine par code, scripts, timelines (`src/generated/*.json`), sound effects/music (`sound/`, `soundeffect/`), aur Fish TTS voiceovers (`story*/voiceover/`, `real-*/voiceover/`) taiyaar karke `github-main` branch par commit karo aur `git push github github-main:main` chalao.
  - `.env` (`FISH_API_KEY`), cloud render ki key file, aur `.server/` kabhi public branch mein commit/push mat karo. Private server deploy `origin` remote ko force-push ya overwrite kiye bina alag rakho.

## Server / Environment rules for AI agents

- Kabhi `.env` contents, API keys, ya private SSH keys commit, log, ya kisi external repo/service ko mat bhejo.
- Force push (`--force`) ya destructive commands (`rm -rf`) user ki explicit permission ke bina mat chalao.
- `node_modules/` aur `public/` gitignored hain: `npm ci` + `npm run sync` har render environment (including GitHub Actions) mein automatically chalta hai.

## Reel retention rules (STRICT)

Har nayi story, har part, har re-cut par **lagu**. Script (`story*/scriptStory/*.md`), voiceover JSON aur `src/s*p*/` code teeno inke hisaab se hone chahiye. Story doc mein koi purani baat in rules ke khilaaf likhi ho (jaise "HauntedToons प्रस्तुत करता है" title card), to **ye rules jeetenge**. Koi rule todna zaroori lage to pehle user se poochho, khud faisla mat karo.

### Ye rules kahan se aaye (Nov 2026 ka data)
| Reel | Views | Skip rate | Avg watch time |
|---|---|---|---|
| Story 1 "जवाब मत देना" P1 | **~53 lakh** (Nov 2026) | — | **1:58** (2:21 ki reel) |
| Story 1 "जवाब मत देना" P2–P5 | P1 se kaafi kam (user: "itne achhe nahi") | — | — |
| Story 5 "उतारा" P1 (v1) | — | **40%** | **0:27** |

Dono ke frame-by-frame comparison se ye nikla:
- Story 1 mein frame 0 se bada hook text tha aur 0.4s par awaaz. Story 5 mein pehle 1 sec chup tha, koi text nahi.
- Story 5 mein 12–16s par "HauntedToons प्रस्तुत करता है" aur 16–35s par **bright din ka shaadi-ghar + hostel mein Bua ki phone call** (bazaar ka shor + music) tha. Avg viewer theek wahin, 27s par, chala gaya.
- Story 1 poori andheri thi (silhouettes, diya, darwaza), koi bright scene nahi. Ginti ka game tha (पहली/दूसरी/तीसरी पुकार). Ant "आरू…" par tha jo frame 0 se judta tha (seamless loop, replay se watch time badha).

### Part 1 ka formula (S1 P1 = ~53 lakh, sabse bada hit)
Part 1 hi naye logon tak jaata hai. Baad ke parts zyadatar sirf followers dekhte hain, isliye P1 sabse zaroori hai. S1 P1 mein ye sab tha. Har story ka P1 inhe check kare:
1. **Asli lok-niyam jo lagbhag har Indian ne suna hai** ("रात को कोई नाम पुकारे तो जवाब मत देना"), jo viewer par aaj raat lagu ho, aur jisme **viewer ka apna kuch ho** (uska naam, uske pair, uski deewar).
2. **Sabse bharosemand awaaz ya insaan hathiyaar bane** (S1: maa ki awaaz).
3. **Ginti ka game jo viewer saath-saath gine** (पुकार 1/2/3). Teesri baar "safe" hona chahiye tha → jhoothi rahat → dhokha.
4. **P1 ke andar hi poora jhatka + twist** (S1: darwaza khola, aangan khaali… asli maa *peeche kamre mein* deewar ki taraf baithi thi). Sirf setup nahi, P1 khud ek poori daraavni kahani lage.
5. **Ek jagah, ek raat, ek niyam.** 5 second mein samajh aaye. Lore aur backstory P2 ke liye.
6. **Cliffhanger jo niyam ko hi badal de** ("मैंने तुझे आधा ही नियम बताया था") + headphones par aawaz ka paas aana (door → darwaza → peeche).
7. **Baad ke parts ke liye:** har part ke pehle 3 second aise hon ki jisne P1 nahi dekha wo bhi samajh jaye (rule 11), aur P2 jaldi daalo jab tak P1 chal raha ho.

**S1 P1 ki awaaz ka nuskha** (`story1/scriptStory/part1-voiceover.json` + `src/s1p1/Part1.tsx`). Naye P1 mein isi tarah sochna, par S1 ka mechanic ("naam ×3 pukarna") copy mat karna:
- **Reel ki pehli awaaz khatre ki awaaz thi, narrator nahi.** 0.4s par maa ka door se "आरू…" (`far`), uske baad niyam.
- **Ek hi awaaz ka safar, headphones par paas aata hua:**
  - `far`: aangan, baayein, sirf goonj
  - `door`: darwaze ke peeche, dabi hui
  - `close`: kamre ke andar, peeche, daayein
  
  Har baar emotion badha: soft → "दरवाज़ा खोल" → rote hue "बेटा… मैं हूँ…". Bala har baar zyada insaani aur zyada bhavuk banti gayi.
- **Asli insaan ki aam, neend bhari awaaz sabse bada jhatka thi** ("आरू? इतनी रात को… किससे बात कर रहा है?"). Naqli awaaz bhavuk thi, asli bilkul saadhi. Yahi farak darata hai.
- **Bharosemand buzurg ki awaaz do roop mein:**
  - shuru mein `memory` (garam, purani, shaant) jahan niyam sikhaya, aur viewer ne bharosa kiya
  - ant mein `whisper-around` (sir ke chaaron taraf ghoomti, neeche ek doosri bhaari awaaz) jahan wahi niyam toot gaya
- **Sannata hathiyaar tha.** 3:03 par jhingur aur maa ki saans ek saath band → sirf ghadi ki tik-tik → pehli pukaar. Teesri pukaar se pehle **4.2s sirf dhadkan**.
- **Music sirf flashback mein**, aur "रुक जातीं" par ek dum cut.
- **Rahat ka pal:** "हाँ माँ?" narrator ki aam awaaz mein → khaali aangan + hawa → peeche se asli awaaz + hard hit + kaan mein seeti.

### S1 P1 ke 5 khambe (STRICT, user Dec 2026: "story 1 part 1 mein ye sab tha jo story 9 mein nahi tha")
Har story ke har part mein ye paanchon hon. Script, voiceover aur animation teeno inke hisaab se banein.
1. **Dar seedha primal ho.** Raat mein koi aapko bulaaye / pukaare, aisa dar jo viewer ko samajhna na pade, turant lage. Clever idea (jaise "aks 1 second late") hook mein akela mat rakho. Pehle primal dar (awaaz bulaati hai), phir clever idea.
2. **Teen pukaar = natural countdown.** Bala teen baar bulaaye (pehli… doosri… teesri), har baar paas aur zyada bhavuk, aur ginti screen par dikhe (1/3 → 2/3 → 3/3). Niyam mein pehle bata do ki teesri baar kya hoga. Har story ki pukaar uski apni ho (S9: "इधर देख"), S1 ka "naam pukarna" copy nahi.
3. **Sabse bada twist sahi jagah.** Teesri pukaar ke paas ek **asli insaan ki bilkul saadhi, neend bhari line** jo poori kahani palat de (S1: "आरू? इतनी रात को… किससे बात कर रहा है?"). Naqli awaaz bhavuk, asli saadhi. Lines S1 se copy nahi, story ki apni.
4. **Cliffhanger niyam ko hi khatarnaak bana de.** Jo niyam bataya gaya tha, wahi jaal nikle ya aadha nikle (S1: "मैंने तुझे आधा ही नियम बताया था…"). Story ki apni line ho.
5. **Loop trick.** Aakhri awaaz wahi khatre ki awaaz (same take) jo frame 0 par thi, aur aakhri shot frame 0 jaisa, taaki rewatch par phir dar lage.

### HAR PART = S1 P1 STANDARD (STRICT, user Dec 2026)
User: *"jaise Story 1 Part 1 strong hai, waise hi har part ka video bane."* Ye checklist **har story ke har part** par lagu hai, P1 se finale tak (sirf P1 par nahi). Script likhte waqt, voiceover JSON banate waqt aur render se pehle review mein, har point **haan/na** mein jaancho. Ek bhi "na" ho to render mat karo; ya to theek karo, ya user se poochho.

| # | Check | S1 P1 mein kaise tha |
|---|---|---|
| 1 | **Pehli awaaz khatre ki ho, narrator ki nahi.** ≤ 0.3s par bala/khatre ki awaaz (ya uski ginti), `far` se. Uske baad hook line viewer par. P2+ mein pichhle part ki aakhri/shuruaati ginti wali bala ki awaaz chalegi (recap se pehle). | 0.4s par maa ka door se "आरू…" |
| 2 | **Loop awaaz:** aakhri awaaz wahi khatre ki awaaz (same take, same `fx`) + frame 0 wala shot. Reel bina jod ke dobara chale. | ant mein phir "आरू…" |
| 3 | **Ek awaaz ka safar:** bala ki awaaz part mein ≥ 3 baar, har baar **paas** (`far` → darwaza/kamra → kaan/peeche) aur har baar zyada bhavuk ya zyada ginti. | far → door → close |
| 4 | **Bharosemand insaan** (maa/nani/papa/bhai) har part mein ek pal ke liye hathiyaar bane ya us par shak ho. | maa ki awaaz hi bala |
| 5 | **Aam awaaz ka jhatka:** sabse bade jhatke ke paas ek asli insaan ki bilkul saadhi, neend bhari line. Naqli awaaz bhavuk, asli saadhi. | "आरू? इतनी रात को… किससे बात कर रहा है?" |
| 6 | **Ginti ka game + jhoothi rahat:** ginti screen par (rule 7), aur sabse bade jhatke se theek pehle ek "ab safe hai" wala pal. | teesri pukaar = insaan → kundi kholi |
| 7 | **Sannata hathiyaar:** sabse bade jhatke se pehle ≥ 3s sirf dhadkan/ghadi/saans (koi voice nahi, music cut). Digital zero nahi (Sound rule 5). | 4.2s sirf dhadkan |
| 8 | **Lore chhota:** ek jagah ≤ 12s, do lore lines ke beech ek darr beat. Part ka zyada hissa "ho raha hai", "bataya ja raha hai" nahi. | niyam 10s, phir seedha raat |
| 9 | **Part khud ek poori kahani:** ek jagah, ek raat, ek khatra 5s mein samajh aaye; part ke andar poora jhatka + twist, sirf setup nahi. | darwaza khola → peeche asli maa |
| 10 | **Cliffhanger niyam badle ya naya sawaal khole** + chhota whisper CTA (rule 13). | "मैंने तुझे आधा ही नियम बताया था" |
| 11 | **Music sirf mood ke liye,** aur sannate/jhatke wale beat par ek dum cut (Sound rule 2 ke saath). **Lekin S1 wala low drone kabhi nahi rukta** (Sound rule 8): frame 0 se ant tak, climax tak badhta hua. | flashback mein music, "रुक जातीं" par cut; `low-drone-loop` raat se ant tak 0.12 → 0.6 |
| 12 | **Independent review** (naya agent) har part ko is table ke against bhi jaanche; har part Dar/Suspense/Intezaar/Thrill/Clarity mein ≥ 9. | — |

Note: S1 ka mechanic (naam ×3 pukarna) copy mat karo; sirf ye *banawat* har part mein lao.

### MUST rules
1. **Frame 0 = hook.** Pehle hi frame par asli shot (kaali screen nahi) + bada hook text (≥ 84px, `top` 380–700 ke beech). Pehli awaaz (voice ya SFX) **≤ 0.3s** par, yaani pehle segment ka `pauseBefore` **≤ 0.2**. Hook line ke captions `hidden` karo, kyunki bada text wahi baat keh raha hai.
2. **Hook seedha dekhne wale par, aur aaj ke liye.** "आप / आपका / अभी / आज रात" + ek hukum ya sawaal jo viewer par **abhi** lagu ho. Achhe examples: S1 "अगर रात को कोई आपका नाम पुकारे… तो जवाब मत देना।", S6 "अभी… आप लेटे हुए हो ना? आपके पैर किस तरफ़ हैं?". Sirf yaad dilana ("दादी-नानी ने कहा होगा…") akela kaafi nahi. Hook ya title mein aisa regional shabd mat rakho jo samjhana pade.
3. **Pehle 15 second mein branding mana hai.** "HauntedToons प्रस्तुत करता है" jaisa koi card nahi. Title card **≤ 1.6s**, aur title ke liye silence gap **≤ 2.2s**.
4. **Watermark sirf handle ka:** `@hauntedtoons.horror`, ≤ 26px, opacity ≤ 0.3. "YouTube · Instagram", SUBSCRIBE jaisi promo cheezein **sirf end card** par.
5. **0–30s mein koi bright ya khushnuma scene nahi.** Din ka rangeen ghar, hostel ka room, shaadi ki dhoom, bazaar ya khushi wala music, cartoon chehre ka bada close-up, ye sab mana hai. Andhera, silhouettes, phone ki roshni, kohra, laalten use karo. Phone call dikhani ho to andhere mein phone ki screen (`PhoneRing` with `name` / `live` / `sub`).
6. **Setup chhota rakho.** Backstory (kaun, kahan, kyun aaye) ek jagah **≤ 12s**, aur har **≤ 10s** mein ek tension beat ho (ajeeb awaaz, ruki hui cheez, galat detail). Khatra ya rule **≤ 35s** tak bol diya jaaye (S1 mein 29s par tha). Twist ke clues ke liye pehle 30s mein alag block mat banao. Unhe dar wale seen ke andar rakho ya agle part mein le jao.
7. **Counter ya game shuru mein dikhao.** Story mein ginti hai (पुकार 1/2/3, फेरा 1/7, रात 1/5) to wo **Part 1 ke title card par hi** dikhe, sirf ant mein nahi. Title card par hamesha **part ki shuruaati ginti** ho, us part ka nateeja kabhi nahi. Agar ginti part ke andar badhti hai (S5: P2 shuru 1/7 par, ant 3/7 par), to title par "फेरा 1/7" aur reveal par "फेरे 3/7". Title par nateeja dikha diya to reveal ka suspense mar jata hai; S5 P2–P5 mein yahi galti hui thi. Jo ginti sirf "kaunsi raat hai" batati hai (S6 "रात 2/5"), wo title par theek hai. Lambe beech wale hisse mein yahi ginti ek-do baar "ghadi" ki tarah dikhao (S5 P2 mein Dadi ki line par "फेरा 1/7").
8. **Loop ending zaroori hai.** Aakhri ~0.6s mein frame 0 wala shot aur frame 0 wali ambience wapas aaye. Pop hone wali laal line abhi na dikhe, taaki seam frame 0 jaisa lage aur reel bina jod ke dobara chale. CTA ka `tail` **≤ 2.0s**. Exception: finale jahan end card CTA line ke **baad** aata hai (jaise S5 P5, `K.end = cta.end + 0.5`), wahan tail ≤ 4.2s.
9. **Length:** **User ki pasand (Nov 2026, Story 7 se default): har part ≈ 2:45–2:55, finale ≤ 3:00**, lekin sirf tab jab rule 14 ke jump scares hon, taaki lambi reel mein bhi har ~30s par jhatka mile. Data ki chetaavni: S1 P1 2:21 ka tha aur avg watch 1:58 tha. Upload ke baad P1 ka avg watch time zaroor dekho. Agar log beech mein chhod rahe hain, to user ko data dikha kar P1 chhota karne ki salah do, khud mat badlo.
10. **Pehle 30s mein koi bhi silence > 2.2s nahi** (title gap bhi isi mein ginna hai).
11. **Part 2 aur aage:** "पिछले भाग में" recap **≤ 6s**, aur us part ka apna hook text bhi frame 0 se ho (recap ke upar, `top` ~400). Rules 1–8 har part par lagu hain, sirf Part 1 par nahi.
12. **Bright scene kahani ke liye zaroori ho** (jaise haldi ki subah) aur pehle 30s mein aaye, to use grade karo: picture wale `<AbsoluteFill>` par `style={{ filter: grade(t) }}` lagao, jahan `grade` us time window mein `brightness(≤0.7) saturate(≤0.75)` de (S5 P2/P3 dekho). Target: pehle 30s mein har frame ki average luma Story 1 jaisi rahe (S1 P1 kabhi 49 se upar nahi gaya, S5 P1 v1 ka din wala scene ~105 tha). 30s ke baad bhi beech mein achanak bright close-up (luma > ~80) mat aane do. Example: S5 ka `WristMark` beige ground par ~121 tha aur use dark karna pada. Render ke baad luma zaroor naapo. Stills se andaza galat ho sakta hai: S5 P3 ka 10–12s wala hissa stills mein chhoot gaya tha.

13. **Har part aise khatam ho ki viewer agle part ka intezaar kare.** (Finale chhod kar.)
   - Ant ek **jhatke + khule sawaal** par ho, jiska jawab is part mein na mile (S5 P2 "शुक्रिया भैया।", S6 P3 "तो भागा कौन?").
   - CTA aur end card us cliffhanger ka jawab kabhi na dein.
   - **End card par S1 jaisa promise zaroori hai:** bada laal **"PART N+1 में…"** + ek teaser sawaal jiska jawab agla part **sach mein** deta hai (jaise "वो बला किसकी है?", "मुर्दों के रजिस्टर में किसका नाम?"), aur button par **"FOLLOW करो · ताकि PART N+1 मिस न हो"**. Aakhri se pehle wale part par "PART N · आख़िरी भाग…" likho.
   - Sirf chhota "PART 2" likh dena kaafi nahi.
   - **Bola hua CTA Story 1 jaisa hi ho (user ki maang, Nov 2026):** cliffhanger ke baad sirf ek chhoti fusfusahat, `emotion: "whisper"`, ~3s: **"भाग N+1… ठीक यहीं से शुरू होगा। फ़ॉलो कर लो।"** Aakhri se pehle wale part par: **"आख़िरी भाग… ठीक यहीं से। फ़ॉलो कर लो।"** Bolne mein comment ka sawaal ya "हॉन्टेड टून्स" mat jodo. Comment wala sawaal ("आपके पैर किस तरफ़ हैं?") sirf end card par *likha* ho. End card ka teaser kahani ka hi ho.
   - Finale ke end card par **agli kahani** ka promise ho (S5 P5: "अगली कहानी… चौथा कंधा").
   - Har nayi story ke doc mein har part ke liye cliffhanger + teaser line pehle se likho, aur check karo ki agla part us teaser ka jawab deta hai.

14. **Jump scares (horror channel hai, dar dikhna chahiye).**
   - Har part mein **kam se kam 3 jump scare** hon. Pehla **45–60s ke andar**, aur do jump scare ke beech ≥ 25s.
   - Har jump scare ki banawat:
     1. Taiyaari: 1–2s sannata ya dheema push-in.
     2. Jhatka: achanak visual (koi cheez frame mein ya camera ki taraf jhapatna) + `hard-horror-hit` / `creature-scream` / `monster-scream` + camera shake + ≤ 0.3s red/white flash (ColorFlash peak ≤ 0.5).
     3. Uske baad: kaala frame ya kaan mein seeti.
   - Jump scare kahani se juda ho, kyunki bina wajah ka jhatka sasta lagta hai. Example: S7 P1 ki teeli ki roshni mein Badki ka chehre ke saamne hona, jo baad mein clue nikalta hai.
   - Cliffhanger par bhi ek jhatka ho (S5/S6 ka ghoonghat/flash, S7 ka jhapat-ta silhouette).
   - Sirf ant mein "hit → black" kaafi nahi. S7 P1/P2 v1 mein yahi kami thi.

## Story kaisi honi chahiye: user ki pasand (STRICT)

Nayi story likhne ya kisi story ko sudhaarne se pehle ye padho. Retention rules (1–14) **video** ke baare mein hain. Ye section **kahani** ke baare mein hai. User ki maang seedhi hai: **"dar 10/10, suspense 10/10, log har part ka intezaar karein."**

### Kahani ka maal
- **Poori kahani raat mein ho.** Andhera, laalten, diya, kohra, phone ki roshni. Din ki koi baat chahiye to raat mein ek line narration se.
- **Ek seedha niyam jo viewer par aaj raat lagu ho** (S1 "जवाब मत देना", S6 "पैर किस तरफ़", S7 "बत्ती मत बुझाना"). Title khud ek hukum ho.
- **Takeaway dar:** har part ek aisi cheez chhode jo viewer **raat ko apne ghar mein** karega aur darega (deewar ki parchhaaiyan ginna, sheesha, phone ki kaali screen…). Story 1 ki asli taakat yahi thi.
- **Har part ki ek "nightmare image"**, jo cover/thumbnail bhi bane.
- **Ghadi:** har part mein ek ulti ginti dikhe (tel, teeliyaan, teen raatein, phere, subah tak ke ghante).
- **Daav par apne log:** bachcha, maa, behen. Inka khatra sabse gehra dar deta hai.
- **Hero kuch karta hai.** Narrator har part mein ek faisla ya kadam le, sirf darta na rahe.
- **Ginti/game screen par** (rule 7), jise viewer khud frame mein gin sake. Kuch frames mein chhupe Easter eggs rakho, rewatch ke liye.

### Dar 10/10
- Har part mein **3+ jump scare** (rule 14), aur **har ek alag tarah ka**: 💥 zor ka, 🤫 bina awaaz (phir sub-hit), 🎭 jhootha dar phir asli, 👁️ jo pehle background mein chhupa dikhe.
- **Sirf-awaaz wala dar:** kaala frame, aur headphones par kaan ke paas saans, chaal, chhoona, fusfusahat.
- **Jhoothi rahat** sabse bade jump scare se theek pehle.
- **Repetition budget:** koi bhi trick (chehra ek inch door, parchhaai mudna, teeli ki roshni mein reveal, jhapatna…) poori series mein **zyada se zyada 2 baar**. Cliffhanger ka ant bhi har part mein alag ho, har baar "hit → black" nahi.
- **Poora chehra kabhi saaf mat dikhao.** Kalpana zyada daraati hai. Visual mein **insaan aur parchhaai kabhi ek jaise na dikhein**: insaan aadhe roshan, rangeen kapde, saans lete hue; parchhaai kaali, dhundhli, deewar par.

### Suspense 10/10
- **Har part ek raaz kholta hai aur ek naya sawaal kholta hai.** Ant mein jhatka + khula sawaal (rule 13), aur end card ka teaser agle part mein **sach mein** jawab paaye.
- **Twist aakhri do-teen parts tak chhupa rahe.** Viewer ka shak pehle galat logon par jaye (misdirect / theory war). Villain ki pehli asli chook series ke beech ke baad aaye.
- **Pichhli stories ke twist dobara mat chalao.** Ab tak use ho chuke:
  - S1: narrator ki awaaz hi "वो" thi
  - S5: bharosemand rishtedaar (Bua) dushman
  - S6: ulta niyam + "Papa pehle din se mare hue the"
  - S7: villain ke andar shikari, aur aakhir mein bachche mein naya ghar

  Mechanics bhi dohraane se bacho (kisi doosri story mein nahi): naam ×3 pukarna (S1), kathputli (S2), surang (S4), utaara (S5), arthi + pairon ki disha (S6), parchhaaiyan ginna (S7). **Ulta niyam** (S6) ab kisi nayi story mein nahi. Ek hi story ke naye chapter (jaise S1 Chapter 2) mein us story ka apna mechanic chal sakta hai.
- **Pakki lore sheet:** series bible mein shuru mein hi niyam likho (kaun kab kya kar sakta hai, kaun nahi). Har part un niyamon ke andar chale. Kahani mein jhol mile to viewer ka dar toot jata hai.
- **Ending saaf, logical aur IMPOSING ho (STRICT — har story par lagu, Reels + YouTube).** Logon ko Story 5 ki ending achhi nahi lagi aur samajh bhi nahi aayi. Wajah:
  - Ojha ka naya niyam ("बला वहीं लौटती है… जिन हाथों ने उतारी") aakhri part mein pehli baar aaya.
  - Ek saath teen twist the: Bua = Guddi ki maa, bala Bua ke haath lauti, aur "इस बार ये सच में गुड्डी थी".
  - Bua ka *kyun* kabhi saaf nahi kaha gaya.
  - Aakhri line abstract thi ("उतारा कभी ख़त्म नहीं होता…").

  **Story 1 Part 5 ki ending bhi logon ko theek se samajh nahi aayi** (user, Nov 2026). Wajah:
  - Twist sirf sawaal ki tarah poocha gaya, kabhi seedha bola nahi gaya.
  - Tape ka nakli niyam aur asli niyam ulti disha mein the, aur asli niyam poora sirf finale mein khula.
  - Aakhri ~60s mein ~7 khulase ek saath aaye.
  - Aaru ka le jaaya jaana sirf ishaare mein tha.
  - Chorus aur "शुक्रिया… आरू" mein pata nahi chala ki kaun bol raha hai.
  - Asli naam static ke neeche dab gaya.
  - "कमला मौसी" galat rishta tha (nani ki behen = नानी).
  - Kamla ka *kyun* kabhi nahi kaha gaya.
  
  Isliye har story ke finale par ye lagu:
  1. **Finale mein koi naya niyam nahi.** Ending jis niyam par tike, wo **P1–P3 mein bola gaya ho aur kam se kam do baar dohraaya gaya ho**.
  2. **Finale mein ek hi bada twist.** Use ek seedhe Hindi vaakya mein bolo **aur** screen par dikhao (jaise S1: "ये पूरी कहानी… आरू की चुराई हुई आवाज़ में थी").
  3. **Villain ka "kyun" ek line mein** saaf bolo (badla, bhookh, daam, pyaar…).
  4. **Ant mein saaf ho ki kaun bacha, kaun gaya, aur kya hua.** Khula sawaal sirf *agli* kahani ke liye chhodo, is kahani ke jawab ke liye nahi.
  5. **Aakhri bola hua vaakya thos ho**, abstract nahi. Wo viewer ko ek hukum de jo aaj raat lagu ho (S1: "अगर आज रात कोई आपका नाम पुकारे… तो जवाब मत देना।").
  6. **Test:** jisne sirf finale dekha ho, wo bhi ek line mein bata sake ki kya hua. Review agent ye test zaroor kare, **table bana kar**: us ek line ka har hissa finale mein bola bhi gaya ho aur screen par dikha bhi ho.
  7. **Twist hamesha seedhe vaakya mein, sawaal ki tarah kabhi nahi.** Wahi shabd screen par **≥ 2.5s** saaf frame par likhe dikhen. Twist line se pehle aur baad ~1.5s sannata.
  8. **Finale ke aakhri 60s mein koi naya khulasa nahi**, sirf nateeja + hukum. Har part ek hi bada twist uthaye. Zyada twist bache hon to part badhao, ek part mein mat thoonso.
  9. **Koi ulta/nakli niyam khada mat chhodo.** Pehle ka niyam toot-ta lage to ek line mein dono ko jodo (S6: "पैर घुमाना ज़िंदों के लिए था… पापा ज़िंदा नहीं थे।").
  10. **Har bade kirdaar ka anjaam zor se bolo:** kaun gaya, kaun bacha, kya hua. Sirf ishaara kaafi nahi.
  11. **Climax aur aakhri line mein awaaz par koi shak na ho:** chorus ya dhundhli awaaz nahi, har line ka bolne wala screen par dikhe, aur narrator ka aakhri hukum aam awaaz mein ho.
  12. **Ending ki chaabi** (naam, nishaan, shot) static ya blur ke neeche mat chhupao. Jo saboot sirf dikhaya gaya ho, wo finale ke aakhri minute se pehle ek baar bola bhi jaye.
  13. **Finale mein koi naya rishta ya backstory nahi.** Har rishte ka shabd (मौसी, नानी, बुआ…) family tree se milao.
  14. **Ending ALWAYS Imposing (HAR story par lagu — Reels, Chapter 1/2, YouTube, Real Survival sab par):** Villain ki haar ya puzzle solve hone ke baad `"माँ बच गईं / सो जा / अब सब ठीक है"` jaisi soft-comfort happy relief par kahani kabhi khatam mat karo. Climax aur aakhri 20–30s hamesha **bhaari, chha jaane wala darr (imposing dread)** chhodein — jaise mit-ta na ho aisa nishaan, wapas uga hua khatra, ya aisi haqeeqat jo dikhaye ki shikaar abhi poora nahi chhoota. Lekin ye darr **purane rules ke andar** nikle (bina kisi aakhri-second naye lore ke).
  15. **Clarity Remedy Check (production se pehle zaroori):** Review mein kisi bhi part ki **Clarity < 9** aaye to pehle plot-hole theek (remedy) karo, tab render:
      - Timeline mein lamba khaali gap (jaise 1964 → 1984 ke 20 saal) bina 1-line wajah ke na chhodein.
      - Camera props aur scene aapas mein na takrayein (e.g. kamre mein roshni/laalten pehle se ho to 4% phone torch blackout illogical na lage).
      - Purane pakke rule (*"पोटली जली तो वो भी जलेगी"*) ko finale ke aakhri 20s mein *"बस एक भूख जलाई थी"* jaise unmentioned loophole se mat kaato.

### Likhne aur jaanchne ka tareeka (zaroori)
1. Pehle **series bible** likho: lore sheet, poore parts ka naksha, teaser chain, raaz/clue map, kirdaar aur awaazein, aur visual/audio niyam.
2. Har part ki **ek hi saaf, seedhi script** ho (`partNN-script.md`). **Purane text ke upar patch tables mat chipkao (v2/v3/v4)**, kyunki video banane wala agent purana-naya mila deta hai. Badlaav ho to poori file dobara saaf likho aur `partN-voiceover.json` se 100% sync rakho.
3. **Production se pehle independent review zaroori hai:** ek **naya agent** jisne story nahi likhi, har part ko Dar / Suspense / Intezaar / Thrill / Clarity par 1–10 de. **Har part har category mein ≥ 9** aaye (khaaskar Clarity ≥ 9 aur Ending Imposing pass ho), tabhi video banana shuru karo. Kam aaye to clarity remedy karke dobara review. Part 1 ko upar wale **"Part 1 ka formula"** aur **"S1 P1 ki awaaz ka nuskha"** ke against bhi jaancho.
4. Review ke nambar aur bache hue risk user ko imaandaari se batao. Pakki "hit" ki guarantee koi nahi deta, upload ke baad ka data hi aakhri faisla karta hai.
5. **Purani story ka koi part dobara banao (v2) to** us story ki lore aur **aage ke bane hue parts se mel zaroori** hai: niyam, kaun kya dekh sakta hai, agle part ka recap (jo awaaz reuse hoti hai), agle part ka pehla seen. Agla part kuch reuse karta hai to wo line/awaaz mat badlo.

### Render se pehle checklist (har part, har baar)
1. Timeline banao (`npm run timeline:sXpY`) aur `src/generated/SXPY.json` dekho: pehla segment ≤ 0.3s par shuru ho, khatra/rule ≤ 35s tak ho, total length rule 9 ke andar ho.
2. Stills nikaalo: `node tools/stills.mjs SXPY 0 3 10 20 30 <END-0.3>` (output `out/stills/`; half-size JPEG mein Devanagari matras galat dikh sakti hain, shak ho to `--png` se full size dekho). Phir check karo:
   - **0s:** hook text + shot dikh raha hai, kaali screen nahi.
   - **3s / 10s:** koi branding card nahi, watermark halka hai.
   - **20s / 30s:** andhera aur tension hai, koi bright din wala scene nahi.
   - **END-0.3s:** frame 0 jaisa dikhta hai (loop).
   - **END-1.2s:** end card par "PART N+1 में…" teaser + "ताकि PART N+1 मिस न हो" dikh raha hai (rule 13), aur title card par part ki shuruaati ginti hai (rule 7).
   - Brightness ka number chahiye ho to rendered video se har second ka frame nikaal kar luma naapo. Bundled ffmpeg (`node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe`) mein sirf `scale` filter hai: `-t 36 -r 1 -vf scale=108:192 -pix_fmt rgb24 f%03d.png`, phir PNG decode karke 0.2126R+0.7152G+0.0722B ka average lo.
3. Ek bhi check fail ho to **render mat karo**. Pehle theek karo.
4. Purana render overwrite karna ho to pehle `-v1` (ya agla number) naam se backup rakho.
   Naya part ya nayi story ho to uska `story*/voiceover/partN/fx` folder `tools/sync-public.mjs` ki `SOURCES` list mein jodo. Warna `npm run sync` uski awaazein `public/` mein copy nahi karega aur render 404 ("Error while downloading …wav") par fail hoga. S6 P3 ke saath yahi hua tha.
5. **(Sirf agar user explicitly local PC render maange — warna hamesha cloud par render karo, tareeka agent memory mein):** Is machine (`C:\Users\pc`) par NVIDIA encoder `h264_nvenc` crash karta hai (render kuch frames ke baad "write EOF" deta hai). Isliye local fallback par `--hardware-acceleration=if-possible` aur `tools/instagram.mjs --gpu` **mat** lagao (`npx remotion render SXPY <out.mp4> --gl=angle --video-bitrate=16M --concurrency=3 --timeout=120000` aur `TEMP=D:\s8yt_tmp`), phir `node tools/instagram.mjs <out.mp4>`.

### Upload ke baad
Instagram insights se skip rate aur avg watch time upar wali table mein jodo (story, part, version). Agla faisla isi data se hoga, andaze se nahi.

## Story-wise faisle (sirf usi story par lagu; baaki rules jaise ke taise)
- **Story 7 "बत्ती मत बुझाना":**
  - v7 FINAL ke baad aur review nahi hoga, user ka faisla. v6 par independent score 8.4/10 tha.
  - "Ulta niyam" yahan sirf **beech ka reveal** hai aur P8/P9 tak chhupa rahega (P2 mein "भैया बु…" jaisa misdirect). Final twist: Munni mein naya ghar.
  - P1 mein Munni ki aakhri line ke neeche bahut halki Dadi ki awaaz hai (user ka faisla). Dadi ki saaf awaaz P7 se pehle nahi.
  - Story 8 ka naam: "नाख़ून मत काटना".
- **Story 8 "नाख़ून मत काटना" (Ch.1 P1–P5 Option 1 Imposing Finale locked; Ch.2 P6–P10 planned):**
  - **Ch.1 ending v3 (Dec 2026, user: "fix all" after independent review):** Option 1 ka "raakh mein 1964 nakhoon saabut" + "…बीस" hata diya, kyunki wo niyam 1/15 todta tha (P2 ke hisaab se wo nakhoon nakhchuni ke paas tha; potli jali to sab lautna tha). Naya ant (sirf purane niyam): potli neeli aag mein jali, aag zameen par daud kar darwaze par khadi nakhchuni tak gayi (wo chulhe ke paas nahi aati), wo jalti hui andhere mein ghisat kar bhaagi → 19 nakhoon gire (jhoothi rahat) → Maa ke jale haath par muskaan nahi → Nani ki 60-saal kaali ungli phir kaali ugi → bahar jhulsi ungli par ek kaala nakhoon → Nani (*"सब लौट आए… पर मेरा चौंसठ वाला नहीं। वो उसने पोटली में रखा ही नहीं था… जितने नाख़ून उसके पास… उतना तू उसका।"*) → JS4 P1 wala `"…एक।"` (ginti phir shuru) 💥 → hukm. **YTS8Full abhi bhi purani Option 1 ending par hai; use dobara banana baaki hai.**
  - **Creature v2 (Dec 2026):** `NakhchuniSilhouette` / `NakhchuniHand` (`src/lib/s8-art.tsx`): grey mottled skin, jodon wali lambi ungliyan, laalten rim; poora chehra kabhi nahi (P4 mein sirf neeche ka aadha chehra, nakhoon-daant). Frame 0 har part ka apna (`S8RecapScene`), P1 frame 0 mein chhupi grey ungli (Easter egg). P2/P4 ke lore ke neeche `S8TensionBeats`.
  - **Ch.2 (P6–P10) ke liye Clarity checks:** P1–P4 ke bache notes (P2 `1964→1984` 20-saal gap aur P1 `4%` phone-vs-lantern) Ch.2 / v3 mein saaf rakhein; har part **Rules 14 & 15** paas kare.
- **Story 1 Chapter 2 "बरसी"** (P6–P15, 10 parts, narrator Maa): scripts `story1/scriptStory/chapter2/` mein hain. Independent review par ~8.5 aaya, ≥ 9 nahi, isliye fixes baaki hain. Finale ke end card par agli kahani ka naam user dega.
- **Story 6 "चौथा कंधा":**
  - **P1 v2** ban gaya (Nov 2026, 2:18; user ne ~2:16 length manzoor ki). Script: `story6/scriptStory/part01-script.md`.
  - **P2 v2** ban gaya (Nov 2026, 2:21). Script: `story6/scriptStory/part02-script.md`, independent review mein har category 9.
  - **P3 v2** (S1 P1 formula par): script `story6/scriptStory/part03-script.md`, dobara review mein har category 9, ~2:52.
  - **P4 v2:** script `story6/scriptStory/part04-script.md`, dobara review mein har category 9.
  - **P5 v2 + P6 (finale):** scripts `part05-script.md` / `part06-script.md`. Teen round review ke baad har category ≥ 9, aur finale-only table ki har row bola + dikha.
    - P5 ka JS1 parchhaai par nahi, **saans ki bhaap** par hai (S7 ke "parchhaaiyan ginna" se takraav hataya).
    - Papa ki parchhaai aur saans ki bhaap kisi bhi part mein kabhi nahi dikhti.
  - **Story ab 6 parts ki hai** (user: "ending best chahiye, part 6 bhi kar dena"). Plan: `story6/scriptStory/finale-plan.md`.
    - P5 ka twist: Papa paanch din pehle mar chuke the.
    - P6 ka twist: har raat pair ghuma kar Papa ko rokne wala Manu tha.
    - Ginti: P5 aur P6 dono "रात 5/5" (P6 mein "भोर तक").
    - CTA: P4 "भाग 5…", P5 "आख़िरी भाग…".
    - P6 ke end card par agli kahani: **"बरसी" (जवाब मत देना · Chapter 2)**. Isliye S1 Chapter 2 ke review fixes S6 P6 ke upload se pehle poore hone chahiye.
  - In parts ki purani script `chautha-kandha-story.md` se hata di gayi hai; wahan ab sirf pointer hain.
  - **Reuse wale takes jo kabhi nahi badalne:**
    - `s6p1-papa.wav` ("मनु… दरवाज़ा खोल दे।"), jise P2 ka recap reuse karta hai
    - `s6p2-bulana.wav` ("भैया… वो तुम्हें बुला रहे हैं।"), jise P3 ka recap reuse karta hai
    - `s6p3-bhaaga` ka text ("और मोड़ पर… वो "मैं"… कंधा छोड़कर भाग गया।"), jo P4 ka recap hai
  - P5 v1 `ck-p2.tsx` / `ck-p3.tsx` ke exports use karta hai, unhe mat badlo. Naye seen `ck-pNv2.tsx` mein jaate hain.
  - Repetition budget poora ho chuka:
    - pitar ka sir mudna, darwaze ka dhakka, kutton ka chup hona
    - pakadna (P1 kalaai, P3 takhne)
    - laalten bujhna (P3, P4)
    - buzurg ka Manu ko pehchaanna (P2, P3)
    - P1 wala 🤫 chup-pakad
    - naara beech shabd mein katna
    - bachche ke pair (P2, P4)

## Sound & music (STRICT, har video: reels, YouTube, Real Survival)

User (Nov 2026): **"sound hi horror scene ko zyada horror banata hai"** aur **"music is more important"**. Isliye awaaz ka kaam picture jitna hi zaroori hai. RS1 ke pehle render mein ye galtiyan naapi gayi thin: JS1 sirf +3.4 dB uthta tha, background voice se ~18 dB neeche tha, camp ki aag −45 dB par thi, aur climax mein do jagah digital zero tha. Ye dobara nahi honi chahiye.

1. **Sirf library se:** `sound/` (ambience, drones, music) aur `soundeffect/` (foley, human, impacts, risers, glitch). Naya sound chahiye to `tools/download-assets.mjs` mein Mixkit ID jodo aur script chalao. Credits apne aap `ASSET-CREDITS.md` mein aa jaate hain. Mixkit page ke HTML mein har card mein **pehle audio ID aata hai, phir title**. Galat jodi mat banao.
2. **Music har act mein ho.** Har act ke neeche ek dheema music bed chale. Sirf jaan-boojh kar rakhe "sannata" beat mein music na ho. Title card aur end card par music zaroori hai. Mood ke hisaab se tracks (`sound/music/`):
   - dread/drone: `xanthos-drone`, `selpan-drone`, `delirium-drone`, `echoes-drone`
   - strings, slow tension: `fragments-of-bangkok`, `tapis-score`
   - piano: `piano-horror`
   - ambient/eerie: `feedback-dreams`, `goats-eerie`
   - title/end: `haunted-slow-orchestra`, `spooky-wind-metal`
   - horror-comedy: `dark-shadows`
   Music voice ke neeche duck ho (≈ −10 dB), lekin kabhi gaayab na ho.
3. **Har scene mein ambience + foley:**
   - Ambience lagaatar chalni chahiye (hawa, jhingur, jungle, baarish, room tone).
   - Har dikhne wala action ki apni awaaz ho: kadam, darwaza, laalten, kaagaz, kapda, saans.
   - Jungle/raat ke liye: `forest-at-night`, `night-forest-insects`, `wind-in-forest`, `wolves-scary-forest`, `footsteps-woods-loop`, `walking-dry-leaves`, `owl-in-forest`.
   - Creature ke liye: `werewolf-roar`, `hellhound-growl`, `loud-creature-breathing`, `zombie-monster-growl`, `creature-breath`.
4. **Jump scare ki awaaz:**
   1. riser
   2. 1.5–2s **dip**: background ~−12 dB neeche
   3. hit + cheekh/roar + sub-boom
   4. seeti ya kaala
   - **Hits, cheekhein, roars aur brake kabhi voice ke neeche duck nahi hote** (RS1: `isHit` / `isBed` in `src/rs1/Video1.tsx`).
5. **Sannata digital zero nahi hota.** Sannate wale beat mein bhi bahut dheemi room tone ya dhadkan chale (> −60 dB). Poora zero sunne mein "audio toot gaya" lagta hai.
6. **Naapne wale limit (render ke baad zaroor chalao):** `python -I tools/audio_check.py <video.mp4> src/generated/<ID>.json <scare1> <scare2> …`
   - bed (lines ke beech) voice se **8–16 dB neeche**
   - har jump scare apne se 2s pehle se **≥ +10 dB** upar
   - koi digital silence (> 0.5s, < −60 dB) nahi
   Tool fail kare (exit 1) to upload se pehle mix theek karo.
7. Mastering (`tools/master-audio.mjs`, −16 LUFS) sab kuch barabar karta hai. Isliye farak mix mein hi banao: beds ko upar/neeche aur hits ko duck se bahar rakho.
8. **S1 P1 ka "kabhi na rukne wala drone" (STRICT, user Dec 2026: "story 1 part 1 mein ek music jo har time chalti rehti hai, wo use karna hoga").** Har story ke har part mein (reels, YouTube, Real Survival):
   - `sound/drones/low-drone-loop.wav` **frame 0 se aakhri frame tak lagaatar** chale (loop seam par bhi, taaki loop jude). Ye kabhi cut nahi hota, sannate wale beat mein bhi nahi. Sannata = baaki music/awaazein band, drone aur dhadkan/ghadi chalti rahe.
   - Volume **dheere-dheere badhe**: shuru mein halka (~0.1), beech mein ~0.2, sabse bade jump scare / climax par sabse tez (~0.35), end card par wapas ~0.1. Voice ke neeche duck ho, aur har jump scare se 2s pehle dip ho (taaki hit ≥ +10 dB rahe).
   - Beech ke act se climax tak doosri layer: `sound/drones/creepy-organ-drone.mp3` (aadhe volume par).
   - Melodic music (piano, strings, orchestra) pehle jaisa sirf mood ke liye aur jhatke par cut. Drone ke aane se baaki beds dheeme karo taaki `audio_check` ka bed 8–16 dB wala niyam pass rahe.
   - Reference code: `DroneBed` / `DRONE_CURVE` in `src/s9p1/Part1.tsx` (S1 P1 original: `src/s1p1/Part1.tsx` line ~130).
9. **Sirf S1 P1 ki awaazein (STRICT, user Dec 2026: "jo sound story 1 part 1 mein use hua wo hi use karna hai, no extra sound").** Har naye part ke music/SFX mein sirf ye 31 files (voiceover ke alawa kuch aur nahi):
   - ambience: `sound/ambience/dark-room-tone.mp3`, `night-crickets-loop.mp3`, `scary-graveyard-wind.mp3`, `terror-night-ambiance.mp3`
   - drones/music: `sound/drones/low-drone-loop.wav`, `creepy-organ-drone.mp3`, `drone-terror-ambience.mp3`, `sound/music/haunted-slow-orchestra.mp3`
   - foley: `soundeffect/foley/clock-tick-tock.mp3`, `diya-flame-flutter.wav`, `dog-howl-distant.mp3`, `old-door-lock.mp3`, `owl-shriek.mp3`, `scary-wooden-door-opening.mp3`
   - glitch: `soundeffect/glitch/glitch-static.mp3`, `power-cut.wav`
   - human: `soundeffect/human/fast-heartbeat.mp3`, `single-heartbeat.mp3`, `sleep-breathing.mp3`, `slow-heartbeat.mp3`, `tinnitus-ring.wav`
   - impacts: `soundeffect/impacts/cinematic-whoosh-deep-impact.mp3`, `glass-hit-suspense.mp3`, `hard-horror-hit.mp3`, `horror-impact.mp3`, `sub-boom.wav`
   - risers: `soundeffect/risers/flame-out-swoosh.mp3`, `horror-swish.mp3`, `reverse-riser.wav`, `suspense-swell.mp3`, `terror-sweep.mp3`
   Ye rule upar ke rule 2/3 ki lambi track-list se upar hai: koi aur music/foley chahiye to pehle user se poochho.

## Real Survival stories (YouTube, STRICT)

`real-survival/` series **YouTube (`1920×1080`, 16:9 full-screen landscape — NO vertical pillarbox bars)** ke liye hai. Upar wale Instagram Reel multi-part / villain-ending rules (lines 196–249, jaise `"no new mystery"`, `"villain motive in 1 line"`, `"no open ending dread"`, `"2:45 limit"`) ko Real Survival YouTube videos par **IGNORE** karo. In rules ko follow karo:

1. **Full-screen native `1920×1080` YouTube presentation:** Edge-to-edge 16:9 widescreen art, slow subtle ambient animation loops har `<= 3s` (no static frozen stills), Cold Open hook -> `ChannelIntro` (6s) -> `TitleCard` (`"पूरी कहानी"`) -> Full Acts -> Left-column `EndCard` (`— समाप्त —`, `SubscribeButton`, `InstaLine`).
2. **Ek hi video mein poori kahani (NO Part 2 / Video 2 split):** Har `real-survival/videoN/` video apne aap mein ek **complete full horror story** ho. `"Video 2 mein..."` / `"Part 2 mein..."` cliffhanger teaser **bilkul mana** hai.
3. **Lambi, gahri aur detailed kahani (`15–25 min`, minimum 15 minute):** Chhoti 3–8 minute ki video **bilkul mana** hai. Har Real Survival YouTube story kam se kam **15 minute (`>= 900s`, ideal 16–22 minute)** ki detailed poori film ho — multi-chapter kahani, 3+ kirdaar, purane case/logbook clues, bridge/shelter/trail atmosphere, har scene mein alag visuals aur props, real survival niyam jo kirdaar todta hai, aur deep psychological dread.
4. **Ending ALWAYS imposing:** Real Survival video ka climax aur ending **hamesha imposing** ho — overwhelming monumental dread / towering terrifying entity reveal / chilling lingering survival revelation (e.g. predator learning the survivor's own voice, inescapable scale) — kabhi soft/safe Disney-style "police aayi aur sab normal ho gaya" happy ending mat rakho.
