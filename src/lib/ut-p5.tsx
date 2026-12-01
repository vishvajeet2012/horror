// Story 5 (उतारा) Part 5 "सातवाँ फेरा" shots. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';
import { Smoke } from './props';
import { ALTA, Ankit, Bua, Doll, ease, FogBank, Ghoonghat, GOLD, Guddi, Hand, MehndiHand, mixHex, Peepal, RED, SINDOOR, Utaara } from './ut';
import { NightSky, Zoom } from './ut-p1';
import { BuaUnder, Glow, Mandap } from './ut-p4';

const BUA_SKIN = '#a8704e', BUA_SLEEVE = '#5a1420', HIS_SKIN = '#b98463', HIS_SLEEVE = '#6a2a30';

// Red and gold glass bangles on a <Hand>'s wrist (same x / y / rot / s as the hand).
const Bangles: React.FC<{ x: number; y: number; rot: number; s: number; n?: number }> = ({ x, y, rot, s, n = 4 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {Array.from({ length: n }).map((_, b) => <rect key={b} x={-78} y={-4 + b * 13} width={156} height={9} rx={4} fill={b % 2 ? GOLD : '#c0141e'} />)}
  </g>
);

// Behind the close-ups at the mandap: the dark courtyard, out-of-focus lamps and marigold, the fire's
// glow coming up from below.
const MandapBokeh: React.FC<{ t: number; id: string; fire?: number }> = ({ t, id, fire = 1 }) => (
  <g>
    <rect width={1080} height={1920} fill="#0e0806" />
    {Array.from({ length: 16 }).map((_, i) => {
      const x = (i * 211) % 1080, y = 180 + ((i * 337) % 900), r = 30 + (i % 4) * 18;
      const tw = 0.5 + 0.5 * Math.sin(t * (0.8 + (i % 3) * 0.3) + i);
      return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? '#ffb547' : '#f2c21a'} opacity={0.1 + 0.08 * tw} />;
    })}
    <Glow id={`${id}f`} cx={540} cy={2050} r={1300} opacity={0.4 * fire * (0.85 + 0.15 * noise2D(`${id}fl`, t * 7, 0))} />
  </g>
);

// ---------- Little full figures for the wide shots (origin = between the feet, ~620 tall at s = 1) ----------

// The bride: red lehenga, the odhni over her head, gold borders. front 0..1 = turned to camera.
const BrideFig: React.FC<{ x: number; y: number; s: number; light: number; front?: number }> = ({ x, y, s, light, front = 0 }) => {
  const red = mixHex('#1a0204', '#b3121b', light), redD = mixHex('#0e0102', '#7a0a12', light), gold = mixHex('#1e1806', GOLD, light);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -70 -300 L 70 -300 L 160 -8 Q 0 22 -160 -8 Z" fill={red} />
      <path d="M -160 -8 Q 0 22 160 -8 L 150 -50 Q 0 -22 -150 -50 Z" fill={gold} />
      <path d="M -60 -300 L 60 -300 L 52 -440 Q 0 -470 -52 -440 Z" fill={redD} />
      {front > 0.5 && <circle cx={0} cy={-530} r={40} fill={mixHex('#2a1a12', '#c99a7a', light)} />}
      <path d={front > 0.5 ? 'M -66 -540 Q 0 -640 66 -540 L 100 -280 Q 0 -250 -100 -280 L -60 -470 Q 0 -440 60 -470 L 66 -540 Q 40 -500 0 -498 Q -40 -500 -66 -540 Z' : 'M -66 -540 Q 0 -640 66 -540 L 100 -280 Q 0 -250 -100 -280 Z'} fill={red} opacity={0.96} />
      <path d="M -66 -540 Q 0 -640 66 -540 L 100 -280 M -66 -540 L -100 -280" stroke={gold} strokeWidth={8} fill="none" />
    </g>
  );
};

// The groom: a cream sherwani, a red safa with a plume, the sehra's strings over his face.
const GroomFig: React.FC<{ x: number; y: number; s: number; light: number }> = ({ x, y, s, light }) => {
  const cream = mixHex('#1a1810', '#e8d8b0', light), creamD = mixHex('#100e08', '#b8a880', light), red = mixHex('#1a0204', '#c0141e', light), gold = mixHex('#1e1806', GOLD, light);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 1].map((sd) => <rect key={sd} x={sd * 30 - 18} y={-140} width={36} height={140} fill={creamD} />)}
      <path d="M -64 -450 L 64 -450 L 86 -110 L -86 -110 Z" fill={cream} />
      <path d="M 0 -450 V -110" stroke={gold} strokeWidth={6} strokeDasharray="6 18" />
      <circle cx={0} cy={-500} r={40} fill={mixHex('#2a1a12', '#b98463', light)} />
      <ellipse cx={0} cy={-540} rx={54} ry={30} fill={red} />
      <path d="M 26 -566 Q 40 -620 20 -640" stroke={gold} strokeWidth={6} fill="none" />
      {[-30, -15, 0, 15, 30].map((sx) => <path key={sx} d={`M ${sx} -520 V -455`} stroke={gold} strokeWidth={4} strokeDasharray="3 6" />)}
    </g>
  );
};

// Bua, full figure: maroon saree, the pallu over her head, bare feet. front 0..1 = face to camera (blank,
// open eyes); folded: hands joined; chunri: the red chunri knotted on her wrist, trailing off.
const BuaFig: React.FC<{ x: number; y: number; s: number; light: number; front?: number; folded?: boolean; chunri?: number; step?: number; t: number }> = ({
  x, y, s, light, front = 1, folded = false, chunri = 0, step = 0, t,
}) => {
  const sar = mixHex('#140406', '#7a1626', light), sarD = mixHex('#0a0203', '#4a0e18', light), skin = mixHex('#1e140e', BUA_SKIN, light), gold = mixHex('#1e1806', GOLD, light);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 26} cy={-6 + (sd * step > 0 ? -10 : 0)} rx={22} ry={12} fill={skin} />)}
      <path d="M -60 -300 L 60 -300 L 112 -14 Q 0 6 -112 -14 Z" fill={sar} />
      <path d="M -112 -14 Q 0 6 112 -14 L 108 -40 Q 0 -20 -108 -40 Z" fill={gold} />
      <path d="M -62 -300 L 62 -300 L 56 -450 Q 0 -480 -56 -450 Z" fill={sarD} />
      {front > 0.5 && (
        <g>
          <circle cx={0} cy={-532} r={40} fill={skin} />
          {[-1, 1].map((sd) => <circle key={sd} cx={sd * 15} cy={-538} r={6} fill={mixHex('#2a2a2a', '#e8e4dc', light)} />)}
          <circle cx={0} cy={-556} r={4} fill="#b3121b" />
        </g>
      )}
      <path d={front > 0.5 ? 'M -60 -540 Q 0 -632 60 -540 L 92 -320 Q 30 -300 -30 -330 L -50 -470 Q 0 -450 46 -476 L 60 -540 Q 36 -506 0 -506 Q -36 -506 -60 -540 Z' : 'M -60 -540 Q 0 -632 60 -540 L 92 -320 Q 30 -300 -30 -330 Z'} fill={sar} />
      {folded && <path d="M -14 -420 L 0 -470 L 14 -420 Z" fill={skin} />}
      {chunri > 0 && <path d={`M 56 -330 C 140 -300 ${200 + noise2D('bfc', t * 2, 0) * 20} -200 260 -120`} stroke={RED} strokeWidth={18} fill="none" opacity={chunri} strokeLinecap="round" />}
    </g>
  );
};

// Her, full figure: red lehenga, the ghoonghat over her face, alta on her bare feet.
export const HerFig: React.FC<{ x: number; y: number; s: number; light: number; step?: number }> = ({ x, y, s, light, step = 0 }) => {
  const red = mixHex('#140204', '#8a0a12', light), redD = mixHex('#0a0102', '#4a060a', light), gold = mixHex('#1e1806', '#8a6a2a', light);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 26} cy={-6 + (sd * step > 0 ? -10 : 0)} rx={20} ry={11} fill={mixHex('#2a0406', ALTA, light)} />)}
      <path d="M -66 -300 L 66 -300 L 150 -12 Q 0 14 -150 -12 Z" fill={red} />
      <path d="M -150 -12 L -120 -40 L -90 -10 L -50 -40 L -10 -8 L 30 -40 L 70 -10 L 110 -40 L 150 -12 Z" fill={redD} />
      <path d="M -58 -300 L 58 -300 L 50 -440 Q 0 -470 -50 -440 Z" fill={redD} />
      <path d="M -70 -540 Q 0 -650 70 -540 L 110 -250 Q 0 -220 -110 -250 Z" fill={red} />
      <path d="M -70 -540 Q 0 -650 70 -540 L 110 -250 M -70 -540 L -110 -250" stroke={gold} strokeWidth={8} fill="none" strokeDasharray="30 10" />
    </g>
  );
};

// The old pandit, sitting cross-legged by the fire: saffron cloth, white hair, a tilak.
const PanditFig: React.FC<{ x: number; y: number; s: number; light: number; t: number }> = ({ x, y, s, light, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-40} rx={150} ry={50} fill={mixHex('#1a0e04', '#d87a1a', light)} />
    <path d="M -80 -60 L 80 -60 L 66 -260 Q 0 -290 -66 -260 Z" fill={mixHex('#1a0e04', '#e8902a', light)} />
    <circle cx={0} cy={-320} r={46} fill={mixHex('#1e140e', '#a8704e', light)} />
    <path d="M -46 -330 Q 0 -390 46 -330 Q 30 -360 0 -362 Q -30 -360 -46 -330 Z" fill={mixHex('#2a2a2a', '#e8e4dc', light)} />
    <path d="M -10 -350 V -326 M 10 -350 V -326" stroke={mixHex('#2a0a04', '#c0141e', light)} strokeWidth={4} />
    <path d={`M 60 -200 L 120 ${-150 + Math.sin(t * 2) * 6}`} stroke={mixHex('#1e140e', '#a8704e', light)} strokeWidth={22} strokeLinecap="round" />
  </g>
);

// Wedding guests in the dark at the bottom of frame: heads and shoulders against the firelight.
const Guests: React.FC<{ t: number; y?: number }> = ({ t, y = 1840 }) => (
  <g fill="#050304">
    {Array.from({ length: 8 }).map((_, i) => {
      const x = -40 + i * 160 + (i % 2) * 30, h = (i % 3) * 30, bob = Math.sin(t * 0.7 + i) * 3;
      return (
        <g key={i} transform={`translate(${x} ${y - h + bob})`}>
          <circle cx={0} cy={-120} r={56} />
          <path d="M -120 80 C -110 -20 -60 -60 0 -62 C 60 -60 110 -20 120 80 Z" />
        </g>
      );
    })}
  </g>
);

// ---------- The mandap at night ----------

// The courtyard mandap at night, wide: string lights, the havan fire, Guddi and the groom walking their
// pheras around it, the pandit at the fire, Bua standing to one side with her hands joined, guests in the
// dark. phere = how many rounds so far (e.g. 5.4 = into the sixth); bride 0..1 = she is in the pheras
// (0 = gone); look = she has stopped and turned; buaChunri = the chunri on Bua's wrist.
export const MandapNight: React.FC<{ t: number; phere: number; bride?: number; look?: number; buaChunri?: number; z?: number; cx?: number; cy?: number }> = ({
  t, phere, bride = 1, look = 0, buaChunri = 0, z = 1, cx = 540, cy = 1100,
}) => {
  const fl = 0.85 + 0.15 * noise2D('mnf', t * 7, 0), L = 0.55 * fl;
  const a = phere * Math.PI * 2 + Math.PI / 2;
  const pos = (ang: number) => ({ x: 540 + Math.cos(ang) * 270, y: 1420 + Math.sin(ang) * 70, s: 0.6 + Math.sin(ang) * 0.05, back: Math.sin(ang) < 0 });
  const g = pos(a), b = pos(a - 0.55);
  const groom = <GroomFig x={g.x} y={g.y} s={g.s} light={L} />;
  const brideEl = bride > 0 ? <g opacity={bride}><BrideFig x={b.x} y={b.y} s={b.s} light={L} front={look} /></g> : null;
  const knot = bride > 0 ? <path d={`M ${g.x} ${g.y - 330 * g.s} Q ${(g.x + b.x) / 2} ${(g.y + b.y) / 2 - 200} ${b.x} ${b.y - 330 * b.s}`} stroke={mixHex('#2a0a04', '#e8a01a', L)} strokeWidth={8} fill="none" opacity={bride} /> : null;
  return (
    <Zoom z={z} cx={cx} cy={cy}>
      <rect width={1080} height={1920} fill="#0a0706" />
      <rect x={0} y={0} width={1080} height={460} fill="#04060c" />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(i * 89) % 400} r={1.5} fill="#e8eeff" opacity={0.4} />)}
      <rect x={0} y={460} width={1080} height={940} fill="#140e0c" />
      {[0, 1].map((k) => (
        <g key={k}>
          <path d={`M -40 ${400 + k * 90} Q 540 ${560 + k * 90} 1120 ${400 + k * 90}`} stroke="#2a2018" strokeWidth={3} fill="none" />
          {Array.from({ length: 18 }).map((_, i) => {
            const u = i / 17, x = -40 + u * 1160, y = (1 - u) * (1 - u) * (400 + k * 90) + 2 * u * (1 - u) * (560 + k * 90) + u * u * (400 + k * 90);
            const on = 0.6 + 0.4 * Math.sin(t * 3 + i * 1.7 + k);
            return <g key={i}><circle cx={x} cy={y + 8} r={16} fill="#ffb547" opacity={0.15 * on} /><circle cx={x} cy={y + 8} r={6} fill={i % 3 ? '#ffd68a' : '#ff8a5a'} opacity={on} /></g>;
          })}
        </g>
      ))}
      <rect x={0} y={1400} width={1080} height={520} fill="#1e1410" />
      <Glow id="mng" cx={540} cy={1300} r={900} opacity={0.38 * fl} />
      <Mandap t={t} id="mnm" light={L} fire={1}
        behind={<g>{g.back && groom}{b.back && brideEl}{knot}</g>}
        inFront={<g>{!b.back && brideEl}{!g.back && groom}</g>} />
      <Smoke x={560} y={1200} t={t} amount={0.5} id="mns" s={1.4} />
      <PanditFig x={250} y={1560} s={0.62} light={L} t={t} />
      <BuaFig x={880} y={1700} s={0.6} light={L} folded chunri={buaChunri} t={t} />
      <Guests t={t} />
    </Zoom>
  );
};

// Bua's joined hands in the firelight: bangles, and on her wrist the same black thread as the utaara's,
// its little silver ghungroos — one knot empty.
export const BuaHands: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1 + ease(p) * 0.15} cx={560} cy={1250}>
    <MandapBokeh t={t} id="bh" />
    {[[455, 1520, 16], [645, 1520, -16]].map(([x, y, r]) => (
      <g key={x}>
        <Hand x={x} y={y} rot={r} s={1.3} skin={BUA_SKIN} line="#2a160e" sleeve={BUA_SLEEVE} spread={0.4} curl={0.05} />
        <Bangles x={x} y={y} rot={r} s={1.3} />
      </g>
    ))}
    <path d="M 560 1640 C 620 1660 700 1650 760 1620" stroke="#050505" strokeWidth={9} fill="none" />
    {[[610, 1656], [670, 1654]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={18} fill="#c9ccd2" /><circle cx={-5} cy={-6} r={5} fill="#fff" opacity={0.8} /><path d="M -15 5 H 15" stroke="#6a6e76" strokeWidth={4} /></g>)}
    <circle cx={732} cy={1638} r={9} fill="#050505" />
  </Zoom>
);

// ---------- The pull ----------

// Ankit close, lit by fire (bokeh = at the mandap; otherwise the Ojha's dusk). pull 0..1: the chunri on his
// wrist drags him off to the left, his body leaning after it.
export const AnkitFire: React.FC<{ t: number; talk?: number; look?: number; eyes?: 'open' | 'wide'; pull?: number; bokeh?: boolean }> = ({
  t, talk = 0, look = 0, eyes = 'open', pull = 0, bokeh = true,
}) => {
  const jerk = noise2D('afj', t * 9, 0) * 26 * pull;
  return (
    <g>
      {bokeh ? <MandapBokeh t={t} id="af" /> : (
        <g>
          <rect width={1080} height={1920} fill="#1a1016" />
          <rect x={0} y={0} width={1080} height={900} fill="#2a2030" />
          <Glow id="afd" cx={200} cy={2000} r={1200} opacity={0.35} />
        </g>
      )}
      <g transform={`rotate(${-pull * 7} 540 1700) translate(${-pull * 50} 0)`}>
        <Ankit cx={560} cy={960} s={1.25} t={t} id="afa" pal="warm" talk={talk} look={look} eyes={eyes} tilt={-pull * 8} scream={pull * 0.2} />
        <rect x={135} y={1758} width={850} height={400} fill={HIS_SLEEVE} />
      </g>
      {pull > 0 && (
        <g>
          <path d={`M 250 ${1560 + jerk * 0.3} C 120 ${1520 + jerk} 20 ${1470 + jerk} -80 ${1440 + jerk}`} stroke={RED} strokeWidth={44} fill="none" strokeLinecap="round" />
          <path d={`M 250 ${1560 + jerk * 0.3} C 120 ${1520 + jerk} 20 ${1470 + jerk} -80 ${1440 + jerk}`} stroke={GOLD} strokeWidth={5} fill="none" strokeDasharray="4 20" opacity={0.7} />
          <Hand x={330} y={1640 + jerk * 0.3} rot={-62} s={1.0} skin={HIS_SKIN} sleeve={HIS_SLEEVE} spread={1.2} curl={0.3} />
          <rect x={270} y={1560 + jerk * 0.3} width={90} height={80} rx={18} fill={RED} transform={`rotate(-62 315 ${1600 + jerk * 0.3})`} />
        </g>
      )}
    </g>
  );
};

// Looking down at his own bare feet on the rangoli (alta still round their edges): turn 0..1 — they
// turn by themselves toward the gate; drag 0..1 — they slide, heels scraping the colours into smears.
export const FeetDrag: React.FC<{ t: number; turn: number; drag: number }> = ({ t, turn, drag }) => {
  const d = ease(drag) * 360, tu = ease(turn) * 58, j = noise2D('fdj', t * 14, 0) * 8 * drag;
  const ring = (r: number, n: number, col: string, rx: number, ry: number, off = 0) => Array.from({ length: n }).map((_, i) => {
    const an = (i / n) * Math.PI * 2 + off, x = 420 + Math.cos(an) * r, y = 1000 + Math.sin(an) * r;
    return <ellipse key={`${r}${i}`} cx={x} cy={y} rx={rx} ry={ry} fill={col} transform={`rotate(${(an * 180) / Math.PI} ${x} ${y})`} />;
  });
  return (
    <g>
      <rect width={1080} height={1920} fill="#2a1e18" />
      <Glow id="fdg" cx={900} cy={600} r={1000} opacity={0.3} />
      <circle cx={420} cy={1000} r={470} fill="#3a2a22" />
      {ring(420, 28, '#c0141e', 46, 20)}
      {ring(330, 22, '#f2b21a', 42, 18, 0.1)}
      {ring(240, 16, '#e8e4dc', 38, 16)}
      {ring(150, 10, '#2a8a3a', 34, 15, 0.2)}
      <circle cx={420} cy={1000} r={70} fill="#e8901a" />
      {drag > 0 && [[440, 1240], [640, 1260]].map(([x, y], i) => (
        <path key={i} d={`M ${x - 40} ${y + 140} L ${x + d - 40} ${y + 120} L ${x + d + 40} ${y + 170} L ${x + 40} ${y + 190} Z`} fill="#e8d0b0" opacity={0.25} />
      ))}
      {[[440, 1240, -1], [640, 1260, 1]].map(([x, y, sd], i) => {
        const hx = x + d + j, hy = y + 190;
        return (
          <g key={i}>
            <g transform={`rotate(${tu} ${hx} ${hy})`}>
              <g transform={`translate(${hx} ${hy - 190 * 0.55}) scale(${sd < 0 ? 0.55 : -0.55} 0.55) translate(${-0} 0)`}>
                {[[-58, -264, 25], [-16, -282, 20], [20, -278, 17], [52, -264, 15], [78, -242, 13]].map(([tx, ty, r], k) => <circle key={k} cx={tx} cy={ty} r={r} fill="#a87a60" />)}
                <path d="M -20 210 C -80 210 -96 150 -92 80 C -88 0 -70 -60 -80 -130 C -88 -190 -60 -235 0 -240 C 60 -242 96 -200 92 -140 C 88 -60 90 40 86 110 C 82 180 50 210 -20 210 Z" fill="#a87a60" stroke={ALTA} strokeWidth={16} />
              </g>
            </g>
            <path d={`M ${hx - 80} ${hy - 20} L ${hx + 80} ${hy - 20} L ${hx + 100} 1960 L ${hx - 100} 1960 Z`} fill="#e8e2d4" />
            <path d={`M ${hx - 80} ${hy - 20} L ${hx + 80} ${hy - 20}`} stroke="#b8b2a4" strokeWidth={8} />
          </g>
        );
      })}
    </g>
  );
};

// In the dark corner of the courtyard, away from the lights: her, standing, holding the other end of
// the chunri; it runs taut out of frame toward him. tug 0..1 jerks it.
export const CornerGhoonghat: React.FC<{ t: number; tug: number }> = ({ t, tug }) => {
  const j = tug * noise2D('cgj', t * 10, 0) * 30;
  return (
    <g>
      <rect width={1080} height={1920} fill="#050406" />
      <rect x={0} y={0} width={640} height={1920} fill="#08070a" />
      <path d="M 640 0 V 1920" stroke="#0e0c10" strokeWidth={10} />
      <rect x={0} y={1500} width={1080} height={420} fill="#0c0a0a" />
      <Glow id="cgl" cx={1250} cy={1200} r={900} opacity={0.28} />
      <Ghoonghat cx={330} cy={760} s={0.78} t={t} id="cgg" light={0.45} tilt={-10} hand />
      <path d={`M 560 ${1215 + j * 0.2} C 760 ${1190 + j} 940 ${1170 + j} 1120 ${1150 + j}`} stroke={RED} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={`M 560 ${1215 + j * 0.2} C 760 ${1190 + j} 940 ${1170 + j} 1120 ${1150 + j}`} stroke={GOLD} strokeWidth={4} fill="none" strokeDasharray="4 18" opacity={0.6} />
    </g>
  );
};

// His hand hooked round a mandap pole (bamboo wound with cloth, marigold), losing its grip as he is
// dragged left: slip 0..1, nails scraping the cloth.
export const KhambaSlip: React.FC<{ t: number; slip: number }> = ({ t, slip }) => {
  const q = ease(slip), j = noise2D('ksj', t * 16, 0) * 10;
  return (
    <g>
      <MandapBokeh t={t} id="ks" />
      <rect x={560} y={0} width={110} height={1920} fill="#a8865a" />
      {Array.from({ length: 28 }).map((_, i) => <path key={i} d={`M 560 ${i * 70 + 10} L 670 ${i * 70 + 40}`} stroke={i % 2 ? '#f2b21a' : '#c0141e'} strokeWidth={60} />)}
      <path d="M 700 0 V 1920" stroke="#f29a1a" strokeWidth={22} strokeDasharray="4 18" strokeLinecap="round" />
      {slip > 0.2 && [0, 1, 2].map((k) => <path key={k} d={`M ${620 - k * 14} ${930 + k * 22} l ${-60 * q} ${8 * q}`} stroke="#3a0a08" strokeWidth={4} opacity={0.7} />)}
      <Hand x={420 - q * 520 + j} y={1000 + q * 40} rot={92} s={1.25} skin={HIS_SKIN} sleeve={HIS_SLEEVE} spread={0.7} curl={0.85 - q * 0.6} />
    </g>
  );
};

// ---------- Guddi ----------

// Guddi the bride, close, at the fire: red and gold, a maang tikka, her henna. look turns her head;
// run 0..1 = she runs out of frame (to him).
export const GuddiBride: React.FC<{ t: number; talk?: number; cry?: number; look?: number; run?: number }> = ({ t, talk = 0, cry = 0, look = 0, run = 0 }) => {
  const r = ease(run);
  return (
    <g>
      <MandapBokeh t={t} id="gb" />
      <g transform={`translate(${-r * 900} ${r * 40}) rotate(${-r * 8} 540 1200)`}>
        <Guddi cx={540} cy={880} s={1.2} t={t} id="gbg" light="candle" talk={talk} cry={cry} tears={cry > 0 ? 1 : 0} smile={0} look={look} cloth="#8a0a14" dupatta="#b3121b" blinkSeed={4} />
        <rect x={144} y={1670} width={792} height={600} fill="#8a0a14" />
        <path d="M 540 640 L 540 712" stroke={GOLD} strokeWidth={5} />
        <circle cx={540} cy={724} r={14} fill={GOLD} />
        <circle cx={540} cy={724} r={6} fill="#c0141e" />
        {Array.from({ length: 11 }).map((_, i) => <circle key={i} cx={420 + i * 24} cy={1196 + Math.sin((i / 10) * Math.PI) * 60} r={9} fill={GOLD} />)}
      </g>
    </g>
  );
};

// The tug of war: Ankit in the middle, the chunri dragging his left wrist off into the dark, Guddi's
// hennaed hands clamped on his right arm, her face at the edge of frame. p drifts them toward Bua.
export const TugWar: React.FC<{ t: number; p: number; talk?: number }> = ({ t, p, talk = 0 }) => {
  const j = noise2D('twj', t * 11, 0) * 18, x = ease(p) * 70;
  return (
    <g>
      <MandapBokeh t={t} id="tw" />
      <g transform={`translate(${x} 0)`}>
        <Guddi cx={1010} cy={930} s={0.85} t={t} id="twg" light="candle" talk={talk} cry={1} tears={1} smile={0} look={-0.9} cloth="#8a0a14" dupatta="#b3121b" tilt={-6} />
        <g transform={`translate(${j * 0.4} 0) rotate(-5 540 1700)`}>
          <Ankit cx={520} cy={900} s={1.15} t={t} id="twa" pal="warm" eyes="wide" look={0.5} tilt={-7} scream={0.3} />
          <rect x={129} y={1636} width={782} height={400} fill={HIS_SLEEVE} />
        </g>
        <path d="M 820 1380 C 900 1440 960 1520 1100 1600" stroke={HIS_SLEEVE} strokeWidth={130} fill="none" strokeLinecap="round" />
        <MehndiHand x={1010} y={1360} rot={-118} s={0.8} light={0.85} sleeve="#8a0a14" spread={0.8} curl={0.72} />
        <MehndiHand x={1080} y={1500} rot={-112} s={0.8} light={0.85} sleeve="#8a0a14" spread={0.8} curl={0.72} />
      </g>
      <path d={`M 170 ${1520 + j} C 80 ${1500 + j} 0 ${1470 + j * 1.4} -80 ${1450 + j * 1.6}`} stroke={RED} strokeWidth={42} fill="none" strokeLinecap="round" />
      <Hand x={250} y={1560 + j} rot={-78} s={0.95} skin={HIS_SKIN} sleeve={HIS_SLEEVE} spread={1.2} curl={0.35} />
      <rect x={190} y={1520 + j} width={84} height={76} rx={16} fill={RED} transform={`rotate(-78 232 ${1558 + j})`} />
    </g>
  );
};

// ---------- Bua's hands ----------

// Bua close in the firelight, backing away, her hands joined tight at her chest, shaking her head. back /
// shake 0..1. lookY lowers her eyes (to the doll in her hands, later); doll = it lies in her hands below.
export const BuaFire: React.FC<{ t: number; talk?: number; cry?: number; back?: number; shake?: number; lookY?: number; joined?: boolean; doll?: number }> = ({
  t, talk = 0, cry = 0.6, back = 0, shake = 0, lookY = 0, joined = true, doll = 0,
}) => {
  const sc = 1 - ease(back) * 0.16;
  return (
    <g>
      <MandapBokeh t={t} id="bf" />
      <g transform={`translate(540 1000) scale(${sc}) translate(-540 -1000)`}>
        <Bua cx={540} cy={860} s={1.2} t={t} id="bfb" light="candle" talk={talk} cry={cry} tears={cry > 0 ? 1 : 0} tilt={Math.sin(t * 9) * 8 * shake} look={Math.sin(t * 9 + 1) * 0.5 * shake} lookY={lookY} />
        <rect x={144} y={1640} width={792} height={700} fill={BUA_SLEEVE} />
        {joined && [[490, 1700, 6], [590, 1700, -6]].map(([x, y, r]) => (
          <g key={x}>
            <Hand x={x} y={y} rot={r} s={1.0} skin={BUA_SKIN} line="#2a160e" sleeve={BUA_SLEEVE} spread={0.45} curl={0.08} />
            <Bangles x={x} y={y} rot={r} s={1.0} />
          </g>
        ))}
        {doll > 0 && <Doll x={540} y={1760} s={1.5} rot={-90} t={t} id="bfd" light={0.8} smile={doll} glint={1} />}
      </g>
    </g>
  );
};

// Close on Bua's hands clenched together — and his fingers prying them open, one by one. open 0..1
// (stepped: a finger at a time), her bangles knocking.
export const FingersOpen: React.FC<{ t: number; open: number }> = ({ t, open }) => {
  const k = Math.min(4, Math.floor(open * 4.999)), o = (k + Math.min(1, (open * 4.999 - k) * 4) * 0.0) / 4;
  const tr = noise2D('foj', t * 12, 0) * 5;
  return (
    <g>
      <MandapBokeh t={t} id="fo" />
      {[[-1, 470], [1, 610]].map(([sd, x]) => {
        const rx = x + sd * o * 150 + tr, rot = -sd * 10 + sd * o * 32;
        return (
          <g key={sd}>
            <Hand x={rx} y={1380} rot={rot} s={1.35} skin={BUA_SKIN} line="#2a160e" sleeve={BUA_SLEEVE} spread={0.6 + o * 0.5} curl={0.95 - o * 0.8} />
            <Bangles x={rx} y={1380} rot={rot} s={1.35} />
          </g>
        );
      })}
      <Hand x={250 + o * 40} y={1720} rot={42} s={1.15} skin={HIS_SKIN} sleeve={HIS_SLEEVE} spread={0.9} curl={0.45} />
    </g>
  );
};

// His fist round the doll; her face turns by itself toward Bua (look 0..1), her sindoor eyes catching
// the fire. Bua's saree blurred at the right edge of frame.
export const DollTurn: React.FC<{ t: number; look: number }> = ({ t, look }) => (
  <g>
    <MandapBokeh t={t} id="dt" />
    <defs><filter id="dtBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22" /></filter></defs>
    <path d="M 900 0 C 960 600 980 1200 940 1920 L 1080 1920 L 1080 0 Z" fill={BUA_SLEEVE} filter="url(#dtBlur)" />
    <Doll x={540} y={1060} s={2.5} t={t} id="dtd" light={0.85} look={ease(look)} glint={1} />
    <Hand x={540} y={1560} rot={0} s={1.45} skin={HIS_SKIN} sleeve={HIS_SLEEVE} spread={0.9} curl={0.9} />
  </g>
);

// Bua's opened hands, palms up, and the doll laid in them; smile 0..1 = the doll's stitched mouth smiling.
export const BuaDoll: React.FC<{ t: number; smile: number; place: number }> = ({ t, smile, place }) => {
  const pl = ease(place);
  return (
    <g>
      <MandapBokeh t={t} id="bd" fire={0.8} />
      {[[400, 1640, 34], [680, 1640, -34]].map(([x, y, r]) => (
        <g key={x}>
          <Hand x={x} y={y} rot={r} s={1.3} skin={BUA_SKIN} line="#2a160e" sleeve={BUA_SLEEVE} spread={1.15} curl={0.3} />
          <Bangles x={x} y={y} rot={r} s={1.3} />
        </g>
      ))}
      <g transform={`translate(0 ${(1 - pl) * -260})`} opacity={0.4 + pl * 0.6}>
        <Doll x={540} y={1300} s={2.3} rot={-90} t={t} id="bdd" light={0.85} smile={smile} glint={1} />
      </g>
      {pl < 1 && <Hand x={300 - pl * 40} y={900 - pl * 120} rot={150} s={1.1} skin={HIS_SKIN} sleeve={HIS_SLEEVE} spread={0.9} curl={0.5} />}
    </g>
  );
};

// The chunri leaving him: his wrist on the left, Bua's on the right; the knot slips off his, the red
// cloth runs across and winds itself round hers. p 0..1.
export const ChunriSwap: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const off = Math.max(0, 1 - p / 0.4), on = Math.max(0, (p - 0.55) / 0.45);
  const head = Math.min(1, p / 0.85), tail = Math.max(0, (p - 0.35) / 0.65);
  return (
    <g>
      <MandapBokeh t={t} id="cs" />
      <Hand x={260} y={1080} rot={70} s={1.3} skin={HIS_SKIN} sleeve={HIS_SLEEVE} spread={0.9} curl={0.3} />
      <Hand x={820} y={1180} rot={-112} s={1.3} skin={BUA_SKIN} line="#2a160e" sleeve={BUA_SLEEVE} spread={0.9} curl={0.3} />
      <Bangles x={820} y={1180} rot={-112} s={1.3} />
      <path pathLength={1} d="M 250 1060 C 420 820 680 900 830 1170" stroke={RED} strokeWidth={40} fill="none" strokeLinecap="round" strokeDasharray={`${Math.max(0.001, head - tail)} 2`} strokeDashoffset={-tail} />
      <g opacity={off} transform="rotate(70 260 1080)">
        <rect x={190} y={1040} width={140} height={90} rx={20} fill={RED} />
        <path d="M 200 1060 L 320 1110 M 200 1110 L 320 1060" stroke="#6a0a10" strokeWidth={8} />
      </g>
      <g transform="rotate(-112 820 1180)">
        {[0, 1, 2].map((k) => <rect key={k} x={740} y={1150 - k * 34} width={160} height={30} rx={14} fill={RED} opacity={Math.max(0, Math.min(1, on * 3 - k))} />)}
      </g>
    </g>
  );
};

// ---------- Dawn ----------

// Dawn sky over the courtyard gate (shared by the vidaai shots).
const DawnGate: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs>
      <linearGradient id={`dg-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3a3a5a" />
        <stop offset="60%" stopColor="#c88a8a" />
        <stop offset="100%" stopColor="#f2c09a" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill={`url(#dg-${id})`} />
    <rect x={0} y={1300} width={1080} height={620} fill="#6a5040" />
    <path d="M 120 1300 V 500 Q 540 300 960 500 V 1300 L 860 1300 V 560 Q 540 400 220 560 V 1300 Z" fill="#5a3a2a" />
    {[0, 1, 2].map((i) => <path key={i} d={`M 220 ${600 + i * 16} Q 540 ${460 + i * 16} 860 ${600 + i * 16}`} stroke={i % 2 ? '#f29a1a' : '#f2c21a'} strokeWidth={18} fill="none" strokeDasharray="4 16" strokeLinecap="round" />)}
  </g>
);

// The vidaai: Guddi in the red doli at dawn, the bearers' poles on their shoulders; part 0..1 opens the
// curtain — her face, crying and smiling.
export const DoliDawn: React.FC<{ t: number; part: number; talk: number }> = ({ t, part, talk }) => {
  const pt = ease(part);
  return (
    <g>
      <DawnGate id="dd" />
      <rect x={-40} y={1180} width={1160} height={34} rx={14} fill="#5a3a1e" />
      <g fill="#1e1410">
        {[80, 980].map((x) => <g key={x}><circle cx={x} cy={1080} r={60} /><path d={`M ${x - 110} 1500 C ${x - 100} 1260 ${x - 60} 1160 ${x} 1150 C ${x + 60} 1160 ${x + 100} 1260 ${x + 110} 1500 Z`} /></g>)}
      </g>
      <path d="M 260 760 Q 540 560 820 760 Z" fill="#a8101a" />
      <rect x={280} y={760} width={520} height={560} fill="#b3121b" />
      <rect x={280} y={760} width={520} height={560} fill="none" stroke={GOLD} strokeWidth={14} />
      <rect x={350} y={840} width={380} height={400} fill="#1a0a08" />
      <defs><clipPath id="ddWin"><rect x={350} y={840} width={380} height={400} /></clipPath></defs>
      <g clipPath="url(#ddWin)">
        <Guddi cx={540} cy={1040} s={0.62} t={t} id="ddg" talk={talk} cry={0} tears={1} smile={0.75} cloth="#8a0a14" dupatta="#b3121b" look={0.2} />
      </g>
      <path d={`M 350 840 L ${540 - pt * 180} 840 L ${520 - pt * 170} 1240 L 350 1240 Z`} fill="#8a0a14" />
      <path d={`M 730 840 L ${540 + pt * 180} 840 L ${560 + pt * 170} 1240 L 730 1240 Z`} fill="#8a0a14" />
      <path d="M 350 840 H 730" stroke={GOLD} strokeWidth={8} />
      <circle cx={540} cy={600} r={22} fill={GOLD} />
    </g>
  );
};

// Ankit at dawn by the gate, a wet, small smile.
export const AnkitDawn: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <DawnGate id="ad" />
    <Ankit cx={540} cy={1000} s={1.25} t={t} id="ada" pal="warm" smile={0.55} look={-0.2} />
    <rect x={115} y={1798} width={850} height={140} fill={HIS_SLEEVE} />
    <rect width={1080} height={1920} fill="#fff0e0" opacity={0.06} />
  </g>
);

// The empty mandap at dawn: the havan smouldering, marigold petals everywhere — and by the kund, Bua's
// chappals, left behind.
export const EmptyMandap: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1 + ease(p) * 0.35} cx={700} cy={1420}>
    <defs>
      <linearGradient id="emSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4a4a66" />
        <stop offset="100%" stopColor="#c8a09a" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#emSky)" />
    <rect x={0} y={460} width={1080} height={940} fill="#7a6458" />
    <rect x={0} y={1400} width={1080} height={520} fill="#8a7464" />
    <Mandap t={t} id="emm" light={0.7} fire={0} />
    <Smoke x={540} y={1330} t={t} amount={0.8} id="ems" s={1.6} />
    {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={(i * 223) % 1080} cy={1430 + ((i * 97) % 460)} rx={9} ry={5} fill={i % 2 ? '#f29a1a' : '#f2c21a'} opacity={0.8} transform={`rotate(${i * 37} ${(i * 223) % 1080} ${1430 + ((i * 97) % 460)})`} />)}
    {[[-1, 680], [1, 740]].map(([sd, x]) => (
      <g key={sd} transform={`translate(${x} 1470) rotate(${sd * 12})`}>
        <ellipse cx={0} cy={0} rx={24} ry={52} fill="#5a1420" />
        <path d="M -20 -20 Q 0 -6 20 -20" stroke="#c9a23a" strokeWidth={6} fill="none" />
      </g>
    ))}
  </Zoom>
);

// ---------- The crossroads ----------

// The crossroads at night, the peepal, fog — and Bua walking pheras round it, barefoot, the chunri on her
// wrist, her beside her holding its other end. a = where they are on the circle; turn 0..1 = they have
// stopped in front of the tree and turned to face us.
export const BuaPhere: React.FC<{ t: number; a: number; turn: number; z?: number }> = ({ t, a, turn, z = 1 }) => {
  const ang = turn > 0 ? Math.PI / 2 : a, step = turn > 0 ? 0 : Math.sin(t * 5);
  const p = (an: number) => ({ x: 540 + Math.cos(an) * 340, y: 1520 + Math.sin(an) * 80, s: 0.52 + Math.sin(an) * 0.05, back: Math.sin(an) < 0 });
  const bu = p(ang), her = p(ang - (turn > 0 ? 0.42 : 0.5));
  const figs = (
    <g>
      <HerFig x={her.x} y={her.y} s={her.s} light={0.5} step={-step} />
      <BuaFig x={bu.x} y={bu.y} s={bu.s} light={0.55} front={turn > 0.5 ? 1 : Math.sin(ang) > 0.6 ? 1 : 0} chunri={0} step={step} t={t} />
      <path d={`M ${bu.x + 30 * bu.s} ${bu.y - 330 * bu.s} Q ${(bu.x + her.x) / 2} ${(bu.y + her.y) / 2 - 120} ${her.x + 40 * her.s} ${her.y - 300 * her.s}`} stroke={RED} strokeWidth={12} fill="none" />
    </g>
  );
  return (
    <Zoom z={z} cx={540} cy={1250}>
      <NightSky t={t} id="bp" moon={[820, 330]} top="#03050a" bottom="#121a2a" />
      <rect x={0} y={1380} width={1080} height={540} fill="#0d0a08" />
      <path d="M 460 1380 L 620 1380 L 900 1920 L 180 1920 Z M 0 1560 L 1080 1500 L 1080 1600 L 0 1660 Z" fill="#17120e" />
      {bu.back && figs}
      <Peepal x={540} y={1500} s={0.72} t={t} id="bpp" light={0.16} swing={turn > 0 ? 0 : 0.4} />
      {!bu.back && figs}
      <FogBank t={t} y={1520} id="bpf" opacity={0.55} spread={140} />
    </Zoom>
  );
};

// ⚡ Bua and her, side by side, the same face: the same too-wide grin on both.
export const TwinFaces: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill="#05030a" />
    <FogBank t={t} y={1500} id="tff" opacity={0.4} spread={200} color="#5a2a3a" />
    <g transform={`translate(540 960) scale(${1 + ease(p) * 0.08}) translate(-540 -960)`}>
      <Bua cx={320 + noise2D('tfb', t * 20, 0) * 6} cy={980} s={0.95} t={t} id="tfb" light="dark" smile={1} copy={0.55} />
      <Ghoonghat cx={780 + noise2D('tfg', t * 20, 0) * 6} cy={930} s={0.84} t={t} id="tfg" light={0.65} tilt={2} lift={1.17} under={<BuaUnder t={t} id="tfu" light="dark" />} />
    </g>
    <rect width={1080} height={1920} fill="#5a0006" opacity={0.18} />
  </g>
);

// The last frame: a new utaara at the crossroads — fresh sindoor, the diya burning, and in the doll's hands
// a scrap of paper: "अगला कौन?". p pushes in on the paper.
export const NewUtaara: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const z = ease(p);
  return (
    <Zoom z={1 + z * 1.1} cx={540 + z * 200} cy={1250 + z * 70}>
      <rect width={1080} height={1920} fill="#05070c" />
      <rect x={0} y={1100} width={1080} height={820} fill="#0d0a08" />
      <path d="M 300 1100 C 330 800 360 500 380 0 L 700 0 C 720 500 750 800 780 1100 Z" fill="#120e0c" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${400 + i * 50} 1060 Q ${420 + i * 50} 1070 ${440 + i * 50} 1060`} stroke={RED} strokeWidth={4} fill="none" opacity={0.6} />)}
      <FogBank t={t} y={1120} id="nuf" opacity={0.4} spread={110} />
      <Utaara x={540} y={1300} s={1.3} t={t} id="nuu" light={0.95} lit={1} glint={1} />
      <g transform="translate(735 1325) rotate(-7)">
        <path d="M -150 -70 L 146 -78 L 154 70 L -142 80 Z" fill="#e8dcc0" />
        <path d="M -150 -70 L 146 -78 L 154 70 L -142 80 Z" fill="none" stroke="#a89878" strokeWidth={3} />
        <text x={2} y={16} textAnchor="middle" fontFamily={FONT.pen} fontWeight={700} fontSize={42} fill={SINDOOR}>अगला कौन?</text>
      </g>
      {[[-1, 640], [1, 830]].map(([sd, x]) => <Hand key={sd} x={x} y={1400} rot={sd * 30} s={0.32} skin="#e8dcc4" line="#1a1410" spread={0.6} curl={0.6} />)}
    </Zoom>
  );
};
