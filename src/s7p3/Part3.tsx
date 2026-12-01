// Story 7 "बत्ती मत बुझाना" Part 3 "तीन दीये" (script: story7/scriptStory/part03-script.md, v6 FINAL).
// PNG-ONLY picture (src/lib/png-kit): images from story7/visuals/part3 (+ trailer3), light/camera/text in CSS/HTML.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S7P3.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Cue, fadeWin, Handle, Light, makePngKit, OUTLINE, Pill, RED, text } from '../lib/png-kit';

export const tl = makeTimeline(tlData as TimelineData);
const s = (id: string) => tl.seg(id);
const w = (id: string, word: string) => tl.word(id, word);

const { Pic, Flame } = makePngKit(['story7/visuals/part3', 'story7/visuals/trailer3'], [
  'deepu-sit', 'deepu-face', 'dadi-lantern', 'dadi-shout', 'munni-sit',
  'deepu-relief', 'deepu-turn', 'munni-cling', 'dadi-tired', 'dadi-pray', 'munni-gasp', 'munni-sleep',
  'maa-match', 'maa-reach', 'match-hand', 'chacha-door',
]);

// ---------- Times ----------
const N = [1, 2, 3, 4, 5, 6];
const K = {
  hook: s('s7p3-hook').start,
  hookEnd: s('s7p3-hook').end,
  pop: w('s7p3-hook', 'चाहे') - 0.05,
  knock0: w('s7p3-hook', 'चाहे') - 0.5,
  title: s('s7p3-hook').end + 0.2,
  jala: s('s7p3-dadi-jala').start,
  match1: s('s7p3-dadi-jala').end + 0.35,
  baith: s('s7p3-dadi-baith').start,
  mat: s('s7p3-dadi-mat').start,
  chacha: s('s7p3-chacha').start,
  windStop: s('s7p3-chacha').end + 0.1,
  n: N.map((i) => s(`s7p3-n${i}`)),
  phir: s('s7p3-phir').start,
  m: N.map((i) => s(`s7p3-m${i}`)),
  saat: s('s7p3-saat').start,
  js1: s('s7p3-saat').end + 0.35,
  chorus1: s('s7p3-chorus1-a').start,
  lau: s('s7p3-lau').start,
  matDekh: s('s7p3-mat-dekh').start,
  eyes: s('s7p3-mat-dekh').end + 0.2,
  slide: s('s7p3-mat-dekh').end + 2.4,
  js2: s('s7p3-mat-dekh').end + 5.0,
  gin3: s('s7p3-gin3').start,
  chorusm: s('s7p3-chorusm-a').start,
  chorus2: s('s7p3-chorus2-a').start,
  terah: s('s7p3-terah').start,
  hush: s('s7p3-terah').end + 0.25,
  relief: s('s7p3-terah').end + 1.6,
  js3: s('s7p3-nahi').start - 0.15,
  bhaiya: s('s7p3-munni-bhaiya').start,
  maa: s('s7p3-maa').start,
  laut: s('s7p3-dadi-laut').start,
  saatvi: s('s7p3-saatvi').start,
  thand: s('s7p3-thand').start,
  dhakkaEnd: s('s7p3-dhakka').end,
  match2: s('s7p3-dadi-jala2').end + 0.6,
  relit: s('s7p3-dadi-jala2').end + 1.6,
  cliff: s('s7p3-dadi-jala2').end + 2.3,
  subahEnd: s('s7p3-subah').end,
  cta: s('s7p3-cta').start,
  end: tl.duration,
};
const SEAM = K.end - 0.6;
const LIT = [K.match1 + 0.5, K.match1 + 0.9, K.match1 + 1.3]; // right, back, left diya catch

// ---------- Where things sit (stage px). bg image (u,v) lands at (u*1166, v*2074). ----------
const ROOM_FLAMES = [{ x: 396, y: 1752 }, { x: 583, y: 1624 }, { x: 770, y: 1760 }]; // bg-room diyas: left, back, right
const FLOOR_FLAMES = [{ x: 268, y: 1372 }, { x: 548, y: 1108 }, { x: 909, y: 1392 }]; // bg-floor diyas: left, back, right
const DEEPU_AT_WALL = { x: 135, y: 120, w: 810, h: 1440 };
const DEEPU_SHADOW = { x: -120, y: 40, w: 1080, h: 1920 };
const p = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
type SP = { t: number; a: number; b: number };

// ---------- Shots ----------

// Frame 0 / loop seam: on the wall, the long odhni shadow drags the small shadow into the corner.
const RecapShot: React.FC<SP> = ({ t, a, b }) => {
  const k = p(t, a, b);
  return (
    <Camera progress={k} zoom={[1.0, 1.06]} origin="45% 50%" shake={3}>
      <Pic name="bg-wall" />
      <Pic name="shadow-kid" kind="shadow" box={{ x: 120 - k * 140, y: 420, w: 640, h: 1138 }} style={{ opacity: 0.88, transform: 'rotate(-10deg)', transformOrigin: '50% 90%' }} />
      <Pic name="shadow-odhni" kind="shadow" box={{ x: 200 - k * 120, y: 80, w: 1080, h: 1920 }} style={{ opacity: 0.92, transform: 'rotate(-14deg) skewX(-6deg)', transformOrigin: '60% 95%' }} />
      <Light t={t} pts={[{ x: 160, y: 1900 }]} dark={0.66} warm={0.9} />
    </Camera>
  );
};

// Hook: the wall behind Deepu, near dark; a knock inside it.
const HookShot: React.FC<SP> = ({ t, a, b }) => {
  const kn = interpolate(t, [K.knock0, K.knock0 + 0.06, K.knock0 + 0.4], [1, 1.012, 1], clamp);
  return (
    <Camera progress={p(t, a, b)} zoom={[1.05, 1.15]} origin="50% 55%" shake={2}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${kn})` }}><Pic name="bg-wall" /></div>
      <Pic name="shadow-deepu" kind="shadow" box={DEEPU_SHADOW} style={{ opacity: 0.8 }} />
      <Pic name="deepu-sit" kind="char" box={{ x: 135, y: 420, w: 810, h: 1440 }} />
      <Light t={t} pts={[{ x: 540, y: 2050 }]} dark={0.66} warm={0.8} />
    </Camera>
  );
};

const CardBg: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    <Pic name="bg-wall-crack" style={{ filter: 'blur(10px) brightness(0.3)' }} />
    <Light t={t} pts={[{ x: 540, y: 1950 }]} dark={0.3} warm={0.6} />
  </AbsoluteFill>
);

// Maa strikes a match and lights the three diyas around Munni (blank-eyed, in the middle).
const MaaLightShot: React.FC<SP> = ({ t, a, b }) => {
  const lit = LIT.map((at) => (t >= at ? 1 : 0));
  const order = [2, 1, 0]; // right diya first (Maa is on the right), then back, then left
  const pts = FLOOR_FLAMES.filter((_, i) => lit[order.indexOf(i)]);
  const match = t >= K.match1 && t < LIT[2] + 0.6;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.08, 1.18]} origin="55% 60%" shake={2}>
      <Pic name="bg-floor" />
      <Pic name="munni-sit" kind="char" box={{ x: 330, y: 300, w: 460, h: 818 }} />
      <Pic name="maa-match" kind="char" box={{ x: 540, y: 600, w: 680, h: 1209 }} />
      <Light t={t} pts={[...pts, ...(match ? [{ x: 832, y: 1325 }] : [])]} dark={0.7} />
      {match && <Flame i={9} x={832} y={1327} t={t} s={0.5} />}
      {FLOOR_FLAMES.map((f, i) => (lit[order.indexOf(i)] ? <Flame key={i} i={i} x={f.x} y={f.y} t={t} s={1.0} /> : null))}
    </Camera>
  );
};

const DadiShot: React.FC<SP & { pose?: 'dadi-lantern' | 'dadi-shout' | 'dadi-tired' | 'dadi-pray'; shake?: number }> = ({ t, a, b, pose = 'dadi-lantern', shake = 3 }) => {
  const breathe = 1 + Math.sin(t * 2.2) * 0.006;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.0, 1.1]} origin="48% 45%" shake={shake}>
      <Pic name="bg-wall" style={{ filter: 'blur(6px) brightness(0.5)' }} />
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${breathe})`, transformOrigin: '50% 100%' }}>
        <Pic name={pose} kind="char" box={{ x: -200, y: -380, w: 1480, h: 2631 }} />
      </div>
      <Light t={t} pts={[{ x: 436, y: 1514 }]} dark={0.55} warm={1.1} />
      {pose === 'dadi-shout' && <AbsoluteFill style={{ background: '#5a0000', opacity: 0.18, mixBlendMode: 'multiply' }} />}
    </Camera>
  );
};

const FaceShot: React.FC<SP & { name?: string; dark?: number; zoom?: [number, number] }> = ({ t, a, b, name = 'deepu-face', dark = 0.66, zoom = [1.05, 1.22] }) => (
  <Camera progress={p(t, a, b)} zoom={zoom} origin="50% 40%" shake={4}>
    <Pic name="bg-wall" style={{ filter: 'blur(8px) brightness(0.45)' }} />
    <Pic name={name} kind="char" box={{ x: -60, y: 60, w: 1200, h: 2133 }} />
    <Light t={t} pts={[{ x: 540, y: 2000 }]} dark={dark} />
  </Camera>
);

const ChachaShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.0, 1.08]} origin="50% 55%" shake={3}>
    <Pic name="bg-door" />
    <Pic name="chacha-door" kind="char" box={{ x: 300, y: 280, w: 900, h: 1600 }} />
    <Light t={t} pts={[{ x: 200, y: 1900 }]} dark={0.68} />
  </Camera>
);

// The room: Deepu at the foot of the wall, the three diyas, his big shadow behind him. tremble: one diya shivers.
const RoomShot: React.FC<SP & { tremble?: number; zoom?: [number, number]; lunge?: number; outIdx?: number }> = ({ t, a, b, tremble = 0, zoom = [1.0, 1.08], lunge = 0, outIdx = -1 }) => {
  const sh = 1 + Math.sin(t * 9) * 0.02 * (1 + tremble * 2);
  return (
    <Camera progress={p(t, a, b)} zoom={zoom} origin="50% 70%" shake={lunge > 0 ? 30 * (1 - lunge) : 3}>
      <Pic name="bg-room" />
      <Pic name="shadow-deepu" kind="shadow" box={DEEPU_SHADOW} style={{ opacity: 0.85, transform: `scale(${sh})`, transformOrigin: '50% 100%' }} />
      {lunge > 0 && (
        <Pic name="shadow-odhni" kind="shadow" style={{ opacity: 0.95, transformOrigin: '78% 50%', transform: `translateX(${200 - 520 * lunge}px) scale(${0.6 + lunge * 1.5})` }} />
      )}
      <Pic name="deepu-sit" kind="char" box={DEEPU_AT_WALL} />
      <Light t={t} pts={ROOM_FLAMES.filter((_, i) => i !== outIdx)} />
      {ROOM_FLAMES.map((f, i) => <Flame key={i} i={i} x={f.x} y={f.y} t={t} out={i === outIdx ? 1 : 0} lean={i === 1 ? tremble * 12 * Math.sin(t * 13) : 0} />)}
    </Camera>
  );
};

// Close on the diyas (bg-floor). lean: the flames pull toward the wall.
const FloorShot: React.FC<SP & { lean?: number; crowd?: number }> = ({ t, a, b, lean = 0, crowd = 0 }) => (
  <Camera progress={p(t, a, b)} zoom={[1.2, 1.35]} origin="50% 60%" shake={4}>
    <Pic name="bg-floor" />
    {crowd > 0 && <Pic name="shadow-crowd" kind="shadow" box={{ x: 0, y: -500, w: 1080, h: 1920 }} style={{ opacity: crowd * 0.8, filter: 'blur(4px)' }} />}
    <Light t={t} pts={FLOOR_FLAMES} dark={0.74} warm={0.8} />
    {FLOOR_FLAMES.map((f, i) => <Flame key={i} i={i} x={f.x} y={f.y} t={t} s={1.6} lean={lean} />)}
  </Camera>
);

// Counting: cut on every number between Deepu's face and the flames.
const CountShot: React.FC<SP & { at: number[]; lean?: number }> = ({ t, a, b, at, lean = 0 }) => {
  let n = -1;
  at.forEach((c, i) => { if (t >= c - 0.1) n = i; });
  return n % 2 === 0 ? <FloorShot t={t} a={a} b={b} lean={lean} /> : <FaceShot t={t} a={a} b={b} />;
};

// "…सात?" — the wall behind him bulges like a palm pushing from inside, then cracks; dust falls.
const WallShot: React.FC<SP> = ({ t, a, b }) => {
  const k = t - K.js1;
  const bg = k < 0 ? 'bg-wall' : k < 0.35 ? 'bg-wall-bulge' : 'bg-wall-crack';
  const pop = k >= 0 ? interpolate(k, [0, 0.08, 0.5], [1.0, 1.06, 1.02], clamp) : 1;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.0, 1.1]} origin="50% 55%" shake={k > 0 && k < 0.5 ? 32 : 3}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${pop})` }}><Pic name={bg} /></div>
      <Pic name="deepu-sit" kind="char" box={{ x: 135, y: 420, w: 810, h: 1440 }} />
      {k > 0.3 && <Pic name="dust" kind="light" style={{ opacity: 0.8, transform: `translateY(${(k - 0.3) * 240}px)` }} />}
      <Light t={t} pts={[{ x: 540, y: 2000 }]} dark={0.66} />
    </Camera>
  );
};

// JS2: Deepu's shadow on the floor; a shadow hand slides out of the wall's dark and drags it by the ankle.
const HandShot: React.FC<SP> = ({ t, a, b }) => {
  const slide = p(t, K.slide, K.js2);
  const k = t - K.js2;
  const pull = k > 0 ? interpolate(k, [0, 0.25, 3.5], [0, 0.35, 0.7], clamp) : 0;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.1, 1.18]} origin="50% 60%" shake={k > 0 && k < 0.5 ? 26 : 3}>
      <Pic name="bg-floor" />
      <Light t={t} pts={FLOOR_FLAMES} dark={0.6} warm={0.9} />
      {/* shadows after the light, so they stay solid black on the lit floor */}
      <Pic name="shadow-deepu" kind="shadow" box={{ x: 380, y: 520, w: 720, h: 1280 }}
        style={{ opacity: 1, transformOrigin: '30% 90%', transform: `translate(${-pull * 260}px, ${-pull * 160}px) skewX(${pull * 18}deg)` }} />
      <Pic name="shadow-hand" kind="shadow" box={{ x: -1100 + slide * 700 - pull * 260, y: 520 - pull * 160, w: 1080, h: 1920 }} style={{ opacity: 1 }} />
      {FLOOR_FLAMES.map((f, i) => <Flame key={i} i={i} x={f.x} y={f.y} t={t} s={1.3} lean={-22} />)}
    </Camera>
  );
};

// The wall crowds with shadows pressing toward the diyas.
const CrowdShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.0, 1.15]} origin="50% 45%" shake={4}>
    <Pic name="bg-wall" />
    <Pic name="shadow-crowd" kind="shadow" style={{ opacity: 0.9, filter: 'blur(3px)', transform: `scale(${1 + p(t, a, b) * 0.3})`, transformOrigin: '50% 85%' }} />
    <Light t={t} pts={[{ x: 300, y: 1900 }, { x: 780, y: 1900 }]} />
    {[{ x: 300, y: 1900 }, { x: 780, y: 1900 }].map((f, i) => <Flame key={i} i={i} x={f.x} y={f.y} t={t} s={1.4} lean={-26} />)}
  </Camera>
);

// After the blow-out, in the dim: the small shadow slips down out of the wall and back behind Munni.
const SlideBackShot: React.FC<SP> = ({ t, a, b }) => {
  const k = p(t, a, b);
  return (
    <Camera progress={k} zoom={[1.1, 1.18]} origin="50% 50%" shake={2}>
      <Pic name="bg-wall" style={{ filter: 'brightness(0.6)' }} />
      <Pic name="shadow-kid" kind="shadow" box={{ x: 210, y: -380 + k * 640, w: 660, h: 1173 }} style={{ opacity: 0.85 }} />
      <Pic name="munni-sit" kind="char" box={{ x: 140, y: 420, w: 800, h: 1422 }} style={{ filter: 'brightness(0.55)' }} />
      <Light t={t} pts={[{ x: 540, y: 2000 }]} dark={0.74} warm={0.6} />
      <Pic name="smoke" kind="light" box={{ x: 600, y: 600, w: 540, h: 960 }} style={{ opacity: 0.5 * (1 - k * 0.5) }} />
    </Camera>
  );
};

const MunniBackShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.05, 1.15]} origin="50% 45%" shake={5}>
    <Pic name="bg-room" style={{ filter: 'blur(5px)' }} />
    <Pic name="munni-gasp" kind="char" box={{ x: 90, y: 180, w: 900, h: 1600 }} />
    <Light t={t} pts={ROOM_FLAMES.slice(0, 2)} dark={0.62} />
  </Camera>
);

const MaaHugShot: React.FC<SP> = ({ t, a, b }) => {
  const k = p(t, a, b);
  return (
    <Camera progress={k} zoom={[1.0, 1.08]} origin="50% 60%" shake={3}>
      <Pic name="bg-room" style={{ filter: 'blur(4px)' }} />
      <Pic name="munni-gasp" kind="char" box={{ x: -120, y: 520, w: 780, h: 1387 }} />
      <Pic name="maa-reach" kind="char" box={{ x: 420 - k * 120, y: 380, w: 860, h: 1529 }} />
      <Light t={t} pts={ROOM_FLAMES.slice(0, 2)} dark={0.64} />
    </Camera>
  );
};

// Deepu turns to the wall and counts: six sitting shadows, and the seventh standing by the door.
const CountWallShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.0, 1.08]} origin="50% 40%" shake={2}>
    <Pic name="bg-wall" />
    <Pic name="shadow-family" kind="shadow" box={{ x: -140, y: -520, w: 1300, h: 2311 }} style={{ opacity: 0.88 }} />
    <Pic name="shadow-odhni" kind="shadow" box={{ x: 470, y: -40, w: 860, h: 1529 }} style={{ opacity: 0.9 }} />
    <Pic name="deepu-turn" kind="char" box={{ x: 150, y: 700, w: 780, h: 1387 }} />
    <Light t={t} pts={[{ x: 540, y: 2050 }]} dark={0.64} />
  </Camera>
);

const ClingShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.05, 1.25]} origin="50% 50%" shake={2}>
    <Pic name="bg-room" style={{ filter: 'blur(4px)' }} />
    <Pic name="munni-cling" kind="char" box={{ x: -40, y: 160, w: 1160, h: 2062 }} />
    <Light t={t} pts={ROOM_FLAMES} dark={0.66} />
  </Camera>
);

// Maa's match, close: "चर्र", the flame on the head.
const MatchShot: React.FC<SP> = ({ t, a, b }) => {
  const lit = t >= K.match2;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.1, 1.2]} origin="46% 30%" shake={2}>
      <AbsoluteFill style={{ background: '#050403' }} />
      <Pic name="match-hand" kind="char" box={FULL_FRAME} style={{ filter: `brightness(${lit ? 0.75 : 0.25})` }} />
      {lit && <Flame i={7} x={497} y={474} t={t} s={0.9} />}
    </Camera>
  );
};
const FULL_FRAME = { x: 0, y: 0, w: 1080, h: 1920 };

const DiyaRelitShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.0, 1.06]} origin="50% 60%" shake={2}>
    <Pic name="bg-diya-close" />
    <Light t={t} pts={[{ x: 548, y: 1182 }]} dark={0.72} warm={0.9} />
    <Flame i={3} x={548} y={1172} t={t} s={1.8} />
  </Camera>
);

// The reveal: the diya steadies; the seventh shadow stands on the wall right over sleeping Munni. Still.
const RevealShot: React.FC<SP> = ({ t, a, b }) => {
  const hit = interpolate(t, [K.cliff, K.cliff + 0.08, K.cliff + 0.8], [0, 1, 0], clamp);
  return (
    <Camera progress={p(t, a, b)} zoom={[1.0 + hit * 0.04, 1.12]} origin="50% 45%" shake={2 + hit * 10}>
      <Pic name="bg-room" />
      <Pic name="shadow-odhni" kind="shadow" box={{ x: -300, y: -120, w: 1300, h: 2311 }} style={{ opacity: 0.93 }} />
      <Pic name="munni-sleep" kind="char" box={{ x: 140, y: 820, w: 800, h: 1422 }} />
      <Light t={t} pts={[ROOM_FLAMES[2]]} dark={0.66} />
      <Flame i={2} x={ROOM_FLAMES[2].x} y={ROOM_FLAMES[2].y} t={t} />
    </Camera>
  );
};

const Black: React.FC = () => <AbsoluteFill style={{ background: '#000' }} />;

// ---------- Text ----------
const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const els: React.ReactNode[] = [];
  const seam = t >= SEAM;
  if (t < K.hookEnd + 0.5 || seam) {
    const out = seam ? 1 : interpolate(t, [K.hookEnd + 0.1, K.hookEnd + 0.5], [1, 0], clamp);
    const pop = seam ? 0 : interpolate(t, [K.pop, K.pop + 0.12], [0, 1], clamp);
    if (t < K.hook - 0.2 || seam) els.push(<div key="ph" style={{ ...text(38, '#cfc8bb'), top: 300, fontWeight: 400, letterSpacing: 2, opacity: 0.85 }}>पिछले भाग में…</div>);
    els.push(
      <div key="hook" style={{ ...text(92), top: 400, opacity: out }}>
        अभी… पीछे की दीवार<br />की तरफ़ मत देखना।
        <div style={{ fontSize: 86, color: RED, opacity: pop, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>चाहे कुछ भी सुनाई दे।</div>
      </div>,
    );
  }
  if (t >= K.title && t < K.jala) {
    const op = interpolate(t, [K.title, K.title + 0.12, K.jala - 0.2, K.jala], [0, 1, 1, 0], clamp);
    const g = t - K.title < 0.3 ? (random(`tg${frame}`) - 0.5) * 26 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: 'rgba(0,0,0,0.6)', opacity: op }}>
        <div style={{ ...text(130, '#f3efe6', FONT.title), top: 600, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>बत्ती मत बुझाना</div>
        <div style={{ ...text(58, RED), top: 800 }}>PART 3 · तीन दीये</div>
        <Pill top={900} opacity={1} red size={40}>🔴 रात 3/10 · लोग 6 · परछाइयाँ 6 ⚠️</Pill>
        <Pill top={990} opacity={1} size={40}>मुन्नी: रात 3/3</Pill>
      </AbsoluteFill>,
    );
  }
  // the count, round by round
  const pill = (key: string, a: number, b: number, label: string, red?: boolean) => {
    if (t >= a && t < b) els.push(<Pill key={key} top={1580} opacity={fadeWin(t, a, b, 0.2)} red={red}>{label}</Pill>);
  };
  pill('g1', K.n[0].start - 0.4, K.phir + 1.2, 'गिनती 1/3');
  pill('g2', K.m[0].start - 0.4, K.js1 + 1.0, 'गिनती 2/3');
  pill('g3', K.gin3 - 0.4, K.js3, 'गिनती 3/3', true);
  pill('lp', K.saatvi - 0.1, K.thand - 0.3, 'लोग 6 · परछाइयाँ 7', true);
  const big = (key: string, at: number, label: string, color = 'rgba(255,255,255,0.18)') => {
    if (t < at - 0.05 || t > at + 0.9) return;
    const op = interpolate(t, [at - 0.05, at + 0.06, at + 0.6, at + 0.9], [0, 1, 1, 0], clamp);
    els.push(<div key={key} style={{ position: 'absolute', top: 230, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 280, color, opacity: op }}>{label}</div>);
  };
  K.n.forEach((g, i) => big(`n${i}`, g.start, String(i + 1)));
  K.m.forEach((g, i) => big(`m${i}`, g.start, String(i + 1)));
  big('n7', K.saat, '7?', 'rgba(224,36,46,0.55)');
  // end card
  if (t >= K.cta - 0.3 && t < SEAM) {
    const a = (d: number) => interpolate(t, [K.cta - 0.3 + d, K.cta - 0.3 + d + 0.3], [0, 1], clamp) * interpolate(t, [SEAM - 0.3, SEAM], [1, 0], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <Pill key="e1" top={440} opacity={a(0)} red>🔴 रात 3/10</Pill>,
      <div key="e2" style={{ ...text(100, RED, FONT.title), top: 560, fontWeight: 400, opacity: a(0.15), textShadow: `0 0 34px rgba(224,36,46,0.8), ${OUTLINE}` }}>PART 4 में…</div>,
      <div key="e3" style={{ ...text(68), top: 700, opacity: a(0.3) }}>दीवार के अंदर<br />कौन-कौन है?</div>,
      <div key="e4" style={{ ...text(48, '#fff'), top: 930, opacity: a(0.45) }}>@hauntedtoons.horror</div>,
      <div key="e5" style={{ position: 'absolute', top: 1020, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(0.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#fff', padding: '12px 36px', border: `4px solid ${RED}`, borderRadius: 14, background: 'rgba(179,18,27,0.3)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>FOLLOW करो · ताकि PART 4 मिस न हो</div>
      </div>,
      <div key="e6" style={{ ...text(38, '#EBD3A4'), top: 1170, opacity: a(0.8), fontWeight: 400 }}>कमेंट करो — दीवार में दादी जैसी लड़की… कौन है? 👇</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Handle /></AbsoluteFill>;
};

// ---------- Sound ----------
const F = 'soundeffect/foley/';
const H = 'soundeffect/human/';
const I = 'soundeffect/impacts/';
const knock = (i: number) => (i % 2 ? `${F}wood-tak.wav` : `${F}wood-tak-2.wav`);
// gin3: knocks all around, fast, from the chorus to "तेरह".
const FAST_KNOCKS = (() => {
  const out: number[] = [];
  for (let x = K.chorusm; x < K.hush - 0.1; x += 0.34) out.push(x);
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
      {/* beds: the room, the desert wind until it stops dead before the count */}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={K.end} vol={0.16} loop />
      <Cue src="sound/ambience/soft-wind-interior.mp3" at={0} until={K.windStop} vol={0.22} fadeIn={0.3} />
      <Cue src="sound/ambience/scary-wind.mp3" at={K.jala} until={K.windStop} vol={0.14} fadeIn={1} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={LIT[0]} until={K.end} vol={0.2} loop />
      <Cue src={`${F}diya-flame-flutter.wav`} at={0} until={K.title} vol={0.18} />
      <Cue src="sound/drones/low-drone-loop.wav" at={K.title} until={K.cta} vol={0.24} fadeIn={1.5} fadeOut={1} loop />
      <Cue src="sound/drones/creepy-organ-drone.mp3" at={K.js1} until={K.js3} vol={0.16} fadeIn={2} fadeOut={0.2} loop />
      {/* hook: the knock inside the wall, left */}
      <Cue src={`${F}wood-tak.wav`} at={K.knock0} vol={0.9} />
      {/* title */}
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.4} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      {/* the match, the three diyas */}
      <Cue src={`${F}diya-ignite.wav`} at={K.match1 - 0.1} vol={0.85} />
      {LIT.map((at, i) => <Cue key={i} src="soundeffect/risers/flame-out-swoosh.mp3" at={at - 0.05} vol={0.12} />)}
      {/* round 1 and 2: one knock after every number; round 2 the knocks don't stop */}
      {K.n.map((g, i) => <Cue key={`k1${i}`} src={knock(i)} at={g.end + 0.25} vol={0.7} />)}
      {K.m.map((g, i) => <Cue key={`k2${i}`} src={knock(i)} at={g.end + 0.2} vol={0.75} />)}
      <Cue src={`${F}wood-tak.wav`} at={K.m[5].end + 0.55} vol={0.8} />
      {/* JS1: the wall: "कड़क", thud, dust "सर्र" (no seeti) */}
      <Cue src={`${F}earth-thud.wav`} at={K.js1} vol={1} />
      <Cue src={`${F}wood-hit.mp3`} at={K.js1 + 0.02} vol={0.8} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 1.8} vol={0.85} fadeOut={0.6} />
      <Cue src={`${F}soil-shift.wav`} at={K.js1 + 0.3} vol={0.7} />
      {/* the wall counts on */}
      <Cue src={`${H}whispers.mp3`} at={K.chorus1} until={K.lau} vol={0.2} fadeIn={0.4} fadeOut={0.6} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.lau} until={K.matDekh} vol={0.4} />
      {/* JS2: the drag on the floor, the grab, seeti */}
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.eyes} until={K.js2} vol={0.35} fadeIn={0.3} />
      <Cue src="story7/voiceover/part2/fx/wall-drag.wav" at={K.slide} until={K.js2 + 1.5} vol={0.6} fadeOut={0.5} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} until={K.js2 + 1.8} vol={0.95} fadeOut={0.6} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={0.7} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js2 + 0.2} until={K.gin3} vol={0.12} fadeOut={0.8} />
      {/* round 3: knocks all around, the chorus */}
      {FAST_KNOCKS.map((at, i) => <Cue key={`k3${i}`} src={knock(i)} at={at} vol={0.45 + (i % 3) * 0.12} />)}
      <Cue src={`${H}whispers.mp3`} at={K.chorusm} until={K.hush} vol={0.26} fadeIn={0.3} />
      {/* JS3: the hush, the relief breath, "फ़्फ़ू", MAX hit, black */}
      <Cue src={`${H}strong-breathing.mp3`} at={K.relief} until={K.js3 - 0.1} vol={0.35} fadeOut={0.2} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.js3 - 0.12} vol={1} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3} until={K.js3 + 2.2} vol={1} fadeOut={0.8} />
      <Cue src={`${I}big-cinematic-impact.mp3`} at={K.js3} until={K.js3 + 2.2} vol={0.6} fadeOut={1} />
      <Cue src={`${H}creature-breath.mp3`} at={K.js3 + 0.05} until={K.js3 + 0.9} vol={0.6} fadeOut={0.3} />
      {/* Munni's gasp, back */}
      <Cue src={`${H}child-breath.wav`} at={K.bhaiya - 0.7} vol={0.8} />
      {/* the cliffhanger: "चर्र" very close, the diya, the sub-hit, the match "सीस्स्" */}
      <Cue src={`${H}sleep-breathing.mp3`} at={K.dhakkaEnd} until={K.subahEnd + 1.2} vol={0.18} fadeIn={0.6} fadeOut={0.5} />
      <Cue src={`${F}diya-ignite.wav`} at={K.match2 - 0.1} vol={1} />
      <Cue src={`${I}sub-boom.wav`} at={K.cliff} vol={0.85} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.cliff} vol={0.35} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.cliff + 1.0} vol={0.25} />
      {/* the seam: back to frame 0's room */}
      <Cue src={`${F}diya-flame-flutter.wav`} at={SEAM} until={K.end} vol={0.18} />
    </>
  );
};

// ---------- Composition ----------
const shotAt = (t: number): React.ReactNode => {
  if (t >= SEAM || t < K.hook - 0.3) return <RecapShot t={t} a={0} b={K.hook} />;
  if (t < K.title) return <HookShot t={t} a={K.hook - 0.3} b={K.title} />;
  if (t < K.jala) return <CardBg t={t} />;
  if (t < K.baith + 2.0) return <MaaLightShot t={t} a={K.jala} b={K.baith + 2.0} />;
  if (t < K.mat) return <DadiShot t={t} a={K.baith + 2.0} b={K.mat} />;
  if (t < K.chacha) return <FaceShot t={t} a={K.mat} b={K.chacha} zoom={[1.15, 1.3]} />;
  if (t < K.windStop) return <ChachaShot t={t} a={K.chacha} b={K.windStop} />;
  if (t < K.phir) return <RoomShot t={t} a={K.windStop} b={K.phir} tremble={t > K.n[3].start ? 1 : 0} zoom={[1.0, 1.14]} />;
  if (t < K.m[0].start - 0.2) return <DadiShot t={t} a={K.phir} b={K.m[0].start} />;
  if (t < K.saat) return <CountShot t={t} a={K.m[0].start - 0.2} b={K.saat} at={K.m.map((g) => g.start)} />;
  if (t < K.chorus1) return <WallShot t={t} a={K.saat} b={K.chorus1} />;
  if (t < K.lau) return <FaceShot t={t} a={K.chorus1} b={K.lau} dark={0.8} />;
  if (t < K.matDekh) return <FloorShot t={t} a={K.lau} b={K.matDekh} lean={-interpolate(t, [K.lau, K.lau + 1.5], [0, 26], clamp)} crowd={0.4} />;
  if (t < K.eyes) return <DadiShot t={t} a={K.matDekh} b={K.eyes} pose="dadi-shout" shake={12} />;
  if (t < K.slide) return <FaceShot t={t} a={K.eyes} b={K.slide} zoom={[1.2, 1.45]} />;
  if (t < K.gin3 - 0.3) return <HandShot t={t} a={K.slide} b={K.gin3} />;
  if (t < K.chorusm) return <CountShot t={t} a={K.gin3 - 0.3} b={K.chorusm} at={[K.gin3, K.gin3 + 0.7, K.gin3 + 1.4]} lean={-20} />;
  if (t < K.chorus2) return <CrowdShot t={t} a={K.chorusm} b={K.chorus2} />;
  if (t < K.terah) {
    const cut = Math.floor((t - K.chorus2) / 0.6) % 2;
    return cut ? <FaceShot t={t} a={K.chorus2} b={K.terah} zoom={[1.3, 1.45]} /> : <CrowdShot t={t} a={K.chorusm} b={K.terah} />;
  }
  if (t < K.relief) return <FaceShot t={t} a={K.terah} b={K.relief} zoom={[1.3, 1.4]} />;
  if (t < K.js3 - 0.55) return <FaceShot t={t} a={K.relief} b={K.js3} name="deepu-relief" zoom={[1.2, 1.25]} />;
  if (t < K.js3 + 0.15) {
    const l = Math.max(0, Math.min(1, (t - (K.js3 - 0.55)) / 0.55));
    return <RoomShot t={t} a={K.js3 - 0.55} b={K.js3 + 0.15} lunge={l} outIdx={t >= K.js3 ? 1 : -1} />;
  }
  if (t < K.js3 + 0.65) return <Black />;
  if (t < K.bhaiya - 0.6) return <SlideBackShot t={t} a={K.js3 + 0.65} b={K.bhaiya - 0.6} />;
  if (t < K.maa) return <MunniBackShot t={t} a={K.bhaiya - 0.6} b={K.maa} />;
  if (t < K.laut) return <MaaHugShot t={t} a={K.maa} b={K.laut} />;
  if (t < K.saatvi - 0.3) return <DadiShot t={t} a={K.laut} b={K.saatvi} pose="dadi-pray" />;
  if (t < K.thand - 0.3) return <CountWallShot t={t} a={K.saatvi - 0.3} b={K.thand} />;
  if (t < K.dhakkaEnd + 0.3) return <ClingShot t={t} a={K.thand - 0.3} b={K.dhakkaEnd + 0.3} />;
  if (t < K.match2 - 0.3) return <DadiShot t={t} a={K.dhakkaEnd + 0.3} b={K.match2} pose="dadi-tired" />;
  if (t < K.relit) return <MatchShot t={t} a={K.match2 - 0.3} b={K.relit} />;
  if (t < K.cliff - 0.5) return <DiyaRelitShot t={t} a={K.relit} b={K.cliff} />;
  if (t < K.subahEnd + 0.4) return <RevealShot t={t} a={K.cliff - 0.5} b={K.subahEnd + 0.4} />;
  if (t < K.cta - 0.3) return <Black />;
  return <CardBg t={t} />;
};

export const S7Part3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill>{shotAt(t)}</AbsoluteFill>
      <Vignette />
      <Grain />
      <ColorFlash t={t} at={K.title} peak={0.3} dur={0.35} />
      <ColorFlash t={t} at={K.js1} color="#ffffff" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={K.js2} color="#ffffff" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={K.js3} peak={0.5} dur={0.3} />
      <ColorFlash t={t} at={K.cliff} peak={0.25} dur={0.3} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={['s7p3-hook', 's7p3-saat', 's7p3-cta', ...N.map((i) => `s7p3-n${i}`), ...N.map((i) => `s7p3-m${i}`)]} top={1460} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
