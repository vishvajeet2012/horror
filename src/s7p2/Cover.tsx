// Cover for बत्ती मत बुझाना भाग 2 ("बिना परछाईं"). Two pictures to choose from (prop `v`):
//  'eyes': the part's nightmare image — the khaali Munni lying still, her eyes snapped onto Deepu.
//  'soot' (default, the published cover): "भैया बु…" scratched into the lantern soot right by Deepu's lit face.
// Same picture lift as the reel. Text inside the reel-cover safe area.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { Vignette } from '../lib/effects';
import { Eyes2, Soot2 } from '../lib/bm-p2';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const RED = '#E0242E';
const redGlow = `0 0 26px rgba(255,40,40,0.65), ${OUTLINE}`;
const center: React.CSSProperties = { position: 'absolute', width: 1080, textAlign: 'center' };

export const S7Cover2: React.FC<{ v?: 'eyes' | 'soot' }> = ({ v = 'soot' }) => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <AbsoluteFill style={{ filter: 'brightness(1.7) contrast(1.12)' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {v === 'eyes'
          ? <Eyes2 t={2.4} lx={1250} look={1} open={1} z={1.3} />
          : <Soot2 t={2.4} smudge={0.72} face={1} nail={1} bu={1} z={1.3} fx={520} fy={960} />}
      </svg>
    </AbsoluteFill>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(5,7,12,0.92) 0%, rgba(5,7,12,0.55) 26%, rgba(5,7,12,0) 40%, rgba(5,7,12,0) 70%, rgba(5,7,12,0.85) 84%, rgba(5,7,12,0.96) 100%)' }} />
    <Vignette strength={0.6} />
    <div style={{ ...center, top: 120, fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ ...center, top: 175, fontFamily: FONT.title, fontSize: 150, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.15 }}>बत्ती मत बुझाना</div>
    <div style={{ ...center, top: 375, fontFamily: FONT.caption, fontWeight: 800, fontSize: 60, color: '#ff3b3b', textShadow: redGlow }}>PART 2</div>
    <div style={{ ...center, top: 470, display: 'flex', justifyContent: 'center' }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '6px 32px', borderRadius: 14, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.6)', textShadow: OUTLINE }}>
        मुन्नी: रात 2/3
      </div>
    </div>
    <div style={{ ...center, top: 1560, fontFamily: FONT.caption, fontWeight: 800, fontSize: 56, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.3 }}>
      {v === 'eyes'
        ? <>उसका शरीर सो रहा था…<br /><span style={{ color: '#ff3b3b', textShadow: redGlow }}>पर आँखें मुझे देख रही थीं।</span></>
        : <>दीवार पर लिखा था… "भैया बु…"<br /><span style={{ color: '#ff3b3b', textShadow: redGlow }}>आगे क्या लिखना चाहती थी?</span></>}
    </div>
    <div style={{ ...center, top: 1790, fontFamily: FONT.caption, fontWeight: 800, fontSize: 42, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
