# चौथा कंधा — भाग 5/6: "कलश" · 🔴 रात 5/5 · v2

**Ye P5 ki ek hi saaf script hai (v2, Nov 2026).** `chautha-kandha-story.md` ka purana P5 hissa ab nahi chalega. Lore: `chautha-kandha-story.md`.
- Story **6 parts** ki hai.
- P5 ka **ek hi twist** hai: **Papa paanch din pehle mar chuke the, aur arthi unki thi.**
- Finale (P6) ka twist alag hai (kisne roka). **P5 mein uska koi ishaara bola ya likha nahi jaata.** Pair ghumaane wala shot sirf dikhta hai.
- AGENTS.md ka "Part 1 ka formula" aur "S1 P1 ki awaaz ka nuskha" jitna lagu ho, laga hai. Mana kiye mechanics nahi hain: naam ×3 (S1), **parchhaaiyan ginna (S7)**.

> **⚙️ Build se pehle (zaroori):**
> - **Voiceover JSON:** `story6/scriptStory/part5-voiceover.json` abhi **v1** hai. `timeline:s6p5` se pehle use is script ke hisaab se **poora dobara likho**.
>   - v1 ke jo takes P5 v2 mein nahi hain, unhe JSON se hatao. Unki mp3/wav files **mat mitao**: P6 `story6/voiceover/part5/fx/…` se `s6p5-mare`, `mera`, `hosh`, `nahi`, `purkhe`, `pair`, `meramanu`, `haath`, `ramnaam`, `char`, `cheekh` reuse karta hai.
>   - Purana CTA gaya. Naya sirf `s6p5-cta2` whisper.
>   - **`s6p5-maa-kis2` naya record** karo: neend bhari, sapaat, dar ya pyaar nahi. `s6p5-mare` **mat badlo**, wo P6 ka recap hai.
> - **Code:**
>   - Naye seen `src/lib/ck-p5v2.tsx` mein.
>   - `ck-p2.tsx`, `ck-p3.tsx`, `ck-p4.tsx`, `ck-p5.tsx` ke exports **mat badlo**.
>   - Frame 0 ke liye P4 v2 ke cliffhanger wala Maa shot reuse karo.
> - P5 v1 render overwrite karne se pehle `-v1` backup.
> - **Luma (har second):**
>   - pehle 30s ≤ ~49
>   - diya wale seen ≤ ~50
>   - galiyaare wala bhaap shot (JS1) ≤ ~50
>   - Lucknow/barf insert ≤ ~45
>   - `KalashName` (laal kapda) < ~80
>   - `KafanFace` (safed kafan, chandan) < ~80
>   - twist ka text frame
>   - Koi bhi > ~80 ho to grade karo.

**Length:** ≈ 2:36 (neeche "Timeline"; reuse asli lambai se, naye andaze se). Round 2 ke fixes se ~3s badha: saans wali line aur twist ke baad ke gaps. **Padding nahi.** User ne length pakki nahi ki. | 9:16 | 🎧
**Title card:** चौथा कंधा · PART 5 · 🔴 रात 5/5 · **पहला पहर** · pill **कंधे 3/4** · pill **आधी रात तक**
**Pichhle part ka cliffhanger (P4 v2):** Amma ke darwaze par Maa: geele baal, maathe par raakh, laal kapde mein kalash. "…घाट चलना ही होगा।" → Manu: "माँ… आप… आप कब से…?" → ghat ka ghanta + hit, pill 4/5 → 5/5.
**P4 ka teaser:** "किसकी चिता… चार दिन पहले जल चुकी है?" → **is part mein jawab (~1:52):** kalash par "स्व. अरविंद मिश्रा" + Maa "तेरे पापा को गए… पाँच दिन हो गए।" → **Papa ki.**
**Takeaway dar:** viewer aaj raat ghar mein kisi ko awaaz dega aur **dekhega ki jawab kitni der mein aata hai**. Aur thand mein ghar walon ki **saans ki bhaap** dekhega.
**Nightmare image (cover):** thande galiyaare mein diya ki roshni. Manu aur god mein Chutki ki saans se bhaap uth rahi hai, aur bagal mein khade Papa ki saans se **kuch nahi**. Unka aadha chehra andhere mein, sirf ek dhoosar aankh aur raakh wale hoth roshan. (Alt: laal kapde wala kalash, "स्व. अरविंद मिश्रा".)
**Ginti on screen:** "रात 5/5" + "कंधे 3/4" → ghadi **11:58 → 11:59 → 12:00** (viewer saath ginta hai) → 12 baje kuch nahi (jhoothi rahat) → arthi pehli baar kamre mein, chautha kona khaali.
**Daav par:** Chutki (8). Pret use arthi ka **chautha kandha** bana raha hai.
**Manu ka kadam:** Chutki ko Maa se door rakhta hai · diya le kar Maa ke kamre tak jaata hai · raat ko Chutki ko apne aur deewar ke beech sulaata hai · pret par diya chala deta hai.
**Jump scares:**
- 🔊 sirf awaaz ~0:31
- **JS1 ~0:48** 👁️ → 💥 (thand mein sabki saans se bhaap, bagal wale aadmi ki nahi → Papa)
- **JS2 ~1:30** 🎭 → 👁️ → 💥 (12 baje ki rahat → dhaaga → **wide**: kamre mein pehli baar arthi, aur uske **khaali chauthe kone** par baitha pret Chutki ka dhaaga **chauthe baans** par lapet raha hai → diya → chehra raakh ki tarah bhurbhura kar girta hai)
- sub-hit ~1:52 (kalash ka naam)
- **JS3 ~2:25** 💥 (cliffhanger: kafan ke neeche Manu jaisa chehra **jhatke se Papa ka murda chehra**)

**Voices:**
| Role | Voice | ID | Speed |
|---|---|---|---|
| NARRATOR (Manu) | janam | `2f4654989a3147b0a775db4f9a13ae74` | 0.9 |
| MAA | Sweety Banaras | `6e596a1d9dab47f6b130983b8db64ab9` | 0.95 |
| PAPA | — | `94fa06d5e47b47e283ed5a1ecc6060ca` | 0.88 |
| CHUTKI | — | `945bff296ae44c5583b0bb413cc23aab` | 0.95 |
| AMMA | — | `3f2fd929173049bc95de9b3ef49e4f23` | 0.88 |
| PITAR (naara) | `t6-chant-a/b` ka process | — | — |

Papa ki do awaazein: **pret** = `demon` + raakh jaisa chehra · **apni** = `close` + aam chehra.
**Independent review:** round 1 aur round 2 ke saare fixes is file mein hain. Re-review baaki: har category ≥ 9 par hi build.
**Timeline check par zaroor dekho:**
- recap ≤ 6s
- hook ≤ 6s, title gap ≤ 2.2s
- khatra ≤ 0:35
- pehle 30s mein dead air > 2.2s nahi (thaali wala seen bina VO hai par SFX se bhara: khanak 0:27.2, sub-thump 0:28.9, "छन्न" 0:30.6)
- **JS1 45–60s** (~0:47.8, margin ~2.8s; rahat 1.8s aur push-in 1.8s chhote mat karo)
- JS gaps ≥ 25s
- twist ke aage-peeche 1.5s sannata, text ≥ 2.5s
- **twist ke baad har line ke beech ≥ 1.2s**

## S1 P1 ka nuskha → P5 mein kaise
| S1 P1 | S6 P5 |
|---|---|
| Pehli awaaz khatre ki | 0.0s ghat ke ghante ki goonj, 0.15s "माँ… आप… आप कब से…?" (P4 ka take) |
| Hook viewer se, aaj raat | "आज रात… घर में किसी अपने को आवाज़ देना। और देखना… वो कितनी देर में जवाब देता है।" |
| Ek awaaz ka safar | Naara: `far` (12 baje ke baad, farz jaisa) → `door` (dhaaga tanne par, betaab) → `room` (cliffhanger, lori jaisa). Beech shabd par kabhi nahi katta. |
| Asli insaan ki aam awaaz sabse bada jhatka | Pret se ladte Manu par Maa ki sapaat, neend bhari "मनु… तू किससे बात कर रहा है?" |
| Bharosemand buzurg | Amma: P4 ka niyam dohraati hain, aur kandhe walon ko "पुरखे" kehti hain |
| Sannata hathiyaar | 12 baje ke baad 2s · twist ke aage-peeche 1.5s |
| Music sirf yaad mein | P5 mein music nahi |
| Ginti → jhoothi rahat → dhokha | 11:58 → 12:00 → "कुछ नहीं हुआ" → dhaaga → pret |
| Poora jhatka + twist | pret (JS2) → Maa ki aam awaaz → **"पापा… पाँच दिन पहले ही मर चुके थे। और वो अर्थी… उन्हीं की थी।"** |
| Cliffhanger jo matlab badal de | Kafan ke neeche Papa ka chehra. Phir Papa apni awaaz mein: "मनु… दरवाज़ा खोल दे।" (P1 take). Wo **jaana** chahte the. |

## 🔒 Lore jo P5 mein todna mana hai
- **Papa P1 se paanch din pehle (Lucknow) mar chuke hain.**
  - Sirf Manu, Chutki aur Amma unhe dekhte hain. Maa unhe ya kandhe walon ko **nahi dekh sakti**.
  - Papa Maa ko kabhi jawab nahi dete.
  - **Papa ki saans se kabhi bhaap nahi.** P5 mein ye pehli baar **bola** jaata hai. P6 ka aakhri hukum ("…उसकी साँस देख लेना") isi par tika hai.
- **Parchhaai:** P4 mein Papa ki parchhaai nahi padti (bina bole). P5 mein na uska zikr, na use highlight karna. Agar deewar frame mein aaye to P4 jaisa hi raho. Parchhaaiyan ginna Story 7 ka mechanic hai.
- **Dinon ki ginti:** din 0 = Banaras + chita. P4 "चार दिन पहले". P5 "पाँच दिन हो गए".
- **Recap:** `story6/voiceover/part4/fx/s6p4-kabse.wav`, jaisa ka taisa. **P6 ka recap** = `s6p5-mare`, mat badlo. `s6p1-papa.wav` jaisa ka taisa.
- **P4 v2 se sirf pakki baatein** (P4 ke exact shabdon par mat tiko):
  - Chutki raat ko Papa ke pair darwaze ki taraf karti hai ("…ताकि आप जा सको").
  - Amma ka niyam: "जिसे जाने न दिया जाए… पाँचवीं रात प्रेत… अकेला नहीं जाता".
  - Pret ne Chutki se "पापा अकेले नहीं जाएँगे" wala vaada kiya.
  - Pret ne Chutki ke **pair ke angoothe** dhaage se baandhe the, aur Manu ne dhaaga toda.
  - Darwaze par Chutki ne Maa se mooh chhupaaya.
  - Papa ka kona hamesha andhere mein.
  - P4 mein raakh chhat se Chutki ki khaat par girti hai, aur Chutki ki aankhen khulna bhi wahan ho chuka hai. **P5 mein ye dono nahi.**
- **P6 ka twist chhupa rahe.** P5 mein koi line, card ya pinned comment ye na kahe ki Papa ko Manu rok raha tha.
- **Kapde:** twist block se pehle Maa ka pallu sir par, Manu ki ooni topi. Twist mein pallu sarakta hai, topi utarti hai. Maa safed saadi mein kabhi nahi.
- **Pitar:** chehre dhake, sthir, kabhi tez nahi. Jale chehre **P6 mein**.
- **Repetition budget (AGENTS.md → Story 6), P5 mein ye nahi:**
  - pitar ka sir mudna
  - darwaze ka dhakka
  - kutton ka chup hona
  - **koi pakad**
  - laalten bujhna (roshni **diya** hai, bujhta nahi)
  - buzurg ka pehchaanna
  - 🤫 chup-pakad
  - **naara beech shabd mein katna**
  - **bachche ke pair** (dhaaga razai ke kinare/neeche se, pair frame mein nahi)
  - camera par jhapat
  - chehra inch bhar door
  - upar se reveal
  - kaan ke paas ki awaaz
  - **parchhaaiyan ginna**
  - aankhen khulna (P4 aur P6)
  - "Peeche khada" P5 JS1 mein Papa **bagal mein** hain, aur ye is trick ka aakhri istemaal hai.

---

## RECAP + HOOK text frame 0 se (0:00 – ~0:09)
🖼️ **Frame 0:** P4 ka aakhri shot. Amma ke darwaze par Maa: pallu sir par, geele baal, maathe par raakh, **laal kapde wala kalash** Manu ki taraf utha hua. Roshni bas aankhon aur kalash par (jaisi P4 mein ruki thi). Pill **रात 5/5**. Kaali screen nahi.
🅰️ Frame 0 se (`top` ~420, ≥ 90px): **आज रात… किसी अपने को आवाज़ देना** (safed) · laal pop: **जवाब न आए… तो?**
🔊 0.0s: ghat ke ghante ki goonj ka tail.
- **NARRATOR** (reuse `s6p5-recap` = **`story6/voiceover/part4/fx/s6p4-kabse.wav`**, **0.15s**, 2.68s): माँ… आप… आप कब से…?
- **NARRATOR** (naya `s6p5-hook2`, `narrator`, seedha viewer se, dheemi, thandi; `ear` nahi; ~5.6s): आज रात… घर में किसी अपने को आवाज़ देना। और देखना… वो कितनी देर में जवाब देता है।
*(Hook captions hidden.)*

## TITLE (≤ 1.6s, ~0:09.1)
🅰️ **चौथा कंधा** · PART 5 · 🔴 रात 5/5 · **पहला पहर** · pill **कंधे 3/4** · pill **आधी रात तक** · 🔊 sub-boom + baans ki "चर्र"

## भोर — शक (≈ 0:10.9 – 0:30.6)
🖼️ Bhor se pehle ka thanda neela (luma ≤ ~35). Manu seedhiyon par, god mein **soyi Chutki** (razai mein, pair dhake), Maa se door dubka hua.
- **NARRATOR** (naya `s6p5-chita`, dabi, dari hui, ~5.6s): अम्मा ने कहा था… जिसकी ये अर्थी है, उसकी चिता चार दिन पहले जल चुकी है।
🖼️ "अर्थी" par **1s insert:** kohre wali gali mein arthi, teen dhake kandhe wale, **chautha kona khaali**. 🅰️ pill **कंधे 3/4**.
🖼️ **Bina VO (~1.4s):** neeche aangan mein Maa kalash aale mein rakhti hain. Diya ki roshni unke **maathe ki raakh** par. Unki saans se bhaap. 🔊 door baans ki "चर्र".

🖼️ Upar khidki mein **Amma**, laalten ki roshni mein aadha chehra, chalk wali ungli.
- **AMMA** (naya `s6p5-amma-aaj`, `above`, thaki, pakki, ~8.7s): आज पाँचवीं रात है, बेटा। वो कंधे वाले… उसके अपने पुरखे हैं। और जिसे जाने न दिया जाए… वो अकेला नहीं जाता।
*(P4 ka niyam doosri baar. "पुरखे" P6 se pehle bola gaya. "उसके" = jiski arthi hai, ye abhi raaz hai.)*
🅰️ Niyam (wahi shabd, ~2s): **जिसे जाने न दिया जाए… वो अकेला नहीं जाता**

🖼️ **Thaali, bina VO (~4s, SFX se bhara):**
- Kamra, neeli dhundh. **Papa** khidki wali kursi par, chehra aadha andhere mein, hothon ke kone par raakh.
- Maa bina upar dekhe thaali rakhti hain. 🔊 **"खन्न"** (0:27.2)
- Papa ki ungli thaali ke kinare par **raakh ki lakeer** kheenchti hai.
- Papa ki **bina palak jhapkaayi aankhen** dheere se sarak kar Chutki par tikti hain. 🔊 sub-thump (0:28.9)
- Maa ki nazar Papa se kabhi nahi milti. Diya ki lau Papa ki taraf nahi hilti.

## 🔊 सिर्फ़-आवाज़ वाला डर (≈ 0:30.6 – 0:35.4)
🖼️ Shaam. Lagbhag kaala frame: band darwaza, neeche se diya ki patli lakeer.
🔊 Achanak darwaze ke peeche: **"छन्न!"** … 0.6s … **"छन्न!"** (kaanch tootne ki sookhi awaaz) + Maa ki dabi sisaki, phir chup.
- **NARRATOR** (naya `s6p5-kuchh`, saans rok kar, ~3.2s): शाम को माँ के बंद कमरे से… कुछ टूटने की आवाज़ आई।
*("चूड़ियाँ" nahi bola jaata. Twist mein khaali kalaai ek pal dikhegi.)*

## ⚡ JS1 · 👁️ → 💥: साँस (≈ 0:36 – 0:54)
- **NARRATOR** (naya `s6p5-diya`, dheere, ~3.6s): मैं चुटकी को गोद में लेकर… दीया उठाकर उधर गया।
🖼️ Band darwaza. Manu ruk kar fusfusaata hai:
- **NARRATOR** (Manu, in-scene, naya `s6p5-maa-q`, ~0.9s): माँ…?
🖼️ Darwaza ek haath khulta hai (~2s): Maa zameen par, **deewar ki taraf mooh**, saamne kalash, zameen par **kaanch ke rangeen tukde**. Wo mudti nahi.
🖼️ **🎭 Rahat (1.8s):** Manu peeche hat-ta hai, darwaza dheere band. Thanda galiyaara. Lambi saans: **diya ki roshni mein uski saans ki bhaap**. God mein Chutki ki chhoti saans, wo bhi **bhaap**.
🖼️ **Taiyaari (👁️, 1.8s):**
- Tight shot: diya, do chehre, unke beech uthti do bhaap ki lakeerein. Dheema push-in.
- Frame ke daayein kinare par, Manu ke **theek bagal mein**, ek aadmi ka kandha aur purana sweater. Wahan **koi bhaap nahi uthti**.
- Deewar frame mein nahi.
- Jo dhyan se dekhe, use pehle dikhe.

🖼️ **Jhatka (~0:47.8):** Manu mudta hai: **Papa**, ek qadam door, bagal mein.
- Chehra **aadha andhere mein**. Diya ki roshni sirf **ek dhoosar aankh** (palak nahi jhapakti) aur **raakh wale hothon** par.
- Nazar seedhi Chutki par.

🔊 `hard-horror-hit` + shake + 0.2s laal flash (peak 0.4) → **kaan mein seeti** (~0.9s). Koi pakad nahi, koi jhapat nahi.
- **NARRATOR** (naya `s6p5-bhaap`, kaanpti fusfusahat, ~3.8s): इतनी ठंड में… पापा की साँस से भाप नहीं निकल रही थी।
🖼️ Papa bina kuch kahe andhere mein peeche chale jaate hain. Nazar aakhir tak Chutki par.

## रात — फ़ैसला (≈ 0:54 – 1:00.2)
🖼️ **Bina VO (~2.4s), poora aur saaf shot.** P6 ka replay isi frame ko reuse karega.
- Kamra, raat (P4 ki footage wala layout).
- Andhere kone mein Papa khaat par, **pair darwaze ki taraf**.
- Manu jhuk kar dono haathon se **unke pair darwaze se door ghuma deta hai**. Rassi ki "चिर्र्".
- *(Narration chup.)*

- **NARRATOR** (naya `s6p5-ghuma`, pakka, bachaane wala, ~3.6s): उस रात मैंने चुटकी को… अपने और दीवार के बीच सुला दिया।
🖼️ Chutki darwaze se sabse door, saans se bhaap. **Razai ke kinare se** P4 ka **toota dhaaga** jhaankta hai (pair frame mein nahi).

## घड़ी → झूठी राहत (≈ 1:01 – 1:12.4)
🖼️ Manu deewar se peeth laga kar baitha. Aale mein purani deewar-ghadi.
- **NARRATOR** (naya `s6p5-ghadi`, dabi, har ginti par ruk kar, ~4.4s): मैं घड़ी देखता रहा। ग्यारह अट्ठावन… उनसठ… बारह।
🅰️ Ghadi pill har ginti par: **11:58 → 11:59 → 12:00**. 🔊 "टिक", dhadkan.
🔇 **2.0s:** 12:00, kuch nahi. Sirf Chutki aur Maa ki saansen.
- **NARRATOR** (naya `s6p5-rahat`, kaanpti rahat, ~4.8s): बारह बज गए… और कुछ नहीं हुआ। मुझे लगा… आज वो नहीं आएँगे।

## ⚡ JS2 · 🎭 → 👁️ → 💥: चौथा कोना (≈ 1:12.8 – 1:32.8)
🔊 Bahut door baayein naara, **dheema, farz jaisa** (`s6p5-chant-far`, fade-in, katta nahi).
🔊 Ek patli, saaf **"टिन्न"**, jaise koi taar khinch gaya.
🖼️ **👁️** Diya ki roshni mein zameen par ek **patla safed dhaaga**: **Chutki ki razai ke neeche se** nikal kar kamre ke **andhere beech** ki taraf tana hua. *(Pair frame mein nahi.)*
- **NARRATOR** (naya `s6p5-dhaaga2`, saans rok kar, ~5.0s): चुटकी की रज़ाई से… एक धागा… अँधेरे की तरफ़ तना था।
🔊 Naara ab **kamre ke darwaze ke theek peeche**, tez aur betaab, dabi hui (`s6p5-chant-door`).
🖼️ Razai **dheere-dheere** dhaage ki taraf sarakti hai: "घिस्स… घिस्स…". Manu razai ka kona pakad kar rokta hai. 🔇 **1.2s** sirf dhadkan.
🖼️ **Wide reveal:** Manu diya dhaage ke saath aage badhaata hai (dheema pan, camera peeche hat-ta hai).
- Kamre ke beech, **pehli baar kamre ke andar**, **arthi** khadi hai: teen dhake sthir kandhe wale.
- Uske **khaali chauthe kone** par, zameen par **pret Papa** ukdoon baithe hain. Wo Chutki ka dhaaga dheere-dheere **chauthe baans par lapet** rahe hain, jaise kisi ko us kone se baandh rahe hon.
- Chutki ko **chautha kandha** banaya ja raha hai (P2 ki goonj).
- Chehra profile mein, raakh jaisa. Door, wide, ruka hua. Na inch bhar door, na upar se.
- 🅰️ Pill **कंधे 3/4** hi rehta hai, kyunki Chutki ka kandha ginti mein nahi aata (P2 ki lore).

- **PAPA** (naya `s6p5-pret5`, `demon`, bahut dheemi, lori jaisi, pyaar se, ~2.6s): आज पाँचवीं रात है, चुटकी…
*(P4 ke "पापा अकेले नहीं जाएँगे" ka aaj.)*
🖼️ **Jhatka (~1:29.8):** Manu do qadam aage badh kar **diya pret ke chehre ki taraf** chala deta hai.
- Chehra **raakh ki tarah bhurbhura kar** jhadta hai, tukde chingaariyon jaise girte hain.
- Baans par lipta dhaaga dheela padta hai.
- Kuch bhi camera ki taraf nahi aata.

🔊 `hard-horror-hit` + sookhi "चटाक" + shake + 0.2s naarangi flash (peak 0.45) → **kaan mein seeti** (~0.8s). Naara dheere chalta rehta hai.
- **NARRATOR** (Manu, in-scene, naya `s6p5-chhodo`, cheekh kar, ~2.0s): पापा, नहीं! छोड़िए उसे!

## सच — P5 का twist (≈ 1:33.6 – 2:23)
🖼️ Razai mein **Maa** uth kar baithti hai: pallu sir par, neend se bhaari aankhen, saans se bhaap. Unki nazar mein kamra **khaali** hai: sirf diya liye cheekhta beta.
- **MAA** (naya `s6p5-maa-kis2`, `room`, **neend bhari, sapaat, halki hairaani; dar ya pyaar nahi**, ~3.8s): मनु… तू किससे बात कर रहा है?
- **NARRATOR** (Manu, reuse `s6p5-papase`, haanpta, gussa aur dar, 4.0s): पापा से! आप रोज़ उनसे बात करती हो… वो जवाब क्यों नहीं देते?
🔇 **2.0s.** Maa ka chehra toot-ta hai.
- **MAA** (`close`, reuse **`s6p5-mare`**, rote hue, 5.54s; P6 ka recap): मैं रोज़ उनसे बात करती हूँ, मनु… पर मरे हुए जवाब नहीं देते।
🖼️ Maa kalash uthaati hai. **Laal kapde par saaf "स्व. अरविंद मिश्रा"** (`KalashName`, 1.5s hold). 🔊 Hold par **sub-hit** + dil baithne wali neechi thump (~1:52; JS2 aur JS3 ke beech ka jhatka).
- **MAA** (`close`, reuse `s6p5-paanch`, 3.06s): तेरे पापा को गए… पाँच दिन हो गए।
*(P4 ke teaser ka jawab, bola bhi aur likha bhi.)*

🖼️ **Maut ka backstory (finale niyam 13 ke hisaab se, yahin), ~3.6s, dark `memory` grade (luma ≤ ~45):** Lucknow ki subah, khaat par Papa, aankhen band (`LucknowMorning`) · safed shav-vaahan, **barf ki silliyon** par chaadar (`VanTruth`).
- **MAA** (naya `s6p5-lucknow`, `close`, toot-ti, ~2.8s): लखनऊ में सोए… और उठे ही नहीं।
🖼️ **Saboot, bina VO (~3s):** Maa ka **pallu sarakta hai: sooni maang**. Ek pal unki **khaali kalaai**. Maa Manu ki **ooni topi** utaarti hai: **munda sir** (`TopiOff`).
🔊 bhaari sub-boom, phir **1.5s sannata**.
- **NARRATOR** (naya `s6p5-mare-the`, aam, toot-ti, fusfusahat nahi, ~5.0s): पापा… पाँच दिन पहले ही मर चुके थे। और वो अर्थी… उन्हीं की थी।
🅰️ **Usi waqt saaf kaale-neele frame par, line ke saath (≥ 2.5s; asal ~5s):**
**पापा पाँच दिन पहले ही मर चुके थे।**
**वो अर्थी… उन्हीं की थी।**
🔇 **1.5s sannata.**

**"Use pata kaise nahi chala?" (har line ke beech ≥ 1.2s):**
🖼️ Yaad, dark: khaat par Manu ki aankh khulti hai, **sirhaane Papa** muskura rahe hain (`SirhaanePapa`).
- **NARRATOR** (reuse `s6p5-hosh`, dheemi, 2.46s): होश आया… तो पापा मेरे सिरहाने बैठे थे।
🔇 **1.2s.**
🖼️ Maa ki nazar se, thanda neela: khidki wali kursi **khaali**, saamne thaali. Manu khaali kursi ki taraf sir hila raha hai (`ThaaliEmpty`).
- **NARRATOR** (reuse `s6p5-kursi`, 3.66s): माँ पाँच दिन से… मुझे ख़ाली कुर्सी से बात करते देख रही थीं।
🔇 **1.2s.**
🖼️ Chutki Maa ki god mein, Manu se nazar nahi milaati (P4 mein darwaze par Maa se mooh chhupaaya tha).
- **CHUTKI** (naya `s6p5-jaane`, `room`, rote hue, thaki, ~5.0s): मैं तो बस पापा को जाने दे रही थी, भैया… माँ ने कहा था, तुम्हें मत बताना।
*(Niyam A ka matlab doosri baar. **Kisne roka, ye nahi** kaha gaya.)*
🔇 **1.2s.**

## ⚡ CLIFFHANGER · JS3 · 💥 (≈ 2:23.2 – 2:30.4)
🔊 Naara ab **kamre ke andar**, beech mein, bina qadmon ke, lori jaisa (`s6p5-chant-room`).
🖼️ Kamre ki arthi (`ArthiRoom`). Hawa ka jhonka, kafan sarakta hai (`KafanFace`).
🖼️ **Taiyaari (1.3s):** dheema push-in, pehle 0.7s kafan ke neeche chehra dhundhla rehta hai. Phir **sirf ~0.6s** ke liye chehra **Manu jaisa** lagta hai: wahi chehra, wahi thodi (P2: "वही चेहरा… वही ठोड़ी"). Kafan maathe tak rehta hai, isliye **munda sir nahi dikhta**, aur koi ise "Manu mar gaya" na samjhe. Manu jam jaata hai.
🖼️ **Jhatka (~2:24.8), morph par:** chehra **ek jhatke mein Papa ka murda chehra** ban jaata hai: peela, maathe par chandan, **aankhen band**. (P3 ka thanda gaal yahi tha.)
🔊 `hard-horror-hit` + sub-boom + shake + 0.2s safed flash (peak 0.45) → **kaan mein seeti** (~1.4s).
🖼️ Maa ke **theek peeche** khade Papa (**aam chehra**, geeli aankhen), apni awaaz mein, bheegi:
- **PAPA** (`close`, **reuse `s6p1-papa.wav` jaisa ka taisa**, 3.3s): मनु… दरवाज़ा खोल दे।
🖼️ Line ke saath unke **hothon ke kone par raakh phir chadhne lagti hai** (0.7s hold). Isi se P6 ka 0:13 wala shot shuru hota hai.

*Ye ant pichhle cliffhangers se alag hai:*
- P1: hit → black
- P2: dabav → black + fusfusahat
- P3: girna + seeti + bhaagta main
- P4: ghanta + pill

*Aankhen khulna nahi hai.*

## CTA + END CARD
- **NARRATOR** (naya `s6p5-cta2`, `emotion: "whisper"`, ~3.0s): आख़िरी भाग… ठीक यहीं से। फ़ॉलो कर लो।
🅰️ **End card:**
- **पापा पाँच दिन से जा क्यों नहीं पा रहे थे? 👇** (comment ka sawaal, sirf likha)
- 🔴 रात 5/5 · **अभी बाकी है**
- **PART 6 · आख़िरी भाग…** (bada laal)
- **पाँचवीं रात अभी ख़त्म नहीं हुई… पापा जाएँगे, या चुटकी?**
- @hauntedtoons.horror
- [ FOLLOW करो · ताकि PART 6 मिस न हो ]

*(P6 sach mein jawab deta hai.)*
🖼️ **Loop seam:** aakhri 0.6s mein frame 0 wala shot (kalash wali Maa), laal pop line ke bina, ghante ki goonj ka halka tail. CTA tail ≤ 2.0s.

## Pinned comment
```
माँ रोज़ थाली लगाती थीं… पापा खाते क्यों नहीं थे? 🍽️
पापा पाँच दिन से जा क्यों नहीं पा रहे थे? 👀
कल आख़िरी भाग।
```

## Post caption (Instagram)
```
आज रात… किसी अपने को आवाज़ देना। जवाब न आए… तो? 🕯️ | Hindi Horror Story
चौथा कंधा | भाग 5/6 · कलश 🎧 हेडफ़ोन लगाकर देखें

इतनी ठंड में… सबकी साँस से भाप निकल रही थी।
पापा की… नहीं।

आख़िरी भाग… ठीक यहीं से। Follow करो ताकि मिस न हो 🔔
👇 कमेंट करो: पापा पाँच दिन से जा क्यों नहीं पा रहे थे?

Hindi horror story · bhoot ki kahani · Banaras horror story · Manikarnika · darawni kahani

#hindihorror #horrorstory #bhootkikahani #horrorreels #chauthakandha #banarasstory
```

## Clues (narration kabhi inki taraf ishara nahi karta)
| Clue | Pehli baar kya lagta hai | Asal matlab |
|---|---|---|
| Maa ki saans ki bhaap | — | Maa zinda hai |
| "छन्न… छन्न…" + sisaki | Maa tantra kar rahi hai | vidhwa ki chooriyan (khaali kalaai) |
| Thaali par raakh, aankhen Chutki par | — | pret ki nazar Chutki par |
| Manu Papa ke pair ghumaata hai (chup shot) | Chutki ko bachaana | P6 mein khulega |
| Pret Chutki ko chauthe kone se baandh raha hai | Chutki ko le jaana | arthi ko chautha kandha chahiye (P6) |
| Kafan ke neeche pehle Manu jaisa chehra | — | "वही चेहरा… वही ठोड़ी" (P2) |
| "मनु… दरवाज़ा खोल दे।" | — | Papa sirf jaana chahte the |

## Recording ka hisaab
**Naye takes:**
| id | voice | fx | text |
|---|---|---|---|
| s6p5-hook2 | NARRATOR | narrator (seedha viewer se, dheemi, thandi) | आज रात… घर में किसी अपने को आवाज़ देना। और देखना… वो कितनी देर में जवाब देता है। |
| s6p5-chita | NARRATOR | narrator (dabi, dari hui) | अम्मा ने कहा था… जिसकी ये अर्थी है, उसकी चिता चार दिन पहले जल चुकी है। |
| s6p5-amma-aaj | AMMA | `above` (thaki, pakki) | आज पाँचवीं रात है, बेटा। वो कंधे वाले… उसके अपने पुरखे हैं। और जिसे जाने न दिया जाए… वो अकेला नहीं जाता। |
| s6p5-kuchh | NARRATOR | narrator (saans rok kar) | शाम को माँ के बंद कमरे से… कुछ टूटने की आवाज़ आई। |
| s6p5-diya | NARRATOR | narrator (dheere) | मैं चुटकी को गोद में लेकर… दीया उठाकर उधर गया। |
| s6p5-maa-q | NARRATOR (Manu, in-scene) | narrator (fusfusa ke) | माँ…? |
| s6p5-bhaap | NARRATOR | narrator (kaanpti fusfusahat) | इतनी ठंड में… पापा की साँस से भाप नहीं निकल रही थी। |
| s6p5-ghuma | NARRATOR | narrator (pakka) | उस रात मैंने चुटकी को… अपने और दीवार के बीच सुला दिया। |
| s6p5-ghadi | NARRATOR | narrator (dabi, ginti par ruk kar) | मैं घड़ी देखता रहा। ग्यारह अट्ठावन… उनसठ… बारह। |
| s6p5-rahat | NARRATOR | narrator (kaanpti rahat) | बारह बज गए… और कुछ नहीं हुआ। मुझे लगा… आज वो नहीं आएँगे। |
| s6p5-dhaaga2 | NARRATOR | narrator (saans rok kar) | चुटकी की रज़ाई से… एक धागा… अँधेरे की तरफ़ तना था। |
| s6p5-pret5 | PAPA | `demon` (lori jaisi, pyaar se) | आज पाँचवीं रात है, चुटकी… |
| s6p5-chhodo | NARRATOR (Manu, in-scene) | narrator (cheekh kar) | पापा, नहीं! छोड़िए उसे! |
| s6p5-maa-kis2 | MAA | `room` (neend bhari, sapaat, dar/pyaar nahi) | मनु… तू किससे बात कर रहा है? |
| s6p5-lucknow | MAA | `close` (toot-ti) | लखनऊ में सोए… और उठे ही नहीं। |
| s6p5-mare-the | NARRATOR | narrator (aam, toot-ti) | पापा… पाँच दिन पहले ही मर चुके थे। और वो अर्थी… उन्हीं की थी। |
| s6p5-jaane | CHUTKI | `room` (rote hue, thaki) | मैं तो बस पापा को जाने दे रही थी, भैया… माँ ने कहा था, तुम्हें मत बताना। |
| s6p5-cta2 | NARRATOR | narrator, `emotion: "whisper"` | आख़िरी भाग… ठीक यहीं से। फ़ॉलो कर लो। |

**Naye process (record nahi):** `s6p5-chant-far` (`far`), `s6p5-chant-door` (`door`, `atempo≈1.08`), `s6p5-chant-room` (`room`). Teeno `story6/voiceover/ig-story/t6-chant-a/b.mp3` ki copy se.
**Purane takes reuse (jaise ke taise):**
- recap = `story6/voiceover/part4/fx/s6p4-kabse.wav`
- `s6p5-papase`
- **`s6p5-mare`**
- `s6p5-paanch`, `s6p5-hosh`, `s6p5-kursi`
- `story6/voiceover/part1/fx/s6p1-papa.wav`

**v1 ke takes jo P5 v2 mein nahi:** `s6p5-hook`, `maa-kis` (v1), `kyun`, `cheekh`, `tabadla`, `sachvan`, `mera`, `koshish`, `kafan`, `bagal`, `purkhe`, `pret`, `nahi`, `meramanu`, `haath`, `pair`, `ramnaam`, `char`, `peeche`, `dekha`, `log`, `agar`, `ghumana`, `jaana`, `cta`, `chant-a/b`. Files rehne do.

**Code:**
- Naye seen `ck-p5v2.tsx` mein:
  - thanda galiyaara jahan diya ki roshni mein saans ki bhaap dikhe (Papa ki nahi)
  - Papa ka aadha-andhera chehra
  - thaali par raakh aur sarakti aankhen
  - ghadi
  - dhaaga razai se andhere tak
  - kamre mein arthi ka wide shot, chauthe kone par pret dhaaga baans par lapet-ta hua
  - chehra bhurbhura kar girna
  - khaali kalaai
  - Manu → Papa morph (jhatke wala)
  - hoth par raakh chadhna
- **Import, exports badle bina:** ck-p5 se `TruthRoom`, `MaaTruth`, `KalashName`, `TopiOff`, `LucknowMorning`, `VanTruth`, `SirhaanePapa`, `ThaaliEmpty`, `ArthiRoom`, `KafanFace`.

## Timeline (andaza; reuse asli lambai, naye andaze se)
| Beat | Shuru (s) | Lambai (s) |
|---|---|---|
| recap `s6p4-kabse` | 0.15 | 2.68 |
| hook2 | 3.33 | ~5.6 |
| title | 9.1 | 1.6 |
| chita (+ arthi insert) | 10.9 | ~5.6 |
| raakh (bina VO) | 16.5 | 1.4 |
| amma-aaj | 17.9 | ~8.7 |
| thaali (bina VO, SFX 27.2 / 28.9) | 26.6 | ~4.0 |
| 🔊 "छन्न" | 30.6 | 1.4 |
| kuchh | 32.2 | ~3.2 |
| diya / maa-q | 36.0 / 40.4 | ~3.6 / ~0.9 |
| darwaza / rahat (bhaap) / push-in | 41.3 / 43.3 / 45.1 | 2.0 / 1.8 / 1.8 |
| **JS1** | **47.8** | — |
| bhaap | 48.8 | ~3.8 |
| chup pair-ghumaana shot | 54.0 | 2.4 |
| ghuma | 56.6 | ~3.6 |
| ghadi | 61.0 | ~4.4 |
| 2s kuch nahi | 65.4 | 2.0 |
| rahat | 67.6 | ~4.8 |
| naara far / "टिन्न" | 72.8 / 76.2 | — |
| dhaaga2 | 76.6 | ~5.0 |
| naara door + razai / 1.2s | 81.6 / 84.4 | — |
| wide reveal (chautha kona) / pret5 | 85.6 / 87.0 | — / ~2.6 |
| **JS2** | **89.8** | — |
| chhodo | 90.8 | ~2.0 |
| maa-kis2 | 93.6 | ~3.8 |
| papase | 98.0 | 4.0 |
| 2s | 102.0 | — |
| mare | 104.0 | 5.54 |
| paanch (kalash naam, **sub-hit ~112.0**) | 110.3 | 3.06 |
| Lucknow insert (`s6p5-lucknow` 114.0) | 113.8 | ~3.6 |
| pallu / topi | 117.4 | 3.0 |
| 1.5s | 120.4 | — |
| **mare-the (TWIST + text)** | **121.9** | ~5.0 |
| 1.5s | 126.9 | — |
| hosh | 128.4 | 2.46 |
| 1.2s / kursi | 130.86 / 132.1 | — / 3.66 |
| 1.2s / jaane | 135.76 / 137.0 | — / ~5.0 |
| 1.2s / naara room + kafan | 142.0 / 143.2 | — |
| **JS3** (morph) | **144.8** | — |
| `s6p1-papa` | 146.4 | 3.3 |
| raakh hold | 149.7 | 0.7 |
| cta2 | 150.8 | ~3.0 |
| ant | **~155.8 (≈ 2:36)** | — |

**JS gaps:** JS1 → JS2 ≈ 42.0s, aur JS2 → JS3 ≈ 55.0s. Beech mein ~1:52 par kalash wala sub-hit hai. Sirf-awaaz ~0:31.

## Retention checklist
- **Shuruaat:**
  - recap ≤ 6s ✓
  - frame 0 par hook text + asli shot ✓
  - pehli awaaz ≤ 0.3s ✓
  - title ≤ 1.6s, "रात 5/5" + "कंधे 3/4" ✓
- **Pehle 30s:**
  - khatra + niyam ~0:11–0:27 ✓
  - VO kam; raakh aur thaali ke bina-VO beats ✓
  - andhera ✓
  - dead air ≤ 2.2s ✓
- **Ginti:** 11:58 → 12:00, phir jhoothi rahat ✓
- **Jump scares:**
  - JS1 ~0:48 (👁️ saans ki bhaap → 💥)
  - JS2 ~1:30 (🎭 → 👁️ chautha kona → 💥 raakh)
  - JS3 ~2:25 (💥 morph)
  - sirf-awaaz ~0:31, aur kalash par sub-hit ~1:52
  - teeno alag, budget ke andar ✓ (inch-door, upar-se, pakad, pair, parchhaaiyan, aankhen khulna, koi nahi)
- **Twist:**
  - ek hi, seedha vaakya, screen par wahi shabd ≥ 2.5s, 1.5s sannata ✓
  - maut ka backstory yahin ✓
  - "pata kaise nahi chala?" ✓ (har line ke beech ≥ 1.2s)
- **P6 ka twist chhupa** ✓
- **Cliffhanger:** morph par apna jhatka, phir seeti, Papa ki apni awaaz, hoth par raakh. Aankhen nahi khulti ✓
- **Ant:**
  - CTA whisper "आख़िरी भाग…" ✓
  - end card "PART 6 · आख़िरी भाग…" + teaser + theory-war wala comment ✓
  - loop ✓
- **Continuity:**
  - `s6p4-kabse` ✓
  - P4 teaser ka jawab ✓
  - Chutki ka mooh chhupaana → "माँ ने कहा था, तुम्हें मत बताना" ✓
  - `s6p1-papa.wav` ✓
  - `s6p5-mare` P6 ke liye ✓
  - "पुरखे" P6 se pehle ✓
  - saans ki bhaap P6 se pehle bola gaya ✓
  - parchhaai ka zikr nahi ✓
