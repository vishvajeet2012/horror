# चौथा कंधा — भाग 4/6: "प्रेत" · 🔴 रात 4/5

**P4 ki ek hi saaf script hai (v2, Nov 2026).** `chautha-kandha-story.md` ka purana P4 hissa ab nahi chalega. Lore: `chautha-kandha-story.md` ke "किरदार" aur "गली के नियम". Series ka naksha (6 parts): `finale-plan.md`.
User ki maang "Story 1 Part 1 ki tarah" thi, isliye AGENTS.md ka **"Part 1 ka formula"** aur **"S1 P1 ki awaaz ka nuskha"** jitna P4 par lagu ho, laga hai. S1 ka mechanic (naam ×3 pukarna) copy **nahi** kiya. Vibe P1–P3 v2 jaisi: poori raat aur andhera, 3 jump scares, Story 1 jaisa whisper CTA.
**Independent review:** har category (Dar / Suspense / Intezaar / Thrill / Clarity) ≥ 9 aane par hi build.

> **⚙️ Build se pehle (zaroori):**
> - `story6/scriptStory/part4-voiceover.json` ko is script ke hisaab se **poora dobara likho** (segments, kram, pauses, naye takes, `source`/`reuse` raaste), phir `timeline:s6p4` chalao.
> - **`footage` preset ab `pan` maanta hai** (`tools/voice-fx.mjs`; `ear` jaisa equal-power). Sirf jis segment mein `pan` likha ho, uspar lagta hai. Kisi bhi story ke purane `footage` segment mein `pan` nahi tha, isliye kisi purane output par asar nahi. P4: `pairudhar` −0.3 → `aajao` 0.5 → `lens2` beech (0).
> - **Rule 1:**
>   - Pehla segment recap hai, `pauseBefore` **0.2**.
>   - Naara (`s6p4-chant-open`) uske start se −0.1s ke overlay par aata hai, yaani 0.1s par.
>   - **Recap ke captions 0–3.5s hidden**, aur hook ke bhi.
> - **`s6p4-kabse.wav` jaisa ka taisa rahe.** P5 ka recap yahi file hai, ise kabhi dobara record ya process mat karo.
> - **Luma naapo** (render ke baad, har second; > ~80 ho to grade karo):
>   - Pehle 30s ≤ ~49.
>   - **Hook ka hara frame (3.5–9.5s)** sirf `NV.bg`/`dark`/`mid` se banao, ≤ ~45.
>   - **`FootageLens`:** v1 mein ye poori screen `NV.light` (luma ~133) se bharta hai aur aankhen ~232 par hain. Isse grade karo, ya `mid`/`dark` hare rangon + vignette se dobara banao, ≤ ~80. Aankhon ki chamak sirf chhote highlight mein.
>   - Kaali phone screen ka reflection.
>   - Chhat ka chaand (Papa backlit).
>   - JS3 mein phone torch ki ≤ 0.6s jhalak.
>   - Cliffhanger ka laal flash.
>   - Amma ka kamra, `MaaDoor`.
> - P4 v1 ka render overwrite karne se pehle `-v1` backup lo.
> - **`src/lib/ck-p4.tsx` ke exports mat badlo** (P5 v1 `MaaDoor`, `PapaChange` import karta hai). Naye seen `src/lib/ck-p4v2.tsx` mein, ya wrapper se.

**Length:** 2:51.2 (timeline; rule 9 ke andar, ≤ 2:55) | 9:16 | 🎧
**Title card:** चौथा कंधा · PART 4 · 🔴 रात 4/5 · pill **कंधे 3/4** (shuruaati ginti)
**Pichhle part ka cliffhanger:** mod par arthi girti hai; tircha frame seedha hota hai: raat ki gali, mod par sindoori roshni, munda sir wala ladka kohre mein bhaagta hua (`RecapBend`). Line: "और मोड़ पर… वो "मैं"… कंधा छोड़कर भाग गया।"
**P3 ke end card ka teaser:** "PART 4 में… कुंडी अंदर से किसने खोली?"
- **Jawab (~0:35):** chhupe phone ki footage mein **Chutki** uthti hai, Papa ke pair darwaze ki taraf ghumaati hai, darwaze par aaye naare ki taraf jaati hai, **andar se kundi kholti hai**, aur bahar fusfusaati hai "आ जाओ। पापा सो गए हैं।"

**Takeaway dar:**
- Viewer aaj raat **phone ka camera chalu chhod kar sone** ka sochega.
- Reel khatam hone par jab phone ki **screen kaali** hogi, to usme **apne kandhe ke peeche** dekhega.

**Nightmare image (cover):** andhere kamre mein phone torch ki ek patli kiran, sote hue Chutki ke pairon par:
- **dono angoothe safed dhaage se bandhe**
- dhaaga zameen par se **darwaze ke neeche** gali ki taraf jaata hua
- kiran ke kinare par, pairon ke theek upar, **aadha chehra**: sirf ek dhoosar aankh aur raakh lage hoth, baaki andhera

*(Alt cover: chaand ke aage seedhi-ghar ki munder par ukdoon baithe Papa ki **kaali aakriti**; sirf do dhoosar aankhen aur hothon ki raakh chamakti hai, raakh bhari mutthi neeche ki taraf.)*

**Ghadi / ginti on screen:**
- Title par "रात 4/5" + "कंधे 3/4".
- Chutki **ungliyon par** raatein ginti hai: pill **रात 1/5 → 2/5 → 3/5 → 4/5**, viewer saath ginta hai.
- "Safe" ginti: 4 < 5, **"एक रात अभी बाकी थी"**. Yahi jhoothi rahat hai.
- Usi raat dhokha: Chutki ke angoothe **murde ki tarah bandhe**, aur andhere se Papa: "कल रात… पापा अकेले नहीं जाएँगे, चुटकी।" Bachi hui raat hi Chutki ki maut ki ghadi hai.
- Ant mein pill **रात 4/5 → 5/5**.

**Daav par:** Chutki (Papa ke haathon).
**Manu ke kadam:**
1. Chhupi footage dekhta hai.
2. Chutki ki raat bhar rakhwaali ka faisla karta hai.
3. Chutki ki khaat ke **theek upar** chhat se aati awaaz aur girti raakh dekh kar, **jo uske upar hai usse saamna karne** upar jaata hai.
4. Neeche bhaagta hai, **dhaaga tod kar** Chutki ko utha kar Amma tak le jaata hai.

**Jump scares:**
| Kab | Kya | Kis tarah ka | Uske baad |
|---|---|---|---|
| JS1 0:56.0 | Kaali phone screen mein Manu ke kandhe ke peeche Chutki ka chehra (chup), phir peeche se uski **bilkul aam** awaaz "भैया… देख लिया?", phir Manu ke mudte hi hit | 👁️ → asli awaaz → 💥 | seeti |
| JS2 1:23.3 | Khaali chhat par rahat, upar se raakh. Manu upar dekhta hai: chaand ke aage Papa ki kaali aakriti theek uske upar | 🎭 → 💥 | kauvon ki udaan + seeti |
| JS3 1:51.4 | Phone torch khaat ka paaya **khaali** dikhata hai, phir kiran lautti hai: ≤ 0.6s mein Chutki ke bandhe pairon par jhuka aadha chehra | 💥 | phone ulta girta hai, **kaala**, aur andhere se Papa ki awaaz |
| Sirf-awaaz 0:40.4 | Footage kaali: ek bina-filter "राम—", baans ki "चर्र", daraar ki hawa | 🔊 | — |
| Cliffhanger 2:44.7 | Laalten Maa ki aankhon tak simat-ti hai, Maa dheere se kalash uthaati hai; ghat ka ghanta "टन्न" + hit + gehra laal flash; pill 4/5 → 5/5 | 💥 | ghante ki goonj |

**Voices:**
- **NARRATOR:** Manu (janam)
- **CHUTKI:** Kid sweet, `945bff296ae44c5583b0bb413cc23aab`
- **PAPA:** pret lines `demon`
- **AMMA:** `3f2fd929173049bc95de9b3ef49e4f23`, speed 0.88
- **MAA:** Sweety Banaras
- **PITAR:** Viraj, sirf naara

**Kaan ke paas wali awaaz (`ear` / `whisper-around`) P4 mein ek baar bhi nahi.**

## S1 P1 ka nuskha → P4 mein kaise
| S1 P1 | S6 P4 |
|---|---|
| Pehli awaaz khatre ki | 0.1s par door baayein **naara** "राम… नाम… सत्य है…" (`far`) + bhaagte nange pairon ki door hoti thap-thap. 0.2s par recap. |
| Hook seedha viewer se, aaj raat ke liye | "आज रात… फ़ोन का कैमरा चालू करके सोना।" + laal pop: "सुबह देखना… रात को कौन उठा।" |
| Ek bharosemand awaaz ka safar, har baar paas aur zyada bhavuk | **Chutki ki fusfusahat, phone ki footage mein** (sab `footage` fx), kamre ke aar-paar sunaayi deti hui:<br>(1) **door kone mein** (pan −0.3, dheemi): Papa ki khaat par jhuki, naram, chaadar odhaane jaisi, "पापा… पैर उधर कर देती हूँ… ताकि आप जा सको।"<br>(2) **darwaze par** (pan 0.5): daraar se bahar, bulaati hui, "आ जाओ। पापा सो गए हैं।"<br>(3) **lens ke neeche se**, sabse paas: **phoot-phoot kar rote hue**, Manu se, "भैया… अगर तुमने कंधा नहीं दिया… तो पापा मुझे ले जाएँगे।"<br>Sabse bharosemand insaan, chhoti behen, khud darwaza khol rahi hai. |
| Asli insaan ki aam awaaz sabse bada jhatka | Video khatam, screen kaali. **Peeche se asli Chutki** ki bilkul aam, sapaat, thodi neend bhari awaaz: "भैया… देख लिया?" Line saaf rehti hai: koi sting nahi, koi hit nahi. Hit sirf Manu ke mudne par. Raat wali Chutki ro rahi thi; din wali bilkul saadhi. |
| Sannata hathiyaar | Chhat par chabaana **akela** rukta hai (sirf hawa; "sab ek saath chup" nahi) → **1.8s** → raakh. Kamre mein jhoothi rahat: **2.5s** sirf Chutki ki dheemi saansen + door ka naara. Torch ki kiran khaali paaye par **1.0s**. |
| Music sirf yaad mein | Amma ki yaad ke neeche purani **lori ka halka hum** (library, `memory`), "साथ ले गए" par ek dum cut. |
| Ginti ka game: "safe" ginti → jhoothi rahat → dhokha | Chutki ungliyon par 1-2-3-4: "अम्मा कहती हैं… पाँच रातें। फिर पापा… पापा नहीं रहेंगे।" → Manu: "आज चौथी रात थी। यानी… एक रात अभी बाकी थी।" (rahat) → usi raat bandhe angoothe aur "कल रात… पापा अकेले नहीं जाएँगे, चुटकी।" (dhokha) |
| Poora jhatka + twist part ke andar | Kundi Chutki ne kholi; wahi har raat Papa ke pair darwaze ki taraf karti hai, jaise unhe arthi ke hawale kar rahi ho. Papa raakh khaate hain, aur Chutki ko **kal raat** saath le jaane ke liye murde ki tarah taiyaar karte hain. Amma: "बेटा… जिसकी ये अर्थी है… उसकी चिता चार दिन पहले जल चुकी है।" |
| Cliffhanger jo sawaal badal de | Ghar mein koi mar chuka hai. **Kaun?** Manu ka galat nateeja: Maa ("माँ… आप… आप कब से…?"). Bahas wala cliffhanger: Chutki bhi Maa ko dekh kar munh chhupa leti hai. |

## 🔒 Lore jo P4 mein todna mana hai
- **Papa P1 se pehle mar chuke hain.**
  - Sirf Manu, Chutki aur Amma unhe dekhte hain. **Maa unhe nahi dekh sakti**, na kandhe walon ko. Papa Maa ko kabhi jawab nahi dete.
  - Papa ki saans se bhaap nahi; zinda logon (Maa ki bhi) ki saans se bhaap. Ye sirf visual hai: **narration kabhi bhaap ka zikr na kare**.
- **Papa ki koi parchhaai nahi padti** (P5 ka JS1 isi par tika hai): chaand ki roshni mein chhat par, aur JS3 ki torch ki kiran mein, Papa ki parchhaai zameen ya deewar par **kabhi nahi** banti.
- **Phone ka camera Papa ko nahi dekh sakta.** Footage mein Papa ka kona hamesha **andhera** hai. Wahan ka dhundhla peela dhabba **chaadar ka kona** hai, pair nahi. Chutki ke haath usi andhere mein ghoomte hain.
- **Papa ka pret banna dheere:**
  - P3 mein: palak nahi jhapakti, aankhen raakh jaisi, kauve.
  - P4 mein: chita ki raakh ki **bhookh**, pret lines `demon`.
  - **Kabhi tez nahi.**
- **Papa ka chehra kabhi saaf nahi:**
  - Chhat par wo poore waqt **chaand ke aage backlit** hain. Sirf dhoosar aankhen aur hothon ki raakh roshni pakadti hain.
  - JS3 mein torch ki kiran mein chehre ka ek tukda ≤ 0.6s, phir aadha andhera.
- **Papa Chutki ko pakadte nahi.** Wo uske angoothe dhaage se baandhte hain aur paas jhuke rehte hain. **Papa ka sir kabhi peeche nahi mudta** (Ganga wala mudna P6 ke liye bacha hai).
- **Pret ka samay:** Amma ke niyam se Papa **paanchvi raat** pret bante hain aur saath le jaate hain. Raat 4 ko wo sirf **taiyaari** karte hain: bandhe angoothe, aur "कल रात…". P5 ka JS2 ("आज पाँचवीं रात है, चुटकी…") isi ka jawab hai.
- **Pitar:** teen, chehre dhake, sthir, kabhi tez nahi. Footage mein daraar par **teen aadhe-pakde, jhilmilaate IR dhabbe**, ek ke upar ek. Saaf chehre nahi. P3 jaisa hi event, wahi raat.
- **Footage = P3 ki raat (raat 3), `FootageRoom` (ck-p4) jaisa:**
  - Kamra: piche jaali wali khidki; door kone mein Papa ki khaat (andhere mein); beech mein Maa-Chutki ki khaat, ek razai; **daayein deewar par darwaza**.
  - Camera **ooncha aala** par hai (P3 ka `AalaNeend` jaisa; uske neeche koi sandook nahi).
  - **Manu footage mein kahin nahi.** Wo aale ke **theek neeche** deewar ke saath leta tha, frame se bahar.
  - Darwaza **sirf ek daraar**. Clock **02:47**, date 19-01-2026.
- **Footage ki awaaz P3 ki raat se milti hai.** Kram P3 ke kram mein hai, sab phone ke patle mic se:
  1. Darwaze par tez naara "राम नाम सत्य है!" (`s6p3-chant-jaldi`)
  2. **"खट"**, kundi andar se (`old-door-lock.mp3`)
  3. Ek bina-filter "राम—" (`s6p3-ram`)
  4. Frame ke bahar, neeche se "घिस्स…" (`razai-drag.wav`, P3 ki ghisaai)
  5. Maa ki dabi "…बंद कर दे।" (`s6p3-maa-kaun` ka aakhri hissa)
  6. Iske **baad** Maa ki razai mein karvat (rewatch egg)
- **P3 se jaisa ka taisa:**
  - recap ka text (`s6p3-bhaaga`)
  - `RecapBend` (raat ki gali, sindoori mod, bhaagta munda sir wala ladka)
  - `FootageRoom` staging
- **Recap ki awaaz:** P3 ka processed **`story6/voiceover/part3/fx/s6p3-bhaaga.wav`**.
- **Dinon ki ginti (badalna mana):** din N = raat N. P4 = din/raat 4. Amma: "चार दिन पहले". Maa: "कल पाँचवाँ दिन है".
- **⚠️ P6 ka twist bachao ("पापा को रोकने वाला मैं था"):**
  - P4 mein **koi line ya shot** "rokna" ko Manu se nahi jodta.
  - Manu ka upar jaana Chutki ke upar ke khatre se saamna hai.
  - Dhaaga todna **Chutki ko bachana** hai.
  - "हर रात… वही करती थी" ke saath Manu ka galat matlab bhi hai: "जैसे पापा को उस अर्थी के हवाले कर रही हो"। Isse shak Chutki par jaata hai ("Chutki possessed" theory).
- **Niyam jo P4 dohraata hai:**
  - **Niyam A ka matlab** (pair darwaze ki taraf = **jaana**):
    - Chutki ka "…ताकि आप जा सको" (pehli baar).
    - Papa **Chutki ke pair** darwaze ki taraf karke uske angoothe baandhte hain.
  - **Niyam B** (arthi ko Manu ka kandha chahiye): premise, aur lens par Chutki ki line.
  - **Pret ka niyam** (sirf daav, ending ka hal nahi): pehle Chutki se "पाँच रातें… पापा नहीं रहेंगे"। Phir Amma bolti hai, aur screen par wahi shabd: "जिसे जाने न दिया जाए, बेटा… वो पाँचवीं रात प्रेत बन जाता है। और प्रेत… अकेला नहीं जाता।" ("जाने न दिया जाए" passive hai.)
- **Kapde / twist ki suraksha:**
  - Manu ki **ooni topi kabhi na utre**.
  - Maa ka pallu hamesha sir par, **maang kabhi na dikhe**, safed saadi kabhi nahi.
  - Kalash ke laal kapde par **koi naam nahi** (naam P5 mein).
  - Papa ka chehra kabhi jala hua ya kafan mein lipta na dikhe. Papa ke pairon ka close-up nahi.
- **Repetition budget. Ye P4 mein nahi chalenge:**
  - koi pakad (P1 kalaai, P3 takhne)
  - pitar ya Papa ka sir mudna
  - darwaze ka dhakka; kutton ka chup hona
  - "maine pair ghumaaye, phir bhi ulte"
  - "sab ek saath chup"
  - P1 ka 🤫 bina-awaaz-pakad
  - **koi cheez camera ki taraf jhapatna.** Chutki lens tak dheere chal kar aati hai, bina hit ke. Papa upar sthir hai. JS3 mein kiran chehre tak jaati hai, chehra aage nahi aata. Kalash dheere uthta hai.
  - naara beech shabd par katna. P4 mein naara sirf ubharta aur fade hota hai; footage ka "राम—" P3 ki usi raat ki recording hai.
  - buzurg ka Manu ko pehchaanna
  - matke ka pratibimb. Reflection P4 mein sirf ek hai: phone ki kaali screen.
  - **laalten se reveal.** JS3 ki roshni **phone torch** hai.
- **Is part se in tricks ka series budget poora:**
  - **Laalten ka bujhna/simatna:** P3 register + P4 cliffhanger. Ye series mein laalten ka **aakhri** istemaal hai.
  - **Bachche ke pair:** P2 JS1 + P4 JS3.
  - **Angoothon par dhaaga:** P4 JS3, aur P5 JS2 mein ek baar aur.
  - **"Peeche khada":** P4 JS1, aur P5 JS1 mein ek baar aur.

---

## RECAP + HOOK text frame 0 se (0:00 – 0:09.1)
🖼️ **Frame 0:** P3 ka aakhri shot, `RecapBend`: raat ki gali, mod par Hanuman mandir ki **sindoori roshni**, kohre mein **bhaagta munda sir wala ladka**, door hota hua. Kaali screen nahi. Upar chhota pill **पिछले भाग में…**
🅰️ Frame 0 se (`top` ~420, ≥ 90px), safed: **आज रात… फ़ोन का कैमरा चालू करके सोना** · laal pop: **सुबह देखना… रात को कौन उठा।**
🔊 **0.1s:** bahut door, baayein, naara **"राम… नाम… सत्य है…"** (PITAR, `s6p4-chant-open` = reuse `t6-chant-a`, `far`, rms ~-28; recap ke start se −0.1s overlay) + ladke ke nange pairon ki door hoti **थप-थप**.
- **NARRATOR** (recap, reuse **`story6/voiceover/part3/fx/s6p3-bhaaga.wav`**, `pauseBefore` 0.2, 3.2s, **captions hidden**): और मोड़ पर… वो "मैं"… कंधा छोड़कर भाग गया।

🖼️ ~3.5s par cut: **hara night-vision frame**, ek kamra oonchaai se, sab so rahe hain. Kone mein laal **REC** bindu jhapakta hai, clock **02:46:51**. Bilkul sthir, dheema push-in. *(Sirf `NV.bg`/`dark`/`mid`, luma ≤ ~45.)*
- **NARRATOR** (naya `s6p4-hook2`, plain narrator, seedha viewer se, dheemi, thandi, ~5.4s, captions hidden): आज रात… फ़ोन का कैमरा चालू करके सोना। सुबह देखना… रात को आपके घर में कौन उठा।

## TITLE (≤ 1.6s, ~0:09.3)
🅰️ **चौथा कंधा** · PART 4 · 🔴 रात 4/5 · pill **कंधे 3/4** · 🔊 sub-boom + baans ki "चर्र"

## भोर — मोड़ (0:11.1 – 0:15.8)
🖼️ `ModDawn`: **bhor ki neeli** dhundhli roshni (luma ≤ ~35), zameen par kohra, genda ki pankhudiyan, deewar mein sindoori Hanuman ji, bujha diya. Manu ooni topi mein, theek usi mod par zameen par pada, sir uthaata hai, apna **daayan kandha** pakadta hai. Saans se bhaap.
- **NARRATOR** (reuse **`story6/voiceover/part3/fx/s6p3-premise.wav`**, 4.7s): तीन कंधों वाली वो अर्थी… हर रात आती थी। उसे चौथा कंधा चाहिए था।

🖼️ **1s insert:** kohre wali gali mein arthi, teen dhake kandhe wale, **chautha kona khaali**, us taraf ka baans zameen par ghisatta hua. 🅰️ pill **कंधे 3/4** (chautha kona halka laal).
*(Khatra ~0:11 ✓. Jisne P3 nahi dekha, wo bhi samjhe.)*

## फ़ोन (0:16.3 – 0:21.1)
🖼️ Makaan no. 4 ki **dehleez ke neeche ki seedhi**, bhor: aadha khula neela darwaza, andar andhera. Din ki dhoop nahi. Manu seedhi par baitha hai, peeth darwaze ki taraf, **phone ki roshni sirf uske chehre par** (rule 5).
- **NARRATOR** (reuse `s6p4-camera`, 4.3s): पिछली रात सोने से पहले… मैंने फ़ोन का कैमरा चालू करके छुपा दिया था।

🖼️ Wo play dabata hai. Screen par push-in, jab tak footage poora frame na bhar de (`PhoneWatch`, andhera grade).

## फ़ुटेज — P3 ke teaser ka jawab (0:21.1 – 0:50.6)
🖼️ `FootageRoom`: hara-kaala night vision, phone ka UI, clock **02:47:13**, "NIGHT MODE". Sab so rahe hain. Papa ka kona **andhere mein**, sirf ek dhundhla peela dhabba (**chaadar ka kona**). Maa-Chutki ki razai mein do sir.
🖼️ Razai mein **Chutki ki do aankhen IR mein chamak kar khulti hain** (sub-thump). Wo shaant uthti hai, andhere kone tak jaati hai, jhukti hai. Haath aise ghoomte hain jaise kisi ke pair ghuma rahi ho; chaadar ka dhabba ghoom kar darwaze wale sire par aata hai.
- **CHUTKI** (naya `s6p4-pairudhar`, `footage`, **door kone se**: dheemi, rms ~-30, **pan −0.3**; bahut naram, chaadar odhaane jaisi, "ताकि आप जा सको" lagbhag pyaar se, ~4.2s): पापा… पैर उधर कर देती हूँ… ताकि आप जा सको।
- **NARRATOR** (naya `s6p4-ghuma2`, dabi, sakte mein; aakhri vaakya dheema, galat samajh se bhara dar, ~7.5s): चुटकी उठी… और पापा के पैर दरवाज़े की तरफ़ घुमा दिए। हर रात… वही करती थी। जैसे पापा को उस अर्थी के हवाले कर रही हो।

🔊 Narration ke dusre hisse ke neeche, footage ke patle mic se, **darwaze par tez, betaab naara** "राम नाम सत्य है! राम नाम सत्य है!" (`s6p4-chant-ff` = P3 ka `s6p3-chant-jaldi`, footage jaisa patla, pan 0.5). **Narration ke neeche naara dabaa (duck) rahe**, taaki galat-matlab wali line ("जैसे पापा को…") saaf sunaayi de; line khatam hote hi naara ubharta hai.
🖼️ Chutki **usi awaaz ki taraf** chalti hai, daayein deewar wale darwaze tak, jaise bulaawe ka jawab de rahi ho.
🔊 Naara ruk-ta nahi, dheere dab kar fade hota hai. **"खट।"** Kundi, **andar se** (`old-door-lock.mp3`, P3 wali, mic se patli).
🖼️ Wo darwaza **sirf ek daraar** kholti hai, daraar mein munh laga kar bahar fusfusaati hai.
- **CHUTKI** (reuse `s6p4-aajao`, `footage`, **darwaze par, pan 0.5**, bahar bulaati hui, 3.1s): आ जाओ। पापा सो गए हैं।

### Sirf-awaaz wala dar (0:38.2, 1.8s)
🖼️ Footage ki tasveer **kaali**: night mode toot-ta hai, kone mein "IR …" jhapakta hai, aur kuch nahi.
🔊 Kaale mein:
- daraar se **ek hi, zor ka "राम—"** (`s6p4-ram-ff` = P3 ka `s6p3-ram`, mic se thoda phata hua; P3 ki usi raat ki recording)
- baans ki ek lambi **"चर्र…"**
- daraar se **thandi hawa** ki saans

🖼️ Tasveer lautti hai (0:40.0): Chutki **darwaze ke bagal mein andhere mein** khadi hai (daraar mein nahi; P3 ke zameen wale shot mein sirf daraar dikhti hai). Daraar mein **teen aadhe-pakde, jhilmilaate IR dhabbe**, ek ke upar ek, sthir. Chehre saaf nahi, bas safed aakaar aur do-do kaale gaddhe. 🔊 halka sub-hit (flash nahi). 1.1s hold.
🔊 Usi waqt **frame ke bahar, neeche se**, bahut halki ghisaai **"घिस्स… घिस्स…"** (`razai-drag.wav`, P3 wali), darwaze ki taraf jaati hui. Phir khaat ki taraf se Maa ki **dabi, neend bhari** awaaz, mic se door: "…बंद कर दे।" (`s6p4-maa-ff` = `s6p3-maa-kaun` ka aakhri ~1.3s).
🖼️ **Iske baad** Maa ki razai mein ek **karvat** (rewatch egg, P3 se judta).
🖼️ Chutki darwaze se mudti hai aur **dheere-dheere camera ki taraf** aati hai (`FootageRoom` approach). Wo **aale ke theek neeche khadi ho kar chehra upar lens ki taraf uthaati hai**: high-angle close-up, sabse paas wo yahin aati hai (`FootageLens` jaisa, naya grade: `mid`/`dark` hare, vignette; aankhon mein sirf chhoti IR chamak; ≤ ~80). Aansu. *(Dheema; koi jhapat nahi, koi hit nahi.)*
- **CHUTKI** (naya `s6p4-lens2`, `footage`, **lens ke neeche se, sabse paas aur zor se**, **phoot-phoot kar rote hue**, hichkiyon ke beech, ~7.6s): भैया… अगर तुमने कंधा नहीं दिया… तो पापा मुझे ले जाएँगे।

## ⚡ JS1 · 👁️ → asli awaaz → 💥 (0:50.8 – 0:54.7)
🖼️ **Taiyaari:** video khatam (🔊 "क्लिक", `rec-beep` jaisi). **Phone ki screen kaali.** Kaale sheeshe mein Manu ka apna chehra halka sa (darwaze ki neeli lakeer se). 🔇 **1.0s**: sirf Manu ki saans, screen par uski bhaap.
🖼️ **👁️ (0:51.6, chup):** kaale sheeshe mein, **Manu ke daayein kandhe ke theek peeche**, ek chhota feeka chehra **dheere ubharta hai**: **Chutki**, dehleez par, ek seedhi upar, bilkul paas. Koi awaaz nahi, koi sting nahi.
- **CHUTKI** (naya `s6p4-dekh`, **`close`** (S1 wala peeche-daayein preset); **bilkul aam, sapaat, thodi neend bhari, dar bilkul nahi**, jaise poochh rahi ho "khana kha liya?"; ~1.9s; **is line ke neeche koi hit/sting nahi**): भैया… देख लिया?

🖼️ **Jhatka (0:54.0):** line khatam hote hi Manu **jhatke se mudta hai**. Chutki ek seedhi upar. 🔊 `hard-horror-hit` (medium) + shake + 0.15s safed flash (peak 0.35) → **kaan mein seeti** (~0.7s).
🖼️ **Uske baad:** Chutki dehleez par baithi hai, ghutne mode; haath apne kandhe par (P3 ka baans wala nishaan), chehra sapaat, saans se bhaap.
- **CHUTKI** (`s6p4-bhaage2` = `s6p4-bhaage.mp3` dobara process, **`room`**, sapaat, bahut shaant, umr se zyada jaanne wali, 2.5s): भैया… तुम फिर भाग गए?
- **NARRATOR** (reuse `s6p4-kab`, chaunk kar, jaldi, 2.1s): फिर? मैं पहले कब भागा था?

🖼️ Chutki jawab nahi deti.

## गिनती → झूठी राहत (1:00.9 – 1:10.5)
🖼️ Chutki apna chhota haath uthaati hai aur ek-ek ungli kholti hai, jaise koi bachcha hisaab gine. Chehra sapaat.
- **CHUTKI** (naya `s6p4-paanch`, `room`, sapaat, dheemi, har ginti par ruk kar, sikhaaya hua path jaisi, ~5.2s): अम्मा कहती हैं… पाँच रातें। फिर पापा… पापा नहीं रहेंगे।

🅰️ Pill har ungli par: **रात 1/5 → 2/5 → 3/5 → 4/5** (viewer saath ginta hai). Paanchvi ungli **mudi rehti hai**.
🖼️ Wo haath neeche karti hai, uthti hai aur bina jawab diye **andar andhere mein** chali jaati hai.
- **NARRATOR** (naya `s6p4-baaki`, kaanpti, rahat ki lambi saans ke saath, ~3.9s): आज चौथी रात थी। यानी… एक रात अभी बाकी थी।

🅰️ Pill: **रात 4/5** + chhota safed "एक रात बाकी". *(Rahat isi par tiki hai. Dhokha usi raat 1:44 par.)*

## रात — पलक, और चुटकी के ऊपर से आवाज़ (1:11.5 – 1:18.8)
🖼️ **Raat.** Kamra, laalten dheemi. Manu ne tay kiya hai ki aaj **Chutki ke paas jaagega**: uski khaat ke paas zameen par baitha, peeth deewar se. Chutki razai mein soyi (saans se bhaap), Maa ka sir pallu mein, Papa ka kona andhere mein.
- **NARRATOR** (reuse `s6p4-palak`, dheemi, dar se bhari, 3.1s): कल तक पापा बस पलक नहीं झपकाते थे। उस रात…

🔊 Iske theek baad, **Chutki ki khaat ke theek upar, chhat se**, ek sookhi kirkiri **"कर्र… कर्र…"**, jaise koi kuch chaba raha ho (`above`, dheemi) + raat ki galat-waqt wali ek **kauve ki "काँव"**.
🖼️ Laalten ki roshni mein chhat ki kadiyon ki daraar se **raakh ki ek patli dhaar** chupchaap **Chutki ki razai par** jharti hai, barf jaisi.
🖼️ Manu upar dekhta hai, phir Chutki ko. **Faisla:** jo bhi uske upar hai, usse saamna karne wo uthta hai aur seedhiyon ki taraf jaata hai. *(Galti: Chutki neeche akeli rehti hai.)*
🔊 Chabaana: **upar, Chutki ke upar** → andheri seedhiyan, har seedhi par saaf → chhat ke darwaze par **paas**, geeli-sookhi.

## छत — ⚡ JS2 · 🎭 → 💥 (1:18.8 – 1:39.2)
🖼️ Chhat. Chaand ke aage Manikarnika ka dhuaan, neeche ghat ki halki naarangi chamak (luma ≤ ~50).
- Jahan neeche Chutki ki khaat hai, uske theek upar: **chita ki raakh ka dher**, aur usme ungliyon ke nishaan.
- Munder par **kauve qataar mein**, chup.
- **Chhat khaali.**
- *(👁️ Saare kauve ek hi taraf ghoor rahe hain: Manu ke **sir ke upar**, seedhi-ghar ki chhat ki taraf.)*

🔊 Chabaana **akela ruk jaata hai** jaise hi Manu bahar aata hai. Sirf hawa.
🖼️ **Jhoothi rahat:** Manu lambi saans chhodta hai (bhaap). 🔇 **1.8s**: sirf hawa, dheema push-in uske chehre par.
🖼️ **Taiyaari:** upar se **raakh ke halke tukde** uski ooni topi aur kandhe par girte hain… ek palak par. Wo dheere se **upar dekhta hai**.
🖼️ **Jhatka (1:22.4):** seedhi-ghar ki munder par, **theek uske upar**, chaand ke aage ek **kaali, ukdoon aakriti**: Papa, neeche jhuke hue, **poori tarah backlit**.
- Sirf **do dhoosar aankhen** (palak nahi jhapakti) aur **hothon-thodi par raakh** chaand ki roshni pakadti hai.
- Raakh bhari mutthi neeche Manu ki taraf badhi hui, sthir (jhapat nahi).

🔊 `hard-horror-hit` + shake + 0.2s dhoosar-safed "raakh" flash (peak 0.4). **Uske baad:** kauve ek saath **udte hain** (chaaron taraf phadphadahat, parchhaaiyan; camera ki taraf nahi) + **seeti** (~0.9s).
- **NARRATOR** (reuse `s6p4-raakh`, bas ek fusfusahat, 4.3s): …वो छत पर बैठे थे। और चिता की राख… मुट्ठी भर-भरकर खा रहे थे।

🖼️ Neeche se upar ka shot. Papa **backlit hi rehte hain**: kaala sir, chaand ka kinara, sirf aankhen aur raakh lage hoth. Raakh ke tukde girte hain. Wo seedhe neeche Manu ko dekh rahe hain; sir mudta nahi.
- **PAPA** (reuse `s6p4-bhookh`, `demon`, thake pita ki awaaz, dheemi, bhookhi, ajeeb shaant, munh raakh se bhara, 3.7s): भूख लगती है, मनु… तू भी खाएगा?
- **PAPA** (reuse `s6p4-hansi`, `demon`, dheemi, neechi, saans bhari hansi, 3.1s, noCaption): हह… हह… हह…

🖼️ Hansi par Papa ke munh se **bhaap nahi**, raakh ka halka guchha udta hai. Manu ki saans se bhaap saath-saath. *(Sirf visual.)*
🔊 Neeche gali se, door: naara "राम… नाम… सत्य है…" (`far`, `t6-chant-a`) + baans ki "चर्र".
🖼️ Manu munder se jhaankta hai: kohre wali gali mein **teen kandhon wali arthi**, ghar ki taraf. Palat kar upar dekhta hai: **munder khaali**, sirf raakh girti hui. *(Koi hit nahi.)*
🖼️ Manu seedhiyon se **neeche bhaagta hai** (`Stairs`, ulti disha). 🔊 dhadkan.

## कमरा — झूठी राहत → धागा → ⚡ JS3 · 💥 (1:39.2 – 1:59.5)
🖼️ **Jhoothi rahat (3.5s):** kamra waisa hi hai jaisa chhoda tha. Laalten dheemi, Maa soyi. **Chutki razai mein soyi**, saans se halki bhaap. Papa ka kona andhera aur sthir. Manu ruk kar lambi saans chhodta hai. Ghutnon par baith kar Chutki ki razai se **raakh ki dhool jhaadta** hai. 🔊 Sirf Chutki ki dheemi saansen + bahar door ka naara.
🖼️ **Taiyaari:** laalten ki roshni khaat ke neeche tak nahi pahunchti. Manu **phone ka torch** jalaata hai.
- **Patli safed kiran** zameen par ek **patla safed dhaaga** pakadti hai.
- Dhaaga razai ke neeche se nikal kar seedha **darwaze ke neeche** ki daraar tak jaata hai (bahar se roshni ki lakeer).
- Kiran dhaage ke saath darwaze tak jaati hai, phir laut kar Chutki ke pairon par.

🖼️ Manu Chutki ke pairon se razai hataata hai: uske pair **darwaze ki taraf**, aur **dono angoothe safed dhaage se bandhe**. Dhaaga wahin se darwaze tak tana hai. 🔊 sub-hit (flash nahi).
- **NARRATOR** (naya `s6p4-dhaaga`, kaanpti, saans rokti fusfusahat, ~4.5s): उसके अंगूठे… सफ़ेद धागे से बँधे थे। जैसे… मुर्दों के बाँधते हैं।

🖼️ 🔇 **1.0s:** sirf dhadkan aur door ka naara. Kaanpte haath se Manu torch ki kiran **khaat ke paayon wale sire** par ghumaata hai. Wahan **kuch nahi**: khaali hawa, zameen, dhaage ki gaanth. *(Sach mein khaali. Koi chhupa chehra nahi.)*
🖼️ **Jhatka (1:51.2):** kiran Chutki ke pairon par **laut-ti** hai. Usme ek pal (**≤ 0.6s**) ke liye, bandhe pairon ke **theek upar**, inch bhar door, **aadha chehra**: ek dhoosar, bina palak ki aankh, raakh lage hoth, ungliyan dhaage ki gaanth par. Baaki sab andhera.
🔊 `hard-horror-hit` + shake + 0.2s thandi-safed torch flash (peak 0.45) → Manu ke haath se **phone chhoot jaata hai**, **ulta girta hai**.
🖼️ **Uske baad: KAALA** (phone munh ke bal). Seeti nahi. 🔊 Phone ka zameen par "ठक". Naara ab **darwaze ke theek bahar** (`door`, `s6p4-chant-door`), dheema, bhaari.
🔊 **Andhere mein**, khaat ke paayon ki taraf se:
- **PAPA** (naya `s6p4-kal`, `demon`, bahut pyaar se, dheere, lagbhag lori jaisa, darawna shaant, ~4.3s): कल रात… पापा अकेले नहीं जाएँगे, चुटकी।

🖼️ Manu phone uthaata hai. Kiran zameen par ghoomti hai. Khaat ke paas sirf ek **aadhi-andheri jhuki aakriti** (chehra nahi). **Faisla:** Manu dhaage ko mutthi mein lapet kar **zor se kheenchta hai**. 🔊 **"टिन्न"**, dhaaga toot-ta hai. Wo Chutki ko razai samet uthaata hai aur bhaagta hai. *(Papa ko chhoota nahi. Papa uthte nahi.)*
🖼️ Andheri seedhiyan upar (`Stairs`). Sabse upar laalten wala darwaza: **Amma ka kamra**.

## अम्मा (1:59.5 – 2:23.9)
🖼️ `AmmaRoom`: deewaron par chhat tak chalk ki lakeerein, hazaaron (chaar ki toli aur ek tirchhi). Zameen par laalten.
- Manu andar aata hai. Chutki uski baahon mein **soyi** hai, uske angoothon par **toota dhaaga latka** hai *(P5 ise aage le jaata hai; frame mein saaf dikhe)*.
- Amma deewar ke paas, ek **sabse purani, feeki lakeer** par ungli rakhe. Neeche khuda hai: **"गोलू"**.
- **AMMA** (naya `s6p4-amma1b`, `room`, bahut boodhi, dheere roti hui, 40 saal pehle ko yaad karti, ~7.6s): चालीस साल पहले… मेरे पति भी पाँच रात इसी गली में लौटते रहे। पाँचवीं रात… मेरे गोलू को साथ ले गए।

🔊 "चालीस साल पहले" ke neeche purani **lori ka halka hum** (library, `memory`, door se), **"साथ ले गए" par ek dum cut**. *(Music sirf yaad mein.)*
🖼️ Amma lakeer se ungli hata kar Manu ki taraf mudti hai. Seedhi, dheemi, har shabd bhaari.
- **AMMA** (naya `s6p4-amma-niyam`, `room`, dheemi, pakki, thaki, sikhaane wali, ~7.6s): जिसे जाने न दिया जाए, बेटा… वो पाँचवीं रात प्रेत बन जाता है। और प्रेत… अकेला नहीं जाता।

🅰️ Screen par **wahi shabd**, line ke saath-saath (bada, beech mein): **जिसे जाने न दिया जाए… वो पाँचवीं रात प्रेत बन जाता है। और प्रेत… अकेला नहीं जाता।**
🔊 Poori line ke neeche, khidki ke paar gali se arthi ka dheema naara (`far`, `t6-chant-a`).
🖼️ **Bina baat ka tension beat (2:14.0 – 2:16.5):** "अकेला नहीं जाता" par neeche ka naara **dheere fade** ho jaata hai (beech shabd par kat-ta nahi), aur kamre mein sirf laalten ki sarsarahat rehti hai. Manu ki baahon mein **Chutki ki aankhen khulti hain**, seedhe **kamre ke darwaze par** tiki hui. 🔊 sub-hit. Wo kuch nahi kehti. ~1.5s baad aankhen band.
- **AMMA** (naya `s6p4-amma2b`, `room`, naram, thaki, aakhri baat, ~6.4s): बेटा… जिसकी ये अर्थी है… उसकी चिता चार दिन पहले जल चुकी है।

🖼️ "जिसकी ये अर्थी है" par Amma ki nazar **Manu ke peeche, kamre ke andhere darwaze** par jaati hai. *(👁️ Rewatch egg, **≤ 0.6s**, focus nahi: andhere mein ek aadmi ki **dhundhli aakriti** (figure ki tarah bani, parchhaai nahi), bina saans ki bhaap ke.)*

## मोंटाज → माँ (2:23.9 – 2:42.7)
🔇 **1.5s:** sirf seedhiyon par aahat, laalten ki lau kaanpti hai.
🖼️ Tez montage (thanda neela, dhadkan, har shot ~1.2s; `ColdThaali` / `ColdPapa` / `ThaaliUntouched` / `WetHair`):
1. Maa Papa ki thaali rakhti hain.
2. Papa khidki se bahar dekhte hain.
3. Thaali ka khaana jaisa ka taisa.
4. Maa ke geele baal.
- **NARRATOR** (reuse `s6p4-jawab`, dheere jodta hua, thanda dar, 6.7s): चार दिन से माँ पापा से बात करती थीं… और पापा ने एक बार भी जवाब नहीं दिया। जैसे उन्हें माँ… सुनाई ही न देती हों।

🖼️ Amma ke kamre ke darwaze par, **wahin jahan Amma ne dekha tha**, **Maa** khadi hain (`MaaDoor`):
- geele baal, pallu sir par
- chehra laalten mein raakh jaisa feeka, maathe par **raakh**
- haathon mein laal kapde mein lipta **mitti ka kalash** (kapde par koi naam nahi)
- saans se **halki bhaap**: imaandaar clue ki Maa zinda hai. Mitaao mat, zoom bhi mat karo.

🖼️ Manu ki baahon mein aadhi-neend mein Chutki Maa ko dekhti hai… aur **apna chehra Manu ke kandhe mein chhupa leti hai**. Koi line nahi. *(Bahas: Chutki Maa se kyun dari?)*
- **MAA** (reuse `s6p4-maa`, `room`, bahut shaant, khokhli, dheemi, 6.4s): मनु… कल पाँचवाँ दिन है। कल तुझे घाट चलना ही होगा।
- **NARRATOR** (reuse `s6p4-kabse`, kaanpti, dari hui fusfusahat, 2.7s; **P5 ka recap yahi file hai, mat badlo**): माँ… आप… आप कब से…?

## ⚡ CLIFFHANGER · 💥 (2:42.8 – 2:45.0)
*(P1 "hit → black", P2 "dabav → black + fusfusahat", P3 "girna + seeti + bhaagta main" se alag. **Kaale par khatam nahi.**)*
🖼️ Maa jawab nahi deti. Laalten ki lau **simat-ti jaati hai** (`MaaDoor` out → ~0.85). Andhere mein sirf **Maa ki aankhen** aur kalash ka laal kapda, aakhri roshni pakde hue. ⚠️ **Series mein laalten ka aakhri istemaal.**
🖼️ Maa kalash ko **dheere se thoda upar, Manu ki taraf** uthaati hain (~1.2s, dheema push-in; jhapat nahi).
🖼️ **Jhatka (2:44.0):** ghat se ek **bhaari ghante ki "टन्न…"** (`temple-bell.wav`, gehra). Uske theek neeche:
- `hard-horror-hit`
- shake
- **≤ 0.3s gehra laal flash** (peak ≤ 0.45)

🅰️ Pill **रात 4/5 → रात 5/5** (laal) usi "टन्न" par palat-ti hai.
🔊 **Uske baad:** ghante ki **goonj** (~1s). Frame Maa ki aankhon aur kalash par tikka rehta hai.

## CTA + END CARD (2:45.1 – 2:50.5)
- **NARRATOR** (naya `s6p4-cta2`, `emotion: "whisper"`, Story 1 jaisa, ~3.4s): भाग 5… ठीक यहीं से शुरू होगा। फ़ॉलो कर लो।

🅰️ End card:
- **पापा ने माँ को कभी जवाब क्यों नहीं दिया?** · कमेंट करो 👇
- 🔴 **रात 4/5 → 5/5**
- bada laal **PART 5 में…**
- teaser: **किसकी चिता… चार दिन पहले जल चुकी है?**
- @hauntedtoons.horror
- [ FOLLOW करो · ताकि PART 5 मिस न हो ]

*(Teaser ka jawab P5 **sach mein** deta hai: "पापा… पाँच दिन पहले ही मर चुके थे।" Saboot: kalash par "स्व. अरविंद मिश्रा", sooni maang, munda sir. Comment ka sawaal teaser se alag hai.)*
🖼️ **Loop seam:** aakhri 0.6s mein frame 0 wala shot (`RecapBend`: bhaagta ladka, sindoori mod), laal pop line ke bina. Frame 0 ki ambience: door baayein naare ki dum + thap-thap. CTA tail ≤ 2.0s.

---

## Pinned comment
```
चुटकी ने आधी रात दरवाज़ा किसके लिए खोला? 🚪
पापा ने चुटकी के अंगूठे क्यों बाँधे? 🧵
अम्मा "किसकी चिता" की बात कर रही थीं? 🔴
```

## Post caption (Instagram)
```
आज रात… फ़ोन का कैमरा चालू करके सोना 📱 | Hindi Horror Story
चौथा कंधा | भाग 4/6 · प्रेत 🎧 हेडफ़ोन लगाकर देखें

कुंडी अंदर से किसने खोली थी… मेरे फ़ोन ने देख लिया।
और उसी रात… मेरी छोटी बहन के अंगूठे किसी ने सफ़ेद धागे से बाँध दिए।

भाग 5… ठीक यहीं से। Follow करो ताकि मिस न हो 🔔
👇 कमेंट करो: पापा ने माँ को कभी जवाब क्यों नहीं दिया?

Hindi horror story · bhoot ki kahani · Banaras horror story · Manikarnika · pret · darawni kahani

#hindihorror #horrorstory #bhootkikahani #horrorreels #chauthakandha
```

## Clues (narration kabhi inki taraf ishara nahi karta)
| Clue | Kahan khulta hai |
|---|---|
| Footage mein Papa ka kona hamesha andhera; wahan sirf chaadar ka kona; Chutki ke haath "kisi" ke pair ghumaate hain | P6 ke replay mein sirf yahi dikhta hai: Chutki Papa ke pair darwaze ki taraf ghumaati hai |
| Chutki: "…ताकि आप जा सको" (naram, chaadar odhaane jaisa) | wo Papa ko **jaane** de rahi thi; P5 mein Chutki khud dohraati hai |
| "हर रात… वही करती थी" — koi aur unhe har raat waapas ghuma deta tha | P6 ka twist (Manu ka galat matlab "हवाले कर रही हो" shak ko Chutki par le jaata hai) |
| Footage mein P3 ki raat ki awaazein: darwaze par tez naara, "राम—", ghisaai, Maa ka "…बंद कर दे" | dono parts ek hi raat; rewatch par sab mel khaata hai |
| Chutki ka "तुम **फिर** भाग गए?" | pehli baar, ghat se, Papa ki arthi chhod kar |
| "अम्मा कहती हैं…": Amma ne Chutki ko sikhaaya | Chutki sab jaanti thi |
| Raakh ka dher Chutki ki khaat ke theek upar, raakh uski razai par | pret Papa ki nazar Chutki par (P5) |
| Papa ki saans se bhaap nahi, hansi par raakh udti hai; Maa ki saans se halki bhaap | Papa zinda nahi, Maa zinda (P5 twist, P6 ka aakhri hukum) |
| Bandhe angoothe (murde ki rasm), dhaaga darwaze ke neeche gali tak; "कल रात…"; toota dhaaga Amma ke kamre mein | P5 JS2 ("आज पाँचवीं रात है, चुटकी…"); P6 mein Maa dhaaga utaarti hai |
| Chutki ki aankhen "अकेला नहीं जाता" par darwaze par tiki; Amma ki nazar "जिसकी ये अर्थी है" par darwaze par (dhundhli aakriti, bina bhaap) | Papa wahan khade the |
| Maa ko dekh kar Chutki ka munh chhupana | P5: Maa ne Chutki ko sach batane se mana kiya tha (bachchi ka bojh), dar nahi |
| Maa: raakh, geele baal, kalash, "कल तुझे घाट चलना ही होगा" | vidhwa ki rasmein; kalash par "स्व. अरविंद मिश्रा" (P5) |

## Recording ka hisaab
**Naye takes:**
| id | voice | fx | text |
|---|---|---|---|
| s6p4-hook2 | NARRATOR | narrator (seedha viewer se, dheemi, thandi; `ear` nahi) | आज रात… फ़ोन का कैमरा चालू करके सोना। सुबह देखना… रात को आपके घर में कौन उठा। |
| s6p4-pairudhar | CHUTKI | `footage`, rms ~-30, **pan −0.3** (naram, chaadar odhaane jaisi) | पापा… पैर उधर कर देती हूँ… ताकि आप जा सको। |
| s6p4-ghuma2 | NARRATOR | narrator (dabi, sakte mein; aakhri vaakya galat samajh ka dar) | चुटकी उठी… और पापा के पैर दरवाज़े की तरफ़ घुमा दिए। हर रात… वही करती थी। जैसे पापा को उस अर्थी के हवाले कर रही हो। |
| s6p4-lens2 | CHUTKI | `footage` (lens ke neeche se, sabse paas; **phoot-phoot kar rote hue**, hichkiyan) | भैया… अगर तुमने कंधा नहीं दिया… तो पापा मुझे ले जाएँगे। |
| s6p4-dekh | CHUTKI | **`close`** (peeche-daayein; bilkul aam, sapaat, thodi neend bhari, dar nahi) | भैया… देख लिया? |
| s6p4-paanch | CHUTKI | `room` (sapaat, dheemi, ginti par ruk kar, sikhaaya hua path) | अम्मा कहती हैं… पाँच रातें। फिर पापा… पापा नहीं रहेंगे। |
| s6p4-baaki | NARRATOR | narrator (kaanpti, rahat ki saans) | आज चौथी रात थी। यानी… एक रात अभी बाकी थी। |
| s6p4-dhaaga | NARRATOR | narrator (kaanpti, saans rokti fusfusahat) | उसके अंगूठे… सफ़ेद धागे से बँधे थे। जैसे… मुर्दों के बाँधते हैं। |
| s6p4-kal | PAPA | `demon` (bahut pyaar se, dheere, lori jaisa, darawna shaant) | कल रात… पापा अकेले नहीं जाएँगे, चुटकी। |
| s6p4-amma1b | AMMA | `room` (bahut boodhi, dheere roti hui, yaad karti) | चालीस साल पहले… मेरे पति भी पाँच रात इसी गली में लौटते रहे। पाँचवीं रात… मेरे गोलू को साथ ले गए। |
| s6p4-amma-niyam | AMMA | `room` (dheemi, pakki, thaki, sikhaane wali) | जिसे जाने न दिया जाए, बेटा… वो पाँचवीं रात प्रेत बन जाता है। और प्रेत… अकेला नहीं जाता। |
| s6p4-amma2b | AMMA | `room` (naram, thaki, aakhri baat) | बेटा… जिसकी ये अर्थी है… उसकी चिता चार दिन पहले जल चुकी है। |
| s6p4-cta2 | NARRATOR | narrator, `emotion: "whisper"` | भाग 5… ठीक यहीं से शुरू होगा। फ़ॉलो कर लो। |

**Naye process (dobara record nahi):**
| id | source | fx | text |
|---|---|---|---|
| s6p4-recap | reuse `story6/voiceover/part3/fx/s6p3-bhaaga.wav` (pehla segment, `pauseBefore` 0.2, captions hidden) | (P3 jaisa) | और मोड़ पर… वो "मैं"… कंधा छोड़कर भाग गया। |
| s6p4-chant-open | reuse `story6/voiceover/ig-story/fx/t6-chant-a.wav` (overlay, recap se −0.1s = 0.1s) | `far`, rms ~-28 | राम… नाम… सत्य है… |
| s6p4-premise | reuse `story6/voiceover/part3/fx/s6p3-premise.wav` | (P3 jaisa) | तीन कंधों वाली वो अर्थी… हर रात आती थी। उसे चौथा कंधा चाहिए था। |
| s6p4-bhaage2 | `story6/voiceover/part4/s6p4-bhaage.mp3` | **`room`** (v1 mein `outdoor` tha) | भैया… तुम फिर भाग गए? |
| s6p4-chant-ff | P3 ka `s6p3-chant-jaldi` (mp3 copy + `footage`, ya reuse + `af` se patla) | footage mic jaisa, pan 0.5, fade (kat-ta nahi) | राम नाम सत्य है! राम नाम सत्य है! |
| s6p4-ram-ff | P3 ka `s6p3-ram` | footage mic jaisa, thoda phata hua | राम— |
| s6p4-maa-ff | P3 ka `s6p3-maa-kaun`, sirf aakhri ~1.3s (`af` atrim) | footage, door, dabi | …बंद कर दे। |
| s6p4-chant-door | `story6/voiceover/ig-story/t6-chant-a.mp3` ki copy | `door` (darwaze ke bahar, dheema, bhaari; sirf ubharta/fade) | राम… नाम… सत्य है… |
| lori | library, purani lori ka hum (kisi kirdaar ki awaaz nahi) | `memory` | (hum) |

**Purane takes reuse (jaise ke taise):** camera, aajao (pan 0.5), kab, palak, raakh, bhookh, hansi, chant (`far`, t6-chant-a), jawab, maa, **kabse** (P5 ka recap).

**P4 v1 ke jo takes is reel mein nahi bajte** (files rehne do):
| take | kyun nahi |
|---|---|
| `s6p4-hook` | — |
| `s6p4-recap` | ab P3 ka `s6p3-bhaaga` |
| `s6p4-mod` | mod ab sirf visual hai, JS1 ka waqt bachane ke liye |
| `s6p4-ghuma` | ab `ghuma2` |
| `s6p4-lens` | shaant tha; ab rota hua `lens2` |
| `s6p4-bhaage` ka v1 wav | `outdoor` tha |
| `s6p4-chal` | "अभी" padha jaata tha; ab `kal` |
| `s6p4-amma1` | "ऐसे ही रोका था" P6 ka twist kholta |
| `s6p4-amma2` | "उसे जाने दे" / "जिसे तू रोक रहा है" P6 ka twist |
| `s6p4-cta` | — |

**SFX:**
- **Footage aur phone:** `old-door-lock.mp3` (kundi), `razai-drag.wav` (P3 ki ghisaai, footage mein), `rec-beep.wav` / phone ki "क्लिक", night-vision hiss / "IR" glitch.
- **Chhat:** chabaane ki sookhi "कर्र… कर्र…" (kirkiri raakh), raakh ki sarsarahat, `crow-caw.mp3` + `wing-flaps.wav`.
- **JS3 ke aas-paas:** phone torch ki "क्लिक", phone girne ki "ठक", dhaage ki "टिन्न".
- **Cliffhanger:** `temple-bell.wav` (ghat ka ghanta).
- **Aam:** `hard-horror-hit`, sub-hit, `tinnitus-ring.wav`, dhadkan.

Jo library mein na ho (chabaana, "टिन्न", torch click), unke liye `tools/synth-sfx6p4.mjs` banao (seeded, P2/P3 jaisa).

**Code:**
- **`ck-p4.tsx` ke exports mat badlo.**
- **Reuse:** `RecapBend`, `ModDawn`, `FootageRoom` (approach/door/faces; faces ko jhilmilaate IR dhabbe banana wrapper se), `PhoneWatch` (andhera grade), `Chhat`, `Stairs`, `AmmaRoom`, `MaaDoor`, `ColdThaali`, `ColdPapa`, `ThaaliUntouched`, `WetHair`.
- **Naye seen** (`src/lib/ck-p4v2.tsx`):
  - hara "aapka kamra" hook frame (sirf bg/dark/mid)
  - `FootageLens` ka naya, kam-roshan roop (aale ke neeche khadi Chutki, upar lens mein dekhti hui: high-angle)
  - dehleez ki seedhi par phone-lit Manu (bhor ka neela, aadha khula darwaza)
  - **kaali phone screen ka reflection** (Manu + peeche Chutki)
  - Chutki ki ungliyon wali ginti
  - Chutki ke paas jaagta Manu + chhat ki daraar se jharti raakh
  - chhat: Chutki ke upar raakh ka dher + kauve
  - **chaand ke aage backlit Papa** (seedhi-ghar ki munder, neeche se angle)
  - gali mein arthi (chhat se)
  - **phone torch + dhaaga + bandhe angoothe + ≤ 0.6s aadha chehra**
  - Amma ke kamre mein Manu ki baahon mein Chutki (toota dhaaga; aankhen khulna; munh chhupana)
  - Amma ki nazar darwaze par (≤ 0.6s dhundhli aakriti)
  - niyam ka bada text
  - kalash uthaati Maa + ghanta flash + pill 4/5 → 5/5

## Timeline (asli, `src/generated/S6P4.json`)
| Beat | Shuru (s) |
|---|---|
| naara (pehli awaaz) / recap / hook2 / title | 0.1 / 0.2 / 3.6 / 9.5 |
| premise (khatra) / insert / camera | 11.4 / 13.6 / 16.5 |
| footage / pairudhar / ghuma2 / tez naara | 21.0 / 22.1 / 27.5 / 32.4 |
| kundi "खट" / aajao / sirf-awaaz (kaala) / teen dhabbe | 37.2 / 37.6 / 40.4 / 42.2 |
| Maa "…बंद कर दे" / karvat / lens2 | 43.4 / 44.6 / 45.1 |
| kaali screen / dekh / **JS1** (mudna) | 51.7 / 52.9 / 56.0 |
| bhaage2 / kab / paanch (ginti) / baaki (rahat) | 57.2 / 59.9 / 62.6 / 68.4 |
| palak / chabaana + raakh / chhat khaali / **JS2** | 72.9 / 75.9 / 80.1 / 83.3 |
| raakh / bhookh / hansi / gali mein arthi | 84.1 / 88.8 / 92.7 / 95.8 |
| kamra (rahat) / torch / dhaaga line / **JS3** / kal (andhere mein) | 100.3 / 102.8 / 105.2 / 111.4 / 113.1 |
| amma1b / amma-niyam / Chutki ki aankhen / amma2b | 120.7 / 128.9 / 135.3 / 139.4 |
| jawab / maa / kabse / **cliffhanger** / cta2 / ant | 146.8 / 154.3 / 160.8 / 164.7 / 165.9 / 171.2 |

**Total 2:51.2.** **Gaps:** JS1→JS2 = 27.3s · JS2→JS3 = 28.2s · JS3→cliffhanger = 53.2s.

**Timeline check par zaroor dekho:**
- **Shuruaat:**
  - Pehla segment (recap) `pauseBefore` 0.2, naara 0.1s.
  - Recap ≤ 6s, hook ≤ 6.5s, title gap ≤ 2.2s.
  - Khatra (premise) ≤ 0:35.
- **JS1 45–60s ke andar.** Abhi 54.0 hai, ~6s ka margin. Naye takes (`pairudhar`, `ghuma2`, `lens2`) lambe nikle to pehle ye kaato:
  1. `ghuma2` ke aakhri vaakya ko chhota karo, ya purana `s6p4-ghuma` lo (−2.5s).
  2. Footage ke beech ke pauses.

  **Footage ka 1.8s kaala aur JS1 se pehle ka 1.0s sannata mat kaato.**
- **JS2→JS3 ≥ 25s.** Margin ~3.8s. Kamre ki 3.5s rahat aur khaali paaye ka 1.0s **mat kaato**.
- **Total ≤ 2:55.** Margin ~4.5s. Amma ke naye takes lambe nikle to kaatne ka kram:
  1. gali wali arthi ka shot (2.0s → 1.2s)
  2. montage se pehle ka sannata (1.5s → 1.0s)
  3. title gap (2.0s → 1.6s)
  4. Chutki ki aankhon wala beat (2.5s → 2.0s)

  Amma ka niyam, cliffhanger, ghante ki goonj aur CTA tail **mat kaato**.

## Retention checklist
- **Shuruaat:**
  - recap ≤ 6s (3.2s) ✓
  - hook text frame 0 se, `top` ~420 ✓
  - pehli awaaz 0.1s (naara), pehla segment 0.2s ✓
  - recap + hook captions hidden ✓
  - title ≤ 1.6s, "रात 4/5" + "कंधे 3/4" ✓
- **Pehle 30s:**
  - premise/khatra ~0:11 ✓
  - andhera ✓ (mod ka neela, dehleez ki seedhi, phone ki roshni; hara NV sirf bg/dark/mid se, luma naapna hai)
  - gap ≤ 2.2s ✓
  - har ≤ 10s par tension beat ✓
- **Ginti:** Chutki ki ungliyan 1/5 → 4/5, "एक रात बाकी" (rahat) → usi raat bandhe angoothe + "कल रात…" (dhokha) ✓ · ant mein pill 5/5 ✓
- **Jump scares:**
  - JS1 0:56.0: 👁️ reflection → saaf aam awaaz → hit mudne par → seeti ✓
  - JS2 1:23.3: 🎭 → 💥 upar backlit Papa → kauve + seeti ✓
  - JS3 1:51.4: khaali paaya → torch mein ≤ 0.6s aadha chehra → **kaala** + andhere mein awaaz ✓
  - teeno alag, teeno kahani se jude ✓
  - sirf-awaaz (footage kaala) ✓
  - **koi pakad nahi, koi sir mudna nahi, kuch camera par nahi jhapat-ta, laalten se reveal nahi** ✓
- **S1 nuskha:**
  - Chutki ki awaaz ka safar: kona (pan −0.3, naram) → darwaza (pan 0.5, bulaana) → lens (sabse paas, rote hue) ✓
  - asli Chutki ki saaf, aam awaaz peeche se ✓
  - sannata ✓
  - music sirf Amma ki yaad mein ✓
  - jhoothi rahat sabse bade jhatke (JS3) se theek pehle ✓
- **Kahani:**
  - twist P4 ke andar ✓
  - "कल रात…" se Amma ke paanchvi-raat ke niyam ka mel ✓
  - niyam bola bhi aur likha bhi ✓
  - Manu ke kadam (upar jaane ka kaaran: Chutki ke upar ka khatra) ✓
  - takeaway (phone camera + kaali screen) ✓
  - Papa ka chehra kabhi saaf nahi ✓
- **Ant:**
  - cliffhanger ka apna jhatka (ghanta + hit + laal flash + pill 5/5), kaale par khatam nahi ✓
  - "Maa?" wali bahas sach mein (Chutki munh chhupaati hai) ✓
  - CTA whisper "भाग 5…" ✓
  - end card "PART 5 में…" + teaser + FOLLOW, comment ka sawaal alag ✓
  - loop ✓
- **Continuity:**
  - recap = P3 ka `s6p3-bhaaga.wav` ✓
  - `RecapBend` ✓
  - `FootageRoom`: Manu frame se bahar, ek daraar, teen dhabbe ek ke upar ek ✓
  - footage ki awaaz P3 ke kram mein (tez naara → "खट" → "राम—" → ghisaai → "…बंद कर दे" → karvat) ✓
  - P3 ka "palak" → P4 ki "कल तक पापा बस पलक नहीं झपकाते थे" ✓
  - "चार दिन पहले" ✓
  - `s6p4-kabse` jaisa ka taisa (P5 recap) ✓
  - toota dhaaga dikhta hai (P5 payoff) ✓
  - **P6 ka twist bacha: "rokna" Manu se kahin nahi juda** ✓
  - repetition budget ✓
