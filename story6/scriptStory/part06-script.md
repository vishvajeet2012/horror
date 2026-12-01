# चौथा कंधा — भाग 6/6: "चौथा कंधा" · 🔴 रात 5/5 · भोर से पहले · FINALE

**Ye P6 (finale) ki ek hi saaf script hai (Nov 2026).** Lore: `chautha-kandha-story.md`.
- AGENTS.md ke **"Ending saaf samajh aaye (STRICT)" ke 13 niyam** lagu hain.
- **Finale ka ek hi bada twist:** "…पापा को जाने से रोकने वाला… मैं था।"
- P5 ka twist (Papa paanch din pehle mare, arthi unki thi) yahan sirf recap aur saboot ki tarah aata hai.

> **⚙️ Build se pehle (zaroori; P6 naya part hai):**
> 1. Nayi `story6/scriptStory/part6-voiceover.json`:
>    - `"composition": "S6P6"`, voices P5 jaisi
>    - segments isi script ke kram mein
>    - reuse takes `story6/voiceover/part5/fx/…` se. **Wo files kabhi mat mitana.**
> 2. Naya `src/s6p6/Part6.tsx` aur `src/lib/ck-p6.tsx`.
>    - `ck-p2`, `ck-p3`, `ck-p4`, `ck-p5`, `ck-p5v2` ke exports sirf **import** karo, badlo nahi.
>    - `PapaLies` aur `FeetStay` (`ck-p5.tsx`) bhi import karo.
> 3. `src/Root.tsx` mein `S6P6` composition (duration `src/generated/S6P6.json` se, 30fps, 1080×1920).
> 4. `package.json` mein `s6p5` jaise scripts:
>    - `vo:s6p6`, `fx:s6p6`, `timeline:s6p6`, `master:s6p6`, `instagram:s6p6`
>    - `render:s6p6` → `story6/video/part6/chautha-kandha-part6.mp4`
>    - **GPU flag nahi**
> 5. `tools/sync-public.mjs` ki `SOURCES` mein **`'story6/voiceover/part6/fx'`** jodo.
> 6. **Luma (har second):**
>    - pehle 30s ≤ ~49
>    - flashback ki Lucknow subah / barf ≤ ~50
>    - `KalashName` (frame 0, laal kapda) < ~80
>    - kafan wala shareer (`PapaLies`) aur chita insert < ~80
>    - register panna
>    - jale chehre aur **angaar wala laal flash** (flash ≤ 0.3s, baaki < ~80)
>    - **Ganga ki bhor** aur kohra ≤ ~70
>    - **phone ki roshni wala "aapka ghar"** (darwaze ke neeche ki roshni ki lakeer < ~80)
>    - Kuch bhi > ~80 ho to grade karo.

**Length:** ≈ 2:44 (neeche "Timeline"; reuse asli lambai se, naye andaze se). Finale ≤ 3:00 ✓. **Padding nahi.** User ne length pakki nahi ki. | 9:16 | 🎧
**Title card:** चौथा कंधा · PART 6 · 🔴 रात 5/5 · pill **कंधे 3/4** · pill **भोर से पहले**. Ghadi ka kaam **aasmaan** karta hai: gehra neela → mod par pehla halka neela → ghat par bhor.
**Pichhle part ka cliffhanger (P5 v2):** "…मरे हुए जवाब नहीं देते।" · kalash par "स्व. अरविंद मिश्रा" · "पापा… पाँच दिन पहले ही मर चुके थे। और वो अर्थी… उन्हीं की थी।" · kafan ke neeche Papa ka chehra · Papa: "मनु… दरवाज़ा खोल दे।" · hoth par raakh.
**P5 ka teaser:** "पाँचवीं रात… पापा जाएँगे, या चुटकी को ले जाएँगे?" → **jawab:** Papa jaate hain (2:16–2:24), Chutki bachti hai (2:24). Comment ka sawaal "पापा पाँच दिन से जा क्यों नहीं पा रहे थे?" → **1:33.5** (bete ka kandha) + **0:43.4** (raat ka pair ghumaana).
**Takeaway dar (aakhri hukum):** aaj raat viewer ghar mein jo darwaze ki taraf pair karke soya ho, uski **saans dekhega**.
**Nightmare image (cover):** sindoori Hanuman mod par Manu (munda sir, aansoo) chauthe baans ke neeche, teen jale chehre wale purkhe, aur kohre mein bagal se bhaagta "us din wala main".
**Ginti on screen:** **कंधे 3/4** → **4/4** (arthi uthti hai) · Amma **"एक… दो… तीन… …चार।"** · mod par **4/4 → 3/4** (chautha kona ~1s jhukta hai) → **4/4** pakka · pill **भोर से पहले** + aasmaan.
**Daav par:** Chutki, aur Papa ki mukti.
**Manu ka kadam:** pret aur Chutki ke beech aata hai · "मैं चलूँगा" · **uske haath khud ruk jaate hain** (faisla Manu ka; Papa ki line baad mein haami) · chautha kandha deta hai · usi mod par jhukta kona sambhaal leta hai · kalash pravaah karta hai.
**Jump scares** (char, sab alag tarah ke; aankhen khulna, sir mudna, camera par jhapat **koi nahi**):
| JS | Kab | Kya | Tarah |
|---|---|---|---|
| JS1 | ~0:57.5 | Papa ka apna chehra raakh mein badal kar, **bagal se** Chutki ki taraf | 💥 |
| JS2 | ~1:27.9 | ukdoon baithe purkhe chehre ka kapda uthaate hain: jale chehre, angaar wala laal flash | 💥 |
| JS3 | ~2:05.8 | bas mod baaki hai: rahat → bojh → "us din wala main" bagal se bhaagta hai → chautha kona jhukta hai | 🎭 → 💥 |
| JS4 | ~2:41.2 | "aapka ghar": pair pehle se darwaze ki taraf, saans se bhaap nahi. Phone ki roshni mein darwaze ke neeche ki lakeer **teen jodi sthir nange pairon** se tooti hui (P1 ke cliffhanger ki tasveer, iska doosra istemaal) | 🤫 → low-pass hit |

**Voices:**
- NARRATOR (Manu, janam) · MAA · PAPA (apni awaaz: `close`; pret: `demon`) · CHUTKI · AMMA · PITAR (naara)
- Koi chorus nahi. Har bolne wala screen par dikhe.
- **Aakhri hukum Manu ki aam awaaz** mein.

**Independent review:** round 1 aur round 2 ke saare fixes is file mein hain. Re-review baaki hai: har category ≥ 9, aur finale-only table ki har row bola + dikha.
**Timeline check par zaroor dekho:**
- recap ≤ 6s (5.54)
- title gap ≤ 2.2s
- khatra ~0:13
- pehle 30s mein dead air > 2.2s nahi
- flashback ≤ 12s (~11.7)
- **JS1 45–60s** (~0:57.5, margin ~2.5s; replay 3×0.9s se zyada mat kaato, sannate mat kaato)
- JS gaps ≥ 25s
- twist text ≥ 2.5s aur 1.5s sannata
- **aakhri 60s (≈ 1:44 se) mein naya khulasa nahi**
- **tail ≤ 4.2s**
- total ≤ 3:00

## Finale ke 13 niyam → P6 mein kaise
| Niyam | P6 |
|---|---|
| 1. Naya niyam nahi | **Niyam A** "ऐसे सिर्फ़ मुर्दों को लिटाते हैं" (P1 hook2, P1 Amma 0:23/0:33.8, P3 hook, P3 1:25.7). **Niyam B** "चौथे कंधे के बिना… ये अर्थी घाट नहीं पहुँचेगी" (P2 0:11, ~1:38; P3 0:17, 0:22.7, 1:09.5, 1:14.1, 2:27). Pret: P4 + P5. "पुरखे": P5. "ताकि आप जा सको": P4 + P5. Saans ki bhaap: P5 (0:48.8) + P6. |
| 2. Ek bada twist, bola + likha | bola: "…पापा को जाने से रोकने वाला… मैं था।" · likha: **पापा को जाने से रोकने वाला मैं था।** |
| 3. Kyun, ek line | "पापा का शरीर तो जल गया था… पर बेटे के कंधे के बिना, उनकी अर्थी घाट नहीं पहुँचती। और वो कंधा… मैं मोड़ पर छोड़ आया था।" |
| 4 / 10. Kaun gaya, kaun bacha | "उस सुबह पापा चले गए। माँ, चुटकी और मैं… घर लौटे। और अम्मा की खिड़की… चालीस साल में पहली बार बंद थी।" |
| 5. Aakhri vaakya thos hukum | "आज रात… घर में कोई दरवाज़े की तरफ़ पैर करके सोया मिले… तो पैर घुमाने से पहले… उसकी साँस देख लेना।" |
| 6. Finale-only table | file ke ant mein |
| 7. Twist seedha, text ≥ 2.5s, 1.5s sannata | 0:41.9–0:43.4 sannata · 0:43.4–0:49.8 line + text · 0:49.8–0:51.3 sannata |
| 8. Aakhri 60s mein naya khulasa nahi | 1:44 ke baad: gali, Amma, mod, ghat, nateeja, hukum. Aakhri tasveer (darwaze ke neeche teen jodi pair) P1 ki jaani-pehchaani tasveer hai: na naya niyam, na murde ki koi nayi taakat. |
| 9. Ulta niyam khada nahi | "पैर घुमाना ज़िंदों के लिए था… और मैं भूल गया था कि पापा ज़िंदा नहीं थे।" Hukum bhi dono ko jodta hai. |
| 11. Awaaz par shak nahi | pret = raakh chehra + `demon` · asli Papa = aam chehra + `close`. "पैर उधर ही रहने दे" **let-te hue, chehra dikhte hue**. Amma khidki par dikhti hai. Hukum Manu ki aam awaaz. |
| 12. Chaabi chhupi nahi | kalash ka naam frame 0 par · saans ki bhaap bola (0:31.2) · chita insert + bola · register dikha + bola |
| 13. Naya rishta/backstory nahi | Maut ka backstory P5 mein ho chuka. P6 ka flashback ≤ 12s, sirf yaad dilaata hai. Rishte wahi. Register column "**पुत्र (कंधा)**". |

## S1 P1 ka nuskha → finale mein
| S1 P1 | S6 P6 |
|---|---|
| Pehli awaaz | 0.15s Maa: "…पर मरे हुए जवाब नहीं देते।" |
| Hook viewer se | "आज रात… अगर आपका कोई अपना… जाना चाहे… तो आप उसे जाने दोगे?" |
| Ginti ka game | Amma: "एक… दो… तीन…" → 2s → "…चार।" (P1 mein unhone teen hi gine the) |
| Jhoothi rahat | "गली ख़त्म होने को थी। बस… मोड़ बाक़ी था।" → bojh, "us din wala main", jhukta kona |
| Sannata | twist ke aage-peeche 1.5s · "तीन" ke baad 2s · aakhri tasveer se pehle 0.8s |
| Music sirf yaad mein | flashback ke neeche halka tanpura, "होश आया…" par cut |
| Pehli aur aakhri line | P1 frame 0: "अभी… आपके पैर किस तरफ़ हैं?" ↔ P6: "…पैर घुमाने से पहले… उसकी साँस देख लेना।" |

## 🔒 Lore jo P6 mein todna mana hai
- **Papa paanch din pehle (Lucknow) mare.** Din 0 = Banaras + chita. Shareer jal chuka hai (kisne aag di, ye nahi bolna).
- Har raat aane wali arthi **Papa ki aakhri yatra** hai, jo bete ke kandhe ke bina ghat nahi pahunchti. Koi naya niyam mat bolo.
- **Do kaaran ek saath:**
  - **(1) Chautha kandha nahi mila.** Ye asli wajah hai.
  - **(2) Manu har raat Papa ke pair darwaze se door karta tha.** Ye uska roz ka inkaar tha.
  
  Chutki pair waapas ghumaati thi, isliye chaabi kandha hai.
- Maa Papa aur kandhe walon ko **nahi dekh sakti**. Haath **mehsoos** karti hai.
- Papa ki saans se **bhaap kabhi nahi**.
- Papa ki parchhaai ka zikr ya highlight **kabhi nahi** (P4 jaisa raho; parchhaaiyan Story 7 ka mechanic hai).
- **Kandhe wale:** kabhi tez nahi. Jale chehre P6 mein (JS2, sirf chehre ka kapda uthana; wo khud jhapat-te nahi).
- **Arthi:** kamre mein **zameen par tiki** rehti hai, kandhe wale **ukdoon**. 4/4 par uthti hai.
- Chutki ka kandha ginti mein nahi. 4/4 sirf Manu ke kandhe se.
- **Repetition budget (AGENTS.md → Story 6), P6 mein ye nahi:**
  - pitar ka sir mudna, darwaze ka dhakka, kutton ka chup hona
  - **koi pakad**
  - laalten bujhna, buzurg ka pehchaanna, 🤫 chup-pakad
  - **naara beech shabd mein katna** (mod par naara **ladkhadata/patla** hota hai, katta nahi)
  - bachche ke pair (dhaaga utaarne mein sirf Maa ke haath)
  - camera par jhapat, chehra inch door, upar se reveal
  - kaan ke paas ki awaaz
  - "peeche khada"
  - **aankhen khulna** (P4 mein do baar)
  - **sir mudna**
  - **"Us din wala main"** P3 ke baad doosri aur aakhri baar.
  - **pair apne aap ghoomna/sarakna** (pairon wali ulti trick, budget poora)
  - **darwaze ke neeche teen jodi pair:** P1 ke baad doosri aur aakhri baar (JS4)

---

## RECAP + HOOK text frame 0 se (0:00 – ~0:11)
🖼️ **Frame 0:** kamra, diya. Maa ke haathon mein laal kapde wala kalash, kapde par **saaf "स्व. अरविंद मिश्रा"** (`KalashName`). Pallu sar se gira hua. Saamne Manu, **munda sir**. Kaali screen nahi.
🅰️ Frame 0 se (`top` ~420, ≥ 90px): **आज रात… आपका कोई अपना जाना चाहे…** (safed) · laal pop: **तो आप जाने दोगे?**
- **MAA** (`close`, reuse `s6p6-recap` = **`story6/voiceover/part5/fx/s6p5-mare.wav`**, **0.15s**, 5.54s): मैं रोज़ उनसे बात करती हूँ, मनु… पर मरे हुए जवाब नहीं देते।
- **NARRATOR** (naya `s6p6-hook`, `narrator`, seedha viewer se, dheemi, ~5.0s): आज रात… अगर आपका कोई अपना… जाना चाहे… तो आप उसे जाने दोगे?
*(Hook captions hidden.)*

## TITLE (≤ 1.6s, ~0:11.4)
🅰️ **चौथा कंधा** · PART 6 · 🔴 रात 5/5 · pill **कंधे 3/4** · pill **भोर से पहले** · 🔊 sub-boom + baans ki "चर्र"

## दाँव (≈ 0:13.4 – 0:18.4)
🖼️ P5 ke aakhri shot se aage:
- Kamre ke beech arthi **zameen par tiki**, teen dhake kandhe wale **ukdoon**, sthir.
- Kone mein Maa ki god mein **Chutki** (saans se bhaap).
- Darwaze ke paas **Papa** (apna chehra, geeli aankhen), par **raakh hothon se gaal ki taraf chadh rahi hai**.

- **NARRATOR** (naya `s6p6-daav`, dabi, jaldi, ~5.0s): आज पाँचवीं रात थी। भोर से पहले पापा नहीं गए… तो चुटकी को साथ ले जाते।

## याद (≈ 0:19.0 – 0:30.7), flashback ≤ 12s
`memory` grade (thanda sepia, ≤ ~50), har shot 1–1.5s, cut par safed blink, neeche **halka tanpura**.
🖼️ Lucknow ki subah, khaat par Papa, aankhen band (`LucknowMorning`). Neeche Maa ki dabi cheekh (reuse `s6p5-cheekh`, bahut dheemi, bina caption).
- **NARRATOR** (naya `s6p6-paanch`, thaka, ~3.6s): पाँच दिन पहले… पापा लखनऊ में सोए, और उठे नहीं।
🖼️ Ghat par **mundan** (1s) (`Mundan`) · gali: arthi, chaar kandhe, aage daayein **Manu** · sindoori mod: kandha kaanpta hai, baans girta hai, Manu bhaagta hai (`MandirMod`).
- **NARRATOR** (reuse `s6p5-mera`, 4.05s): चौथा कंधा मेरा था। मोड़ पर… मुझसे उठा नहीं। मैं भाग गया।
🖼️ Khaat par aankh khulti hai: **sirhaane Papa** muskura rahe hain (`SirhaanePapa`).
- **NARRATOR** (reuse `s6p5-hosh`, 2.46s): होश आया… तो पापा मेरे सिरहाने बैठे थे।
🔊 Line ke ant par **tanpura ek dum cut**.

## सबूत (≈ 0:31.2 – 0:41.9)
🖼️ Replay, thanda neela, asli frame: thand mein Maa, Chutki aur Manu ki saans se **bhaap**. Papa ki saans se **kuch nahi**. (P1/P2 aur P5 ke galiyaare wala shot.)
- **NARRATOR** (naya `s6p6-bhaap`, dheemi, samajhte hue, ~3.8s): इतनी ठंड में… पापा की साँस से कभी भाप नहीं निकली थी।
*(P5 ki line ka dohraav. Aakhri hukum isi par tika hai.)*

🖼️ Wapas kamra. Chutki Maa ki god se, rote hue:
- **CHUTKI** (naya `s6p6-chutki`, `room`, rote hue, ~3.4s): हर रात… तुम उनके पैर घुमा देते थे, भैया।
🖼️ **Replay, bina VO, har shot 0.9s** (thanda neela, dhadkan):
1. P1 v2: Manu Papa ki **khaat ghumata** hai.
2. P5 v2: Manu dono haathon se **Papa ke pair darwaze se door** karta hai.
3. P4 v2 footage: Chutki pair **waapas darwaze ki taraf** karti hai.

## ⭐ TWIST (≈ 0:41.9 – 0:56.3)
🔇 **1.5s sannata** (0:41.9–0:43.4). Sirf diya ki "फर्र".
- **NARRATOR** (naya `s6p6-twist`, **aam awaaz, fusfusahat nahi**, toot-ti par saaf, ~6.4s): पापा जाना चाहते थे। और हर रात… उनके पैर घुमाकर… पापा को जाने से रोकने वाला… मैं था।
🅰️ **Saaf kaale frame par, 0:43.4 se 0:49.8 tak (≥ 2.5s), bada, aakhri bole hisse ke wahi shabd:**
**पापा को जाने से रोकने वाला मैं था।**
🔇 **1.5s sannata** (0:49.8–0:51.3).
- **NARRATOR** (naya `s6p6-zinda`, dheemi, saaf, ~5.0s): पैर घुमाना ज़िंदों के लिए था… और मैं भूल गया था कि पापा ज़िंदा नहीं थे।
*(Niyam 9: P1 ka "घुमा लो" aur twist jude. "Wo kyun ghumaata raha" bhi bola gaya.)*

## ⚡ JS1 · 💥 (≈ 0:56.3 – 1:07.4)
🖼️ **Taiyaari (1.0s):** dheema push-in darwaze ke paas Papa par. Raakh gaal par phailti hai, aankhen dhoosar ho jaati hain.
🖼️ **Jhatka (~0:57.5):** pret **neeche jhuk kar, bagal se**, Maa ki god mein Chutki ki taraf sarakta hai (frame ke paar; camera ki taraf nahi; Chutki tak pahunchta nahi).
🔊 `hard-horror-hit` + shake + 0.2s laal flash (peak 0.4) → **kaan mein seeti** (~0.8s).
- **PAPA** (naya `s6p6-pret`, `demon`, bhookha, dheema, ~3.4s): पाँचवीं रात है… मैं अकेला नहीं जाऊँगा।
🖼️ Manu **beech mein**, haath phailaaye (`ManuBetween`). Koi pakad nahi.
- **NARRATOR** (Manu, in-scene, reuse `s6p5-nahi`, 4.26s): नहीं, पापा। आप अकेले नहीं जाओगे… मैं चलूँगा। घाट तक।
🖼️ "मैं चलूँगा" par raakh Papa ke chehre se **jhad jaati hai** (0.8s): apna chehra, naram aankhen.

## माँ (≈ 1:07.6 – 1:13.1)
🖼️ Papa Maa ke paas aate hain, unke sir par haath rakhte hain. Maa chaunkti hai, aankhen band karti hai, aansoo (`MaaFeel`).
- **NARRATOR** (reuse `s6p5-haath`, 5.52s): जाते-जाते पापा ने माँ के सिर पर हाथ रखा। पाँच दिन में पहली बार… माँ ने उन्हें महसूस किया।

## फ़ैसला (≈ 1:13.4 – 1:26.8)
🖼️ **Papa zameen par tiki arthi par let-te hain** (`PapaLies`). Teeno kandhe wale ukdoon, sthir. Papa ka chehra profile mein, aam roshni mein dikhta rehta hai. Kafan ke neeche ka shareer aur Papa ek ho rahe hain. Pair **darwaze ki taraf**.
🖼️ Manu aadat se jhukta hai, pair ghumaane haath badhaata hai… aur **haath apne aap ruk jaate hain** (1.0s close: haath, kafan ke neeche pair, arthi ka baans) (`FeetStay`).
- **NARRATOR** (naya `s6p6-ruke`, dheemi, saaf, ~5.0s): अर्थी पर… पापा के पैर दरवाज़े की तरफ़ थे। …और मेरे हाथ… ख़ुद रुक गए।
🖼️ Papa, aadhe lete, chehra dikhta hua, hoth hilte hue:
- **PAPA** (`close`, **apni awaaz**, reuse `s6p5-pair`, 2.46s; haami): पैर उधर ही रहने दे, बेटा।
- **PAPA** (`close`, reuse `s6p5-meramanu`, 0.98s): मेरा मनु।
🖼️ Papa kafan ke neeche apne shareer mein **pura sama jaate hain** (0.8s). Arthi par ab sirf kafan mein lipta shareer.

## ⚡ JS2 · 💥: पुरखे (≈ 1:26.8 – 1:41.5)
🖼️ **Taiyaari (1.0s):** ukdoon baithe teeno kandhe walon ke haath dheere se apne chehre ke safed kapde tak uthte hain. Dhadkan.
🖼️ **Jhatka (~1:27.9):** teeno ek saath kapda hataate hain (`BurntFaces`): **jale chehre**, raakh, aankhon mein **angaare**.
🔊 `hard-horror-hit` + sub-boom + shake + **0.25s angaar jaisa laal flash** (peak 0.45) → seeti (~0.7s). Kandhe wale apni jagah se hilte nahi. Koi jhapat nahi.
🖼️ Angaare dheere **shaant** padte hain.
- **NARRATOR** (reuse `s6p5-purkhe`, 4.23s): उनके चेहरे जले हुए थे। पर वो डराने नहीं आए थे… वो हमारे पुरखे थे।
- **NARRATOR** (naya `s6p6-kyun`, saaf, ~8.0s): पापा का शरीर तो जल गया था… पर बेटे के कंधे के बिना, उनकी अर्थी घाट नहीं पहुँचती। और वो कंधा… मैं मोड़ पर छोड़ आया था।
🖼️ Line ke saath teen inserts (har ~1.5s, dark):
- "शरीर तो जल गया था": ghat ki chita (P3 `GhatNight`)
- "उनकी अर्थी": kamre ki arthi, chautha kona khaali
- "मोड़ पर छोड़ आया था": sindoori mod, girta baans

## चौथा कंधा (≈ 1:41.9 – 1:44.8)
🖼️ Maa Manu ko kalash thamaati hai. Manu apna **daayan kandha** chauthe baans ke neeche rakhta hai. Teeno purkhe saath uthte hain, aur **arthi zameen se uthti hai**.
🅰️ Pill: **कंधे 4/4** (laal, sthir).
- **NARRATOR** (reuse `s6p5-ramnaam`, rote hue, 1.52s): राम नाम सत्य है…
🔊 Purkhon ka naara saath mein, garam, bina qadmon ke (`s6p6-chant-a/b`, `outdoor`; katta nahi).

## अम्मा की गिनती (≈ 1:45.4 – 1:55.4)
🖼️ Gali, gehra neela aasmaan. Arthi chaar kandhon par. **1s:** arthi ke **peeche Maa aur Chutki**, Chutki Maa ka haath pakde. (P1: "peeche koi nahi chalta". Aaj apne chal rahe hain.)
🖼️ Upar makaan no. 4 ki khidki mein **Amma**, chalk haath mein (`DawnLane`).
- **AMMA** (naya `s6p6-ginti`, `above`, dheemi, har ginti par ruk kar, hairaani se, ~3.5s): एक… दो… तीन…
🅰️ Har ginti par ek kandhe par halki roshni.
🔇 **2.0s.**
- **AMMA** (reuse `s6p5-char`, 2.07s): …चा…र।
🖼️ Amma muskurati hain aur **khidki band** karti hain (`AmmaShutters`).

## ⚡ JS3 · 🎭 → 💥: वही मोड़ (≈ 1:56.0 – 2:10.6)
🖼️ **Jhoothi rahat:** naara garam, aasmaan mein **pehla halka neela**.
- **NARRATOR** (naya `s6p6-bas`, thodi rahat, ~3.6s): गली ख़त्म होने को थी। बस… मोड़ बाक़ी था।
🖼️ Sindoori **Hanuman mandir wala mod** (`MandirMod`).
- **NARRATOR** (naya `s6p6-bhaari`, kaanpti, ~4.4s): मोड़ पर… बाँस फिर उतना ही भारी हो गया… जितना उस दिन था।
🖼️ "भारी" par Manu ka **ghutna zameen par** ("धप्प"). 🔇 **1.0s** dhadkan, baans ki charmarahat.
🖼️ **Jhatka (~2:05.8):** peeche baayein se, kohre se, **"us din wala main"** (safed kapde, munda sir, rota hua; `FourthShoulder` ka ladka) **bagal se bhaagta hua** nikal jaata hai, frame ke paar (camera ki taraf nahi), tez thap-thap.
🔊 `hard-horror-hit` + shake + 0.2s safed flash (peak 0.4) → seeti (~0.9s).
🖼️ **Shak (~1s):** chautha kona **jhukta** hai (girta nahi, P3 jaisa nahi). Pill **4/4 → 3/4**. Naara **ladkhadata, patla** hota hai (katta nahi).
🖼️ Manu kandha kas kar baans **sambhaal leta** hai, ghutne se uthta hai. Kona waapas seedha.
- **NARRATOR** (naya `s6p6-nahibhaaga`, rote hue par pakka, ~2.4s): इस बार… मैं नहीं भागा।
🅰️ Pill: **कंधे 4/4**, pakka. Naara phir bhar jaata hai.

## घाट — भोर (≈ 2:11.4 – 2:31.5)
🖼️ Manikarnika, Ganga par dhundh, **bhor** (thanda neela, ≤ ~70).
- Ghat ki kothri mein khula register (naya graphic): column **"पुत्र (कंधा)"**, us mein **मनु मिश्रा**, laal lakeer **dheere-dheere mit jaati hai** (1.5s).
- **NARRATOR** (naya `s6p6-lakeer`, shaant, ~3.8s): मुर्दों के रजिस्टर में… मेरे नाम की लाल लकीर मिट गई।

🖼️ Manu kalash se asthiyan Ganga mein pravaahit karta hai (`GangaDawn`). Arthi aur teeno purkhe dhundh mein ghulne lagte hain, Papa unke saath.
🖼️ Dhundh mein Papa rukte hain, poore shareer se Manu ki taraf mudte hain (sir ka jhatka nahi), muskurate hain… gayab ho jaate hain (`PapaTurns`).
- **NARRATOR** (naya `s6p6-muskaan`, bheegi, ~4.6s): जाते वक़्त… पापा मुस्कुराए। इस बार… मैंने उन्हें जाने दिया।

🖼️ Ghar ki dehleez, bhor:
- Maa ke haath Chutki ke **toote dhaage ka aakhri tukda** utaar kar zameen par rakhte hain (sirf haath aur dhaaga).
- Teeno ki saans se **bhaap**.
- Upar Amma ki khidki **band**.

- **NARRATOR** (naya `s6p6-subah`, saaf, thaka, ~7.0s): उस सुबह पापा चले गए। माँ, चुटकी और मैं… घर लौटे। और अम्मा की खिड़की… चालीस साल में पहली बार बंद थी।

## आख़िरी हुक्म + ⚡ JS4 · 🤫 → low-pass hit (≈ 2:32.5 – 2:41.2)
🖼️ **"Aapka ghar"** (`StrangerRoom`, naya grade):
- aam bedroom, raat, **phone ki screen ki roshni**
- P1 frame 0 jaisa angle: khaat par koi so raha hai. Chaadar ke neeche pairon ka aakaar **pehle se darwaze ki taraf** hai.
- Kamre ka darwaza band hai, neeche se **roshni ki patli lakeer**.
- Koi naya kirdaar ya chehra nahi.

🖼️ Ek haath pair ghumaane ke liye badhta hai…
- **NARRATOR** (naya `s6p6-hukum`, **Manu ki aam awaaz**, dheemi, seedha viewer se, ~7.0s; **finale ka aakhri bola vaakya**): आज रात… घर में कोई दरवाज़े की तरफ़ पैर करके सोया मिले… तो पैर घुमाने से पहले… उसकी साँस देख लेना।
🖼️ Haath ruk jaata hai. 🔇 **Taiyaari (1.0s):** haath wale ki saans se **bhaap**… sone wale ki **nahi**. Dheema pan pairon se darwaze ki taraf.
🖼️ **Jhatka (~2:41.2):** phone ki roshni mein darwaze ke neeche ki roshni ki lakeer **teen jodi sthir nange pairon** se tooti hui hai, bilkul ruke hue. Ye P1 ke cliffhanger ki tasveer hai, aur iska doosra aur aakhri istemaal. Na aankhen, na sir, na camera ki taraf kuch. Pair hilte nahi.
🔊 **Low-pass kiya hua `hard-horror-hit`** + sub-hit + halka shake + **0.12s safed flash** (peak 0.3). Neeche bahut door se **"राम… नाम…"**, jo P1 ki pehli awaaz thi. Ye "PART 1 फिर से देखो" se judta hai.
*(Arthi wali kahani khatam hai. Ye sirf hukum ki tasveer hai: kisi ke ghar mein koi murda abhi bhi roka gaya hai, aur use lene wale darwaze par hain. Koi naya niyam nahi, murde ki koi nayi taakat nahi. P5 ka ant (morph + Papa ki line) isse alag hai.)*

## END CARD (finale, rule 13; tail ≤ 4.2s; sirf 3 cheezein)
🅰️ ~2:41.4 se ~2:43.7 tak (~2.3s):
1. **— समाप्त —**
2. **अगली कहानी… बरसी** (bada laal), uske neeche chhota safed: **जवाब मत देना · Chapter 2**. Naam Nov 2026 mein tay hua: Story 1 Chapter 2, scripts `story1/scriptStory/chapter2/`.
3. [ **FOLLOW करो · ताकि अगली कहानी मिस न हो** ]

*(Comment ka sawaal aur "PART 1 फिर से देखो" caption aur pinned comment mein hain. Bola gaya CTA nahi hai.)*
🖼️ **Loop seam (aakhri 0.6s):** frame 0 wala shot (kalash par naam, munda sir), laal pop line ke bina, aur diya ki "फर्र". **Hukum khatam 2:40.1 → video khatam ~2:44.3 = tail 4.2s.**

## Pinned comment
```
अब Part 1 फिर से देखो… 🕯️
पापा की साँस से भाप, अम्मा की तीन लकीरें, "मनु… दरवाज़ा खोल दे"… सब पहले दिन से सामने था।
👇 आपके घर में कौन दरवाज़े की तरफ़ पैर करके सोता है?
```

## Post caption (Instagram)
```
आज रात… अगर आपका कोई अपना जाना चाहे… तो आप जाने दोगे? 🕯️ | Hindi Horror Story
चौथा कंधा | भाग 6/6 · आख़िरी भाग 🎧 हेडफ़ोन लगाकर देखें

पापा जाना चाहते थे।
और हर रात… पापा को जाने से रोकने वाला… मैं था।

👇 कमेंट करो: आपके घर में कौन दरवाज़े की तरफ़ पैर करके सोता है?
अब PART 1 फिर से देखो 🕯️ · अगली कहानी… बरसी (जवाब मत देना · Chapter 2) · Follow करो ताकि मिस न हो 🔔

Hindi horror story · bhoot ki kahani · Banaras horror story · Manikarnika · darawni kahani · finale

#hindihorror #horrorstory #bhootkikahani #horrorreels #chauthakandha #banarasstory
```

## Recording ka hisaab
**Naye takes:**
| id | voice | fx | text |
|---|---|---|---|
| s6p6-hook | NARRATOR | narrator (seedha viewer se) | आज रात… अगर आपका कोई अपना… जाना चाहे… तो आप उसे जाने दोगे? |
| s6p6-daav | NARRATOR | narrator (dabi, jaldi) | आज पाँचवीं रात थी। भोर से पहले पापा नहीं गए… तो चुटकी को साथ ले जाते। |
| s6p6-paanch | NARRATOR | narrator (thaka) | पाँच दिन पहले… पापा लखनऊ में सोए, और उठे नहीं। |
| s6p6-bhaap | NARRATOR | narrator (dheemi) | इतनी ठंड में… पापा की साँस से कभी भाप नहीं निकली थी। |
| s6p6-chutki | CHUTKI | `room` (rote hue) | हर रात… तुम उनके पैर घुमा देते थे, भैया। |
| s6p6-twist | NARRATOR | narrator (**aam awaaz**) | पापा जाना चाहते थे। और हर रात… उनके पैर घुमाकर… पापा को जाने से रोकने वाला… मैं था। |
| s6p6-zinda | NARRATOR | narrator (dheemi, saaf) | पैर घुमाना ज़िंदों के लिए था… और मैं भूल गया था कि पापा ज़िंदा नहीं थे। |
| s6p6-pret | PAPA | `demon` (bhookha) | पाँचवीं रात है… मैं अकेला नहीं जाऊँगा। |
| s6p6-ruke | NARRATOR | narrator (dheemi, saaf) | अर्थी पर… पापा के पैर दरवाज़े की तरफ़ थे। …और मेरे हाथ… ख़ुद रुक गए। |
| s6p6-kyun | NARRATOR | narrator (saaf) | पापा का शरीर तो जल गया था… पर बेटे के कंधे के बिना, उनकी अर्थी घाट नहीं पहुँचती। और वो कंधा… मैं मोड़ पर छोड़ आया था। |
| s6p6-ginti | AMMA | `above` (ginti par ruk kar) | एक… दो… तीन… |
| s6p6-bas | NARRATOR | narrator (thodi rahat) | गली ख़त्म होने को थी। बस… मोड़ बाक़ी था। |
| s6p6-bhaari | NARRATOR | narrator (kaanpti) | मोड़ पर… बाँस फिर उतना ही भारी हो गया… जितना उस दिन था। |
| s6p6-nahibhaaga | NARRATOR | narrator (rote hue par pakka) | इस बार… मैं नहीं भागा। |
| s6p6-lakeer | NARRATOR | narrator (shaant) | मुर्दों के रजिस्टर में… मेरे नाम की लाल लकीर मिट गई। |
| s6p6-muskaan | NARRATOR | narrator (bheegi) | जाते वक़्त… पापा मुस्कुराए। इस बार… मैंने उन्हें जाने दिया। |
| s6p6-subah | NARRATOR | narrator (saaf, thaka) | उस सुबह पापा चले गए। माँ, चुटकी और मैं… घर लौटे। और अम्मा की खिड़की… चालीस साल में पहली बार बंद थी। |
| s6p6-hukum | NARRATOR | narrator (**Manu ki aam awaaz**) | आज रात… घर में कोई दरवाज़े की तरफ़ पैर करके सोया मिले… तो पैर घुमाने से पहले… उसकी साँस देख लेना। |

**Reuse (jaise ke taise, `story6/voiceover/part5/fx/…`; files kabhi mat mitao):**
| Take | Kahan |
|---|---|
| `s6p5-mare` | recap |
| `s6p5-cheekh` | flashback ke neeche, dabi |
| `s6p5-mera` | flashback |
| `s6p5-hosh` | flashback |
| `s6p5-nahi` | JS1 ke baad |
| `s6p5-haath` | Maa wala beat |
| `s6p5-pair` | faisla |
| `s6p5-meramanu` | faisla |
| `s6p5-purkhe` | JS2 ke baad |
| `s6p5-ramnaam` | chautha kandha |
| `s6p5-char` | Amma ki ginti |

**Naye process:** `s6p6-chant-a/b` = `t6-chant-a/b.mp3` ki copy, `outdoor`. Mod par sirf volume/tempo ladkhadata hai, katta nahi.

**Code** (`src/s6p6/Part6.tsx`, `src/lib/ck-p6.tsx`):
- **Import, badle bina:**
  - ck-p5: `KalashName`, `TopiOff`, `LucknowMorning`, `Mundan`, `SirhaanePapa`, `ArthiRoom`, `BurntFaces`, `ManuBetween`, `MaaFeel`, **`PapaLies`**, **`FeetStay`**, `DawnLane`, `AmmaShutters`, `GangaDawn`, `PapaTurns`, `StrangerRoom`
  - ck-p3: `MandirMod`, `FourthShoulder`, `GhatNight`
  - ck-p4: footage frame
  - P1 v2 / P5 v2 ke replay frame
- **Naye** (`ck-p6.tsx` mein):
  - zameen par tiki arthi aur ukdoon kandhe wale, 4/4 par uthna
  - pret ka raakh-chehra aur bagal se sarakna
  - saans ki bhaap wala replay
  - kyun ke teen inserts
  - jale chehron ka angaar-flash
  - mod par jhukta kona
  - register "पुत्र (कंधा)" aur lakeer mitna
  - peeche chalti Maa aur Chutki
  - dehleez ka dhaaga
  - "aapka ghar" grade, darwaze ke neeche roshni ki lakeer, aur usme teen jodi sthir nange pair (P1 jaise)

## Timeline (andaza; reuse asli lambai, naye andaze se)
| Beat | Shuru (s) | Lambai (s) |
|---|---|---|
| recap `s6p5-mare` | 0.15 | 5.54 |
| hook | 6.2 | ~5.0 |
| title | 11.4 | 1.6 |
| daav (khatra) | 13.4 | ~5.0 |
| paanch / mundan | 19.0 / 22.6 | ~3.6 / 1.0 |
| `s6p5-mera` / `s6p5-hosh` | 23.8 / 28.2 | 4.05 / 2.46 |
| bhaap | 31.2 | ~3.8 |
| chutki | 35.8 | ~3.4 |
| replay ×3 | 39.2 | 2.7 |
| sannata | 41.9 | 1.5 |
| **TWIST** (line + text) | **43.4** | ~6.4 |
| sannata | 49.8 | 1.5 |
| zinda | 51.3 | ~5.0 |
| **JS1** | **57.5** | — |
| pret | 58.3 | ~3.4 |
| `s6p5-nahi` + raakh jhadna | 62.3 | 4.26 + 0.8 |
| `s6p5-haath` (Maa) | 67.6 | 5.52 |
| `PapaLies` / haath rukna | 73.4 / 75.4 | 2.0 / 1.0 |
| ruke | 76.6 | ~5.0 |
| `s6p5-pair` / `meramanu` / samaana | 82.0 / 85.0 / 86.0 | 2.46 / 0.98 / 0.8 |
| **JS2** (purkhe; taiyaari 1.0s) | **87.9** | — |
| `s6p5-purkhe` | 88.9 | 4.23 |
| kyun (+ 3 inserts) | 93.5 | ~8.0 |
| 4/4, arthi uthti / `s6p5-ramnaam` | 101.9 / 103.3 | 1.2 / 1.52 |
| Maa-Chutki peeche | 105.4 | 1.0 |
| ginti / 2s / `s6p5-char` / khidki | 106.7 / 110.2 / 112.2 / 114.3 | ~3.5 / 2.0 / 2.07 / 1.1 |
| bas | 116.0 | ~3.6 |
| bhaari | 120.2 | ~4.4 |
| **JS3** (mod) | **125.8** | — |
| jhukta kona → sambhaalna | 126.8 | 1.0 |
| nahibhaaga | 128.2 | ~2.4 |
| register / lakeer | 131.4 / 132.9 | 1.5 / ~3.8 |
| asthi / muskaan | 136.7 / 139.3 | 2.0 / ~4.6 |
| subah | 144.5 | ~7.0 |
| hukum | 153.1 | ~7.0 |
| **JS4** (darwaze ke neeche teen jodi pair; taiyaari 1.0s) | **161.2** | — |
| end card / loop | 161.4 / 163.7 | 2.3 / 0.6 |
| ant | **~164.3 (≈ 2:44)** | — |

**JS gaps:**
- JS1 → JS2: ≈ 30.4s
- JS2 → JS3: ≈ 37.9s
- JS3 → JS4: ≈ 35.4s

**Aakhri 60s (≈ 1:44 → 2:44):** gali, Amma, mod, ghat, nateeja, hukum, aur P1 ki tasveer (darwaze ke neeche teen jodi pair). Koi naya khulasa nahi, koi naya niyam nahi ✓

## Retention checklist
- **Shuruaat:**
  - recap ≤ 6s ✓
  - frame 0 par hook text + kalash ka naam ✓
  - pehli awaaz 0.15s ✓
  - title ≤ 1.6s, "रात 5/5" + "कंधे 3/4" + "भोर से पहले" ✓
- **Pehle 30s:**
  - khatra ~0:13 ✓
  - flashback ≤ 12s ✓
  - andhera ✓
  - dead air ≤ 2.2s ✓
- **Ginti:** 3/4 → 4/4 · Amma ki "एक… दो… तीन… …चार।" · mod 4/4 → 3/4 → 4/4 · aasmaan ki ghadi ✓
- **Jump scares:** 0:57.5 · 1:27.9 · 2:05.8 · 2:41.2 · char alag tarah ke, har gap ≥ 25s ✓
  - aankhen khulna, sir mudna, camera par jhapat, pakad: koi nahi ✓
- **Finale niyam 1–13:** upar ki table ✓
- **Twist:** bola aur likha wahi shabd, ≥ 2.5s, 1.5s sannata ✓
- **Ant:**
  - aakhri vaakya thos hukum, Manu ki aam awaaz ✓
  - bola gaya CTA nahi ✓
  - tail 4.2s ✓
- **End card:** sirf 3 cheezein, agli kahani ⟦placeholder⟧ (**user se bharna**) ✓
- **Loop** ✓

---

## ✅ Finale-only test (AGENTS.md finale niyam 6; review agent isi table ko jaanche)
**Sirf P6 dekhne wala ye ek line bole:**
> "Manu ke papa pehle se mare hue the. Har raat aane wali arthi unki thi, kyunki Manu ne mod par unki arthi ka kandha chhod diya tha, aur wo bhool kar har raat unke pair bhi ghuma deta tha. Last mein usne kandha diya, mod pe nahi bhaaga, aur papa chale gaye."

| Line ka hissa | Kahan **bola** (exact, waqt) | Kahan **dikha** (frame, waqt) | Bola + dikha? |
|---|---|---|---|
| Papa pehle se mare hue the | 0:00.15 Maa: "…पर मरे हुए जवाब नहीं देते।" · 0:19.0 "पाँच दिन पहले… पापा लखनऊ में सोए, और उठे नहीं।" | 0:00–0:06 kalash par **"स्व. अरविंद मिश्रा"** · 0:19–0:22.6 Lucknow ki subah | ✓ |
| Manu ko laga Papa zinda hain (wo bhool gaya) | 0:28.2 "होश आया… तो पापा मेरे सिरहाने बैठे थे।" · 0:51.3 "…और मैं भूल गया था कि पापा ज़िंदा नहीं थे।" | 0:28.2–0:30.7 sirhaane muskurate Papa · 0:31.2 replay: sabki bhaap, Papa ki nahi | ✓ |
| Har raat aane wali arthi Papa ki thi | 1:33.5 "…बेटे के कंधे के बिना, **उनकी अर्थी** घाट नहीं पहुँचती।" | 1:13.4 Papa usi arthi par let kar kafan wale shareer mein samaate hain · 1:36.5 insert: adhoori arthi | ✓ |
| Shareer jala, arthi adhoori | 1:33.5 "पापा का शरीर तो जल गया था… पर…" | 1:33.5 chita insert (`GhatNight`) | ✓ |
| Manu ne mod par kandha chhoda | 0:23.8 "चौथा कंधा मेरा था। मोड़ पर… मुझसे उठा नहीं। मैं भाग गया।" · 1:33.5 "…वो कंधा… मैं मोड़ पर छोड़ आया था।" | 0:23.8–0:27.9 mod, baans girna, bhaagta Manu · 1:39.5 mod ka insert | ✓ |
| Har raat pair ghuma kar rokta tha | 0:35.8 "हर रात… तुम उनके पैर घुमा देते थे, भैया।" · **0:43.4 "…पापा को जाने से रोकने वाला… मैं था।"** | 0:39.2–0:41.9 replay (Manu ghumata hai, Chutki waapas karti hai) · **0:43.4–0:49.8 text "पापा को जाने से रोकने वाला मैं था।"** | ✓ |
| (kyun: purkhe) | 1:28.9 "…वो हमारे पुरखे थे।" | 1:27.9 jale chehre, phir shaant | ✓ |
| Last mein kandha diya | 1:02.3 "मैं चलूँगा। घाट तक।" · 1:43.3 "राम नाम सत्य है…" | 1:41.9 Manu ka kandha baans ke neeche, arthi uthti hai, pill **कंधे 4/4** · 1:52 Amma ka "…चार।" | ✓ |
| Mod pe nahi bhaaga | 2:08.2 "इस बार… मैं नहीं भागा।" | 2:05.8 "us din wala main" bhaagta hai · 2:06.8 kona jhukta hai, Manu sambhaal leta hai, 4/4 pakka | ✓ |
| Papa chale gaye | 2:19.3 "जाते वक़्त… पापा मुस्कुराए। इस बार… मैंने उन्हें जाने दिया।" · 2:24.5 "उस सुबह पापा चले गए।" | 2:16–2:20 Papa mudte hain, muskurate hain, dhundh mein gayab | ✓ |
| Sab bache (Maa, Chutki, Manu, Amma) | 2:24.5 "…माँ, चुटकी और मैं… घर लौटे। और अम्मा की खिड़की… चालीस साल में पहली बार बंद थी।" | 1:45.4 arthi ke peeche Maa-Chutki · 2:24.5 dehleez par teeno ki saans ki bhaap, dhaaga · Amma ki band khidki | ✓ |
| (aaj raat ka hukum) | 2:33.1 "आज रात… घर में कोई दरवाज़े की तरफ़ पैर करके सोया मिले… तो पैर घुमाने से पहले… उसकी साँस देख लेना।" | 2:32.5–2:41 "aapka ghar": pair pehle se darwaze ki taraf, haath ruk-ta hai, haath wale ki bhaap hai, sone wale ki nahi · 2:41.2 darwaze ke neeche teen jodi pair · 2:41.4 "— समाप्त —" | ✓ |

**Nateeja (kaagaz par): PASS. Har row bola + dikha.**
- Koi row sirf ishaare mein nahi.
- Koi static/blur nahi, koi chorus nahi.
- Aakhri 60s mein naya khulasa nahi.
- Render ke baad isi table ko asli timeline (`src/generated/S6P6.json`) ke waqton se dobara bharna hai.
