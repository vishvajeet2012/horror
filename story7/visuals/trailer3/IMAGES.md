# बत्ती मत बुझाना · PART 3 · 30 second trailer: images (Grok)

Saari images **9:16 portrait** (jitna bada ho sake, kam se kam 1080×1920). Banne ke baad
`D:\horror\story7\visuals\trailer3\` mein **isi naam se** save karo (`.png` ya `.jpg`, dono chalega).

## Sabse zaroori: background ka niyam
Grok aksar asli transparent PNG nahi deta (peeche grey-white khaane chhap dega). Isliye har image ka background
neeche likhe tareeke se banwao. Code khud background hata dega:

| Type | Background | Code kya karega |
|---|---|---|
| **BG** (poora seen) | Poora frame bhara hua | Seedha lagega |
| **KIRDAAR** | **Saada hara (#00FF00)**, bina parchhaai ke | Hara hata dega |
| **PARCHHAAI** | **Saada safed**, sirf kaali shakal | Safed apne aap gayab (multiply) |
| **ROSHNI** | **Saada kaala** | Kaala apne aap gayab (screen) |

## Ek jaisa look rakhne ke liye
- **Style ka reference:** `s7-style-ref-1.png` aur `s7-style-ref-2.png` (Downloads mein) Story 7 Part 2 ke frame hain.
  Har prompt ke saath Grok ko inme se ek image do aur likho "same art style as the reference image".
- Har prompt ke ant mein ye **style line** lagao:
  ```
  , flat 2D cartoon illustration, simple clean shapes, minimal detail, Rajasthani Thar desert village at night, warm orange oil-lamp light, deep black shadows, muted ochre, maroon and mustard colors, no text, no watermark, vertical 9:16
  ```
- **Ek hi cheez ke do roop** (Dadi normal → cheekhti, deewar saadi → ubhri → tooti): pehli image banao, phir
  **usi image ko Grok mein edit** karke doosra roop banwao. Naya prompt dene se chehra ya deewar badal jayegi.
- **Roshni:** BG images mein lamp ki tez roshni mat banwao ("dim, evenly lit"). Diye ki kaanpti roshni code daalega.
  Image mein roshni pehle se hui to code wali roshni se mel nahi khayegi.

---

## BG: poore seen (5)

| # | File | Prompt |
|---|---|---|
| 1 | `bg-room.png` | interior of a Rajasthani mud hut at night, a cow-dung plastered mud wall fills the upper two-thirds of the frame, a few thin cracks, a black soot streak above a small wall niche, an old small mirror hanging on a wooden peg turned to face the wall, bare mud floor in the lower third, three small clay oil lamps placed in a triangle on the floor (unlit), empty room, no people, dim and evenly lit, low contrast |
| 2 | `bg-wall.png` | close-up of the same cow-dung plastered mud wall, filling the whole frame, rough texture, thin cracks, a faint soot stain, dim and evenly lit, no people, no objects |
| 3 | `bg-wall-bulge.png` | **(edit of #2)** the same wall, but the mud is bulging outward in the shape of a hand pressing from inside the wall, fingers and palm clearly outlined, thin cracks around it |
| 4 | `bg-wall-crack.png` | **(edit of #3)** the same bulge, now cracked open, mud flaking and chunks falling, dark gap behind the cracks |
| 5 | `bg-floor.png` | low angle close view of a bare mud floor at night, three small clay oil lamps (diya) in a triangle, unlit, dim and evenly lit, no people |

## KIRDAAR: hare (#00FF00) background par (5)

| # | File | Prompt |
|---|---|---|
| 6 | `deepu-sit.png` | full body of a 15 year old Indian village boy sitting cross-legged on the floor facing the camera, back straight as if against a wall, wide scared eyes, plain off-white kurta, brown woollen shawl, on a flat pure green #00FF00 background, no shadow on the background |
| 7 | `deepu-face.png` | **(same boy)** close-up of his face and shoulders, sweat on the forehead, eyes glancing hard to the left without turning the head, terrified, on a flat pure green #00FF00 background |
| 8 | `dadi-lantern.png` | full body of a 78 year old Rajasthani grandmother sitting on the floor, three-quarter side view, maroon odhni with small gold flower motifs and a yellow border covering her head, wrinkled face, holding a lit hurricane lantern in her lap, stern, on a flat pure green #00FF00 background |
| 9 | `dadi-shout.png` | **(edit of #8)** the same grandmother, mouth wide open shouting, one hand raised pointing, eyes angry and afraid |
| 10 | `munni-sit.png` | full body of an 8 year old Indian village girl sitting very still on the floor facing the camera, eyes open and blank, staring at nothing, pale, two small braids, faded mustard frock, on a flat pure green #00FF00 background |

## PARCHHAAI: safed background par sirf kaali shakal (4)

| # | File | Prompt |
|---|---|---|
| 11 | `shadow-deepu.png` | solid black silhouette of a boy sitting cross-legged with a shawl, like a shadow cast on a wall, slightly stretched and soft-edged, on a plain pure white background, nothing else |
| 12 | `shadow-odhni.png` | solid black silhouette of a tall thin woman with a long veil (odhni) over her head and a long braid, standing, arms slightly away from the body, long fingers, stretched tall like a shadow on a wall, soft edges, on a plain pure white background, nothing else |
| 13 | `shadow-hand.png` | solid black silhouette of a very long thin arm and hand reaching horizontally to the right, bony grasping fingers, like a shadow sliding on a floor, on a plain pure white background, nothing else |
| 14 | `shadow-crowd.png` | solid black silhouettes of many people crowded together, only heads and shoulders, overlapping, some tall some small, like shadows on a wall, soft edges, on a plain pure white background, nothing else |

## ROSHNI: kaale background par (2)

| # | File | Prompt |
|---|---|---|
| 15 | `flame.png` | a single small oil-lamp flame, warm orange and yellow, soft glow, vertical, centered, on a plain pure black background, nothing else |
| 16 | `dust.png` | falling dust and small dry mud particles, scattered, light brown, on a plain pure black background, nothing else |

---

**Kam images se bhi chalega:** sabse zaroori 1, 2, 3, 6, 8, 11, 12, 15 hain. Jo image nahi hogi, uski jagah trailer mein
dhundhla placeholder dikhega (render ho jayega), aur image aate hi wahi jagah bhar jayegi.
