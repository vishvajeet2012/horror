// बत्ती मत बुझाना — PART 4 "ढाणी की बत्तियाँ" (HauntedToons, Story 7), SVG animation version matching Part 1 & Part 2.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { noise2D } from '@remotion/noise';
import tlData from '../generated/S7P4.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { DadiLamp7, DimWall, NightWall7 } from '../lib/bm-p1';
import {
  ChachaDoor4,
  ChaseDunes4,
  DibriDoor4,
  DunesWalk4,
  HomeArrival4,
  HutCrack4,
  KakaClose4,
  LanternOil4,
  LateShadow4,
  MunniAwake4,
  PehraWall4,
  RamdevRoom4,
  SandShadow4,
  WallPrisoners4,
  WindowDhani4,
} from '../lib/bm-p4';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg;
const w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const LOOP = 0.6;

export const K = {
  hook: s('s7p4-hook').start,
  hookEnd: s('s7p4-hook').end,
  pop: w('s7p4-hook', 'जिस') - 0.05,
  title: s('s7p4-hook').end + 0.15,
  pehra: s('s7p4-pehra').start - 0.1,
  tel: tl.scene('tel').start,
  dadi: s('s7p4-dadi-tel').start + 0.6,
  chacha: w('s7p4-dadi-tel', 'भैरू') - 0.15,
  chal: s('s7p4-chal').start - 0.4,
  dibri: w('s7p4-chal', 'डिबरी') - 0.2,
  door: s('s7p4-chal').end + 0.15,
  ret: s('s7p4-chal').end + 0.6,
  sand: s('s7p4-dhani2').end + 0.4,
  turn: s('s7p4-kadam').start - 2.2,
  extra: w('s7p4-kadam', 'एक') - 0.35,
  hut: s('s7p4-kadam').end + 0.3,
  js1: s('s7p4-oont').start,
  kundi: s('s7p4-oont').start + 2.3,
  inside: s('s7p4-parivaar').start - 0.4,
  tel1: s('s7p4-tel1').start - 0.2,
  kaka: s('s7p4-kaka').start - 0.2,
  chorus1: s('s7p4-chorus1-a').start,
  parson: s('s7p4-parson').start,
  saikdon: s('s7p4-saikdon').start - 0.3,
  push: s('s7p4-saikdon').end + 0.2,
  headTurn: s('s7p4-saikdon').end + 2.4,
  js2: s('s7p4-saikdon').end + 5.0,
  chase: s('s7p4-saikdon').end + 5.6,
  home: s('s7p4-bhaaga').end + 0.8,
  falseTurn: s('s7p4-pahunch').end + 0.6,
  lower: s('s7p4-pahunch').end + 2.2,
  js3: s('s7p4-pair').start - 1.2,
  pairEnd: s('s7p4-pair').end,
  kundiIn: s('s7p4-pair').end + 0.4,
  count: s('s7p4-gina').start - 0.6,
  haath: s('s7p4-haath').start - 0.3,
  raise: w('s7p4-haath', 'उठाया'),
  haathEnd: s('s7p4-haath').end,
  knocks: [0, 0.7, 1.4].map((d) => s('s7p4-haath').end + 1.6 + d),
  munni2: s('s7p4-munni2').start - 0.4,
  last: s('s7p4-munni2').end + 0.5,
  cta: s('s7p4-cta').start,
  end: tl.duration,
};

const SEAM = END - LOOP;
const LAG = 1.0;

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= SEAM) {
    return (
      <g>
        <PehraWall4 t={t} id="seam" z={1.04} dim={0.08} />
        <rect width={1080} height={1920} fill="#000" opacity={1 - prog(t, SEAM, END - 0.25)} />
      </g>
    );
  }
  if (t < K.hook - 0.3) return <PehraWall4 t={t} id="hk0" z={1 + ease(prog(t, 0, K.hook)) * 0.06} dim={0.08} />;
  if (t < K.title) return <WindowDhani4 t={t} p={prog(t, K.hook - 0.3, K.title)} z={1.06} />;
  if (t < K.pehra) return <DimWall t={t} k={0.14} shadows={false} />;
  if (t < K.tel) return <PehraWall4 t={t} id="phr" z={1.1 + ease(prog(t, K.pehra, K.tel)) * 0.14} fx={570} fy={1120} dawn={prog(t, K.pehra + 1.5, K.tel)} />;
  if (t < K.dadi) return <LanternOil4 t={t} p={prog(t, K.tel, K.dadi)} />;
  if (t < K.chacha) return <DadiLamp7 t={t} k={0.78} droop={0} z={1.12 + prog(t, K.dadi, K.chacha) * 0.12} fy={1320} />;
  if (t < K.chal) return <ChachaDoor4 t={t} p={prog(t, K.chacha, K.chal)} />;
  if (t < K.ret) return <DibriDoor4 t={t} p={prog(t, K.chal, K.dibri + 0.8)} doorOpen={prog(t, K.door, K.ret)} walkOut={prog(t, K.door + 0.1, K.ret)} />;
  if (t < K.sand) return <DunesWalk4 t={t} p={prog(t, K.ret, K.sand)} />;
  if (t < K.hut) {
    const other = t < K.turn ? 1 : 1 - prog(t, K.turn, K.turn + 0.25);
    return <SandShadow4 t={t} p={prog(t, K.sand, K.hut)} other={other} stopped={t >= K.turn} extraStep={prog(t, K.extra, K.extra + 0.45)} />;
  }
  if (t < K.inside) return <HutCrack4 t={t} p={prog(t, K.hut, K.js1)} eye={t >= K.js1 && t < K.kundi - 0.2 ? 1 : 0} openDoor={prog(t, K.kundi, K.inside)} />;
  if (t < K.tel1) return <RamdevRoom4 t={t} id="rk1" z={1 + prog(t, K.inside, K.tel1) * 0.12} />;
  if (t < K.kaka) return <DibriDoor4 t={t} p={1} doorOpen={1} walkOut={0} />;
  if (t < K.chorus1) return <KakaClose4 t={t} mouth={prog(t, s('s7p4-kaka').start, s('s7p4-kaka').end)} z={1.04 + prog(t, K.kaka, K.chorus1) * 0.08} talk />;
  if (t < K.parson) {
    return <RamdevRoom4 t={t} id="rk2" z={1.14 + prog(t, K.chorus1, K.parson) * 0.16} fx={540} fy={1180} mouth={0.55 + 0.45 * Math.abs(Math.sin(t * 10))} />;
  }
  if (t < K.saikdon) {
    const fl = t < K.parson + 1.6 ? 0.25 : 0.72 * Math.max(0, Math.sin((t - K.parson - 1.5) * 3));
    return <RamdevRoom4 t={t} id="rk3" z={1.25} fx={540} fy={1160} matchFlash={fl} />;
  }
  if (t < K.push) return <WallPrisoners4 t={t} z={1 + prog(t, K.saikdon, K.push) * 0.14} headTurn={0} reach={0} />;
  if (t < K.headTurn) return <KakaClose4 t={t} mouth={0} z={1.06 + prog(t, K.push, K.headTurn) * 0.24} />;
  if (t < K.js2 + 0.12) {
    return <WallPrisoners4 t={t} z={1.18 + prog(t, K.headTurn, K.js2) * 0.14} headTurn={prog(t, K.headTurn, K.headTurn + 1.9)} reach={prog(t, K.js2 - 0.38, K.js2 + 0.08)} />;
  }
  if (t < K.chase) return <rect width={1080} height={1920} fill="#000" />;
  if (t < K.home) {
    let steps = 0;
    for (let x = K.chase; x < t; x += 1.25) steps++;
    const near = Math.min(1, steps * 0.12);
    const dip = (noise2D('dib4', t * 4.5, 0) + 1) / 2;
    return <ChaseDunes4 t={t} flame={0.9 - dip * 0.48} near={near} />;
  }
  if (t < K.falseTurn) return <HomeArrival4 t={t} phase="approach" />;
  if (t < K.lower) return <HomeArrival4 t={t} phase="falseTurn" />;
  if (t < K.kundiIn) {
    const r = interpolate(t, [K.lower, K.js3, K.js3 + 0.22], [180, 320, 680], clamp);
    const slam = prog(t, K.js3 + 0.4, K.js3 + 0.75);
    return <HomeArrival4 t={t} phase={t >= K.js3 + 0.4 ? 'slam' : 'feet'} radius={r} feetOp={prog(t, K.js3 - 0.15, K.js3 + 0.1)} slam={slam} />;
  }
  if (t < K.haath) {
    const c = Math.floor(prog(t, K.count, K.haath - 0.5) * 7);
    return <NightWall7 t={t} id="hm4" lit={0.72} z={1.06 + prog(t, K.kundiIn, K.haath) * 0.08} badki={1} glowAt={Math.min(6, c)} glowAmt={0.65} hold={false} droop={0.5} />;
  }
  if (t < K.munni2) {
    const dUp = prog(t, K.raise, K.raise + 0.35);
    const sUp = prog(t, K.raise + LAG, K.raise + LAG + 0.4);
    const knock = K.knocks.reduce((m, at) => Math.max(m, interpolate(t, [at, at + 0.06, at + 0.36], [0, 1, 0], clamp)), 0);
    return <LateShadow4 t={t} z={1 + prog(t, K.haath, K.munni2) * 0.12} deepuUp={dUp} shadowUp={sUp} knock={knock} />;
  }
  if (t < K.last) return <MunniAwake4 t={t} z={1.06 + prog(t, K.munni2, K.last) * 0.16} />;
  if (t < K.cta - 0.3) return <rect width={1080} height={1920} fill="#000" />;
  return <DimWall t={t} k={0.14} shadows={false} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) {
    if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.55, 0.55, 1], clamp));
  }
  return d;
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; bed?: boolean }> = ({
  src,
  at,
  until,
  vol = 1,
  fadeIn = 0,
  fadeOut = 0,
  loop,
  bed,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps;
    const tAbs = at + local;
    let v = vol;
    if (bed) v *= duck(tAbs);
    if (fadeIn > 0) v *= Math.min(1, local / fadeIn);
    if (fadeOut > 0 && until !== undefined) v *= Math.min(1, Math.max(0, (until - tAbs) / fadeOut));
    return Math.max(0, Math.min(1, v));
  };
  return (
    <Sequence from={Math.round(at * fps)} durationInFrames={dur} layout="none" name={src.split('/').pop()}>
      <Html5Audio src={staticFile(src)} volume={volume} loop={loop} />
    </Sequence>
  );
};

const F = 'soundeffect/foley/';
const HU = 'soundeffect/human/';
const I = 'soundeffect/impacts/';
const CHASE_STEPS = (() => {
  const out: number[] = [];
  for (let x = K.chase; x < K.home - 0.3; x += 0.32) out.push(x);
  return out;
})();

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={0} until={K.door} vol={0.2} loop fadeOut={0.3} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={0} until={K.hook} vol={0.22} loop />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.hook} until={K.title + 0.3} vol={0.2} fadeIn={0.3} fadeOut={0.3} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={K.hook + 1.2} until={K.title} vol={0.22} fadeOut={0.5} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.pop} vol={0.32} />
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.42} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.pehra} until={K.door} vol={0.18} loop />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.title} until={K.cta} vol={0.18} loop fadeIn={1.2} fadeOut={0.8} />
      <Cue src={`${F}diya-ignite.wav`} at={K.dibri + 0.4} vol={0.75} />
      <Cue src={`${F}creaky-door-open.mp3`} at={K.door} vol={0.55} />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.door + 0.2} until={K.inside} vol={0.24} fadeIn={0.4} fadeOut={0.4} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.ret} until={K.inside} vol={0.28} loop />
      <Cue src={`${F}walking-on-stones.mp3`} at={K.ret + 0.4} until={K.extra - 0.6} vol={0.24} fadeOut={0.3} />
      <Cue src={`${F}barefoot-steps.wav`} at={K.sand + 0.6} until={K.turn} vol={0.42} fadeOut={0.2} />
      <Cue src={`${F}barefoot-steps.wav`} at={K.extra} until={K.extra + 0.48} vol={0.8} fadeOut={0.1} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 1.8} vol={0.92} fadeOut={0.6} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.js1 + 0.35} until={K.kundi + 0.5} vol={0.14} fadeOut={0.6} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.kundi} vol={0.7} />
      <Cue src={`${F}creaky-door-open.mp3`} at={K.kundi + 0.6} vol={0.52} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.inside} until={K.chase} vol={0.24} loop />
      <Cue bed src={`${HU}sobbing-in-fear.mp3`} at={K.saikdon} until={K.js2} vol={0.22} fadeIn={0.7} fadeOut={0.2} />
      <Cue bed src="sound/drones/creepy-organ-drone.mp3" at={K.chorus1} until={K.js2} vol={0.18} fadeIn={1.4} fadeOut={0.2} />
      <Cue src={`${F}neck-creak.wav`} at={K.headTurn + 0.3} vol={0.58} />
      <Cue src={`${HU}monster-scream.mp3`} at={K.js2} until={K.js2 + 1.0} vol={0.5} fadeOut={0.3} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} until={K.js2 + 2.0} vol={1} fadeOut={0.7} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={0.85} />
      <Cue src={`${HU}fast-heartbeat.mp3`} at={K.chase} until={K.home + 1} vol={0.42} fadeOut={0.8} />
      <Cue src={`${HU}strong-breathing.mp3`} at={K.chase + 0.3} until={K.home + 2} vol={0.4} fadeOut={1} />
      {CHASE_STEPS.map((at, i) => (
        <Cue key={i} src={`${F}walking-on-stones.mp3`} at={at} until={at + 0.25} vol={0.32} />
      ))}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.chase} until={K.lower} vol={0.2} fadeOut={0.5} />
      <Cue src={`${F}door-creak-wind.mp3`} at={K.falseTurn} until={K.lower} vol={0.4} fadeOut={0.4} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3} until={K.js3 + 1.8} vol={1} fadeOut={0.6} />
      <Cue src={`${I}door-bang.wav`} at={K.js3 + 0.4} vol={1} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.js3 + 0.6} until={K.pairEnd} vol={0.14} fadeOut={1} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.kundiIn} vol={0.82} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.kundiIn} until={K.last} vol={0.18} loop />
      {K.knocks.map((at, i) => (
        <Cue key={`k${i}`} src={i % 2 ? `${F}wood-tak.wav` : `${F}wood-tak-2.wav`} at={at} vol={0.88} />
      ))}
      <Cue src={`${I}sub-boom.wav`} at={K.knocks[0]} vol={0.7} />
      <Cue src={`${F}wood-tak.wav`} at={K.last} vol={1} />
      <Cue src={`${I}sub-boom.wav`} at={K.last} vol={0.88} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.cta - 0.4} until={END} vol={0.12} loop fadeIn={0.8} fadeOut={0.5} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={SEAM - 0.3} until={END} vol={0.28} fadeIn={0.35} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={SEAM - 0.3} until={END} vol={0.22} fadeIn={0.35} />
    </>
  );
};

// ---------- Text (matched to Part 1 & Part 2) ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const RED = '#c0141c';
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute',
  left: 60,
  width: 960,
  textAlign: 'center',
  fontFamily: font,
  fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size,
  lineHeight: 1.25,
  color,
  textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

const Brand: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      top: 140,
      width: 1080,
      textAlign: 'center',
      fontFamily: FONT.caption,
      fontWeight: 800,
      fontSize: 26,
      color: '#ffffff',
      opacity: 0.3,
      textShadow: OUTLINE,
      letterSpacing: 1,
    }}
  >
    @hauntedtoons.horror
  </div>
);

const Pill: React.FC<{ label: string; opacity: number; top?: number; red?: boolean; size?: number; dx?: number }> = ({
  label,
  opacity,
  top = 260,
  red,
  size = 46,
  dx = 0,
}) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity, transform: `translateX(${dx}px)` }}>
    <div
      style={{
        fontFamily: FONT.caption,
        fontWeight: 800,
        fontSize: size,
        color: '#fff',
        padding: '6px 30px',
        borderRadius: 14,
        border: red ? `4px solid ${RED}` : 'none',
        background: red ? 'rgba(120,10,16,0.6)' : 'rgba(5,7,12,0.6)',
        textShadow: OUTLINE,
        letterSpacing: 1,
      }}
    >
      {label}
    </div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  {
    const hk = t < K.cta - 0.5 ? interpolate(t, [K.hookEnd + 0.05, K.hookEnd + 0.2], [1, 0], clamp) : prog(t, SEAM, END - 0.25);
    if (hk > 0) {
      const red = t < K.cta - 0.5 ? interpolate(t, [K.pop - 0.05, K.pop + 0.12], [0, 1], clamp) : 0;
      els.push(
        <div key="hk" style={{ position: 'absolute', top: 390, left: 60, width: 960, opacity: hk }}>
          <div style={{ ...text(86, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>
            आज रात… खिड़की<br />से देखना…
          </div>
          <div
            style={{
              ...text(76, RED, FONT.title),
              position: 'relative',
              left: 0,
              marginTop: 14,
              opacity: red,
              textShadow: redGlow,
              transform: `scale(${1.2 - 0.2 * red})`,
            }}
          >
            जहाँ रात भर बत्ती जलती है…<br />वहाँ कोई सोता नहीं।
          </div>
        </div>,
        <div key="hp" style={{ ...text(34, '#cfd8e6'), top: 1760, opacity: hk * 0.8 }}>
          🎧 हेडफ़ोन लगाकर सुनें
        </div>,
      );
    }
  }
  const recap = t < K.cta - 0.5 ? fade(t, 0, s('s7p4-recap').end + 0.25, 0.2) : 0;
  if (recap > 0) els.push(<Pill key="rc" label="पिछले भाग में…" opacity={recap * 0.9} top={250} size={36} />);

  if (t >= K.title && t < K.pehra) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.15], [0, 1], clamp) * interpolate(t, [K.pehra - 0.15, K.pehra], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(146, '#f4f4f4', FONT.title), top: 470, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>
        बत्ती मत बुझाना
      </div>,
      <div key="t3" style={{ ...text(60, '#ff3b3b'), top: 690, opacity: a(0.08), textShadow: redGlow }}>
        PART 4 · ढाणी की बत्तियाँ
      </div>,
      <Pill key="t4" label="🔴 रात 4/10 · लोग 6 · परछाइयाँ 7" opacity={a(0.14)} top={795} red size={42} />,
      <Pill key="t5" label="तेल: थोड़ा सा" opacity={a(0.2)} top={895} size={40} />,
    );
  }
  const telCk = fade(t, K.tel, K.dadi + 1.2, 0.2);
  if (telCk > 0) els.push(<Pill key="ckTel" label="तेल: थोड़ा सा" opacity={telCk} top={290} red size={46} />);
  const cntCk = fade(t, K.count, K.haath, 0.2);
  if (cntCk > 0) els.push(<Pill key="ckCnt" label="लोग 6 · परछाइयाँ 7" opacity={cntCk} top={290} size={46} />);

  if (t >= K.cta - 0.4) {
    const out = 1 - prog(t, SEAM - 0.35, SEAM);
    const a = (d: number, len = 0.38) => interpolate(t, [K.cta - 0.4 + d, K.cta - 0.4 + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(54, '#f4f4f4', FONT.title), top: 340, opacity: a(0.05) }}>
        आपकी परछाईं… आपके साथ ही चलती है ना?
      </div>,
      <div key="e2" style={{ ...text(42, '#cfd8e6'), top: 500, opacity: a(0.35) }}>
        कमेंट करो 👇
      </div>,
      <Pill key="e3" label="🔴 रात 4/10" opacity={a(0.6)} top={590} red size={50} />,
      <div key="nx" style={{ position: 'absolute', top: 730, left: 60, width: 960, opacity: a(0.95) }}>
        <div style={{ ...text(96, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 5 में…</div>
        <div style={{ ...text(72, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 8 }}>
          दीपू की परछाईं<br />पीछे क्यों रह गई?
        </div>
      </div>,
      <div key="e4" style={{ ...text(56), top: 1120, opacity: a(1.35) }}>
        @hauntedtoons.horror
      </div>,
      <div key="e5" style={{ position: 'absolute', top: 1220, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(1.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 48, color: '#fff', padding: '10px 36px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>
          FOLLOW करो · ताकि PART 5 मिस न हो
        </div>
      </div>,
    );
  }
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {els}
      <Brand />
    </AbsoluteFill>
  );
};

// ---------- Composition ----------

export const S7Part4Anim: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= K.js1 && t < K.js1 + 0.38;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.42;
  const knock = K.knocks.some((k) => t >= k && t < k + 0.25) || (t >= K.last && t < K.last + 0.3);
  const chasing = t >= K.chase && t < K.home;
  const shake = hit2 ? 36 : hit3 ? 30 : hit1 ? 26 : knock ? 18 : chasing ? 8 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={chasing ? 0.08 : 0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill style={{ filter: 'brightness(1.7) contrast(1.12)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <Shot t={t} />
            </svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.title} color="#ff2020" peak={0.22} dur={0.3} />
      <ColorFlash t={t} at={K.js1} color="#ff2020" peak={0.42} dur={0.2} />
      <ColorFlash t={t} at={K.js2} color="#ff2020" peak={0.5} dur={0.3} />
      <ColorFlash t={t} at={K.js3} color="#ffffff" peak={0.42} dur={0.22} />
      <ColorFlash t={t} at={K.knocks[0]} color="#ff2020" peak={0.2} dur={0.2} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t < K.cta - 0.35 && !(t >= K.title && t < K.pehra) ? <Captions t={t} tl={tl} hidden={['s7p4-hook', 's7p4-cta']} top={1530} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};

