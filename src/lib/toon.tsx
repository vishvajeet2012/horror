// Cartoon cast for the comedy reels, in the look of the "cartoon" cover (src/lab/ComedyCovers.tsx frame 0):
// अपर्णा (two plaits), अर्शिता (ponytail), रिया (bob), खन्ना मैम (saree, bun, round glasses) and टर्रू the frog.
// Each character is drawn around its face centre (0,0) at scale 1, face ~210px wide. Arm poses are plain data
// (elbow + hand point per arm), so a shot can tween from one pose to the next with mixPose(). The mouth opens
// with the line's lip-sync envelope (tl.mouth), the eyes blink on their own.
import React from 'react';

export const INK = '#4a2a1c';
const SW = 4;
export const C = {
  skin: '#f6c7a1', shade: '#e8a982', blush: '#ff8fa3', shirt: '#ffffff', tie: '#2c4fa3', strap: '#c0742f',
  iris: '#3b2416', mouth: '#6b1f24', tongue: '#f07a86', lip: '#ef8a98', teeth: '#ffffff',
  cream: '#fff8ec', creamLine: '#c9a27e', choco: '#5a3220', sponge: '#7b4728', layer: '#fff1de', icing: '#f78fb3',
  cherry: '#e3263f', plate: '#eaf2fb', candle: '#5fc8ff', flame: '#ffb627',
  frog: '#79cf45', frogLine: '#2e6a1a', frogBelly: '#d6f3a0', ribbon: '#e3263f', clip: '#ffd23f',
  saree: '#8e2a5a', sareeB: '#b83d77', zari: '#f2c14e', blouse: '#5a1a3a', glass: '#dff3ff', marker: '#2c4fa3',
};
const HAIR = { aparna: '#2a1712', arshita: '#4a2516', riya: '#1c1210' };

export const o = (fill: string, sw = SW, stroke = INK) => ({ fill, stroke, strokeWidth: sw, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const });
export const ln = (sw = 5, stroke = INK) => ({ fill: 'none', stroke, strokeWidth: sw, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const });
export const ell = (cx: number, cy: number, rx: number, ry = rx) =>
  `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
// A rounded bar from a to b: an arm, a finger, a marker.
export const capsule = ([ax, ay]: number[], [bx, by]: number[], r: number) => {
  const l = Math.hypot(bx - ax, by - ay) || 1, nx = (-(by - ay) / l) * r, ny = ((bx - ax) / l) * r;
  return `M ${ax + nx} ${ay + ny} L ${bx + nx} ${by + ny} A ${r} ${r} 0 0 0 ${bx - nx} ${by - ny} L ${ax - nx} ${ay - ny} A ${r} ${r} 0 0 0 ${ax + nx} ${ay + ny} Z`;
};
export const star = (cx: number, cy: number, R: number, r: number, n = 5) =>
  Array.from({ length: n * 2 }).map((_, i) => {
    const a = (Math.PI * i) / n - Math.PI / 2, k = i % 2 ? r : R;
    return `${i ? 'L' : 'M'} ${cx + k * Math.cos(a)} ${cy + k * Math.sin(a)}`;
  }).join(' ') + ' Z';
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// ---------- Shapes ----------

const FACE = 'M -106 -10 C -108 -96 -58 -134 0 -134 C 58 -134 108 -96 106 -10 C 104 66 60 124 0 124 C -60 124 -104 66 -106 -10 Z';
const SHADE = 'M 46 -124 C 100 -94 112 -24 102 36 C 90 92 52 120 4 124 C 52 98 78 40 74 -16 C 70 -66 60 -100 46 -124 Z';
const NECK = 'M -28 90 L -28 186 L 28 186 L 28 90 Z';
const TORSO = 'M -172 330 C -170 232 -112 184 -40 170 L 40 170 C 112 184 170 232 172 330 L 190 900 L -190 900 Z';
const COLLAR = ['M 0 200 L -50 164 L -68 224 Z', 'M 0 200 L 50 164 L 68 224 Z'];
const TIE = ['M -10 222 L 10 222 L 24 410 L 0 440 L -24 410 Z', 'M -15 194 L 15 194 L 11 224 L -11 224 Z'];
const STRAP = 'M -118 196 L -82 176 L 178 572 L 140 600 Z';
const PONY = 'M 60 -150 C 150 -210 240 -150 222 -40 C 212 24 232 92 206 150 C 176 96 164 36 152 -16 C 140 -76 112 -118 60 -150 Z';
const HAIR_BACK = {
  aparna: 'M -126 30 C -146 -124 -70 -176 0 -176 C 70 -176 146 -124 126 30 Z',
  arshita: 'M -126 20 C -146 -124 -70 -176 0 -176 C 70 -176 146 -124 126 20 Z',
  riya: 'M -138 96 C -162 -110 -72 -180 0 -180 C 72 -180 162 -110 138 96 C 120 110 104 96 104 64 L -104 64 C -104 96 -120 110 -138 96 Z',
};
const HAIR_FRONT = {
  aparna: 'M -110 -16 C -114 -112 -52 -152 0 -148 C 52 -152 114 -112 110 -16 C 100 -70 72 -100 30 -106 C 18 -98 8 -90 0 -84 C -8 -90 -18 -98 -30 -106 C -72 -100 -100 -70 -110 -16 Z',
  arshita: 'M -110 -8 C -116 -112 -40 -152 20 -150 C 82 -148 116 -102 110 -20 C 98 -78 62 -108 14 -110 C -14 -80 -58 -56 -110 -8 Z',
  riya: 'M -114 -20 C -120 -124 -50 -160 0 -160 C 50 -160 120 -124 114 -20 C 104 -44 96 -58 84 -60 C 70 -48 56 -60 44 -62 C 30 -50 14 -62 0 -62 C -14 -62 -30 -50 -44 -62 C -56 -60 -70 -48 -84 -60 C -96 -58 -104 -44 -114 -20 Z',
};
const SPLAT = 'M -104 28 C -112 8 -92 -4 -78 6 C -72 -8 -52 -10 -44 2 C -34 -8 -14 -4 -10 8 C 4 0 24 6 22 22 C 36 26 36 46 22 50 C 26 58 18 64 8 60 C -2 70 -24 76 -34 68 L -36 92 C -36 102 -46 102 -46 92 L -48 74 C -60 80 -70 76 -72 68 L -74 108 C -74 120 -88 120 -88 108 L -88 64 C -104 60 -112 44 -104 28 Z';
const SPLAT_ICING = 'M -96 30 C -80 18 -60 22 -48 30 C -36 38 -20 34 -8 26 C -4 36 -20 48 -40 46 C -60 44 -76 50 -92 44 C -100 40 -100 34 -96 30 Z';
const HAIR_SPLAT = 'M 30 -126 C 26 -142 48 -150 58 -138 C 70 -148 90 -138 84 -122 C 94 -112 82 -98 70 -104 C 60 -94 40 -98 40 -110 C 28 -110 24 -120 30 -126 Z';
const CHUNK = 'M -11 -8 L 10 -10 L 12 8 L -9 10 Z';

// ---------- Poses ----------

// [elbowX, elbowY, handX, handY] in the character's own space; left arm hangs off (-148,250), right off (148,250).
type Arm = [number, number, number, number];
export type Hold = 'finger' | 'point' | 'marker' | 'paratha' | 'poori' | 'chips' | 'open' | 'fist' | 'none';
export type Pose = { l: Arm; r: Arm; lh?: Hold; rh?: Hold };

export const POSE: Record<string, Pose> = {
  down: { l: [-190, 420, -196, 620], r: [190, 420, 196, 620] },
  desk: { l: [-206, 400, -96, 466], r: [206, 400, 96, 466] },
  cheeks: { l: [-204, 344, -116, 64], r: [204, 344, 116, 64], lh: 'open', rh: 'open' },
  cake: { l: [-200, 420, 6, 358], r: [206, 410, 186, 350] },
  shh: { l: [-206, 412, -6, 128], r: [190, 420, 196, 620], lh: 'finger' },
  marker: { l: [-190, 420, -196, 620], r: [214, 360, 176, 150], rh: 'marker' },
  board: { l: [-190, 420, -196, 620], r: [246, 200, 330, 40], rh: 'marker' },
  tiffin: { l: [-206, 400, -96, 466], r: [196, 380, 70, 108], rh: 'paratha' },
  poori: { l: [-206, 400, -96, 466], r: [196, 380, 70, 108], rh: 'poori' },
  chips: { l: [-196, 420, -30, 380], r: [196, 380, 62, 104], lh: 'chips' },
  facepalm: { l: [-190, 420, -196, 620], r: [196, 300, 34, -24], rh: 'open' },
  chin: { l: [-160, 440, -64, 128], r: [206, 400, 96, 466] },
  up: { l: [-262, 170, -250, -70], r: [262, 170, 250, -70], lh: 'open', rh: 'open' },
  point: { l: [-190, 420, -196, 620], r: [250, 300, 340, 220], rh: 'point' },
  reach: { l: [-190, 420, -196, 620], r: [260, 320, 380, 330], rh: 'point' },
  wave: { l: [-190, 420, -196, 620], r: [250, 210, 280, 0], rh: 'open' },
  hips: { l: [-260, 380, -170, 520], r: [260, 380, 170, 520], lh: 'fist', rh: 'fist' },
  hug: { l: [-262, 330, -400, 320], r: [262, 330, 400, 320], lh: 'open', rh: 'open' },
  elbow: { l: [-190, 420, -196, 620], r: [300, 300, 140, 330], rh: 'fist' },
  scrap: { l: [-196, 430, -80, 340], r: [196, 430, 80, 340] },
  fists: { l: [-230, 330, -170, 170], r: [230, 330, 170, 170], lh: 'fist', rh: 'fist' },
  robotA: { l: [-210, 380, -210, 250], r: [210, 380, 230, 520], lh: 'fist', rh: 'fist' },
  robotB: { l: [-210, 380, -230, 520], r: [210, 380, 210, 250], lh: 'fist', rh: 'fist' },
  bag: { l: [-200, 420, -60, 560], r: [200, 420, 60, 560] },
};
export const mixPose = (a: Pose, b: Pose, p: number): Pose => {
  const m = (x: Arm, y: Arm) => x.map((v, i) => lerp(v, y[i], p)) as Arm;
  return { l: m(a.l, b.l), r: m(a.r, b.r), lh: p < 0.5 ? a.lh : b.lh, rh: p < 0.5 ? a.rh : b.rh };
};

const HoldProp: React.FC<{ hold: Hold; hx: number; hy: number; ang: number }> = ({ hold, hx, hy, ang }) => {
  if (hold === 'finger') return <path d={capsule([hx + 2, hy - 14], [hx + 6, hy - 74], 9)} {...o(C.skin)} />;
  if (hold === 'point') {
    const r = (ang * Math.PI) / 180;
    return <path d={capsule([hx, hy], [hx + Math.cos(r) * 58, hy + Math.sin(r) * 58], 9)} {...o(C.skin)} />;
  }
  if (hold === 'marker') return (
    <g transform={`translate(${hx} ${hy}) rotate(28)`}>
      <path d={capsule([0, 20], [0, -78], 11)} {...o(C.marker)} />
      <path d="M -11 -60 L 11 -60" {...ln(3, '#ffffff')} />
      <path d={capsule([0, -78], [0, -96], 6)} {...o('#1b2f66')} />
    </g>
  );
  if (hold === 'paratha') return <path d={`M ${hx - 54} ${hy - 10} A 54 54 0 0 1 ${hx + 54} ${hy - 10} L ${hx + 40} ${hy + 8} L ${hx - 40} ${hy + 8} Z`} {...o('#e8b25e')} />;
  if (hold === 'poori') return <path d={ell(hx, hy - 24, 40, 34)} {...o('#f0c060')} />;
  if (hold === 'chips') return (
    <g transform={`translate(${hx} ${hy}) rotate(-8)`}>
      <path d="M -62 -110 L -50 -98 L -38 -110 L -26 -98 L -14 -110 L -2 -98 L 10 -110 L 22 -98 L 34 -110 L 46 -98 L 58 -110 L 62 40 L -62 40 Z" {...o('#ffcf3f')} />
      <path d={ell(0, -30, 40, 30)} {...o('#e3263f', 3)} />
      <text x={0} y={-20} textAnchor="middle" fontFamily="Baloo2" fontWeight={800} fontSize={30} fill="#fff">चिप्स</text>
    </g>
  );
  if (hold === 'open') return <path d={ell(hx, hy, 36, 44)} {...o(C.skin)} />;
  if (hold === 'fist') return <path d={ell(hx, hy, 28, 26)} {...o(C.skin)} />;
  return null;
};

const Arms: React.FC<{ pose: Pose; sleeve?: string; skin?: string }> = ({ pose, sleeve = C.shirt, skin = C.skin }) => (
  <g>
    {([[-1, pose.l, pose.lh], [1, pose.r, pose.rh]] as const).map(([side, a, hold]) => {
      const S = [side * 148, 250], E = [a[0], a[1]], Hd = [a[2], a[3]];
      const ang = (Math.atan2(Hd[1] - E[1], Hd[0] - E[0]) * 180) / Math.PI;
      const cuff = [lerp(S[0], E[0], 0.62), lerp(S[1], E[1], 0.62)];
      return (
        <g key={side}>
          <path d={capsule(S, E, 30)} {...o(skin)} />
          <path d={capsule(S, cuff, 40)} {...o(sleeve)} />
          <path d={capsule(E, Hd, 25)} {...o(skin)} />
          {hold !== 'open' && hold !== 'fist' && <path d={ell(Hd[0], Hd[1], 30, 25)} transform={`rotate(${ang} ${Hd[0]} ${Hd[1]})`} {...o(skin)} />}
          {hold && <HoldProp hold={hold} hx={Hd[0]} hy={Hd[1]} ang={ang} />}
        </g>
      );
    })}
  </g>
);

// ---------- Faces ----------

export type Mood =
  | 'neutral' | 'happy' | 'laugh' | 'shock' | 'scream' | 'guilty' | 'sad' | 'tired' | 'sly' | 'serious'
  | 'worried' | 'proud' | 'puff' | 'teary' | 'sleep' | 'dreamy' | 'chew' | 'yell';
type EyeK = 'normal' | 'wide' | 'happy' | 'closed' | 'half' | 'sad';
type BrowK = 'normal' | 'up' | 'high' | 'worried' | 'sad' | 'angry' | 'flat' | 'sly';
type MouthK = 'smile' | 'grin' | 'yell' | 'o' | 'scream' | 'wobble' | 'frown' | 'flat' | 'smirk' | 'puff' | 'chew' | 'small';
const MOODS: Record<Mood, [EyeK, BrowK, MouthK]> = {
  neutral: ['normal', 'normal', 'smile'], happy: ['normal', 'up', 'grin'], laugh: ['happy', 'up', 'yell'],
  shock: ['wide', 'high', 'o'], scream: ['wide', 'high', 'scream'], guilty: ['half', 'worried', 'wobble'],
  sad: ['sad', 'sad', 'frown'], tired: ['half', 'flat', 'flat'], sly: ['half', 'sly', 'smirk'],
  serious: ['normal', 'angry', 'flat'], worried: ['normal', 'worried', 'frown'], proud: ['happy', 'up', 'grin'],
  puff: ['wide', 'high', 'puff'], teary: ['happy', 'worried', 'smile'], sleep: ['closed', 'flat', 'small'],
  dreamy: ['happy', 'up', 'smile'], chew: ['happy', 'up', 'chew'], yell: ['normal', 'angry', 'yell'],
};

// An open mouth whose height follows the lip-sync value; smiling moods curl the top lip up and show teeth.
const TalkMouth: React.FC<{ open: number; smile: boolean }> = ({ open, smile }) => {
  const w = 24 + 8 * open, h = 10 + 46 * open, top = smile ? -8 : 0;
  return (
    <g>
      <path d={`M ${-w} 60 Q 0 ${60 + top} ${w} 60 Q 0 ${60 + h} ${-w} 60 Z`} {...o(C.mouth)} />
      {smile && h > 22 && <path d={`M ${-w * 0.7} 60 Q 0 ${56 + top} ${w * 0.7} 60 L ${w * 0.6} 67 Q 0 ${63 + top} ${-w * 0.6} 67 Z`} fill={C.teeth} />}
      {h > 26 && <path d={ell(0, 60 + h * 0.42, w * 0.5, h * 0.12)} fill={C.tongue} />}
    </g>
  );
};

const Eyes: React.FC<{ k: EyeK; blink: boolean; look: number; lookY: number; winkL: number; winkR: number; lashes: boolean }> = ({ k, blink, look, lookY, winkL, winkR, lashes }) => (
  <g>
    {[-1, 1].map((sg) => {
      const x = sg * 42, wink = sg < 0 ? winkL : winkR;
      const shut = (blink && k !== 'happy' && k !== 'closed') || wink > 0.5;
      const lash = lashes && <path d={`M ${sg * 64} -22 L ${sg * 78} -30 M ${sg * 56} -32 L ${sg * 66} -44`} {...ln(4)} />;
      if (k === 'happy' || shut && k !== 'closed') return (
        <g key={sg}>
          <path d={k === 'happy' ? `M ${x - 24} 0 C ${x - 16} -26 ${x + 16} -26 ${x + 24} 0` : `M ${x - 24} -6 C ${x - 12} 6 ${x + 12} 6 ${x + 24} -6`} {...ln(7)} />
          {lash}
        </g>
      );
      if (k === 'closed') return <path key={sg} d={`M ${x - 24} -4 C ${x - 12} 10 ${x + 12} 10 ${x + 24} -4`} {...ln(6)} />;
      const wide = k === 'wide', ry = wide ? 34 : 30, rx = wide ? 27 : 25, ir = wide ? 10 : 14;
      const ix = x + look * (wide ? 6 : 10), iy = (wide ? -2 : 0) + lookY * 8;
      return (
        <g key={sg}>
          <path d={ell(x, -4, rx, ry)} {...o('#ffffff')} />
          <path d={ell(ix, iy, ir)} fill={C.iris} />
          <path d={ell(ix + 4, iy - 5, ir * 0.3)} fill="#ffffff" />
          {(k === 'half' || k === 'sad') && (
            <path d={k === 'half' ? `M ${x - 28} -2 C ${x - 26} -42 ${x + 26} -42 ${x + 28} -2 Z` : `M ${x - 28} -14 C ${x - 20} -42 ${x + 20} -42 ${x + 28} ${-26 + sg * 0} Z`} {...o(C.skin)} />
          )}
          {lash}
        </g>
      );
    })}
  </g>
);

const BROW: Record<BrowK, (sg: number) => string> = {
  normal: (sg) => `M ${sg * 70} -58 C ${sg * 58} -70 ${sg * 36} -72 ${sg * 22} -64`,
  up: (sg) => `M ${sg * 72} -64 C ${sg * 60} -78 ${sg * 36} -80 ${sg * 22} -72`,
  high: (sg) => `M ${sg * 72} -70 C ${sg * 60} -86 ${sg * 34} -88 ${sg * 20} -76`,
  worried: (sg) => `M ${sg * 72} -48 C ${sg * 58} -50 ${sg * 40} -58 ${sg * 24} -72`,
  sad: (sg) => `M ${sg * 72} -46 C ${sg * 58} -50 ${sg * 40} -56 ${sg * 24} -68`,
  angry: (sg) => `M ${sg * 72} -66 C ${sg * 58} -62 ${sg * 40} -56 ${sg * 22} -48`,
  flat: (sg) => `M ${sg * 70} -56 L ${sg * 22} -56`,
  sly: (sg) => (sg < 0 ? `M -70 -54 L -22 -54` : `M 72 -72 C 60 -80 38 -78 22 -66`),
};

const Mouth: React.FC<{ k: MouthK; talk: number; t: number }> = ({ k, talk, t }) => {
  if (talk > 0.06 && k !== 'scream' && k !== 'yell' && k !== 'puff') return <TalkMouth open={talk} smile={k === 'smile' || k === 'grin' || k === 'smirk'} />;
  switch (k) {
    case 'smile': return <path d="M -30 58 C -12 76 12 76 30 58" {...ln(6)} />;
    case 'grin': return (
      <g>
        <path d="M -44 52 L 44 52 C 40 100 -40 100 -44 52 Z" {...o(C.mouth)} />
        <path d="M -40 53 L 40 53 L 37 64 L -37 64 Z" fill={C.teeth} />
        <path d={ell(0, 84, 14, 6)} fill={C.tongue} />
      </g>
    );
    case 'yell': {
      const h = 0.75 + talk * 0.4;
      return (
        <g>
          <path d={`M -54 40 L 54 40 C 52 ${40 + 76 * h} -52 ${40 + 76 * h} -54 40 Z`} {...o(C.mouth)} />
          <path d="M -48 41 L 48 41 L 45 56 L -45 56 Z" fill={C.teeth} />
          <path d={ell(0, 40 + 57 * h - 4, 18, 8)} fill={C.tongue} />
        </g>
      );
    }
    case 'o': return (
      <g>
        <path d={ell(0, 76, 25, 31)} {...o(C.lip)} />
        <path d={ell(0, 77, 16, 22)} {...o(C.mouth)} />
      </g>
    );
    case 'scream': {
      const h = 1 + talk * 0.35 + Math.sin(t * 40) * 0.04;
      return (
        <g>
          <path d={ell(0, 82, 34, 44 * h)} {...o(C.lip)} />
          <path d={ell(0, 83, 24, 34 * h)} {...o(C.mouth)} />
          <path d={ell(0, 83 + 22 * h, 14, 7)} fill={C.tongue} />
        </g>
      );
    }
    case 'wobble': return <path d="M -32 66 C -18 78 -6 62 6 70 C 16 76 26 70 34 60" {...ln(6)} />;
    case 'frown': return <path d="M -28 74 C -12 60 12 60 28 74" {...ln(6)} />;
    case 'flat': return <path d="M -24 66 L 24 66" {...ln(6)} />;
    case 'smirk': return <path d="M -26 68 C -6 72 14 66 32 54" {...ln(6)} />;
    case 'puff': return <path d={ell(0, 70, 10, 8)} {...o(C.mouth)} />;
    case 'small': return <path d={ell(0, 70, 9, 7)} {...o(C.mouth)} />;
    case 'chew': {
      const c = Math.sin(t * 14);
      return <path d={`M -22 ${66 + c * 3} C -8 ${74 - c * 4} 8 ${74 + c * 4} 22 ${66 - c * 3}`} {...ln(6)} />;
    }
  }
  return null;
};

// ---------- अपर्णा / अर्शिता / रिया ----------

export type Who = 'aparna' | 'arshita' | 'riya';
export type GirlProps = {
  who: Who; x: number; y: number; s?: number; t: number;
  mood?: Mood; talk?: number; look?: number; lookY?: number; tilt?: number; headY?: number; flip?: boolean;
  pose?: Pose; winkL?: number; winkR?: number; noBlink?: boolean;
  cake?: 'half' | 'crumbs'; cakeFace?: boolean; choco?: boolean; red?: number; tears?: number; sweat?: number;
  frog?: React.ReactNode;
};

const BLINK_SEED = { aparna: 0.3, arshita: 1.7, riya: 2.6 };
export const blinking = (t: number, seed: number) => (t + seed) % 3.4 < 0.11;

// Half-eaten cake on a plate, held at chest height (रिया's bite out of the top-right corner, the "18" candle).
export const Cake: React.FC<{ x?: number; y?: number; state?: 'full' | 'half' | 'crumbs'; flame?: boolean }> = ({ x = 0, y = 0, state = 'half', flame = true }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={ell(104, 340, 132, 20)} {...o(C.plate)} />
    {state === 'crumbs' ? (
      [[60, 326], [96, 330], [130, 324], [150, 332], [80, 334]].map(([cx, cy], i) => <path key={i} d={CHUNK} transform={`translate(${cx} ${cy}) rotate(${i * 40})`} {...o(C.sponge, 2)} />)
    ) : (
      <g>
        <path d={state === 'full' ? 'M 10 336 L 10 204 L 198 204 L 198 336 Z' : 'M 10 336 L 10 204 L 144 204 C 148 226 164 236 178 230 C 180 246 190 254 198 252 L 198 336 Z'} {...o(C.sponge)} />
        {[270, 304].map((yy) => <path key={yy} d={`M 12 ${yy} L 196 ${yy} L 196 ${yy + 12} L 12 ${yy + 12} Z`} fill={C.layer} />)}
        <path d={state === 'full'
          ? 'M 6 196 L 202 196 C 204 206 204 212 200 216 C 190 220 186 232 180 232 C 172 232 172 216 160 214 C 148 214 146 236 136 236 C 126 236 126 214 112 214 C 100 214 98 238 90 238 C 82 238 82 216 72 214 C 60 214 58 228 50 228 C 42 228 42 214 32 214 C 20 214 18 232 10 232 C 4 232 6 214 6 196 Z'
          : 'M 6 196 L 144 196 C 146 204 146 210 144 214 C 136 218 132 230 126 230 C 120 230 120 216 112 214 C 100 212 98 238 90 238 C 82 238 82 216 72 214 C 60 214 58 228 50 228 C 42 228 42 214 32 214 C 20 214 18 232 10 232 C 4 232 6 214 6 196 Z'} {...o(C.icing)} />
        <text x={66} y={194} textAnchor="middle" fontFamily="Baloo2" fontWeight={800} fontSize={64} paintOrder="stroke" {...o(C.candle, 3)}>18</text>
        {flame && <path d="M 66 112 C 82 130 82 146 66 152 C 50 146 50 130 66 112 Z" {...o(C.flame, 3, '#e86a1a')} />}
      </g>
    )}
  </g>
);

const Braid: React.FC<{ sg: number; hair: string }> = ({ sg, hair }) => {
  const bx = sg * 144;
  return (
    <g>
      {Array.from({ length: 7 }).map((_, i) => {
        const u = i / 6, x = sg * (114 + 30 * u), y = 40 + 270 * u;
        return <path key={i} d={ell(x, y, 30 - 6 * u, 26)} transform={`rotate(${(i % 2 ? 1 : -1) * 28 * sg} ${x} ${y})`} {...o(hair)} />;
      })}
      <path d={`M ${bx - 16} 334 C ${bx - 22} 372 ${bx - 8} 394 ${bx} 404 C ${bx + 8} 394 ${bx + 22} 372 ${bx + 16} 334 Z`} {...o(hair)} />
      <g transform={`translate(${bx} 330)`}>
        <path d="M 0 0 L -40 -24 L -40 24 Z" {...o(C.ribbon, 3)} />
        <path d="M 0 0 L 40 -24 L 40 24 Z" {...o(C.ribbon, 3)} />
        <path d={ell(0, 0, 11)} {...o(C.ribbon, 3)} />
      </g>
    </g>
  );
};

const CakeFace: React.FC = () => (
  <g>
    <path d={SPLAT} {...o(C.cream, SW, C.creamLine)} />
    <path d={SPLAT_ICING} {...o(C.icing)} />
    <path d={HAIR_SPLAT} {...o(C.cream, SW, C.creamLine)} />
    <path d="M 40 -122 C 50 -132 70 -132 78 -122 C 70 -114 50 -114 40 -122 Z" {...o(C.icing)} />
    {[[-70, 54, 20, 1.2], [-22, 52, -15, 1], [58, -128, 10, 1], [-56, 8, 35, 0.8]].map(([x, y, r, k]) => (
      <path key={`${x}${y}`} d={CHUNK} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} {...o(C.sponge, 3)} />
    ))}
    <path d="M 0 8 C 2 -4 10 -12 22 -16" {...ln(5)} />
    <path d={ell(0, 24, 16)} {...o(C.cherry, 3)} />
    <path d={ell(-5, 18, 4)} fill="#ffffff" />
  </g>
);

const ChocoFace: React.FC = () => (
  <g>
    <path d="M -42 62 C -46 54 -36 50 -30 56 C -26 62 -28 72 -35 73 C -40 74 -44 68 -42 62 Z" {...o(C.sponge, 3)} />
    <path d="M 12 78 C 19 77 21 84 19 91 C 17 97 11 97 10 91 C 9 86 8 80 12 78 Z" {...o(C.sponge, 3)} />
    <path d="M 52 54 C 58 44 76 44 80 54 C 84 64 70 70 60 66 C 54 64 50 60 52 54 Z" {...o(C.icing, 3)} />
    {[[-18, 112, 5], [26, 116, 4], [-48, 98, 4]].map(([x, y, r]) => <path key={x} d={ell(x, y, r)} {...o(C.sponge, 2)} />)}
  </g>
);

export const Girl: React.FC<GirlProps> = ({
  who, x, y, s = 1, t, mood = 'neutral', talk = 0, look = 0, lookY = 0, tilt = 0, headY = 0, flip, pose = POSE.down,
  winkL = 0, winkR = 0, noBlink, cake, cakeFace, choco, red = 0, tears = 0, sweat = 0, frog,
}) => {
  const hair = HAIR[who];
  const [eyeK, browK, mouthK] = MOODS[mood];
  const blink = !noBlink && blinking(t, BLINK_SEED[who]);
  const head = `translate(0 ${headY}) rotate(${tilt} 0 110)`;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g transform={head}>
        {who === 'arshita' && <path d={PONY} transform="scale(-1 1)" {...o(hair)} />}
        <path d={HAIR_BACK[who]} {...o(hair)} />
      </g>
      <path d={TORSO} {...o(C.shirt)} />
      {who === 'aparna' && <path d={STRAP} {...o(C.strap)} />}
      <path d={NECK} {...o(C.skin)} />
      {COLLAR.map((d) => <path key={d} d={d} {...o(C.shirt)} />)}
      {TIE.map((d) => <path key={d} d={d} {...o(C.tie)} />)}
      <g transform={head}>
        {who === 'aparna' && [-1, 1].map((sg) => <Braid key={sg} sg={sg} hair={hair} />)}
        {[-1, 1].map((sg) => <path key={sg} d={ell(sg * 104, 6, 16, 24)} {...o(C.skin)} />)}
        <path d={FACE} {...o(C.skin)} />
        <path d={SHADE} fill={C.shade} fillOpacity={0.55} />
        {red > 0 && <path d={FACE} fill="#ff4d5e" opacity={0.45 * red} />}
        <path d={HAIR_FRONT[who]} {...o(hair)} />
        {who === 'arshita' && <path d={ell(-78, -156, 24)} {...o(C.ribbon, 3)} />}
        {who === 'riya' && <path d={star(72, -116, 24, 11)} {...o(C.clip, 3)} />}
        {!cakeFace && [-1, 1].map((sg) => <path key={sg} d={ell(sg * 66, 38, mouthK === 'puff' ? 26 : 18, mouthK === 'puff' ? 18 : 10)} fill={C.blush} fillOpacity={0.5 + red * 0.4} />)}
        {mouthK === 'puff' && [-1, 1].map((sg) => <path key={`p${sg}`} d={`M ${sg * 92} 20 C ${sg * 112} 40 ${sg * 108} 76 ${sg * 86} 88`} {...ln(4)} />)}
        {!cakeFace && <path d="M -6 26 C -2 34 6 34 10 26" {...ln(5)} />}
        {cakeFace && <CakeFace />}
        {choco && <ChocoFace />}
        {[-1, 1].map((sg) => <path key={`b${sg}`} d={BROW[browK](sg)} {...ln(8)} />)}
        <Eyes k={eyeK} blink={blink} look={look} lookY={lookY} winkL={winkL} winkR={winkR} lashes />
        <Mouth k={mouthK} talk={talk} t={t} />
        {tears > 0 && [-1, 1].map((sg) => <path key={`t${sg}`} d={`M ${sg * 50} 14 C ${sg * 44} ${30 + 40 * tears} ${sg * 60} ${30 + 40 * tears} ${sg * 54} 14 Z`} {...o('#9fdcff', 3, '#4a8fc0')} />)}
        {sweat > 0 && <path d="M 112 -60 C 100 -36 104 -20 116 -20 C 128 -20 130 -36 112 -60 Z" opacity={sweat} {...o('#9fdcff', 3, '#4a8fc0')} />}
        {frog}
      </g>
      <Arms pose={pose} />
      {cake && <Cake state={cake === 'crumbs' ? 'crumbs' : 'half'} flame={cake !== 'crumbs'} />}
    </g>
  );
};

// ---------- खन्ना मैम ----------

const T_FACE = 'M -100 -6 C -102 -96 -56 -136 0 -136 C 56 -136 102 -96 100 -6 C 98 74 58 130 0 130 C -58 130 -98 74 -100 -6 Z';
const T_HAIR = 'M -112 30 C -130 -120 -64 -168 0 -168 C 64 -168 130 -120 112 30 C 104 -40 76 -96 12 -112 L 0 -100 L -12 -112 C -76 -96 -104 -40 -112 30 Z';
const T_BODY = 'M -176 340 C -174 236 -114 186 -40 172 L 40 172 C 114 186 174 236 176 340 L 196 900 L -196 900 Z';
const T_PALLU = 'M -150 214 C -110 196 -70 186 -40 180 L 180 820 L 60 900 L -40 900 C -60 640 -120 420 -150 214 Z';
export type TeacherMood = 'stern' | 'raised' | 'smile' | 'shock' | 'chew';

// The biology teacher: bun, round glasses (pushed down her nose when she means business), bindi, saree.
export const Teacher: React.FC<{
  x: number; y: number; s?: number; t: number; mood?: TeacherMood; talk?: number; look?: number; tilt?: number;
  down?: number; glint?: number; pose?: Pose; flip?: boolean;
}> = ({ x, y, s = 1, t, mood = 'stern', talk = 0, look = 0, tilt = 0, down = 0, glint = 0, pose = POSE.down, flip }) => {
  const gy = -6 + 20 * down, blink = blinking(t, 0.9);
  const brow = mood === 'stern' ? BROW.angry : mood === 'raised' ? ((sg: number) => (sg < 0 ? BROW.angry(sg) : BROW.high(sg))) : mood === 'shock' ? BROW.high : BROW.up;
  const mouth: MouthK = mood === 'smile' ? 'smile' : mood === 'shock' ? 'o' : mood === 'chew' ? 'chew' : 'flat';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g transform={`rotate(${tilt} 0 110)`}>
        <path d={ell(0, -176, 52, 44)} {...o('#1a1210')} />
        <path d="M -112 30 C -132 -120 -64 -170 0 -170 C 64 -170 132 -120 112 30 Z" {...o('#1a1210')} />
      </g>
      <path d={T_BODY} {...o(C.blouse)} />
      <path d={T_PALLU} {...o(C.saree)} />
      <path d="M -150 214 C -120 420 -60 640 -40 900" {...ln(14, C.zari)} />
      <path d="M -40 180 L 180 820" {...ln(10, C.zari)} />
      <path d={NECK} {...o(C.skin)} />
      <path d="M -40 172 C -20 200 20 200 40 172" {...o(C.blouse)} />
      <g transform={`rotate(${tilt} 0 110)`}>
        {[-1, 1].map((sg) => <path key={sg} d={ell(sg * 98, 8, 15, 23)} {...o(C.skin)} />)}
        {[-1, 1].map((sg) => <path key={`e${sg}`} d={ell(sg * 100, 36, 7)} {...o(C.zari, 3)} />)}
        <path d={T_FACE} {...o(C.skin)} />
        <path d={SHADE} fill={C.shade} fillOpacity={0.5} />
        <path d={T_HAIR} {...o('#1a1210')} />
        <path d="M -60 -120 C -40 -132 -20 -134 -6 -124" {...ln(5, '#9a9a9a')} />
        <path d={ell(0, -62, 8)} fill="#d4202c" />
        {[-1, 1].map((sg) => <path key={`b${sg}`} d={brow(sg)} {...ln(8)} />)}
        {mood === 'smile' || blink
          ? [-1, 1].map((sg) => <path key={`c${sg}`} d={mood === 'smile' ? `M ${sg * 42 - 20} -2 C ${sg * 42 - 12} -20 ${sg * 42 + 12} -20 ${sg * 42 + 20} -2` : `M ${sg * 42 - 20} -6 C ${sg * 42 - 10} 4 ${sg * 42 + 10} 4 ${sg * 42 + 20} -6`} {...ln(6)} />)
          : [-1, 1].map((sg) => (
            <g key={`i${sg}`}>
              <path d={ell(sg * 42, -8, 20, mood === 'shock' ? 26 : 20)} {...o('#ffffff')} />
              <path d={ell(sg * 42 + look * 7, -6 - 4 * down, mood === 'shock' ? 8 : 10)} fill={C.iris} />
            </g>
          ))}
        <path d="M -6 26 C -2 36 8 36 12 26" {...ln(5)} />
        {talk > 0.06 ? <TalkMouth open={talk * 0.8} smile={mood === 'smile'} /> : <Mouth k={mouth} talk={0} t={t} />}
        {/* Round glasses; `down` slides them to the tip of her nose so she looks over the rims. */}
        {[-1, 1].map((sg) => <path key={`g${sg}`} d={ell(sg * 42, gy, 32, 28)} fill={C.glass} fillOpacity={0.35} stroke={INK} strokeWidth={6} />)}
        <path d={`M -10 ${gy - 2} C -4 ${gy - 8} 4 ${gy - 8} 10 ${gy - 2}`} {...ln(5)} />
        {glint > 0 && <path d={star(58, gy - 14, 20 * glint, 4 * glint, 4)} fill="#ffffff" />}
      </g>
      <Arms pose={pose} sleeve={C.blouse} />
    </g>
  );
};

// ---------- टर्रू ----------

// The frog, centred on its belly. `jump` lifts it (squashes it on take-off and landing), `croak` puffs the throat.
export const Frog: React.FC<{ x: number; y: number; s?: number; t: number; jump?: number; croak?: number; look?: number; flip?: boolean }> = ({
  x, y, s = 1, t, jump = 0, croak = 0, look = 0, flip,
}) => {
  const squash = 1 + 0.18 * Math.sin(jump * Math.PI * 2) * (jump > 0 && jump < 1 ? 1 : 0);
  const blink = blinking(t, 2.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -s : s) / squash} ${s * squash})`}>
      {[-1, 1].map((sg) => <path key={`l${sg}`} d={ell(sg * 64, 8, 30, 18)} {...o(C.frog, SW, C.frogLine)} />)}
      <path d="M -72 4 C -76 -36 -42 -64 0 -64 C 42 -64 76 -36 72 4 C 68 24 40 32 0 32 C -40 32 -68 24 -72 4 Z" {...o(C.frog, SW, C.frogLine)} />
      <path d={ell(0, 8, 42, 20)} fill={C.frogBelly} />
      {croak > 0 && <path d={ell(0, 14 + 8 * croak, 30 * croak + 8, 22 * croak + 6)} {...o('#c8f08a', 3, C.frogLine)} />}
      {[-1, 1].map((sg) => (
        <g key={sg}>
          <path d={ell(sg * 34, -58, 26)} {...o(C.frog, SW, C.frogLine)} />
          {blink ? <path d={`M ${sg * 34 - 14} -58 L ${sg * 34 + 14} -58`} {...ln(5, C.frogLine)} /> : (
            <g>
              <path d={ell(sg * 34, -60, 17)} {...o('#ffffff', 3, C.frogLine)} />
              <path d={ell(sg * 34 + look * 6, -56, 8)} fill={C.iris} />
              <path d={ell(sg * 34 + look * 6 + 3, -59, 3)} fill="#ffffff" />
            </g>
          )}
          <path d={ell(sg * 36, 28, 18, 8)} {...o(C.frog, SW, C.frogLine)} />
        </g>
      ))}
      <path d="M -40 -18 C -20 2 20 2 40 -18" {...ln(5, C.frogLine)} />
    </g>
  );
};

// ---------- Little extras ----------

export const Bulb: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <g transform={`translate(${x} ${y}) scale(${p})`} opacity={clamp01(p * 2)}>
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <path key={i} d={`M ${Math.cos(a) * 70} ${Math.sin(a) * 70 - 10} L ${Math.cos(a) * 96} ${Math.sin(a) * 96 - 10}`} {...ln(7, '#ffb627')} />;
    })}
    <path d="M 0 -60 C 36 -60 52 -30 44 -4 C 38 14 24 22 22 40 L -22 40 C -24 22 -38 14 -44 -4 C -52 -30 -36 -60 0 -60 Z" {...o('#fff27a')} />
    <path d="M -22 44 L 22 44 L 20 64 L -20 64 Z" {...o('#b9c4cf')} />
  </g>
);
