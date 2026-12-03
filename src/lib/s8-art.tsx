// Story 8 ("नाख़ून मत काटना" — Bundelkhand Village Folk Horror) Shared SVG Art Primitives.
// Matches Story 1 (village/mud/charpai/diya) aesthetic + series-bible palette:
// Deep charcoal/indigo night, warm earthen diya/lantern amber (#E8A33D), blazing hearth (#ff7626),
// eerie blue fire on burning nails (#3b9bff), and crimson (#B3121B) strictly on threat/nail-count reveals.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { Lantern, mixHex } from './ut';

export const S8_AMBER = '#E8A33D';
export const S8_RED = '#B3121B';
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const nz = (k: string, t: number, i = 0) => noise2D(k, t, i);

export type NailState = 'pink' | 'black' | 'missing' | 'cut' | 'halfblack' | 'bandaged' | 'none';

// Bundelkhand mud hut room + back wooden door + sliding iron kundi + hanging lantern/chulha warmth
export const S8Room: React.FC<{
  t: number;
  id: string;
  lit?: number;
  doorOpen?: number;
  boltOpen?: number;
  hearthGlow?: number;
  blueFire?: number;
  wall?: React.ReactNode;
  front?: React.ReactNode;
}> = ({ t, id, lit = 0.85, doorOpen = 0, boltOpen = 0, hearthGlow = 0, blueFire = 0, wall, front }) => {
  const fl = (0.88 + 0.12 * nz(`s8r${id}`, t * 5)) * clamp01(lit);
  const warmCol = blueFire > 0.2 ? mixHex('#E8A33D', '#3b8fff', clamp01(blueFire)) : '#9e6830';
  return (
    <g>
      <defs>
        <radialGradient id={`s8w-${id}`} cx={280} cy={1350} r={1200} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={warmCol} stopOpacity={0.9 * Math.max(fl, hearthGlow)} />
          <stop offset="42%" stopColor={mixHex('#120c07', warmCol, 0.45)} stopOpacity={0.85 * Math.max(fl, hearthGlow)} />
          <stop offset="100%" stopColor="#050406" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`s8ch-${id}`} cx={540} cy={1560} r={680} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={blueFire > 0.15 ? '#4ca8ff' : '#ff7b24'} stopOpacity={0.72 * clamp01(hearthGlow + blueFire)} />
          <stop offset="55%" stopColor="#5e200a" stopOpacity={0.28 * hearthGlow} />
          <stop offset="100%" stopColor="#050406" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1380} fill="#040508" />
      <rect width={1080} height={1380} fill={`url(#s8w-${id})`} />
      {/* Subtle gobar mud plaster wall smears */}
      <g opacity={0.14 * Math.max(0.25, fl)}>
        {Array.from({ length: 10 }).map((_, i) => (
          <path
            key={i}
            d={`M ${(i % 4) * 290 - 40} ${210 + Math.floor(i / 4) * 380} q 120 -65 250 0`}
            stroke="#2a1c12"
            strokeWidth={14}
            fill="none"
            strokeLinecap="round"
          />
        ))}
      </g>
      {/* Back double timber door with iron kundi (sliding right on boltOpen) */}
      <g transform="translate(820 560)">
        <rect x={0} y={0} width={220} height={820} fill={doorOpen > 0.05 ? '#0b1220' : '#120b07'} stroke="#23170e" strokeWidth={8} />
        {doorOpen > 0.05 && <circle cx={155} cy={135} r={24} fill="#b8cce6" opacity={0.45 * doorOpen} />}
        <g transform={`scale(${1 - doorOpen * 0.78} 1)`}>
          <rect x={4} y={6} width={212} height={808} fill="#140c08" stroke="#080504" strokeWidth={4} />
          <line x1={110} y1={8} x2={110} y2={812} stroke="#070403" strokeWidth={5} />
          <rect x={84 + boltOpen * 54} y={385} width={64} height={16} rx={4} fill="#505868" />
        </g>
      </g>
      {wall}
      {/* Mud floor + optional glowing earthen hearth */}
      <rect y={1380} width={1080} height={540} fill="#050404" />
      {(hearthGlow > 0.02 || blueFire > 0.02) && <rect width={1080} height={1920} fill={`url(#s8ch-${id})`} />}
      <line x1={0} y1={1380} x2={1080} y2={1380} stroke="#020203" strokeWidth={8} />
      {front}
    </g>
  );
};

// Glowing U-shaped Earthen Chulha + Dynamic Flames (Orange hearth flame or Surreal Blue when nails/potli burn!)
export const S8Chulha: React.FC<{
  x: number;
  y: number;
  t: number;
  fire?: number;
  blue?: number;
  flare?: number;
  s?: number;
}> = ({ x, y, t, fire = 0.8, blue = 0, flare = 0, s = 1 }) => {
  const f = clamp01(fire + flare * 0.8);
  const cOuter = blue > 0.25 ? '#2b82ff' : '#ff5514';
  const cMid = blue > 0.25 ? '#6ec4ff' : '#ff8c28';
  const cInner = blue > 0.25 ? '#e6f5ff' : '#ffe49e';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Mud hearth body */}
      <path d="M -110 22 L -92 -55 H -48 V -16 H 48 V -55 H 92 L 110 22 Z" fill="#18100a" stroke="#302014" strokeWidth={4} />
      <ellipse cx={0} cy={14} rx={58} ry={16} fill="#0c0604" />
      {f > 0.03 && (
        <g>
          <ellipse cx={0} cy={12} rx={46} ry={12} fill={cOuter} opacity={0.75 * f} />
          {[-22, 0, 22].map((dx, i) => {
            const h = (78 + flare * 190 + (i === 1 ? 35 : 0)) * f;
            const sw = Math.sin(t * 14 + i * 2) * (12 + flare * 20);
            return (
              <g key={i}>
                <path d={`M ${dx - 24} 10 Q ${dx - 18} ${-h * 0.5} ${dx + sw} ${-h} Q ${dx + 20} ${-h * 0.45} ${dx + 24} 10 Z`} fill={cOuter} opacity={0.85} />
                <path d={`M ${dx - 14} 10 Q ${dx - 8} ${-h * 0.4} ${dx + sw * 0.7} ${-h * 0.78} Q ${dx + 12} ${-h * 0.4} ${dx + 14} 10 Z`} fill={cMid} opacity={0.9} />
                <path d={`M ${dx - 6} 10 Q ${dx} ${-h * 0.35} ${dx + sw * 0.4} ${-h * 0.55} Q ${dx + 6} ${-h * 0.35} ${dx + 6} 10 Z`} fill={cInner} opacity={0.95} />
              </g>
            );
          })}
          {Array.from({ length: 12 }).map((_, i) => {
            const ph = (t * (0.65 + (i % 3) * 0.25) + i * 0.19) % 1;
            const px = Math.sin(ph * 8 + i) * (42 + flare * 55);
            const py = -25 - ph * (240 + flare * 280);
            return <circle key={i} cx={px} cy={py} r={2.8 * (1 - ph)} fill={cInner} opacity={(1 - ph) * 0.9 * f} />;
          })}
        </g>
      )}
    </g>
  );
};

// Stylized Hand (Fingers up): every individual nail slot (0=pinky .. 4=thumb) can show pink, black, halfblack, missing, bandaged, or empty!
export const S8Hand: React.FC<{
  x: number;
  y: number;
  t: number;
  s?: number;
  rot?: number;
  nails: [NailState, NailState, NailState, NailState, NailState]; // pinky -> thumb
  k?: number;
  cutterAt?: number; // -1 none, or finger index 0..4 with gleaming brass nail cutter!
  dripBlack?: number; // 0..1 creeping black streak for P4 cliffhanger
  flipX?: boolean;
}> = ({ x, y, t, s = 1, rot = 0, nails, k = 1, cutterAt = -1, dripBlack = 0, flipX = false }) => {
  const specs: Array<{ fx: number; fh: number; fw: number; a: number }> = [
    { fx: -62, fh: 118, fw: 26, a: -8 }, // pinky
    { fx: -22, fh: 152, fw: 28, a: -3 }, // ring
    { fx: 18, fh: 164, fw: 29, a: 1 }, // middle
    { fx: 56, fh: 146, fw: 28, a: 5 }, // index
    { fx: 95, fh: 92, fw: 32, a: 36 }, // thumb
  ];
  const fl = 0.85 + 0.15 * Math.sin(t * 7);
  return (
    <g transform={`translate(${x} ${y}) scale(${(flipX ? -1 : 1) * s} ${s}) rotate(${rot})`}>
      {/* Forearm & palm bathed in lantern rim */}
      <path d="M -52 160 L -64 0 C -84 -55 -86 -125 -70 -168 L 72 -162 C 88 -120 82 -42 56 0 L 44 160 Z" fill="#4f2c1a" stroke="#180c06" strokeWidth={4} />
      <path d="M -68 -164 C -82 -120 -82 -50 -62 0" stroke="#e89e58" strokeOpacity={0.75 * k * fl} strokeWidth={5} fill="none" strokeLinecap="round" />
      {specs.map((f, idx) => {
        const st = nails[idx];
        const baseY = idx === 4 ? -44 : -156;
        const fxPos = idx === 4 ? 72 : f.fx;
        const nY = baseY - f.fh;
        return (
          <g key={idx} transform={`translate(${fxPos} ${baseY}) rotate(${f.a})`}>
            <rect x={-f.fw / 2} y={-f.fh} width={f.fw} height={f.fh + 20} rx={f.fw / 2} fill="#59321e" stroke="#1a0d06" strokeWidth={3} />
            <line x1={-f.fw / 2 + 2} y1={-f.fh + 18} x2={-f.fw / 2 + 2} y2={-8} stroke="#ea9e57" strokeOpacity={0.65 * k * fl} strokeWidth={3.5} strokeLinecap="round" />
            {st === 'bandaged' ? (
              <g>
                <rect x={-f.fw / 2 - 2} y={-f.fh - 2} width={f.fw + 4} height={46} rx={10} fill="#d6cbb8" stroke="#6e5a46" strokeWidth={2} />
                <line x1={-f.fw / 2} y1={-f.fh + 16} x2={f.fw / 2} y2={-f.fh + 22} stroke="#8f7a64" strokeWidth={2} />
                <circle cx={4} cy={-f.fh + 10} r={5} fill="#8a1a1d" opacity={0.55} />
              </g>
            ) : st === 'pink' ? (
              <rect x={-f.fw * 0.34} y={-f.fh + 4} width={f.fw * 0.68} height={24} rx={8} fill="#d68d7e" />
            ) : st === 'halfblack' ? (
              <g>
                <rect x={-f.fw * 0.34} y={-f.fh + 4} width={f.fw * 0.68} height={24} rx={8} fill="#d68d7e" />
                <rect x={-3} y={-f.fh + 28 - 22 * dripBlack} width={6} height={22 * dripBlack} rx={2} fill="#0c110d" />
              </g>
            ) : st === 'black' ? (
              <path d={`M ${-f.fw * 0.36} ${-f.fh + 22} C ${-f.fw * 0.38} ${-f.fh - 28} 8 ${-f.fh - 38} ${f.fw * 0.32} ${-f.fh - 14} C ${f.fw * 0.42} ${-f.fh + 4} ${f.fw * 0.36} ${-f.fh + 22} ${f.fw * 0.36} ${-f.fh + 22} Z`} fill="#0a0e0b" stroke="#2d573a" strokeWidth={2} />
            ) : st === 'missing' ? (
              <rect x={-f.fw * 0.34} y={-f.fh + 5} width={f.fw * 0.68} height={22} rx={6} fill="#6b2323" opacity={0.85} />
            ) : st === 'cut' ? (
              <rect x={-f.fw * 0.3} y={-f.fh + 8} width={f.fw * 0.6} height={16} rx={5} fill="#361816" />
            ) : null /* none: healed smooth nail-less scar tip in P5 */}
            {cutterAt === idx && (
              <g transform={`translate(28 ${nY - baseY - 6}) rotate(-28)`}>
                {/* Peetal brass curved nail cutter pinching nail tip */}
                <rect x={-8} y={-8} width={86} height={20} rx={6} fill="#c4943a" stroke="#52380c" strokeWidth={3} />
                <path d="M -28 -2 L 4 -10 V 14 L -28 6 Z" fill="#b5832d" />
                <line x1={38} y1={12} x2={52} y2={24} stroke={S8_RED} strokeWidth={4} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

// ---------- Nakhchuni (creature v2, Dec 2026 review: "cartoonish, flat, sticker-like") ----------
// Grey mottled skin (SVG turbulence), lantern rim on one side, soft dark edges, long three-jointed fingers with
// curled yellow-grey nails that twitch. Never a full face; the P4 half-face is the lower face only.

// Defs for the skin texture. Each user passes a unique id.
export const NakhSkinDefs: React.FC<{ id: string; light?: number }> = ({ id, light = 1 }) => (
  <defs>
    <filter id={`nkTex-${id}`} x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={3} seed={7} result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.10  0 0 0 0 0.11  0 0 0 0 0.10  0 0 0 0.85 0" result="mot" />
      <feComposite in="mot" in2="SourceGraphic" operator="in" result="mot2" />
      <feMerge>
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="mot2" />
      </feMerge>
    </filter>
    <filter id={`nkSoft-${id}`} x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur stdDeviation="1.6" />
    </filter>
    <linearGradient id={`nkSkin-${id}`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#5c615d" stopOpacity={0.95 * light} />
      <stop offset="35%" stopColor="#3a3e3b" />
      <stop offset="100%" stopColor="#0d0f0e" />
    </linearGradient>
  </defs>
);

// One long jointed hand: palm + four 3-segment fingers + thumb, curled nails. ang = pointing direction (deg,
// 0 = down), curl = 0 straight .. 1 hooked toward the viewer, reach scales finger length.
export const NakhchuniHand: React.FC<{
  id: string; x: number; y: number; t: number; s?: number; ang?: number; curl?: number; reach?: number; light?: number; rim?: string;
}> = ({ id, x, y, t, s = 1, ang = 0, curl = 0.3, reach = 1, light = 1, rim = '#c98a4a' }) => {
  const fingers = [-36, -12, 12, 36];
  return (
    <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s})`}>
      <NakhSkinDefs id={id} light={light} />
      <g filter={`url(#nkTex-${id})`}>
        {/* bony palm */}
        <path d="M -48 -40 C -54 -10 -50 24 -40 40 L 40 40 C 50 24 54 -10 48 -40 Z" fill={`url(#nkSkin-${id})`} />
        {fingers.map((fx, i) => {
          const tw = Math.sin(t * (2.2 + i * 0.37) + i * 1.7) * 6 + noise2D(`nkf${id}${i}`, t * 0.9, i) * 5;
          const L = (i === 1 || i === 2 ? 1.12 : 0.95) * 120 * reach;
          const a1 = tw * 0.4, a2 = 14 * curl + tw * 0.6, a3 = 26 * curl + tw;
          return (
            <g key={i} transform={`translate(${fx} 36) rotate(${a1})`}>
              <rect x={-9} y={0} width={18} height={L * 0.42} rx={8} fill={`url(#nkSkin-${id})`} />
              <ellipse cx={0} cy={L * 0.42} rx={11} ry={8} fill="#2a2d2b" />
              <g transform={`translate(0 ${L * 0.42}) rotate(${a2})`}>
                <rect x={-8} y={0} width={16} height={L * 0.34} rx={7} fill={`url(#nkSkin-${id})`} />
                <ellipse cx={0} cy={L * 0.34} rx={9.5} ry={7} fill="#262927" />
                <g transform={`translate(0 ${L * 0.34}) rotate(${a3})`}>
                  <rect x={-7} y={0} width={14} height={L * 0.26} rx={6} fill={`url(#nkSkin-${id})`} />
                  {/* long curled nail, dirty yellow-grey */}
                  <path d={`M -7 ${L * 0.22} C -9 ${L * 0.36} -2 ${L * 0.52} 6 ${L * 0.6} C 4 ${L * 0.46} 6 ${L * 0.34} 7 ${L * 0.22} Z`} fill="#b8ad8a" stroke="#4a4535" strokeWidth={1.5} />
                </g>
              </g>
              <line x1={-8} y1={2} x2={-8} y2={L * 0.4} stroke={rim} strokeOpacity={0.45 * light} strokeWidth={2.5} strokeLinecap="round" />
            </g>
          );
        })}
        {/* thumb */}
        <g transform={`translate(-46 -6) rotate(${48 + Math.sin(t * 1.7) * 4})`}>
          <rect x={-8} y={0} width={16} height={70 * reach} rx={7} fill={`url(#nkSkin-${id})`} />
          <path d={`M -7 ${62 * reach} C -8 ${78 * reach} -1 ${90 * reach} 5 ${94 * reach} C 4 ${82 * reach} 6 ${72 * reach} 7 ${62 * reach} Z`} fill="#b8ad8a" />
        </g>
      </g>
    </g>
  );
};

// Nakhchuni Entity: Tall, impossibly thin, grey-skinned; NEVER full face (only P4 half-face, lower face only)
export const NakhchuniSilhouette: React.FC<{
  x: number;
  y: number;
  t: number;
  s?: number;
  crouched?: number;
  hanging?: boolean;
  halfFace?: number;
  flaming?: number;
  light?: number; // 0 = pure silhouette, 1 = lantern rim + visible skin (phone-readable)
}> = ({ x, y, t, s = 1, crouched = 0, hanging = false, halfFace = 0, flaming = 0, light = 0.8 }) => {
  const breathe = Math.sin(t * 2.6) * 5;
  const scY = hanging ? -s : s;
  const bend = lerp(1, 0.72, clamp01(crouched));
  const id = `ns${Math.round(x)}${Math.round(y)}${hanging ? 'h' : ''}`;
  const rim = flaming > 0.35 ? '#80c8ff' : '#d0904c';
  const twitch = noise2D(`nsh${id}`, t * 1.3, 0) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${scY})`}>
      <NakhSkinDefs id={id} light={light} />
      {flaming > 0.05 && (
        <ellipse cx={0} cy={-380} rx={165} ry={390} fill="#3b9bff" opacity={0.42 * flaming} />
      )}
      <g transform={`scale(1 ${bend})`}>
        {/* soft dark aura so the outline never reads as a hard sticker */}
        <path
          d={`M -60 10 L -44 -290 C -82 -410 -86 -520 -40 -566 C -54 -600 -42 -664 0 -670 C 42 -664 54 -600 40 -566 C 86 -520 82 -410 44 -290 L 60 10 Z`}
          fill="#000" opacity={0.55} filter={`url(#nkSoft-${id})`}
        />
        {/* Hunched rib torso, mottled grey skin */}
        <g filter={`url(#nkTex-${id})`}>
          <path
            d={`M -52 0 L -36 -290 C -72 -410 -76 -515 -34 -560 C -48 -595 -36 -655 0 -660 C 36 -655 48 -595 34 -560 C 76 -515 72 -410 36 -290 L 52 0 Z`}
            fill={flaming > 0.35 ? '#1b3e6e' : `url(#nkSkin-${id})`}
          />
          {/* ribs and spine catching the light */}
          {[0, 1, 2, 3, 4].map((k) => (
            <path key={k} d={`M -40 ${-470 + k * 34} Q 0 ${-452 + k * 34} 40 ${-470 + k * 34}`} stroke="#6a6f6a" strokeOpacity={0.35 * light} strokeWidth={4} fill="none" />
          ))}
        </g>
        <path d="M -36 -290 C -72 -410 -76 -515 -34 -560" stroke={rim} strokeOpacity={0.55 * light} strokeWidth={4} fill="none" strokeLinecap="round" />
        {/* Impossibly long jointed arms: upper arm, elbow knot, forearm, then real jointed hands */}
        {[-1, 1].map((sd) => {
          const b = sd * breathe;
          return (
            <g key={sd}>
              <path d={`M ${sd * 44} -515 L ${sd * 112} ${-400 + b}`} stroke={`url(#nkSkin-${id})`} strokeWidth={22} strokeLinecap="round" />
              <circle cx={sd * 112} cy={-400 + b} r={14} fill="#2b2e2c" />
              <path d={`M ${sd * 112} ${-400 + b} L ${sd * 136} ${-250 + b}`} stroke={`url(#nkSkin-${id})`} strokeWidth={18} strokeLinecap="round" />
              <NakhchuniHand id={`${id}${sd}`} x={sd * 136} y={-250 + b} t={t + sd} s={0.55} ang={sd * -6} curl={0.55} light={light} rim={rim} />
            </g>
          );
        })}
        {/* Matted wet hair hanging past the shoulders, strands swaying */}
        <path d="M -38 -630 C -68 -550 -74 -440 -58 -360 L 58 -360 C 74 -440 68 -550 38 -630 Z" fill="#050608" opacity={0.92} />
        {Array.from({ length: 9 }).map((_, k) => (
          <path key={k} d={`M ${-34 + k * 8.5} -600 q ${twitch + (k % 3) * 3} 120 ${(k % 2 ? 6 : -6) + twitch} 250`} stroke="#0b0c0e" strokeWidth={3} fill="none" />
        ))}
        {/* P4 JS2 ONLY: the LOWER half of the face in the lantern arc. No eyes (hair + shadow). A mouth far too wide,
            cracked grey lips, and instead of teeth: rows of crooked cut fingernails. */}
        {halfFace > 0.1 && (
          <g transform="translate(0 -560)" opacity={clamp01(halfFace)}>
            <path d="M -46 -40 C -50 10 -30 52 0 58 C 30 52 50 10 46 -40 Z" fill={`url(#nkSkin-${id})`} filter={`url(#nkTex-${id})`} />
            <path d="M -46 -40 C -50 10 -30 52 0 58" stroke="#d0904c" strokeOpacity={0.6} strokeWidth={3} fill="none" />
            {/* hair falling over the eyes */}
            <path d="M -50 -60 C -40 -30 -20 -18 0 -16 C 20 -18 40 -30 50 -60 Z" fill="#050608" />
            {/* the over-wide mouth */}
            <path d="M -40 10 C -24 30 24 30 40 10 C 24 22 -24 22 -40 10 Z" fill="#120607" stroke="#2d2a28" strokeWidth={2} />
            {Array.from({ length: 11 }).map((_, k) => {
              const tx = -34 + k * 6.8;
              const up = k % 2 === 0;
              return <path key={k} d={`M ${tx} ${up ? 12 : 26} l 3 ${up ? 9 : -9} l 3 ${up ? -9 : 9} Z`} fill="#c9bd96" stroke="#5a523d" strokeWidth={0.8} transform={`rotate(${(k % 3) * 7 - 7} ${tx + 3} 18)`} />;
            })}
            {/* cracks in the lips */}
            <path d="M -18 9 l 2 -6 M 10 9 l -1 -7 M 22 27 l 3 5" stroke="#3a3330" strokeWidth={1.4} />
          </g>
        )}
      </g>
    </g>
  );
};

// Woven village charpai cot seen top-down/oblique + sleeping hooded person (Maa or Nani)
export const S8Cot: React.FC<{
  x: number;
  y: number;
  t: number;
  bandagedHandOut?: boolean;
  occupant?: 'nani' | 'maa' | 'empty';
  k?: number;
}> = ({ x, y, t, bandagedHandOut = false, occupant = 'maa', k = 0.8 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-165} y={-55} width={330} height={110} rx={12} fill="#140d07" stroke="#2c1d11" strokeWidth={6} />
    {Array.from({ length: 10 }).map((_, i) => (
      <line key={i} x1={-150 + i * 32} y1={-48} x2={-130 + i * 32} y2={48} stroke="#2a1e13" strokeWidth={2.5} opacity={0.6} />
    ))}
    {occupant !== 'empty' && (
      <g>
        <path
          d={`M -135 28 C -125 -38 -25 -52 65 -36 C 115 -26 135 8 130 28 Z`}
          fill={occupant === 'nani' ? '#17111c' : '#261414'}
          stroke="#e89e58"
          strokeOpacity={0.22 * k}
          strokeWidth={3}
        />
        <ellipse cx={125} cy={-14} rx={26} ry={22} fill="#160f0b" />
        {/* Twist Clue in P1: Maa's wrapped fingertip-bandaged hand hanging softly off cot edge! */}
        {bandagedHandOut && (
          <g transform={`translate(28 38) scale(0.32) rotate(${155 + Math.sin(t * 1.6) * 3})`}>
            <S8Hand x={0} y={0} t={t} nails={['bandaged', 'bandaged', 'bandaged', 'bandaged', 'bandaged']} k={k} />
          </g>
        )}
      </g>
    )}
  </g>
);

// Red-Thread Nail Pouch ("पोटली") crammed with glowing/glinting nails
export const S8Potli: React.FC<{ x: number; y: number; t: number; s?: number; open?: number; glow?: number }> = ({
  x,
  y,
  t,
  s = 1,
  open = 0,
  glow = 0.7,
}) => {
  const sw = Math.sin(t * 2.1) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sw})`}>
      <line x1={0} y1={-110} x2={0} y2={-42} stroke={S8_RED} strokeWidth={4} />
      <path d={`M -38 -42 Q 0 ${-54 - open * 20} 38 -42 C 58 6 48 64 0 68 C -48 64 -58 6 -38 -42 Z`} fill="#590a10" stroke="#961620" strokeWidth={4} />
      <path d="M -26 -38 Q 0 -30 26 -38" stroke="#d9323c" strokeWidth={6} fill="none" />
      {open > 0.2 && (
        <g opacity={open}>
          {/* 4 recent bloody Aaru black-tinged nails on top + tiny yellowed/henna-stained nails deep beneath */}
          {[-18, -6, 6, 18].map((nx, i) => (
            <ellipse key={i} cx={nx} cy={-44 - (i % 2) * 8} rx={5} ry={11} fill="#8a141c" stroke="#181214" strokeWidth={2} />
          ))}
          {[-20, -10, 0, 12, 22].map((nx, i) => (
            <ellipse key={`h${i}`} cx={nx} cy={-26 + (i % 2) * 6} rx={4} ry={8} fill="#c47e54" opacity={0.85 * glow} />
          ))}
        </g>
      )}
    </g>
  );
};

// Anatomically Grounded Bare Foot (for P2 5th cut + P3 11/20 + P4 19/20 toenail lore!)
export const S8Foot: React.FC<{
  x: number;
  y: number;
  t: number;
  s?: number;
  rot?: number;
  nails: [NailState, NailState, NailState, NailState, NailState]; // pinky toe -> big toe
  flipX?: boolean;
  bleedIdx?: number;
}> = ({ x, y, t, s = 1, rot = 0, nails, flipX = false, bleedIdx = -1 }) => {
  const toes: Array<{ tx: number; ty: number; tw: number; th: number }> = [
    { tx: -60, ty: -102, tw: 22, th: 38 },
    { tx: -34, ty: -120, tw: 24, th: 44 },
    { tx: -6, ty: -130, tw: 26, th: 48 },
    { tx: 24, ty: -134, tw: 28, th: 52 },
    { tx: 60, ty: -128, tw: 38, th: 58 }, // big toe
  ];
  const tremor = Math.sin(t * 5) * 1.5;
  return (
    <g transform={`translate(${x} ${y + tremor}) scale(${(flipX ? -1 : 1) * s} ${s}) rotate(${rot})`}>
      {/* Ankle & contoured dorsal foot */}
      <path d="M -52 175 L -62 35 C -78 -35 -78 -98 -68 -118 L 74 -116 C 84 -70 74 5 52 35 L 44 175 Z" fill="#4f2c1a" stroke="#180c06" strokeWidth={4} />
      {/* Subtle ankle bone & tendon rim highlight */}
      <path d="M -32 45 L -24 -88 M 0 45 L 4 -92 M 32 40 L 42 -84" stroke="#6b3d25" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
      {toes.map((toe, idx) => {
        const st = nails[idx];
        return (
          <g key={idx} transform={`translate(${toe.tx} ${toe.ty})`}>
            <rect x={-toe.tw / 2} y={-toe.th} width={toe.tw} height={toe.th + 20} rx={toe.tw / 2} fill="#59321e" stroke="#1a0d06" strokeWidth={2.5} />
            {st === 'black' ? (
              <path d={`M ${-toe.tw * 0.36} ${-toe.th + 14} C ${-toe.tw * 0.38} ${-toe.th - 18} 6 ${-toe.th - 22} ${toe.tw * 0.36} ${-toe.th + 14} Z`} fill="#0a0e0b" stroke="#2d573a" strokeWidth={1.8} />
            ) : st === 'missing' || st === 'cut' ? (
              <rect x={-toe.tw * 0.34} y={-toe.th + 4} width={toe.tw * 0.68} height={14} rx={5} fill="#6b1d20" />
            ) : (
              <rect x={-toe.tw * 0.32} y={-toe.th + 4} width={toe.tw * 0.64} height={15} rx={5} fill="#d68d7e" />
            )}
            {bleedIdx === idx && <ellipse cx={0} cy={-toe.th + 16} rx={7} ry={12} fill="#8c1018" opacity={0.85} />}
          </g>
        );
      })}
    </g>
  );
};

export { Lantern };

