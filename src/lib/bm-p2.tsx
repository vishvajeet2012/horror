// Story 7 (बत्ती मत बुझाना) Part 2 "बिना परछाईं" scenes, v6 FINAL. Built on the Part 1 v7 kit (bm-p1): same
// mud wall, same lantern light, same people. HUMANS and SHADOWS never look alike:
//  Humans: lantern-side amber edge, coloured block-print razais, bangles, breathing, faces half in shadow.
//  Shadows: only on the wall, near-black, soft (Room blurs them), bigger than their owner, trembling with the flame.
// Lore (series bible): khaali Munni's body casts NO shadow anywhere. Her real self is the small shadow on the wall.
// The long odhni shadow (the hunter) only moves in trembling light, and its edges tremble with the flame; while it
// hunts, Dadi's own shadow is never in the frame. Dadi is never a scare and never lights a flame.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { AMBER, Lantern, mixHex } from './ut';
import { Badki7, Dadi7, Lie7, RAZAI, RAZAI7, Room, Shade7, Sitter7, LN7, type RazaiPal } from './bm-p1';

const SH = '#050302';
const BASE = 1300;
const SKIN = { dark: '#2a170d', mid: '#5a341e', lit: '#d8925a', hi: '#ffe4b0' };
const HAIR = '#160d08';
const ease = (p: number) => p * p * (3 - 2 * p);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const nz = (key: string, t: number, i = 0) => noise2D(key, t, i);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

// Block print + lantern-side shading for one piece of cloth (same look as bm-p1's Cloth).
const Cloth2: React.FC<{ id: string; pal: RazaiPal; k: number; dir?: 1 | -1 }> = ({ id, pal, k, dir = 1 }) => (
  <defs>
    <pattern id={`p2c-${id}`} width={30} height={30} patternUnits="userSpaceOnUse">
      <rect width={30} height={30} fill={pal.base} />
      {[[15, 9], [21, 15], [15, 21], [9, 15]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={2.6} fill={pal.print} opacity={0.7} />)}
      <circle cx={15} cy={15} r={2} fill={pal.edge} opacity={0.8} />
    </pattern>
    <linearGradient id={`p2g-${id}`} x1={dir > 0 ? '0' : '1'} y1="0" x2={dir > 0 ? '1' : '0'} y2="0">
      <stop offset="0%" stopColor={AMBER} stopOpacity={0.42 * k} />
      <stop offset="35%" stopColor={AMBER} stopOpacity={0.08 * k} />
      <stop offset="100%" stopColor="#000" stopOpacity={0.55} />
    </linearGradient>
  </defs>
);

// An open hand, fingers up, wrist at the origin, ~250 tall at s = 1. Used for real hands (fill = skin) and shadows.
const HAND = {
  palm: 'M -46 0 C -56 -40 -60 -92 -52 -128 L 52 -128 C 58 -92 56 -40 46 0 Z',
  fingers: [[-40, 74], [-14, 92], [12, 88], [37, 70]] as [number, number][],
};
const Hand2: React.FC<{ fill: string; rim?: string; rimOp?: number; spread?: number; kid?: boolean }> = ({ fill, rim, rimOp = 0, spread = 0, kid = false }) => {
  const fw = kid ? 18 : 22;
  return (
    <g>
      <path d={HAND.palm} fill={fill} />
      {HAND.fingers.map(([fx, h], i) => (
        <rect key={i} x={fx - fw / 2} y={-128 - h + 8} width={fw} height={h + 8} rx={fw / 2} fill={fill} transform={`rotate(${(i - 1.5) * 4 * spread} ${fx} -128)`} />
      ))}
      <rect x={44} y={-96} width={fw} height={66} rx={fw / 2} fill={fill} transform="rotate(38 55 -62)" />
      {rim && <path d="M -46 0 C -56 -40 -60 -92 -52 -128 L -52 -190" stroke={rim} strokeOpacity={rimOp} strokeWidth={4} fill="none" />}
    </g>
  );
};

// ---------- Hook: a lit hand waving, and its shadow on the wall waving with it ----------

// A forearm from elbow E to wrist W: tapered skin, lantern-side edge lit (side = -1 lit on the left of E→W).
const Forearm2: React.FC<{ E: [number, number]; W: [number, number]; we?: number; ww?: number; k: number; side?: 1 | -1 }> = ({ E, W, we = 44, ww = 32, k, side = -1 }) => {
  const dx = W[0] - E[0], dy = W[1] - E[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const p = (pt: [number, number], w: number, sd: number) => `${pt[0] + nx * w * sd} ${pt[1] + ny * w * sd}`;
  return (
    <g>
      <path d={`M ${p(E, we, 1)} L ${p(W, ww, 1)} L ${p(W, ww, -1)} L ${p(E, we, -1)} Z`} fill={SKIN.mid} />
      <path d={`M ${p(E, we * 0.55, -side)} L ${p(W, ww * 0.55, -side)} L ${p(W, ww, -side)} L ${p(E, we, -side)} Z`} fill="#140a05" opacity={0.45} />
      <path d={`M ${p(E, we * 0.92, side)} L ${p(W, ww * 0.92, side)}`} stroke={SKIN.lit} strokeOpacity={0.85 * k} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

export const Wave2: React.FC<{ t: number; wave: number; z?: number }> = ({ t, wave, z = 1 }) => {
  const k = 0.9 + 0.1 * nz('wv2', t * 6);
  const a = Math.sin(t * 5.6) * 15 * wave;
  const W: [number, number] = [560, 1420], E: [number, number] = [860, 1880];
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(-540 -1100)`}>
      <Room t={t} id="wv2" light={{ x: 420, y: 1720, k: k * 0.85 }} door={false} wall={
        <g>
          <path d="M 760 1150 L 1000 1340" stroke={SH} strokeWidth={96} />
          <g transform={`translate(740 1150) rotate(${a * 1.1}) scale(2.4)`}><Hand2 fill={SH} spread={0.7} /></g>
        </g>
      } front={
        <g>
          <Lantern x={420} y={1800} s={0.75} t={t} id="wv2L" lit={k} glow={0.42} />
          <Cloth2 id="wv2r" pal={RAZAI.rust} k={k} />
          <path d={`M ${E[0] + 260} 2100 L ${E[0] - 10} ${E[1] - 20}`} stroke={`url(#p2c-wv2r)`} strokeWidth={130} strokeLinecap="round" />
          <path d={`M ${E[0] + 260} 2100 L ${E[0] - 10} ${E[1] - 20}`} stroke={`url(#p2g-wv2r)`} strokeWidth={130} strokeLinecap="round" />
          <Forearm2 E={E} W={W} k={k} />
          <g transform={`translate(${W[0]} ${W[1]}) rotate(${a - 8}) scale(1.05)`}>
            <Hand2 fill={SKIN.mid} rim={SKIN.lit} rimOp={0.9 * k} spread={0.7} />
          </g>
        </g>
      } />
    </g>
  );
};

// ---------- The test: the lantern set down in front of Munni ----------
// place 0..1 = the lantern being set down; dhand = Deepu's hand up between lantern and wall (its shadow, big);
// mhand = Munni's own small hand up (nothing on the wall); mouth 0..1 = her lips moving (repeating him).
export const Test2: React.FC<{ t: number; place: number; dhand: number; mhand: number; mouth?: number; z?: number; fx?: number; fy?: number }> = ({
  t, place, dhand, mhand, mouth = 0, z = 1, fx = 540, fy = 1100,
}) => {
  const pl = ease(clamp01(place));
  const k = (0.3 + 0.42 * pl) * (0.9 + 0.1 * nz('ts2', t * 6));
  const LX = 380, LY = 1760 + (1 - pl) * 360;
  const dh = ease(clamp01(dhand)), mh = ease(clamp01(mhand));
  const wx = lerp(-80, 300, dh), wy = lerp(1700, 1340, dh); // Deepu's wrist
  const sx = LX + (wx - LX) * 1.8, sy = (LY - 120) + (wy - (LY - 120)) * 1.8; // its shadow on the wall
  const MX = 650, MY = 1520, MS = 1.3;
  const br = Math.sin(t * 1.5 + 2.3);
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(${-fx} ${-fy})`}>
      <defs>
        <linearGradient id="ts2s" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stopColor={SKIN.lit} /><stop offset="50%" stopColor={SKIN.mid} /><stop offset="100%" stopColor={SKIN.dark} /></linearGradient>
        <radialGradient id="ts2pool" cx={MX} cy={1000} r={520} gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor={AMBER} stopOpacity={0.22} /><stop offset="100%" stopColor={AMBER} stopOpacity={0} /></radialGradient>
      </defs>
      <Room t={t} id="ts2" light={{ x: LX, y: LY - 120, k }} door={false} wall={
        dh > 0.01 ? (
          <g opacity={dh}>
            <path d={`M ${sx - 20} ${sy + 40} L ${sx - 260} ${BASE + 100}`} stroke={SH} strokeWidth={96} />
            <g transform={`translate(${sx} ${sy}) rotate(-12) scale(1.9)`}><Hand2 fill={SH} spread={0.8} /></g>
          </g>
        ) : null
      } front={
        <g>
          {/* The lit, empty wall right behind her: where her shadow should be. */}
          <rect width={1080} height={BASE} fill="url(#ts2pool)" opacity={0.35 * k} />
          <Sitter7 id="ts2m" x={MX} y={MY} s={MS} t={t} k={k} look="kid" pal={RAZAI.mustard} eyes={1.6} phase={2.3} handOut={mh > 0.01} />
          <g transform={`translate(${MX} ${MY}) scale(${MS}) translate(0 ${-3 * br})`}>
            {mouth > 0.01 && <ellipse cx={0} cy={-231} rx={7} ry={1.5 + 5 * mouth} fill="#140805" opacity={0.9} />}
          </g>
          {mh > 0.01 && (() => {
            // Her small hand raised beside her face, lit; the wall behind it stays empty.
            const shx = MX - 62 * MS, shy = MY - 186 * MS;
            const hx = lerp(shx + 10, MX - 150, mh), hy = lerp(shy + 120, MY - 330 * MS, mh);
            return (
              <g>
                <Cloth2 id="ts2ms" pal={RAZAI.mustard} k={k} dir={-1} />
                <path d={`M ${shx} ${shy} Q ${shx - 60} ${shy + 40} ${hx} ${hy + 40}`} stroke={`url(#p2c-ts2ms)`} strokeWidth={44} fill="none" strokeLinecap="round" />
                <path d={`M ${shx} ${shy} Q ${shx - 60} ${shy + 40} ${hx} ${hy + 40}`} stroke={AMBER} strokeOpacity={0.3 * k} strokeWidth={3} fill="none" />
                <g transform={`translate(${hx} ${hy + 40}) rotate(-10) scale(0.5)`}><Hand2 fill="url(#ts2s)" rim={SKIN.lit} rimOp={0.8 * k} kid spread={0.5} /></g>
              </g>
            );
          })()}
          <Lantern x={LX} y={LY} s={0.95} t={t} id="ts2L" lit={k} glow={0.42} />
          {/* Deepu's hand setting the lantern down (gone once it's placed). */}
          {pl < 0.98 && <g opacity={1 - pl}>
            <path d={`M ${LX - 20} ${LY - 210} C ${LX - 120} ${LY - 120} ${LX - 300} ${LY + 40} -100 2000`} stroke={RAZAI.rust.base} strokeWidth={70} fill="none" />
            <ellipse cx={LX - 10} cy={LY - 200} rx={40} ry={28} fill={SKIN.mid} />
          </g>}
          {dh > 0.01 && <g>
            <Cloth2 id="ts2dr" pal={RAZAI.rust} k={k} />
            <path d={`M -140 2000 C -60 1820 ${wx - 140} ${wy + 220} ${wx} ${wy}`} stroke="url(#p2c-ts2dr)" strokeWidth={96} fill="none" />
            <path d={`M -140 2000 C -60 1820 ${wx - 140} ${wy + 220} ${wx} ${wy}`} stroke={AMBER} strokeOpacity={0.35 * k} strokeWidth={4} fill="none" transform="translate(30 0)" />
            <g transform={`translate(${wx} ${wy}) rotate(-12) scale(1.15)`}><Hand2 fill="url(#ts2s)" rim={SKIN.lit} rimOp={0.85 * k} spread={0.8} /></g>
          </g>}
        </g>
      } />
    </g>
  );
};

// ---------- The corner: khaali Munni eating raw flour from the matka ----------
// scoop 0..1 = hand in the pot (0) → at her mouth (1); chew 0..1 = jaw working; hum 0..1 = lips moving (the
// lullaby, a beat late); listen 0..1 = head tilting toward the wall. The pot has a shadow; she has none.
export const Flour2: React.FC<{ t: number; scoop?: number; chew?: number; hum?: number; listen?: number; lit?: number; z?: number; fx?: number; fy?: number }> = ({
  t, scoop = 0, chew = 0, hum = 0, listen = 0, lit = 1, z = 1, fx = 540, fy = 1100,
}) => {
  const k = lit * (0.88 + 0.12 * nz('fl2', t * 6));
  const MX = 690, MY = 1640, MS = 1.35;
  const lean = listen * 9;
  const br = Math.sin(t * 1.5 + 2.3);
  const sc = ease(clamp01(scoop));
  const shx = MX - 64 * MS, shy = MY - 188 * MS;
  const hx = lerp(392, MX - 8, sc), hy = lerp(1500, MY - 222 * MS, sc);
  const ex = lerp(shx - 40, shx - 120, sc), ey = lerp(shy + 150, shy + 60, sc);
  const jaw = chew > 0 ? Math.max(0, Math.sin(t * 15)) * chew : 0;
  const lip = hum > 0 ? (0.5 + 0.5 * Math.sin(t * 4.2)) * hum : 0;
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(${-fx} ${-fy})`}>
      <defs>
        <radialGradient id="fl2pot" cx="30%" cy="35%" r="75%"><stop offset="0%" stopColor="#8a4a28" /><stop offset="55%" stopColor="#4a2414" /><stop offset="100%" stopColor="#160a05" /></radialGradient>
        <linearGradient id="fl2side" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.75} /></linearGradient>
        <linearGradient id="fl2s" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={SKIN.lit} /><stop offset="55%" stopColor={SKIN.mid} /><stop offset="100%" stopColor={SKIN.dark} /></linearGradient>
      </defs>
      <Room t={t} id="fl2" light={{ x: 110, y: 1480, k }} door={false} wall={
        // The matka's shadow: big, soft, on the wall. Nothing for the girl beside it.
        <g transform="translate(560 1300) scale(1.9 2.1)">
          <path d="M -70 0 C -110 -30 -118 -110 -80 -150 C -64 -166 -40 -172 -30 -180 L -32 -196 L 32 -196 L 30 -180 C 40 -172 64 -166 80 -150 C 118 -110 110 -30 70 0 Z" fill={SH} />
        </g>
      } front={
        <g>
          {/* The corner: the side wall turning away into the dark. */}
          <rect x={860} y={0} width={220} height={BASE} fill="url(#fl2side)" />
          <path d={`M 860 0 L 860 ${BASE}`} stroke="#000" strokeOpacity={0.35} strokeWidth={6} />
          {/* The matka (lid off, set beside it), bajra flour on its lip. */}
          <g transform="translate(360 1640)">
            <ellipse cx={0} cy={14} rx={150} ry={26} fill="#000" opacity={0.5} />
            <path d="M -120 -40 C -150 -140 -100 -220 -60 -236 L 60 -236 C 100 -220 150 -140 120 -40 C 100 10 -100 10 -120 -40 Z" fill="url(#fl2pot)" />
            <path d="M -120 -40 C -150 -140 -100 -220 -60 -236" stroke={AMBER} strokeOpacity={0.6 * k} strokeWidth={5} fill="none" />
            <ellipse cx={0} cy={-238} rx={70} ry={18} fill="#2a1408" />
            <ellipse cx={0} cy={-238} rx={54} ry={12} fill="#0c0603" />
            <ellipse cx={-8} cy={-240} rx={40} ry={8} fill="#c8b48e" opacity={0.55 * k} />
            {[-90, -40, 20, 70].map((x, i) => <path key={i} d={`M ${x} -170 q 20 -6 40 0`} stroke="#2a1208" strokeWidth={4} fill="none" opacity={0.6} />)}
          </g>
          <g transform="translate(170 1660) rotate(-14)">
            <ellipse cx={0} cy={0} rx={78} ry={20} fill="#3a1c0e" />
            <ellipse cx={-10} cy={-4} rx={60} ry={12} fill={AMBER} opacity={0.25 * k} />
          </g>
          {[[460, 1655], [430, 1668], [500, 1662], [610, 1650]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={10 + i * 3} ry={3} fill="#c8b48e" opacity={0.35 * k} />)}
          <Sitter7 id="fl2m" x={MX} y={MY} s={MS} t={t} k={k} look="kid" pal={RAZAI.mustard} eyes={1.7} phase={2.3} handOut lean={lean} />
          <g transform={`translate(${MX} ${MY}) scale(${MS}) rotate(${lean} 0 0) translate(0 ${-3 * br})`}>
            {/* Flour on her lips and chin; the jaw working; lips moving with the lullaby. */}
            <ellipse cx={0} cy={-231 + jaw * 2} rx={6 + 2 * jaw} ry={1.2 + 3.5 * jaw + 3 * lip} fill="#140805" opacity={0.9} />
            <path d="M -10 -228 Q 0 -224 10 -228" stroke="#d8c8a6" strokeWidth={2.5} fill="none" opacity={0.45} />
            {[[-9, -221], [7, -219], [-2, -216]].map(([x, y], i) => <circle key={i} cx={x} cy={y + jaw * 3} r={1.6} fill="#e0d2b2" opacity={0.5} />)}
          </g>
          {/* Her arm: sleeve to the elbow, a thin wrist, a fist white with flour. */}
          <Cloth2 id="fl2a" pal={RAZAI.mustard} k={k} />
          <path d={`M ${shx} ${shy} L ${ex} ${ey}`} stroke={`url(#p2c-fl2a)`} strokeWidth={58} strokeLinecap="round" />
          <path d={`M ${shx} ${shy} L ${ex} ${ey}`} stroke={AMBER} strokeOpacity={0.4 * k} strokeWidth={3} transform="translate(-20 0)" />
          <Forearm2 E={[ex, ey]} W={[hx, hy + 14]} we={19} ww={14} k={k} />
          <g transform={`translate(${hx} ${hy})`}>
            <ellipse cx={0} cy={0} rx={30} ry={24} fill={SKIN.mid} />
            <ellipse cx={-10} cy={-4} rx={16} ry={12} fill={SKIN.lit} opacity={0.7 * k} />
            <ellipse cx={4} cy={-10} rx={26} ry={14} fill="#e2d4b4" opacity={0.75 * (sc > 0.2 ? 1 : 0.4)} />
            {sc > 0.15 && sc < 0.95 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-20 + i * 10} cy={20 + ((t * 300 + i * 37) % 120)} r={2} fill="#e0d2b2" opacity={0.55} />)}
          </g>
        </g>
      } />
    </g>
  );
};

// ---------- Dadi: the lantern almost slips out of her hand ----------
// slip 0..1 over the beat: the lantern drops and tilts, she catches it, it swings and settles.
export const DadiSlip2: React.FC<{ t: number; slip: number; z?: number; fy?: number }> = ({ t, slip, z = 1, fy = 1300 }) => {
  const p = clamp01(slip);
  const drop = p < 0.18 ? ease(p / 0.18) * 90 : 90 * Math.max(0, 1 - (p - 0.18) / 0.5);
  const ang = p < 0.18 ? -22 * ease(p / 0.18) : -22 * Math.cos((p - 0.18) * 26) * Math.exp(-(p - 0.18) * 5);
  const lit = 0.9 + 0.1 * nz('ds2', t * 6) - (p > 0.05 && p < 0.35 ? 0.25 * Math.abs(Math.sin(t * 30)) : 0);
  const LX = 472 + Math.sin((ang * Math.PI) / 180) * 70, LY = 1700 + drop;
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(-540 ${-fy})`}>
      <Room t={t} id="ds2" light={{ x: LX, y: LY - 40, k: lit }} door={false} dari={false} wall={
        <Shade7 kind="dadi" x={650 - (LX - 472) * 2.2} s={1.9} sy={1.45 + drop / 400} t={t} i={9} />
      } front={
        <g>
          <Dadi7 id="ds2d" x={600} y={1860} s={1.3} t={t} k={lit} />
          <g transform={`translate(472 ${1700 + drop - 150 * 0.82}) rotate(${ang}) translate(-472 ${-(1700 - 150 * 0.82)})`}>
            <Lantern x={472} y={1700} s={0.82} t={t} id="ds2L" lit={lit} glow={0.6} />
          </g>
          {/* Her arm out of the odhni, the bony hand clamped on the bail; lac bangles at the wrist. */}
          {(() => {
            const bx = 472 + Math.sin((ang * Math.PI) / 180) * 30, by = 1700 + drop - 158;
            return (
              <g>
                <Cloth2 id="ds2a" pal={RAZAI.odhni} k={lit} />
                <path d={`M 560 1470 Q 540 ${by - 10} ${bx + 34} ${by + 6}`} stroke={`url(#p2c-ds2a)`} strokeWidth={40} strokeLinecap="round" fill="none" />
                {[0, 9, 18].map((d, i) => <ellipse key={i} cx={bx + 40 - d * 0.2} cy={by + 2 - d} rx={7} ry={17} transform={`rotate(70 ${bx + 40} ${by + 2 - d})`} fill="none" stroke={i % 2 ? '#d9b45a' : '#b8202a'} strokeWidth={4} opacity={0.85} />)}
                <ellipse cx={bx + 6} cy={by + 8} rx={30} ry={20} fill={SKIN.mid} />
                {[-20, -7, 6, 19].map((dx, i) => <ellipse key={`f${i}`} cx={bx + dx} cy={by + 26} rx={7} ry={11} fill={SKIN.mid} />)}
                <path d={`M ${bx - 22} ${by + 2} Q ${bx + 4} ${by - 12} ${bx + 32} ${by}`} stroke={SKIN.lit} strokeOpacity={0.7 * lit} strokeWidth={4} fill="none" />
              </g>
            );
          })()}
        </g>
      } />
    </g>
  );
};

// ---------- Maa pulling Munni close ----------
export const MaaHold2: React.FC<{ t: number; z?: number; fx?: number; fy?: number; pull?: number }> = ({ t, z = 1, fx = 540, fy = 1100, pull = 1 }) => {
  const k = 0.9 + 0.1 * nz('mh2', t * 6);
  const pp = ease(clamp01(pull));
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(${-fx} ${-fy})`}>
      <Room t={t} id="mh2" light={{ x: 150, y: 1520, k }} door={false} wall={
        // Maa's shadow; none for the girl in her arms.
        <Shade7 kind="veil" x={520} s={1.25} sy={1.75} t={t} i={41} />
      } front={
        <g>
          <Lantern x={160} y={1580} s={0.7} t={t} id="mh2L" lit={k} glow={0.5} />
          <Sitter7 id="mh2m" x={430} y={1700} s={1.2} t={t} k={k} look="veil" pal={RAZAI.indigo} bangles nath phase={1.1} />
          <Sitter7 id="mh2k" x={lerp(720, 650, pp)} y={1720} s={0.86} t={t} k={k * 0.85} look="kid" pal={RAZAI.mustard} eyes={1.5} phase={2.3} lean={-10 * pp} />
          {/* Maa's arm round the girl's shoulders. */}
          <Cloth2 id="mh2a" pal={RAZAI.indigo} k={k} />
          <path d={`M 514 1484 Q ${lerp(640, 590, pp)} 1530 ${lerp(760, 700, pp)} 1574`} stroke={`url(#p2c-mh2a)`} strokeWidth={46} strokeLinecap="round" fill="none" />
          <path d={`M 514 1462 Q ${lerp(640, 590, pp)} 1508 ${lerp(760, 700, pp)} 1552`} stroke={AMBER} strokeOpacity={0.45 * k} strokeWidth={3} fill="none" />
          <ellipse cx={lerp(772, 712, pp)} cy={1580} rx={24} ry={17} fill={SKIN.mid} />
          <ellipse cx={lerp(766, 706, pp)} cy={1574} rx={12} ry={8} fill={SKIN.lit} opacity={0.6 * k} />
          {[0, 8].map((d, i) => <ellipse key={i} cx={lerp(746, 686, pp) + d} cy={1572} rx={5} ry={14} fill="none" stroke={i ? '#b8202a' : '#d9b45a'} strokeWidth={3.5} opacity={0.85} />)}
        </g>
      } />
    </g>
  );
};

// ---------- JS1: the eyes ----------
// Munni asleep on her back, razai pulled up to her nose; only the eyes and brow in the moving lantern light.
// lx = where the lantern is (x, it is being carried across the room); look -1..1 = where the eyes point;
// open 0..1 extra lid opening (the snap).
export const Eyes2: React.FC<{ t: number; lx: number; look: number; open?: number; z?: number }> = ({ t, lx, look, open = 0, z = 1 }) => {
  const near = clamp01(1 - Math.abs(lx - 540) / 1100);
  const k = (0.4 + 0.35 * near) * (0.92 + 0.08 * nz('ey2', t * 7));
  const side = lx < 540 ? 0 : 1;
  const op = 0.7 + 0.3 * ease(clamp01(open));
  const eye = (cx: number, key: number) => {
    const w = 60, hu = 26 * op, hl = 15 * op, cy = 1010;
    const lid = `M ${cx - w} ${cy} C ${cx - w * 0.5} ${cy - hu} ${cx + w * 0.5} ${cy - hu} ${cx + w} ${cy} C ${cx + w * 0.5} ${cy + hl} ${cx - w * 0.5} ${cy + hl} ${cx - w} ${cy} Z`;
    const ix = cx + look * 30, iy = cy - 2;
    const lightDir = lx < cx ? -1 : 1;
    return (
      <g key={key}>
        <defs><clipPath id={`ey2c${key}`}><path d={lid} /></clipPath></defs>
        <path d={lid} fill={mixHex('#120c08', '#5e4e3c', k)} />
        <g clipPath={`url(#ey2c${key})`}>
          <circle cx={ix} cy={iy} r={26} fill="#160a04" />
          <circle cx={ix} cy={iy} r={12} fill="#030100" />
          <circle cx={ix + lightDir * 9} cy={iy - 8} r={4.5 + 2.5 * open} fill="#fff4d6" opacity={0.65 + 0.35 * k} />
          <path d={`M ${cx - w} ${cy - 4} C ${cx - w * 0.5} ${cy - hu - 4} ${cx + w * 0.5} ${cy - hu - 4} ${cx + w} ${cy - 4}`} stroke="#000" strokeOpacity={0.6} strokeWidth={12} fill="none" />
        </g>
        <path d={`M ${cx - w - 4} ${cy + 1} C ${cx - w * 0.5} ${cy - hu - 3} ${cx + w * 0.5} ${cy - hu - 3} ${cx + w + 4} ${cy + 1}`} stroke="#080302" strokeWidth={6} fill="none" />
        <path d={`M ${cx - w + 4} ${cy - hu - 24} Q ${cx} ${cy - hu - 38} ${cx + w - 4} ${cy - hu - 20}`} stroke={HAIR} strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.85} />
      </g>
    );
  };
  return (
    <g transform={`translate(540 1010) scale(${z * 1.5}) translate(-540 -1010)`}>
      <defs>
        <linearGradient id="ey2lit" x1={side ? '1' : '0'} y1="0" x2={side ? '0' : '1'} y2="0">
          <stop offset="0%" stopColor={SKIN.lit} stopOpacity={0.5 * k} />
          <stop offset="40%" stopColor={SKIN.lit} stopOpacity={0.08 * k} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.6} />
        </linearGradient>
        <filter id="ey2soft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="22" /></filter>
        <radialGradient id="ey2v" cx={540} cy={1000} r={470} gradientUnits="userSpaceOnUse"><stop offset="25%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.97} /></radialGradient>
        <radialGradient id="ey2glow" cx={Math.max(-200, Math.min(1280, lx))} cy={1100} r={700} gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor={AMBER} stopOpacity={0.14 * k} /><stop offset="100%" stopColor={AMBER} stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#030101" />
      {/* Hair spread on the pillow, the face in near-dark, hair strands across the brow; razai up to her nose. */}
      <rect x={-400} y={700} width={1880} height={700} fill={SKIN.dark} />
      <rect x={-400} y={700} width={1880} height={700} fill="url(#ey2lit)" />
      <ellipse cx={540} cy={790} rx={700} ry={150} fill={HAIR} filter="url(#ey2soft)" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${360 + i * 150} 820 C ${380 + i * 140} 870 ${390 + i * 140} 900 ${400 + i * 132} ${928 + (i % 2) * 10}`} stroke={HAIR} strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.8} />)}
      {eye(430, 0)}
      {eye(650, 1)}
      <path d="M 540 1000 C 534 1060 530 1110 540 1150" stroke="#0a0503" strokeWidth={5} fill="none" opacity={0.5} />
      <Cloth2 id="ey2r" pal={RAZAI.mustard} k={k * 0.7} dir={side ? -1 : 1} />
      <path d="M -100 1170 C 200 1120 400 1110 540 1120 C 700 1110 900 1120 1180 1180 L 1180 2400 L -100 2400 Z" fill="url(#p2c-ey2r)" />
      <path d="M -100 1170 C 200 1120 400 1110 540 1120 C 700 1110 900 1120 1180 1180 L 1180 2400 L -100 2400 Z" fill="url(#p2g-ey2r)" />
      <path d="M -100 1170 C 200 1120 400 1110 540 1120 C 700 1110 900 1120 1180 1180 L 1180 2400 L -100 2400 Z" fill="#000" opacity={0.35} />
      <path d="M -100 1170 C 200 1120 400 1110 540 1120 C 700 1110 900 1120 1180 1180" stroke={RAZAI.mustard.edge} strokeWidth={14} fill="none" opacity={0.6} />
      <path d="M -100 1170 C 200 1120 400 1110 540 1120 C 700 1110 900 1120 1180 1180" stroke={AMBER} strokeOpacity={0.4 * k} strokeWidth={3} fill="none" transform="translate(0 -7)" />
      <rect x={-400} y={-400} width={1880} height={2720} fill="url(#ey2glow)" />
      <rect x={-400} y={-400} width={1880} height={2720} fill="url(#ey2v)" />
    </g>
  );
};


// ---------- The night room (P2 layout of bm-p1's NightWall7) ----------
// The small shadow (asli Munni) can walk, reach, sit curled by Deepu's shadow, and be dragged; the long odhni
// shadow (hunter) can stand in the corner, reach, and drag. deepuArm 0..1 = Deepu's shadow arm (and his real
// arm) pulled toward the wall, to armTo. flick 0..1 = the lowered wick: the light trembles, the shadows shake.
const NSH2 = { dadi: 160, maa: 362, deepu: 497, chacha: 724, chachi: 832 };
const DEEPU_SHOULDER: [number, number] = [556, 1062];
export const KID2_SIT_X = 612;

type Kid2 = { x: number; op?: number; walk?: number; ph?: number; lean?: number; reachTo?: [number, number] | null; reach?: number; heldTo?: [number, number] | null; held?: number; sit?: number };
type Hunter2 = { x: number; op: number; arm?: number; ax?: number; ay?: number };

// A small girl's shadow standing (frock, plait), feet at (x, BASE). ~400 tall at s = 1. Arms: A reaches to
// reachTo, B is held up toward heldTo (by the hunter's grip). World coordinates for the targets.
const KidFig2: React.FC<Kid2 & { s?: number }> = ({ x, s = 1, walk = 0, ph = 0, lean = 0, reachTo = null, reach = 0, heldTo = null, held = 0, sit = 0 }) => {
  if (sit > 0.5) {
    // Curled up, sitting against her brother's shadow: knees up, head down.
    return (
      <g transform={`translate(${x} ${BASE}) scale(${s})`}>
        <path d="M -70 0 C -80 -60 -66 -120 -40 -150 C -30 -162 -18 -168 -10 -170 C -24 -182 -30 -198 -28 -214 C -24 -240 -6 -250 10 -248 C 30 -246 42 -228 40 -208 C 38 -192 30 -182 20 -176 C 46 -166 66 -140 74 -100 C 84 -60 80 -20 76 0 Z" fill={SH} />
        <path d="M -14 -236 C -40 -220 -52 -190 -56 -150" stroke={SH} strokeWidth={10} strokeLinecap="round" fill="none" />
      </g>
    );
  }
  const sw = Math.sin(ph) * 18 * walk;
  const shL: [number, number] = [x - 28 * s, BASE - 318 * s], shR: [number, number] = [x + 28 * s, BASE - 318 * s];
  const arm = (sh: [number, number], to: [number, number] | null, amt: number, side: number, key: number) => {
    const a = ease(clamp01(amt));
    const rest: [number, number] = [sh[0] + side * 22 * s + sw * side * 0.6, sh[1] + 150 * s];
    const h: [number, number] = to ? [lerp(rest[0], to[0], a), lerp(rest[1], to[1], a)] : rest;
    const e: [number, number] = [(sh[0] + h[0]) / 2 + side * 14 * s, (sh[1] + h[1]) / 2 + 10 * s * (1 - a)];
    return (
      <g key={key}>
        <path d={`M ${sh[0]} ${sh[1]} Q ${e[0]} ${e[1]} ${h[0]} ${h[1]}`} stroke={SH} strokeWidth={22 * s} strokeLinecap="round" fill="none" />
        <ellipse cx={h[0]} cy={h[1]} rx={17 * s} ry={20 * s} fill={SH} />
        {[-1, 0, 1].map((f) => <path key={f} d={`M ${h[0]} ${h[1]} l ${(f * 10 + (to ? (to[0] - sh[0]) * 0.04 : 0)) * s} ${(to && to[1] < sh[1] ? -30 : 26) * s}`} stroke={SH} strokeWidth={8 * s} strokeLinecap="round" />)}
      </g>
    );
  };
  return (
    <g>
      <g transform={`rotate(${lean} ${x} ${BASE})`}>
        <g transform={`translate(${x} ${BASE}) scale(${s})`}>
          {/* Legs, then the frock, the body, the head, the plait swinging. */}
          <path d={`M -12 -120 L ${-12 + sw} 0`} stroke={SH} strokeWidth={22} strokeLinecap="round" />
          <path d={`M 12 -120 L ${12 - sw} 0`} stroke={SH} strokeWidth={22} strokeLinecap="round" />
          <path d="M -30 -320 C -40 -260 -66 -180 -82 -110 L 82 -110 C 66 -180 40 -260 30 -320 Z" fill={SH} />
          <circle cx={0} cy={-366} r={42} fill={SH} />
          <path d={`M 26 -380 C 52 -340 ${58 + sw * 0.5} -300 ${54 + sw} -250`} stroke={SH} strokeWidth={14} strokeLinecap="round" fill="none" />
          <circle cx={54 + sw} cy={-246} r={9} fill={SH} />
        </g>
        {arm(shL, reachTo, reach, -1, 0)}
        {arm(shR, heldTo, held, 1, 1)}
      </g>
    </g>
  );
};

// The hunter: Badki's silhouette (odhni, long plait), but long and thin, and its edges shaking with the flame.
const HunterShade2: React.FC<{ t: number; id: string; h: Hunter2 }> = ({ t, id, h }) => {
  const seed = Math.floor(t * 14);
  const jit = nz(`hn${id}`, t * 9) * 6;
  const SX = 0.82, SY = 1.28 + nz(`hs${id}`, t * 7) * 0.03;
  // Badki7 takes its arm target in wall coordinates; undo the stretch so the hand lands on (ax, ay).
  const ax = h.x + ((h.ax ?? h.x - 300) - h.x - jit) / SX, ay = BASE + ((h.ay ?? 1000) - BASE) / SY;
  return (
    <g opacity={h.op}>
      <defs>
        <filter id={`hunt-${id}`} x="-30%" y="-10%" width="160%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.045" numOctaves={2} seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={11} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter={`url(#hunt-${id})`} transform={`translate(${h.x + jit} ${BASE}) scale(${SX} ${SY}) translate(${-h.x} ${-BASE})`}>
        <Badki7 x={h.x} s={0.95} arm={h.arm ?? 0} ax={ax} ay={ay} />
      </g>
    </g>
  );
};

export const MidWall2: React.FC<{
  t: number; id: string; lit: number; flick?: number; z?: number; fx?: number; fy?: number;
  deepu?: boolean; munni?: boolean; dadiShade?: boolean; kid?: Kid2 | null; hunter?: Hunter2 | null;
  deepuArm?: number; armTo?: [number, number]; swing?: number; soot?: number; sleepDroop?: number;
}> = ({ t, id, lit, flick = 0, z = 1, fx = 540, fy = 1100, deepu = true, munni = true, dadiShade = true, kid = null, hunter = null, deepuArm = 0, armTo = [700, 1000], swing = 0, soot = 0, sleepDroop = 0 }) => {
  const fl = flick * (0.55 * nz(`${id}fk`, t * 11) + 0.3 * nz(`${id}fk2`, t * 23));
  const k = clamp01(lit * (0.9 + 0.1 * nz(`${id}lt`, t * 7)) * (1 + fl));
  const lx = LN7.x + Math.sin((swing * Math.PI) / 180) * 50;
  const da = ease(clamp01(deepuArm));
  const handRest: [number, number] = [592, 1286];
  const hand: [number, number] = [lerp(handRest[0], armTo[0], da), lerp(handRest[1], armTo[1], da)];
  const elbow: [number, number] = [lerp(580, (DEEPU_SHOULDER[0] + hand[0]) / 2, da), lerp(1170, (DEEPU_SHOULDER[1] + hand[1]) / 2 + 20, da)];
  const shk = 1 + flick * 2.2;
  const shift = -Math.sin((swing * Math.PI) / 180) * 70; // the lantern rocks: every shadow swings the other way
  const sx = (x: number) => x + shift;
  // Deepu's real arm: resting on the floor at his side, or yanked back toward the wall.
  const rs: [number, number] = [470 + 70 * 0.62, 1478 - 190 * 0.62];
  const rh: [number, number] = [lerp(560, 600, da), lerp(1468, 1210, da)];
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(${-fx} ${-fy})`}>
      <Room t={t} id={id} light={{ x: lx, y: LN7.y, k }} wall={
        <g>
          <ellipse cx={lx + 6} cy={1140} rx={70} ry={110} fill="url(#glow7)" opacity={0.45 * k} />
          {dadiShade && <Shade7 kind="dadi" x={sx(NSH2.dadi)} s={0.98} sy={1.6} t={t} i={0} droop={1} flick={shk} />}
          <Shade7 kind="lie" x={sx(NSH2.maa)} s={0.9} sy={2.4} t={t} i={1} flick={shk} />
          {deepu && <g>
            <Shade7 kind="bare" x={sx(NSH2.deepu)} s={0.7} sy={1.95} t={t} i={2} flick={shk} />
            <path d={`M ${DEEPU_SHOULDER[0]} ${DEEPU_SHOULDER[1]} Q ${elbow[0]} ${elbow[1]} ${hand[0]} ${hand[1]}`} stroke={SH} strokeWidth={36} strokeLinecap="round" fill="none" />
            <ellipse cx={hand[0]} cy={hand[1]} rx={26} ry={30} fill={SH} />
          </g>}
          <Shade7 kind="lie" x={sx(NSH2.chacha)} s={0.85} sy={2.3} t={t} i={4} flick={shk} />
          <Shade7 kind="lie" x={sx(NSH2.chachi)} s={0.78} sy={2.3} t={t} i={5} flip flick={shk} />
          {kid && (kid.op ?? 1) > 0 && <g opacity={kid.op ?? 1}><KidFig2 {...kid} s={0.7} /></g>}
          {hunter && hunter.op > 0 && <HunterShade2 t={t} id={id} h={hunter} />}
        </g>
      } front={
        <g>
          {soot > 0 && <text x={250} y={930} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={64} fill="#8a6a4a" opacity={soot * k * 0.8}>भैया बु</text>}
          <ellipse cx={880} cy={1880} rx={96} ry={28} fill="#100a07" />
          {[[858, 1872], [900, 1876]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="#ff6a2a" opacity={0.5 + 0.25 * nz(`em${i}`, t * 2, i)} />)}
          <Lie7 id={`${id}maa`} x={345} y={1478} s={0.42} t={t} k={k * 0.9} pal={RAZAI.indigo} phase={0.3} />
          <Lie7 id={`${id}chacha`} x={716} y={1482} s={0.42} t={t} k={k * 0.7} pal={RAZAI7.kambal} phase={2.0} />
          <Lie7 id={`${id}chachi`} x={834} y={1502} s={0.4} t={t} k={k * 0.65} pal={RAZAI.maroon} flip phase={2.7} />
          {munni && <Lie7 id={`${id}munni`} x={600} y={1496} s={0.34} t={t} k={k * 0.8} pal={RAZAI.mustard} flip phase={1.1} />}
          {deepu && <g>
            <Sitter7 id={`${id}deepu`} x={470} y={1478} s={0.62} t={t} k={k * 0.9} look="bare" pal={RAZAI.rust} phase={0.6} handOut lean={sleepDroop * 6} />
            {(() => {
              // His real arm: upper arm in the rust shawl, a lit forearm, the hand (resting → yanked up at the wall).
              const el: [number, number] = [lerp(rs[0] + 24, rs[0] + 56, da), lerp(rs[1] + 62, rs[1] - 30, da)];
              return (
                <g>
                  <Cloth2 id={`${id}da`} pal={RAZAI.rust} k={k} />
                  <path d={`M ${rs[0]} ${rs[1]} L ${el[0]} ${el[1]}`} stroke={`url(#p2c-${id}da)`} strokeWidth={30} strokeLinecap="round" />
                  <path d={`M ${rs[0] - 12} ${rs[1]} L ${el[0] - 12} ${el[1]}`} stroke={AMBER} strokeOpacity={0.4 * k} strokeWidth={3} />
                  <Forearm2 E={el} W={rh} we={12} ww={9} k={k} />
                  <ellipse cx={rh[0]} cy={rh[1]} rx={15} ry={12} fill={SKIN.mid} />
                  <ellipse cx={rh[0] - 6} cy={rh[1] - 3} rx={8} ry={6} fill={SKIN.lit} opacity={0.7 * k} />
                </g>
              );
            })()}
          </g>}
          <Dadi7 id={`${id}dadi`} x={172} y={1446} s={0.5} t={t} k={k} droop={1} />
          <g transform={`rotate(${swing} ${LN7.x} ${LN7.y - 110})`}>
            <Lantern x={LN7.x} y={LN7.y} s={0.55} t={t} id={`${id}L`} lit={k} glow={0.5} />
          </g>
        </g>
      } />
    </g>
  );
};

// ---------- Khaali Munni sniffing Maa's hair ----------
export const Sniff2: React.FC<{ t: number; bend: number; sniff?: number; z?: number; fx?: number; fy?: number }> = ({ t, bend, sniff = 0, z = 1, fx = 540, fy = 1100 }) => {
  const k = 0.62 * (0.9 + 0.1 * nz('sn2', t * 6));
  const b = ease(clamp01(bend));
  const bob = sniff > 0 ? Math.max(0, Math.sin(t * 16)) * 2.5 * sniff : 0;
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(${-fx} ${-fy})`}>
      <Room t={t} id="sn2" light={{ x: 140, y: 1480, k }} door={false} wall={
        // Maa's shadow lies on the wall. The girl bent over her throws nothing.
        <Shade7 kind="lie" x={600} s={1.6} sy={2.4} t={t} i={51} />
      } front={
        <g>
          <Lantern x={150} y={1560} s={0.6} t={t} id="sn2L" lit={k} glow={0.45} />
          <Lie7 id="sn2maa" x={520} y={1640} s={1.05} t={t} k={k} pal={RAZAI.indigo} phase={0.3} />
          <Sitter7 id="sn2k" x={846} y={1830} s={1.05} t={t} k={k * 0.9} look="kid" pal={RAZAI.mustard} eyes={1.4} phase={2.3} lean={-(2 + 24 * b) - bob} rise={1} />
        </g>
      } />
    </g>
  );
};

// ---------- The soot above the lantern ----------
// smudge 0..1 = the small shadow's finger writing (soft, smeared); nail 0..1 = one sharp nail scratching "भैया"
// crisp (JS2); bu 0..1 = "बु" after it (it stays unfinished); jha 0..1 = new strokes in the dark (cliffhanger),
// they stop mid-letter; face 0..1 = Deepu's lit profile leaning in from the right; kidHand 0..1 = the small
// shadow hand on the soot; glow = the lantern below; dust = soot flakes falling after the scratch (seconds).
const SOOT_TXT = { x: 640, y: 1000, size: 230 };
export const Soot2: React.FC<{
  t: number; z?: number; fx?: number; fy?: number; glow?: number; smudge?: number; nail?: number; bu?: number; jha?: number; face?: number;
  kidHand?: number; dust?: number;
}> = ({ t, z = 1, fx = 540, fy = 980, glow = 1, smudge = 0, nail = 0, bu = 0, jha = 0, face = 0, kidHand = 0, dust = -1 }) => {
  const k = glow * (0.88 + 0.12 * nz('st2', t * 7));
  const sm = clamp01(smudge), nl = clamp01(nail), b = clamp01(bu), j = clamp01(jha), fc = ease(clamp01(face));
  const x0 = 210, w1 = 450; // "भैया" spans about x0 .. x0 + w1
  const handX = x0 + w1 * Math.max(sm, nl) + 20, handY = 900 + Math.sin(t * 9) * 30;
  return (
    <g transform={`translate(540 1000) scale(${z}) translate(${-fx} ${-fy})`}>
      <defs>
        <radialGradient id="st2g" cx={540} cy={1900} r={1300} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8a5a2c" /><stop offset="40%" stopColor="#3a2414" /><stop offset="100%" stopColor="#0a0605" />
        </radialGradient>
        <linearGradient id="st2s" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#020101" stopOpacity={0.97} /><stop offset="55%" stopColor="#060403" stopOpacity={0.9} /><stop offset="100%" stopColor="#060403" stopOpacity={0} />
        </linearGradient>
        <filter id="st2rough" x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves={2} seed={7} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={7} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="st2smear" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="st2edge" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="34" /></filter>
        <clipPath id="st2c1"><rect x={x0 - 30} y={600} width={(w1 + 40) * Math.max(sm, 0)} height={600} /></clipPath>
        <clipPath id="st2c2"><rect x={x0 - 30} y={600} width={(w1 + 40) * nl} height={600} /></clipPath>
        <clipPath id="st2c3"><rect x={SOOT_TXT.x + 20} y={600} width={150 * b} height={600} /></clipPath>
        <clipPath id="st2c4"><rect x={SOOT_TXT.x + 190} y={600} width={170 * j} height={600} /></clipPath>
        <linearGradient id="st2face" x1="0" y1="1" x2="0.5" y2="0"><stop offset="0%" stopColor={SKIN.lit} /><stop offset="35%" stopColor={SKIN.mid} /><stop offset="75%" stopColor={SKIN.dark} /><stop offset="100%" stopColor="#0c0604" /></linearGradient>
      </defs>
      <rect x={-500} y={-300} width={2080} height={2600} fill="#070504" />
      <rect x={-500} y={-300} width={2080} height={2600} fill="url(#st2g)" opacity={k} />
      {/* Plaster smears, then the soot: black, thick, feathered at the edges. */}
      <g opacity={0.2 * k}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${-40 + i * 200} ${1300 + (i % 2) * 120} q 120 -70 240 0`} stroke="#2a1c12" strokeWidth={18} fill="none" />)}</g>
      {/* The soot: a black plume rising from the lantern, widening and fading up the wall, a few darker streaks. */}
      <g filter="url(#st2edge)">
        <path d="M 470 1900 C 420 1560 220 1180 190 460 L 900 460 C 880 1180 680 1560 630 1900 Z" fill="url(#st2s)" />
        {[300, 420, 560, 700].map((x, i) => <path key={i} d={`M ${540 + (x - 540) * 0.2} 1800 C ${x} 1400 ${x + (i % 2 ? 30 : -30)} 900 ${x + (i - 1.5) * 40} 500`} stroke="#000" strokeWidth={60} strokeOpacity={0.5} fill="none" />)}
      </g>
      {/* The lantern's chimney at the bottom of frame, glowing. */}
      <g transform="translate(540 2090) scale(1.5)"><path d="M -46 -150 L 46 -150 L 52 -126 L -52 -126 Z" fill="#3a322a" /><path d="M -40 -150 Q 0 -230 40 -150" stroke="#2a2420" strokeWidth={6} fill="none" /><ellipse cx={0} cy={-112} rx={44} ry={16} fill="#ffd68a" opacity={0.35 * k} /></g>
      {/* Letters: scraped through the soot to the plaster underneath. */}
      {sm > 0 && <g clipPath="url(#st2c1)" opacity={(1 - nl) * 0.75}>
        <text x={SOOT_TXT.x} y={SOOT_TXT.y} textAnchor="end" fontFamily="Kalam" fontWeight={700} fontSize={SOOT_TXT.size} fill="#6a5038" filter="url(#st2smear)" opacity={0.75 * k + 0.1}>भैया</text>
      </g>}
      {nl > 0 && <g clipPath="url(#st2c2)" filter="url(#st2rough)">
        <text x={SOOT_TXT.x} y={SOOT_TXT.y} textAnchor="end" fontFamily="Kalam" fontWeight={700} fontSize={SOOT_TXT.size} fill="#a07c58" opacity={0.6 * k + 0.25}>भैया</text>
        <text x={SOOT_TXT.x} y={SOOT_TXT.y} textAnchor="end" fontFamily="Kalam" fontWeight={700} fontSize={SOOT_TXT.size} fill="none" stroke="#f0d4a8" strokeWidth={2} opacity={0.55 * k + 0.2}>भैया</text>
      </g>}
      {b > 0 && <g clipPath="url(#st2c3)" filter="url(#st2rough)">
        <text x={SOOT_TXT.x + 30} y={SOOT_TXT.y} textAnchor="start" fontFamily="Kalam" fontWeight={700} fontSize={SOOT_TXT.size} fill="#a07c58" opacity={0.6 * k + 0.25}>बु</text>
      </g>}
      {j > 0 && <g clipPath="url(#st2c4)" filter="url(#st2rough)">
        {/* Not a readable letter: a top stroke and the start of a down-stroke, then it stops (the misdirect "बुला" must hold). */}
        <path d={`M ${SOOT_TXT.x + 192} 858 C ${SOOT_TXT.x + 240} 852 ${SOOT_TXT.x + 300} 860 ${SOOT_TXT.x + 352} 855 M ${SOOT_TXT.x + 262} 860 C ${SOOT_TXT.x + 256} 900 ${SOOT_TXT.x + 250} 930 ${SOOT_TXT.x + 236} 962`} stroke="#8a6a4a" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.45 * k + 0.12} />
      </g>}
      {/* Soot flakes falling from the fresh scratch. */}
      {dust >= 0 && dust < 2.5 && Array.from({ length: 34 }).map((_, i) => {
        const x = x0 + ((i * 137) % w1), y0 = 820 + ((i * 71) % 200), v = 160 + (i % 5) * 70;
        return <circle key={i} cx={x + Math.sin(dust * 3 + i) * 8} cy={y0 + dust * v + dust * dust * 120} r={2 + (i % 3)} fill={i % 3 ? '#1a1410' : '#6a5a48'} opacity={Math.max(0, 0.9 - dust * 0.35)} />;
      })}
      {/* The small shadow's hand on the soot (black on black, just its edge catches the glow). */}
      {kidHand > 0 && <g opacity={kidHand} transform={`translate(${handX} ${handY}) rotate(-25) scale(1.2)`}>
        <path d="M 0 0 L 80 260" stroke="#000" strokeWidth={46} strokeLinecap="round" />
        <Hand2 fill="#000" kid />
      </g>}
      {/* Deepu leaning in to read, his profile lit from the lantern below. */}
      {fc > 0 && <g transform={`translate(${(1 - fc) * 420} ${(1 - fc) * 60})`}>
        <path d="M 1300 520 C 1100 480 940 560 880 680 C 860 720 858 760 862 800 C 846 830 830 860 814 892 C 806 906 812 916 830 920 C 828 934 826 946 834 956 C 828 968 832 982 846 990 C 842 1010 852 1030 872 1040 C 900 1056 940 1060 980 1050 L 1000 1200 L 1300 1240 Z" fill="url(#st2face)" opacity={0.9} />
        <path d="M 862 800 C 846 830 830 860 814 892 C 806 906 812 916 830 920 C 828 934 826 946 834 956 C 828 968 832 982 846 990 C 842 1010 852 1030 872 1040" stroke={AMBER} strokeOpacity={0.5 * k} strokeWidth={4} fill="none" />
        <path d="M 1300 520 C 1100 480 940 560 880 680 C 880 700 900 720 940 720 C 1000 640 1120 600 1300 610 Z" fill={HAIR} />
        <path d="M 872 806 Q 890 798 908 806" stroke="#120805" strokeWidth={5} fill="none" />
        <circle cx={884} cy={822} r={3.5} fill={SKIN.hi} opacity={0.9 * k} />
      </g>}
    </g>
  );
};

// ---------- The wick turned down ----------
// flame 0..1 = flame size; tremble 0..1 = how much it shakes; turn = knob angle (deg).
export const Wick2: React.FC<{ t: number; flame: number; tremble: number; turn: number; z?: number }> = ({ t, flame, tremble, turn, z = 1 }) => {
  const f = clamp01(flame);
  const sk = tremble * (nz('wk2a', t * 13) * 14 + nz('wk2b', t * 29) * 6);
  const fh = 70 + 120 * f, fw = 18 + 20 * f;
  const k = 0.35 + 0.65 * f + tremble * 0.12 * nz('wk2c', t * 17);
  const CX = 540, CY = 1180;
  return (
    <g transform={`translate(540 1150) scale(${z}) translate(-540 -1150)`}>
      <defs>
        <radialGradient id="wk2g" cx={CX} cy={CY} r={780} gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor={AMBER} stopOpacity={0.5} /><stop offset="35%" stopColor="#6a3a14" stopOpacity={0.28} /><stop offset="100%" stopColor="#000" stopOpacity={0} /></radialGradient>
        <radialGradient id="wk2glass" cx="45%" cy="45%" r="60%"><stop offset="0%" stopColor="#ffd890" stopOpacity={0.35} /><stop offset="70%" stopColor="#5a3a1a" stopOpacity={0.22} /><stop offset="100%" stopColor="#1a1008" stopOpacity={0.5} /></radialGradient>
        <linearGradient id="wk2tin" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#2a221a" /><stop offset="30%" stopColor="#7a6448" /><stop offset="60%" stopColor="#3a3026" /><stop offset="100%" stopColor="#120e0a" /></linearGradient>
        <linearGradient id="wk2s" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stopColor={SKIN.lit} /><stop offset="60%" stopColor={SKIN.mid} /><stop offset="100%" stopColor={SKIN.dark} /></linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#050302" />
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#wk2g)" opacity={k} />
      {/* Bail and cap. */}
      <path d={`M ${CX - 170} ${CY - 330} Q ${CX} ${CY - 620} ${CX + 170} ${CY - 330}`} stroke="#3a3026" strokeWidth={14} fill="none" />
      <rect x={CX - 190} y={CY - 360} width={380} height={70} rx={20} fill="url(#wk2tin)" />
      {/* Glass globe, the wire guards, the flame. */}
      <ellipse cx={CX} cy={CY - 20} rx={210} ry={290} fill="url(#wk2glass)" opacity={0.4 + 0.6 * k} />
      <ellipse cx={CX - 80} cy={CY - 120} rx={26} ry={140} fill="#fff4d8" opacity={0.12 * k} />
      <g transform={`translate(${CX} ${CY + 120}) skewX(${sk})`}>
        <path d={`M 0 0 C ${-fw} ${-fh * 0.3} ${-fw * 0.7} ${-fh * 0.7} 0 ${-fh} C ${fw * 0.7} ${-fh * 0.7} ${fw} ${-fh * 0.3} 0 0 Z`} fill="#ffc96a" opacity={0.85} />
        <path d={`M 0 -4 C ${-fw * 0.45} ${-fh * 0.25} ${-fw * 0.3} ${-fh * 0.55} 0 ${-fh * 0.7} C ${fw * 0.3} ${-fh * 0.55} ${fw * 0.45} ${-fh * 0.25} 0 -4 Z`} fill="#fff4d6" opacity={0.9} />
        <ellipse cx={0} cy={2} rx={fw * 0.6} ry={6} fill="#3a6aff" opacity={0.35} />
      </g>
      {[-1, 1].map((sd) => <path key={sd} d={`M ${CX + sd * 225} ${CY - 290} V ${CY + 230}`} stroke="#3a3026" strokeWidth={14} />)}
      {[-1, 1].map((sd) => <path key={`w${sd}`} d={`M ${CX + sd * 120} ${CY - 290} C ${CX + sd * 200} ${CY - 100} ${CX + sd * 200} ${CY + 100} ${CX + sd * 120} ${CY + 230}`} stroke="#2a221a" strokeWidth={8} fill="none" />)}
      {/* Tank, and the wick knob with Deepu's fingers on it. */}
      <path d={`M ${CX - 250} ${CY + 230} H ${CX + 250} L ${CX + 210} ${CY + 420} H ${CX - 210} Z`} fill="url(#wk2tin)" />
      <ellipse cx={CX} cy={CY + 230} rx={250} ry={40} fill="#4a3e30" />
      <path d={`M ${CX - 250} ${CY + 232} H ${CX + 250}`} stroke={AMBER} strokeOpacity={0.5 * k} strokeWidth={4} />
      <g transform={`translate(${CX + 280} ${CY + 300}) rotate(${turn})`}>
        <circle cx={0} cy={0} r={46} fill="#5a4a36" stroke="#2a1e14" strokeWidth={6} />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${Math.cos((i * Math.PI) / 5) * 40} ${Math.sin((i * Math.PI) / 5) * 40} L ${Math.cos((i * Math.PI) / 5) * 50} ${Math.sin((i * Math.PI) / 5) * 50}`} stroke="#2a1e14" strokeWidth={6} />)}
      </g>
      {/* Deepu's hand from the lower right: forearm, the back of the hand, thumb on top of the knob, index finger under it. */}
      <Forearm2 E={[CX + 700, CY + 900]} W={[CX + 430, CY + 470]} we={60} ww={46} k={k} side={1} />
      <ellipse cx={CX + 410} cy={CY + 420} rx={78} ry={60} transform={`rotate(-40 ${CX + 410} ${CY + 420})`} fill={SKIN.mid} />
      <path d={`M ${CX + 380} ${CY + 380} C ${CX + 350} ${CY + 330} ${CX + 320} ${CY + 280} ${CX + 286} ${CY + 262}`} stroke={SKIN.mid} strokeWidth={30} strokeLinecap="round" fill="none" />
      <path d={`M ${CX + 400} ${CY + 450} C ${CX + 370} ${CY + 420} ${CX + 340} ${CY + 370} ${CX + 300} ${CY + 344}`} stroke={SKIN.mid} strokeWidth={28} strokeLinecap="round" fill="none" />
      <path d={`M ${CX + 362} ${CY + 362} C ${CX + 336} ${CY + 318} ${CX + 312} ${CY + 280} ${CX + 286} ${CY + 250}`} stroke={SKIN.lit} strokeOpacity={0.75 * k} strokeWidth={5} strokeLinecap="round" fill="none" />
      <ellipse cx={CX + 290} cy={CY + 262} rx={12} ry={9} fill="#e0b890" opacity={0.6 * k} />
    </g>
  );
};

// ---------- JS3: the real arm yanked toward the wall, the elbow into the lantern ----------
// yank 0..1 = his hand pulled up to the clasped shadow hands on the wall; knock 0..1 = the lantern rocking.
export const Yank2: React.FC<{ t: number; yank: number; knock: number }> = ({ t, yank, knock }) => {
  const y = ease(clamp01(yank));
  const kn = clamp01(knock);
  const rock = kn > 0 ? Math.sin(kn * 18) * 26 * Math.exp(-kn * 2.5) : 0;
  const k = 0.72 + 0.1 * nz('yk2', t * 9) + (kn > 0 ? 0.25 * Math.abs(Math.sin(kn * 30)) * (1 - kn) : 0);
  const LX = 240, LY = 1660;
  const lx = LX + Math.sin((rock * Math.PI) / 180) * 160;
  const W: [number, number] = [lerp(720, 600, y), lerp(1500, 930, y)]; // wrist
  const E: [number, number] = [lerp(520, 330, y), lerp(1880, 1600, y)]; // elbow (it ends up against the lantern)
  const pull = 70 * y;
  return (
    <g>
      <defs>
        <radialGradient id="yk2w" cx={lx} cy={LY - 200} r={1500} gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#6a4422" /><stop offset="40%" stopColor="#2a1a0e" /><stop offset="100%" stopColor="#060404" /></radialGradient>
        <filter id="yk2b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      <rect width={1080} height={1920} fill="url(#yk2w)" opacity={k} />
      {/* On the wall: his big shadow hand, a small shadow hand clamped round its fingers, pulled away to the right;
          the long arm that drags her goes off into the dark. */}
      <g filter="url(#yk2b)" opacity={0.96} transform={`translate(${pull + (lx - LX) * -0.8} ${-pull * 0.3})`}>
        <path d="M 160 1260 L 520 760" stroke={SH} strokeWidth={110} strokeLinecap="round" />
        <g transform="translate(540 760) rotate(32) scale(2.1)"><Hand2 fill={SH} spread={0.9} /></g>
        <path d="M 820 520 C 900 470 1000 430 1160 400" stroke={SH} strokeWidth={34} strokeLinecap="round" fill="none" />
        <g transform="translate(800 540) rotate(-118) scale(1.15)"><Hand2 fill={SH} kid spread={0.2} /></g>
        <path d="M 1180 300 C 1080 330 1000 380 930 420" stroke={SH} strokeWidth={52} strokeLinecap="round" fill="none" />
        <ellipse cx={935} cy={425} rx={40} ry={30} fill={SH} />
      </g>
      {/* His real arm: the rust shawl to the elbow, a lit forearm, the hand straining open toward the wall. */}
      <Cloth2 id="yk2r" pal={RAZAI.rust} k={k} />
      <path d={`M ${E[0] - 300} ${E[1] + 520} L ${E[0]} ${E[1]}`} stroke={`url(#p2c-yk2r)`} strokeWidth={150} strokeLinecap="round" />
      <path d={`M ${E[0] - 300} ${E[1] + 520} L ${E[0]} ${E[1]}`} stroke={`url(#p2g-yk2r)`} strokeWidth={150} strokeLinecap="round" />
      <Forearm2 E={E} W={W} we={52} ww={36} k={k} />
      <g transform={`translate(${W[0]} ${W[1]}) rotate(${lerp(14, 36, y)}) scale(1.35)`}><Hand2 fill={SKIN.mid} rim={SKIN.lit} rimOp={0.85 * k} spread={1} /></g>
      {/* The lantern on the floor, rocking from the elbow's knock. */}
      <g transform={`rotate(${rock} ${LX} ${LY + 80})`}>
        <Lantern x={LX} y={LY} s={1.1} t={t} id="yk2L" lit={k} glow={0.5} />
      </g>
    </g>
  );
};


// ---------- In the dark: breath at the ear (no face) ----------
// puff 0..1 = a breath of cold vapour drifting across from the left edge; hair 0..1 = a few strands at the edge.
export const Breath2: React.FC<{ t: number; puff: number; hair?: number; ember?: number }> = ({ t, puff, hair = 1, ember = 0.3 }) => {
  const p = clamp01(puff);
  return (
    <g>
      <defs>
        <radialGradient id="br2p"><stop offset="0%" stopColor="#b8a890" stopOpacity={0.5} /><stop offset="100%" stopColor="#b8a890" stopOpacity={0} /></radialGradient>
        <filter id="br2b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
      </defs>
      <rect width={1080} height={1920} fill="#020101" />
      <ellipse cx={980} cy={1900} rx={260} ry={120} fill="#3a1606" opacity={ember} filter="url(#br2b)" />
      {p > 0 && p < 1 && <ellipse cx={60 + p * 520} cy={1010 - p * 60} rx={120 + p * 220} ry={60 + p * 90} fill="url(#br2p)" opacity={Math.sin(Math.PI * p) * 0.55} filter="url(#br2b)" />}
      <g opacity={hair * 0.6}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M ${-20 + i * 6} ${700 + i * 40} C ${40 + i * 10} ${860 + i * 20} ${20 + i * 12} ${1060 + i * 10} ${70 + i * 8 + nz(`hr${i}`, t * 0.6) * 10} ${1260 + i * 30}`} stroke="#1a120c" strokeWidth={5} fill="none" />
        ))}
        <path d="M -40 640 C 60 760 70 1000 40 1300 L -40 1300 Z" fill="#0c0806" />
        <path d="M 40 900 C 56 1000 58 1100 46 1200" stroke="#5a3a20" strokeOpacity={0.35} strokeWidth={3} fill="none" />
      </g>
    </g>
  );
};
