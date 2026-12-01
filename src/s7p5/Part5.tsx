// Story 7 "बत्ती मत बुझाना" Part 5 "एक पल देर" (script: story7/scriptStory/part05-script.md, v6 FINAL).
// PNG-ONLY picture (src/lib/png-kit): images from story7/visuals/part5 (+ part4, part3, trailer3); light/camera/text in CSS/HTML.
// Clues kept silent, as the script asks: in the lantern glass Dadi's cot is empty, and by the embers Dadi casts no shadow.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { noise2D } from '@remotion/noise';
import tlData from '../generated/S7P5.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Cue, fadeWin, Handle, Light, makePngKit, OUTLINE, Pill, RED, text } from '../lib/png-kit';

export const tl = makeTimeline(tlData as TimelineData);
const s = (id: string) => tl.seg(id);
const w = (id: string, word: string) => tl.word(id, word);

const { Pic, Flame } = makePngKit(['story7/visuals/part5', 'story7/visuals/part4', 'story7/visuals/part3', 'story7/visuals/trailer3'], [
  'deepu-sit', 'deepu-face', 'dadi-lantern', 'dadi-shout', 'munni-sit',
  'deepu-turn', 'munni-sleep', 'match-hand',
  'deepu-hand', 'munni-awake',
  'deepu-lie', 'deepu-blow', 'dadi-stare', 'dadi-shield', 'maa-sleep', 'chachi-lie', 'badki-corner',
]);

// ---------- Times ----------
const K = {
  raise: 0.3,                                   // frame 0: Deepu raises his hand…
  hook: s('s7p5-hook').start,
  hookEnd: s('s7p5-hook').end,
  pop: w('s7p5-hook', 'तो') - 0.05,
  title: s('s7p5-hook').end + 0.2,
  nazar: s('s7p5-nazar').start - 0.6,
  tel: s('s7p5-tel').start - 0.8,
  munni: s('s7p5-munni1').start - 0.6,
  rakh: s('s7p5-rakh').start - 0.5,
  munni2: s('s7p5-munni2').start - 0.9,
  lori: s('s7p5-lori1').start - 2.6,
  kaun: s('s7p5-kaun').start - 0.2,
  build1: s('s7p5-lori2').start - 1.5,
  js1: s('s7p5-lori2').end + 0.3,
  after1: s('s7p5-lori2').end + 0.8,
  sheesha: s('s7p5-sheesha').start - 0.4,
  glass: s('s7p5-lori4').start - 2.8,
  js2: s('s7p5-lori4').end + 0.05,
  dark: s('s7p5-lori4').end + 0.55,
  teeli: s('s7p5-teeli').start,
  fingers: s('s7p5-ungli').start - 1.2,
  drop: s('s7p5-bikhar').start - 1.4,
  glowIn: s('s7p5-bikhar').end + 0.3,
  blow1: s('s7p5-bikhar').end + 2.2,
  blow2: s('s7p5-bikhar').end + 6.0,
  js3: s('s7p5-phunkaar').start - 4.0,
  razai: s('s7p5-phunkaar').start - 3.3,
  hiss: s('s7p5-phunkaar').start - 2.6,
  breathBack: s('s7p5-phunkaar').start - 1.4,
  crawl: s('s7p5-garv').end + 1.5,
  palm: s('s7p5-maachis').start - 1.6,
  palmEnd: s('s7p5-maachis').start + 0.2,
  cta: s('s7p5-cta').start,
  end: tl.duration,
};
const SEAM = K.end - 0.6;
// Shot changes inside the two dark stretches (≤ 8s apart).
const M = {
  door1: K.dark + 1.25,                         // after the lantern dies: black, then the moon sliver
  match: s('s7p5-teeli').start - 0.6,           // "मैंने तीली निकाली…"
  floor: s('s7p5-bikhar').start - 1.5,          // the matches scatter
  chachi: s('s7p5-phunkaar').start - 0.2,       // "…और चाची की साँस… लौट आई।"
  deepu: s('s7p5-phunkaar').end + 0.3,
  dadi: s('s7p5-garv').start - 0.3,             // "दादी ने अपनी जान पर खेलकर…" — her open eyes in the moonlight
  munni: s('s7p5-garv').end + 0.4,
  crawl: s('s7p5-garv').end + 3.5,              // the crawl at the edge of the sliver
  door3: s('s7p5-maachis').end + 0.9,           // the lullaby line from the corner: the sliver dims
};
const LAG = 1.0; // the shadow raises its hand this long after Deepu
const p = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
type SP = { t: number; a: number; b: number };
const Black: React.FC = () => <AbsoluteFill style={{ background: '#000' }} />;

// ---------- Where things sit (stage px). bg image (u,v) lands at (u*1166, v*2074). ----------
const ROOM_FLAMES = [{ x: 396, y: 1752 }, { x: 583, y: 1624 }, { x: 770, y: 1760 }]; // bg-room diyas
const LAMP = { x: 860, y: 1380 };                    // the low lantern in the sleeping room (a flame on the floor)

// ---------- Shots ----------

// Frame 0 / recap / loop seam: Deepu raises his hand; on the wall his shadow (his own PNG, blacked out) does it a moment later.
const HandShot: React.FC<SP> = ({ t, a, b }) => {
  const up = t >= K.raise && t < SEAM;
  const shadowUp = t >= K.raise + LAG && t < SEAM;
  const shadowStyle: React.CSSProperties = { filter: 'brightness(0) blur(2px)', opacity: 0.85 };
  return (
    <Camera progress={p(t, a, b)} zoom={[1.0, 1.08]} origin="50% 45%" shake={2}>
      <Pic name="bg-wall" />
      <Light t={t} pts={[{ x: 380, y: 2050 }]} dark={0.62} />
      <div style={{ position: 'absolute', inset: 0, transform: 'translate(170px, -330px) scale(1.25)', transformOrigin: '50% 100%' }}>
        <Pic name={shadowUp ? 'deepu-hand' : 'deepu-turn'} kind="char" box={{ x: 150, y: 600, w: 780, h: 1387 }} style={shadowStyle} />
      </div>
      <Pic name={up ? 'deepu-hand' : 'deepu-turn'} kind="char" box={{ x: 150, y: 820, w: 780, h: 1387 }} />
    </Camera>
  );
};

// Hook: the sleeping room. Maa asleep beside him, her back to us; one low flame.
const SleepRoomShot: React.FC<SP & { lie?: boolean; shiver?: number; dim?: number }> = ({ t, a, b, lie = false, shiver = 0, dim = 0 }) => (
  <Camera progress={p(t, a, b)} zoom={[1.0, 1.1]} origin="50% 70%" shake={2}>
    <Pic name="bg-room" />
    <Pic name="munni-sleep" kind="char" box={{ x: -120, y: 980, w: 620, h: 1102 }} style={{ filter: 'brightness(0.7)' }} />
    <Pic name="maa-sleep" kind="char" box={{ x: 220, y: 560, w: 900, h: 1600 }} />
    {lie && <Pic name="deepu-lie" kind="char" box={{ x: -140, y: 420, w: 1000, h: 1778 }} />}
    <Light t={t} pts={[LAMP]} dark={0.66 + dim} warm={0.8 - dim} />
    <Flame i={1} x={LAMP.x} y={LAMP.y} t={t} s={0.55 * (1 - shiver * 0.25 * Math.abs(Math.sin(t * 19)))} lean={shiver * 16 * Math.sin(t * 13)} glow={0.9 - shiver * 0.3} />
  </Camera>
);

// Dadi brings the lantern to his face and stares at the wall behind him (the wall stays out of frame).
const StareShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.05, 1.18]} origin="45% 40%" shake={2}>
    <Pic name="bg-wall" style={{ filter: 'blur(8px) brightness(0.4)' }} />
    <Pic name="dadi-stare" kind="char" box={{ x: -60, y: 60, w: 1200, h: 2133 }} />
    <Light t={t} pts={[{ x: 80, y: 1100 }]} dark={0.6} warm={1.1} />
  </Camera>
);

const MatchboxShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.05, 1.2]} origin="50% 55%" shake={2}>
    <Pic name="bg-matchbox" />
    <Light t={t} pts={[{ x: 540, y: 1300 }]} dark={0.62} warm={0.9} />
  </Camera>
);

const FaceShot: React.FC<SP & { name?: string; dark?: number; zoom?: [number, number]; bg?: string }> = ({ t, a, b, name = 'deepu-face', dark = 0.66, zoom = [1.05, 1.22], bg = 'bg-wall' }) => (
  <Camera progress={p(t, a, b)} zoom={zoom} origin="50% 40%" shake={3}>
    <Pic name={bg} style={{ filter: 'blur(8px) brightness(0.45)' }} />
    <Pic name={name} kind="char" box={{ x: -60, y: 60, w: 1200, h: 2133 }} />
    <Light t={t} pts={[{ x: 540, y: 2000 }]} dark={dark} />
  </Camera>
);

// Deepu puts a match in Munni's fist (his hand with the match; her face beside).
const GiveShot: React.FC<SP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.1, 1.2]} origin="50% 55%" shake={2}>
    <Pic name="bg-room" style={{ filter: 'blur(6px) brightness(0.5)' }} />
    <Pic name="munni-awake" kind="char" box={{ x: 120, y: 260, w: 1100, h: 1956 }} style={{ filter: 'brightness(0.85)' }} />
    <Pic name="match-hand" kind="char" box={{ x: -260, y: 520, w: 1000, h: 1778 }} />
    <Light t={t} pts={[{ x: 300, y: 1700 }]} dark={0.62} />
  </Camera>
);

// JS1: the ceiling corner; a long thin shadow there 1.5s early… then it crawls upside down right over his bed.
const CeilingShot: React.FC<SP> = ({ t, a, b }) => {
  const k = t - K.js1;
  if (k >= 0.35 && k < 0.85) return <Black />;
  const near = k >= 0 ? interpolate(k, [0, 0.12], [0.4, 1], clamp) : 0;
  const crawl = noise2D('crawl', t * 2, 0) * 20;
  return (
    <Camera progress={p(t, a, b)} zoom={k >= 0 ? [1.25, 1.25] : [1.0, 1.15]} origin="50% 40%" shake={k >= 0 && k < 0.35 ? 34 : 3}>
      <Pic name="bg-ceiling" />
      {k < 0.85 && (
        <Pic name="shadow-crawl" kind="shadow"
          box={k >= 0 ? { x: -120, y: -40, w: 1320, h: 2347 } : { x: 520 + crawl, y: -20, w: 600, h: 1067 }}
          style={{ opacity: k >= 0 ? 0.95 * near : 0.88, filter: `blur(${k >= 0 ? 1 : 1.5}px)`, transform: k >= 0 ? 'rotate(180deg)' : `rotate(180deg) skewX(${crawl * 0.3}deg)` }} />
      )}
      <Light t={t} pts={[{ x: 540, y: 2100 }]} dark={0.6} warm={0.7 + 0.2 * Math.abs(Math.sin(t * 17))} />
    </Camera>
  );
};

// The lantern glass: in the curved reflection a girl in an odhni rocks in the corner (edges dead still), Dadi's cot empty.
// JS2: the flame drops "भक", she is suddenly halfway across the room, the lantern dies.
const GlassShot: React.FC<SP> = ({ t, a, b }) => {
  const k = t - K.js2;
  if (k >= 0.45) return <Black />;
  const rock = k < 0 ? Math.sin(t * 2.6) * 5 : 0;
  const near = k >= 0 ? 1 : 0;
  return (
    <Camera progress={p(t, a, K.js2)} zoom={[1.0, 1.25]} origin="50% 45%" shake={k >= 0 ? 32 : 2}>
      <Pic name="bg-lantern-glass" />
      {/* the reflection: warped, dim, blurred, inside the glass */}
      <div style={{ position: 'absolute', left: 300, top: 560, width: 480, height: 820, overflow: 'hidden', borderRadius: '45% 45% 40% 40%', opacity: 0.85 }}>
        <Pic name="badki-corner" kind="char"
          box={near ? { x: -120, y: -40, w: 720, h: 1280 } : { x: 120, y: 260, w: 300, h: 533 }}
          style={{ filter: 'brightness(0.45) blur(1.5px)', transform: `rotate(${rock}deg) scaleX(${near ? 1.15 : 1.25})`, transformOrigin: '50% 100%' }} />
      </div>
      <Light t={t} pts={[{ x: 540, y: 1500 }]} dark={0.55} warm={k >= 0 ? 0.3 : 0.75} />
    </Camera>
  );
};

// Pitch dark; a faint red glow toward the angithi near the end.
const DarkShot: React.FC<{ t: number }> = ({ t }) => {
  const glow = interpolate(t, [K.glowIn, K.blow1], [0, 0.5], clamp);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {glow > 0 && <AbsoluteFill style={{ background: `radial-gradient(circle at 70% 85%, rgba(180,40,10,${0.35 * glow}) 0px, rgba(0,0,0,0) 520px)` }} />}
    </AbsoluteFill>
  );
};

// The embers: every blow lights the room a little more red. Blow 2 shows Dadi over Chachi, arms spread; on the wall
// a long odhni shadow is pulling at Chachi's. JS3 (blow 3): Chachi's shadow half out of her body, a silent scream.
const EmbersShot: React.FC<SP> = ({ t, a, b }) => {
  const k3 = t - K.js3;
  if (k3 >= 0.7) return <Black />;
  const blowAmt = (at: number) => interpolate(t, [at, at + 0.25, at + 2.2], [0, 1, 0.45], clamp);
  const red = Math.max(blowAmt(K.blow1) * 0.6, blowAmt(K.blow2) * 0.8, k3 >= 0 ? 1 : 0);
  if (t < K.blow2) {
    return (
      <Camera progress={p(t, a, K.blow2)} zoom={[1.1, 1.25]} origin="50% 60%" shake={3}>
        <Pic name="bg-angithi" />
        <Pic name="deepu-blow" kind="char" box={{ x: -400, y: 22, w: 1000, h: 1778 }} style={{ filter: `brightness(${0.4 + red * 0.4})`, transform: 'scaleX(-1)' }} />
        <Pic name="embers" kind="light" style={{ opacity: 0.4 + red * 0.5, transform: `translateY(${-((t * 40) % 120)}px)` }} />
        <AbsoluteFill style={{ background: '#000', opacity: 0.75 - red * 0.35 }} />
        <AbsoluteFill style={{ background: `radial-gradient(circle at 55% 72%, rgba(220,60,20,${0.35 * red}) 0px, rgba(0,0,0,0) 620px)`, mixBlendMode: 'screen' }} />
      </Camera>
    );
  }
  const scream = k3 >= 0;
  return (
    <Camera progress={p(t, K.blow2, K.js3 + 0.7)} zoom={scream ? [1.25, 1.25] : [1.0, 1.15]} origin="55% 55%" shake={scream ? 30 : 3}>
      <Pic name="bg-wall" style={{ filter: 'brightness(0.8)' }} />
      {/* on the wall: the long odhni shadow pulling at Chachi's shadow */}
      <Pic name="shadow-odhni" kind="shadow" box={{ x: -260, y: -220, w: 1080, h: 1920 }}
        style={{ opacity: 0.9, transform: `skewX(${-14 + noise2D('od5', t * 9, 0) * 4}deg)`, transformOrigin: '50% 100%', filter: 'blur(2px)' }} />
      {scream && <Pic name="shadow-chachi-out" kind="shadow" box={{ x: -60, y: -260, w: 1200, h: 2133 }} style={{ opacity: 1, transform: 'scale(1.2)', transformOrigin: '50% 70%' }} />}
      <Pic name="chachi-lie" kind="char" box={{ x: 80, y: 1050, w: 1000, h: 1778 }} style={{ filter: `brightness(${0.35 + red * 0.35}) sepia(0.6)` }} />
      {/* Dadi over her, arms spread — and no shadow of her own on the wall */}
      <Pic name="dadi-shield" kind="char" box={{ x: 40, y: 520, w: 900, h: 1600 }} style={{ filter: `brightness(${0.35 + red * 0.35}) sepia(0.5)` }} />
      <AbsoluteFill style={{ background: '#000', opacity: 0.55 - red * 0.25 }} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 100%, rgba(220,60,20,${0.4 * red}) 0px, rgba(0,0,0,0) 900px)`, mixBlendMode: 'screen' }} />
    </Camera>
  );
};


// Cliffhanger jolt: in the faint red, a grey hand closes his fingers over a matchbox.
const PalmShot: React.FC<SP> = ({ t, a, b }) => {
  const op = interpolate(t, [a, a + 0.06, b - 0.4, b], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <Camera progress={p(t, a, b)} zoom={[1.15, 1.3]} origin="50% 55%" shake={t < a + 0.3 ? 26 : 4}>
        <Pic name="bg-palm" />
        <AbsoluteFill style={{ background: '#000', opacity: 0.45 }} />
      </Camera>
    </AbsoluteFill>
  );
};

const CardBg: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    <Pic name="bg-wall" style={{ filter: 'blur(10px) brightness(0.3)' }} />
    <Light t={t} pts={[{ x: 540, y: 1950 }]} dark={0.3} warm={0.6} />
  </AbsoluteFill>
);

// ---------- The dark stretches: cold, STEADY moonlight only ----------
// Lore (series-bible niyam 1): लौ वाली hunts only in flickering light, never in full darkness. So after the lantern
// dies, and again after the razai covers the embers, nothing flickers: the only light is a thin, steady sliver of
// moonlight through the crack between the door leaves. Each sound cue gets a small visual answer: the sliver dims
// for a moment (something passed in front of the crack); matches scatter with a little dust; on the crawl a
// shadow drifts at the very edge of the sliver, out of focus, never a clear figure.
const CRACK_X = 606;                                   // the seam between the door leaves in bg-door (u 0.52)
const MOON_DIMS = [K.fingers, K.hiss, s('s7p5-lori5').start];
const moonDim = (t: number) => MOON_DIMS.reduce((m, d) => Math.min(m, interpolate(t, [d, d + 0.12, d + 0.9], [1, 0.3, 1], clamp)), 1);

// Cold grade + darkness + the steady sliver beam at stage-x `x`; the far side of the frame falls into black.
const Moon: React.FC<{ t: number; x: number; amt?: number; dark?: number }> = ({ t, x, amt = 1, dark = 0.3 }) => {
  const k = moonDim(t) * amt;
  const away = x < 540 ? 90 : 270;
  return (
    <>
      <AbsoluteFill style={{ background: '#16284d', opacity: 0.5, mixBlendMode: 'multiply' }} />
      <AbsoluteFill style={{ background: '#000', opacity: dark }} />
      <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(0,0,0,0) ${x - 300}px, rgba(120,150,215,${0.24 * k}) ${x}px, rgba(0,0,0,0) ${x + 300}px)`, mixBlendMode: 'screen' }} />
      <AbsoluteFill style={{ background: `linear-gradient(${away}deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.8) 88%)` }} />
    </>
  );
};

// The door from inside, pitch dark but for the thin line of moonlight in the crack. fade: seconds to come up from black.
const DoorMoonShot: React.FC<SP & { fade?: number }> = ({ t, a, b, fade = 1.0 }) => {
  const k = moonDim(t);
  const up = interpolate(t, [a, a + fade], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: up }}>
      <Camera progress={p(t, a, b)} zoom={[1.0, 1.12]} origin={`${(CRACK_X / 1080) * 100}% 50%`} shake={1}>
        <Pic name="bg-door" style={{ filter: 'saturate(0.4) brightness(0.75)' }} />
        <Moon t={t} x={CRACK_X} dark={0.5} />
        <div style={{ position: 'absolute', left: CRACK_X - 4, top: 456, width: 8, height: 1204, background: `rgba(185,205,245,${0.55 * k})`, filter: 'blur(2px)', mixBlendMode: 'screen' }} />
        <div style={{ position: 'absolute', left: CRACK_X - 40, top: 456, width: 80, height: 1204, background: `rgba(120,150,215,${0.16 * k})`, filter: 'blur(14px)', mixBlendMode: 'screen' }} />
      </Camera>
    </AbsoluteFill>
  );
};

// Any picture under the sliver: a slow push-in, half the frame lit cold from the crack side.
const MoonPicShot: React.FC<SP & { name: string; kind?: 'bg' | 'char'; box?: { x: number; y: number; w: number; h: number }; x?: number; zoom?: [number, number]; origin?: string; bg?: string; breathe?: boolean; shake?: number }> = ({
  t, a, b, name, kind = 'char', box, x = 300, zoom = [1.05, 1.18], origin = '50% 45%', bg = 'bg-wall', breathe = false, shake = 2,
}) => {
  const br = breathe ? 1 + Math.sin(t * 1.6) * 0.008 : 1;
  return (
    <Camera progress={p(t, a, b)} zoom={zoom} origin={origin} shake={shake}>
      {kind === 'char' && <Pic name={bg} style={{ filter: 'blur(8px) saturate(0.4) brightness(0.55)' }} />}
      <div style={{ position: 'absolute', inset: 0, transform: `scaleY(${br})`, transformOrigin: '50% 100%' }}>
        <Pic name={name} kind={kind} box={box} style={{ filter: 'saturate(0.45) brightness(0.95)' }} />
      </div>
      <Moon t={t} x={x} />
    </Camera>
  );
};

// The floor in the sliver: matches scatter (a little dust), and later the crawl — a shadow at the very edge of the
// light, out of focus, a little nearer at every tick.
const MoonFloorShot: React.FC<SP & { crawl?: boolean }> = ({ t, a, b, crawl = false }) => {
  const scatter = SCATTER.reduce((m, at) => Math.max(m, interpolate(t, [at, at + 0.05, at + 0.6], [0, 1, 0], clamp)), 0);
  const ticks = CRAWL_TICKS.filter((at) => t >= at).length;
  const near = Math.min(1, ticks / CRAWL_TICKS.length);
  return (
    <Camera progress={p(t, a, b)} zoom={[1.1, 1.22]} origin="45% 60%" shake={scatter > 0.2 ? 6 : 2}>
      <Pic name="bg-floor" style={{ filter: 'saturate(0.4) brightness(0.95)' }} />
      {scatter > 0.05 && <Pic name="dust" kind="light" style={{ opacity: 0.25 * scatter }} />}
      {crawl && (
        <Pic name="shadow-crawl" kind="shadow" box={{ x: 700 - near * 280, y: 800 - near * 160, w: 560 + near * 240, h: 996 + near * 427 }}
          style={{ opacity: 0.7 + near * 0.25, filter: 'blur(6px)', transform: `skewX(${noise2D('crm', t * 3, 0) * 8}deg)` }} />
      )}
      <Moon t={t} x={360} />
    </Camera>
  );
};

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
      <div key="hook" style={{ ...text(88), top: 400, opacity: out }}>
        आज रात माँ की आवाज़ में<br />लोरी सुनाई दे…
        <div style={{ fontSize: 96, color: RED, opacity: pop, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>तो आँखें मत खोलना।</div>
      </div>,
    );
  }
  if (t >= K.title && t < K.nazar) {
    const op = interpolate(t, [K.title, K.title + 0.12, K.nazar - 0.2, K.nazar], [0, 1, 1, 0], clamp);
    const g = t - K.title < 0.3 ? (random(`tg${frame}`) - 0.5) * 26 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: 'rgba(0,0,0,0.6)', opacity: op }}>
        <div style={{ ...text(130, '#f3efe6', FONT.title), top: 600, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>बत्ती मत बुझाना</div>
        <div style={{ ...text(58, RED), top: 800 }}>PART 5 · एक पल देर</div>
        <Pill top={900} opacity={1} red size={40}>🔴 रात 5/10 · लोग 6 · परछाइयाँ 7</Pill>
        <Pill top={990} opacity={1} size={40}>तीलियाँ: 5</Pill>
      </AbsoluteFill>,
    );
  }
  // the match clock
  if (t >= K.tel && t < K.rakh + 0.6) els.push(<Pill key="t5" top={1580} opacity={fadeWin(t, K.tel, K.rakh + 0.6, 0.2)} red>तीलियाँ: 5</Pill>);
  if (t >= K.rakh + 0.6 && t < K.munni2) els.push(<Pill key="t4" top={1580} opacity={fadeWin(t, K.rakh + 0.6, K.munni2, 0.2)} red>तीलियाँ: 4</Pill>);
  if (t >= M.match + 0.3 && t < K.fingers) els.push(<Pill key="t4b" top={1580} opacity={fadeWin(t, M.match + 0.3, K.fingers, 0.2)} red>तीलियाँ: 4</Pill>);
  if (t >= s('s7p5-bikhar').start && t < K.blow1) els.push(<Pill key="tq" top={880} opacity={fadeWin(t, s('s7p5-bikhar').start, K.blow1, 0.2)} red>तीलियाँ: ?</Pill>);
  // end card
  if (t >= K.cta - 0.3 && t < SEAM) {
    const a = (d: number) => interpolate(t, [K.cta - 0.3 + d, K.cta - 0.3 + d + 0.3], [0, 1], clamp) * interpolate(t, [SEAM - 0.3, SEAM], [1, 0], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <Pill key="e1" top={440} opacity={a(0)} red>🔴 रात 5/10</Pill>,
      <div key="e2" style={{ ...text(100, RED, FONT.title), top: 560, fontWeight: 400, opacity: a(0.15), textShadow: `0 0 34px rgba(224,36,46,0.8), ${OUTLINE}` }}>PART 6 में…</div>,
      <div key="e3" style={{ ...text(68), top: 700, opacity: a(0.3) }}>वो ओढ़नी वाली…<br />किसकी परछाईं है?</div>,
      <div key="e4" style={{ ...text(48, '#fff'), top: 930, opacity: a(0.45) }}>@hauntedtoons.horror</div>,
      <div key="e5" style={{ position: 'absolute', top: 1020, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(0.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#fff', padding: '12px 36px', border: `4px solid ${RED}`, borderRadius: 14, background: 'rgba(179,18,27,0.3)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>FOLLOW करो · ताकि PART 6 मिस न हो</div>
      </div>,
      <div key="e6" style={{ ...text(38, '#EBD3A4'), top: 1170, opacity: a(0.8), fontWeight: 400 }}>कमेंट करो — लोरी असल में कौन गा रहा था? 👇</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Handle /></AbsoluteFill>;
};

// ---------- Sound ----------
const F = 'soundeffect/foley/';
const HU = 'soundeffect/human/';
const I = 'soundeffect/impacts/';
const SCATTER = [0, 0.07, 0.16, 0.22, 0.33, 0.41, 0.55].map((d) => s('s7p5-bikhar').start - 1.2 + d);
const CRAWL_TICKS = [0, 1.4, 2.6, 3.6, 4.5, 5.3, 6.0].map((d) => K.crawl + d);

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
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={K.dark} vol={0.16} loop />
      <Cue src={`${F}diya-flame-flutter.wav`} at={0} until={K.dark} vol={0.16} loop />
      <Cue src="sound/ambience/scary-wind.mp3" at={K.hook} until={K.title + 0.4} vol={0.14} fadeIn={0.4} fadeOut={0.3} />
      <Cue src="sound/drones/low-drone-loop.wav" at={K.title} until={K.cta} vol={0.2} fadeIn={1.5} fadeOut={1} loop />
      {/* title */}
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.4} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      {/* the matchbox: five matches; one into Munni's braid */}
      <Cue src={`${F}wood-tak-2.wav`} at={K.tel + 0.2} vol={0.35} />
      <Cue src={`${F}wood-tak.wav`} at={K.tel + 0.32} vol={0.25} />
      <Cue src={`${F}thread-pull.wav`} at={s('s7p5-rakh').end + 0.4} vol={0.3} />
      {/* the lullaby in the dark (voice segments) — the flame shivers before JS1 */}
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.build1} until={K.js1} vol={0.5} fadeIn={0.4} />
      {/* JS1: hit, red flash, 0.5s black */}
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 1.8} vol={1} fadeOut={0.6} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={0.6} />
      {/* JS2: the lullaby is cut (maxLen), hit, white flash, the lantern dies "भक" */}
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} until={K.js2 + 1.8} vol={1} fadeOut={0.6} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.js2 + 0.35} vol={0.8} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.js2 + 0.6} until={K.teeli} vol={0.08} fadeOut={0.8} />
      {/* the dark: the matchbox, the match on the striker… cold fingers on his wrist, the box falls, matches scatter */}
      <Cue src={`${F}wood-tak-2.wav`} at={K.teeli + 0.2} vol={0.4} />
      <Cue src={`${F}wood-tak.wav`} at={K.teeli + 0.5} vol={0.3} />
      <Cue src={`${F}frost-crackle.wav`} at={K.fingers} vol={0.6} />
      <Cue src={`${I}sub-boom.wav`} at={K.fingers + 0.2} vol={0.45} />
      {SCATTER.map((at, i) => <Cue key={`sc${i}`} src={i % 2 ? `${F}wood-tak.wav` : `${F}wood-tak-2.wav`} at={at} vol={0.35 - i * 0.03} />)}
      {/* the embers: three blows */}
      <Cue src={`${F}dhuni-fire.wav`} at={K.glowIn} until={K.razai} vol={0.3} fadeIn={1} loop />
      {[K.blow1, K.blow2, K.js3].map((at, i) => <Cue key={`bl${i}`} src={`${HU}whistle-breath.wav`} at={at - 0.35} vol={0.5} />)}
      {/* JS3: muffled scream, hit, the razai "धप", black */}
      <Cue src={`${HU}creature-scream.mp3`} at={K.js3} until={K.js3 + 0.7} vol={0.3} fadeOut={0.2} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3} until={K.js3 + 1.6} vol={0.9} fadeOut={0.6} />
      <Cue src={`${F}earth-thud.wav`} at={K.razai} vol={0.9} />
      {/* the hiss right beside him; Chachi's breath returns across the room */}
      <Cue src={`${HU}creature-breath.mp3`} at={K.hiss} until={K.hiss + 1.3} vol={0.7} fadeOut={0.3} />
      <Cue src={`${HU}strong-breathing.mp3`} at={K.breathBack} until={K.breathBack + 2.4} vol={0.35} fadeOut={0.6} />
      {/* the crawl: knees on the floor, matches picked up one by one, left → near */}
      <Cue src={`${F}razai-drag.wav`} at={K.crawl} until={K.palm} vol={0.3} fadeIn={0.5} fadeOut={0.2} />
      {CRAWL_TICKS.map((at, i) => <Cue key={`ct${i}`} src={`${F}wood-tak.wav`} at={at} vol={0.15 + i * 0.07} />)}
      {/* cliffhanger jolt: the matchbox pressed into his palm */}
      <Cue src={`${I}sub-boom.wav`} at={K.palm} vol={0.9} />
      <Cue src={`${F}wood-tak-2.wav`} at={K.palm} vol={0.8} />
      <Cue src={`${HU}strong-breathing.mp3`} at={K.palm + 0.1} until={K.palm + 1.2} vol={0.4} fadeOut={0.3} />
      {/* the seam: back to frame 0's room tone */}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={SEAM} until={K.end} vol={0.16} />
    </>
  );
};

// ---------- Composition ----------
const shotAt = (t: number): React.ReactNode => {
  if (t >= SEAM || t < K.hook - 0.3) return <HandShot t={t} a={0} b={K.hook} />;
  if (t < K.title) return <SleepRoomShot t={t} a={K.hook - 0.3} b={K.title} />;
  if (t < K.nazar) return <CardBg t={t} />;
  if (t < K.tel) return <StareShot t={t} a={K.nazar} b={K.tel} />;
  if (t < K.munni) return <MatchboxShot t={t} a={K.tel} b={K.munni} />;
  if (t < K.rakh) return <FaceShot t={t} a={K.munni} b={K.rakh} name="munni-awake" bg="bg-room" dark={0.62} />;
  if (t < K.munni2) return <GiveShot t={t} a={K.rakh} b={K.munni2} />;
  if (t < K.lori) return <FaceShot t={t} a={K.munni2} b={K.lori} name="munni-awake" dark={0.66} zoom={[1.15, 1.3]} />;
  if (t < K.kaun) return <SleepRoomShot t={t} a={K.lori} b={K.kaun} lie dim={0.06} />;
  if (t < K.build1) return <SleepRoomShot t={t} a={K.kaun} b={K.build1} dim={0.04} />;
  if (t < K.after1) return <CeilingShot t={t} a={K.build1} b={K.after1} />;
  if (t < K.sheesha) return <FaceShot t={t} a={K.after1} b={K.sheesha} dark={0.68} />;
  if (t < K.dark) return <GlassShot t={t} a={K.sheesha} b={K.dark} />;
  // dark stretch 1 (the lantern is dead): steady moonlight only
  if (t < M.door1) return <Black />;
  if (t < M.match) return <DoorMoonShot t={t} a={M.door1} b={M.match} fade={1.2} />;
  if (t < K.fingers) return <MoonPicShot t={t} a={M.match} b={K.fingers} name="bg-matchbox" kind="bg" x={420} zoom={[1.1, 1.3]} origin="50% 60%" />;
  if (t < M.floor) return <MoonPicShot t={t} a={K.fingers} b={M.floor} name="deepu-face" box={{ x: -60, y: 60, w: 1200, h: 2133 }} x={260} zoom={[1.08, 1.3]} origin="45% 40%" shake={t < K.fingers + 0.4 ? 12 : 2} />;
  if (t < K.glowIn) return <MoonFloorShot t={t} a={M.floor} b={K.glowIn} />;
  if (t < K.blow1 - 0.5) return <DarkShot t={t} />;
  if (t < K.js3 + 0.7) return <EmbersShot t={t} a={K.blow1 - 0.5} b={K.js3 + 0.7} />;
  // dark stretch 2 (the razai covers the embers): steady moonlight only
  if (t < K.razai + 0.1) return <Black />;
  if (t < M.chachi) return <DoorMoonShot t={t} a={K.razai + 0.1} b={M.chachi} fade={1.0} />;
  if (t < M.deepu) return <MoonPicShot t={t} a={M.chachi} b={M.deepu} name="chachi-lie" box={{ x: -220, y: -120, w: 1400, h: 2489 }} x={700} zoom={[1.05, 1.2]} origin="55% 40%" breathe />;
  if (t < M.dadi) return <MoonPicShot t={t} a={M.deepu} b={M.dadi} name="deepu-face" box={{ x: -60, y: 60, w: 1200, h: 2133 }} x={260} zoom={[1.15, 1.3]} origin="45% 40%" />;
  if (t < M.munni) return <MoonPicShot t={t} a={M.dadi} b={M.munni} name="dadi-stare" box={{ x: -760, y: -267, w: 2000, h: 3556 }} x={780} zoom={[1.0, 1.12]} origin="60% 40%" shake={1} />;
  if (t < M.crawl) return <MoonPicShot t={t} a={M.munni} b={M.crawl} name="munni-sleep" box={{ x: 120, y: -167, w: 1500, h: 2667 }} x={420} zoom={[1.1, 1.25]} origin="40% 50%" breathe />;
  if (t < K.palm) return <MoonFloorShot t={t} a={M.crawl} b={K.palm} crawl />;
  if (t < K.palmEnd) return <PalmShot t={t} a={K.palm} b={K.palmEnd} />;
  if (t < M.door3) return <MoonPicShot t={t} a={K.palmEnd} b={M.door3} name="bg-matchbox" kind="bg" x={420} zoom={[1.25, 1.4]} origin="50% 62%" />;
  if (t < K.cta - 0.5) return <DoorMoonShot t={t} a={M.door3} b={K.cta - 0.5} fade={0.6} />;
  if (t < K.cta - 0.3) return <Black />;
  return <CardBg t={t} />;
};

export const S7Part5: React.FC = () => {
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
      <ColorFlash t={t} at={K.js2} color="#ffffff" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={K.js3} peak={0.5} dur={0.3} />
      <ColorFlash t={t} at={K.palm} peak={0.2} dur={0.2} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={['s7p5-hook', 's7p5-cta']} top={1460} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
