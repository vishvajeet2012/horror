// Story 6 (चौथा कंधा) Parts 1–6: the reel covers (Hindi) and the Instagram Story "new part is up" cards (Hinglish).
// Pictures come from each part's own scenes (stable exports only):
//   P1  HookCot: the sleeper's feet toward the door, three pairs of bare feet in the light under it.
//   P2  ChutkiPull: eight-year-old Chutki in the fog, the bier's pole on her small shoulder.
//   P3  Register: the burnt register of the dead, "मनु मिश्रा" struck through in red.
//   P4  The hidden phone's night vision (ck-p4 FootageRoom's palette and hood): the door open a crack, three white
//       hooded faces stacked in it, the kundi chain hanging loose. Drawn here so Chutki is never in frame
//       (P4 answers "who opened the kundi" itself).
// No spoilers: no Papa, no Manu at the fourth corner, no Chutki at the door.
// Covers keep all text inside the profile grid's 3:4 crop (y 240–1680).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { Vignette } from '../lib/effects';
import { Zoom } from '../lib/ut-p1';
import { HookCot } from '../lib/ck-p1v2';
import { ChutkiPull } from '../lib/ck-p2v2';
import { Register } from '../lib/ck-t';
import { FeetStay } from '../lib/ck-p5';

type Part = 1 | 2 | 3 | 4 | 5 | 6;

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const RED = '#E0242E';
const redGlow = `0 0 26px rgba(255,40,40,0.65), ${OUTLINE}`;
const center: React.CSSProperties = { position: 'absolute', width: 1080, textAlign: 'center' };

// P4's night-vision palette (same values as ck-p4's footage) and its bearer hood (ck-p4 keeps both private).
const NV = { bg: '#020a04', dark: '#05160a', mid: '#0f3416', soft: '#1f5a26', light: '#4e9a52', hi: '#c4f7bd' };
const Hood: React.FC<{ fill: string; hollow: string }> = ({ fill, hollow }) => (
  <g>
    <path d="M -120 120 C -112 60 -96 30 -82 2 C -88 -84 -46 -118 0 -118 C 46 -118 88 -84 82 2 C 96 30 112 60 120 120 Q 60 104 0 108 Q -60 104 -120 120 Z" fill={fill} />
    <path d="M -54 -40 Q -34 -48 -8 -34 Q -12 -6 -32 -2 Q -52 -6 -54 -40 Z" fill={hollow} />
    <path d="M 50 -36 Q 32 -44 10 -30 Q 12 -4 30 -2 Q 48 -8 50 -36 Z" fill={hollow} />
    <path d="M -22 40 Q 0 28 24 42 Q 0 54 -22 40 Z" fill={hollow} opacity={0.8} />
  </g>
);

// P4: the hidden phone's night-vision picture of the door, open a crack: three white hooded faces stacked in the
// gap, the leaves hiding their sides; the kundi chain hanging loose. y0 = centre of the middle face; gap = spacing.
const NVDoor: React.FC<{ y0: number; gap: number; s: number }> = ({ y0, gap, s }) => {
  const top = y0 - gap - 330, bot = y0 + gap + 330;
  return (
    <g>
      <defs>
        <radialGradient id="s6nvbg" cx="52%" cy="55%" r="70%">
          <stop offset="0%" stopColor={NV.mid} />
          <stop offset="100%" stopColor={NV.bg} />
        </radialGradient>
        <linearGradient id="s6nvgap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={NV.light} />
          <stop offset="50%" stopColor={NV.hi} stopOpacity={0.55} />
          <stop offset="100%" stopColor={NV.light} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#s6nvbg)" />
      {/* The light of the lane in the gap. */}
      <rect x={478} y={top} width={164} height={bot - top} fill="url(#s6nvgap)" opacity={0.75} />
      {/* Three hoods stacked in the gap, quite still. */}
      {[-1, 0, 1].map((k) => (
        <g key={k} transform={`translate(${560 + k * 5} ${y0 + k * gap}) scale(${s})`}><Hood fill={NV.hi} hollow={NV.bg} /></g>
      ))}
      {/* The two leaves, hiding the sides of the faces; studs; the left leaf nearer (wider). */}
      <polygon points={`90,${top - 40} 492,${top} 492,${bot} 90,${bot + 40}`} fill={NV.dark} />
      <polygon points={`628,${top} 930,${top + 40} 930,${bot - 40} 628,${bot}`} fill="#04120a" />
      {Array.from({ length: 6 }).map((_, r) => [180, 300, 420].map((x) => <circle key={`${r}${x}`} cx={x} cy={top + 90 + r * ((bot - top - 180) / 5)} r={9} fill={NV.light} opacity={0.5} />))}
      {Array.from({ length: 6 }).map((_, r) => [700, 800, 890].map((x) => <circle key={`${r}r${x}`} cx={x} cy={top + 110 + r * ((bot - top - 220) / 5)} r={7} fill={NV.light} opacity={0.35} />))}
      <line x1={492} y1={top} x2={492} y2={bot} stroke={NV.hi} strokeWidth={4} opacity={0.5} />
      <line x1={628} y1={top} x2={628} y2={bot} stroke={NV.hi} strokeWidth={3} opacity={0.35} />
      {/* The kundi: its chain hanging loose off the right leaf, unhooked. */}
      {Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={640 + Math.sin(i * 0.5) * 6} cy={top + 120 + i * 26} rx={9} ry={14} fill="none" stroke={NV.hi} strokeWidth={4} opacity={0.85} />)}
      <circle cx={644} cy={top + 120 + 7 * 26 + 6} r={16} fill="none" stroke={NV.hi} strokeWidth={5} opacity={0.85} />
      {/* Threshold, with the lane light spilling in. */}
      <rect x={60} y={bot + 20} width={960} height={26} fill={NV.soft} opacity={0.6} />
      <polygon points={`478,${bot + 46} 642,${bot + 46} 760,1920 360,1920`} fill={NV.light} opacity={0.18} />
      {/* Picture noise and scan lines. */}
      {Array.from({ length: 50 }).map((_, i) => <rect key={`n${i}`} x={(i * 389) % 1080} y={(i * 727) % 1920} width={3 + (i % 3)} height={2} fill={NV.hi} opacity={0.25} />)}
      {Array.from({ length: 96 }).map((_, i) => <rect key={i} x={0} y={i * 20} width={1080} height={3} fill="#000" opacity={0.2} />)}
    </g>
  );
};

// P5: the kalash wrapped in red cloth, held in two pairs of hands in a cold, dark gali by diya light. The name on it
// is only yellow ink strokes, nothing legible (no spoiler: the cover never says whose it is). cy = kalash centre.
const KalashCover: React.FC<{ cy: number }> = ({ cy }) => (
  <g>
    <defs>
      <radialGradient id="s6kg" cx="50%" cy="62%" r="62%">
        <stop offset="0%" stopColor="#7a3a14" stopOpacity={0.75} />
        <stop offset="45%" stopColor="#2a1408" stopOpacity={0.5} />
        <stop offset="100%" stopColor="#08070a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="#08070a" />
    <rect width={1080} height={1920} fill="url(#s6kg)" />
    {/* Maa's white saree behind, sagging into the lap. */}
    <path d="M 40 1920 Q 110 1320 260 1210 L 820 1210 Q 970 1320 1040 1920 Z" fill="#c9c2b6" opacity={0.55} />
    <g transform={`translate(540 ${cy}) scale(0.85)`}>
      <ellipse cx={0} cy={40} rx={310} ry={285} fill="#6a3a1e" />
      <path d="M -310 20 Q -282 -255 0 -272 Q 282 -255 310 20 Q 226 132 0 148 Q -226 132 -310 20 Z" fill="#9a1620" />
      <path d="M -310 20 Q -226 132 0 148 Q 226 132 310 20" stroke="#c09a42" strokeWidth={15} fill="none" />
      <rect x={-104} y={-360} width={208} height={104} rx={15} fill="#5a3218" />
      <path d="M -122 -282 Q 0 -254 122 -282" stroke="#d8c890" strokeWidth={9} fill="none" />
      {/* Yellow ink, unreadable. */}
      <path d="M -150 -40 q 20 -34 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0" stroke="#f2d27a" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.9} />
      <path d="M -96 52 q 18 -30 36 0 t 36 0 t 36 0 t 36 0 t 36 0" stroke="#f2d27a" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.9} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <ellipse cx={sd * 306} cy={58} rx={72} ry={94} fill="#9a7a62" />
          {[0, 1, 2, 3].map((k) => <rect key={k} x={sd > 0 ? 232 : -280} y={-8 + k * 44} width={48} height={34} rx={17} fill="#a8866c" />)}
        </g>
      ))}
    </g>
    {/* Cold breath rising off the kalash (the gali is freezing). */}
    {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={470 + i * 34 + (i % 2) * 18} cy={cy - 420 - i * 58} rx={34 + i * 12} ry={20 + i * 7} fill="#cfd8e6" opacity={0.2 - i * 0.03} />)}
    {/* A diya's glow low in the corner. */}
    <ellipse cx={170} cy={1600} rx={150} ry={46} fill="#e89a3a" opacity={0.35} />
    <ellipse cx={170} cy={1560} rx={18} ry={34} fill="#ffd27a" opacity={0.9} />
  </g>
);

// The picture of each part, placed for a cover or for a story card (whose clear band sits lower).
const Picture: React.FC<{ part: Part; story?: boolean }> = ({ part, story = false }) => {
  const t = 2.4;
  if (part === 5) return <KalashCover cy={story ? 1190 : 1030} />;
  // P6 (finale): his feet on the bier, pointing at the door with light under it. No hands, no twist.
  if (part === 6) return <g transform={`translate(0 ${story ? 110 : 0})`}><FeetStay t={t} reach={0} stop={0} /><rect y={1560} width={1080} height={360} fill="#0b0d12" /></g>;
  if (part === 1) return <g transform={`translate(0 ${story ? 60 : 0})`}><HookCot t={t} pairs={3} pairsOp={1} cloth={0.55} z={1.18} cy={1180} /></g>;
  if (part === 2) {
    // Chutki's face is at y ≈ 1043 in ChutkiPull's frame; put it at 1010 (cover) / 1090 (story).
    const z = 1.05, faceTo = story ? 1090 : 1010;
    return (
      <Zoom z={z} cx={560} cy={1043 - (faceTo - 960) / z}>
        <ChutkiPull t={3.1} talk={0.25} pull={0} />
      </Zoom>
    );
  }
  if (part === 3) return <g transform={`translate(0 ${story ? 60 : 0})`}><Register t={t} p={0.55} strike={1} /></g>;
  return story ? <NVDoor y0={1140} gap={200} s={0.86} /> : <NVDoor y0={1010} gap={228} s={0.94} />;
};

const LIFT: Record<Part, string> = {
  1: 'brightness(1.75) contrast(1.1)',
  2: 'brightness(1.25) contrast(1.1)',
  3: 'brightness(1.0) contrast(1.05)',
  4: 'brightness(1.05) contrast(1.1)',
  5: 'brightness(1.25) contrast(1.1)',
  6: 'brightness(1.35) contrast(1.1)',
};

const COVER_TEXT: Record<Part, { pill: string; line1: string; line2: string }> = {
  1: { pill: 'रात 1/5 · कंधे 3/4', line1: 'आपके पैर… किस तरफ़ हैं?', line2: 'दरवाज़े की तरफ़ हैं… तो घुमा लो।' },
  2: { pill: 'रात 2/5 · कंधे 3/4', line1: '8 साल की चुटकी… अर्थी उठाने चली।', line2: '"किसी को तो कंधा देना है!"' },
  3: { pill: 'रात 3/5 · कंधे 3/4', line1: 'मुर्दों के रजिस्टर में… मेरा नाम था।', line2: 'पर मैं तो ज़िंदा हूँ…?' },
  4: { pill: 'रात 4/5', line1: 'रात 2:47… छुपे कैमरे में ये दिखा।', line2: 'कुंडी अंदर से किसने खोली?' },
  5: { pill: 'रात 5/5 · पहला पहर', line1: 'माँ ने लाल कपड़े वाला कलश उठाया…', line2: 'उस पर किसका नाम था?' },
  6: { pill: 'रात 5/5 · आख़िरी भाग', line1: 'आपका कोई अपना जाना चाहे…', line2: 'तो आप जाने दोगे?' },
};

// Night-vision camera overlay for P4 (unzoomed, so it reads at thumbnail size).
const RecOverlay: React.FC<{ top: number }> = ({ top }) => (
  <div style={{ position: 'absolute', left: 70, top, display: 'flex', alignItems: 'center', gap: 14, fontFamily: 'Consolas, monospace', fontSize: 40, color: '#c8ffd0', textShadow: '0 0 8px #000' }}>
    <span style={{ width: 26, height: 26, borderRadius: 13, background: RED, boxShadow: '0 0 14px rgba(224,36,46,0.9)', display: 'inline-block' }} />
    REC · 02:47:13
  </div>
);

export const S6Cover: React.FC<{ part: Part }> = ({ part }) => {
  const c = COVER_TEXT[part];
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <AbsoluteFill style={{ filter: LIFT[part] }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Picture part={part} /></svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(5,7,12,0.96) 0%, rgba(5,7,12,0.85) 22%, rgba(5,7,12,0.2) 38%, rgba(5,7,12,0) 46%, rgba(5,7,12,0) 64%, rgba(5,7,12,0.85) 74%, rgba(5,7,12,0.97) 100%)' }} />
      <Vignette strength={0.55} />
      {part === 4 && <RecOverlay top={720} />}
      <div style={{ ...center, top: 262, fontFamily: FONT.title, fontSize: 168, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.15 }}>चौथा कंधा</div>
      <div style={{ ...center, top: 470, fontFamily: FONT.caption, fontWeight: 800, fontSize: 70, color: '#ff3b3b', textShadow: redGlow, letterSpacing: 2 }}>PART {part}</div>
      <div style={{ ...center, top: 578, display: 'flex', justifyContent: 'center' }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#fff', padding: '6px 30px', borderRadius: 14, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.6)', textShadow: OUTLINE }}>{c.pill}</div>
      </div>
      <div style={{ ...center, top: 1372, fontFamily: FONT.caption, fontWeight: 800, fontSize: 58, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.32 }}>
        {c.line1}<br /><span style={{ color: '#ff3b3b', textShadow: redGlow }}>{c.line2}</span>
      </div>
      <div style={{ ...center, top: 1590, fontFamily: FONT.caption, fontWeight: 800, fontSize: 38, color: '#ffffff', opacity: 0.8, textShadow: OUTLINE }}>@hauntedtoons.horror</div>
    </AbsoluteFill>
  );
};

// Instagram Story card, Hinglish (Roman) text; the series title stays in Devanagari like on the reels.
// Instagram covers the top ~220 px and the bottom ~180 px, so all text sits between. The arrow at the top-left
// points at the avatar/name: tapping it opens the profile, where the reel is.
export const S6Story: React.FC<{ part: Part }> = ({ part }) => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <AbsoluteFill style={{ filter: LIFT[part] }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Picture part={part} story /></svg>
    </AbsoluteFill>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(5,7,12,0.95) 0%, rgba(5,7,12,0.75) 32%, rgba(5,7,12,0) 46%, rgba(5,7,12,0) 66%, rgba(5,7,12,0.88) 76%, rgba(5,7,12,0.97) 100%)' }} />
    <Vignette strength={0.6} />
    {part === 4 && <RecOverlay top={1240} />}

    <svg width={1080} height={420} viewBox="0 0 1080 420" style={{ position: 'absolute', left: 0, top: 0 }}>
      <path d="M 300 318 C 220 312, 150 280, 128 214" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 10px rgba(255,40,40,0.7))' }} />
      <path d="M 96 246 L 124 196 L 162 238" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{ position: 'absolute', left: 318, top: 282, fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#fff', textShadow: OUTLINE }}>Naam pe tap karo</div>

    <div style={{ ...center, top: 400, display: 'flex', justifyContent: 'center' }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 54, color: '#fff', padding: '8px 36px', borderRadius: 40, background: RED, boxShadow: '0 0 40px rgba(224,36,46,0.7)', letterSpacing: 2 }}>● NAYA BHAAG AA GAYA</div>
    </div>
    <div style={{ ...center, top: 522, fontFamily: FONT.title, fontSize: 156, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.15 }}>चौथा कंधा</div>
    <div style={{ ...center, top: 716, fontFamily: FONT.caption, fontWeight: 800, fontSize: 38, color: '#cfd8e6', textShadow: OUTLINE, letterSpacing: 6 }}>CHAUTHA KANDHA</div>
    <div style={{ ...center, top: 768, fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#ff3b3b', textShadow: redGlow, letterSpacing: 3 }}>PART {part}</div>

    <div style={{ ...center, top: 1470, display: 'flex', justifyContent: 'center' }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '6px 34px', borderRadius: 14, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.6)', textShadow: OUTLINE }}>{part === 6 ? 'Raat 5/5 · aakhri bhaag' : `Raat ${part}/5${part === 5 ? ' · pehla pahar' : ''}`}</div>
    </div>
    <div style={{ ...center, top: 1575, fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#f4f4f4', textShadow: OUTLINE }}>Profile pe jaake dekho 👆</div>
    <div style={{ ...center, top: 1672, fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
