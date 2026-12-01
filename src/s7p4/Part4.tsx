// Story 7 "बत्ती मत बुझाना" Part 4 "ढाणी की बत्तियाँ" (script: story7/scriptStory/part04-script.md, v6 FINAL).
// PNG-ONLY picture (src/lib/png-kit): images from story7/visuals/part4 (+ part3, trailer3), light/camera/text in CSS/HTML.
// Deepu's own shadow on the wall is his keyed PNG with brightness(0), so the late-moving shadow is exactly his shape.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { noise2D } from '@remotion/noise';
import tlData from '../generated/S7P4.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Cue, fadeWin, Handle, Light, makePngKit, OUTLINE, Pill, RED, text } from '../lib/png-kit';

export const tl = makeTimeline(tlData as TimelineData);
const s = (id: string) => tl.seg(id);
const w = (id: string, word: string) => tl.word(id, word);

const { Pic, Flame } = makePngKit(['story7/visuals/part4', 'story7/visuals/part3', 'story7/visuals/trailer3'], [
  'deepu-sit', 'deepu-face', 'dadi-lantern', 'dadi-shout', 'munni-sit',
  'deepu-turn', 'munni-sleep', 'chacha-door',
  'deepu-dibri', 'deepu-hand', 'munni-awake', 'dadi-worry', 'family-sit', 'kaka-close', 'empty-walkers',
]);

// ---------- Times ----------
const K = {
  hook: s('s7p4-hook').start,
  hookEnd: s('s7p4-hook').end,
  pop: w('s7p4-hook', 'जिस') - 0.05,
  title: s('s7p4-hook').end + 0.15,
  pehra: s('s7p4-pehra').start - 0.1,
  tel: tl.scene('tel').start,
  dadi: s('s7p4-dadi-tel').start + 0.6,
  chal: s('s7p4-chal').start - 0.4,
  dibri: w('s7p4-chal', 'डिबरी') - 0.2,
  door: s('s7p4-chal').end + 0.15,
  ret: s('s7p4-chal').end + 0.6,
  dhani2: s('s7p4-dhani2').start,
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
  bhaaga: s('s7p4-bhaaga').start,
  home: s('s7p4-bhaaga').end + 0.8,
  munni1: s('s7p4-munni1').start,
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
const SEAM = K.end - 0.6;
const LAG = 1.0; // the shadow raises its hand this long after Deepu

// ---------- Where things sit (stage px). bg image (u,v) lands at (u*1166, v*2074). ----------
const ROOM_FLAMES = [{ x: 396, y: 1752 }, { x: 583, y: 1624 }, { x: 770, y: 1760 }]; // bg-room diyas
const RAMDEV_LANTERN = { x: 583, y: 1540 };   // the lantern on the floor of bg-ramdev-room
const HUT_CRACK = '52% 55%';                  // where the door crack is in bg-hut-door
const DUNE_LIGHTS = [{ x: 198, y: 1307 }, { x: 291, y: 1058 }, { x: 956, y: 1203 }]; // hut lanterns in bg-dunes
const p = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
type SP = { t: number; a: number; b: number };
const Black: React.FC = () => <AbsoluteFill style={{ background: '#000' }} />;

// ---------- Shots ----------

// Frame 0 / pehra / loop seam: the seventh shadow stands still on the wall over sleeping Munni; one diya.
const WatchShot: React.FC<SP & { dim?: number }> = ({ t, a, b, dim = 0 }) => (
  <Camera progress={p(t, a, b)} zoom={[1.0, 1.08]} origin="50% 45%" shake={2}>
    <Pic name="bg-room" />
    <Pic name="shadow-odhni" kind="shadow" box={{ x: -300, y: -120, w: 1300, h: 2311 }} style={{ opacity: 0.93 }} />
    <Pic name="munni-sleep" kind="char" box={{ x: 140, y: 820, w: 800, h: 1422 }} />
    <Light t={t} pts={[ROOM_FLAMES[2]]} dark={0.66 + dim} warm={1 - dim} />
    <Flame i={2} x={ROOM_FLAMES[2].x} y={ROOM_FLAMES[2].y} t={t} />
  </Camera>
);

// Hook: the dhani at night from the dunes; a lantern burning in every hut.
const DhaniShot: React.FC<SP & { deepu?: boolean }> = ({ t, a, b, deepu }) => {
  const k = p(t, a, b);
  const bob = Math.abs(Math.sin(t * 5)) * 10;
  return (
    <Camera progress={k} zoom={[1.0, 1.12]} origin="50% 55%" shake={2}>
      <Pic name="bg-dunes" />
      <Light t={t} pts={DUNE_LIGHTS} dark={0.55} warm={0.55} />
      {deepu && (
        <>
          <Pic name="deepu-dibri" kind="char" box={{ x: 300, y: 820 + bob, w: 480, h: 853 }} style={{ filter: 'brightness(0.6)' }} />
          <Flame i={5} x={521} y={1161 + bob} t={t} s={0.3} glow={0.8} lean={noise2D('wind', t * 2, 0) * 10} />
        </>
      )}
    </Camera>
  );
};

const LanternOilShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.1, 1.25]} origin="50% 70%" shake={2}>
    <Pic name="bg-lantern-oil" />
    <Light t={t} pts={[{ x: 361, y: 1514 }]} dark={0.6} warm={0.8} />
  </Camera>
);

const DadiShot: React.FC<SP & { pose?: string; shake?: number }> = ({ t, a, b, pose = 'dadi-worry', shake = 8 }) => {
  const jit = Math.sin(t * 23) * 6;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.0, 1.1]} origin="48% 45%" shake={shake}>
      <Pic name="bg-wall" style={{ filter: 'blur(6px) brightness(0.5)' }} />
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${jit}px)` }}>
        <Pic name={pose} kind="char" box={{ x: -200, y: -380, w: 1480, h: 2631 }} />
      </div>
      <Light t={t} pts={[{ x: 436, y: 1300 }]} dark={0.55} warm={1.1} />
    </Camera>
  );
};

// Chacha at the door, trembling.
const ChachaShot: React.FC<SP> = ({ t, a, b }) => {
  const shiver = Math.sin(t * 31) * 4;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.0, 1.08]} origin="50% 55%" shake={3}>
      <Pic name="bg-door" />
      <Pic name="chacha-door" kind="char" box={{ x: 300 + shiver, y: 280, w: 900, h: 1600 }} />
      <Light t={t} pts={[{ x: 200, y: 1900 }]} dark={0.68} />
    </Camera>
  );
};

// Deepu lights the dibri from the lantern and turns to the door.
const DibriShot: React.FC<SP> = ({ t, a, b }) => {
  const lit = t >= K.dibri + 0.6;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.05, 1.18]} origin="50% 55%" shake={3}>
      <Pic name="bg-room" style={{ filter: 'blur(5px) brightness(0.6)' }} />
      <Pic name="deepu-dibri" kind="char" box={{ x: 40, y: 160, w: 1000, h: 1778 }} />
      <Light t={t} pts={lit ? [{ x: 500, y: 900 }] : [{ x: 160, y: 1900 }]} dark={0.62} />
      {lit && <Flame i={5} x={500} y={871} t={t} s={0.5} />}
    </Camera>
  );
};

// The sand: Deepu's long shadow; beside it a second, thin one (odhni, braid, edges shivering) whose steps don't match.
const SandShot: React.FC<SP> = ({ t, a, b }) => {
  const gone = t >= K.turn ? interpolate(t, [K.turn, K.turn + 0.25], [1, 0], clamp) : 1;
  const step = Math.sin(t * 6) * 8;
  const shiver = noise2D('odh', t * 9, 0) * 6;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.05, 1.18]} origin="50% 70%" shake={t >= K.turn && t < K.turn + 0.3 ? 14 : 3}>
      <Pic name="bg-sand" />
      <Light t={t} pts={[{ x: 540, y: 1950 }]} dark={0.62} warm={0.9} />
      {/* Deepu's own long shadow on the sand: his keyed PNG blacked out, stretched away from the lamp */}
      <Pic name="deepu-dibri" kind="char" box={{ x: 260, y: -60 + step, w: 700, h: 1244 }}
        style={{ filter: 'brightness(0) blur(3px)', opacity: 0.8, transform: 'scaleY(1.7) skewX(-22deg)', transformOrigin: '50% 100%' }} />
      <Pic name="shadow-odhni" kind="shadow" box={{ x: -420 + shiver, y: -380, w: 1080, h: 1920 }}
        style={{ opacity: 0.82 * gone, transform: `skewX(${-18 + shiver}deg) scaleY(1.1)`, transformOrigin: '50% 100%', filter: 'blur(2px)' }} />
    </Camera>
  );
};

// Ramdev's hut: push in on the crack… ⚡ an eye. The kundi opens.
const HutShot: React.FC<SP> = ({ t, a, b }) => {
  const k = t - K.js1;
  if (k >= 0 && k < 1.6) {
    return (
      <Camera progress={0} zoom={[1.06, 1.06]} origin="50% 45%" shake={k < 0.4 ? 34 : 4}>
        <Pic name="bg-eye-crack" />
        <Light t={t} pts={[{ x: 540, y: 820 }]} dark={0.5} warm={0.6} />
      </Camera>
    );
  }
  return (
    <Camera progress={p(t, a, K.js1)} zoom={k >= 1.6 ? [1.6, 1.6] : [1.0, 1.6]} origin={HUT_CRACK} shake={2}>
      <Pic name="bg-hut-door" />
      <Light t={t} pts={[{ x: 540, y: 1200 }]} dark={0.66} warm={0.9} />
      <Flame i={5} x={540} y={1980} t={t} s={0.5} glow={1.1} />
    </Camera>
  );
};

// Inside: five people around a lantern, awake, staring; and no shadows anywhere.
const FamilyShot: React.FC<SP & { zoom?: [number, number] }> = ({ t, a, b, zoom = [1.0, 1.12] }) => (
  <Camera progress={p(t, a, b)} zoom={zoom} origin="50% 65%" shake={2}>
    <Pic name="bg-ramdev-room" />
    <Pic name="family-sit" kind="char" box={{ x: -12, y: -21, w: 1240, h: 2204 }} />
    <Light t={t} pts={[RAMDEV_LANTERN]} dark={0.62} warm={1.1} />
  </Camera>
);

const FaceShot: React.FC<SP & { name?: string; dark?: number; zoom?: [number, number] }> = ({ t, a, b, name = 'deepu-face', dark = 0.66, zoom = [1.05, 1.22] }) => (
  <Camera progress={p(t, a, b)} zoom={zoom} origin="50% 40%" shake={4}>
    <Pic name="bg-wall" style={{ filter: 'blur(8px) brightness(0.45)' }} />
    <Pic name={name} kind="char" box={{ x: -60, y: 60, w: 1200, h: 2133 }} />
    <Light t={t} pts={[{ x: 540, y: 2000 }]} dark={dark} />
  </Camera>
);

// Kaka, still as stone, lit from below.
const KakaShot: React.FC<SP & { zoom?: [number, number] }> = ({ t, a, b, zoom = [1.0, 1.1] }) => (
  <Camera progress={p(t, a, b)} zoom={zoom} origin="50% 40%" shake={1}>
    <Pic name="bg-ramdev-room" style={{ filter: 'blur(6px) brightness(0.5)' }} />
    <Pic name="kaka-close" kind="char" box={{ x: -60, y: 60, w: 1200, h: 2133 }} />
    <Light t={t} pts={[{ x: 540, y: 2050 }]} dark={0.62} />
  </Camera>
);

// Their wall: hundreds of shadows pressed together, moving.
const ShadowWallShot: React.FC<SP> = ({ t, a, b }) => {
  const sway = noise2D('crowd', t * 1.5, 0) * 14;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.0, 1.12]} origin="50% 40%" shake={3}>
      <Pic name="bg-ramdev-room" />
      <Pic name="shadow-crowd" kind="shadow" box={{ x: -60 + sway, y: -260, w: 1200, h: 2133 }} style={{ opacity: 0.92, filter: 'blur(2px)' }} />
      <Pic name="shadow-family" kind="shadow" box={{ x: -100 - sway, y: -40, w: 1300, h: 2311 }} style={{ opacity: 0.7, filter: 'blur(3px)' }} />
      <Light t={t} pts={[RAMDEV_LANTERN]} dark={0.6} warm={1.0} />
    </Camera>
  );
};

// JS2: Kaka's shadow on the wall; its head turns right round to face Deepu, the body never moves; then the arms.
const TurnShot: React.FC<SP> = ({ t, a, b }) => {
  const turn = interpolate(t, [K.headTurn, K.headTurn + 2.0], [0, 1], clamp);
  const reach = interpolate(t, [K.js2 - 0.45, K.js2 + 0.1], [0, 1], clamp);
  return (
    <Camera progress={p(t, a, b)} zoom={[1.1, 1.3 + reach * 0.15]} origin="50% 40%" shake={t >= K.js2 ? 36 : 2}>
      <Pic name="bg-ramdev-room" />
      <Light t={t} pts={[RAMDEV_LANTERN]} dark={0.62} warm={1.0} />
      <Pic name="shadow-kaka" kind="shadow" box={{ x: 0, y: -100, w: 1080, h: 1920 }} style={{ opacity: 0.95 * (1 - turn) }} />
      <Pic name="shadow-kaka-turn" kind="shadow" box={{ x: 0, y: -100, w: 1080, h: 1920 }} style={{ opacity: 0.95 * turn, filter: 'blur(2px)' }} />
      {reach > 0 && <Pic name="shadow-reach" kind="shadow" style={{ opacity: reach, transform: `scale(${0.8 + reach * 0.5})`, transformOrigin: '50% 50%' }} />}
    </Camera>
  );
};

// The chase: Deepu runs with the dibri; at the edge of its light the empty ones walk after him — a step closer at every flicker.
const ChaseShot: React.FC<SP> = ({ t, a, b }) => {
  let steps = 0;
  for (let x = K.chase; x < t; x += 1.3) steps++;
  const near = Math.min(1, steps * 0.11);
  const dip = (noise2D('dib', t * 4, 0) + 1) / 2;
  const bob = Math.abs(Math.sin(t * 9)) * 18;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.05, 1.05]} origin="50% 50%" shake={10}>
      <Pic name="bg-sand" style={{ filter: 'brightness(0.7)' }} />
      <Pic name="empty-walkers" kind="char" box={{ x: -100, y: 260, w: 1280, h: 2276 }}
        style={{ filter: `brightness(${0.22 + near * 0.15}) blur(${(1 - near) * 3}px)`, transform: `scale(${0.55 + near * 0.6})`, transformOrigin: '50% 30%' }} />
      <Light t={t} pts={[{ x: 540, y: 1700 }]} dark={0.55 + dip * 0.2} warm={0.9 - dip * 0.4} />
      <Pic name="deepu-dibri" kind="char" box={{ x: 200, y: 900 + bob, w: 680, h: 1209 }} style={{ filter: 'brightness(0.65)' }} />
      <Flame i={6} x={513} y={1384 + bob} t={t} s={0.4} lean={-16} glow={0.8 - dip * 0.4} />
    </Camera>
  );
};

// Home: light through the door crack; Munni's sleepy voice from inside.
const HomeShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.0, 1.1]} origin="50% 50%" shake={4}>
    <Pic name="bg-home-ext" />
    <Light t={t} pts={[{ x: 583, y: 1452 }]} dark={0.55} warm={0.8} />
  </Camera>
);

// JS3: the false turn (only sand and wind) … then the dibri comes down and the light finds five pairs of bare feet.
const FeetShot: React.FC<SP> = ({ t, a, b }) => {
  if (t < K.lower) {
    return (
      <Camera progress={p(t, K.falseTurn, K.lower)} zoom={[1.1, 1.15]} origin="50% 50%" shake={t < K.falseTurn + 0.3 ? 18 : 3}>
        <Pic name="bg-sand" />
        <Light t={t} pts={[{ x: 540, y: 1900 }]} dark={0.72} warm={0.6} />
      </Camera>
    );
  }
  const r = interpolate(t, [K.lower, K.js3, K.js3 + 0.15], [140, 300, 620], clamp);
  return (
    <Camera progress={p(t, K.lower, b)} zoom={[1.25, 1.1]} origin="50% 55%" shake={t >= K.js3 && t < K.js3 + 0.5 ? 32 : 3}>
      <Pic name="bg-feet" />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 55% 45%, rgba(0,0,0,0) ${r * 0.55}px, rgba(0,0,0,0.92) ${r}px)` }} />
      <Light t={t} pts={[]} dark={0.2} />
    </Camera>
  );
};

// Home, the count: six sitting shadows, the seventh by the door.
const CountShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.0, 1.08]} origin="50% 40%" shake={2}>
    <Pic name="bg-wall" />
    <Pic name="shadow-family" kind="shadow" box={{ x: -140, y: -520, w: 1300, h: 2311 }} style={{ opacity: 0.88 }} />
    <Pic name="shadow-odhni" kind="shadow" box={{ x: 470, y: -40, w: 860, h: 1529 }} style={{ opacity: 0.9 }} />
    <Light t={t} pts={[{ x: 540, y: 2050 }]} dark={0.64} />
  </Camera>
);

// The hand: Deepu raises his hand; on the wall his shadow (his own PNG, blacked out) does it a moment later.
// Then knocks inside the wall, right behind the shadow.
const HandShot: React.FC<SP> = ({ t, a, b }) => {
  const up = t >= K.raise;
  const shadowUp = t >= K.raise + LAG;
  const knock = K.knocks.reduce((m, at) => Math.max(m, interpolate(t, [at, at + 0.05, at + 0.35], [0, 1, 0], clamp)), 0);
  const shadowStyle: React.CSSProperties = { filter: 'brightness(0) blur(2px)', opacity: 0.85 };
  return (
    <Camera progress={p(t, a, b)} zoom={[1.0, 1.12]} origin="50% 45%" shake={2 + knock * 14}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${1 + knock * 0.01})` }}><Pic name="bg-wall" /></div>
      <Light t={t} pts={[{ x: 380, y: 2050 }]} dark={0.62} />
      {/* the shadow, cast up and to the right on the wall */}
      <div style={{ position: 'absolute', inset: 0, transform: 'translate(170px, -330px) scale(1.25)', transformOrigin: '50% 100%' }}>
        <Pic name={shadowUp ? 'deepu-hand' : 'deepu-turn'} kind="char" box={{ x: 150, y: 600, w: 780, h: 1387 }} style={shadowStyle} />
      </div>
      {knock > 0.1 && <Pic name="dust" kind="light" style={{ opacity: 0.22 * knock }} />}
      <Pic name={up ? 'deepu-hand' : 'deepu-turn'} kind="char" box={{ x: 150, y: 820, w: 780, h: 1387 }} />
    </Camera>
  );
};

const MunniAwakeShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.1, 1.3]} origin="45% 50%" shake={3}>
    <Pic name="bg-room" style={{ filter: 'blur(5px) brightness(0.5)' }} />
    <Pic name="munni-awake" kind="char" box={{ x: -60, y: 300, w: 1200, h: 2133 }} />
    <Light t={t} pts={[{ x: 760, y: 1900 }]} dark={0.68} warm={0.7} />
  </Camera>
);

const CardBg: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    <Pic name="bg-wall" style={{ filter: 'blur(10px) brightness(0.3)' }} />
    <Light t={t} pts={[{ x: 540, y: 1950 }]} dark={0.3} warm={0.6} />
  </AbsoluteFill>
);

// ---------- Text ----------
const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const els: React.ReactNode[] = [];
  const seam = t >= SEAM;
  if (t < K.title || seam) {
    const out = seam ? 1 : interpolate(t, [K.hookEnd - 0.1, K.title], [1, 0], clamp);
    const pop = seam ? 0 : interpolate(t, [K.pop, K.pop + 0.12], [0, 1], clamp);
    if (t < K.hook - 0.2 || seam) els.push(<div key="ph" style={{ ...text(38, '#cfc8bb'), top: 300, fontWeight: 400, letterSpacing: 2, opacity: 0.85 }}>पिछले भाग में…</div>);
    els.push(
      <div key="hook" style={{ ...text(92), top: 400, opacity: out }}>
        आज रात खिड़की<br />से देखना…
        <div style={{ fontSize: 70, color: RED, opacity: pop, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>जहाँ रात भर बत्ती जलती है…<br />वहाँ कोई सोता नहीं।</div>
      </div>,
    );
  }
  if (t >= K.title && t < K.pehra) {
    const op = interpolate(t, [K.title, K.title + 0.12, K.pehra - 0.2, K.pehra], [0, 1, 1, 0], clamp);
    const g = t - K.title < 0.3 ? (random(`tg${frame}`) - 0.5) * 26 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: 'rgba(0,0,0,0.6)', opacity: op }}>
        <div style={{ ...text(130, '#f3efe6', FONT.title), top: 600, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>बत्ती मत बुझाना</div>
        <div style={{ ...text(58, RED), top: 800 }}>PART 4 · ढाणी की बत्तियाँ</div>
        <Pill top={900} opacity={1} red size={40}>🔴 रात 4/10 · लोग 6 · परछाइयाँ 7</Pill>
        <Pill top={990} opacity={1} size={40}>तेल: थोड़ा सा</Pill>
      </AbsoluteFill>,
    );
  }
  // the oil clock on the lantern shot
  if (t >= K.tel && t < K.dadi) els.push(<Pill key="tel" top={1580} opacity={fadeWin(t, K.tel, K.dadi, 0.2)} red>तेल: थोड़ा सा</Pill>);
  // the count at home
  if (t >= K.count && t < K.haath) els.push(<Pill key="lp" top={1580} opacity={fadeWin(t, K.count, K.haath, 0.2)}>लोग 6 · परछाइयाँ 7</Pill>);
  // end card
  if (t >= K.cta - 0.3 && t < SEAM) {
    const a = (d: number) => interpolate(t, [K.cta - 0.3 + d, K.cta - 0.3 + d + 0.3], [0, 1], clamp) * interpolate(t, [SEAM - 0.3, SEAM], [1, 0], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <Pill key="e1" top={440} opacity={a(0)} red>🔴 रात 4/10</Pill>,
      <div key="e2" style={{ ...text(100, RED, FONT.title), top: 560, fontWeight: 400, opacity: a(0.15), textShadow: `0 0 34px rgba(224,36,46,0.8), ${OUTLINE}` }}>PART 5 में…</div>,
      <div key="e3" style={{ ...text(68), top: 700, opacity: a(0.3) }}>दीपू की परछाईं<br />पीछे क्यों रह गई?</div>,
      <div key="e4" style={{ ...text(48, '#fff'), top: 930, opacity: a(0.45) }}>@hauntedtoons.horror</div>,
      <div key="e5" style={{ position: 'absolute', top: 1020, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(0.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#fff', padding: '12px 36px', border: `4px solid ${RED}`, borderRadius: 14, background: 'rgba(179,18,27,0.3)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>FOLLOW करो · ताकि PART 5 मिस न हो</div>
      </div>,
      <div key="e6" style={{ ...text(38, '#EBD3A4'), top: 1170, opacity: a(0.8), fontWeight: 400 }}>कमेंट करो — आपकी परछाईं… आपके साथ ही चलती है ना? 👇</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Handle /></AbsoluteFill>;
};

// ---------- Sound ----------
const F = 'soundeffect/foley/';
const H = 'soundeffect/human/';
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
      {/* beds */}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={K.door} vol={0.16} loop />
      <Cue src={`${F}diya-flame-flutter.wav`} at={0} until={K.hook} vol={0.2} />
      <Cue src="sound/ambience/scary-wind.mp3" at={K.hook} until={K.title + 0.3} vol={0.16} fadeIn={0.4} fadeOut={0.3} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={K.hook + 1.2} until={K.title} vol={0.22} fadeOut={0.6} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.pehra} until={K.door} vol={0.16} />
      <Cue src="sound/drones/low-drone-loop.wav" at={K.title} until={K.cta} vol={0.22} fadeIn={1.5} fadeOut={1} loop />
      {/* title */}
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.4} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      {/* the dibri, the door, the wind and sand outside */}
      <Cue src={`${F}diya-ignite.wav`} at={K.dibri + 0.4} vol={0.7} />
      <Cue src={`${F}creaky-door-open.mp3`} at={K.door} vol={0.55} />
      <Cue src="sound/ambience/scary-wind.mp3" at={K.door + 0.2} until={K.inside} vol={0.24} fadeIn={0.5} fadeOut={0.4} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.ret} until={K.inside} vol={0.3} loop />
      <Cue src={`${F}walking-on-stones.mp3`} at={K.ret + 0.4} until={K.extra - 0.6} vol={0.22} fadeOut={0.3} />
      {/* the sound-only scare: a second pair of feet on the sand… he stops… one more step */}
      <Cue src={`${F}barefoot-steps.wav`} at={K.sand + 0.6} until={K.turn} vol={0.4} fadeOut={0.2} />
      <Cue src={`${F}barefoot-steps.wav`} at={K.extra} until={K.extra + 0.45} vol={0.75} fadeOut={0.1} />
      {/* JS1: the eye, the camel's bellow (s7p4-oont, a voice segment), hit, seeti, the kundi */}
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 1.8} vol={0.9} fadeOut={0.6} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js1 + 0.4} until={K.kundi + 0.4} vol={0.1} fadeOut={0.6} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.kundi} vol={0.7} />
      <Cue src={`${F}creaky-door-open.mp3`} at={K.kundi + 0.6} vol={0.5} />
      {/* inside Ramdev's: the lantern, sobbing from the wall */}
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.inside} until={K.chase} vol={0.25} loop />
      <Cue src={`${H}sobbing-in-fear.mp3`} at={K.saikdon} until={K.js2} vol={0.22} fadeIn={0.8} fadeOut={0.2} />
      <Cue src="sound/drones/creepy-organ-drone.mp3" at={K.chorus1} until={K.js2} vol={0.18} fadeIn={1.5} fadeOut={0.2} />
      {/* JS2: the head turns (a neck creak), the arms, the muffled scream from inside the wall, black */}
      <Cue src={`${F}neck-creak.wav`} at={K.headTurn + 0.3} vol={0.5} />
      <Cue src={`${H}monster-scream.mp3`} at={K.js2} until={K.js2 + 1.0} vol={0.45} fadeOut={0.3} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} until={K.js2 + 2.0} vol={1} fadeOut={0.7} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={0.8} />
      {/* the chase */}
      <Cue src={`${H}fast-heartbeat.mp3`} at={K.chase} until={K.home + 1} vol={0.4} fadeOut={0.8} />
      <Cue src={`${H}strong-breathing.mp3`} at={K.chase + 0.3} until={K.home + 2} vol={0.4} fadeOut={1} />
      {CHASE_STEPS.map((at, i) => <Cue key={i} src={`${F}walking-on-stones.mp3`} at={at} until={at + 0.25} vol={0.3} />)}
      <Cue src="sound/ambience/scary-wind.mp3" at={K.chase} until={K.lower} vol={0.2} fadeOut={0.5} />
      {/* JS3: the false turn (wind), the light finds the feet: hit, the door "धड़ाम", seeti */}
      <Cue src={`${F}door-creak-wind.mp3`} at={K.falseTurn} until={K.lower} vol={0.4} fadeOut={0.4} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3} until={K.js3 + 1.8} vol={1} fadeOut={0.6} />
      <Cue src={`${I}door-bang.wav`} at={K.js3 + 0.4} vol={1} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js3 + 0.6} until={K.pairEnd} vol={0.12} fadeOut={1} />
      {/* home: the kundi, the count, the hand… knocks inside the wall, Munni, the last knock behind his head */}
      <Cue src={`${F}old-door-lock.mp3`} at={K.kundiIn} vol={0.8} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.kundiIn} until={K.last} vol={0.18} loop />
      {K.knocks.map((at, i) => <Cue key={`k${i}`} src={i % 2 ? `${F}wood-tak.wav` : `${F}wood-tak-2.wav`} at={at} vol={0.85} />)}
      <Cue src={`${I}sub-boom.wav`} at={K.knocks[0]} vol={0.7} />
      <Cue src={`${F}wood-tak.wav`} at={K.last} vol={1} />
      <Cue src={`${I}sub-boom.wav`} at={K.last} vol={0.85} />
      {/* the seam: back to frame 0's room */}
      <Cue src={`${F}diya-flame-flutter.wav`} at={SEAM} until={K.end} vol={0.2} />
    </>
  );
};

// ---------- Composition ----------
const shotAt = (t: number): React.ReactNode => {
  if (t >= SEAM || t < K.hook - 0.3) return <WatchShot t={t} a={0} b={K.hook} />;
  if (t < K.title) return <DhaniShot t={t} a={K.hook - 0.3} b={K.title} />;
  if (t < K.pehra) return <CardBg t={t} />;
  if (t < K.tel) return <WatchShot t={t} a={K.pehra} b={K.tel} dim={0.06} />;
  if (t < K.dadi) return <LanternOilShot t={t} a={K.tel} b={K.dadi} />;
  if (t < K.chal) return <DadiShot t={t} a={K.dadi} b={K.chal} />;
  if (t < K.dibri - 0.2) return <ChachaShot t={t} a={K.chal} b={K.dibri} />;
  if (t < K.ret) return <DibriShot t={t} a={K.dibri - 0.2} b={K.ret} />;
  if (t < K.sand) return <DhaniShot t={t} a={K.ret} b={K.sand} deepu />;
  if (t < K.hut) return <SandShot t={t} a={K.sand} b={K.hut} />;
  if (t < K.inside) return <HutShot t={t} a={K.hut} b={K.inside} />;
  if (t < K.tel1) return <FamilyShot t={t} a={K.inside} b={K.tel1} />;
  if (t < K.kaka) return <FaceShot t={t} a={K.tel1} b={K.kaka} />;
  if (t < K.chorus1) return <KakaShot t={t} a={K.kaka} b={K.chorus1} />;
  if (t < K.saikdon) return <FamilyShot t={t} a={K.chorus1} b={K.saikdon} zoom={[1.12, 1.3]} />;
  if (t < K.push) return <ShadowWallShot t={t} a={K.saikdon} b={K.push} />;
  if (t < K.headTurn) return <KakaShot t={t} a={K.push} b={K.headTurn} zoom={[1.1, 1.35]} />;
  if (t < K.js2 + 0.1) return <TurnShot t={t} a={K.headTurn} b={K.js2 + 0.1} />;
  if (t < K.chase) return <Black />;
  if (t < K.home) return <ChaseShot t={t} a={K.chase} b={K.home} />;
  if (t < K.falseTurn) return <HomeShot t={t} a={K.home} b={K.falseTurn} />;
  if (t < K.kundiIn) return <FeetShot t={t} a={K.falseTurn} b={K.kundiIn} />;
  if (t < K.haath) return <CountShot t={t} a={K.kundiIn} b={K.haath} />;
  if (t < K.munni2) return <HandShot t={t} a={K.haath} b={K.munni2} />;
  if (t < K.last) return <MunniAwakeShot t={t} a={K.munni2} b={K.last} />;
  if (t < K.cta - 0.3) return <Black />;
  return <CardBg t={t} />;
};

export const S7Part4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill>{shotAt(t)}</AbsoluteFill>
      <Vignette />
      <Grain />
      <ColorFlash t={t} at={K.title} peak={0.3} dur={0.35} />
      <ColorFlash t={t} at={K.js1} peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={K.js2} peak={0.5} dur={0.3} />
      <ColorFlash t={t} at={K.js3} color="#ffffff" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={K.knocks[0]} peak={0.2} dur={0.2} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={['s7p4-hook', 's7p4-cta']} top={1460} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
