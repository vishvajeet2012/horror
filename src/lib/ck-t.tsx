// Story 6 (चौथा कंधा) trailer shots. Banaras, the lane to Manikarnika ("कफ़नवाली गली"), winter: fog, ash falling
// like snow, blue-black night, lantern/pyre amber. Nothing here gives the twist away: no Papa, no Maa, no Chutki.
// Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';

import { Dadi, FogBank } from './ut';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// ---------- Air ----------

// Ash from the ghat drifting down like snow. Seeded positions, so every render is the same.
export const Ash: React.FC<{ t: number; n?: number; color?: string; opacity?: number; speed?: number }> = ({ t, n = 70, color = '#b9b4aa', opacity = 0.55, speed = 1 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const sp = (40 + (i % 7) * 14) * speed;
      const x = ((i * 137.5) % 1080) + Math.sin(t * (0.6 + (i % 5) * 0.15) + i) * 26;
      const y = (((i * 251) % 2000) + t * sp) % 2000 - 40;
      const r = 1.6 + (i % 4) * 1.1;
      return <ellipse key={i} cx={x} cy={y} rx={r * 1.4} ry={r} fill={color} opacity={opacity * (0.4 + (i % 3) * 0.3)} transform={`rotate(${(i * 47) % 180} ${x} ${y})`} />;
    })}
  </g>
);

// ---------- The lane ----------

// One-point perspective down a narrow gali. d = depth (0 at the camera, 1 the far end), h = height up the wall
// (0 ground .. 1 roofline).
export const GROUND = (d: number) => lerp(1960, 1060, d);
const TOP = (d: number) => lerp(-220, 690, d);
const wallX = (side: -1 | 1, d: number) => (side < 0 ? lerp(-40, 440, d) : lerp(1120, 640, d));
const wallPt = (side: -1 | 1, d: number, h: number) => [wallX(side, d), lerp(GROUND(d), TOP(d), h)] as const;
const quad = (side: -1 | 1, d1: number, d2: number, h1: number, h2: number) =>
  [wallPt(side, d1, h1), wallPt(side, d2, h1), wallPt(side, d2, h2), wallPt(side, d1, h2)].map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
// Size of something standing on the ground at depth d (a person ~ a third of the wall).
export const scaleAt = (d: number) => ((GROUND(d) - TOP(d)) * 0.3) / 760;

export type LanePal = { sky1: string; sky2: string; wallL: string; wallR: string; ground: string; far: string; win: string; ledge: string };
export const DAY: LanePal = { sky1: '#d9d2bf', sky2: '#9c968a', wallL: '#6e5d4a', wallR: '#5b4c3d', ground: '#4b4237', far: '#8a7e6c', win: '#2a221b', ledge: '#3a3027' };
export const NIGHT: LanePal = { sky1: '#03050a', sky2: '#0f1626', wallL: '#0d111b', wallR: '#0a0d15', ground: '#07080c', far: '#121826', win: '#04050a', ledge: '#05060a' };

export const Lane: React.FC<{ t: number; id: string; pal: LanePal; night?: boolean; shops?: boolean }> = ({ t, id, pal, night = false, shops = true }) => {
  const depths = [0.08, 0.22, 0.36, 0.5, 0.62, 0.74, 0.85, 0.93];
  return (
    <g>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.sky1} />
          <stop offset="100%" stopColor={pal.sky2} />
        </linearGradient>
        <linearGradient id={`gr-${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={pal.ground} />
          <stop offset="100%" stopColor={night ? '#10141e' : '#6a5f50'} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#sky-${id})`} />
      {/* Far end of the lane: another old house, a bend. */}
      <rect x={430} y={680} width={220} height={390} fill={pal.far} />
      {!night && <rect x={500} y={900} width={80} height={170} fill="#2a221b" />}
      <polygon points={`-40,1960 440,1060 640,1060 1120,1960`} fill={`url(#gr-${id})`} />
      <polygon points={`-40,-220 440,690 440,1060 -40,1960`} fill={pal.wallL} />
      <polygon points={`1120,-220 640,690 640,1060 1120,1960`} fill={pal.wallR} />
      {/* Plaster stains / moss streaks running down the walls. */}
      {depths.map((d, i) => (
        <g key={`st${i}`} opacity={night ? 0.25 : 0.35}>
          <polygon points={quad(-1, d, d + 0.04, 0.25, 0.95)} fill={night ? '#000' : '#3d4a2c'} />
          <polygon points={quad(1, d + 0.03, d + 0.06, 0.3, 0.9)} fill={night ? '#000' : '#40362a'} />
        </g>
      ))}
      {/* Windows and balconies, both walls, up every storey. */}
      {depths.map((d, i) => [-1, 1].map((sd) => {
        const side = sd as -1 | 1;
        const lit = night && ((i === 3 && side < 0) || (i === 6 && side > 0));
        const flick = 0.75 + 0.25 * noise2D(`${id}w${i}${sd}`, t * 3, 0);
        return (
          <g key={`w${i}${sd}`}>
            {[0.5, 0.75].map((h, k) => (
              <g key={k}>
                <polygon points={quad(side, d, d + 0.05, h, h + 0.13)} fill={lit && k === 0 ? `rgba(255,170,80,${0.55 * flick})` : pal.win} />
                <polygon points={quad(side, d - 0.01, d + 0.06, h - 0.02, h)} fill={pal.ledge} />
              </g>
            ))}
            {/* Balcony slab sticking out over the lane. */}
            {i % 2 === 0 && (() => {
              const [x1, y1] = wallPt(side, d, 0.45), [x2, y2] = wallPt(side, d + 0.07, 0.45);
              const out = side < 0 ? 1 : -1, w = (x2 - x1) * 0.05 + 40 * (1 - d);
              return <polygon points={`${x1},${y1} ${x2},${y2} ${x2 + out * w},${y2 + 6} ${x1 + out * w * 1.6},${y1 + 18}`} fill={pal.ledge} />;
            })()}
          </g>
        );
      }))}
      {/* Shop fronts at street level. By day: stacks of folded white kafan; by night: shutters down. */}
      {shops && [0.18, 0.44, 0.7].map((d, i) => [-1, 1].map((sd) => {
        const side = sd as -1 | 1;
        return (
          <g key={`s${i}${sd}`}>
            <polygon points={quad(side, d, d + 0.09, 0.0, 0.3)} fill={night ? '#151821' : '#20180f'} />
            {night ? Array.from({ length: 6 }).map((_, k) => (
              <polygon key={k} points={quad(side, d, d + 0.09, 0.02 + k * 0.045, 0.035 + k * 0.045)} fill="#0a0c12" />
            )) : Array.from({ length: 5 }).map((_, k) => (
              <polygon key={k} points={quad(side, d + 0.01, d + 0.08, 0.04 + k * 0.05, 0.075 + k * 0.05)} fill={k % 2 ? '#efece2' : '#e3ded0'} />
            ))}
            {!night && <polygon points={quad(side, d + 0.03, d + 0.06, 0.04, 0.27)} fill="#c8562a" opacity={0.25} />}
          </g>
        );
      }))}
      {/* Wires sagging across the lane. */}
      {[0.3, 0.55, 0.8].map((d, i) => {
        const [x1, y1] = wallPt(-1, d, 0.8 - i * 0.05), [x2, y2] = wallPt(1, d + 0.02, 0.83 - i * 0.05);
        return <path key={`wr${i}`} d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + 60 * (1 - d)} ${x2} ${y2}`} stroke="#050505" strokeWidth={3} fill="none" opacity={0.8} />;
      })}
      {/* Marigold strings across the lane (left from the day's funerals). */}
      {[0.4, 0.66].map((d, i) => {
        const [x1, y1] = wallPt(-1, d, 0.62), [x2, y2] = wallPt(1, d, 0.6);
        const sag = 90 * (1 - d);
        return (
          <g key={`mg${i}`} opacity={night ? 0.35 : 0.9}>
            {Array.from({ length: 22 }).map((_, k) => {
              const u = k / 21, x = lerp(x1, x2, u), y = lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag;
              return <circle key={k} cx={x} cy={y} r={7 * (1 - d * 0.6)} fill={k % 3 ? '#f08a1c' : '#f4c430'} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

// People walking in the day lane: soft silhouettes at a few depths drifting past.
export const Crowd: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 9 }).map((_, i) => {
      const d = [0.3, 0.45, 0.58, 0.7, 0.8, 0.36, 0.52, 0.66, 0.88][i];
      const dir = i % 2 ? 1 : -1, s = scaleAt(d) * 0.95;
      const span = (wallX(1, d) - wallX(-1, d)) * 0.8;
      const x = 540 + (((i * 173 + t * 22 * dir * (1 + (i % 3) * 0.3)) % span) + span) % span - span / 2;
      const bob = Math.abs(Math.sin(t * 4 + i)) * 6;
      return (
        <g key={i} transform={`translate(${x} ${GROUND(d) - bob * s}) scale(${s})`} opacity={0.75}>
          <path d="M -70 0 L -60 -420 Q 0 -470 60 -420 L 70 0 Z" fill={['#3a2a22', '#2c2a33', '#4a3324', '#2a2f2a'][i % 4]} />
          <circle cx={0} cy={-510} r={58} fill="#2a1d16" />
          {i % 3 === 0 && <path d="M -64 -470 Q 0 -620 64 -470 Z" fill="#7a5a3a" />}
        </g>
      );
    })}
  </g>
);

// ---------- The door (Story 6's own: an old Banaras house door, NOT Story 1's) ----------

// Seen from inside a dark room. Faded blue paint flaking off to the wood, rows of brass studs, an arched jaali
// transom above, a chain saankal hanging at the top (no sliding bolt), a dried marigold toran across the
// frame, a sindoor swastik over the arch, a raised stone threshold. Lamplight from outside leaks through the
// gap between the leaves (crack) and under the door (under). pass 0..1: a shadow crosses the light underneath
// (no footsteps); pairs: that many pairs of bare feet standing still in it. dark darkens the whole room.
const DOOR = { l: 300, r: 780, top: 560, bot: 1556 };
export const BanarasDoor: React.FC<{ t: number; under: number; crack: number; pass?: number; pairs?: number; pairsOp?: number; dark?: number }> = ({
  t, under, crack, pass = 0, pairs = 0, pairsOp = 1, dark = 0,
}) => {
  const fl = 0.85 + 0.15 * noise2D('bdfl', t * 4, 0);
  const u = under * fl, c = crack * fl;
  const leaf = (x0: number, key: string) => (
    <g key={key}>
      <rect x={x0} y={DOOR.top} width={240} height={DOOR.bot - DOOR.top} fill="#2f4a5a" />
      {/* Paint flaked off in patches: the dark wood underneath. */}
      {[[30, 120, 70, 40], [150, 380, 60, 90], [40, 640, 90, 50], [120, 860, 80, 60], [20, 300, 40, 70]].map(([x, y, w, h], i) => (
        <path key={i} d={`M ${x0 + x} ${DOOR.top + y} q ${w * 0.4} ${-h * 0.3} ${w} ${h * 0.1} q ${-w * 0.1} ${h * 0.6} ${-w * 0.5} ${h * 0.9} q ${-w * 0.5} ${-h * 0.2} ${-w * 0.5} ${-h} Z`} fill="#3a2716" opacity={0.85} />
      ))}
      {/* Raised border frame of each leaf. */}
      <rect x={x0 + 14} y={DOOR.top + 14} width={212} height={DOOR.bot - DOOR.top - 28} fill="none" stroke="#1d3240" strokeWidth={12} />
      {/* Rows of brass studs. */}
      {Array.from({ length: 10 }).map((_, r) => Array.from({ length: 4 }).map((__, k) => {
        const cx = x0 + 48 + k * 48, cy = DOOR.top + 70 + r * 96;
        return (
          <g key={`${r}${k}`}>
            <circle cx={cx} cy={cy} r={9} fill="#9c7a2e" />
            <circle cx={cx - 3} cy={cy - 3} r={3.5} fill="#e8c96a" opacity={0.8} />
          </g>
        );
      }))}
      {/* A brass knob in the middle of each leaf. */}
      <circle cx={x0 + (x0 < 540 ? 205 : 35)} cy={1060} r={18} fill="#8a6a26" />
      <circle cx={x0 + (x0 < 540 ? 200 : 30)} cy={1054} r={6} fill="#e8c96a" opacity={0.8} />
    </g>
  );
  return (
    <g>
      <defs>
        <radialGradient id="bdfloor">
          <stop offset="0%" stopColor="#ffb347" stopOpacity={0.75} />
          <stop offset="100%" stopColor="#ffb347" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="bdwall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b0d12" />
          <stop offset="100%" stopColor="#141210" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#bdwall)" />
      {/* Arched niche in the wall, the swastik above it. */}
      <path d={`M ${DOOR.l - 50} ${DOOR.bot + 40} L ${DOOR.l - 50} ${DOOR.top - 40} Q 540 ${DOOR.top - 330} ${DOOR.r + 50} ${DOOR.top - 40} L ${DOOR.r + 50} ${DOOR.bot + 40} Z`} fill="#1c1712" />
      <g transform="translate(540 405) scale(0.8)" stroke="#a8201a" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.85}>
        <path d="M 0 -34 V 34 M -34 0 H 34 M 0 -34 H 30 M 34 0 V 30 M 0 34 H -30 M -34 0 V -30" />
        {[[-14, -14], [14, -14], [-14, 14], [14, 14]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#a8201a" stroke="none" />)}
      </g>
      {/* Arched transom over the door with a jaali (pierced screen). */}
      <path d={`M ${DOOR.l} ${DOOR.top} Q 540 ${DOOR.top - 240} ${DOOR.r} ${DOOR.top} Z`} fill="#24180e" />
      <g opacity={0.9}>
        {Array.from({ length: 7 }).map((_, i) => (
          <circle key={i} cx={360 + i * 60} cy={DOOR.top - 50 - Math.sin(((i + 0.5) / 7) * Math.PI) * 70} r={16} fill="#06070a" />
        ))}
      </g>
      <rect y={DOOR.bot + 44} width={1080} height={1920 - DOOR.bot - 44} fill="#070708" />
      <ellipse cx={540} cy={DOOR.bot + 60} rx={560} ry={190} fill="url(#bdfloor)" opacity={u} />
      {leaf(DOOR.l, 'L')}
      {leaf(540, 'R')}
      {/* Light through the gap between the leaves and under the door. */}
      <line x1={540} y1={DOOR.top + 6} x2={540} y2={DOOR.bot - 4} stroke="#ffb547" strokeWidth={14} opacity={c * 0.25} />
      <line x1={540} y1={DOOR.top + 6} x2={540} y2={DOOR.bot - 4} stroke="#ffd58a" strokeWidth={3} opacity={c} />
      <rect x={DOOR.l} y={DOOR.bot - 6} width={DOOR.r - DOOR.l} height={8} fill="#ffd58a" opacity={u} />
      {pass > 0 && pass < 1 && [0, 1].map((k) => (
        <ellipse key={k} cx={760 - pass * 440 - k * 60} cy={DOOR.bot - 2} rx={30} ry={8} fill="#000" opacity={0.9} />
      ))}
      {pairs > 0 && Array.from({ length: pairs }).map((_, i) => [-1, 1].map((f) => (
        <ellipse key={`${i}${f}`} cx={540 + (i - (pairs - 1) / 2) * 140 + f * 22} cy={DOOR.bot - 2} rx={22} ry={8} fill="#000" opacity={pairsOp} />
      )))}
      {/* Chain saankal hanging from the top of the right leaf, its ring hooked on the left. */}
      <g stroke="#2a2a2a" strokeWidth={6} fill="none">
        <rect x={548} y={DOOR.top + 8} width={22} height={30} rx={4} fill="#3a3a3a" />
        {Array.from({ length: 6 }).map((_, i) => (
          <ellipse key={i} cx={559 - i * 4} cy={DOOR.top + 52 + i * 22} rx={i % 2 ? 6 : 10} ry={13} stroke="#4a4a4a" />
        ))}
        <circle cx={532} cy={DOOR.top + 196} r={16} stroke="#4a4a4a" strokeWidth={7} />
      </g>
      {/* Frame and the stone threshold. */}
      <rect x={DOOR.l - 30} y={DOOR.top - 6} width={30} height={DOOR.bot - DOOR.top + 50} fill="#2a1c10" />
      <rect x={DOOR.r} y={DOOR.top - 6} width={30} height={DOOR.bot - DOOR.top + 50} fill="#2a1c10" />
      <rect x={DOOR.l - 60} y={DOOR.bot + 2} width={DOOR.r - DOOR.l + 120} height={42} fill="#5a5650" />
      <rect x={DOOR.l - 60} y={DOOR.bot + 2} width={DOOR.r - DOOR.l + 120} height={8} fill="#8a857c" opacity={0.6} />
      {/* The light from outside spills over the threshold onto the floor; whoever stands outside throws long
          shadows into the room across it. */}
      {pairs > 0 && Array.from({ length: pairs }).map((_, i) => [-1, 1].map((f) => {
        const x = 540 + (i - (pairs - 1) / 2) * 140 + f * 22, spread = (x - 540) * 0.5;
        return <path key={`sh${i}${f}`} d={`M ${x - 14} ${DOOR.bot + 44} L ${x + 14} ${DOOR.bot + 44} L ${x + 26 + spread} ${DOOR.bot + 320} L ${x - 26 + spread} ${DOOR.bot + 320} Z`} fill="#000" opacity={pairsOp * 0.85} />;
      }))}
      {/* Dried marigold toran sagging across the top of the frame, with brown mango leaves. */}
      {Array.from({ length: 15 }).map((_, k) => {
        const uu = k / 14, x = lerp(DOOR.l - 20, DOOR.r + 20, uu), y = DOOR.top + 10 + Math.sin(uu * Math.PI) * 36;
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={11} fill={k % 3 ? '#9a5a1e' : '#b07a28'} />
            {k % 2 === 0 && <path d={`M ${x} ${y + 8} q -8 28 0 46 q 8 -18 0 -46`} fill="#4a3a1a" />}
          </g>
        );
      })}
      {dark > 0 && <rect width={1080} height={1920} fill="#000" opacity={dark} />}
    </g>
  );
};

// ---------- The bearers and the bier ----------

// One bearer: tall, white dhoti and kurta to the ground (no feet, no steps), a white cloth over the head and
// face. lift 0..1: head bowed → raised toward the camera; when raised, the cloth clings to a face: two eye
// hollows and a mouth. glint 0..1: something red deep in the hollows (only in the last flash).
// A man, not a sheet-ghost: an old yellowed white kurta to the knees and a dhoti, both smeared with ash and
// mud at the hem, bare ash-grey feet, hands hanging dark at his sides; a white gamchha thrown over his head
// and hanging wet over his face. light 0..1 = how lit; lift 0..1 = head bowed → raised toward the camera
// (then the wet cloth shows the face under it: sunken eye sockets, a nose, a mouth hanging open a little).
// glint 0..1: a red point deep in each socket (only in the last flash).
// plain: an ordinary mourner by day instead: bare head, black hair, eyes cast down, the gamchha on his shoulder.
export const Bearer: React.FC<{ id: string; lift: number; light?: number; glint?: number; plain?: boolean }> = ({ id, lift, light = 0.6, glint = 0, plain = false }) => {
  const bow = 1 - lift;
  const L = (v: number) => Math.round(v * (0.5 + 0.5 * light));
  const kurta = `rgb(${L(206)},${L(198)},${L(178)})`, dhoti = `rgb(${L(188)},${L(181)},${L(162)})`, gamchha = `rgb(${L(214)},${L(208)},${L(192)})`;
  const skin = `rgb(${L(78)},${L(64)},${L(58)})`, ash = '#5a5650';
  return (
    <g>
      <defs>
        <linearGradient id={`sh-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity={0.6} />
          <stop offset="38%" stopColor="#000" stopOpacity={0} />
          <stop offset="62%" stopColor="#000" stopOpacity={0.05} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.65} />
        </linearGradient>
        <radialGradient id={`eh-${id}`}>
          <stop offset="0%" stopColor="#000" />
          <stop offset="65%" stopColor="#0b0c10" />
          <stop offset="100%" stopColor="#0b0c10" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* Bare feet. */}
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 46 - 34} 0 Q ${sd * 46 - 30} -30 ${sd * 46 - 4} -32 Q ${sd * 46 + 28} -28 ${sd * 46 + 36} 0 Z`} fill={skin} />)}
      {/* Dhoti: wrapped round both legs, pleats hanging down the front, muddy hem. */}
      <path d="M -122 -320 L -100 -24 Q -64 -12 -14 -22 L -2 -210 L 12 -22 Q 62 -12 100 -24 L 122 -320 Z" fill={dhoti} />
      <path d="M -122 -320 L -100 -24 Q -64 -12 -14 -22 L -2 -210 L 12 -22 Q 62 -12 100 -24 L 122 -320 Z" fill={`url(#sh-${id})`} />
      <path d="M -10 -310 L -18 -40 M 8 -310 L 14 -40 M -30 -300 L -40 -60" stroke="#00000040" strokeWidth={5} fill="none" />
      <path d="M -100 -40 Q -60 -10 -14 -30 M 12 -30 Q 60 -10 100 -40" stroke="#4a3a28" strokeWidth={14} fill="none" opacity={0.55} />
      {/* Kurta to the knees, collar slit, sleeves to the wrists. */}
      <path d="M -150 -555 Q -176 -520 -168 -440 L -146 -300 L -134 -262 L 134 -262 L 146 -300 L 168 -440 Q 176 -520 150 -555 Q 0 -585 -150 -555 Z" fill={kurta} />
      <path d="M -150 -555 Q -176 -520 -168 -440 L -146 -300 L -134 -262 L 134 -262 L 146 -300 L 168 -440 Q 176 -520 150 -555 Q 0 -585 -150 -555 Z" fill={`url(#sh-${id})`} />
      <path d="M 0 -560 L 0 -470" stroke="#00000055" strokeWidth={5} />
      {/* Arms hanging in the sleeves, dark hands below the cuffs. */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${sd * 148} -548 Q ${sd * 192} -450 ${sd * 180} -320 L ${sd * 148} -320 Q ${sd * 150} -440 ${sd * 126} -520 Z`} fill={kurta} />
          <path d={`M ${sd * 148} -548 Q ${sd * 192} -450 ${sd * 180} -320 L ${sd * 148} -320 Q ${sd * 150} -440 ${sd * 126} -520 Z`} fill="#000" opacity={0.25} />
          <ellipse cx={sd * 164} cy={-296} rx={20} ry={30} fill={skin} />
        </g>
      ))}
      {/* Ash and mud: grey smears on the kurta, the hem dirtier. */}
      {[[-80, -480, 26, 14], [60, -420, 20, 30], [-30, -340, 34, 12], [96, -300, 22, 16], [-60, -200, 18, 26], [50, -120, 26, 18]].map(([x, y, rx, ry], i) => (
        <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={ash} opacity={0.32} transform={`rotate(${i * 37} ${x} ${y})`} />
      ))}
      <path d="M -134 -268 Q 0 -250 134 -268" stroke="#4a3a28" strokeWidth={10} fill="none" opacity={0.4} />
      {plain && (
        <g>
          <path d="M -40 -556 L 40 -556 L 34 -600 L -34 -600 Z" fill={skin} />
          <ellipse cx={0} cy={-668} rx={66} ry={80} fill={`rgb(${L(150)},${L(112)},${L(86)})`} />
          <path d="M -66 -680 Q -64 -752 0 -756 Q 64 -752 66 -680 Q 40 -716 0 -714 Q -40 -716 -66 -680 Z" fill="#141210" />
          <path d="M -40 -660 h 22 M 18 -660 h 22" stroke="#1a120c" strokeWidth={5} strokeLinecap="round" />
          <path d="M -26 -620 Q 0 -630 26 -620" stroke="#1a120c" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M -150 -552 Q -110 -590 -60 -560 L -80 -500 Q -120 -500 -150 -552 Z" fill={gamchha} />
          <path d="M -140 -556 Q -110 -582 -66 -560" stroke="#8a4a3a" strokeWidth={5} fill="none" opacity={0.5} />
        </g>
      )}
      {/* The gamchha over the head, hanging wet over the face onto the shoulders. Bowed = tipped forward. */}
      {!plain && <g transform={`translate(0 ${bow * 30}) rotate(${bow * 5} 0 -600)`}>
        <path d="M -138 -548 C -130 -600 -110 -626 -94 -654 C -100 -738 -54 -772 0 -772 C 54 -772 100 -738 94 -654 C 110 -626 130 -600 138 -548 Q 70 -566 0 -560 Q -70 -566 -138 -548 Z" fill={gamchha} />
        <path d="M -138 -548 C -130 -600 -110 -626 -94 -654 C -100 -738 -54 -772 0 -772 C 54 -772 100 -738 94 -654 C 110 -626 130 -600 138 -548 Q 70 -566 0 -560 Q -70 -566 -138 -548 Z" fill={`url(#sh-${id})`} />
        {/* Checked border stripe of the gamchha and its frayed hem. */}
        <path d="M -128 -568 Q 0 -586 128 -568" stroke="#8a4a3a" strokeWidth={6} fill="none" opacity={0.45} />
        <path d="M -96 -652 Q -74 -604 -84 -560 M 96 -652 Q 74 -604 84 -560" stroke="#00000040" strokeWidth={5} fill="none" />
        <ellipse cx={-60} cy={-740} rx={22} ry={12} fill={ash} opacity={0.3} />
        {/* Bowed: only the crown shows, the face side in shadow. */}
        <ellipse cx={0} cy={-640} rx={78} ry={70} fill="#000" opacity={bow * 0.42} />
        {/* Raised: the wet cloth clings: drooping, uneven eye sockets, a nose, a mouth hanging a little open,
            the cloth pulled in folds from them. */}
        <g opacity={lift}>
          <path d="M -62 -700 Q -40 -708 -10 -694 Q -14 -662 -36 -658 Q -60 -662 -62 -700 Z" fill={`url(#eh-${id})`} />
          <path d="M 58 -696 Q 38 -704 12 -690 Q 14 -662 34 -660 Q 56 -666 58 -696 Z" fill={`url(#eh-${id})`} />
          <path d="M -36 -658 Q -54 -620 -70 -572 M -20 -660 Q -24 -620 -30 -580 M 34 -660 Q 50 -618 64 -574 M 18 -658 Q 22 -620 26 -582" stroke="#00000040" strokeWidth={4} fill="none" />
          <path d="M -4 -686 Q -12 -660 -8 -644 Q 4 -638 12 -646" stroke="#00000066" strokeWidth={5} fill="none" />
          <path d="M -28 -612 Q -2 -626 26 -610 Q 0 -598 -28 -612 Z" fill="#050608" opacity={0.8} />
          {glint > 0 && [[-38, -674], [34, -672]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3} fill="#ff2a10" opacity={glint * 0.9} />)}
        </g>
      </g>}
    </g>
  );
};

// The bier on three shoulders, seen from the front as it comes up the lane: front-left, back-left and
// back-right are carried; the front-right corner has nobody under it, so it sags and its bamboo pole drags
// on the ground. A white shroud, marigold on top. Local coords: ground at y = 0, bearers ~780 tall.
// full: a real funeral by day: four ordinary mourners (plain), the front-right corner carried, nothing drags.
// child: someone small carrying the front-right corner (Part 2: Chutki), drawn with feet at the origin; the pole
// rests on her shoulder (~330 up), so that corner hangs low.
export const Bier: React.FC<{ t: number; id: string; lift: number; light?: number; glint?: number; full?: boolean; child?: React.ReactNode }> = ({ t, id, lift, light = 0.6, glint = 0, full = false, child }) => {
  // Three-quarter view so all three bearers read: front-left (A, nearest), back-left (B) and back-right (C),
  // further up the lane = higher and smaller. The front-right corner (D) has nobody: the right pole runs from
  // C's shoulder down through D and drags its front end on the ground (G).
  const sway = Math.sin(t * 1.3) * 3, bob = Math.sin(t * (full ? 4.2 : 2.1)) * 4, drag = Math.sin(t * 2.1) * 5;
  const A = [-190, -560], B = [-40, -628], C = [250, -640], G = child ? [60, -300] : [190 + drag, -4];
  const D = full ? [A[0] + (C[0] - B[0]), A[1] + (C[1] - B[1])] : child ? [100, -330] : [lerp(C[0], G[0], 0.42), lerp(C[1], G[1], 0.42)];
  return (
    <g transform={`translate(${sway} ${bob})`}>
      <g transform="translate(-144 -180) scale(0.8)"><Bearer id={`${id}b`} lift={lift} light={light * 0.8} glint={glint} plain={full} /></g>
      <g transform="translate(354 -180) scale(0.8)"><Bearer id={`${id}c`} lift={lift} light={light * 0.8} glint={glint} plain={full} /></g>
      {/* The two long poles and the frame between them. */}
      <path d={`M ${A[0] - 40} ${A[1] + 24} L ${B[0] + 40} ${B[1] - 24}`} stroke="#6b5030" strokeWidth={15} strokeLinecap="round" />
      {full
        ? <path d={`M ${C[0] + 30} ${C[1] - 18} L ${D[0] - 40} ${D[1] + 24}`} stroke="#6b5030" strokeWidth={15} strokeLinecap="round" />
        : <path d={`M ${C[0] + 30} ${C[1] - 18} L ${G[0]} ${G[1]}`} stroke="#6b5030" strokeWidth={15} strokeLinecap="round" />}
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}`} fill="#3a2a18" />
      {/* The shroud, tipped toward the empty corner. */}
      <path d={`M ${A[0]} ${A[1]} Q ${A[0] + 40} ${A[1] - 120} ${B[0]} ${B[1] - 20} Q ${(B[0] + C[0]) / 2} ${B[1] - 90} ${C[0]} ${C[1] - 10} Q ${C[0] + 30} ${(C[1] + D[1]) / 2} ${D[0]} ${D[1]} Q ${(A[0] + D[0]) / 2} ${(A[1] + D[1]) / 2 + 30} ${A[0]} ${A[1]} Z`} fill="#e9e5d8" />
      <path d={`M ${A[0] + 30} ${A[1] - 40} Q ${(A[0] + C[0]) / 2} ${B[1] - 60} ${C[0] - 20} ${C[1] - 20}`} stroke="#bdb6a2" strokeWidth={6} fill="none" />
      {/* Marigold garland across the shroud. */}
      {Array.from({ length: 16 }).map((_, k) => {
        const u = k / 15, x = lerp(A[0] + 20, D[0] - 10, u) + Math.sin(u * Math.PI) * 60, y = lerp(A[1] - 70, D[1] - 40, u) - Math.sin(u * Math.PI) * 50;
        return <circle key={k} cx={x} cy={y} r={11} fill={k % 3 ? '#e8801a' : '#f2c12e'} />;
      })}
      <g transform="translate(-320 0)"><Bearer id={`${id}a`} lift={lift} light={light} glint={glint} plain={full} /></g>
      {full
        ? <g transform={`translate(${D[0] + 150} 0)`}><Bearer id={`${id}d`} lift={lift} light={light} plain /></g>
        : child
          ? <g transform={`translate(${D[0] + 50} 0)`}>{child}</g>
          : <ellipse cx={G[0]} cy={2} rx={42} ry={8} fill="#000" opacity={0.45} />}
      {child && <path d={`M ${C[0] + 30} ${C[1] - 18} L ${G[0]} ${G[1]}`} stroke="#6b5030" strokeWidth={15} strokeLinecap="round" />}
    </g>
  );
};

// ---------- Shots ----------

// Hook: lying in a dark room, looking down the sheet at your own feet: two bare feet, toes up, pointing at a
// closed door with lamplight in its crack and under it. pass 0..1: a shadow crosses the light under the door.
export const BedFeet: React.FC<{ t: number; p: number; pass: number }> = ({ t, p, pass }) => (
  <Zoom z={1 + p * 0.12} cx={540} cy={1100}>
    <BanarasDoor t={t} under={0.85} crack={0.8} pass={pass} />
    <rect width={1080} height={1920} fill="#000" opacity={0.25} />
    {/* The sheet over the legs, from the bottom of the frame to the feet. */}
    <path d="M 120 1920 Q 300 1700 420 1580 L 660 1580 Q 780 1700 960 1920 Z" fill="#3c4250" />
    <path d="M 300 1920 Q 430 1720 470 1600 M 780 1920 Q 650 1720 610 1600" stroke="#262b35" strokeWidth={10} fill="none" />
    <path d="M 400 1600 Q 540 1560 680 1600" stroke="#5a6070" strokeWidth={6} fill="none" opacity={0.7} />
    {/* Two bare feet, toes up, rim-lit by the light under the door. */}
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${540 + sd * 72} 1590) scale(${sd} 1)`}>
        {/* Heel at the bottom, the sole facing the door, toes up and splayed a little. */}
        <path d="M -30 10 Q -42 -50 -40 -96 Q -36 -128 0 -132 Q 36 -128 42 -96 Q 46 -50 32 10 Z" fill="#5c3e2c" />
        <path d="M -40 -96 Q -36 -128 0 -132 Q 36 -128 42 -96" stroke="#ffb547" strokeWidth={5} fill="none" opacity={0.7} />
        {[[-30, -134, 9], [-14, -142, 9], [2, -146, 10], [20, -146, 12], [36, -136, 10]].map(([x, y, r], k) => (
          <g key={k}>
            <ellipse cx={x} cy={y} rx={r * 0.8} ry={r} fill="#6a4834" />
            <path d={`M ${x - r * 0.7} ${y - r * 0.4} Q ${x} ${y - r * 1.2} ${x + r * 0.7} ${y - r * 0.4}`} stroke="#ffb547" strokeWidth={3} fill="none" opacity={0.6} />
          </g>
        ))}
        <path d="M -24 -60 Q 0 -50 24 -62" stroke="#3a281c" strokeWidth={3} fill="none" opacity={0.6} />
      </g>
    ))}
  </Zoom>
);

// The lane by day: haze, the kafan shops, marigold strings, people passing. p pushes in.
export const GaliDay: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1.02 + p * 0.1} cx={540} cy={980}>
    <Lane t={t} id="gd" pal={DAY} />
    <Crowd t={t} />
    <FogBank t={t} y={1000} id="gdf" opacity={0.35} spread={180} color="#e8e0cc" />
    <Ash t={t} n={40} color="#8c867a" opacity={0.35} speed={0.6} />
  </Zoom>
);

// Amma at her upstairs window: old plaster with moss, a dark wooden frame covered in chalk tally marks
// (four strokes and a slash, hundreds of them), and her face in the dark of the room. p pushes in to her eyes.
// fresh 0..1: three new chalk strokes drawn one after another on the sill (Part 1: she counts the family —
// three, not four; never mentioned). zc: where the push-in aims.
export const AmmaWindow: React.FC<{ t: number; p: number; talk: number; look?: number; fresh?: number; zc?: [number, number] }> = ({ t, p, talk, look = 0, fresh = -1, zc = [540, 880] }) => (
  <Zoom z={1 + p * 0.35} cx={zc[0]} cy={zc[1]}>
    <rect width={1080} height={1920} fill="#7a6a56" />
    {Array.from({ length: 14 }).map((_, i) => (
      <path key={i} d={`M ${(i * 97) % 1080} ${(i * 211) % 600} q ${10 + (i % 3) * 8} 300 ${-6 + (i % 4) * 5} ${500 + (i % 5) * 120}`} stroke="#3e4a2c" strokeWidth={14 + (i % 4) * 8} opacity={0.25} fill="none" />
    ))}
    <rect x={200} y={420} width={680} height={900} fill="#2a1a10" />
    <rect x={250} y={470} width={580} height={800} fill="#07080b" />
    <Glow id="awg" cx={540} cy={1000} r={520} opacity={0.18} color="#c9b58a" />
    <defs><clipPath id="awc"><rect x={250} y={470} width={580} height={800} /></clipPath></defs>
    <g clipPath="url(#awc)"><Dadi cx={540} cy={900} s={0.78} t={t} id="awd" talk={talk} look={look} lantern={false} /></g>
    {/* Chalk tallies on the frame: groups of four with a slash, all the way round. */}
    <g stroke="#e8e4d8" strokeWidth={4} strokeLinecap="round" opacity={0.85}>
      {Array.from({ length: 18 }).map((_, r) => [0, 1].map((c) => {
        const x0 = c ? 840 : 206, y0 = 440 + r * 48;
        return (
          <g key={`${r}${c}`}>
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${x0 + 4 + k * 8} ${y0} v 30`} />)}
            <path d={`M ${x0} ${y0 + 26} L ${x0 + 34} ${y0 + 4}`} />
          </g>
        );
      }))}
      {Array.from({ length: 14 }).map((_, r) => (
        <g key={`t${r}`}>
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${230 + r * 46 + k * 8} 426 v 30`} />)}
          <path d={`M ${226 + r * 46} 452 L ${260 + r * 46} 430`} />
        </g>
      ))}
    </g>
    <rect x={180} y={1300} width={720} height={40} fill="#3a2414" />
    {fresh >= 0 && (
      <g stroke="#ffffff" strokeWidth={6} strokeLinecap="round">
        {[0, 1, 2].map((k) => {
          const q = clamp01(fresh * 3 - k);
          return q > 0 ? <path key={k} d={`M ${560 + k * 16} 1306 v ${26 * q}`} opacity={0.95} /> : null;
        })}
        {fresh > 0 && <circle cx={560 + Math.min(2, Math.floor(fresh * 3)) * 16} cy={1306 + 26 * clamp01(fresh * 3 - Math.floor(fresh * 3))} r={5} fill="#f4efe0" stroke="none" />}
      </g>
    )}
  </Zoom>
);

// The lane at night: fog, ash, every shutter down, two windows faintly lit; the bier coming up the lane on
// three shoulders. d = how far down the lane it is (0.9 far → 0.3 close); lift raises the bearers' heads.
export const GaliNight: React.FC<{ t: number; d: number; lift: number; z?: number; child?: React.ReactNode }> = ({ t, d, lift, z = 1, child }) => {
  const s = scaleAt(d);
  return (
    <Zoom z={z} cx={540} cy={1100}>
      <Lane t={t} id="gn" pal={NIGHT} night />
      <Glow id="gnm" cx={540} cy={760} r={420} opacity={0.12} color="#9fb4d6" />
      <FogBank t={t} y={1150} id="gnf" opacity={0.45} spread={200} color="#6a7a9a" />
      <g transform={`translate(540 ${GROUND(d)}) scale(${s})`}>
        <Bier t={t} id="gnb" lift={lift} light={0.55} child={child} />
      </g>
      <FogBank t={t} y={1700} id="gnf2" opacity={0.35} spread={160} color="#5a6a8a" />
      <Ash t={t} n={80} />
    </Zoom>
  );
};

// The register at Manikarnika: an old ledger under a lantern, the top of the page burnt away (column names
// gone), rows of entries in ink; one row: a name lost under a ghee-and-ash stain… then "मनु मिश्रा", and a red
// line drawn through it. strike 0..1 draws the red line; p pushes in.
export const Register: React.FC<{ t: number; p: number; strike: number }> = ({ t, p, strike }) => {
  const fl = 0.8 + 0.2 * noise2D('rgl', t * 6, 0);
  return (
    <Zoom z={1 + p * 0.25} cx={560} cy={1080}>
      <rect width={1080} height={1920} fill="#0b0805" />
      <rect x={0} y={1500} width={1080} height={420} fill="#2a1a0e" />
      <Glow id="rgg" cx={160} cy={500} r={1100} opacity={0.32 * fl} />
      {/* The open ledger. */}
      <g transform="rotate(-4 540 1050)">
        <path d="M 120 520 L 960 500 L 990 1580 L 100 1600 Z" fill="#d9c9a0" />
        <path d="M 540 510 L 545 1590" stroke="#8a7a58" strokeWidth={6} />
        {/* Burnt top edge: no column names left. */}
        <path d="M 110 510 L 970 490 L 975 640 Q 900 600 840 650 Q 760 590 680 640 Q 600 600 520 655 Q 430 600 360 650 Q 280 605 200 645 Q 150 615 112 640 Z" fill="#120a05" />
        <path d="M 112 640 Q 150 615 200 645 Q 280 605 360 650 Q 430 600 520 655 Q 600 600 680 640 Q 760 590 840 650 Q 900 600 975 640" stroke="#ff7a2a" strokeWidth={4} fill="none" opacity={0.55 * fl} />
        {/* Ruled rows of old entries (illegible scribble). */}
        {Array.from({ length: 15 }).map((_, r) => (
          <g key={r}>
            <path d={`M 130 ${700 + r * 58} L 960 ${690 + r * 58}`} stroke="#9a8a66" strokeWidth={2} />
            {r !== 7 && [0, 1].map((c) => (
              <path key={c} d={`M ${150 + c * 420} ${690 + r * 58} q 20 -14 40 0 t 40 0 t 40 0 t 40 0 t 40 -4 t 40 4 t 30 0`} stroke="#2a2016" strokeWidth={3} fill="none" opacity={0.75} />
            ))}
          </g>
        ))}
        {/* The row: a stain where the first name was… */}
        <ellipse cx={300} cy={1092} rx={150} ry={34} fill="#6b5232" opacity={0.75} />
        <ellipse cx={330} cy={1098} rx={90} ry={22} fill="#4a3620" opacity={0.6} />
        {/* …and Manu's name. */}
        <text x={600} y={1102} fontFamily={FONT.pen} fontWeight={700} fontSize={64} fill="#1a120b">मनु मिश्रा</text>
        {strike > 0.01 && <path d={`M 590 1080 L ${590 + 310 * strike} ${1080 - 6 * strike}`} stroke="#c0141c" strokeWidth={9} strokeLinecap="round" />}
      </g>
      <rect width={1080} height={1920} fill="#000" opacity={0.15 + 0.08 * (1 - fl)} />
    </Zoom>
  );
};

// ⚡ The flashes, each lit white for an instant. k = 0: the three of them right in front of you, heads up;
// k = 1: under the door, three pairs of bare feet standing still in the light; k = 2: one hood, filling the
// frame, two red points deep in the eye hollows.
export const FlashHoods: React.FC<{ t: number; k: number }> = ({ t, k }) => {
  if (k === 1) {
    return (
      <g>
        <BanarasDoor t={t} under={1} crack={0.9} pairs={3} />
        {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={330 + i * 50 + (i % 2) * 14} cy={1580 + (i % 3) * 14} r={9} fill={i % 3 ? '#e8801a' : '#f2c12e'} />)}
      </g>
    );
  }
  const z = k === 0 ? 1 : 2.0;
  return (
    <g>
      <rect width={1080} height={1920} fill="#04050a" />
      <Glow id={`fhg${k}`} cx={540} cy={700} r={900} opacity={0.35} color="#dfe8ff" />
      <Zoom z={z} cx={540} cy={k === 0 ? 1180 : 1010}>
        {[-1, 1, 0].map((i) => (
          <g key={i} transform={`translate(${540 + i * 300} ${1900 + Math.abs(i) * 60}) scale(${(1.3 - Math.abs(i) * 0.12) * 0.8} ${1.3 - Math.abs(i) * 0.12})`}>
            <Bearer id={`fh${k}${i}`} lift={1} light={i === 0 ? 1 : 0.75} glint={k === 2 ? 1 : 0} />
          </g>
        ))}
      </Zoom>
      <rect width={1080} height={1920} fill="url(#fhv)" />
      <defs>
        <radialGradient id="fhv" cx="50%" cy="45%" r="70%">
          <stop offset="55%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.85} />
        </radialGradient>
      </defs>
    </g>
  );
};

// End of the trailer: back in the dark room. Through the gap between the two door leaves, the end of a
// bamboo pole slides in… and comes to rest on the shoulder of the boy in the woollen cap, seen from behind.
// p 0..1 = how far the pole has come in.
// kid: something drawn over his shoulder after the pole (Part 2: Chutki in his arms, looking at us); kz pushes in on her.
export const PoleDoor: React.FC<{ t: number; p: number; kid?: React.ReactNode; kz?: number }> = ({ t, p, kid, kz = 0 }) => {
  // The pole comes out of the gap at (540, 1000) and ends on his right shoulder (viewer's right, he faces
  // the door) at (900, 1655). w = its thickness, growing as it comes toward us.
  const ex = lerp(540, 900, p), ey = lerp(1000, 1655, p), w = lerp(10, 52, p);
  return (
    <Zoom z={1 + kz * 0.9} cx={lerp(540, 590, kz)} cy={lerp(960, 1430, kz)}>
      <BanarasDoor t={t} under={0.5} crack={0.7} dark={0.25} />
      {/* The boy from behind: shoulders, the back of a head in a knitted woollen cap. */}
      <path d="M 380 1920 Q 400 1700 560 1660 Q 700 1630 860 1650 Q 1000 1680 1040 1920 Z" fill="#0b0d12" />
      <ellipse cx={710} cy={1520} rx={112} ry={126} fill="#0d0f14" />
      <path d="M 596 1525 Q 604 1372 710 1366 Q 816 1372 824 1525 Q 710 1494 596 1525 Z" fill="#2a2f3a" />
      <path d="M 596 1525 Q 710 1494 824 1525 L 826 1556 Q 710 1526 594 1556 Z" fill="#3a404d" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${622 + i * 25} 1384 L ${618 + i * 26} 1522`} stroke="#1c2029" strokeWidth={4} opacity={0.6} />)}
      {/* The pole, on top of everything, thicker as it comes toward us; its cut end rests on the shoulder. */}
      <polygon points={`540,${1000 - 5} 540,${1000 + 5} ${ex + w * 0.25},${ey + w / 2} ${ex - w * 0.25},${ey - w / 2}`} fill="#7a5a34" />
      <path d={`M 540 1000 L ${ex} ${ey}`} stroke="#a8804e" strokeWidth={Math.max(2, w * 0.18)} opacity={0.5} />
      {p > 0.98 && (
        <g>
          <ellipse cx={ex} cy={ey} rx={w * 0.5} ry={w * 0.42} fill="#8a6a40" />
          <ellipse cx={ex} cy={ey} rx={w * 0.3} ry={w * 0.25} fill="#4a3420" />
        </g>
      )}
      {kid}
    </Zoom>
  );
};

// Title / end card backdrop: black, ash falling, the lane faint behind.
export const TitleBg: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#05070c" />
    <g opacity={0.22}><Lane t={t} id="tb" pal={NIGHT} night shops={false} /></g>
    <FogBank t={t} y={1700} id="tbf" opacity={0.35} spread={140} />
    <Ash t={t} n={60} opacity={0.45} />
  </g>
);

export { clamp01 };
