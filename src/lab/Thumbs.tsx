// Reel covers for तेरह दिन in काठ-छाप: a frame from the part with the series name, "भाग N" big in red and the
// part's title. All text sits inside the 3:4 profile-grid crop (y 240–1680).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { FlatHand, INK, PAPER, PrintFrame, RED, Saankal, T1, WoodDefs } from '../lib/wc';
import { MirrorScene } from '../lib/wc-p1';
import { ChairFigure } from '../lib/wc-p2';
import { PhotoScare } from '../lib/wc-p3';
import { MirrorScare } from '../lib/wc-p4';

const OUTLINE = '0 0 6px #000, 0 0 6px #000, 0 4px 10px #000, 0 0 30px rgba(0,0,0,0.95)';

const Cover: React.FC<{ part: number; title: string; tag?: string; children: React.ReactNode }> = ({ part, title, tag, children }) => (
  <AbsoluteFill style={{ background: INK }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
      <WoodDefs frame={0} />
      <g filter="url(#wcRough)">{children}</g>
      <rect x={0} y={1180} width={1080} height={740} fill={INK} opacity={0.55} />
      <rect x={0} y={215} width={1080} height={210} fill={INK} opacity={0.5} />
      <PrintFrame />
    </svg>
    <div style={{ position: 'absolute', top: 250, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 120, color: PAPER, textShadow: OUTLINE }}>तेरह दिन</div>
    <div style={{ position: 'absolute', top: 1230, width: 1080, display: 'flex', justifyContent: 'center' }}>
      <div style={{ fontFamily: FONT.title, fontSize: 190, lineHeight: 1.1, color: RED, padding: '0 50px', border: `8px solid ${PAPER}`, background: INK, textShadow: '0 0 4px #000' }}>भाग {part}</div>
    </div>
    <div style={{ position: 'absolute', top: 1500, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 96, color: PAPER, textShadow: OUTLINE }}>{title}</div>
    {tag && <div style={{ position: 'absolute', top: 1180, width: 1080, display: 'flex', justifyContent: 'center' }}><div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, letterSpacing: 6, color: INK, background: PAPER, padding: '2px 26px' }}>{tag}</div></div>}
  </AbsoluteFill>
);

// Part 1: Kamla's reflection smiling at her with red eyes while hands slam the glass from inside.
export const S3Thumb1: React.FC = () => (
  <Cover part={1} title="क़ातिल कौन है?"><g transform="translate(540 820) scale(1.18) translate(-540 -790)"><MirrorScene t={7.25} start={0} slam={7.0} /></g></Cover>
);

// Part 2: the black figure in his chair, milk running out of its mouth.
export const S3Thumb2: React.FC = () => (
  <Cover part={2} title="दूध का गिलास"><g transform="translate(0 -170)"><ChairFigure t={0.4} p={0.55} /></g></Cover>
);

// Part 3: the scratched-out face in the photograph, screaming.
export const S3Thumb3: React.FC = () => (
  <Cover part={3} title="तुलसी के नीचे"><g transform="translate(0 -130)"><PhotoScare t={0.3} p={0.8} /></g></Cover>
);

// Part 4: Babuji smiling in the mirror, the scratched-face girl screaming at his ear.
export const S3Thumb4: React.FC = () => (
  <Cover part={4} title="वसीयत का सच"><g transform="translate(0 -120)"><MirrorScare t={0.37} p={0.62} /></g></Cover>
);

// Part 5: the kothri door chained shut from outside; small fingernail scratches and little wet hands on it
// from inside, water seeping out under it.
export const S3Thumb5: React.FC = () => (
  <Cover part={5} title="आख़िरी हिसाब" tag="FINAL">
    <g transform="translate(0 -60)">
      <Saankal p={1} t={0} />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 330 + (i % 7) * 70 + (i > 6 ? 30 : 0), y = 860 + (i > 6 ? 110 : 0);
        return <path key={i} d={`M ${x} ${y} l ${-8 + (i % 3) * 6} 120 M ${x + 14} ${y + 10} l ${-4 + (i % 2) * 6} 110 M ${x + 28} ${y} l ${2 - (i % 3) * 4} 126`} stroke={PAPER} strokeWidth={3} />;
      })}
      <FlatHand x={420} y={1080} s={0.6} rot={-8} />
      <FlatHand x={650} y={1020} s={0.55} rot={12} />
      <rect x={60} y={1820} width={960} height={20} fill={PAPER} opacity={0.8} />
      {[0, 1, 2].map((k) => <ellipse key={k} cx={540 + (k - 1) * 260} cy={1880} rx={200} ry={26} fill={T1} stroke={PAPER} strokeWidth={3} />)}
    </g>
  </Cover>
);
