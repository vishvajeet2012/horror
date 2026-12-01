// Cover for बत्ती मत बुझाना भाग 1 ("सातवीं परछाईं"): the lantern-lit mud wall with the family's shadows and, by the
// door, the seventh — Badki's tall still shadow with no one in front of it. The lit, block-printed family sits in
// front (humans never read as shadows). Same picture lift as the reel. Nightmare image + the hook, for the reel cover.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { Vignette } from '../lib/effects';
import { Wall7 } from '../lib/bm-p1';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const RED = '#E0242E';
const redGlow = `0 0 26px rgba(255,40,40,0.65), ${OUTLINE}`;

export const S7Cover1: React.FC = () => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <AbsoluteFill style={{ filter: 'brightness(1.7) contrast(1.12)' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <Wall7 t={2.4} id="cv7" z={1.08} fy={1120} badki={1} glowAt={6} glowAmt={0.55} />
      </svg>
    </AbsoluteFill>
    {/* Dark bands so the text reads on top and bottom. */}
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(5,7,12,0.92) 0%, rgba(5,7,12,0.55) 26%, rgba(5,7,12,0) 40%, rgba(5,7,12,0) 70%, rgba(5,7,12,0.85) 84%, rgba(5,7,12,0.96) 100%)' }} />
    <Vignette strength={0.6} />
    <div style={{ position: 'absolute', top: 120, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ position: 'absolute', top: 175, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 150, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.15 }}>बत्ती मत बुझाना</div>
    <div style={{ position: 'absolute', top: 375, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 60, color: '#ff3b3b', textShadow: redGlow }}>PART 1</div>
    <div style={{ position: 'absolute', top: 470, width: 1080, display: 'flex', justifyContent: 'center' }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '6px 32px', borderRadius: 14, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.6)', textShadow: OUTLINE }}>
        लोग 6 · परछाइयाँ 7
      </div>
    </div>
    <div style={{ position: 'absolute', top: 1560, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 56, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.3 }}>
      आज रात दीवार पर परछाइयाँ गिनना…<br /><span style={{ color: '#ff3b3b', textShadow: redGlow }}>एक ज़्यादा हो… तो बत्ती मत बुझाना।</span>
    </div>
    <div style={{ position: 'absolute', top: 1790, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 42, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
