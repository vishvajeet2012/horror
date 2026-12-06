# Director ki dramaturgy (video ka dar)

Sundar frame bina dramaturgy ke sirf wallpaper hai. Har part script aur Remotion scene plan isse guzre. Hamari picture SVG/Remotion hai (AI video generator nahi), to ye niyam **shot plan, scene code aur sound mix** par lagte hain.

## 1. Scene formula

```
Scene = kirdaar ki chaahat + rukaawat + jagah ka naksha + nazar par control + editing ki laya
```
- **Chaahat:** is second mein Kabir/narrator kya chahta hai (chaadar baandhna, Chinki ko uthaana).
- **Rukaawat:** kya rokta hai (niyam, andhera, awaaz, bharosemand insaan).
- **Naksha:** kaun kahan, khatra kis taraf, bhaagne ka raasta kis taraf.
- **Nazar:** har frame mein ek focal point (laalten ki lau, kaanch ki patti, haath).
- **Laya:** shot kitna lamba, pause kahan, cut kahan kaate.
Likhne se pehle paanchon ek-ek line mein. Na likh sako to scene taiyaar nahi.

## 2. Har shot ki teen details (aalas = dar khatam)

1. **Mahaul ka dabaav:** jagah ka ek physical fact jo emotion uthaye (laalten ki kaanpti lau, geela farsh, safed chaadar bina hawa ke hilti, ruki ghadi chalti).
2. **Shareer ki chhoti harkat:** emotion ka naam nahi, shareer (mutthi bhinchna, palak kaanpna, gale mein thook nigalna, ungliyan chaukhat par mudna).
3. **Awaaz ya visual motif:** baar-baar aane wala hook jo kahani ki reedh se juda ho (phone ki kaali screen har transition par, "…इधर देख", tik-tik).
Zero detail = filler, ek = patla, teen = mazboot.

**Mana shabd** (script aur scene notes mein): "cinematic", "darawna mahaul", "intense", "epic", "wo dara hua hai" jaise khaali shabd. Inki jagah physical fact likho.

## 3. Three-jobs rule

Har shot kam se kam ek kaam kare, warna hatao:
- emotion badle (kirdaar, viewer, ya rishte mein)
- action aage badhaye (naya event, nayi jaankari, nayi jagah)
- dabaav badhaye (daav, ghadi, jagah tang, gawah aaya)
"Sundar establishing shot" koi kaam nahi.

## 4. Murch Rule of Six (cut kahan ho)

Upar wala neeche walon ke jod se bhaari:
1. **Emotion (51%)** 2. **Kahani (23%)** 3. **Laya (10%)** 4. **Nazar ka raasta (7%)** 5. 2D disha (5%) 6. 3D jagah (4%).
Sirf "speed" ke liye cut = item 3, bina 1–2 ke bekaar.

## 5. Staging, camera, naksha

- **Staging power:** darwaze mein khada kamre ka maalik; kaanch/aks mein dikhne wala door/paraaya; parchhaai mein khada khatra ya gham; khaali jagah = akelapan; tang frame = ghutan. Har scene ka power ek line mein likho.
- **Camera ki wajah (Fincher):** har move ka jawab "kya badla?" Kuch nahi badla to camera ruka. Push-in kisi line par shuru ho aur kisi shareer ki harkat par ruke.
- **Naksha saaf (Spielberg):** jhatke wale tez cuts mein bhi viewer jaane: hero kahan, khatra kahan, raasta kahan. Tez sequence se pehle ek line: "Kabir baayein se daayein, aaina peeche, darwaza daayein."
- **Mahaul kirdaar hai (Kurosawa):** har scene mein ek mahaul ka dabaav chuno aur use emotion uthaane do.

## 6. Teen layer storyboard + retention pass

**Layer 1, beats** (2:20 reel ke liye lambaa karke): Hook (0–5s, problem screen par) → Context (≤ 12s) → Pressure → **Crack** (galat detail) → Acceleration → **Impact** (jhatka/faisla) → Aftermath (sannata/nishaan). Crack aur Impact kabhi mat chhodo. Har part mein ye chakkar 3 baar (har jump scare ek chakkar).

**Layer 2, shot function tag:** Establish · Power · Pressure · Detail · Reaction · Shift · Impact · Aftermath · Exit.

**Layer 3, laya ki seedhi:** `lamba → chhota → chhota → PAUSE → impact`. Impact se pehle ka pause cuts ki speed se zyada zaroori.

**Retention pass (render se pehle, har part):**
- **Mechanical:** premise ek line mein (newcomer dohra sake). Har block ka hona bina caption ke mehsoos ho. Confusion = viewer gaya.
- **Experiential:** runtime ko 5–10s blocks mein baanto; har block ka **ek gift** likho (ek emotion ya jaankari). Do padosi block same gift ("dono tense") = ek kaato ya badlo.
- **Narrative:** har scene agla kya hoga badalta hai; ant mein kirdaar/viewer ki samajh badli hui.
- **Non-progressive test:** har shot/block ke pehle aur aakhri frame par viewer ki haalat + kahani ki haalat. Dono same = kaato (jaan-boojh kar chuna gaya sannata/pause chhod kar).
- **Peak aur final image** dono naam se, time ke saath (peak = sabse bada scare; final image = loop seam ya end card ka shot). Bacha hua aakhri frame final image nahi hota.

## 7. Five anchors (har part ke upar likho)

Ek emotion · ek visual motif · ek anchor object · ek break · ek final image.
Udaharan (S9 P1): emotion = dread · motif = kaali screen mein chehra · object = Kabir ka phone · break = phone ke andar se hatheli · final image = kaali screen mein Kabir ka chehra (frame 0 se juda).

## 8. Shot card (zaroori shots ke liye)

ID · beat (kya badla) · emotion · frame (wide/medium/close/macro) · composition (aks, silhouette, saamne rukaawat) · camera + **wajah** · action · nazar pehle 0.3s mein kahan · duration · cut type (smash/match/J/L) · awaaz · roshni/rang · production note (prop, `src/lib/*` component). Khaali field = adhoori direction.

## 9. Awaaz ka arc (har block)

Har 5–10s block ke liye likho:
1. **Ek feeling** (padosi block se alag, sivaay jaan-boojh kar ruke dar ke).
2. **Diegetic / non-diegetic** label (kamre ki awaaz vs music).
3. **Ek alag awaaz event** (kaanch ki chatak, kadam, saans) ya ek **naam diya hua sannata**.
4. **Boundary par badlaav:** ek stem aaye ya jaaye. Do padosi blocks ki awaaz description badal do, kuch na toote = contrast nahi.
Jaan-boojh kar sannata (impact se pehle) achha hai; bina soche chup = boriyat. AGENTS "Sound & music" ke naap (bed 8–16 dB neeche, scare ≥ +10 dB, koi digital zero nahi) iske upar lagu.

## 10. Montage patterns (scare ke liye)

- **Escalation:** wide → medium → close → macro → reaction close → impact
- **Anxiety:** chehra → cheez → haath → chehra → cheez aur paas → awaaz → achanak sthirta
- **Discovery:** POV → khaali jagah → dhoondhta haath → chhupi cheez → rack focus → reaction
- **Catastrophe:** intezaar → cheez dagmagaye → reaction → girna → impact → sannata

## Director check (har part, bhejne se pehle)

1. Har scene ka formula poora? 2. Har shot mein teen details? 3. Har shot ek kaam karta hai? 4. Har camera move ki wajah? 5. Naksha saaf? 6. Five anchors likhe? 7. Retention pass: har block ka gift alag, peak + final image naam se? 8. Awaaz arc har block mein badla?

---
*Adapted (rewritten in Hinglish, cut down and changed for Remotion horror reels) from `video/references/dramaturgy.md`, `retention.md` and `patterns-and-genres.md` in [Visual Skills](https://github.com/smixs/visual-skills) by Serge Shima ([sergeshima.com](https://sergeshima.com)), licensed CC BY 4.0. Changes: horror/HauntedToons examples, AI-generator prompt syntax removed, channel rules added.*
