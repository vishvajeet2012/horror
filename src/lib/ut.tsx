// Story 5 (उतारा) — the HauntedToons dark-toon village at night: blue-black dark, lantern and diya amber,
// red only for her (chunri, ghoonghat, sindoor, alta). Shared people and props: Ankit, Dadi with her
// lantern, the bala in her red ghoonghat, the crossroads peepal, the utaara and its doll, footprints, fog.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { KesarFace, ManFace, type Pal } from './kp-people';
import { GirlFace, Hand, mixHex, type Light } from './sr';

export const INK = '#05070c';
export const AMBER = '#ffb547';
export const RED = '#b3121b';
export const SINDOOR = '#e2361c';
export const ALTA = '#c8102e';
export const GOLD = '#c9a23a';
export { Hand, mixHex };

export const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export const ease = (p: number) => p * p * (3 - 2 * p);

// ---------- Night air ----------

// Drifting fog banks inside an SVG shot. y = centre line; spread = how tall the band is.
export const FogBank: React.FC<{ t: number; y: number; id: string; opacity?: number; spread?: number; color?: string; speed?: number }> = ({
  t, y, id, opacity = 0.5, spread = 160, color = '#8c9ab4', speed = 1,
}) => (
  <g opacity={opacity}>
    <defs>
      <radialGradient id={`fog-${id}`}>
        <stop offset="0%" stopColor={color} stopOpacity={0.55} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
    {[0, 1, 2, 3, 4].map((i) => {
      const cx = ((i * 380 + t * (14 + i * 6) * speed) % 1900) - 400;
      return <ellipse key={i} cx={cx} cy={y + ((i % 3) - 1) * spread * 0.45} rx={560} ry={spread} fill={`url(#fog-${id})`} />;
    })}
  </g>
);

// A hurricane lantern (laalten). Origin = the flame. lit 0..1.
export const Lantern: React.FC<{ x: number; y: number; s?: number; t: number; id: string; lit?: number; glow?: number }> = ({ x, y, s = 1, t, id, lit = 1, glow = 1 }) => {
  const fl = lit * (0.85 + 0.15 * noise2D(`${id}fl`, t * 6, 0));
  return (
    <g>
      <defs>
        <radialGradient id={`lg-${id}`}>
          <stop offset="0%" stopColor={AMBER} stopOpacity={0.55} />
          <stop offset="45%" stopColor={AMBER} stopOpacity={0.15} />
          <stop offset="100%" stopColor={AMBER} stopOpacity={0} />
        </radialGradient>
      </defs>
      {glow > 0 && <circle cx={x} cy={y} r={620 * s} fill={`url(#lg-${id})`} opacity={fl * glow} />}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M -40 -150 Q 0 -230 40 -150" stroke="#2a2420" strokeWidth={6} fill="none" />
        <rect x={-46} y={-150} width={92} height={24} rx={8} fill="#3a322a" />
        <ellipse cx={0} cy={-20} rx={52} ry={100} fill={mixHex('#2a2016', '#ffd68a', fl)} opacity={0.55} />
        <path d="M 0 30 C -14 10 -10 -20 0 -44 C 10 -20 14 10 0 30 Z" fill="#fff2c8" opacity={fl} />
        {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 56} -126 V 84`} stroke="#3a322a" strokeWidth={8} />)}
        <path d="M -70 84 H 70 L 56 140 H -56 Z" fill="#3a322a" />
        <ellipse cx={0} cy={84} rx={70} ry={14} fill="#4a4036" />
      </g>
    </g>
  );
};

// ---------- The crossroads peepal ----------

// An old peepal: a twisted trunk, aerial roots, a dark canopy edged with heart-shaped leaves, red
// kalawa wound around the trunk, little brass bells on the low branches. Origin = foot of the trunk;
// ~1350 tall at s = 1. light 0..1 = how much light is on it. swing 0..1 = one bell swinging by itself.
// still: not a leaf moving (no wind at all) — while the bell swings anyway. bare: just the tree, no stone or
// diya at its roots.
export const Peepal: React.FC<{ x: number; y: number; s?: number; t: number; id: string; light?: number; swing?: number; still?: boolean; bare?: boolean }> = ({
  x, y, s = 1, t, id, light = 0.3, swing = 0, still = false, bare = false,
}) => {
  const bark = mixHex('#08090c', '#5a4a3c', light), barkD = mixHex('#030405', '#2e251e', light), leaf = mixHex('#040607', '#1e2b23', light);
  const thread = mixHex('#3a0608', RED, 0.45 + light * 0.55), brass = mixHex('#2a2210', GOLD, 0.3 + light * 0.7);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g fill={leaf}>
        <ellipse cx={0} cy={-1060} rx={640} ry={330} />
        <ellipse cx={-400} cy={-900} rx={360} ry={220} />
        <ellipse cx={420} cy={-920} rx={380} ry={230} />
        <ellipse cx={-120} cy={-1270} rx={430} ry={220} />
        <ellipse cx={240} cy={-1230} rx={360} ry={200} />
      </g>
      {Array.from({ length: 54 }).map((_, i) => {
        const a = Math.PI * (0.98 + (i / 53) * 1.04), k = 0.92 + (i % 4) * 0.05;
        const lx = Math.cos(a) * 700 * k, ly = -1000 + Math.sin(a) * 420 * k;
        const r = (i * 53) % 360 + (still ? 0 : noise2D(`${id}lf${i}`, t * 0.5, 0) * 14);
        return <path key={i} transform={`translate(${lx} ${ly}) rotate(${r})`} d="M 0 0 C -22 -14 -26 -38 0 -54 C 26 -38 22 -14 0 0 Z M 0 -54 L 0 -78" fill={leaf} stroke={leaf} strokeWidth={3} />;
      })}
      {[-320, -200, -80, 150, 270, 400].map((rx, i) => (
        <path key={i} d={`M ${rx} -840 C ${rx + 12} -640 ${rx - 16} -420 ${rx + 6} ${-180 + (i % 3) * 70}`} stroke={barkD} strokeWidth={5 + (i % 3) * 3} fill="none" opacity={0.85} />
      ))}
      <path d="M -60 -700 C -200 -800 -360 -830 -540 -910 L -515 -940 C -360 -870 -200 -855 -40 -765 Z" fill={bark} />
      <path d="M 60 -700 C 220 -795 380 -810 560 -890 L 535 -920 C 380 -850 220 -845 40 -765 Z" fill={bark} />
      <path d="M -20 -760 C -40 -900 -80 -1010 -150 -1110 L -118 -1120 C -50 -1020 0 -930 22 -790 Z" fill={bark} />
      <path d="M -160 0 C -250 12 -320 4 -360 34 L 360 34 C 320 4 250 12 160 0 C 128 -200 116 -430 94 -770 L -94 -770 C -116 -430 -128 -200 -160 0 Z" fill={bark} />
      {[-70, -24, 26, 72].map((tx, i) => <path key={i} d={`M ${tx * 1.7} -8 C ${tx * 1.25} -250 ${tx * 0.9 + (i % 2 ? 22 : -22)} -510 ${tx * 0.7} -770`} stroke={barkD} strokeWidth={10} fill="none" opacity={0.7} />)}
      <ellipse cx={-30} cy={-470} rx={26} ry={40} fill={barkD} />
      {/* Kalawa: a hundred turns of red thread, a few loose ends. */}
      {Array.from({ length: 10 }).map((_, i) => { const yy = -250 - i * 13, w = 132 - i * 1.6; return <path key={i} d={`M ${-w} ${yy} Q 0 ${yy + 28} ${w} ${yy}`} stroke={thread} strokeWidth={5} fill="none" />; })}
      {[[-120, -240, -60], [118, -300, 70]].map(([tx, ty, dx], i) => <path key={i} d={`M ${tx} ${ty} q ${dx * 0.4} 60 ${dx} 150`} stroke={thread} strokeWidth={4} fill="none" />)}
      {/* Bells on the low branches; bell 1 can swing with no wind. */}
      {[[-450, -895], [-300, -840], [330, -855], [470, -900]].map(([bx, by], i) => {
        const ang = i === 1 ? Math.sin(t * 7) * 26 * swing : still ? 0 : noise2D(`${id}b${i}`, t * 0.3, 0) * 2;
        return (
          <g key={i} transform={`translate(${bx} ${by}) rotate(${ang})`}>
            <path d="M 0 0 V 70" stroke={thread} strokeWidth={3} />
            <path d="M -17 106 C -17 78 -10 70 0 70 C 10 70 17 78 17 106 Z" fill={brass} />
            <circle cx={0} cy={110} r={5} fill={brass} />
          </g>
        );
      })}
      {/* A sindoor-smeared stone at its roots, and an old diya. */}
      {!bare && <path d="M -260 30 Q -210 -40 -150 30 Z" fill={mixHex('#1a0505', SINDOOR, 0.3 + light * 0.6)} />}
      {!bare && <path d="M 200 30 Q 230 6 260 30 Z" fill={mixHex('#0d0a08', '#6a3a1e', light)} />}
    </g>
  );
};

// ---------- The utaara ----------

// The cloth doll: a red chunri over its head, a face of off-white cloth with two sindoor dots for eyes
// and a stitched black mouth, long real hair, black thread wound around its body. Origin = its middle.
// look -1..1 turns her face to one side (by itself); smile 0..1 bends the stitched mouth into a smile.
export const Doll: React.FC<{ x: number; y: number; s?: number; rot?: number; t: number; id: string; light?: number; glint?: number; look?: number; smile?: number }> = ({
  x, y, s = 1, rot = 0, t, id, light = 0.6, glint = 0, look = 0, smile = 0,
}) => {
  const cloth = mixHex('#2a2620', '#e8dcc4', light), chunri = mixHex('#2a0406', '#c0141e', light), hair = '#07060a';
  const sway = noise2D(`${id}h`, t * 0.8, 0) * 4, fx = look * 12;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* The chunri falls behind her head and over her shoulders like a hood; her face shows inside it. */}
      <path d="M -62 -60 C -70 -128 70 -128 62 -60 C 84 0 96 60 92 120 L -92 120 C -96 60 -84 0 -62 -60 Z" fill={chunri} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-30 + i * 7.5} -70 C ${-38 + i * 9 + sway} 0 ${-44 + i * 11 + sway} 60 ${-48 + i * 12 + sway} ${118 + (i % 3) * 14}`} stroke={hair} strokeWidth={3.5} fill="none" />)}
      <path d="M -46 -6 C -56 60 -50 120 -38 150 L 38 150 C 50 120 56 60 46 -6 Z" fill={cloth} />
      {[14, 38, 62, 86, 110, 132].map((yy) => <path key={yy} d={`M -50 ${yy} Q 0 ${yy + 10} 50 ${yy - 4}`} stroke="#050505" strokeWidth={3.5} fill="none" />)}
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 42} 14 L ${sd * 82} 56 L ${sd * 72} 68 L ${sd * 38} 38 Z`} fill={cloth} />)}
      <circle cx={0} cy={-46} r={38} fill={cloth} />
      <circle cx={0} cy={-46} r={38} fill="#000" opacity={0.12} />
      {[-1, 1].map((sd) => <circle key={sd} cx={fx + sd * 14} cy={-52} r={8} fill={SINDOOR} />)}
      {[-1, 1].map((sd) => <circle key={`p${sd}`} cx={fx + sd * 14 + look * 3} cy={-52} r={2.6} fill="#050505" />)}
      {glint > 0 && [-1, 1].map((sd) => <circle key={`g${sd}`} cx={fx + sd * 14 - 2.5} cy={-55} r={2.4} fill="#fff" opacity={glint} />)}
      {smile > 0 ? (
        <g stroke="#050505" strokeWidth={2.6} fill="none">
          <path d={`M ${fx - 18} ${-30 - smile * 4} Q ${fx} ${-30 + smile * 16} ${fx + 18} ${-30 - smile * 4}`} />
          {[-10, 0, 10].map((sx) => <path key={sx} d={`M ${fx + sx} ${-33 + (1 - (sx / 18) ** 2) * smile * 6} v 8`} />)}
        </g>
      ) : (
        <path transform={`translate(${fx} 0)`} d="M -14 -26 L 14 -26 M -9 -31 L -5 -21 M 0 -31 L 0 -21 M 9 -31 L 5 -21" stroke="#050505" strokeWidth={2.6} />
      )}
      {/* The hood's edge framing her face, gold dots along it. */}
      <path d="M -60 -38 C -66 -112 66 -112 60 -38" stroke={chunri} strokeWidth={16} fill="none" strokeLinecap="round" />
      {Array.from({ length: 9 }).map((_, i) => { const a = Math.PI * (1.08 + i * 0.105); return <circle key={i} cx={Math.cos(a) * 62} cy={-60 + Math.sin(a) * 52} r={3} fill={GOLD} opacity={0.4 + light * 0.6} />; })}
    </g>
  );
};

// A little clay diya with its flame; lean -1..1 bends the flame (no wind… and yet). lit 0..1.
export const SmallDiya: React.FC<{ x: number; y: number; s?: number; t: number; id: string; lit: number; lean?: number; tipped?: number }> = ({ x, y, s = 1, t, id, lit, lean = 0, tipped = 0 }) => {
  const fl = 0.9 + 0.1 * noise2D(`${id}f`, t * 7, 0);
  return (
    <g>
      <defs>
        <radialGradient id={`dg-${id}`}>
          <stop offset="0%" stopColor={AMBER} stopOpacity={0.6} />
          <stop offset="100%" stopColor={AMBER} stopOpacity={0} />
        </radialGradient>
      </defs>
      {lit > 0 && <circle cx={x} cy={y - 30 * s} r={420 * s} fill={`url(#dg-${id})`} opacity={lit * fl} />}
      <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tipped * 70})`}>
        <path d="M -60 0 Q 0 46 60 0 Q 40 -14 0 -14 Q -40 -14 -60 0 Z" fill="#7a3a1e" />
        <path d="M -52 -2 Q 0 -10 52 -2" stroke="#3a1a0a" strokeWidth={4} fill="none" />
        {lit > 0 && (
          <g opacity={lit} transform={`translate(30 -12) skewX(${-lean * 40})`}>
            <path d={`M 0 0 C -12 -18 -8 -46 0 ${-70 * fl} C 8 -46 12 -18 0 0 Z`} fill="#ffcf6a" />
            <path d="M 0 -2 C -5 -12 -4 -28 0 -38 C 4 -28 5 -12 0 -2 Z" fill="#fff6d8" />
          </g>
        )}
      </g>
    </g>
  );
};

// The utaara at the crossroads: a ring of sindoor and black thread on the ground, the clay haandi
// smeared with sindoor, lemons pinned with needles, the doll against the pot, a diya in front.
// broken 0..1: kicked — the pot in pieces, the lemons rolled away, the doll fallen, the diya out.
export const Utaara: React.FC<{ x: number; y: number; s?: number; t: number; id: string; light?: number; lit?: number; lean?: number; broken?: number; glint?: number }> = ({
  x, y, s = 1, t, id, light = 0.6, lit = 1, lean = 0, broken = 0, glint = 0,
}) => {
  const b = ease(broken);
  const clay = mixHex('#1c0f08', '#9a5430', light), clayD = mixHex('#0c0604', '#5a2a14', light), sin = mixHex('#2a0604', SINDOOR, light);
  const lemon = mixHex('#26240a', '#e9d24a', light);
  const lemons = [[-260, 40, -1], [-170, 70, -0.6], [190, 66, 0.8], [270, 30, 1], [60, 90, 0.2]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={40} rx={330} ry={80} fill={sin} opacity={0.55} />
      <ellipse cx={0} cy={40} rx={350} ry={90} fill="none" stroke="#050505" strokeWidth={4} strokeDasharray="30 10 6 10" />
      {b < 0.5 ? (
        <g transform={`rotate(${b * 30} -60 40)`}>
          <ellipse cx={-60} cy={-40} rx={120} ry={108} fill={clay} />
          <ellipse cx={-60} cy={-40} rx={120} ry={108} fill="#000" opacity={0.25} transform="translate(30 0)" />
          <rect x={-120} y={-170} width={120} height={50} rx={14} fill={clayD} />
          <ellipse cx={-60} cy={-170} rx={66} ry={16} fill={clay} />
          <path d="M -140 -140 Q -60 -110 20 -140 L 24 -116 Q -60 -86 -144 -116 Z" fill={mixHex('#1a0204', '#7a0a10', light)} />
          <path d="M -130 -40 C -90 -80 -40 -10 10 -60 M -120 10 C -80 -20 -30 40 0 0" stroke={sin} strokeWidth={14} fill="none" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M -170 40 Q -60 70 40 40 L 30 0 Q -60 30 -160 0 Z" fill={clay} />
          {[[-260, -20, 20], [120, -10, -40], [-30, -60, 70], [230, 50, 15]].map(([px, py, r], i) => (
            <path key={i} transform={`translate(${px} ${py}) rotate(${r})`} d="M -40 0 L 30 -20 L 46 24 L -20 30 Z" fill={i % 2 ? clayD : clay} />
          ))}
        </g>
      )}
      {lemons.map(([lx, ly, dir], i) => {
        const px = lx + dir * b * 180, py = ly + b * 30, rr = b * 300 * dir;
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${rr})`}>
            <ellipse cx={0} cy={0} rx={30} ry={24} fill={lemon} />
            {[-30, 20, 70].map((a) => <path key={a} d={`M 0 0 L ${Math.cos((a * Math.PI) / 180) * 46} ${Math.sin((a * Math.PI) / 180) * 46}`} stroke={mixHex('#2a2a2a', '#d8dde4', light)} strokeWidth={2.5} />)}
          </g>
        );
      })}
      <Doll x={150 + b * 120} y={-70 + b * 90} s={1.3} rot={b * 84} t={t} id={`${id}d`} light={light} glint={glint} />
      <SmallDiya x={-30 + b * 40} y={120} s={1.3} t={t} id={`${id}dy`} lit={lit * (1 - b)} lean={lean} tipped={b} />
    </g>
  );
};

// ---------- People ----------

// Ankit (21, "मैं"): Abhay's face from Story 2 in a maroon checked shirt.
export const Ankit: React.FC<{ cx: number; cy: number; s?: number; t: number; id: string; pal?: Pal; talk?: number; look?: number; eyes?: 'open' | 'closed' | 'wide'; shadow?: number; tilt?: number; scream?: number; smile?: number }> = ({
  cx, cy, s = 1, t, id, pal = 'warm', talk = 0, look = 0, eyes = 'open', shadow = 0, tilt = 0, scream = 0, smile = 0,
}) => {
  const shirt = pal === 'warm' ? '#6a2a30' : '#1e1018', check = pal === 'warm' ? '#2a0e12' : '#0a0508';
  return (
    <g>
      <ManFace cx={cx} cy={cy} s={s} t={t} id={id} pal={pal} talk={talk} look={look} eyes={eyes} shadow={shadow} tilt={tilt} scream={scream} smile={smile} />
      <g transform={`translate(${cx} ${cy}) scale(${s})`}>
        <defs><clipPath id={`sh-${id}`}><path d="M -340 640 C -330 380 -210 270 -95 250 L 0 330 L 95 250 C 210 270 330 380 340 640 Z" /></clipPath></defs>
        <path d="M -340 640 C -330 380 -210 270 -95 250 L 0 330 L 95 250 C 210 270 330 380 340 640 Z" fill={shirt} />
        <g clipPath={`url(#sh-${id})`} stroke={check} strokeWidth={10} opacity={0.6}>
          {Array.from({ length: 12 }).map((_, i) => <path key={`v${i}`} d={`M ${-340 + i * 62} 240 V 660`} />)}
          {Array.from({ length: 7 }).map((_, i) => <path key={`h${i}`} d={`M -360 ${280 + i * 62} H 360`} />)}
        </g>
        <path d="M -95 250 L 0 330 L 95 250 L 60 300 L 0 350 L -60 300 Z" fill={check} opacity={0.6} />
      </g>
    </g>
  );
};

// Dadi: Kesar Bai's old face from Story 2 (white odhni, clouded eyes), lit from below by her lantern.
export const Dadi: React.FC<{ cx: number; cy: number; s?: number; t: number; id: string; talk?: number; look?: number; down?: number; lantern?: boolean }> = ({
  cx, cy, s = 1, t, id, talk = 0, look = 0, down = 0, lantern = true,
}) => (
  <g>
    <KesarFace cx={cx} cy={cy} s={s} t={t} id={id} talk={talk} look={look} down={down} smile={0} />
    {lantern && <Lantern x={cx - 230 * s} y={cy + 560 * s} s={s * 0.9} t={t} id={`${id}lt`} glow={0.8} />}
  </g>
);

// Her: a dead bride under her ghoonghat. The veil is old — faded, sooty, torn at the hem and burnt
// through in places — pulled down over a face that shows through the cloth only as a shape: eye
// hollows too big and not level, a black grin stretched far too wide. Through one hole in the veil a
// real eye stares out. Her head hangs crooked on her neck; wet black hair has slipped out from under
// the veil. Origin = the centre of her face. lift 0..1 raises the front edge of the veil (later parts).
// under: whose face is really under it — drawn in face coordinates (a GirlFace at (0, -6), s ≈ 0.97 fits
// her head) and shown only below the lifted hem; lift ≈ 1.15 bares the mouth.
// hand: her hand reaching out — faded henna, long dark nails, broken red bangles.
const LONG_NAILS = [[-48, 112], [-16, 130], [16, 124], [46, 100]] as const;
export const Ghoonghat: React.FC<{ cx: number; cy: number; s?: number; t: number; id: string; light?: number; lift?: number; hand?: boolean; tilt?: number; under?: React.ReactNode }> = ({
  cx, cy, s = 1, t, id, light = 0.6, lift = 0, hand = false, tilt = 16, under,
}) => {
  const red = mixHex('#140204', '#7c0a12', light), redHi = mixHex('#1e0305', '#a8141c', light), redD = mixHex('#060101', '#300307', light);
  const gold = mixHex('#1e1806', '#9a7a2a', light), soot = '#0a0505';
  const face = mixHex('#0c0e14', '#b9bcc8', light), hollow = '#020102';
  const sw = noise2D(`${id}s`, t * 0.5, 0) * 8, twitch = noise2D(`${id}tw`, t * 3, 0) * 2.5;
  const edge = 270 - lift * 190;
  // Shoulders only (the head is drawn on its own, tilted, so there is never a second straight head behind it).
  const outline = 'M -390 900 C -400 650 -370 480 -300 405 C -230 335 -150 305 -128 232 L 128 232 C 150 305 230 335 300 405 C 370 480 400 650 390 900 Z';
  const veil = `M -178 -60 C -168 -212 -92 -276 0 -278 C 92 -276 168 -212 178 -60 C 188 40 180 170 ${166 + sw} ${edge} L 120 ${edge + 22} L 70 ${edge + 6} L 30 ${edge + 34} L -20 ${edge + 12} L -64 ${edge + 38} L -112 ${edge + 10} L ${-166 + sw} ${edge} C -180 170 -188 40 -178 -60 Z`;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <defs>
        <linearGradient id={`gh-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={redD} />
          <stop offset="40%" stopColor={redHi} />
          <stop offset="75%" stopColor={red} />
          <stop offset="100%" stopColor={redD} />
        </linearGradient>
        <radialGradient id={`gu-${id}`} cx="50%" cy="100%" r="80%">
          <stop offset="0%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.7} />
        </radialGradient>
        <clipPath id={`ghv-${id}`}><path d={veil} /></clipPath>
        <filter id={`gsm-${id}`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      {/* Shoulders under the odhni; a ragged hem; soot. */}
      <path d={outline} fill={`url(#gh-${id})`} />
      <path d="M -390 900 L -330 860 L -280 900 L -220 850 L -150 900 L -90 870 L -20 900 L 50 860 L 120 900 L 190 855 L 260 900 L 330 865 L 390 900 Z" fill={INK} />
      {[-1, 1].map((sd) => [0, 1, 2].map((k) => <path key={`f${sd}${k}`} d={`M ${sd * (150 + k * 60)} ${330 + k * 30} C ${sd * (190 + k * 60)} ${500 + k * 40} ${sd * (220 + k * 50)} 700 ${sd * (240 + k * 45)} 900`} stroke={redD} strokeWidth={8} fill="none" opacity={0.6} />))}
      <g filter={`url(#gsm-${id})`} fill={soot} opacity={0.55}>
        <ellipse cx={-230} cy={640} rx={90} ry={140} /><ellipse cx={250} cy={760} rx={110} ry={90} /><ellipse cx={60} cy={820} rx={140} ry={60} />
      </g>
      {[[-260, 560, 22], [210, 640, 16], [-120, 780, 26]].map(([hx, hy, r], i) => <path key={`h${i}`} d={`M ${hx - r} ${hy} L ${hx - r * 0.3} ${hy - r} L ${hx + r} ${hy - r * 0.4} L ${hx + r * 0.6} ${hy + r} L ${hx - r * 0.5} ${hy + r * 0.8} Z`} fill={INK} stroke="#2a0e06" strokeWidth={4} />)}
      {[-1, 1].map((sd) => <path key={`z${sd}`} d={`M ${sd * 128} 232 C ${sd * 160} 305 ${sd * 260} 350 ${sd * 320} 430 C ${sd * 372} 520 ${sd * 392} 700 ${sd * 390} 870`} stroke={gold} strokeWidth={11} fill="none" strokeDasharray="60 14 20 30" opacity={0.8} />)}
      <path d={outline} fill={`url(#gu-${id})`} />
      {/* The head, hanging crooked on her neck. */}
      <g transform={`rotate(${tilt + twitch} 0 230)`}>
        {/* The veil flares down over her neck, so the tilted head always overlaps the shoulders (no seam). */}
        <path d="M -176 -62 C -166 -212 -92 -278 0 -280 C 92 -278 166 -212 176 -62 C 186 40 168 162 128 232 C 142 282 172 322 210 356 L -210 356 C -172 322 -142 282 -128 232 C -168 162 -186 40 -176 -62 Z" fill={`url(#gh-${id})`} />
        {/* Her face behind the cloth: hollows too big and not level, a grin far too wide. */}
        <g opacity={0.62}>
          <ellipse cx={0} cy={6} rx={124} ry={160} fill={face} />
          <ellipse cx={-48} cy={-22} rx={30} ry={40} fill={hollow} transform="rotate(-12 -48 -22)" />
          <ellipse cx={50} cy={-6} rx={34} ry={46} fill={hollow} transform="rotate(14 50 -6)" />
          <path d="M -104 70 C -60 120 60 120 104 64 C 70 150 -70 156 -104 70 Z" fill={hollow} />
          {[-70, -42, -14, 14, 42, 70].map((x) => <path key={x} d={`M ${x} ${96 + Math.abs(x) * -0.25} v 18`} stroke={face} strokeWidth={4} opacity={0.6} />)}
        </g>
        <g clipPath={`url(#ghv-${id})`}>
          <rect x={-200} y={-300} width={400} height={600} fill={red} opacity={0.62} />
          {[-60, 0, 60].map((x) => <path key={x} d={`M ${x} -270 C ${x + 10} -60 ${x - 8} 120 ${x + 4} 300`} stroke={redD} strokeWidth={6} fill="none" opacity={0.45} />)}
          <g filter={`url(#gsm-${id})`} fill={soot} opacity={0.5}><ellipse cx={-90} cy={160} rx={60} ry={80} /><ellipse cx={110} cy={-160} rx={50} ry={60} /></g>
          <path d="M 0 -250 V -150" stroke={gold} strokeWidth={3} opacity={0.5} />
          <circle cx={0} cy={-140} r={10} fill={gold} opacity={0.6} />
          <circle cx={30} cy={44} r={20} fill="none" stroke={gold} strokeWidth={4} opacity={0.5} />
        </g>
        {/* A hole burnt through the veil over her left eye: one real eye, staring. */}
        <path d="M -82 -50 L -58 -66 L -24 -58 L -14 -30 L -30 2 L -66 6 L -88 -18 Z" fill="#050203" stroke="#3a1206" strokeWidth={4} />
        <ellipse cx={-50} cy={-28} rx={26} ry={20} fill="#e6e2d8" />
        {[[-74, -30, -60, -24], [-70, -16, -58, -22], [-28, -36, -40, -30], [-30, -18, -42, -24]].map(([x1, y1, x2, y2], i) => <path key={`v${i}`} d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke="#b3121b" strokeWidth={2} />)}
        <circle cx={-48 + noise2D(`${id}ey`, t * 1.5, 0) * 3} cy={-28} r={5} fill="#050203" />
        <circle cx={-52} cy={-32} r={2} fill="#fff" opacity={0.9} />
        {lift > 0 && under ? (
          <g>
            <defs>
              <clipPath id={`ghl-${id}`}><rect x={-220} y={edge + 14} width={440} height={400} /></clipPath>
              <clipPath id={`ghf-${id}`}><path d="M -126 -30 C -128 -160 128 -160 126 -30 C 126 82 72 158 0 168 C -72 158 -126 82 -126 -30 Z" /></clipPath>
            </defs>
            <g clipPath={`url(#ghl-${id})`}><g clipPath={`url(#ghf-${id})`}>{under}</g></g>
          </g>
        ) : lift > 0 && (
          <g opacity={Math.min(1, lift * 2)}>
            <path d={`M -116 ${edge + 20} C -100 120 -60 160 0 162 C 60 160 100 120 116 ${edge + 20} Z`} fill={face} />
            <path d={`M -98 ${Math.max(edge + 34, 84)} C -50 ${Math.max(edge + 34, 84) + 44} 50 ${Math.max(edge + 34, 84) + 44} 98 ${Math.max(edge + 34, 84) - 6}`} stroke="#3a0408" strokeWidth={12} fill="none" />
          </g>
        )}
        <path d={`M ${-166 + sw} ${edge} L -112 ${edge + 10} L -64 ${edge + 38} L -20 ${edge + 12} L 30 ${edge + 34} L 70 ${edge + 6} L 120 ${edge + 22} L ${166 + sw} ${edge}`} stroke={gold} strokeWidth={12} fill="none" strokeDasharray="40 10 14 22" />
        {[-1, 1].map((sd) => <path key={`zh${sd}`} d={`M ${sd * 150} -210 C ${sd * 196} -40 ${sd * 196} 160 ${sd * 128} 232`} stroke={gold} strokeWidth={11} fill="none" strokeDasharray="50 18" opacity={0.85} />)}
        {/* Wet black hair slipping out from under the veil, hanging over her face. */}
        {[-120, -96, -60, 70, 104, 130].map((hx, i) => (
          <path key={`hr${i}`} d={`M ${hx} -200 C ${hx + (i % 2 ? 8 : -8)} -60 ${hx - 6 + noise2D(`${id}h${i}`, t * 0.7, 0) * 10} 120 ${hx + 4} ${260 + (i % 3) * 50}`} stroke="#030203" strokeWidth={5 + (i % 3) * 2} fill="none" strokeLinecap="round" />
        ))}
      </g>
      {hand && (
        <g>
          <Hand x={260} y={560} rot={-28} s={1.2} skin={mixHex('#1a1418', '#a8a0a0', light)} line="#2a1208" sleeve={red} spread={1.25} curl={0.1} />
          <g transform="translate(260 560) rotate(-28) scale(1.2)">
            {LONG_NAILS.map(([fx, len], i) => {
              const a = (fx / 48) * 9 * 1.25, l = len * (1 - 0.1 * 0.55);
              return <path key={i} transform={`rotate(${a} ${fx} -140)`} d={`M ${fx - 12} ${-140 - l + 6} L ${fx} ${-140 - l - 46} L ${fx + 12} ${-140 - l + 6} Z`} fill="#140a0a" />;
            })}
            {/* Broken bangles: arcs of red glass with gaps and cracks. */}
            {[0, 1, 2, 3].map((k) => <path key={`c${k}`} d={`M -74 ${-2 + k * 18} L ${-20 + k * 14} ${-2 + k * 18} M ${6 + k * 14} ${-2 + k * 18} L 74 ${-2 + k * 18}`} stroke={k === 1 ? '#e8dcc4' : '#8a0e14'} strokeWidth={11} strokeLinecap="round" />)}
            {[[-30, -12, 20], [34, 50, -30]].map(([sx, sy, r], i) => <path key={`s${i}`} transform={`translate(${sx} ${sy}) rotate(${r})`} d="M -8 0 L 8 -3 L 4 5 Z" fill="#b3121b" />)}
            <g stroke="#4a1a0a" strokeWidth={4} fill="none" opacity={0.5}>
              <circle cx={0} cy={-80} r={26} /><circle cx={0} cy={-80} r={12} />
            </g>
          </g>
        </g>
      )}
    </g>
  );
};

// Guddi (19, the bride-to-be): Dishu's face from Story 4 under a dupatta, a bindi and a small nath.
// haldi 0..1 = turmeric smeared on her cheeks (the haldi day). cloth/dupatta set her clothes.
export const Guddi: React.FC<{
  cx: number; cy: number; s?: number; t: number; id: string; light?: Light; talk?: number; smile?: number; look?: number; lookY?: number;
  haldi?: number; cloth?: string; dupatta?: string; tilt?: number; blinkSeed?: number; cry?: number; tears?: number;
}> = ({ cx, cy, s = 1, t, id, light = 'day', talk = 0, smile = 0.5, look = 0, lookY = 0, haldi = 0, cloth = '#c8452a', dupatta = '#e0602a', tilt = 0, blinkSeed = 1.1, cry = 0, tears = 0 }) => {
  const day = light === 'day' || light === 'candle';
  const dim = (c: string) => (day ? c : mixHex(c, '#05070c', 0.75));
  const gold = day ? GOLD : '#3a3010';
  return (
    <g>
      <GirlFace cx={cx} cy={cy} s={s} t={t} id={id} light={light} body={false} talk={talk} smile={smile} look={look} lookY={lookY} tilt={tilt} blinkSeed={blinkSeed} cry={cry} tears={tears} />
      <g transform={`translate(${cx} ${cy}) scale(${s})`}>
        <rect x={-44} y={150} width={88} height={110} fill={day ? '#a87458' : '#252a38'} />
        <path d="M -330 660 C -322 390 -206 258 -92 240 Q 0 300 92 240 C 206 258 322 390 330 660 Z" fill={dim(cloth)} />
        {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-80 + i * 20} cy={250 + Math.sin((i / 8) * Math.PI) * 44} r={4} fill={gold} />)}
        <g transform={`rotate(${tilt} 0 120)`}>
          <path d="M -300 660 C -330 300 -230 -250 0 -262 C 230 -250 330 300 300 660 L 222 660 C 202 300 162 40 150 -30 C 140 -160 80 -204 0 -206 C -80 -204 -140 -160 -150 -30 C -160 40 -202 300 -222 660 Z" fill={dim(dupatta)} />
          <path d="M -150 -30 C -140 -160 -80 -204 0 -206 C 80 -204 140 -160 150 -30 C 160 40 202 300 222 660" stroke={gold} strokeWidth={9} fill="none" />
          <path d="M -150 -30 C -160 40 -202 300 -222 660" stroke={gold} strokeWidth={9} fill="none" />
          <circle cx={0} cy={-64} r={9} fill={day ? '#c3121b' : '#3a0408'} />
          <circle cx={26} cy={44} r={12} fill="none" stroke={gold} strokeWidth={3.5} />
          {haldi > 0 && [-1, 1].map((sd) => (
            <g key={sd} opacity={haldi * 0.75}>
              <ellipse cx={sd * 80} cy={56} rx={44} ry={30} fill="#f2c21a" />
              <ellipse cx={sd * 60} cy={20} rx={20} ry={12} fill="#f2c21a" />
            </g>
          ))}
          {haldi > 0 && <ellipse cx={0} cy={-104} rx={40} ry={14} fill="#f2c21a" opacity={haldi * 0.6} />}
        </g>
      </g>
    </g>
  );
};

// Bua (Guddi's mother): the same face family as Guddi, older — a maroon saree pallu over her head,
// sindoor in her parting, a big bindi, a mangalsutra, lines at her eyes. Her default face is flat and
// far too calm (smile 0). light 'day' / 'dark' / 'candle' (lantern-lit).
// copy 0..1 = her (Story 4's copy palette): over 0.5 with smile > 0.5 she grins the too-wide grin.
export const Bua: React.FC<{
  cx: number; cy: number; s?: number; t: number; id: string; light?: Light; talk?: number; smile?: number; look?: number; lookY?: number;
  tilt?: number; cry?: number; tears?: number; copy?: number;
}> = ({ cx, cy, s = 1, t, id, light = 'day', talk = 0, smile = 0, look = 0, lookY = 0, tilt = 0, cry = 0, tears = 0, copy = 0 }) => {
  const day = light === 'day' || light === 'candle';
  const dim = (c: string) => (day ? c : mixHex(c, '#05070c', 0.7));
  const gold = day ? GOLD : '#3a3010', line = day ? '#5a2e1e' : '#05070b';
  return (
    <g>
      <GirlFace cx={cx} cy={cy} s={s} t={t} id={id} light={light} body={false} talk={talk} smile={smile} look={look} lookY={lookY} tilt={tilt} blinkSeed={3.3} cry={cry} tears={tears} copy={copy} />
      <g transform={`translate(${cx} ${cy}) scale(${s})`}>
        <rect x={-44} y={150} width={88} height={110} fill={day ? '#9a6a4c' : '#252a38'} />
        <path d="M -330 660 C -322 390 -206 258 -92 240 Q 0 300 92 240 C 206 258 322 390 330 660 Z" fill={dim('#5a1420')} />
        <path d="M -60 250 Q 0 360 60 250" stroke="#0a0a0a" strokeWidth={5} fill="none" strokeDasharray="3 5" />
        <path d="M -12 338 L 0 362 L 12 338 Z" fill={gold} />
        <g transform={`rotate(${tilt} 0 120)`}>
          {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 86} -20 l ${sd * 18} -8 M ${sd * 88} -8 l ${sd * 20} 2`} stroke={line} strokeWidth={3} opacity={0.6} />)}
          {[-1, 1].map((sd) => <path key={`n${sd}`} d={`M ${sd * 30} 58 Q ${sd * 52} 86 ${sd * 48} 112`} stroke={line} strokeWidth={3} fill="none" opacity={0.45} />)}
          <path d="M 0 -214 L 0 -150" stroke={day ? '#c3121b' : '#3a0408'} strokeWidth={9} strokeLinecap="round" />
          <path d="M -300 660 C -330 300 -230 -250 0 -262 C 230 -250 330 300 300 660 L 222 660 C 202 300 162 40 150 -30 C 140 -160 80 -204 0 -206 C -80 -204 -140 -160 -150 -30 C -160 40 -202 300 -222 660 Z" fill={dim('#6a1626')} />
          <path d="M -150 -30 C -140 -160 -80 -204 0 -206 C 80 -204 140 -160 150 -30 C 160 40 202 300 222 660 M -150 -30 C -160 40 -202 300 -222 660" stroke={gold} strokeWidth={9} fill="none" />
          <circle cx={0} cy={-64} r={12} fill={day ? '#b3121b' : '#3a0408'} />
        </g>
      </g>
    </g>
  );
};

// Ojha baba: an old village exorcist — long grey hair, a grey beard, an ash tripundra and a red dot on
// his forehead, rudraksha beads, a saffron-red cloth. possessed 0..1 rolls his eyes up to white; drop
// 0..1 hangs his head forward. talk opens his mouth. fire 0..1 = lit from below by his dhuni.
export const Ojha: React.FC<{ cx: number; cy: number; s?: number; t: number; id: string; talk?: number; look?: number; possessed?: number; drop?: number; scream?: number }> = ({
  cx, cy, s = 1, t, id, talk = 0, look = 0, possessed = 0, drop = 0, scream = 0,
}) => {
  const d = ease(drop), tilt = d * 18;
  return (
    <g transform={`translate(0 ${d * 120 * s})`}>
      <ManFace cx={cx} cy={cy} s={s} t={t} id={id} pal="warm" old long="#b8b1a4" talk={talk} look={look} eyes={d > 0.5 ? 'closed' : possessed > 0.5 ? 'wide' : 'open'} tilt={tilt} scream={scream} />
      <g transform={`translate(${cx} ${cy}) scale(${s})`}>
        <path d="M -340 640 C -330 380 -210 270 -95 250 Q 0 320 95 250 C 210 270 330 380 340 640 Z" fill="#8a2a14" />
        <path d="M -340 640 C -300 420 -160 300 -40 330 L 60 640 Z" fill="#b8481c" opacity={0.85} />
        {Array.from({ length: 13 }).map((_, i) => { const a = Math.PI * (0.15 + (i / 12) * 0.7); return <circle key={i} cx={Math.cos(a) * 130} cy={250 + Math.sin(a) * 120} r={11} fill="#5a2a14" stroke="#2a1006" strokeWidth={2} />; })}
        <g transform={`rotate(${tilt} 0 80)`}>
          <path d="M -112 54 C -104 210 -44 300 0 314 C 44 300 104 210 112 54 C 84 116 44 136 0 138 C -44 136 -84 116 -112 54 Z" fill="#c9c2b6" />
          {[-60, -30, 0, 30, 60].map((x) => <path key={x} d={`M ${x} 140 Q ${x + 6} 220 ${x * 0.6} 290`} stroke="#9a9488" strokeWidth={3} fill="none" opacity={0.7} />)}
          {[-118, -103, -88].map((y) => <path key={y} d={`M -72 ${y} Q 0 ${y - 8} 72 ${y}`} stroke="#e8e4dc" strokeWidth={7} strokeLinecap="round" opacity={0.9} />)}
          <circle cx={0} cy={-104} r={9} fill="#b3121b" />
          {possessed > 0 && d < 0.5 && [-1, 1].map((sd) => (
            <g key={sd} opacity={possessed}>
              <ellipse cx={sd * 56} cy={-36} rx={31} ry={17} fill="#eef0f2" />
              <path d={`M ${sd * 56 - 24} -32 l 12 -4 M ${sd * 56 + 22} -30 l -10 -6 M ${sd * 56 - 6} -24 l 4 -8`} stroke="#b3121b" strokeWidth={1.8} />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
};

// A hand with fresh henna on the palm and fingertips, and red-and-gold bangles. Same origin and
// orientation as <Hand>: wrist at (x, y), fingers toward -y before rot.
export const MehndiHand: React.FC<{ x: number; y: number; rot?: number; s?: number; light?: number; sleeve?: string; spread?: number; curl?: number }> = ({
  x, y, rot = 0, s = 1, light = 1, sleeve, spread = 1, curl = 0,
}) => {
  const mehndi = mixHex('#1a0a04', '#8a3410', light), skin = mixHex('#2a1a12', '#c99a7a', light);
  const fingers = [[-48, 112], [-16, 130], [16, 124], [46, 100]] as const;
  return (
    <g>
      <Hand x={x} y={y} rot={rot} s={s} skin={skin} line="#3a1208" sleeve={sleeve} spread={spread} curl={curl} />
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
        {fingers.map(([fx, len], i) => {
          const a = (fx / 48) * 9 * spread, l = len * (1 - curl * 0.55);
          return <rect key={i} x={fx - 15} y={-140 - l} width={30} height={34} rx={15} fill={mehndi} transform={`rotate(${a} ${fx} -140)`} />;
        })}
        <g stroke={mehndi} strokeWidth={4} fill="none">
          <circle cx={0} cy={-80} r={30} /><circle cx={0} cy={-80} r={14} />
          {Array.from({ length: 8 }).map((_, i) => { const a = (i / 8) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 44} cy={-80 + Math.sin(a) * 44} r={5} fill={mehndi} />; })}
          <path d="M -50 -20 Q 0 -6 50 -24" />
        </g>
        {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-80} y={2 + k * 15} width={160} height={11} rx={5} fill={k % 3 === 1 ? mixHex('#2a2208', GOLD, light) : mixHex('#2a0406', '#c0141e', light)} />)}
      </g>
    </g>
  );
};

// Bare footprints in the mud, seen from above: his (big, pressed dark), and hers (small, alta red),
// walking side by side around a circle centred at (cx, cy). n prints each; ry squashes the circle.
const Print: React.FC<{ x: number; y: number; rot: number; s: number; fill: string; op?: number }> = ({ x, y, rot, s, fill, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill={fill} opacity={op}>
    <ellipse cx={0} cy={10} rx={20} ry={34} />
    <ellipse cx={-2} cy={-30} rx={16} ry={14} />
    {[[-15, -54, 7], [-4, -58, 6], [6, -56, 5.5], [14, -50, 5], [20, -42, 4.5]].map(([tx, ty, r], i) => <circle key={i} cx={tx} cy={ty} r={r} />)}
  </g>
);
export const PrintRing: React.FC<{ cx: number; cy: number; rx: number; ry: number; n?: number; light?: number; arc?: number }> = ({ cx, cy, rx, ry, n = 16, light = 0.5, arc = 1 }) => {
  const mud = mixHex('#020202', '#1e140c', light), alta = mixHex('#2a0406', ALTA, 0.4 + light * 0.6);
  return (
    <g>
      {Array.from({ length: Math.round(n * arc) }).map((_, i) => {
        const a = (i / n) * Math.PI * 2, deg = (a * 180) / Math.PI + 90;
        const side = i % 2 ? 1 : -1;
        const ox = Math.cos(a), oy = Math.sin(a);
        return (
          <g key={i}>
            <Print x={cx + ox * (rx - 36) + side * 10 * -oy} y={cy + oy * (ry - 14)} rot={deg} s={1.25} fill={mud} op={0.9} />
            <Print x={cx + ox * (rx + 40) + side * 8 * -oy} y={cy + oy * (ry + 18) + 6} rot={deg} s={0.78} fill={alta} op={0.9} />
          </g>
        );
      })}
    </g>
  );
};
