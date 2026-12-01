// Story 2 places: Jaipur's pink lane, the Bhaat haveli, its courtyard, Abhay's room (and its night-vision
// footage), the upstairs door, the stairwell, the old camera, the laptop, alta footprints.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';
import { Kathputli } from './kp-puppets';
import { ManFace } from './kp-people';

// Mixes two colours. Takes "#rrggbb" or the "rgb(r,g,b)" it returns, so mixes can be nested.
const rgbOf = (c: string) => {
  if (!c.startsWith('#')) return (c.match(/\d+/g) ?? []).slice(0, 3).map(Number);
  const h = c.length === 4 ? c.slice(1).split('').map((x) => x + x).join('') : c.slice(1);
  return [16, 8, 0].map((sh) => (parseInt(h, 16) >> sh) & 255);
};
const mixHex = (a: string, b: string, k: number) => {
  const pa = rgbOf(a), pb = rgbOf(b);
  const ch = (i: number) => Math.round(pa[i] * (1 - k) + pb[i] * k);
  return `rgb(${ch(0)},${ch(1)},${ch(2)})`;
};
const pts = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

// ---------- Alta footprints ----------

// One bare red (alta) footprint. rot = walking direction in degrees, 0 = toes up the screen.
// squash < 1 lays it flat on a floor seen at an angle.
export const AltaFoot: React.FC<{ x: number; y: number; rot: number; s?: number; left?: boolean; op?: number; squash?: number }> = ({ x, y, rot, s = 1, left = false, op = 1, squash = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(1 ${squash}) rotate(${rot}) scale(${left ? -s : s} ${s})`} opacity={op}>
    <path d="M -9 34 C -14 20 -12 2 -16 -14 C -18 -30 -6 -40 6 -38 C 18 -36 18 -20 14 -6 C 10 8 12 22 8 34 C 4 42 -6 42 -9 34 Z" fill="#a50d16" />
    <path d="M -6 30 C -9 18 -8 4 -10 -8" stroke="#e0303a" strokeWidth={2} fill="none" opacity={0.5} />
    {[[-12, -48, 5.5], [-2, -52, 5], [7, -50, 4.5], [14, -45, 4], [19, -38, 3.5]].map(([tx, ty, r], i) => <circle key={i} cx={tx} cy={ty} r={r} fill="#a50d16" />)}
  </g>
);

// Footprints spaced evenly along a polyline, alternating left/right. scaleAt(y) = perspective size.
export const footprintsAlong = (path: [number, number][], n: number, scaleAt: (y: number) => number) => {
  const seg = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  return Array.from({ length: n }).map((_, k) => {
    let d = ((k + 0.5) / n) * total, i = 0;
    while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
    const [x0, y0] = path[i], [x1, y1] = path[i + 1], f = d / seg[i];
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
    const x = x0 + dx * f, y = y0 + dy * f, s = scaleAt(y), side = k % 2 ? 1 : -1;
    return { x: x + (-dy / len) * side * 12 * s, y: y + (dx / len) * side * 12 * s, rot: (Math.atan2(dx, -dy) * 180) / Math.PI, s, left: side < 0 };
  });
};

// ---------- Jaipur at dusk ----------

// day 1 = Part 2's harsh morning sky over the same ridge.
const DuskSky: React.FC<{ h?: number; night?: number; day?: number }> = ({ h = 1000, night = 0, day = 0 }) => (
  <g>
    <defs>
      <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={mixHex(mixHex('#2a1b3d', '#05060c', night), '#5f9bd6', day)} />
        <stop offset="45%" stopColor={mixHex(mixHex('#7a3550', '#0b0d1a', night), '#8fbfe6', day)} />
        <stop offset="80%" stopColor={mixHex(mixHex('#d9744a', '#1a1626', night), '#d8e6ee', day)} />
        <stop offset="100%" stopColor={mixHex(mixHex('#f2b36b', '#2a2030', night), '#f2dcc4', day)} />
      </linearGradient>
    </defs>
    <rect width={1080} height={h} fill="url(#dusk)" />
    {/* Nahargarh ridge with the fort wall running along it. */}
    <path d={`M 0 ${h * 0.7} C 160 ${h * 0.6} 300 ${h * 0.64} 420 ${h * 0.58} C 560 ${h * 0.52} 700 ${h * 0.6} 860 ${h * 0.56} C 960 ${h * 0.54} 1040 ${h * 0.6} 1080 ${h * 0.62} L 1080 ${h} L 0 ${h} Z`} fill={mixHex('#2a1626', '#9a8a90', day)} opacity={0.9} />
    <path d={`M 360 ${h * 0.59} L 360 ${h * 0.56} L 380 ${h * 0.56} L 380 ${h * 0.585} L 520 ${h * 0.555} L 520 ${h * 0.53} L 545 ${h * 0.53} L 545 ${h * 0.555} L 700 ${h * 0.58}`} stroke="#1c0e1a" strokeWidth={8} fill="none" />
  </g>
);

const F = 760, HZ = 940, CAMY = 1.6;
const proj = (X: number, Y: number, Z: number): [number, number] => [540 + (F * X) / Z, HZ - (F * (Y - CAMY)) / Z];
const LANE = [
  { z0: 0, z1: 7, h: 10.5, c: '#d07a78' }, { z0: 7, z1: 12, h: 12.5, c: '#c86f72' }, { z0: 12, z1: 19, h: 9.8, c: '#d8867c' },
  { z0: 19, z1: 26, h: 13, c: '#c4706e' }, { z0: 26, z1: 34, h: 11, c: '#d47e78' }, { z0: 34, z1: 44, h: 12, c: '#cc7672' },
  { z0: 44, z1: 62, h: 10.5, c: '#d07a74' },
];

// Walking down a lane in the walled city at dusk: pink facades with arched shopfronts, wires overhead,
// kites, a temple spire at the end. walk = metres walked; watchers = people standing still in doorways.
export const JaipurLane: React.FC<{ t: number; walk: number; watchers?: number; day?: boolean }> = ({ t, walk, watchers = 0, day = false }) => {
  const near = 0.8, haze = day ? '#ecd6cc' : '#d98a72';
  const walls: React.ReactNode[] = [];
  const order = [...LANE.map((b, i) => ({ ...b, i, sd: -1 })), ...LANE.map((b, i) => ({ ...b, i, sd: 1, z0: b.z0 + 2.5, z1: b.z1 + 2.5, h: b.h + ((i * 7) % 3) - 1 }))]
    .sort((a, b) => b.z0 - a.z0);
  for (const b of order) {
    const z0 = Math.max(near, b.z0 - walk), z1 = b.z1 - walk, X = b.sd * 4;
    if (z1 <= near) continue;
    const fog = Math.min(0.75, z0 / 70), shade = b.sd < 0 ? '#5a2028' : '#f3a070';
    const base = mixHex(mixHex(day ? mixHex(b.c, '#ffd0c0', 0.18) : b.c, shade, b.sd < 0 ? 0.12 : 0.15), haze, fog);
    const k = `${b.sd}-${b.i}`;
    walls.push(<polygon key={`w${k}`} points={pts([proj(X, 0, z0), proj(X, b.h, z0), proj(X, b.h, z1), proj(X, 0, z1)])} fill={base} />);
    walls.push(<polygon key={`e${k}`} points={pts([proj(X, 0, Math.max(near, b.z1 - walk - 0.15)), proj(X, b.h + 0.4, Math.max(near, b.z1 - walk - 0.15)), proj(X, b.h + 0.4, z1), proj(X, 0, z1)])} fill="#00000040" />);
    // Arched shopfronts on the ground floor; some lit.
    for (let zc = b.z0 + 1.3, j = 0; zc < b.z1 - 0.9; zc += 2.4, j++) {
      const za = zc - walk;
      if (za - 0.8 <= 2.6) continue; // closer than this an arch fills the frame
      const arch: [number, number][] = [proj(X, 0, za - 0.8), proj(X, 1.9, za - 0.8)];
      for (let a = 0; a <= 8; a++) { const ang = (a / 8) * Math.PI; arch.push(proj(X, 1.9 + 0.8 * Math.sin(ang), za - 0.8 * Math.cos(ang))); }
      arch.push(proj(X, 0, za + 0.8));
      const lit = (b.i * 3 + j + (b.sd > 0 ? 1 : 0)) % 3 === 0;
      walls.push(<polygon key={`a${k}-${j}`} points={pts(arch)} fill={lit ? mixHex(day ? '#7a4a2a' : '#e9a050', haze, fog) : mixHex('#2a120c', haze, fog * 0.8)} />);
      for (const fl of [4.3, 7.5]) {
        if (fl + 1.6 > b.h) continue;
        const win: [number, number][] = [proj(X, fl, za - 0.45), proj(X, fl + 1.1, za - 0.45)];
        for (let a = 0; a <= 4; a++) { const ang = (a / 4) * Math.PI; win.push(proj(X, fl + 1.1 + 0.45 * Math.sin(ang), za - 0.45 * Math.cos(ang))); }
        win.push(proj(X, fl, za + 0.45));
        walls.push(<polygon key={`n${k}-${j}-${fl}`} points={pts(win)} fill={mixHex(lit && fl < 5 && !day ? '#c98a4a' : '#3a1814', haze, fog)} />);
      }
    }
    // Kangura battlements along the roofline.
    for (let z = b.z0, j = 0; z < b.z1; z += 0.8, j++) {
      const za = z - walk;
      if (za <= near) continue;
      walls.push(<polygon key={`k${k}-${j}`} points={pts([proj(X, b.h, za), proj(X, b.h + 0.45, za + 0.2), proj(X, b.h + 0.45, za + 0.6), proj(X, b.h, za + 0.8)])} fill={base} />);
    }
  }
  const road = [proj(-4, 0, near), proj(4, 0, near), proj(4, 0, 64 - walk), proj(-4, 0, 64 - walk)];
  return (
    <g>
      <defs>
        <linearGradient id="road" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={day ? '#4a3428' : '#160e0b'} />
          <stop offset="100%" stopColor={day ? '#c8a898' : '#6a443a'} />
        </linearGradient>
      </defs>
      <DuskSky h={1100} day={day ? 1 : 0} />
      {/* Temple spire at the end of the lane, with its flag. */}
      <g transform="translate(540 0)">
        <path d="M -70 900 C -66 800 -40 720 0 690 C 40 720 66 800 70 900 Z" fill="#3a1c22" />
        <circle cx={0} cy={682} r={9} fill="#3a1c22" />
        <line x1={0} y1={680} x2={0} y2={620} stroke="#3a1c22" strokeWidth={3} />
        <path d={`M 0 622 L ${34 + Math.sin(t * 4) * 4} 632 L 0 642 Z`} fill="#c8571b" />
      </g>
      <polygon points={pts(road)} fill="url(#road)" />
      {/* Worn paving and the open drains along both walls. */}
      {Array.from({ length: 40 }).map((_, i) => {
        const z = 1 + i * 1.5 - (walk % 1.5);
        if (z <= near) return null;
        const a = proj(-3.6, 0, z), b = proj(3.6, 0, z);
        return <line key={`pv${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#000" strokeWidth={Math.max(1, 30 / z)} opacity={0.18} />;
      })}
      {[-3.6, 3.6].map((X) => { const a = proj(X, 0, near + 0.2), b = proj(X, 0, 64 - walk); return <line key={`dr${X}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#0a0605" strokeWidth={18} opacity={0.5} />; })}
      {walls}
      {/* Wires sagging across the lane. */}
      {[9, 16, 23, 31, 40].map((z, i) => {
        const za = z - walk;
        if (za <= near + 0.4) return null;
        const a = proj(-4, 7.6 - (i % 2) * 0.6, za), b = proj(4, 7.2, za), c = proj(0, 6.2, za);
        return <path key={`wire${z}`} d={`M ${a[0]} ${a[1]} Q ${c[0]} ${c[1]} ${b[0]} ${b[1]}`} stroke="#1a0c0c" strokeWidth={Math.max(1, 10 / za)} fill="none" />;
      })}
      {/* Wall lamps (evening only). */}
      {!day && [6, 13, 20, 27, 34, 41].map((z, i) => {
        const za = z - walk;
        if (za <= near + 0.4) return null;
        const [x, y] = proj(i % 2 ? 3.9 : -3.9, 3.7, za), r = 260 / za;
        return (
          <g key={`lamp${z}`}>
            <circle cx={x} cy={y} r={r * 2.4} fill="#ffb060" opacity={0.12} />
            <circle cx={x} cy={y} r={r * 0.5} fill="#ffd9a0" />
          </g>
        );
      })}
      {/* People standing in doorways, not moving, looking at you. */}
      {watchers > 0 && [[-3.3, 18], [3.2, 27], [-3.4, 33]].map(([X, z], i) => {
        const za = z - walk;
        if (za <= near + 1) return null;
        const [x, y] = proj(X, 0, za), hpx = (F * 1.65) / za;
        return (
          <g key={`man${i}`} opacity={watchers * 0.85}>
            <rect x={x - hpx * 0.14} y={y - hpx * 0.82} width={hpx * 0.28} height={hpx * 0.82} rx={hpx * 0.08} fill="#120808" />
            <circle cx={x} cy={y - hpx * 0.9} r={hpx * 0.1} fill="#120808" />
          </g>
        );
      })}
      {/* Kites. */}
      {[[220, 300, 0], [820, 220, 1], [660, 420, 2]].map(([x, y, i]) => {
        const dx = noise2D(`kite${i}`, t * 0.3, 0) * 20, dy = noise2D(`kitey${i}`, 0, t * 0.3) * 14;
        return (
          <g key={`kite${i}`} transform={`translate(${x + dx} ${y + dy}) rotate(${noise2D(`kr${i}`, t * 0.5, 1) * 15})`}>
            <polygon points="0,-22 16,0 0,24 -16,0" fill={['#a3171c', '#d9a21b', '#1f3f8a'][i]} opacity={0.85} />
            <path d="M 0 24 Q 20 120 -10 400" stroke="#2a1a1a" strokeWidth={1} fill="none" opacity={0.5} />
          </g>
        );
      })}
    </g>
  );
};

// ---------- The haveli ----------

const JaaliDefs: React.FC<{ id: string; bg?: string; fg?: string }> = ({ id, bg = '#241010', fg = '#d78c7e' }) => (
  <pattern id={id} width={18} height={18} patternUnits="userSpaceOnUse">
    <rect width={18} height={18} fill={bg} />
    <path d="M 0 9 L 9 0 L 18 9 L 9 18 Z" fill="none" stroke={fg} strokeWidth={3} />
    <circle cx={9} cy={9} r={2} fill={fg} />
  </pattern>
);

// A projecting jharokha balcony: corbels, jaali screen, bangaldar curved roof.
const Jharokha: React.FC<{ cx: number; cy: number; w: number; h: number; wall: string; jaali: string; eyes?: number }> = ({ cx, cy, w, h, wall, jaali, eyes = 0 }) => {
  const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2;
  return (
    <g>
      <rect x={x0 - 10} y={y0 - 6} width={w + 20} height={h + 12} fill="#00000040" transform="translate(10 14)" />
      {[-0.35, 0, 0.35].map((f) => <path key={f} d={`M ${cx + f * w - 14} ${y1 + 18} L ${cx + f * w + 14} ${y1 + 18} L ${cx + f * w} ${y1 + 60} Z`} fill={wall} stroke="#00000055" strokeWidth={2} />)}
      <rect x={x0 - 16} y={y1} width={w + 32} height={20} fill={mixHex(wall, '#ffffff', 0.12)} />
      <rect x={x0} y={y0} width={w} height={h} fill={`url(#${jaali})`} />
      {eyes > 0 && (
        <g opacity={eyes}>
          <circle cx={cx - 12} cy={cy - 6} r={4} fill="#e8e0c8" /><circle cx={cx + 12} cy={cy - 6} r={4} fill="#e8e0c8" />
        </g>
      )}
      <rect x={x0 - 8} y={y0} width={10} height={h} fill={wall} />
      <rect x={x1 - 2} y={y0} width={10} height={h} fill={wall} />
      <path d={`M ${x0 - 22} ${y0 + 4} Q ${cx} ${y0 - 70} ${x1 + 22} ${y0 + 4} L ${x1 + 10} ${y0 + 16} Q ${cx} ${y0 - 46} ${x0 - 10} ${y0 + 16} Z`} fill={mixHex(wall, '#ffffff', 0.1)} />
      <path d={`M ${x0 - 22} ${y0 + 4} Q ${cx} ${y0 - 70} ${x1 + 22} ${y0 + 4}`} stroke="#00000066" strokeWidth={3} fill="none" />
      <circle cx={cx} cy={y0 - 40} r={6} fill={mixHex(wall, '#ffffff', 0.15)} />
    </g>
  );
};

// The Bhaat haveli from the lane: three storeys, jharokhas, a huge studded gate, two kathputlis hung
// beside it, a lantern. open 0..1 swings the gate leaves inward; someone stands in the lantern light.
// abandoned 0..1 = how the chaiwala says it really is: twenty years empty, chained, puppets gone.
export const HaveliFacade: React.FC<{ t: number; open?: number; night?: number; eyes?: number; day?: boolean; abandoned?: number }> = ({
  t, open = 0, night = 0, eyes = 0, day = false, abandoned = 0,
}) => {
  const wall = mixHex(mixHex('#b4605a', '#2a1a22', night * 0.7), '#7a6e6a', abandoned * 0.7);
  const lamp = 0.85 + noise2D('hlamp', t * 5, 0) * 0.15;
  const leaf = 180 * (1 - open * 0.78);
  return (
    <g>
      <defs>
        <JaaliDefs id="hj" />
        <linearGradient id="hWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={mixHex(wall, '#e88a6a', 0.25)} />
          <stop offset="100%" stopColor={mixHex(wall, '#000', 0.35)} />
        </linearGradient>
        <radialGradient id="hLamp">
          <stop offset="0%" stopColor="#ffcf80" stopOpacity={0.6 * lamp} />
          <stop offset="100%" stopColor="#ffcf80" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="hDoor" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a2416" />
          <stop offset="100%" stopColor="#24150c" />
        </linearGradient>
      </defs>
      <DuskSky h={520} night={night} day={day ? 1 : 0} />
      <rect x={0} y={330} width={1080} height={1440} fill="url(#hWall)" />
      {/* Weathering: peeled patches and rain streaks. */}
      {[[160, 620, 70, 40], [900, 1040, 90, 50], [430, 1150, 60, 30], [760, 420, 50, 70]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#e2a596" opacity={0.25} />)}
      {[200, 540, 880].map((x) => <rect key={x} x={x - 40} y={1000} width={80} height={170} fill="#00000022" />)}
      {/* Roofline: kanguras + corner chhatris. */}
      {Array.from({ length: 27 }).map((_, i) => <path key={i} d={`M ${i * 40} 330 L ${i * 40 + 8} 296 L ${i * 40 + 32} 296 L ${i * 40 + 40} 330 Z`} fill={wall} />)}
      {[120, 960].map((x) => (
        <g key={x}>
          <rect x={x - 70} y={230} width={14} height={100} fill={wall} /><rect x={x + 56} y={230} width={14} height={100} fill={wall} />
          <path d={`M ${x - 86} 236 Q ${x} 120 ${x + 86} 236 Z`} fill={mixHex(wall, '#ffffff', 0.1)} />
          <circle cx={x} cy={150} r={8} fill={wall} />
        </g>
      ))}
      <rect x={0} y={770} width={1080} height={22} fill={mixHex(wall, '#ffffff', 0.12)} />
      <rect x={0} y={1150} width={1080} height={22} fill={mixHex(wall, '#ffffff', 0.12)} />
      <Jharokha cx={270} cy={600} w={170} h={200} wall={wall} jaali="hj" />
      <Jharokha cx={540} cy={580} w={200} h={220} wall={wall} jaali="hj" />
      <Jharokha cx={810} cy={600} w={170} h={200} wall={wall} jaali="hj" eyes={eyes} />
      <Jharokha cx={220} cy={980} w={190} h={230} wall={wall} jaali="hj" />
      <Jharokha cx={860} cy={980} w={190} h={230} wall={wall} jaali="hj" />
      <rect x={455} y={900} width={170} height={190} fill="url(#hj)" />
      {/* The gate: cusped arch, studded leaves. */}
      <path d="M 330 1720 L 330 1380 Q 330 1220 540 1200 Q 750 1220 750 1380 L 750 1720 Z" fill={mixHex(wall, '#ffffff', 0.15)} />
      <path d="M 360 1720 L 360 1390 Q 360 1250 540 1232 Q 720 1250 720 1390 L 720 1720 Z" fill="#0a0604" />
      <g opacity={open}>
        <ellipse cx={540} cy={1500} rx={160} ry={230} fill="url(#hLamp)" />
        <path d="M 520 1720 L 515 1520 Q 540 1440 565 1520 L 560 1720 Z" fill="#cfc6b4" opacity={0.75} />
        <circle cx={540} cy={1470} r={22} fill="#7a5038" opacity={0.85} />
        <path d="M 512 1480 Q 540 1420 568 1480" fill="#d8d0bf" opacity={0.8} />
      </g>
      {[[360, 1], [720, -1]].map(([hx, dir]) => (
        <g key={hx}>
          <path d={dir > 0 ? `M ${hx} 1720 L ${hx} 1390 Q ${hx} 1290 ${hx + leaf} 1240 L ${hx + leaf} 1720 Z` : `M ${hx} 1720 L ${hx} 1390 Q ${hx} 1290 ${hx - leaf} 1240 L ${hx - leaf} 1720 Z`} fill="url(#hDoor)" stroke="#120a05" strokeWidth={4} />
          {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 3 }).map((__, c) => (
            <circle key={`${r}-${c}`} cx={hx + dir * leaf * (0.2 + c * 0.3)} cy={1340 + r * 80} r={Math.max(2, 9 * (leaf / 180))} fill="#8a8078" />
          )))}
        </g>
      ))}
      {/* Lantern above the gate, kathputlis on nails either side. */}
      <line x1={540} y1={1172} x2={540} y2={1190} stroke="#1a0f08" strokeWidth={3} />
      <circle cx={540} cy={1205} r={90} fill="url(#hLamp)" />
      <rect x={526} y={1188} width={28} height={36} rx={4} fill={day || abandoned > 0 ? '#5a4a3a' : '#ffcf80'} opacity={day ? 1 : lamp} stroke="#3a2416" strokeWidth={3} />
      <g opacity={1 - abandoned}>
        <Kathputli x={260} y={1300} s={0.72} kind="m" c1="#a3171c" c2="#d9a21b" c3="#c8571b" sway={noise2D('hp1', t * 0.5, 0) * 4} stringTop={-120} eyes="stare" />
        <Kathputli x={820} y={1300} s={0.72} kind="f" c1="#a01f6a" c2="#1f3f8a" c3="#d9a21b" sway={noise2D('hp2', t * 0.5, 0) * 4} stringTop={-120} eyes="stare" />
      </g>
      {abandoned > 0 && (
        <g opacity={abandoned}>
          {[260, 820].map((x) => <circle key={x} cx={x} cy={1182} r={5} fill="#2a2420" />)}
          {/* Rusted chain across both leaves, a padlock, cobwebs, broken jaali. */}
          <path d="M 380 1460 Q 540 1530 700 1460" stroke="#4a4440" strokeWidth={14} fill="none" strokeDasharray="22 8" />
          <rect x={518} y={1488} width={44} height={50} rx={6} fill="#5a4a3a" stroke="#1a1410" strokeWidth={4} />
          {[[185, 495], [895, 495], [455, 470], [625, 470], [130, 875], [950, 875]].map(([x, y], i) => (
            <path key={`cw${i}`} d={`M ${x} ${y} l ${i % 2 ? -60 : 60} 0 M ${x} ${y} l 0 60 M ${x} ${y} l ${i % 2 ? -44 : 44} 44 M ${x + (i % 2 ? -20 : 20)} ${y} q ${i % 2 ? -4 : 4} 16 0 ${20} q ${i % 2 ? 10 : -10} 0 20 0 M ${x + (i % 2 ? -40 : 40)} ${y} q ${i % 2 ? -8 : 8} 30 0 40 q ${i % 2 ? 20 : -20} 4 40 0`} stroke="#d8d4cc" strokeWidth={2} fill="none" opacity={0.55} />
          ))}
          {[[300, 560, 34], [780, 640, 28], [250, 1020, 40], [880, 940, 30]].map(([x, y, r], i) => <circle key={`bj${i}`} cx={x} cy={y} r={r} fill="#050302" />)}
          <rect width={1080} height={1920} fill="#3a3430" opacity={0.18} />
        </g>
      )}
      <rect x={0} y={1720} width={1080} height={200} fill="#2a1a14" />
      <rect x={280} y={1720} width={520} height={34} fill="#5a3a2c" />
      <rect x={240} y={1754} width={600} height={34} fill="#4a2e22" />
      <rect width={1080} height={1920} fill="#0a0820" opacity={night * 0.35} />
    </g>
  );
};

// Close on the gate's edge in the dark: studded wood, the gap, and whatever is holding it.
export const DoorEdge: React.FC<{ t: number }> = ({ t }) => {
  const lamp = 0.85 + noise2D('delamp', t * 5, 0) * 0.15;
  return (
    <g>
      <defs>
        <radialGradient id="deLamp" cx="30%" cy="70%" r="60%">
          <stop offset="0%" stopColor="#ffb860" stopOpacity={0.55 * lamp} />
          <stop offset="100%" stopColor="#ffb860" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#070403" />
      <rect width={1080} height={1920} fill="url(#deLamp)" />
      <rect x={560} y={0} width={520} height={1920} fill="#2f1d11" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={580 + i * 45} y1={0} x2={575 + i * 45} y2={1920} stroke="#1c1009" strokeWidth={3} />)}
      {Array.from({ length: 8 }).map((_, r) => Array.from({ length: 4 }).map((__, c) => (
        <g key={`${r}-${c}`}>
          <circle cx={660 + c * 120} cy={160 + r * 230} r={22} fill="#77706a" />
          <circle cx={654 + c * 120} cy={154 + r * 230} r={7} fill="#b8b0a8" opacity={0.6} />
        </g>
      )))}
      <rect x={548} y={0} width={24} height={1920} fill="#160c06" />
    </g>
  );
};

// ---------- Courtyard (aangan) ----------

const VP: [number, number] = [540, 700];
const floorY = (u: number) => 1150 + (1920 - 1150) * u * u; // u 0 (back) .. 1 (front)
// Path of the alta footprints: from the foot of the stairs, across the floor, to Abhay's door (camera).
const FEET_PATH: [number, number][] = [[200, 1250], [330, 1330], [470, 1430], [560, 1560], [620, 1720], [660, 1940]];
export const COURTYARD_FEET = footprintsAlong(FEET_PATH, 13, (y) => 0.45 + ((y - 1150) / 770) * 1.1);

// Looking across the haveli courtyard from Abhay's door: arcade, upper gallery with jharokhas, the
// staircase on the left behind a grille tied shut with red threads, a dry fountain, hanging puppets.
export const Courtyard: React.FC<{ t: number; mood: 'night' | 'morning'; feet?: number; pigeons?: boolean }> = ({ t, mood, feet = 0, pigeons = false }) => {
  const day = mood === 'morning';
  const wall = day ? '#d08a7a' : '#2a2030';
  const lit = (c: string) => (day ? c : mixHex(c, '#0a0c18', 0.72));
  const flick = 0.85 + noise2D('cdiya', t * 6, 0) * 0.15;
  return (
    <g>
      <defs>
        <JaaliDefs id="cj" bg={day ? '#5a2a22' : '#100a10'} fg={day ? '#e8a898' : '#3a2a38'} />
        <linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={day ? '#9ec4e0' : '#05070f'} />
          <stop offset="100%" stopColor={day ? '#f2d6c4' : '#141a30'} />
        </linearGradient>
        <linearGradient id="cFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lit('#c98a72')} />
          <stop offset="100%" stopColor={lit('#a8665a')} />
        </linearGradient>
        <radialGradient id="cDiya">
          <stop offset="0%" stopColor="#ffb860" stopOpacity={0.7 * flick} />
          <stop offset="100%" stopColor="#ffb860" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={300} fill="url(#cSky)" />
      {!day && <circle cx={820} cy={140} r={46} fill="#dfe6f5" opacity={0.85} />}
      {/* Upper gallery. */}
      <rect x={0} y={260} width={1080} height={520} fill={wall} />
      <Jharokha cx={300} cy={480} w={150} h={180} wall={wall} jaali="cj" />
      <Jharokha cx={540} cy={470} w={170} h={200} wall={wall} jaali="cj" />
      <Jharokha cx={780} cy={480} w={150} h={180} wall={wall} jaali="cj" />
      <rect x={0} y={700} width={1080} height={16} fill={lit('#e9b0a0')} />
      {Array.from({ length: 28 }).map((_, i) => <rect key={i} x={i * 40 + 6} y={716} width={8} height={54} fill={lit('#e9b0a0')} />)}
      <rect x={0} y={770} width={1080} height={18} fill={lit('#e9b0a0')} />
      {/* Ground-floor arcade. */}
      <rect x={0} y={788} width={1080} height={370} fill={wall} />
      {[300, 540, 780].map((x) => (
        <g key={x}>
          <path d={`M ${x - 90} 1158 L ${x - 90} 930 Q ${x - 90} 850 ${x} 832 Q ${x + 90} 850 ${x + 90} 930 L ${x + 90} 1158 Z`} fill={day ? '#3a1c18' : '#05040a'} />
          {!day && <circle cx={x} cy={1120} r={70} fill="url(#cDiya)" />}
          {!day && <ellipse cx={x} cy={1130} rx={8} ry={12} fill="#ffd28a" opacity={flick} />}
        </g>
      ))}
      <Kathputli x={420} y={930} s={0.42} kind="m" c1={lit('#a3171c')} c2={lit('#d9a21b')} c3={lit('#c8571b')} sway={noise2D('cp1', t * 0.4, 0) * 3} stringTop={-200} eyes="stare" />
      <Kathputli x={660} y={930} s={0.42} kind="f" c1={lit('#a01f6a')} c2={lit('#1f3f8a')} c3={lit('#d9a21b')} sway={noise2D('cp2', t * 0.4, 0) * 3} stringTop={-200} eyes="stare" />
      {/* Floor tiles in perspective. */}
      <polygon points={pts([[120, 1150], [960, 1150], [1480, 1920], [-400, 1920]])} fill="url(#cFloor)" />
      {Array.from({ length: 11 }).map((_, i) => {
        const bx = 120 + i * 84, fx = VP[0] + (bx - VP[0]) * ((1920 - VP[1]) / (1150 - VP[1]));
        return <line key={`v${i}`} x1={bx} y1={1150} x2={fx} y2={1920} stroke="#00000030" strokeWidth={3} />;
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const y = floorY((i + 1) / 8);
        return <line key={`h${i}`} x1={0} y1={y} x2={1080} y2={y} stroke="#00000030" strokeWidth={3} />;
      })}
      {/* Dry fountain. */}
      <ellipse cx={540} cy={1340} rx={190} ry={56} fill={lit('#e2b0a0')} />
      <ellipse cx={540} cy={1336} rx={160} ry={42} fill={day ? '#5a3a30' : '#07060a'} />
      <rect x={526} y={1250} width={28} height={86} fill={lit('#e2b0a0')} />
      <ellipse cx={540} cy={1250} rx={30} ry={10} fill={lit('#f0c8b8')} />
      {/* Left wall with the staircase going up, behind a grille gate tied shut with red threads. */}
      <polygon points={pts([[0, 0], [120, 260], [120, 1150], [0, 1600]])} fill={mixHex(wall, '#000', 0.25)} />
      <polygon points={pts([[0, 1560], [120, 1120], [120, 1050], [0, 1460]])} fill={lit('#b77a6a')} />
      {Array.from({ length: 9 }).map((_, i) => <line key={`st${i}`} x1={0} y1={1460 - i * 4} x2={120} y2={1050 + i * 8} stroke="#00000040" strokeWidth={2} opacity={0.0} />)}
      <polygon points={pts([[0, 1460], [120, 1050], [120, 760], [0, 1100]])} fill={day ? '#2a1612' : '#030305'} />
      <g>
        <rect x={20} y={1150} width={250} height={430} fill="none" stroke={lit('#3a3a3e')} strokeWidth={10} />
        {Array.from({ length: 7 }).map((_, i) => <line key={`gb${i}`} x1={50 + i * 34} y1={1150} x2={50 + i * 34} y2={1580} stroke={lit('#3a3a3e')} strokeWidth={8} />)}
        <line x1={20} y1={1360} x2={270} y2={1360} stroke={lit('#3a3a3e')} strokeWidth={8} />
        <rect x={138} y={1360} width={50} height={56} rx={8} fill={lit('#6a5a3a')} stroke="#120c06" strokeWidth={4} />
        <path d="M 146 1360 L 146 1336 Q 163 1312 180 1336 L 180 1360" stroke={lit('#8a8a8e')} strokeWidth={7} fill="none" />
        {[0, 1, 2, 3, 4].map((i) => <path key={`rt${i}`} d={`M ${110 + i * 4} ${1330 + i * 12} C ${150} ${1300 + i * 14} ${200} ${1420 - i * 10} ${230 - i * 3} ${1350 + i * 14}`} stroke="#c4121b" strokeWidth={3.5} fill="none" />)}
        <path d="M 196 1420 Q 204 1480 192 1530" stroke="#c4121b" strokeWidth={3} fill="none" />
        <path d="M 150 1420 Q 140 1470 154 1510" stroke="#c4121b" strokeWidth={3} fill="none" />
      </g>
      <polygon points={pts([[1080, 0], [960, 260], [960, 1150], [1080, 1600]])} fill={mixHex(wall, '#000', 0.3)} />
      {pigeons && [[180, 690], [230, 694], [610, 688], [880, 692], [930, 690]].map(([x, y], i) => (
        <g key={`pg${i}`} transform={`translate(${x} ${y + Math.abs(Math.sin(t * 3 + i)) * -2})`}>
          <ellipse cx={0} cy={0} rx={18} ry={11} fill="#7a7f8a" />
          <circle cx={i % 2 ? 14 : -14} cy={-8} r={7} fill="#6a6f7a" />
        </g>
      ))}
      {COURTYARD_FEET.map((p, i) => {
        const op = Math.max(0, Math.min(1, feet * COURTYARD_FEET.length - i));
        return op > 0 ? <AltaFoot key={`ft${i}`} {...p} squash={0.55} op={op * (day ? 0.95 : 0.6)} /> : null;
      })}
      {!day && <rect width={1080} height={1920} fill="#04050c" opacity={0.25} />}
    </g>
  );
};

// ---------- Abhay's room ----------

// Looking up at the ceiling at night: beams, planks, a dead bulb. Dust shakes loose on every step above.
export const Ceiling: React.FC<{ t: number; steps: number[] }> = ({ t, steps }) => (
  <g>
    <defs>
      <linearGradient id="ceilG" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#2e3858" />
        <stop offset="100%" stopColor="#120d0a" />
      </linearGradient>
      <JaaliDefs id="ceilJ" bg="#8a9ac8" fg="#141828" />
    </defs>
    <rect width={1080} height={1920} fill="url(#ceilG)" />
    <polygon points="60,1180 520,1040 600,1560 120,1760" fill="url(#ceilJ)" opacity={0.28} />
    {Array.from({ length: 32 }).map((_, i) => <line key={i} x1={0} y1={i * 62} x2={1080} y2={i * 62 + 6} stroke="#05040a" strokeWidth={4} />)}
    {[150, 540, 930].map((x) => (
      <g key={x}>
        <rect x={x - 50} y={0} width={100} height={1920} fill="#1c140e" />
        <rect x={x - 50} y={0} width={12} height={1920} fill="#4a5070" opacity={0.6} />
        <rect x={x + 38} y={0} width={12} height={1920} fill="#000" opacity={0.5} />
      </g>
    ))}
    <line x1={540} y1={960} x2={540} y2={900} stroke="#000" strokeWidth={4} />
    <circle cx={540} cy={975} r={34} fill="#22232c" stroke="#0a0a0f" strokeWidth={4} />
    <circle cx={530} cy={965} r={8} fill="#6a7090" opacity={0.5} />
    {steps.filter((s) => t >= s && t < s + 1.6).map((s) => (
      <g key={s}>
        {Array.from({ length: 14 }).map((_, i) => {
          const a = t - s, sx = 120 + ((i * 197 + Math.round(s * 13)) % 840), sy = 120 + ((i * 331 + Math.round(s * 7)) % 1680);
          const dx = (sx - 540) * a * 0.5, dy = (sy - 960) * a * 0.5;
          return <circle key={i} cx={sx + dx} cy={sy + dy} r={2 + a * 7} fill="#b8b0a0" opacity={Math.max(0, 0.7 - a * 0.45)} />;
        })}
      </g>
    ))}
  </g>
);

// Top of the stairs: an old carved door with a ring handle wrapped in red thread. open 0..1.
export const UpstairsDoor: React.FC<{ t: number; open: number; torch: { x: number; y: number; r: number } }> = ({ t, open, torch }) => {
  const w = 440 * (1 - open * 0.85);
  return (
    <g>
      <defs>
        <radialGradient id="udTorch" gradientUnits="userSpaceOnUse" cx={torch.x} cy={torch.y} r={torch.r}>
          <stop offset="0%" stopColor="#000" stopOpacity={0} />
          <stop offset="60%" stopColor="#000" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.95} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#2a1e1a" />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} y1={i * 140 + 30} x2={1080} y2={i * 140 + 36} stroke="#1a120e" strokeWidth={6} />)}
      <path d="M 300 1640 L 300 520 Q 540 380 780 520 L 780 1640 Z" fill="#000" />
      {/* Through the gap: a hundred tiny painted eyes catching the torch. */}
      {open > 0.15 && Array.from({ length: 22 }).map((_, i) => {
        const x = 330 + ((i * 97) % 420), y = 700 + ((i * 151) % 700);
        return <g key={i} opacity={Math.min(1, (open - 0.15) * 3) * 0.7}><circle cx={x - 5} cy={y} r={2.2} fill="#e8e0c8" /><circle cx={x + 5} cy={y} r={2.2} fill="#e8e0c8" /></g>;
      })}
      <path d={`M 300 1640 L 300 520 Q ${300 + w * 0.55} 440 ${300 + w} 470 L ${300 + w} 1640 Z`} fill="#3a2414" stroke="#160c06" strokeWidth={6} />
      {open < 0.5 && <path d={`M 780 1640 L 780 520 Q ${780 - (440 - w) * 0} 460 ${300 + w} 470 L ${300 + w} 1640 Z`} fill="#33200f" stroke="#160c06" strokeWidth={6} opacity={1 - open * 2} />}
      {Array.from({ length: 4 }).map((_, r) => <rect key={r} x={320} y={600 + r * 260} width={Math.max(10, w - 40)} height={190} fill="none" stroke="#1c1008" strokeWidth={8} />)}
      <circle cx={300 + w - 60} cy={1080} r={34} fill="none" stroke="#7a7068" strokeWidth={9} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${300 + w - 94 + i * 6} ${1070 + i * 6} q 34 -20 68 6`} stroke="#c4121b" strokeWidth={4} fill="none" />)}
      <path d={`M ${300 + w - 70} 1110 q -6 60 6 110`} stroke="#c4121b" strokeWidth={3} fill="none" />
      <rect y={1640} width={1080} height={280} fill="#1a120e" />
      <rect width={1080} height={1920} fill="url(#udTorch)" />
      <rect width={1080} height={1920} fill="#000" opacity={0.15 + noise2D('udf', t * 3, 0) * 0.05} />
    </g>
  );
};

// Looking back up the stairwell while running down. `who` = how far down the stairs the small puppet
// has come (0 = top doorway, 1 = a few steps away); lit = 0..1 flash that shows it.
export const StairsBack: React.FC<{ t: number; who: number; lit: number }> = ({ t, who, lit }) => {
  const steps = 12;
  return (
    <g>
      <rect width={1080} height={1920} fill="#04040a" />
      {Array.from({ length: steps }).map((_, i) => {
        const k = i / steps, y = 1920 - 1500 * Math.pow(k, 0.8), w = 1100 - 760 * k, h = 130 * (1 - k * 0.8);
        return (
          <g key={i}>
            <rect x={540 - w / 2} y={y - h} width={w} height={h} fill={mixHex('#2a2a3a', '#04040a', k * 0.8)} />
            <rect x={540 - w / 2} y={y - h} width={w} height={8} fill={mixHex('#5a5a70', '#04040a', k * 0.8)} />
          </g>
        );
      })}
      <path d="M 430 420 L 430 260 Q 540 200 650 260 L 650 420 Z" fill="#000" />
      <g opacity={0.15 + lit * 0.85}>
        <Kathputli x={540} y={360 + who * 820} s={0.4 + who * 1.1} kind="f" c1="#1f7a3a" c2="#2d6a2c" c3="#3f8f45" scratched
          eyes={lit > 0.5 ? 'glow' : 'stare'} headTilt={-10 + who * 25} stringTop={-200} />
      </g>
      <rect width={1080} height={1920} fill="#a3171c" opacity={lit * 0.12} />
      <rect width={1080} height={1920} fill="#000" opacity={0.3 + noise2D('sbf', t * 4, 0) * 0.1} />
    </g>
  );
};

// The corner of Abhay's room: a niche with a cold diya, the previous tenant's dusty backpack, and his
// handycam on the floor with masking tape: "दिन 6". screen 0..1 = its flip screen playing.
export const OldCamCorner: React.FC<{ t: number; screen: number }> = ({ t, screen }) => (
  <g>
    <defs>
      <radialGradient id="ocBulb" cx="70%" cy="10%" r="90%">
        <stop offset="0%" stopColor="#c98a4a" />
        <stop offset="100%" stopColor="#1a0f08" />
      </radialGradient>
      <radialGradient id="ocScreen">
        <stop offset="0%" stopColor="#9fd0ff" stopOpacity={0.35 * screen} />
        <stop offset="100%" stopColor="#9fd0ff" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#ocBulb)" />
    <polygon points="0,0 540,140 540,1300 0,1560" fill="#5a3a2a" />
    <polygon points="1080,0 540,140 540,1300 1080,1560" fill="#6e4a34" />
    <polygon points="0,1560 540,1300 1080,1560 1080,1920 0,1920" fill="#3a2418" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={540} y1={1300} x2={i * 160 - 40} y2={1920} stroke="#24150c" strokeWidth={3} />)}
    <path d="M 540 140 L 470 300 M 540 140 L 620 320 M 500 230 Q 540 250 590 240" stroke="#d8d0c0" strokeWidth={1.5} fill="none" opacity={0.35} />
    <path d="M 180 820 L 180 640 Q 260 560 340 600 L 340 780 Z" fill="#1e120a" />
    <ellipse cx={260} cy={770} rx={34} ry={10} fill="#6a4a2a" />
    {/* Backpack. */}
    <path d="M 180 1640 C 160 1460 220 1340 330 1330 C 440 1330 500 1450 480 1650 Z" fill="#2a3a2c" />
    <path d="M 230 1420 L 430 1420" stroke="#18221a" strokeWidth={8} />
    <path d="M 210 1500 Q 330 1530 450 1500" stroke="#7a7a70" strokeWidth={4} fill="none" />
    <path d="M 180 1640 C 160 1460 220 1340 330 1330" stroke="#c8c0b0" strokeWidth={3} fill="none" opacity={0.25} />
    {/* Handycam. */}
    <g transform="translate(690 1560) rotate(-8)">
      <rect x={-150} y={-80} width={300} height={150} rx={30} fill="#1a1a1e" />
      <circle cx={170} cy={-5} r={62} fill="#0a0a0c" stroke="#3a3a40" strokeWidth={10} />
      <circle cx={170} cy={-5} r={30} fill="#141a2a" />
      <circle cx={160} cy={-15} r={8} fill="#8090b0" opacity={0.6} />
      <rect x={-110} y={-60} width={170} height={52} fill="#d8c89a" transform="rotate(-3)" />
      <text x={-25} y={-22} textAnchor="middle" fontFamily={FONT.memory} fontSize={40} fill="#1a1208" transform="rotate(-3)">दिन 6</text>
      <g transform={`translate(-150 -60) rotate(${-70 * screen})`}>
        <rect x={-190} y={0} width={190} height={130} rx={10} fill="#1e1e22" />
        <rect x={-178} y={12} width={166} height={106} fill={screen > 0 ? '#2a3a5a' : '#0c0c10'} />
      </g>
    </g>
    <circle cx={500} cy={1480} r={360} fill="url(#ocScreen)" />
    {Array.from({ length: 16 }).map((_, i) => {
      const x = (i * 131 + t * 10) % 1080, y = 300 + ((i * 271 + t * 14) % 1200);
      return <circle key={`m${i}`} cx={x} cy={y} r={2} fill="#ffe0b0" opacity={0.3} />;
    })}
  </g>
);

// The previous tenant's last clip: his face lit from below by a phone torch, whispering. Over his
// shoulder, in the dark, a small green puppet that wasn't there a second ago.
export const TenantClip: React.FC<{ t: number; talk: number; puppet: number }> = ({ t, talk, puppet }) => (
  <g>
    <defs>
      <radialGradient id="tcUnder" gradientUnits="userSpaceOnUse" cx={470} cy={1330} r={760}>
        <stop offset="0%" stopColor="#000" stopOpacity={0} />
        <stop offset="45%" stopColor="#000" stopOpacity={0.25} />
        <stop offset="80%" stopColor="#000" stopOpacity={0.88} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.97} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="#020306" />
    <g opacity={puppet}>
      <Kathputli x={860} y={560} s={0.55} kind="f" c1="#1f5a2a" c2="#1d4a1c" c3="#2a6a30" scratched eyes="stare" stringTop={-900} opacity={0.55} />
    </g>
    <g transform="rotate(-7 470 1000)">
      <ManFace cx={470} cy={1000} s={1.7} t={t} id="tenant" pal="phone" tenant eyes="wide" talk={talk} look={0.6} />
    </g>
    <rect width={1080} height={1920} fill="url(#tcUnder)" />
    <rect y={1400} width={1080} height={520} fill="#000" opacity={0.6} />
  </g>
);

// Night-vision frame from Abhay's CAM 2: the bed, him asleep on it, and (double 0..1) the other Abhay
// standing right in front of the lens. tilt turns its head in place like a puppet's; paint turns its
// face to kathputli paint; rush 0..1 brings its face into the lens; thread 0..1 draws the red thread
// from its raised hand down to his wrist (drawn over everything, it is the point of the shot).
export const ROOM_WRIST: [number, number] = [770, 1350];
export const ROOM_HAND: [number, number] = [170, 455];
export const AbhayRoomNV: React.FC<{
  t: number; double?: number; tilt?: number; paint?: number; rush?: number; thread?: number; shadow?: number;
}> = ({ t, double = 0, tilt = 0, paint = 0, rush = 0, thread = 0, shadow = 0 }) => {
  const dc: [number, number] = [330 + (540 - 330) * rush, 700 + (960 - 700) * rush];
  const ds = 1.15 + rush * rush * 2.25;
  return (
    <g>
      <defs>
        <radialGradient id="nvHot" cx="50%" cy="52%" r="62%">
          <stop offset="0%" stopColor="#4f9a55" />
          <stop offset="60%" stopColor="#1d4a22" />
          <stop offset="100%" stopColor="#061208" />
        </radialGradient>
        <JaaliDefs id="nvj" bg="#c8f5c0" fg="#14361a" />
      </defs>
      <rect width={1080} height={1920} fill="url(#nvHot)" />
      <rect x={640} y={330} width={240} height={330} fill="url(#nvj)" />
      <path d="M 620 330 Q 760 230 900 330 Z" fill="#2a6a30" />
      <rect y={1440} width={1080} height={480} fill="#0f2a13" />
      {/* Bed: headboard on the right, mattress, pillow; him asleep under a blanket, one arm hanging down. */}
      <rect x={960} y={840} width={80} height={330} fill="#12321a" />
      <polygon points="260,1110 1040,1110 1080,1320 220,1320" fill="#7ac07a" />
      <rect x={220} y={1320} width={860} height={110} fill="#1d4a22" />
      <ellipse cx={900} cy={1110} rx={90} ry={34} fill="#a8e0a2" />
      <g transform="translate(880 1080) rotate(-84) scale(0.42)">
        <ManFace cx={0} cy={0} t={t} id="sleeper" pal="nv" eyes="closed" />
      </g>
      <path d="M 300 1140 C 420 1060 640 1070 820 1110 C 850 1160 840 1240 820 1290 L 290 1300 C 260 1240 270 1180 300 1140 Z" fill="#5e9e60" />
      <path d="M 380 1120 C 420 1200 400 1260 420 1300 M 560 1100 C 590 1180 580 1240 600 1300" stroke="#2e6a33" strokeWidth={6} fill="none" />
      <path d="M 820 1180 C 800 1240 780 1290 772 1330" stroke="#8fd08a" strokeWidth={34} strokeLinecap="round" fill="none" />
      <ellipse cx={ROOM_WRIST[0]} cy={ROOM_WRIST[1] + 22} rx={22} ry={30} fill="#9fdc98" />
      {/* The one standing in front of the lens. */}
      {double > 0 && (
        <g opacity={double}>
          {rush < 0.05 && (
            <g>
              <path d="M 50 1040 C -10 820 40 600 150 500" stroke="#0a1f0d" strokeWidth={74} strokeLinecap="round" fill="none" />
              <path d="M 128 498 C 132 456 168 438 200 448 C 210 470 196 500 166 512 Z" fill="#6fae6c" />
              {[0, 1, 2].map((i) => <path key={i} d={`M ${150 + i * 14} 452 l ${4 + i * 3} -34`} stroke="#6fae6c" strokeWidth={11} strokeLinecap="round" />)}
            </g>
          )}
          <rect x={dc[0] - 330 * ds} y={dc[1] + 520 * ds} width={660 * ds} height={1920} fill="#0a1f0d" />
          <ManFace cx={dc[0]} cy={dc[1]} s={ds} t={t} id="double" pal="nv" eyes="shine" tilt={tilt} paint={paint} shadow={shadow} />
        </g>
      )}
      {thread > 0 && (() => {
        const [hx, hy] = ROOM_HAND, [wx, wy] = ROOM_WRIST, len = Math.hypot(wx - hx, wy - hy);
        return (
          <g>
            <line x1={hx} y1={hy} x2={wx} y2={wy} stroke="#ff2a2a" strokeWidth={22} opacity={0.22 * thread} strokeDasharray={len} strokeDashoffset={len * (1 - thread)} />
            <line x1={hx} y1={hy} x2={wx} y2={wy} stroke="#ff3a3a" strokeWidth={5} strokeDasharray={len} strokeDashoffset={len * (1 - thread)} />
            <ellipse cx={wx} cy={wy} rx={26} ry={8} fill="none" stroke="#ff3a3a" strokeWidth={4} opacity={thread > 0.95 ? 1 : 0} />
          </g>
        );
      })()}
      <rect width={1080} height={1920} fill="#0f3a14" opacity={0.12} />
    </g>
  );
};

// A laptop on the bed in the morning. Its screen plays CAM 2 as a vertical video, centred in the
// player at VIDEO (so pushing in by VIDEO_ZOOM lands exactly on the full-frame footage).
export const VIDEO = { x: 399.5, y: 580, w: 281, h: 500 };
export const VIDEO_ZOOM = 1920 / VIDEO.h;
export const Laptop: React.FC<{ children: React.ReactNode; progress: number }> = ({ children, progress }) => (
  <g>
    <defs>
      <linearGradient id="sheet" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#d8cdbb" />
        <stop offset="100%" stopColor="#8a7e6c" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#sheet)" />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M -40 ${200 + i * 260} C 300 ${140 + i * 260} 700 ${300 + i * 250} 1120 ${220 + i * 260}`} stroke="#00000018" strokeWidth={26} fill="none" />)}
    <polygon points="110,1100 970,1100 1040,1420 40,1420" fill="#26272c" />
    {Array.from({ length: 5 }).map((_, r) => <line key={r} x1={110 - r * 14} y1={1140 + r * 50} x2={970 + r * 14} y2={1140 + r * 50} stroke="#121316" strokeWidth={4} />)}
    <rect x={380} y={1360} width={320} height={40} rx={6} fill="#1c1d21" />
    <rect x={92} y={540} width={896} height={570} rx={18} fill="#121316" />
    <rect x={110} y={560} width={860} height={530} fill="#0b0b0c" />
    <text x={130} y={586} fontFamily="Consolas, monospace" fontSize={18} fill="#9aa0aa">CAM2_14-10_0312.mp4</text>
    <svg x={VIDEO.x} y={VIDEO.y} width={VIDEO.w} height={VIDEO.h} viewBox="0 0 1080 1920">{children}</svg>
    <rect x={130} y={1062} width={820} height={6} fill="#3a3a40" />
    <rect x={130} y={1062} width={820 * progress} height={6} fill="#e0242e" />
  </g>
);

// Top-down on Abhay's bed in the morning: red alta footprints come in from the door and circle it.
const BED_LOOP: [number, number][] = [[540, -60], [560, 260], [600, 420], ...Array.from({ length: 34 }).map((_, i): [number, number] => {
  const a = -Math.PI / 2 + 0.5 + (i / 33) * Math.PI * 3.4;
  return [540 + Math.cos(a) * (380 - i * 2), 960 + Math.sin(a) * (560 - i * 3)];
})];
export const BED_FEET = footprintsAlong(BED_LOOP, 44, () => 1.15);
export const BedTop: React.FC<{ feet: number }> = ({ feet }) => (
  <g>
    <defs>
      <linearGradient id="btLight" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff2d8" stopOpacity={0.35} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.3} />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="#c98a72" />
    {Array.from({ length: 8 }).map((_, i) => <line key={`v${i}`} x1={i * 160} y1={0} x2={i * 160} y2={1920} stroke="#9a6050" strokeWidth={4} />)}
    {Array.from({ length: 13 }).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 160} x2={1080} y2={i * 160} stroke="#9a6050" strokeWidth={4} />)}
    <rect x={300} y={560} width={480} height={820} rx={14} fill="#3a2416" />
    <rect x={322} y={590} width={436} height={770} rx={10} fill="#e9e2d4" />
    <rect x={360} y={610} width={360} height={120} rx={40} fill="#f6f1e6" />
    <path d="M 330 860 C 450 820 520 900 640 850 C 700 830 740 870 750 900 L 750 1340 L 330 1340 Z" fill="#7a2e2a" />
    <path d="M 360 960 C 460 930 560 1000 720 950 M 360 1100 C 480 1070 580 1140 730 1090" stroke="#00000030" strokeWidth={10} fill="none" />
    {BED_FEET.map((p, i) => {
      const op = Math.max(0, Math.min(1, feet * BED_FEET.length - i));
      return op > 0 ? <AltaFoot key={i} {...p} op={op * 0.95} /> : null;
    })}
    <rect width={1080} height={1920} fill="url(#btLight)" />
  </g>
);
