// Reel covers for बत्ती मत बुझाना parts 3–5, PNG only (the parts' own Grok images). Same text layout as the
// Part 2 cover (src/s7p2/Cover.tsx) so the profile grid reads as one series. One composition, one frame per part
// (frame 0 = P3, 1 = P4, 2 = P5), so all three render from a single bundle.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FONT } from '../lib/fonts';
import { Vignette } from '../lib/effects';
import { makePngKit, OUTLINE as KIT_OUTLINE } from '../lib/png-kit';

const { Pic } = makePngKit(
  ['story7/visuals/part5', 'story7/visuals/part4', 'story7/visuals/part3', 'story7/visuals/trailer3'],
  ['deepu-sit', 'badki-corner'],
);

const OUTLINE = KIT_OUTLINE;
const RED = '#E0242E';
const redGlow = `0 0 26px rgba(255,40,40,0.65), ${OUTLINE}`;
const center: React.CSSProperties = { position: 'absolute', width: 1080, textAlign: 'center' };

const Frame: React.FC<{ part: number; pill: string; line1: string; line2: string; children: React.ReactNode }> = ({ part, pill, line1, line2, children }) => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <AbsoluteFill>{children}</AbsoluteFill>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(5,7,12,0.92) 0%, rgba(5,7,12,0.55) 26%, rgba(5,7,12,0) 40%, rgba(5,7,12,0) 70%, rgba(5,7,12,0.85) 84%, rgba(5,7,12,0.96) 100%)' }} />
    <Vignette strength={0.6} />
    <div style={{ ...center, top: 120, fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ ...center, top: 175, fontFamily: FONT.title, fontSize: 150, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.15 }}>बत्ती मत बुझाना</div>
    <div style={{ ...center, top: 375, fontFamily: FONT.caption, fontWeight: 800, fontSize: 60, color: '#ff3b3b', textShadow: redGlow }}>PART {part}</div>
    <div style={{ ...center, top: 470, display: 'flex', justifyContent: 'center' }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '6px 32px', borderRadius: 14, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.6)', textShadow: OUTLINE }}>{pill}</div>
    </div>
    <div style={{ ...center, top: 1560, fontFamily: FONT.caption, fontWeight: 800, fontSize: 56, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.3 }}>
      {line1}<br /><span style={{ color: '#ff3b3b', textShadow: redGlow }}>{line2}</span>
    </div>
    <div style={{ ...center, top: 1790, fontFamily: FONT.caption, fontWeight: 800, fontSize: 42, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);

// P3 "तीन दीये": the mud wall pushed out by a palm from inside, right behind Deepu.
const Cover3: React.FC = () => (
  <Frame part={3} pill="मुन्नी: रात 3/3" line1="पीछे दीवार से… किसी ने हथेली दबाई।" line2="अभी… पीछे मत देखना।">
    <div style={{ position: 'absolute', inset: 0, filter: 'brightness(0.78) contrast(1.1) saturate(0.9)' }}>
      <Pic name="bg-wall-bulge" style={{ transform: 'scale(1.12)', transformOrigin: '50% 38%' }} />
      <Pic name="deepu-sit" kind="char" box={{ x: 90, y: 520, w: 900, h: 1600 }} />
    </div>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 92%, rgba(255,150,60,0.22) 0%, rgba(0,0,0,0) 70%)', mixBlendMode: 'screen' }} />
  </Frame>
);

// P4 "ढाणी की बत्तियाँ": five pairs of bare feet around Deepu's, and only one shadow on the sand.
const Cover4: React.FC = () => (
  <Frame part={4} pill="रात 4/10" line1="मेरे चारों तरफ़… पाँच जोड़ी पैर।" line2="पर परछाईं सिर्फ़ एक।">
    <div style={{ position: 'absolute', inset: 0, filter: 'brightness(0.95) contrast(1.12)' }}>
      <Pic name="bg-feet" style={{ transform: 'scale(1.18)', transformOrigin: '50% 52%' }} />
    </div>
  </Frame>
);

// P5 "एक पल देर": in the lantern glass, the reflection of a girl in an odhni sitting in the corner.
const Cover5: React.FC = () => (
  <Frame part={5} pill="तीलियाँ: 5" line1="लालटेन के शीशे में… कोने में कोई बैठी थी।" line2="माँ की आवाज़ में लोरी गा रही थी।">
    <div style={{ position: 'absolute', inset: 0, filter: 'brightness(0.9) contrast(1.1)' }}>
      <Pic name="bg-lantern-glass" style={{ transform: 'scale(1.1)', transformOrigin: '50% 48%' }} />
      {/* the reflection: faint, slightly soft, cooler than the room, inside the glass */}
      <Pic name="badki-corner" kind="char" box={{ x: 300, y: 560, w: 470, h: 836 }}
        style={{ opacity: 0.5, filter: 'blur(1.5px) brightness(0.75) saturate(0.6) hue-rotate(-12deg)', mixBlendMode: 'screen' }} />
    </div>
  </Frame>
);

export const S7Covers345: React.FC = () => {
  const f = useCurrentFrame();
  return f === 0 ? <Cover3 /> : f === 1 ? <Cover4 /> : <Cover5 />;
};
