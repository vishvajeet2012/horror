// Cover options for the comedy "डॉक्टर साहिबा का बर्थडे": one scene drawn four ways so the user can pick a look.
// Frame N = style N (0 cartoon, 1 comic book, 2 notebook doodle, 3 chalkboard).
//   node tools/stills.mjs ComedyCovers 0 1 2 3 --png
// The scene is the surprise gone wrong: अपर्णा in the middle with cake on her face and टर्रू on her head,
// अर्शिता shouting with the half-eaten cake, रिया with a chocolate moustache going "shh" — "मैंने कुछ नहीं बोला!".
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FONT } from '../lib/fonts';

type Paint = { fill?: string; fop?: number; stroke?: string; sw?: number; op?: number; under?: string };
type Kind =
  | 'skin' | 'shade' | 'hairA' | 'hairB' | 'hairC' | 'shirt' | 'tie' | 'strap' | 'eyeW' | 'iris' | 'shine'
  | 'mouth' | 'tongue' | 'teeth' | 'blush' | 'line' | 'cream' | 'choco' | 'cherry' | 'sponge' | 'layer'
  | 'icing' | 'plate' | 'candle' | 'flame' | 'frog' | 'belly' | 'ribbon' | 'clip';
type Palette = Record<Kind, Paint>;

const W = 1080, H = 1920;
const q = (family: string) => `'${family}'`;

const at = (p: Paint) => ({
  fill: p.fill ?? 'none', fillOpacity: p.fop, stroke: p.stroke, strokeWidth: p.sw, opacity: p.op,
  strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const,
});

// A path painted with p; `under` lays an opaque copy first, so hatched or see-through fills still hide what's behind.
const Sh: React.FC<{ d: string; p: Paint; t?: string }> = ({ d, p, t }) => (
  <g transform={t}>
    {p.under && <path d={d} fill={p.under} />}
    <path d={d} {...at(p)} />
  </g>
);

const ell = (cx: number, cy: number, rx: number, ry = rx) =>
  `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
// A rounded bar from a to b: an arm, a finger.
const capsule = ([ax, ay]: number[], [bx, by]: number[], r: number) => {
  const l = Math.hypot(bx - ax, by - ay), nx = (-(by - ay) / l) * r, ny = ((bx - ax) / l) * r;
  return `M ${ax + nx} ${ay + ny} L ${bx + nx} ${by + ny} A ${r} ${r} 0 0 0 ${bx - nx} ${by - ny} L ${ax - nx} ${ay - ny} A ${r} ${r} 0 0 0 ${ax + nx} ${ay + ny} Z`;
};
const star = (cx: number, cy: number, R: number, r: number, n = 5) =>
  Array.from({ length: n * 2 }).map((_, i) => {
    const a = (Math.PI * i) / n - Math.PI / 2, k = i % 2 ? r : R;
    return `${i ? 'L' : 'M'} ${cx + k * Math.cos(a)} ${cy + k * Math.sin(a)}`;
  }).join(' ') + ' Z';
const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

// ---------- Palettes: the same shapes, painted four ways ----------

const BROWN = '#4a2a1c';
const toon = (fill: string, stroke = BROWN, sw = 4): Paint => ({ fill, stroke, sw });
const CARTOON: Palette = {
  skin: toon('#f6c7a1'), shade: { fill: '#e8a982', fop: 0.55 },
  hairA: toon('#2a1712'), hairB: toon('#4a2516'), hairC: toon('#1c1210'),
  shirt: toon('#ffffff'), tie: toon('#2c4fa3'), strap: toon('#c0742f'),
  eyeW: toon('#ffffff'), iris: { fill: '#3b2416' }, shine: { fill: '#ffffff' },
  mouth: toon('#6b1f24'), tongue: { fill: '#f07a86' }, teeth: { fill: '#ffffff' },
  blush: { fill: '#ff8fa3', fop: 0.5 }, line: { stroke: BROWN, sw: 5 },
  cream: toon('#fff8ec', '#c9a27e'), choco: toon('#5a3220', BROWN, 2), cherry: toon('#e3263f', BROWN, 3),
  sponge: toon('#7b4728'), layer: { fill: '#fff1de' }, icing: toon('#f78fb3'), plate: toon('#eaf2fb'),
  candle: toon('#5fc8ff', BROWN, 3), flame: toon('#ffb627', '#e86a1a', 3), frog: toon('#79cf45', '#2e6a1a'),
  belly: { fill: '#d6f3a0' }, ribbon: toon('#e3263f', BROWN, 3), clip: toon('#ffd23f', BROWN, 3),
};

const comic = (fill: string, sw = 8): Paint => ({ fill, stroke: '#000', sw });
const COMIC: Palette = {
  skin: comic('#ffc493'), shade: { fill: '#f2a571' },
  hairA: comic('#22163f'), hairB: comic('#5a2a14'), hairC: comic('#141018'),
  shirt: comic('#ffffff'), tie: comic('#1d5bd8'), strap: comic('#d9741f'),
  eyeW: comic('#ffffff', 6), iris: { fill: '#000' }, shine: { fill: '#ffffff' },
  mouth: comic('#7a0d1e', 6), tongue: { fill: '#ff5d73' }, teeth: { fill: '#ffffff' },
  blush: { fill: 'url(#dotsR)', fop: 0.8 }, line: { stroke: '#000', sw: 7 },
  cream: comic('#fffdf5', 6), choco: comic('#5b2c12', 4), cherry: comic('#ff1f3d', 5),
  sponge: comic('#8a4a1f'), layer: { fill: '#fff3d6' }, icing: comic('#ff5fa2'), plate: comic('#e3f1ff'),
  candle: comic('#2ec5ff', 6), flame: comic('#ffe14d', 5), frog: comic('#5fd94a'),
  belly: { fill: '#e7ff9c' }, ribbon: comic('#ff1f3d', 6), clip: comic('#ffe14d', 6),
};

const PAPER = '#fbfaf3', INK = '#1f3fa6';
const pen = (fill = PAPER, extra: Paint = {}): Paint => ({ fill, stroke: INK, sw: 3.6, ...extra });
const marker = (fill: string, fop = 0.7) => pen(fill, { fop, under: PAPER });
const DOODLE: Palette = {
  skin: pen(), shade: { fill: '#7fb2ff', fop: 0.14 },
  hairA: pen('url(#hatchInk)', { under: PAPER }), hairB: pen('url(#hatchInk)', { under: PAPER }), hairC: pen('url(#hatchInk)', { under: PAPER }),
  shirt: pen(), tie: marker('#7fb2ff', 0.65), strap: marker('#ffb35c', 0.6),
  eyeW: pen(), iris: { fill: INK }, shine: { fill: PAPER },
  mouth: pen(INK), tongue: { fill: '#ff7fae' }, teeth: { fill: PAPER },
  blush: { fill: '#ff6fa8', fop: 0.35 }, line: { stroke: INK, sw: 4 },
  cream: pen(), choco: pen(INK), cherry: marker('#ff4f72', 0.75),
  sponge: pen('url(#hatchInk)', { under: PAPER }), layer: pen(), icing: marker('#ff8fc0'), plate: pen(),
  candle: marker('#7fd0ff'), flame: marker('#ffe14d', 1), frog: marker('#8fe36a'),
  belly: pen(), ribbon: marker('#ff4f72', 0.75), clip: marker('#ffe14d', 1),
};

const BOARD = '#21392f', CHALK_W = '#f2efe6';
const chalk = (tint?: string, fop = 0.32, sw = 5): Paint =>
  tint ? { fill: tint, fop, under: BOARD, stroke: CHALK_W, sw } : { fill: BOARD, stroke: CHALK_W, sw };
const CHALK: Palette = {
  skin: chalk(), shade: { fill: CHALK_W, fop: 0.07 },
  hairA: { fill: 'url(#hatchChalk)', under: BOARD, stroke: CHALK_W, sw: 5 },
  hairB: { fill: 'url(#hatchChalk)', under: BOARD, stroke: CHALK_W, sw: 5 },
  hairC: { fill: 'url(#hatchChalk)', under: BOARD, stroke: CHALK_W, sw: 5 },
  shirt: chalk(), tie: chalk('#7fb8ff', 0.55), strap: chalk('#ffb36b', 0.5),
  eyeW: chalk('#ffffff', 0.9), iris: { fill: BOARD }, shine: { fill: CHALK_W },
  mouth: chalk(), tongue: { fill: '#ff8fb3', fop: 0.8 }, teeth: { fill: CHALK_W, fop: 0.9 },
  blush: { fill: '#ff8fb3', fop: 0.35 }, line: { stroke: CHALK_W, sw: 5 },
  cream: chalk('#ffffff', 0.75), choco: chalk('#c58a5a', 0.8, 4), cherry: chalk('#ff5a74', 0.8),
  sponge: chalk('#c58a5a', 0.45), layer: chalk('#ffffff', 0.6, 3), icing: chalk('#ff9cc4', 0.6), plate: chalk('#ffffff', 0.15),
  candle: chalk('#8fd8ff', 0.7), flame: chalk('#ffe680', 0.9), frog: chalk('#9be37a', 0.55),
  belly: chalk('#e9ffb0', 0.4), ribbon: chalk('#ff5a74', 0.75), clip: chalk('#ffe680', 0.85),
};

// ---------- The three girls (face centre at 0,0; face ~210 wide) ----------

const FACE = 'M -106 -10 C -108 -96 -58 -134 0 -134 C 58 -134 108 -96 106 -10 C 104 66 60 124 0 124 C -60 124 -104 66 -106 -10 Z';
const SHADE = 'M 46 -124 C 100 -94 112 -24 102 36 C 90 92 52 120 4 124 C 52 98 78 40 74 -16 C 70 -66 60 -100 46 -124 Z';
const NECK = 'M -28 90 L -28 186 L 28 186 L 28 90 Z';
const TORSO = 'M -172 330 C -170 232 -112 184 -40 170 L 40 170 C 112 184 170 232 172 330 L 190 820 L -190 820 Z';
const COLLAR = ['M 0 200 L -50 164 L -68 224 Z', 'M 0 200 L 50 164 L 68 224 Z'];
const TIE = ['M -10 222 L 10 222 L 24 410 L 0 440 L -24 410 Z', 'M -15 194 L 15 194 L 11 224 L -11 224 Z'];
const STRAP = 'M -118 196 L -82 176 L 178 572 L 140 600 Z';
const NOSE = 'M -6 26 C -2 34 6 34 10 26';
const PONY = 'M 60 -150 C 150 -210 240 -150 222 -40 C 212 24 232 92 206 150 C 176 96 164 36 152 -16 C 140 -76 112 -118 60 -150 Z';
const HAIR_BACK = {
  braids: 'M -126 30 C -146 -124 -70 -176 0 -176 C 70 -176 146 -124 126 30 Z',
  pony: 'M -126 20 C -146 -124 -70 -176 0 -176 C 70 -176 146 -124 126 20 Z',
  bob: 'M -138 96 C -162 -110 -72 -180 0 -180 C 72 -180 162 -110 138 96 C 120 110 104 96 104 64 L -104 64 C -104 96 -120 110 -138 96 Z',
};
const HAIR_FRONT = {
  braids: 'M -110 -16 C -114 -112 -52 -152 0 -148 C 52 -152 114 -112 110 -16 C 100 -70 72 -100 30 -106 C 18 -98 8 -90 0 -84 C -8 -90 -18 -98 -30 -106 C -72 -100 -100 -70 -110 -16 Z',
  pony: 'M -110 -8 C -116 -112 -40 -152 20 -150 C 82 -148 116 -102 110 -20 C 98 -78 62 -108 14 -110 C -14 -80 -58 -56 -110 -8 Z',
  bob: 'M -114 -20 C -120 -124 -50 -160 0 -160 C 50 -160 120 -124 114 -20 C 104 -44 96 -58 84 -60 C 70 -48 56 -60 44 -62 C 30 -50 14 -62 0 -62 C -14 -62 -30 -50 -44 -62 C -56 -60 -70 -48 -84 -60 C -96 -58 -104 -44 -114 -20 Z',
};
// The cake hit one cheek and the nose (not the whole lower face, which reads as a white beard); drips run down the cheek.
const SPLAT = 'M -104 28 C -112 8 -92 -4 -78 6 C -72 -8 -52 -10 -44 2 C -34 -8 -14 -4 -10 8 C 4 0 24 6 22 22 C 36 26 36 46 22 50 C 26 58 18 64 8 60 C -2 70 -24 76 -34 68 L -36 92 C -36 102 -46 102 -46 92 L -48 74 C -60 80 -70 76 -72 68 L -74 108 C -74 120 -88 120 -88 108 L -88 64 C -104 60 -112 44 -104 28 Z';
const SPLAT_ICING = 'M -96 30 C -80 18 -60 22 -48 30 C -36 38 -20 34 -8 26 C -4 36 -20 48 -40 46 C -60 44 -76 50 -92 44 C -100 40 -100 34 -96 30 Z';
const HAIR_SPLAT = 'M 30 -126 C 26 -142 48 -150 58 -138 C 70 -148 90 -138 84 -122 C 94 -112 82 -98 70 -104 C 60 -94 40 -98 40 -110 C 28 -110 24 -120 30 -126 Z';
const CHUNK = 'M -11 -8 L 10 -10 L 12 8 L -9 10 Z';

type Who = 'aparna' | 'arshita' | 'riya';
const LOOK: Record<Who, { hair: keyof typeof HAIR_BACK; H: Kind }> = {
  aparna: { hair: 'braids', H: 'hairA' },
  arshita: { hair: 'pony', H: 'hairB' },
  riya: { hair: 'bob', H: 'hairC' },
};

// Two plaits down the front of the shoulders, red ribbon bows at the ends.
const Braid: React.FC<{ sg: number; P: Palette; H: Paint }> = ({ sg, P, H }) => {
  const bx = sg * 144;
  return (
    <g>
      {Array.from({ length: 7 }).map((_, i) => {
        const u = i / 6, x = sg * (114 + 30 * u), y = 40 + 270 * u;
        return <Sh key={i} d={ell(x, y, 30 - 6 * u, 26)} p={H} t={`rotate(${(i % 2 ? 1 : -1) * 28 * sg} ${x} ${y})`} />;
      })}
      <Sh d={`M ${bx - 16} 334 C ${bx - 22} 372 ${bx - 8} 394 ${bx} 404 C ${bx + 8} 394 ${bx + 22} 372 ${bx + 16} 334 Z`} p={H} />
      <g transform={`translate(${bx} 330)`}>
        <Sh d="M 0 0 L -40 -24 L -40 24 Z" p={P.ribbon} />
        <Sh d="M 0 0 L 40 -24 L 40 24 Z" p={P.ribbon} />
        <Sh d={ell(0, 0, 11)} p={P.ribbon} />
      </g>
    </g>
  );
};

// टर्रू, sitting on अपर्णा's head and looking down at her.
const Frog: React.FC<{ P: Palette }> = ({ P }) => (
  <g transform="translate(0 -184)">
    {[-1, 1].map((sg) => <Sh key={`l${sg}`} d={ell(sg * 64, 8, 30, 18)} p={P.frog} />)}
    <Sh d="M -72 4 C -76 -36 -42 -64 0 -64 C 42 -64 76 -36 72 4 C 68 24 40 32 0 32 C -40 32 -68 24 -72 4 Z" p={P.frog} />
    <Sh d={ell(0, 8, 42, 20)} p={P.belly} />
    {[-1, 1].map((sg) => (
      <g key={sg}>
        <Sh d={ell(sg * 34, -58, 26)} p={P.frog} />
        <Sh d={ell(sg * 34, -60, 17)} p={P.eyeW} />
        <Sh d={ell(sg * 32, -55, 8)} p={P.iris} />
        <Sh d={ell(sg * 32 + 3, -58, 3)} p={P.shine} />
        <Sh d={ell(sg * 36, 28, 18, 8)} p={P.frog} />
      </g>
    ))}
    <path d="M -40 -18 C -20 2 20 2 40 -18" {...at({ ...P.line, fill: 'none' })} />
  </g>
);

// Cake splat on one cheek and the nose (cream, pink icing, sponge chunks), more in her hair, shock lines round the
// head, a cherry on the nose, pink lips round an open "O".
const CakeFace: React.FC<{ P: Palette }> = ({ P }) => (
  <g>
    <Sh d={SPLAT} p={P.cream} />
    <Sh d={SPLAT_ICING} p={P.icing} />
    <Sh d={HAIR_SPLAT} p={P.cream} />
    <Sh d="M 40 -122 C 50 -132 70 -132 78 -122 C 70 -114 50 -114 40 -122 Z" p={P.icing} />
    {[[-70, 54, 20, 1.2], [-22, 52, -15, 1], [58, -128, 10, 1], [-56, 8, 35, 0.8]].map(([x, y, r, k]) => (
      <Sh key={`${x}${y}`} d={CHUNK} p={P.sponge} t={`translate(${x} ${y}) rotate(${r}) scale(${k})`} />
    ))}
    {[-1, 1].map((sg) => (
      <path key={sg} d={`M ${sg * 150} -120 L ${sg * 190} -146 M ${sg * 166} -64 L ${sg * 212} -70 M ${sg * 124} -170 L ${sg * 148} -210`}
        {...at({ ...P.line, fill: 'none', sw: (P.line.sw ?? 5) + 2 })} />
    ))}
    <Sh d={ell(0, 76, 25, 31)} p={{ ...P.tongue, stroke: P.line.stroke, sw: P.line.sw }} />
    <Sh d={ell(0, 77, 16, 22)} p={P.mouth} />
    <Sh d={ell(0, 90, 10, 6)} p={P.tongue} />
    <path d="M 0 8 C 2 -4 10 -12 22 -16" {...at({ ...P.line, fill: 'none' })} />
    <Sh d={ell(0, 24, 16)} p={P.cherry} />
    <Sh d={ell(-5, 18, 4)} p={P.shine} />
  </g>
);

const Features: React.FC<{ who: Who; P: Palette }> = ({ who, P }) => {
  const L = { ...P.line, fill: 'none' };
  const brow = { ...L, sw: (P.line.sw ?? 5) + 3 };
  const sides = [-1, 1];
  if (who === 'aparna') return (
    <g>
      {sides.map((sg) => (
        <g key={sg}>
          <path d={`M ${sg * 72} -70 C ${sg * 60} -86 ${sg * 34} -88 ${sg * 20} -76`} {...at(brow)} />
          <Sh d={ell(sg * 42, -6, 27, 34)} p={P.eyeW} />
          <Sh d={ell(sg * 42, -2, 10)} p={P.iris} />
          <Sh d={ell(sg * 42 + 4, -7, 3.5)} p={P.shine} />
          <path d={`M ${sg * 66} -24 L ${sg * 82} -32 M ${sg * 58} -34 L ${sg * 70} -48 M ${sg * 46} -39 L ${sg * 52} -54`} {...at(L)} />
        </g>
      ))}
    </g>
  );
  if (who === 'arshita') return (
    <g>
      {sides.map((sg) => (
        <g key={sg}>
          <path d={`M ${sg * 72} -58 C ${sg * 60} -74 ${sg * 36} -76 ${sg * 22} -64`} {...at(brow)} />
          <path d={`M ${sg * 66} 0 C ${sg * 58} -26 ${sg * 26} -26 ${sg * 18} 0`} {...at(brow)} />
        </g>
      ))}
      <Sh d="M -54 40 L 54 40 C 52 116 -52 116 -54 40 Z" p={P.mouth} />
      <Sh d="M -48 41 L 48 41 L 45 56 L -45 56 Z" p={P.teeth} />
      <Sh d={ell(0, 87, 18, 8)} p={P.tongue} />
    </g>
  );
  return (
    <g>
      {sides.map((sg) => (
        <g key={sg}>
          <path d={`M ${sg * 72} -48 C ${sg * 58} -50 ${sg * 40} -58 ${sg * 24} -72`} {...at(brow)} />
          <Sh d={ell(sg * 42, -4, 25, 30)} p={P.eyeW} />
          <Sh d={ell(sg * 42 + 11, 2, 14)} p={P.iris} />
          <Sh d={ell(sg * 42 + 15, -3, 4)} p={P.shine} />
          <Sh d={`M ${sg * 42 - 28} -4 C ${sg * 42 - 26} -42 ${sg * 42 + 26} -42 ${sg * 42 + 28} -4 Z`} p={P.skin} />
          <path d={`M ${sg * 66} -8 L ${sg * 78} -16`} {...at(L)} />
        </g>
      ))}
      {/* Messy eater, not a moustache: chocolate only at the mouth corners and dripping off the lip, icing on the cheek. */}
      <Sh d="M -42 62 C -46 54 -36 50 -30 56 C -26 62 -28 72 -35 73 C -40 74 -44 68 -42 62 Z" p={P.sponge} />
      <Sh d="M 12 78 C 19 77 21 84 19 91 C 17 97 11 97 10 91 C 9 86 8 80 12 78 Z" p={P.sponge} />
      <path d="M -32 66 C -18 78 -6 62 6 70 C 16 76 26 70 34 60" {...at(L)} />
      <Sh d="M 52 54 C 58 44 76 44 80 54 C 84 64 70 70 60 66 C 54 64 50 60 52 54 Z" p={P.icing} />
      {[[-18, 112, 5], [26, 116, 4], [-48, 98, 4]].map(([x, y, r]) => <Sh key={x} d={ell(x, y, r)} p={P.sponge} />)}
    </g>
  );
};

// Half-eaten cake: रिया's bite out of the top-right corner, the "18" candle still standing.
const Cake: React.FC<{ P: Palette }> = ({ P }) => (
  <g>
    <Sh d={ell(104, 340, 132, 20)} p={P.plate} />
    <Sh d="M 10 336 L 10 204 L 144 204 C 148 226 164 236 178 230 C 180 246 190 254 198 252 L 198 336 Z" p={P.sponge} />
    {[270, 304].map((y) => <Sh key={y} d={`M 10 ${y} L 198 ${y} L 198 ${y + 12} L 10 ${y + 12} Z`} p={P.layer} />)}
    <Sh d="M 6 196 L 144 196 C 146 204 146 210 144 214 C 136 218 132 230 126 230 C 120 230 120 216 112 214 C 100 212 98 238 90 238 C 82 238 82 216 72 214 C 60 214 58 228 50 228 C 42 228 42 214 32 214 C 20 214 18 232 10 232 C 4 232 6 214 6 196 Z" p={P.icing} />
    <text x={66} y={194} textAnchor="middle" fontFamily={q(FONT.bubbly)} fontWeight={800} fontSize={64} paintOrder="stroke" {...at(P.candle)}>18</text>
    <Sh d="M 66 112 C 82 130 82 146 66 152 C 50 146 50 130 66 112 Z" p={P.flame} />
  </g>
);

const Arms: React.FC<{ who: Who; P: Palette }> = ({ who, P }) => {
  if (who === 'aparna') return (
    <g>
      {[-1, 1].map((sg) => (
        <g key={sg}>
          <Sh d={capsule([sg * 148, 250], [sg * 204, 344], 30)} p={P.skin} />
          <Sh d={capsule([sg * 148, 250], [sg * 184, 316], 40)} p={P.shirt} />
          <Sh d={capsule([sg * 204, 344], [sg * 128, 96], 25)} p={P.skin} />
          <Sh d={ell(sg * 116, 58, 34, 46)} p={P.skin} t={`rotate(${-sg * 12} ${sg * 116} 58)`} />
          <Sh d={ell(sg * 96, 92, 12, 20)} p={P.skin} t={`rotate(${sg * 30} ${sg * 96} 92)`} />
        </g>
      ))}
    </g>
  );
  if (who === 'arshita') return (
    <g>
      <Sh d={capsule([148, 250], [206, 410], 30)} p={P.skin} />
      <Sh d={capsule([148, 250], [190, 360], 40)} p={P.shirt} />
      <Sh d={capsule([206, 410], [186, 352], 25)} p={P.skin} />
      <Sh d={ell(186, 350, 30, 24)} p={P.skin} />
      <Sh d={capsule([-148, 250], [-200, 420], 30)} p={P.skin} />
      <Sh d={capsule([-148, 250], [-188, 364], 40)} p={P.shirt} />
      <Sh d={capsule([-200, 420], [0, 362], 25)} p={P.skin} />
      <Sh d={ell(6, 358, 30, 24)} p={P.skin} />
      <Cake P={P} />
    </g>
  );
  return (
    <g>
      <Sh d={capsule([148, 250], [186, 430], 30)} p={P.skin} />
      <Sh d={capsule([148, 250], [184, 370], 40)} p={P.shirt} />
      <Sh d={capsule([-148, 250], [-206, 412], 30)} p={P.skin} />
      <Sh d={capsule([-148, 250], [-190, 362], 40)} p={P.shirt} />
      <Sh d={capsule([-206, 412], [-20, 140], 24)} p={P.skin} />
      <Sh d={ell(-6, 130, 28, 24)} p={P.skin} />
      <Sh d={capsule([-4, 114], [0, 52], 9)} p={P.skin} />
      <Sh d={ell(0, 56, 9, 7)} p={P.choco} />
    </g>
  );
};

const Girl: React.FC<{ x: number; y: number; s: number; who: Who; P: Palette }> = ({ x, y, s, who, P }) => {
  const { hair, H: hk } = LOOK[who];
  const Hp = P[hk];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {who === 'arshita' && <Sh d={PONY} p={Hp} t="scale(-1 1)" />}
      <Sh d={HAIR_BACK[hair]} p={Hp} />
      <Sh d={TORSO} p={P.shirt} />
      {who === 'aparna' && <Sh d={STRAP} p={P.strap} />}
      <Sh d={NECK} p={P.skin} />
      {COLLAR.map((d) => <Sh key={d} d={d} p={P.shirt} />)}
      {TIE.map((d) => <Sh key={d} d={d} p={P.tie} />)}
      {who === 'aparna' && [-1, 1].map((sg) => <Braid key={sg} sg={sg} P={P} H={Hp} />)}
      {[-1, 1].map((sg) => <Sh key={sg} d={ell(sg * 104, 6, 16, 24)} p={P.skin} />)}
      <Sh d={FACE} p={P.skin} />
      <Sh d={SHADE} p={P.shade} />
      <Sh d={HAIR_FRONT[hair]} p={Hp} />
      {who === 'arshita' && <Sh d={ell(-78, -156, 24)} p={P.ribbon} />}
      {who === 'riya' && <Sh d={star(72, -116, 24, 11)} p={P.clip} />}
      {who !== 'aparna' && [-1, 1].map((sg) => <Sh key={sg} d={ell(sg * 66, 38, 18, 10)} p={P.blush} />)}
      {who !== 'aparna' && <path d={NOSE} {...at({ ...P.line, fill: 'none' })} />}
      {who === 'aparna' && <CakeFace P={P} />}
      <Features who={who} P={P} />
      {who === 'aparna' && <Frog P={P} />}
      <Arms who={who} P={P} />
    </g>
  );
};

const Scene: React.FC<{ P: Palette }> = ({ P }) => (
  <g>
    <Girl x={540} y={1020} s={1.2} who="aparna" P={P} />
    <Girl x={200} y={1360} s={0.95} who="arshita" P={P} />
    <Girl x={880} y={1360} s={0.95} who="riya" P={P} />
  </g>
);

// ---------- Shared bits: text, speech bubble, bio doodles ----------

const Txt: React.FC<{
  x: number; y: number; size: number; font: string; weight?: number; fill: string; stroke?: string; sw?: number;
  shadow?: [number, number, string]; rot?: number; children: string;
}> = ({ x, y, size, font, weight = 400, fill, stroke, sw, shadow, rot, children }) => {
  const base = { x, y, textAnchor: 'middle' as const, fontFamily: q(font), fontWeight: weight, fontSize: size, strokeLinejoin: 'round' as const, paintOrder: 'stroke' };
  return (
    <g transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
      {shadow && <text {...base} x={x + shadow[0]} y={y + shadow[1]} fill={shadow[2]} stroke={shadow[2]} strokeWidth={sw}>{children}</text>}
      <text {...base} fill={fill} stroke={stroke} strokeWidth={sw}>{children}</text>
    </g>
  );
};

const bubbleD = (x0: number, y0: number, x1: number, y1: number, r: number, tx: number, px: number, py: number) =>
  `M ${x0 + r} ${y0} L ${x1 - r} ${y0} Q ${x1} ${y0} ${x1} ${y0 + r} L ${x1} ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} ` +
  `L ${tx + 22} ${y1} L ${px} ${py} L ${tx - 22} ${y1} L ${x0 + r} ${y1} Q ${x0} ${y1} ${x0} ${y1 - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;
const BUBBLE = bubbleD(742, 1000, 1062, 1162, 56, 884, 858, 1204);
const Bubble: React.FC<{ p: Paint; font: string; weight: number; color: string; size?: number }> = ({ p, font, weight, color, size = 52 }) => (
  <g>
    <Sh d={BUBBLE} p={p} />
    {['मैंने कुछ', 'नहीं बोला!'].map((s, i) => (
      <text key={s} x={902} y={1070 + i * 62} textAnchor="middle" fontFamily={q(font)} fontWeight={weight} fontSize={size} fill={color}>{s}</text>
    ))}
  </g>
);

const TITLE = ['डॉक्टर साहिबा', 'का बर्थडे'];
const TAG = 'प्लान फ़ुल-प्रूफ़ था… रिया-प्रूफ़ नहीं!';

const Mito: React.FC<{ x: number; y: number; s?: number; rot?: number; p: Paint; l: Paint }> = ({ x, y, s = 1, rot = 0, p, l }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Sh d="M -80 0 C -80 -40 -40 -50 0 -42 C 40 -50 80 -40 80 0 C 80 40 40 50 0 42 C -40 50 -80 40 -80 0 Z" p={p} />
    <path d="M -62 0 C -56 -26 -44 -26 -40 0 C -36 26 -24 26 -20 0 C -16 -26 -4 -26 0 0 C 4 26 16 26 20 0 C 24 -26 36 -26 40 0 C 44 26 56 26 62 0" {...at({ ...l, fill: 'none' })} />
  </g>
);
const Dna: React.FC<{ x: number; y: number; s?: number; rot?: number; a: string; b: string; sw: number }> = ({ x, y, s = 1, rot = 0, a, b, sw }) => {
  const ys = Array.from({ length: 31 }).map((_, i) => -90 + i * 6);
  const strand = (k: number) => ys.map((v, i) => `${i ? 'L' : 'M'} ${k * 26 * Math.sin(v / 18)} ${v}`).join(' ');
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="none" strokeLinecap="round">
      {ys.filter((_, i) => i % 2 === 1).map((v) => <line key={v} x1={26 * Math.sin(v / 18)} y1={v} x2={-26 * Math.sin(v / 18)} y2={v} stroke={b} strokeWidth={sw * 0.6} />)}
      <path d={strand(1)} stroke={a} strokeWidth={sw} />
      <path d={strand(-1)} stroke={b} strokeWidth={sw} />
    </g>
  );
};

const Defs: React.FC = () => (
  <defs>
    <pattern id="dotsK" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={7} cy={7} r={3.4} fill="#000" /></pattern>
    <pattern id="dotsR" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={9} cy={9} r={4.4} fill="#e8282b" /></pattern>
    <pattern id="hatchInk" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1={0} y1={0} x2={0} y2={11} stroke={INK} strokeWidth={2.4} /></pattern>
    <pattern id="hatchChalk" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1={0} y1={0} x2={0} y2={13} stroke={CHALK_W} strokeWidth={3} /></pattern>
    {/* Ballpoint wobble: nudges every line a few pixels so nothing is ruler-straight. */}
    <filter id="wob" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves={2} seed={4} />
      <feDisplacementMap in="SourceGraphic" scale={7} xChannelSelector="R" yChannelSelector="G" />
    </filter>
    {/* Chalk: grain punched out of every stroke, plus a slight wobble. */}
    <filter id="chalk" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={7} result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  4 0 0 0 -1.25" result="m" />
      <feComposite in="SourceGraphic" in2="m" operator="in" result="g" />
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={3} result="w" />
      <feDisplacementMap in="g" in2="w" scale={4} xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={30} /></filter>
  </defs>
);

// ---------- 0: Cartoon — bright toon, bunting and confetti in the bio lab ----------

const Cartoon: React.FC = () => {
  const flags = ['#ff6b9a', '#ffd23f', '#4cc9f0', '#7bd88f', '#b388ff'];
  return (
    <svg width={W} height={H}>
      <Defs />
      <defs>
        <linearGradient id="cBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bdebff" />
          <stop offset="55%" stopColor="#d9f5e8" />
          <stop offset="100%" stopColor="#fff1d6" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#cBg)" />
      {Array.from({ length: 70 }).map((_, i) => (
        <rect key={i} x={rnd(i) * W} y={rnd(i + 100) * 1500} width={12} height={22} rx={3} fill={flags[i % 5]} opacity={0.8}
          transform={`rotate(${rnd(i + 200) * 180} ${rnd(i) * W + 6} ${rnd(i + 100) * 1500 + 11})`} />
      ))}
      <path d="M -20 70 Q 540 230 1100 70" fill="none" stroke={BROWN} strokeWidth={3} />
      {Array.from({ length: 12 }).map((_, i) => {
        const t = (i + 0.5) / 12, x = (1 - t) ** 2 * -20 + 2 * (1 - t) * t * 540 + t * t * 1100, y = (1 - t) ** 2 * 70 + 2 * (1 - t) * t * 230 + t * t * 70;
        return <path key={i} d={`M ${x - 32} ${y} L ${x + 32} ${y} L ${x} ${y + 72} Z`} fill={flags[i % 5]} stroke={BROWN} strokeWidth={3} strokeLinejoin="round" />;
      })}
      {[{ x: 170, rot: -5, label: 'पावरहाउस' }, { x: 910, rot: 4, label: 'DNA' }].map((p) => (
        <g key={p.x} transform={`translate(${p.x} 800) rotate(${p.rot})`}>
          <rect x={-100} y={-110} width={200} height={220} rx={10} fill="#ffffff" stroke={BROWN} strokeWidth={4} />
          <rect x={-32} y={-124} width={64} height={24} fill="#ffe08a" opacity={0.9} />
          {p.label === 'DNA'
            ? <Dna x={0} y={-16} s={0.7} a="#ff6b9a" b="#4cc9f0" sw={7} />
            : <Mito x={0} y={-16} s={0.95} p={toon('#ff9eb5')} l={{ stroke: BROWN, sw: 4 }} />}
          <text x={0} y={84} textAnchor="middle" fontFamily={q(FONT.bubbly)} fontWeight={800} fontSize={32} fill={BROWN}>{p.label}</text>
        </g>
      ))}
      <Scene P={CARTOON} />
      <Txt x={200} y={1080} size={112} font={FONT.bubbly} weight={800} fill="#fff8ec" stroke="#c0742f" sw={16} shadow={[0, 8, '#7a4a2a']} rot={-10}>छपाक!</Txt>
      <Bubble p={toon('#ffffff', BROWN, 5)} font={FONT.bubbly} weight={800} color={BROWN} />
      <Txt x={540} y={430} size={150} font={FONT.bubbly} weight={800} fill="#ffffff" stroke="#ff4f8b" sw={26} shadow={[0, 12, '#7a2850']}>{TITLE[0]}</Txt>
      <Txt x={540} y={610} size={150} font={FONT.bubbly} weight={800} fill="#ffd23f" stroke="#5a2a82" sw={26} shadow={[0, 12, '#2e1245']}>{TITLE[1]}</Txt>
      <rect x={80} y={1730} width={920} height={104} rx={52} fill="#5a2a82" stroke="#ffffff" strokeWidth={6} />
      <Txt x={540} y={1800} size={54} font={FONT.bubbly} weight={800} fill="#ffffff">{TAG}</Txt>
      <Txt x={540} y={1890} size={40} font={FONT.bubbly} weight={800} fill="#ffffff" stroke="#5a2a82" sw={10}>@hauntedtoons.horror</Txt>
    </svg>
  );
};

// ---------- 1: Comic book — sunburst, halftone dots, thick black ink ----------

const Comic: React.FC = () => (
  <svg width={W} height={H}>
    <Defs />
    <rect width={W} height={H} fill="#ffd23f" />
    {Array.from({ length: 20 }).map((_, i) => {
      const a0 = (i * 18 * Math.PI) / 180, a1 = ((i * 18 + 9) * Math.PI) / 180;
      return <path key={i} d={`M 540 1000 L ${540 + 2400 * Math.cos(a0)} ${1000 + 2400 * Math.sin(a0)} L ${540 + 2400 * Math.cos(a1)} ${1000 + 2400 * Math.sin(a1)} Z`} fill="#ffa61f" />;
    })}
    <rect width={W} height={H} fill="url(#dotsR)" opacity={0.2} />
    <Scene P={COMIC} />
    <path d={star(200, 1000, 162, 106, 14)} fill="#ffffff" stroke="#000" strokeWidth={7} strokeLinejoin="round" />
    <Txt x={200} y={1034} size={98} font={FONT.caption} weight={800} fill="#ff2a2a" stroke="#000" sw={12} rot={-10}>छपाक!</Txt>
    <Bubble p={comic('#ffffff', 7)} font={FONT.caption} weight={800} color="#000" />
    <g transform="rotate(-3 540 520)">
      <Txt x={540} y={430} size={152} font={FONT.caption} weight={800} fill="#ffffff" stroke="#000" sw={22} shadow={[12, 12, '#000']}>{TITLE[0]}</Txt>
      <Txt x={540} y={610} size={152} font={FONT.caption} weight={800} fill="#ff3d7f" stroke="#000" sw={22} shadow={[12, 12, '#000']}>{TITLE[1]}</Txt>
    </g>
    <g transform="rotate(-2 540 1785)">
      <rect x={80} y={1730} width={920} height={110} fill="#fffbe6" stroke="#000" strokeWidth={7} />
      <Txt x={540} y={1804} size={54} font={FONT.caption} weight={800} fill="#000">{TAG}</Txt>
    </g>
    <rect x={12} y={12} width={W - 24} height={H - 24} fill="none" stroke="#000" strokeWidth={24} />
  </svg>
);

// ---------- 2: Notebook doodle — blue ballpoint on a ruled page, highlighter, sticky note ----------

const Doodle: React.FC = () => (
  <svg width={W} height={H}>
    <Defs />
    <rect width={W} height={H} fill={PAPER} />
    {Array.from({ length: 31 }).map((_, i) => <line key={i} x1={0} y1={180 + i * 56} x2={W} y2={180 + i * 56} stroke="#a9cbe8" strokeWidth={2} />)}
    <line x1={120} y1={0} x2={120} y2={H} stroke="#ef8f8f" strokeWidth={3} />
    {Array.from({ length: 15 }).map((_, i) => <circle key={i} cx={52} cy={90 + i * 128} r={16} fill="#e8e4d6" stroke="#c9c3ae" strokeWidth={2} />)}
    <g filter="url(#wob)">
      <path d={star(1000, 150, 34, 14)} {...at(pen('none'))} />
      <path d={star(200, 150, 26, 11)} {...at(pen('#ffe14d', { fop: 0.8 }))} />
      <path d="M 990 960 C 960 940 966 912 990 926 C 1014 912 1020 940 990 960 Z" {...at(pen('#ff6fa8', { fop: 0.7 }))} />
      <g transform="rotate(-8 170 690)">
        <rect x={100} y={660} width={150} height={60} rx={10} {...at(pen('none'))} />
        <text x={175} y={703} textAnchor="middle" fontFamily={q(FONT.pen)} fontWeight={700} fontSize={36} fill={INK}>NEET!!</text>
      </g>
      <Mito x={200} y={810} s={0.8} rot={-8} p={marker('#ff9eb5', 0.6)} l={{ stroke: INK, sw: 3.6 }} />
      <path d="M 196 930 C 186 900 190 880 200 856 M 186 872 L 200 856 L 212 872" {...at({ stroke: INK, sw: 3.6 })} />
      <text x={200} y={966} textAnchor="middle" fontFamily={q(FONT.pen)} fontWeight={700} fontSize={38} fill={INK}>पावरहाउस!</text>
      <Dna x={930} y={800} s={0.75} rot={10} a={INK} b={INK} sw={4} />
      <Scene P={DOODLE} />
      {[[60, 1010], [70, 1050], [80, 1090]].map(([x, y]) => <line key={y} x1={x} y1={y} x2={x + 46} y2={y - 6} stroke={INK} strokeWidth={4} strokeLinecap="round" />)}
      <Txt x={230} y={1080} size={104} font={FONT.pen} weight={700} fill={INK} rot={-10}>छपाक!</Txt>
      <Bubble p={pen(PAPER, { sw: 4 })} font={FONT.pen} weight={700} color={INK} />
      <rect x={250} y={540} width={580} height={86} fill="#fff35c" opacity={0.75} transform="rotate(-2 540 583)" />
      <Txt x={540} y={430} size={150} font={FONT.pen} weight={700} fill={INK}>{TITLE[0]}</Txt>
      <Txt x={540} y={610} size={150} font={FONT.pen} weight={700} fill={INK}>{TITLE[1]}</Txt>
      <path d="M 170 466 C 260 452 340 478 430 462 C 520 448 600 476 690 460 C 780 446 850 470 910 458" {...at({ stroke: INK, sw: 5 })} />
    </g>
    <g transform="rotate(2 540 1785)">
      <rect x={156} y={1728} width={780} height={132} fill="#000" opacity={0.1} />
      <rect x={150} y={1720} width={780} height={132} fill="#ffe873" />
      <rect x={470} y={1702} width={140} height={36} fill="#efe9d2" opacity={0.85} transform="rotate(-4 540 1720)" />
      <g filter="url(#wob)"><Txt x={540} y={1804} size={50} font={FONT.pen} weight={700} fill={INK}>{TAG}</Txt></g>
    </g>
  </svg>
);

// ---------- 3: Chalkboard — chalk drawing on a green board in a wooden frame ----------

const Chalk: React.FC = () => (
  <svg width={W} height={H}>
    <Defs />
    <defs>
      <radialGradient id="board" cx="50%" cy="45%" r="75%">
        <stop offset="0%" stopColor="#2e4d41" />
        <stop offset="100%" stopColor="#172a23" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#board)" />
    <g filter="url(#soft)" opacity={0.07}>
      <ellipse cx={300} cy={420} rx={320} ry={90} fill="#ffffff" transform="rotate(-8 300 420)" />
      <ellipse cx={820} cy={1250} rx={300} ry={80} fill="#ffffff" transform="rotate(6 820 1250)" />
      <ellipse cx={420} cy={1650} rx={360} ry={70} fill="#ffffff" />
    </g>
    <g filter="url(#chalk)">
      {[{ x: 120, y: 170, c: '#ff9cc4' }, { x: 960, y: 190, c: '#8fd8ff' }].map((b) => (
        <g key={b.x}>
          <ellipse cx={b.x} cy={b.y} rx={48} ry={58} fill={b.c} fillOpacity={0.4} stroke={CHALK_W} strokeWidth={5} />
          <path d={`M ${b.x} ${b.y + 58} C ${b.x - 16} ${b.y + 100} ${b.x + 16} ${b.y + 130} ${b.x} ${b.y + 170}`} fill="none" stroke={CHALK_W} strokeWidth={4} />
        </g>
      ))}
      <path d={star(250, 680, 30, 12)} fill="#ffe680" fillOpacity={0.8} stroke={CHALK_W} strokeWidth={4} />
      <path d={star(860, 650, 24, 10)} fill="none" stroke={CHALK_W} strokeWidth={4} />
      <Mito x={180} y={830} s={0.8} rot={-8} p={chalk('#ff9cc4', 0.45)} l={{ stroke: CHALK_W, sw: 4 }} />
      <Dna x={920} y={830} s={0.75} rot={10} a="#ffe680" b={CHALK_W} sw={5} />
      <Scene P={CHALK} />
      <Txt x={210} y={1080} size={104} font={FONT.hand} fill="#fff3a0" rot={-10}>छपाक!</Txt>
      <Bubble p={chalk(undefined, 0, 5)} font={FONT.hand} weight={400} color="#fff3a0" />
      <Txt x={540} y={430} size={150} font={FONT.hand} fill={CHALK_W}>{TITLE[0]}</Txt>
      <Txt x={540} y={610} size={150} font={FONT.hand} fill="#ff9cc4">{TITLE[1]}</Txt>
      <path d="M 200 654 C 320 640 440 664 560 650 C 680 636 780 660 880 648" fill="none" stroke="#ffe680" strokeWidth={6} strokeLinecap="round" />
      <rect x={90} y={1732} width={900} height={100} rx={18} fill={BOARD} fillOpacity={0.92} stroke={CHALK_W} strokeWidth={4} />
      <Txt x={540} y={1800} size={52} font={FONT.pen} weight={700} fill="#a8e1ff">{TAG}</Txt>
    </g>
    <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke="#8a5a32" strokeWidth={44} />
    <rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke="#4e321b" strokeWidth={6} />
  </svg>
);

const COVERS = [Cartoon, Comic, Doodle, Chalk];

export const ComedyCovers: React.FC = () => {
  const Cover = COVERS[Math.min(COVERS.length - 1, useCurrentFrame())];
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Cover />
    </AbsoluteFill>
  );
};
