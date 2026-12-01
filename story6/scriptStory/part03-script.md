# चौथा कंधा — भाग 3/5: "रजिस्टर" · 🔴 रात 3/5 · v2

**Ye P3 ki ek hi saaf script hai (v2, Nov 2026).** `chautha-kandha-story.md` ka purana P3 hissa ab nahi chalega. Lore: `chautha-kandha-story.md` ke "किरदार" aur "गली के नियम".
v2 kyun: user ki maang "Story 1 Part 1 ki tarah". AGENTS.md ka **"Part 1 ka formula"** + **"S1 P1 ki awaaz ka nuskha"**, jitna P3 par lagu ho. S1 ka mechanic (naam ×3 pukarna) copy **nahi** kiya. P1 v2 / P2 v2 jaisi vibe: poori raat/andhera, 3 jump scares, Story 1 jaisa whisper CTA.

> **⚙️ Build se pehle (zaroori):**
> - `story6/scriptStory/part3-voiceover.json` abhi **v1** hai. `timeline:s6p3` chalaane se pehle use is script ke hisaab se **poora dobara likho** (segments, kram, pauses, naye takes, `source`/`reuse` raaste). Purana CTA (`s6p3-cta`, "…फ़ॉलो करो… हॉन्टेड टून्स।") **hata do**; naya CTA sirf `s6p3-cta2` whisper.
> - **Luma naapo (render ke baad, har second):** pehle 30s ≤ ~49 · `GhatNight` + chita (JS1) · register ka panna · `KafanCheek` (**< ~80**) · sindoori roshni wale shots (`FourthShoulder`, `MandirMod`, aakhri bhaagta ladka) · Papa ki aankh ka ECU. Koi bhi > ~80 ho to grade karo.
> - P3 v1 ka render overwrite karne se pehle `-v1` backup.

**Length:** 2:51.9 (timeline; rule 9 ke andar, ≤ 2:55) | 9:16 | 🎧
**Title card:** चौथा कंधा · PART 3 · 🔴 रात 3/5 · pill **कंधे 3/4** (shuruaati ginti)
**Pichhle part ka cliffhanger:** daraar se baans ka sira Manu ke daayein kandhe par, bojh se dabta hai; kaale frame mein Chutki: "भैया… वो तुम्हें बुला रहे हैं।"
**P2 ke end card ka teaser:** "PART 3 में… मुर्दों के रजिस्टर में किसका नाम?" → **is part mein saaf jawab: Manu ka apna naam, upar laal lakeer** (~0:57).
**Takeaway dar:** viewer aaj raat **apne pair chaadar ke andar** karega, dekhega ki pair darwaze ki taraf to nahi, aur band kundi par bhi shak karega.
**Nightmare image (cover):** arthi par lete hue POV, ulti gali, upar teen dhake sir. Aage daayein kone par safed kapdon mein ek ladka, roti hui aankhen, aadha chehra sindoori roshni mein: **Manu khud**. (Alt cover: laalten mein jala hua register, "मनु मिश्रा" par laal lakeer.)
**Ginti on screen:** "कंधे 3/4" (title) → register par ghadi ki tarah "कंधे 3/4" → arthi par viewer Manu ke saath ginta hai **1/4 → 2/4 → 3/4** ("safe": Babu ne kaha tha chauthe kandhe ke bina koi arthi ghat nahi pahunchti) → **4/4** (series mein pehli baar laal aur sthir = ab ye ghat pahunchegi) → mod par phir **3/4**.
**Daav par:** Manu khud.
**Manu ka kadam:** Papa ke mana karne par bhi **raat ko akela ghat jaata hai** ("जानना था… वो अर्थी किसकी है"). Raat ko kundi lagaata hai, aale mein **phone ka camera chupa kar chalu karta hai** (sirf visual; P4 ki footage), aur jaagne ke liye deewar se peeth laga kar baithta hai.
**Jump scares:** JS1 0:50.8 💥 (chita par murda jhatke se uth baithta hai, munshi ki kothri ki taraf) · JS2 1:42.8 💥 (darwaze se ek "राम—", phir pairon par pakad) · JS3 (cliffhanger) 2:39.8 💥 (mod par baans girta hai, arthi ludhakti hai) · sirf-awaaz wala dar 1:40.5 (andar se kundi khulti hai) · 👁️ ~2:10 kafan ke neeche bagal wala chehra (pehle POV shot se kinare par chhupa, sub-hit)
**Voices:** NARRATOR (Manu, janam) · CHUTKI · MAA · PAPA · BABU (Amit ji) · AMMA · PITAR (Viraj) / PITAR3 (Deep Horror, `faa5fe03240642f28593f994a022712c`) naara. *(Purana PITAR2 = Amit ji tha, wahi Babu ki awaaz hai; P3 mein naare ki doosri parat Deep Horror se. Far wala reuse `t6-chant-a` sirf Viraj hai.)*
**Independent review:** pehle review ke saare fixes is script mein hain. Re-review baaki; har category (Dar / Suspense / Intezaar / Thrill / Clarity) ≥ 9 aane par hi build.
**Timeline check par zaroor dekho:** hook ≤ 6.5s aur title gap ≤ 2.2s · khatra (premise line) ≤ 0:35 · JS1 45–60s ke andar (ghat ki chaal ke 1.8s JS1 se pehle rakho, warna JS1 45s se pehle aa jaayega) · JS1→JS2→JS3 har gap ≥ 25s · 2.2s dhadkan aur 4/4 se pehle ke 2s **mat kaato** · total ≤ 2:55.
*(Section headers ke waqt andaze hain; asli waqt neeche "Timeline" table mein.)*

## S1 P1 ka nuskha → P3 mein kaise
| S1 P1 | S6 P3 |
|---|---|
| Pehli awaaz khatre ki | 0.15s par Chutki ki fusfusahat, `ear`: "भैया… वो तुम्हें बुला रहे हैं।" (P2 ka take), Manu ke **darwaze ki taraf phaile pairon** par |
| Hook seedha viewer se, aaj raat ke liye | "आज रात… पैर चादर के अंदर रखना।" + laal pop: "पैर दरवाज़े की तरफ़ हों… तो वो खींच लेते हैं।" |
| Ek hi awaaz ka safar, har baar paas aur zyada bhavuk | **Arthi ka naara**, is raat: `far` (gali ka chhor, baayein; dheema, rasm jaisa, farz) → beech shabd par ruk jaata hai → 2.2s dhadkan → achanak **darwaze par**, `door` (tez, betaab, zid, par lakdi ke peeche dabi hui) → darwaze se **ek poora, bina filter "राम—"** (JS2, sabse zor ka) → arthi par `above`, chehre ke theek upar (dheema, saans bhara, lagbhag **pyaar se**) → 4/4 se pehle patla hota hua → mod par crash ke neeche dab kar fade |
| Asli insaan ki aam, neend bhari awaaz | Manu ghaseeta ja raha hai, aur kuch qadam door **Maa bilkul aam, neend bhari awaaz** mein: "मनु?… इतनी रात को दरवाज़ा किसने खोला? बंद कर दे।" Phir karvat badal kar so jaati hain. Madad itni paas, aur wo kuch dekh hi nahi sakti. |
| Bharosemand buzurg do roop mein; ant mein niyam palat-ta hai | **Amma:** sone se pehle `memory` mein P1 ka niyam ("बेटा… दरवाज़े की तरफ़ पैर करके मत सोना।"), jab viewer dekh raha hai ki Manu ke pair darwaze ki taraf hi hain · arthi ghar se nikalte hi unki khidki ke neeche se guzarti hai (sirf jhalak) · 4/4 par **sirf awaaz**, `whisper-around`, aur niyam **palat jaata hai**: "देखना मत, बेटा… उन्हें तेरी लाश नहीं चाहिए। तेरा कंधा चाहिए।" Manu (aur viewer) samjhe the arthi use **jalaane** le ja rahi hai; asal mein use **uska kandha** chahiye. |
| Sannata hathiyaar | Door ka naara beech shabd par ruk-ta hai, **Maa ki saans chalti rehti hai**, aur **2.2s sirf dhadkan** · arthi par ginti ki rahat ke baad **2s**: naara patla ho kar bujhta hua, upar sirf dhadkan, phir 4/4 *(series mein "sab ek saath chup" dobara nahi)* |
| Music sirf yaad mein | Amma ki yaad ke neeche halka tanpura, Manu ki aankh band hote hi ek dum cut |
| Ginti ka game, "safe" ginti → jhoothi rahat → dhokha | Babu sikhata hai: "चौथे कंधे के बिना… ये अर्थी घाट नहीं पहुँचेगी।" Arthi par Manu ginta hai "एक… दो… तीन" → chautha kona khaali → rahat → 2s → chautha kona jhuk kar uthta hai: **4/4** = ab ye ghat pahunchegi |
| Poora jhatka + twist part ke andar | Register mein apna naam → raat ko ghaseeta jaana → arthi par → bagal mein thanda gaal → **chautha kandha main khud** → mod par wo "main" kandha chhod kar bhaag jaata hai |
| Cliffhanger jo niyam badal de | Amma ki palti hui baat ("लाश नहीं… कंधा") + chautha kandha **mera** tha, aur **maine hi** chhoda |

## 🔒 Lore jo P3 mein todna mana hai (P1 v2, P2 v2, P4, P5 ban chuke hain)
- **Papa P1 se pehle mar chuke hain.** Sirf Manu, Chutki aur Amma unhe dekhte hain. **Maa unhe nahi dekh sakti**, aur na kandhe walon ko. Papa Maa ko kabhi jawab nahi dete. Papa ki saans se bhaap nahi.
- **P3 ka recap `story6/voiceover/part2/fx/s6p2-bulana.wav` reuse karta hai.** Jaisa ka taisa.
- **P4 ka recap** ek naya take hai, iska text: "और मोड़ पर… वो "मैं"… कंधा छोड़कर भाग गया।" P3 ki ye line **reuse `s6p3-bhaaga`, text mat badlo**.
- **P4 ka pehla seen:** bhor mein Manu **Hanuman mandir wale mod par** zameen par pada hai. P4 ka recap shot (`RecapBend`, `ck-p4.tsx`): raat ki gali, mod par sindoori roshni, ek **bhaagta hua ladka** kohre mein. P3 ka aakhri kahani shot isi composition par khatam ho.
- **P4 ki footage (`FootageRoom`, `ck-p4.tsx`) usi raat (raat 3) ki hai.** Camera aale mein, oonchaai se kamra dekhta hai: piche ki deewar par jaali wali khidki, door kone mein Papa ki khaat (andhere mein), beech mein **Maa aur Chutki ki khaat, ek hi razai**, **daayein deewar par darwaza**. Footage mein: Chutki uthti hai → Papa ke pair darwaze ki taraf ghumaati hai → darwaza **sirf ek daraar** kholti hai → daraar mein **teen safed chehre, ek ke upar ek, sthir** → Chutki camera tak aati hai. **Manu footage mein kahin nahi.** Isliye P3 mein:
  - Manu **theek aale ke neeche** deewar se peeth laga kar baithta hai (camera ke frame se bahar), taange **daayein deewar wale darwaze ki taraf**. Ghaseeta bhi isi deewar ke saath-saath jaata hai (footage ke frame se neeche).
  - Darwaza **sirf ek daraar** khulta hai, poora nahi. Daraar mein teen chehre **ek ke upar ek**.
  - Kundi **andar se** khulti hai, par **kaun kholta hai, ye P3 mein na dikhe, na sunaayi de** (end card ka teaser yahi hai). Kundi ki awaaz P4 jaisi (`old-door-lock.mp3`).
  - Sone se pehle razai mein do dhundhle sir (Maa, Chutki) theek hain. **Kundi khulne ke baad Chutki ki taraf ki khaat kabhi frame mein nahi.**
  - Papa ki khaat kone mein, **andhere mein**; unke pair kis taraf hain, saaf na dikhe.
  - Phone aale mein, lens kamre/Papa ke kone ki taraf, chhota laal REC bindu. Narration phone ka zikr **nahi** karta; P4 karta hai.
- **P4 ki line "कल तक पापा बस पलक नहीं झपकाते थे"** P3 ke `s6p3-palak` take par tiki hai (bola hua, ECU ke saath).
- **P5 `ck-p3.tsx` se `GhatNight`, `KafanCheek`, `FourthShoulder`, `MandirMod` import karta hai.** Ye chaaron seen P3 mein rahen, aur in exports ko **mat badlo**. P3 mein jo badalna hai (crop, parchhaai) wo **P3 ke andar wrapper** se karo.
- **Twist bachao:** `KafanCheek` ko P3 mein **crop/zoom** karo taaki **salt-and-pepper moonchh frame se bahar** rahe (sirf band aankh, naak ki dhaar, chandan, barf jaisa gaal). "Doosre Manu" ka **munda sir mod tak parchhaai mein** rahe (`FourthShoulder` par upar se andhera); mod ki sindoori roshni mein bhaagte hue hi dikhe.
- P5 ka `RegisterTruth` P3 ke register panne ko saaf karke dikhata hai ("मृतक: अरविंद मिश्रा", Manu ka naam **"मुखाग्नि"** khaane mein). Isliye P3 ka panna: upar ka hissa jala hua, column ke naam padhne mein nahi aate, "मनु मिश्रा" par laal lakeer.
- **Dinon ki ginti:** Babu "**तीन** दिन पहले" (badalna mana).
- Pitar: chehre dhake, sthir, **kabhi tez nahi** (jhukna dheere, pakad achanak par ghaseetna dheema, chautha kona dheere).
- Kapde: Manu ki ooni topi, Maa ka pallu sir par (sote waqt bhi), safed saadi kabhi nahi.
- **Repetition budget (mat chalao):** pitar ka sir mudna · darwaze ka dhakka/dhadaam · kutton ka chup hona · "maine pair/khaat ghumaai, phir bhi ulte" · **"sab ek saath chup"** (P1 + P2) · P1 ka 🤫 "bina awaaz, phir sub-hit" wala jhatka · **koi cheez camera ki taraf jhapatna** (P2 ka kafan + baans).
- P2 v2 ke tricks dobara nahi: kafan ka gattha girna, kafan ka camera par jhoolna, bachche ke pair, khaat tak chhote nange qadam, baans ka chhitakna, baans ka kandhe par dabna.
- **Kaan ke paas ki trick P3 mein sirf ek:** Amma ka `whisper-around`. Pitar ka "कंधा…" whisper P3 mein nahi.
- **"वो… मैं था" ko S1 ka "narrator hi bhoot" na samjha jaaye:** POV mein Manu ki **apni saans ki bhaap** dikhe, kafan ke neeche uska **garam** gaal thande gaal ke saath, aur Amma kehti hain "तेरी **लाश** नहीं चाहिए" (wo zinda hai). "Doosra Manu" us din ka Manu hai, bhoot nahi.

---

## RECAP + HOOK text frame 0 se (0:00 – ~0:10)
🖼️ **Frame 0 (flash-forward, isi raat ka):** andhera kamra, zameen ke paas se POV: Manu ki apni **taange aur peele-se nange pair, seedhe darwaze ki taraf**, darwaze ke neeche se **saaf dikhti garam roshni ki lakeer** (`DragPOV`, slide 0). Kaali screen nahi: pair aur roshni pehli nazar mein padhe jaayen. **"पिछले भाग में…" pill nahi** (shot aage ka hai, pichhle part ka nahi).
🅰️ Frame 0 se (`top` ~420, ≥ 90px): **आज रात… पैर चादर के अंदर रखना** (safed) · laal pop: **पैर दरवाज़े की तरफ़ हों… तो वो खींच लेते हैं।**
- **CHUTKI** (`ear`, reuse `s6p3-recap` = P2 ka `s6p2-bulana.wav`, **0.15s**, khatre ki pehli awaaz): भैया… वो तुम्हें बुला रहे हैं।
- **NARRATOR** (naya `s6p3-hook2`, `ear`, seedha viewer se, dheemi, thandi, ~5.6s): आज रात… पैर चादर के अंदर रखना। उस रात मेरे पैर… किसी ने दरवाज़े तक खींचे थे।
*(Hook captions hidden. Hook ~0:04.0–0:09.6.)*

## TITLE (≤ 1.6s, ~0:09.8)
🅰️ **चौथा कंधा** · PART 3 · 🔴 रात 3/5 · pill **कंधे 3/4** · 🔊 sub-boom + baans ki "चर्र"

## भोर — कंधा (≈ 0:11.7 – 0:39.5)
🖼️ **Bhor**, neeli dhundhli roshni (P2 v2 ki thaali jaisa grade, luma ≤ ~35). Manu darwaze se peeth lagaaye hi so gaya tha. Aankh khulti hai, wo apna **daayan kandha** pakadta hai, jhuka hua. Saans se bhaap.
- **NARRATOR** (reuse `s6p3-kandha`, 5.7s): सुबह तक मेरा दायाँ कंधा… ऐसे भारी था, जैसे रात भर किसी ने उस पर कुछ रखे रखा हो।
- **NARRATOR** (naya `s6p3-premise`, dheemi, dabi hui, ~4.4s): तीन कंधों वाली वो अर्थी… हर रात आती थी। उसे चौथा कंधा चाहिए था।
🖼️ **1s insert:** kohre wali gali mein arthi, teen dhake kandhe wale, **chautha kona khaali**, us taraf ka baans zameen par ghisatta hua. 🅰️ pill **कंधे 3/4** (chautha kona halka laal).
*(Khatra ~0:20 ✓. P2 na dekhne wala bhi samajh jaaye.)*
🖼️ Chutki chataai par baithi, chup, apna kandha pakde. Kurta kandhe se khiskta hai: **chhote kandhe par baans ka laal-neela nishaan**. Dheema push-in.
- **CHUTKI** (`room`, reuse `s6p3-chutki`, bina upar dekhe, sapaat, bahut shaant, 3.6s): भैया… उन्हें कंधा चाहिए।
🖼️ Maa (pallu sir par, **geele baal**) Manu ke paas jhukti hai, aawaz dabi hui.
- **MAA** (naya `s6p3-maa2`, `close`, thaki, naram, kuch chhupaati hui, ~3.5s): घाट चलेगा मेरे साथ?… तेरा होना ज़रूरी है।
🖼️ Manu jawab nahi deta. Maa ruk kar chali jaati hain.
🖼️ Khidki ke paas Papa, peeth Manu ki taraf. Jaali par **kauve**, ek-ek kar ke baithte hain, sab **sirf Papa ko** ghoorte hain.
- **PAPA** (`close`, reuse `s6p3-papa`, bina mude, dheemi, sapaat, sab jaanne wali, 5.2s): घाट मत जाया कर, मनु। वहाँ… तेरा कंधा दुखता है ना?
🖼️ Papa ka sir thoda sa mudta hai (sirf profile). **ECU: Papa ki aankh, khuli. Palak nahi jhapakti.** Putli **raakh jaisi dhoosar**, usme kauve ki parchhaai. Roshni **bhor ki neeli** (shaam ki naarangi nahi). Shot is line bhar tikta hai.
- **NARRATOR** (naya `s6p3-palak`, fusfusa ke, ~2.6s): और वो… पलक नहीं झपका रहे थे।
- **NARRATOR** (reuse `s6p3-bataya`, thandi samajh, 3.6s): कंधे के दर्द के बारे में… मैंने पापा को कभी बताया ही नहीं था।
🔊 Iske neeche door gali mein ek baar baans ki **"चर्र"**.

## घाट — ⚡ JS1 · 💥 (≈ 0:40.3 – 0:50)
🖼️ **Raat.** Manikarnika: dahakti chitaayein, lakdi ke dher, hawa mein **barf ki tarah girti raakh**. Manu ooni topi mein, akela, chitaon ke beech chalta hai. Ghat ke kinaare, door, ek **chhoti lakdi ki kothri mein laalten** jal rahi hai (register wale munshi ki). *(Rasmein izzat se. Aag ki naarangi roshni, chehre aur aasmaan andhere mein; luma ≤ ~60.)*
- **NARRATOR** (reuse `s6p3-ghat`, thaana hua, dara hua, 4.1s): उस रात मैं अकेला घाट गया। जानना था… वो अर्थी किसकी है।
🖼️ **Taiyaari (1.8s):** ghat ka shor (lakdi ki chatak, door ki bheed) **dab jaata hai** (low-pass + volume girna). Dheema push-in ek chita par: lapton ke beech safed kapde mein lipta shareer, **profile mein**.
🖼️ **Jhatka (~0:46):** lipta murda **jhatke se seedha uth baithta hai**, aur uska dhaka sir **munshi ki roshan kothri ki taraf** ghooma hota hai, jaise wahan dekh raha ho. *(Camera ki taraf koi jhapat nahi; frame ke paar, kothri ki taraf.)*
🔊 chita ki **"फट्"** + lakdi ki chatak + `hard-horror-hit` + shake + 0.2s naarangi-safed flash (peak 0.45) → **kaan mein seeti**
- **NARRATOR** (reuse `s6p3-murda`, sakte mein, fusfusa ke, 2.9s): एक चिता पर… मुर्दा अचानक उठकर बैठ गया।
🖼️ Paas khada ghat ka aadmi **bina chaunke** baans se use waapas lita deta hai. Manu ki nazar wahin jaati hai jahan murda dekh raha tha: **laalten wali kothri**. Wo udhar chal padta hai.

## रजिस्टर (≈ 0:51.4 – 1:16) — P2 ke teaser ka jawab
🖼️ Lakdi ki kothri. Laalten. Boodha munshi, mota register. Manu darwaze par aata hai… munshi ki **kalam ruk jaati hai**. Wo Manu ko **sir se pair tak** dekhta hai, jaise pehchaanta ho. Manu kuch poochhta nahi; munshi khud bolta hai.
- **BABU** (`room`, reuse `s6p3-babu1`, dheemi, chaukanni, 3.9s): तीन दिन पहले की एक एंट्री… अधूरी है।
🅰️ Pill (ghadi ki tarah): **कंधे 3/4**
🖼️ Panna. Upar ka hissa **jala hua**, column ke naam padhne mein nahi aate. Pehla naam **ghee aur raakh ke daag** se mita hua. Aage likha hai **मनु मिश्रा**, upar **laal syaahi ki kati hui lakeer**. Dheema push-in naam par, **1.5s hold**. *(Kagaz feeka-peela, sirf laalten; luma ≤ ~70.)*
- **NARRATOR** (reuse `s6p3-naam`, saans rok kar, 4.4s): मुर्दों के रजिस्टर में… मेरा नाम था। और उस पर… लाल लकीर।
- **BABU** (`room`, reuse `s6p3-babu2`, 4.4s): इस एंट्री की अर्थी… अभी घाट नहीं पहुँची।
- **BABU** (naya `s6p3-babu4`, `room`, dheemi, bhaari, ~4.0s): चौथे कंधे के बिना… ये अर्थी घाट नहीं पहुँचेगी।
*(Sirf **isi** arthi ki baat. Papa ka shareer din 0 par bina Manu ke kandhe ke jal chuka hai; ye niyam har arthi ka nahi.)*
- **BABU** (`room`, reuse `s6p3-babu3` = trailer ka `t6-babu.wav`, 5.3s): ये एंट्री… वही पूरी करेगा, जिसका नाम कटा है।
🖼️ Munshi chup, Manu ko dekhta rehta hai. **Laalten bujh jaati hai** → kaala (0.8s). *(Misdirect: Manu aur viewer samjhte hain "Manu ko marna hoga". Asli matlab P5 mein: "मुखाग्नि" ka khaana.)*

## रात — जागना (≈ 1:17 – 1:28)
🖼️ Ghar. Kamra, laalten dheemi. Layout P4 ki footage jaisa: piche jaali wali khidki, door kone mein Papa ki khaat (andhere mein), beech mein Maa-Chutki ki khaat aur ek razai (do dhundhle sir), **daayein deewar par darwaza**.
🖼️ Manu **kundi lagaata hai** (🔊 "खट", yaad rakhne layak). Deewar ke **aale mein phone tikata hai**, lens kamre ki taraf, chhota laal REC bindu (sirf visual). Phir **theek aale ke neeche** deewar se peeth laga kar zameen par baithta hai (camera ke frame se bahar).
- **NARRATOR** (reuse `s6p3-neend`, thaka hua, neend se ladta hua, 4.8s): मैंने तय किया था… सोऊँगा नहीं। पर तीन रातों की नींद… एक साथ आई।
🖼️ Neend mein wo **deewar ke saath-saath sarak kar let jaata hai**, aale ke neeche hi, **pair daayein deewar wale darwaze ki taraf.** *(Viewer dekhe, Manu nahi.)* Camera neeche, uske pairon ke peeche se: pair foreground mein, unke aage **band darwaza**, neeche se roshni ki lakeer *(frame 0 wala shot)*.
- **AMMA** (`memory`, naya process `s6p3-amma-yaad` = P1 ka dry `s6p1-amma1.mp3`, garam, purani, door se; neeche halka tanpura, ~5.2s): बेटा… दरवाज़े की तरफ़ पैर करके मत सोना।
🖼️ Manu ki aankh band → **kaala**. 🔊 Tanpura **ek dum cut**.

## सन्नाटा → कुंडी (≈ 1:28 – 1:36) — sirf-awaaz wala dar
🔊 Kaale frame mein **Maa ki dheemi saans** chalti rehti hai (poore seen mein).
🔊 Bahut door baayein, gali ke us chhor se naara, dheema, rasm jaisa: **"राम… नाम… सत्य है… राम… ना—"** (`far`, reuse `t6-chant-a`) … aur **beech shabd par ruk jaata hai**. (~2.0s)
🔊 **2.2s sirf dhadkan** (neeche Maa ki saans, bahut halki).
🔊 Achanak **darwaze par**, tez, betaab, zid se, par lakdi ke peeche **dabi hui**: **"राम नाम सत्य है! राम नाम सत्य है!"** (naya `s6p3-chant-jaldi`, `door`, ~2.0s; JS2 wale bina-filter "राम—" se **saaf dheemi**, taaki JS2 ka jhatka bacha rahe) … aur ruk jaata hai.
🔊 **"खट।"** Wahi kundi. **Andar se** khulti hai. Darwaze ki chhoti si **"चर्र"**, sirf ek daraar bhar, aur thandi hawa ki saans. *(Kaun khol raha hai, na dikhe, na sunaayi de. Koi qadam nahi.)* 0.6s kuch nahi, sirf Maa ki saans.

## ⚡ JS2 · 💥 apni awaaz ke saath (≈ 1:36)
🖼️ **Aankh khulti hai:** POV zameen ke paas, uske apne pair… aur unke aage darwaza **ek daraar khula**, kohre ki roshni, aur daraar mein **teen safed dhake chehre, ek ke upar ek**, bilkul sthir (P4 ki footage jaisa).
🔊 **Jhatka:** daraar se **ek hi, poori awaaz mein, bina filter "राम—"** (source `s6p3-chant-jaldi` ka pehla shabd, `room`, paas aur zor se) → **ek dum cut** (sirf naara band; Maa ki saans halki si rehti hai) → 0.3s → **uske takhne pakde jaate hain**: pair ek jhatke mein ek haath darwaze ki taraf (camera jhatke se aage) + `hard-horror-hit` + sub-hit + shake + 0.2s safed flash (peak 0.35) → **kaan mein seeti** → phir **dheemi** ghisaai **"घिस्स… घिस्स…"** *(pakad achanak, ghaseetna dheema: pitar kabhi tez nahi. Koi haath nahi dikhta.)*
- **NARRATOR** (reuse `s6p3-ghaseet`, jamaa hua, chhoti saansen, 6.4s): आँख खुली… तो कोई मेरे पैर… धीरे-धीरे दरवाज़े की तरफ़ घसीट रहा था। और मैं हिल नहीं पा रहा था।
🖼️ Deewar ke saath-saath ghaseeta jaata Manu; kuch qadam door Maa ki khaat ka kinara aur razai (sirf Maa ki taraf).
- **MAA** (naya `s6p3-maa-kaun`, `room`, **bilkul aam, neend bhari, thand se thodi chidchidi, dar bilkul nahi**, aankhen band, ~4.5s): मनु?… इतनी रात को दरवाज़ा किसने खोला? बंद कर दे।
🖼️ Manu ka munh khulta hai… **koi awaaz nahi nikalti**. Maa razai kheench kar **karvat badal leti hain**. 🔊 razai ki sarsarahat. *(Maa kandhe walon ko dekh hi nahi sakti.)*
- **NARRATOR** (naya `s6p3-kundi`, kaanpti fusfusahat, ~2.8s): कुंडी… मैंने अंदर से लगाई थी।

## अर्थी पर (≈ 1:52 – 2:08)
🖼️ Teen dhake chehre Manu par **dheere se jhukte hain** (`LeanOver`), use uthaate hain.
🔊 Naara ab **theek upar**, chehre ke paas: dheema, saans bhara, lagbhag **pyaar se** (reuse `s6p3-chant-a` + naya `s6p3-chant-b2`, `above`, + naya paas wala layer `s6p3-chant-paas`). *(Kandhe wale purkhe hain, bhookhe nahi.)*
🖼️ **POV:** arthi par lete hue. Patla kafan chehre par, **uski apni saans ki bhaap** kafan ke andar. Gali **ulti** guzarti hui: jhuki balconies, beech mein taare, girti raakh, genda ki pankhudiyan. *(👁️ Pehle hi shot se frame ke daayein kinare par kafan ke neeche **ek doosre chehre ka ubhaar** dikhta rahe. Narration abhi nahi bolta.)*
🖼️ Ghar se nikalte hi, ulti gali mein upar se **makaan no. 4 ki khidki** guzarti hai: chalk ki lakeeron wali chaukhat, laalten, Amma ki aadhi roshan parchhaai neeche jhukti hui (~1s jhalak, koi awaaz nahi). Pill abhi **कंधे 3/4**. *(Ye jhalak sirf yahin. 4/4 par khidki nahi dikhegi: P5 mein Amma "…चार।" ginti hain aur 40 saal mein pehli baar khidki band karti hain.)*
- **NARRATOR** (reuse `s6p3-arthi`, lete hue, fusfusa ke, 7.1s): मैं अर्थी पर था। गली ऊपर से गुज़र रही थी… उल्टी। और राम नाम सत्य है… मेरे ऊपर से बोला जा रहा था।
🖼️ **👁️ Reveal (~2:02):** kafan hawa se chipakta hai, Manu ke **garam** gaal se sata **ek aur gaal**, barf jaisa. Sirf **ek band aankh**, naak ki dhaar, maathe par chandan ki lakeer. **P3 mein `KafanCheek` crop/zoom:** naak ke neeche ka hissa (moonchh) frame se bahar. Dheema zoom-in, **1–1.5s hold**, baaki POV se thoda roshan (par luma < ~80). 🔊 **sub-hit** + thandi drone (koi flash nahi).
- **NARRATOR** (reuse `s6p3-bagal`, saans rokte hue, 6.2s): और कफ़न के नीचे… मैं अकेला नहीं था। कोई मेरे बगल में लेटा था। उसका गाल… बर्फ़ जैसा ठंडा।

## गिनती → झूठी राहत (≈ 2:09 – 2:17)
🖼️ Manu aankhen ghuma kar kandhe ginta hai: har ginti par ek dhaka sir laalten ki roshni mein aata hai (sir **mudte nahi**, bas dikhte hain).
- **NARRATOR** (naya `s6p3-ginti`, dabi fusfusahat, har ginti par ruk kar; aakhir mein kaanpti rahat ki saans, ~6.5s): मैंने कंधे गिने… एक… दो… तीन। चौथा कोना ख़ाली था… तो ये घाट नहीं पहुँचेगी।
🅰️ Pill har ginti par: **कंधे 1/4 → 2/4 → 3/4** (viewer saath ginta hai). "3/4" par chautha kona halka laal, khaali.
*(Rahat Babu ke niyam par tiki hai: "चौथे कंधे के बिना… ये अर्थी घाट नहीं पहुँचेगी।")*
🔇 **2s:** naara **dheema aur patla** hota jaata hai (ek awaaz, door jaati hui, lagbhag bujhti), upar sirf dhadkan. *(Rukta nahi.)*

## चौथा कंधा (≈ 2:17 – 2:28) — dhokha, aur niyam palat-ta hai
🖼️ Aage daayein ka kona **dheere se neeche jhukta hai… phir upar uthta hai**. Arthi **seedhi** ho jaati hai. 🔊 baans ki ek bhaari "चर्र", naara phir bhar jaata hai, ab **qadam tez** (ghat ki taraf).
🅰️ Pill: **कंधे 4/4** (laal, **sthir**: series mein pehli baar "4" tikta hai = ab ye ghat pahunchegi)
🔊 Naare ke neeche ek **ladke ki sisakiyan** (shabd nahi).
- **AMMA** (naya `s6p3-amma-palat`, `whisper-around`, **sirf awaaz, koi khidki ka shot nahi**, sir ke chaaron taraf ghoomti, bahut dheemi, dukhi, ~6.2s): देखना मत, बेटा… उन्हें तेरी लाश नहीं चाहिए। तेरा कंधा चाहिए।
🖼️ Is beech POV par sirf ulti gali, kafan aur upar ke teen dhake sir.
*(Niyam palat-ta hai: arthi Manu ko jalaane nahi le ja rahi; use **Manu ka kandha** chahiye. P5 ka ant isi par tikta hai: Manu kandha deta hai, tab arthi ghat pahunchti hai. Bola gaya: Chutki (P3) + Amma (P3), phir P4 mein Chutki "अगर तुमने कंधा नहीं दिया…".)*
🖼️ Manu fir bhi sir ghumaata hai. **Aage daayein, chautha kandha:** safed kapdon mein ek ladka, baans uske kandhe par, rota hua. Sir ka upar ka hissa **andhere mein** (`FourthShoulder`, upar se parchhaai). Wo chehra laalten ki taraf modta hai: **Manu khud**. *(Koi hit nahi. Sirf sub-drone aur sisaki. Asli jhatka ~2s baad.)*
- **NARRATOR** (reuse `s6p3-main`, kaanpti, toot-ti fusfusahat, 3.5s): इस बार चौथा कंधा भी कोई दे रहा था। वो… मैं था।

## ⚡ CLIFFHANGER · JS3 · 💥 (≈ 2:28 – 2:37)
🖼️ Gali ka mod: chhota **Hanuman ji ka mandir**, sindoori (`MandirMod`). "Doosre Manu" ka kandha **kaanpne lagta hai**, sisakiyan tez. ~1.8s, **koi narration nahi**.
🖼️ **Jhatka (~2:30):** wo baans ke neeche se nikal jaata hai. Chautha kona **gir jaata hai**, arthi ek taraf jhukti hai, POV **ludhakta** hai, zameen tezi se paas aati hai.
🅰️ Pill: **कंधे 3/4** (4 gir jaata hai)
🔊 `hard-horror-hit` + lakdi ki "कड़क" + zameen ki "धप्प" + shake + 0.2s laal flash (peak 0.45). Naara **crash ke neeche dab jaata hai**, aur arthi jhukte-jhukte door hota hua fade (beech shabd par kat-ta nahi).
🖼️ **Uske baad (rule 14, step 3):** frame zameen par **tircha** ruk-ta hai, aadha lens kafan se dhaka. 🔊 **kaan mein seeti** (~1.4s). Kafan sarakta hai, frame seedha hota hai: raat ki gali, mod par **sindoori roshni**, aur ek **ladka gali mein bhaag raha hai**, kohre mein ghulta hua; mod ki roshni mein uska **munda sir** ek pal ke liye chamakta hai (**P4 ke `RecapBend` jaisi composition**). 🔊 uske nange pairon ki door hoti thap-thap.
- **NARRATOR** (reuse `s6p3-bhaaga`, kaanpti tez fusfusahat; **P4 ka recap yahi text hai, mat badlo**, 3.2s): और मोड़ पर… वो "मैं"… कंधा छोड़कर भाग गया।
*(Ant "hit → black" par nahi (P1), "dabav → black + fusfusahat" par nahi (P2): girne ke baad seeti, aur **khuli aankh se bhaagta hua "main"**.)*

## CTA + END CARD
- **NARRATOR** (naya `s6p3-cta2`, `emotion: "whisper"`, Story 1 jaisa, ~3.4s): भाग 4… ठीक यहीं से शुरू होगा। फ़ॉलो कर लो।
🅰️ End card: अगर अर्थी पर मैं था… तो भागने वाला कौन था? · कमेंट करो 👇 · 🔴 रात 3/5 · **PART 4 में…** (bada laal) **कुंडी अंदर से किसने खोली?** · @hauntedtoons.horror · [ FOLLOW करो · ताकि PART 4 मिस न हो ]
*(Teaser ka jawab P4 sach mein deta hai: P4 ki chhupi footage mein **Chutki uth kar darwaza ek daraar kholti hai** aur bahar fusfusaati hai "आ जाओ। पापा सो गए हैं।")*
🖼️ **Loop seam:** aakhri 0.6s mein frame 0 wala shot (darwaze ki taraf phaile pair, neeche roshni ki lakeer), laal pop line ke bina, aur frame 0 ki ambience (Maa ki dheemi saans + halki hawa). CTA tail ≤ 2.0s.

## Pinned comment
```
कुंडी अंदर से लगी थी… तो खोली किसने? 🚪
मनु ने पापा को कंधे के दर्द के बारे में कभी नहीं बताया था… फिर पापा को कैसे पता? 🤔
उन्हें मनु का ही कंधा क्यों चाहिए? 🔴
```

## Post caption (Instagram)
```
आज रात… पैर चादर के अंदर रखना 🕯️ | Hindi Horror Story
चौथा कंधा | भाग 3/5 · रजिस्टर 🎧 हेडफ़ोन लगाकर देखें

मणिकर्णिका के मुर्दों वाले रजिस्टर में… मेरा नाम था। ऊपर लाल लकीर।
और उसी रात… किसी ने मेरे पैर पकड़कर दरवाज़े तक खींचे।

भाग 4… ठीक यहीं से। Follow करो ताकि मिस न हो 🔔
👇 कमेंट करो: अगर अर्थी पर मैं था… तो भागने वाला कौन था?

Hindi horror story · bhoot ki kahani · Banaras horror story · Manikarnika · arthi · darawni kahani

#hindihorror #horrorstory #bhootkikahani #horrorreels #chauthakandha
```

## Clues (narration kabhi inki taraf ishara nahi karta)
- Papa ko kandhe ke dard ka pata → paanch din pehle wo usi kandhe par the (P5).
- Papa palak nahi jhapakte, aankhen raakh jaisi, kauve unhe ghoorte → pret banna shuru (P4).
- Maa: "तेरा होना ज़रूरी है" + geele baal (sirf dikhte hain) → bete ka hona zaroori (mukhagni), "मंदिर" asal mein ghat (P4/P5).
- Chita ka murda munshi ki kothri ki taraf dekhta hai, munshi Manu ko pehchaanta hai aur bina poochhe entry bata deta hai → Manu teen din pehle wahan tha (P5).
- Register ka jala hissa → "मृतक: अरविंद मिश्रा", Manu "मुखाग्नि" khaane mein (P5 `RegisterTruth`).
- Kundi andar se khuli, Maa ne nahi kholi → Chutki (P4 footage).
- Aale mein REC bindu → P4 ki footage.
- Kafan ke neeche bagal wala thanda gaal, chandan → Papa (P5: "उस रात अर्थी पर मेरे बगल में… यही लेटे थे")
- 4/4 sirf "doosre Manu" ke kandhe se tika → bete ka kandha (P5). P2 mein Chutki ke kandhe se kabhi nahi tika tha.
- Amma: "तेरा कंधा चाहिए" + bhaagte ladke ka munda sir → P5 ka mundan aur "चौथा कंधा मेरा था"

## Recording ka hisaab
**Naye takes:**
| id | voice | fx | text |
|---|---|---|---|
| s6p3-hook2 | NARRATOR | `ear` (seedha viewer se, dheemi, thandi) | आज रात… पैर चादर के अंदर रखना। उस रात मेरे पैर… किसी ने दरवाज़े तक खींचे थे। |
| s6p3-premise | NARRATOR | narrator (dheemi, dabi hui) | तीन कंधों वाली वो अर्थी… हर रात आती थी। उसे चौथा कंधा चाहिए था। |
| s6p3-palak | NARRATOR | narrator (fusfusa ke) | और वो… पलक नहीं झपका रहे थे। |
| s6p3-maa2 | MAA | `close` (thaki, naram, kuch chhupaati hui) | घाट चलेगा मेरे साथ?… तेरा होना ज़रूरी है। |
| s6p3-babu4 | BABU | `room` (dheemi, bhaari) | चौथे कंधे के बिना… ये अर्थी घाट नहीं पहुँचेगी। |
| s6p3-chant-jaldi | PITAR | `door` (tez, betaab, zid, 2 baar; JS2 ke "राम—" se dheemi) | राम नाम सत्य है! राम नाम सत्य है! |
| s6p3-maa-kaun | MAA | `room` (bilkul aam, neend bhari, thodi chidchidi, dar nahi) | मनु?… इतनी रात को दरवाज़ा किसने खोला? बंद कर दे। |
| s6p3-kundi | NARRATOR | narrator (kaanpti fusfusahat) | कुंडी… मैंने अंदर से लगाई थी। |
| s6p3-chant-b2 | PITAR3 | `above` (dheema, bhaari, ek-sur; purane Amit ji wale `s6p3-chant-b` ki jagah) | राम… नाम… सत्य है… राम… नाम… सत्य है… राम… नाम… सत्य है… |
| s6p3-chant-paas | PITAR | `above` (bahut paas, dheema, saans bhara, lagbhag pyaar se; chant-a/b2 ke upar layer) | राम… नाम… सत्य है… |
| s6p3-ginti | NARRATOR | narrator (dabi fusfusahat, ginti par ruk kar, ant mein rahat) | मैंने कंधे गिने… एक… दो… तीन। चौथा कोना ख़ाली था… तो ये घाट नहीं पहुँचेगी। |
| s6p3-amma-palat | AMMA (`3f2fd929173049bc95de9b3ef49e4f23`, speed 0.88, P1 wali) | `whisper-around` (bahut dheemi, dukhi) | देखना मत, बेटा… उन्हें तेरी लाश नहीं चाहिए। तेरा कंधा चाहिए। |
| s6p3-cta2 | NARRATOR | narrator, `emotion: "whisper"` | भाग 4… ठीक यहीं से शुरू होगा। फ़ॉलो कर लो। |

**Naye process (dobara record nahi):**
| id | source | fx | text |
|---|---|---|---|
| s6p3-amma-yaad | `story6/voiceover/part1/s6p1-amma1.mp3` ki copy | `memory` (+ halka tanpura bed) | बेटा… दरवाज़े की तरफ़ पैर करके मत सोना। |
| s6p3-chant-far | reuse `story6/voiceover/ig-story/fx/t6-chant-a.wav`, `af` se "ना—" par kaato | `far` | राम… नाम… सत्य है… राम… ना— |
| s6p3-ram | `source: s6p3-chant-jaldi`, `af` se sirf pehla "राम" | `room` (paas, zor se) | राम— |
| sisaki | library ka ladke ka sob (Manu ki awaaz nahi, taaki S1 ke "narrator ki awaaz" twist ki yaad na aaye) | `outdoor` (aage daayein) | (sisakiyan) |

**Purane takes reuse (jaise ke taise):** recap (= `s6p2-bulana.wav`), kandha, chutki, papa, bataya, ghat, murda, babu1, naam, babu2, babu3 (= `t6-babu.wav`), neend, ghaseet, arthi, chant-a/b (`above`), bagal, main, **bhaaga** (P4 ka recap text).

**P3 v1 ke jo takes ab nahi chalte (files rehne do):** `s6p3-hook`, `s6p3-nishaan` (ab sirf visual), `s6p3-maa` (naya chhota `s6p3-maa2`), `s6p3-chant-b` (Amit ji; ab `s6p3-chant-b2`), `s6p3-nahi`, `s6p3-shaam`, `s6p3-babuji`, `s6p3-mujhe`, `s6p3-kandhaW`, `s6p3-cta`.

**Kaatne layak (agar timeline ~2:45 se upar jaaye, isi kram mein):** (1) bhor ke pauses (kandha → premise → Chutki → Papa) · (2) ghat ki chaal ke shots (par JS1 45s ke baad hi rahe) · (3) register ke beech ke pauses. **Mat kaato:** 2.2s dhadkan, 4/4 se pehle ke 2s, seeti, 4/4 ka beat.

**Code:** P5 `src/lib/ck-p3.tsx` se `GhatNight`, `KafanCheek`, `FourthShoulder`, `MandirMod` import karta hai: in exports ko **mat badlo**. P3 ke badlaav (`KafanCheek` ka crop jisme moonchh bahar ho, `FourthShoulder` par sir ke upar parchhaai, JS1 mein kothri ki taraf ghooma murda, P4 ki footage jaisa kamra, aale ke neeche Manu, ek daraar wala darwaza aur teen chehre, Maa ki karvat, ginti wale sir, Amma ki khidki ulti gali mein, tircha frame jo `RecapBend` jaisa seedha hota hai) **naye file** (jaise `src/lib/ck-p3v2.tsx`) mein ya wrapper se. Purane P3 components (`DawnDoor`, `ChutkiMark`, `PapaEyes`, `CrowsJaali`, `PyreSit`, `BabuRoom`, `DragPOV`, `LeanOver`, `ArthiPOV`, `FallPOV`) reuse kar sakte ho. `story6/voiceover/part3/fx` pehle se `tools/sync-public.mjs` ki SOURCES mein hai.

## Timeline (asli, `src/generated/S6P3.json`)
| Beat | Shuru (s) |
|---|---|
| recap / hook2 / title | 0.15 / 3.94 / 9.27 |
| kandha / premise (khatra) / chutki / maa2 | 11.12 / 17.26 / 22.68 / 26.44 |
| papa / palak / bataya | 31.51 / 37.20 / 40.69 |
| ghat / **JS1** / murda | 45.02 / **50.80** / 51.90 |
| babu1 / naam ("मेरा नाम था" 62.2) / babu2 / babu4 / babu3 | 56.02 / 60.41 / 65.47 / 69.52 / 74.07 |
| neend / amma-yaad | 80.46 / 85.70 |
| door ka naara / dhadkan / darwaze par naara / kundi "खट" | 90.87 / 93.50 / 95.70 / 100.48 |
| "राम—" / **JS2** (pakad) / ghaseet / maa-kaun / kundi | 101.93 / **102.82** / 103.42 / 110.49 / 117.07 |
| arthi / **👁️ gaal** (bagal) / ginti | 121.76 / **129.68** / 136.70 |
| patla naara (2s) → **4/4** / amma-palat / main | 143.84 → **145.9** / 147.04 / 154.19 |
| mod / **JS3** (girna) / bhaaga / end card / cta2 / ant | 158.02 / **159.82** / 162.32 / 166.34 / 166.69 / **171.87 (2:51.9)** |
JS gaps: JS1→JS2 = 52.0s · JS2→JS3 = 57.0s (beech mein 👁️ gaal ~2:10 aur 4/4 ~2:26 ke beats).

## Retention checklist
- Recap ≤ 6s (3.5s) ✓ · hook text frame 0 se, `top` ~420 ✓ · pehli awaaz 0.15s, khatre ki ✓ · hook captions hidden ✓ · title ≤ 1.6s, "रात 3/5" + "कंधे 3/4" ✓
- Premise + khatra ~0:18–0:26 ✓ · koi backstory nahi ✓ · pehle 30s andhere (bhor neela, dark grade) ✓ · gap ≤ 2.2s ✓ · har ≤ 10s tension beat ✓
- Ginti part ke andar khelti hai, "safe" niyam pehle sikhaaya (Babu) ✓ · 3/4 → 1/4, 2/4, 3/4 (rahat) → **4/4** (dhokha) → 3/4 ✓
- JS1 ~0:46 💥 (kahani se juda: munshi ki kothri) → JS2 ~1:36 💥 (apni awaaz: "राम—", pakad) → JS3 ~2:30 💥 (girna + seeti) ✓ · sirf-awaaz (kundi) + 👁️ (gaal, pehle se kinare par) ✓ · koi cheez camera par nahi jhapat-ti ✓
- S1 nuskha: naare ka safar far (farz) → door (betaab, dabi) → "राम—" (bina filter) → above (pyaar se) ✓ · Maa ki aam neend bhari awaaz ✓ · Amma `memory` → `whisper-around` jisme niyam palat-ta hai ✓ · 2.2s dhadkan (Maa ki saans chalti rehti hai) ✓ · music sirf yaad mein ✓ · jhoothi rahat (3/4) sabse bade jhatke se pehle ✓
- Twist P3 ke andar (chautha kandha main khud) ✓ · "narrator hi bhoot" wali galatfehmi se bachav (bhaap, garam gaal, "लाश नहीं") ✓ · cliffhanger ka apna jhatka + seeti, "hit → black" nahi ✓ · khula sawaal (bhaagne wala kaun?) ✓
- CTA whisper ✓ · end card teaser "कुंडी अंदर से किसने खोली?" (P4 footage jawab deta hai) ✓ · loop ✓
- Continuity: P2 ka `s6p2-bulana.wav` recap ✓ · P2 teaser ka jawab ✓ · P4 recap text = `s6p3-bhaaga` ✓ · P4 ka pehla seen (mod, `RecapBend`) ✓ · P4 `FootageRoom` (aale ke neeche Manu, ek daraar, teen chehre ek ke upar ek, Chutki kundi ke baad frame se bahar, Papa ke pair saaf nahi, REC bindu) ✓ · P4 "palak" (`s6p3-palak`) ✓ · P5 ke chaar `ck-p3` exports bina badle ✓ · register panna ✓ · "तीन दिन पहले" ✓ · repetition budget ✓
