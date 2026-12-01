// Story 7 "बत्ती मत बुझाना" Part 3 trailer (30s, 9:16). PICTURE IS PNG ONLY: no SVG anywhere.
// Images come from story7/visuals/trailer3 (list + Grok prompts: IMAGES.md there):
//   bg-*      full frames, drawn as they are
//   chars     generated on flat green, keyed to real alpha by `node tools/key-green.mjs` -> trailer3/keyed/*.png
//   shadow-*  black shapes on white, laid on with `multiply` (the white disappears)
//   flame/dust light on black, laid on with `screen` (the black disappears)
// Light (the diya flicker), camera moves, flashes and text are CSS/HTML. A missing image falls back to a soft
// placeholder so the trailer still renders; the image fills in as soon as it is added and `npm run sync` runs.
// No spoilers: Munni's return and the seventh shadow's real purpose are not shown.
import React from 'react';
import { AbsoluteFill, getStaticFiles, Html5Audio, Img, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { noise2D } from '@remotion/noise';
import tlData from '../generated/S7T3.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';

export const tl = makeTimeline(tlData as TimelineData);
const seg = (id: string) => tl.seg(id);

// ---------- Times ----------
const COUNT_WORDS = ['एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह'];
const T = {
  hookEnd: seg('t3-hook').end,
  dadi: tl.scene('dadi').start,
  dadi2: seg('t3-dadi2').start,
  title: seg('t3-dadi2').end + 0.2,
  titleEnd: seg('t3-count').start - 0.35,
  count: seg('t3-count').start - 0.35,
  counts: COUNT_WORDS.map((w) => tl.word('t3-count', w)),
  saat: seg('t3-saat').start,
  js1: seg('t3-saat').end + 0.35,
  chorus: seg('t3-chorus-a').start,
  hand: seg('t3-chorus-a').start + 1.6,
  grab: seg('t3-shout').start - 0.15,
  shout: seg('t3-shout').start,
  lunge: seg('t3-shout').end + 0.5,
  munni: seg('t3-munni').start - 0.5,
  card: seg('t3-cta').start - 0.3,
  end: tl.duration,
};
const SEAM = T.end - 0.6;

// ---------- Where things sit (stage px, 1080x1920). Tune these once the real images are in. ----------
// The Grok images are 9:16 with the figure already framed, so characters are laid as whole frames, scaled/moved.
// Backgrounds are drawn 8% larger from the top-left (see Pic), so image (u,v) lands at (u*1166, v*2074).
const POS = {
  deepu: { x: 135, y: 120, w: 810, h: 1440 },           // Deepu at the foot of the wall, behind the diyas
  deepuShadow: { x: -120, y: 40, w: 1080, h: 1920 },    // his big shadow on the wall behind him
  flames: [{ x: 396, y: 1752 }, { x: 583, y: 1624 }, { x: 770, y: 1760 }], // the three diyas in bg-room (flame base)
  floorFlames: [{ x: 268, y: 1372 }, { x: 548, y: 1108 }, { x: 909, y: 1392 }], // the three diyas in bg-floor
  dadi: { x: -200, y: -380, w: 1480, h: 2631 },
  lantern: { x: 436, y: 1514 },                         // the lantern flame inside dadi-lantern at that size
};

// ---------- Images ----------
const DIR = 'story7/visuals/trailer3';
const FILES = new Set(getStaticFiles().map((f) => f.name.replace(/\\/g, '/')));
const CHARS = new Set(['deepu-sit', 'deepu-face', 'dadi-lantern', 'dadi-shout', 'munni-sit']);
const findImg = (name: string) => {
  const c = CHARS.has(name) ? [`${DIR}/keyed/${name}.png`] : ['png', 'jpg', 'jpeg', 'webp'].map((e) => `${DIR}/${name}.${e}`);
  return c.find((p) => FILES.has(p));
};

type Box = { x: number; y: number; w: number; h: number };
const FULL: Box = { x: 0, y: 0, w: 1080, h: 1920 };

// One image layer. `kind` decides how it blends. `fit`: bg images cover the frame; the rest keep their shape.
const Pic: React.FC<{
  name: string; box?: Box; kind?: 'bg' | 'char' | 'shadow' | 'light'; style?: React.CSSProperties; fit?: 'cover' | 'contain';
}> = ({ name, box = FULL, kind = 'bg', style, fit }) => {
  const src = findImg(name);
  const blend = kind === 'shadow' ? 'multiply' : kind === 'light' ? 'screen' : 'normal';
  const base: React.CSSProperties = {
    position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h,
    objectFit: fit ?? (kind === 'bg' ? 'cover' : 'contain'), mixBlendMode: blend, ...style,
  };
  if (src) {
    // Grok stamps a small "Grok" mark in the bottom-right corner. Backgrounds are cropped past it (drawn 8% larger
    // from the top-left); shadow/light layers get the corner painted white/black (invisible after multiply/screen);
    // keyed characters have it cleared by tools/key-green.mjs.
    const { mixBlendMode, objectFit, left, top, width, height, ...rest } = base;
    if (kind === 'bg') {
      return (
        <div style={{ position: 'absolute', left, top, width, height, overflow: 'hidden', ...rest }}>
          <Img src={staticFile(src)} style={{ position: 'absolute', left: 0, top: 0, width: '108%', height: '108%', objectFit }} />
        </div>
      );
    }
    const patch = kind === 'shadow' ? '#fff' : kind === 'light' ? '#000' : null;
    return (
      <div style={{ position: 'absolute', left, top, width, height, mixBlendMode, ...rest }}>
        <Img src={staticFile(src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit }} />
        {patch && <div style={{ position: 'absolute', right: 0, bottom: 0, width: '22%', height: '6%', background: patch }} />}
      </div>
    );
  }
  // Placeholder until the image exists.
  const ph: Record<string, string> = {
    bg: 'radial-gradient(ellipse 70% 60% at 50% 55%, #3a2a1c 0%, #140d08 70%, #070504 100%)',
    char: 'radial-gradient(ellipse 38% 46% at 50% 55%, rgba(60,40,30,0.95) 0%, rgba(60,40,30,0) 72%)',
    shadow: 'radial-gradient(ellipse 34% 46% at 50% 50%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)',
    light: 'radial-gradient(ellipse 30% 45% at 50% 62%, #fff3c4 0%, #f6a33a 35%, rgba(0,0,0,0) 72%)',
  };
  return <div style={{ ...base, background: ph[kind] }} />;
};

// A diya flame (flame.png on black, screened) with its warm glow; it flickers, leans (deg), and can go out.
const Flame: React.FC<{ x: number; y: number; t: number; s?: number; lean?: number; out?: number; i?: number }> = ({ x, y, t, s = 1, lean = 0, out = 0, i = 0 }) => {
  const fl = 1 + noise2D(`fl${i}`, t * 6, 0) * 0.12;
  // flame.png: the flame stands in the middle of a 9:16 black frame, its base at 83% of the height.
  const h = 230 * s * fl, w = h * 0.5625;
  const a = 1 - out;
  if (a <= 0) return null;
  return (
    <>
      <div style={{ position: 'absolute', left: x - 260 * s, top: y - 330 * s, width: 520 * s, height: 520 * s, borderRadius: '50%', background: 'radial-gradient(circle, rgba(246,163,58,0.42) 0%, rgba(246,163,58,0.12) 40%, rgba(0,0,0,0) 70%)', mixBlendMode: 'screen', opacity: a * fl }} />
      <div style={{ position: 'absolute', left: x - w / 2, top: y - h * 0.83, width: w, height: h, transformOrigin: '50% 83%', mixBlendMode: 'screen', transform: `rotate(${lean + noise2D(`fr${i}`, t * 4, 1) * 4}deg)`, opacity: a }}>
        <Pic name="flame" kind="light" box={{ x: 0, y: 0, w, h }} fit="contain" />
      </div>
    </>
  );
};

// Darkens the frame and pours the diyas' warm light back in around them (CSS only).
const Light: React.FC<{ t: number; pts: { x: number; y: number }[]; dark?: number; warm?: number }> = ({ t, pts, dark = 0.62, warm = 1 }) => {
  const fl = 0.85 + noise2D('lt', t * 5, 0) * 0.15;
  const glows = pts.map((p) => `radial-gradient(circle at ${p.x}px ${p.y - 60}px, rgba(255,170,80,${0.32 * warm * fl}) 0px, rgba(255,140,60,${0.12 * warm * fl}) 380px, rgba(0,0,0,0) 760px)`).join(', ');
  return (
    <>
      <AbsoluteFill style={{ background: '#000', opacity: dark }} />
      <AbsoluteFill style={{ background: glows, mixBlendMode: 'screen' }} />
    </>
  );
};

// ---------- Shots ----------
type ShotP = { t: number; a: number; b: number };
const p = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));

const RoomShot: React.FC<ShotP & { lunge?: number; outIdx?: number }> = ({ t, a, b, lunge = 0, outIdx = -1 }) => {
  const sh = 1 + noise2D('shd', t * 3, 0) * 0.03;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.0, 1.08]} origin="50% 70%" shake={lunge > 0 ? 30 * (1 - lunge) : 3}>
      <Pic name="bg-room" />
      <Pic name="shadow-deepu" kind="shadow" box={POS.deepuShadow} style={{ opacity: 0.85, transform: `scale(${sh})`, transformOrigin: '50% 100%' }} />
      {lunge > 0 && (
        <Pic name="shadow-odhni" kind="shadow"
          style={{ opacity: 0.95, transformOrigin: '78% 50%', transform: `translateX(${200 - 520 * lunge}px) scale(${0.6 + lunge * 1.5})` }} />
      )}
      <Pic name="deepu-sit" kind="char" box={POS.deepu} />
      <Light t={t} pts={POS.flames} />
      {POS.flames.map((f, i) => <Flame key={i} i={i} x={f.x} y={f.y} t={t} out={i === outIdx ? 1 : 0} />)}
    </Camera>
  );
};

const DadiShot: React.FC<ShotP & { shout?: boolean }> = ({ t, a, b, shout }) => {
  const breathe = 1 + Math.sin(t * 2.2) * 0.006;
  return (
    <Camera progress={p(t, a, b)} zoom={shout ? [1.15, 1.25] : [1.0, 1.12]} origin="48% 45%" shake={shout ? 14 : 3}>
      <Pic name="bg-wall" style={{ filter: 'blur(6px) brightness(0.55)' }} />
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${breathe})`, transformOrigin: '50% 100%' }}>
        <Pic name={shout ? 'dadi-shout' : 'dadi-lantern'} kind="char" box={POS.dadi} />
      </div>
      <Light t={t} pts={[POS.lantern]} dark={0.5} warm={1.2} />
      {shout && <AbsoluteFill style={{ background: '#5a0000', opacity: 0.18, mixBlendMode: 'multiply' }} />}
    </Camera>
  );
};

// Counting: cut on every number between Deepu's face and the flames.
const CountShot: React.FC<ShotP> = ({ t, a, b }) => {
  let n = -1;
  T.counts.forEach((c, i) => { if (t >= c - 0.1) n = i; });
  const face = n < 0 || n % 2 === 1;
  if (face) {
    return (
      <Camera progress={p(t, a, b)} zoom={[1.05, 1.25]} origin="50% 40%" shake={4}>
        <Pic name="bg-wall" style={{ filter: 'blur(8px) brightness(0.5)' }} />
        <Pic name="deepu-face" kind="char" box={{ x: -60, y: 60, w: 1200, h: 2133 }} />
        <Light t={t} pts={[{ x: 540, y: 2000 }]} dark={0.68} />
      </Camera>
    );
  }
  return (
    <Camera progress={p(t, a, b)} zoom={[1.2, 1.35]} origin="50% 60%" shake={4}>
      <Pic name="bg-floor" />
      <Light t={t} pts={POS.floorFlames} dark={0.74} warm={0.8} />
      {POS.floorFlames.map((f, i) => <Flame key={i} i={i} x={f.x} y={f.y} t={t} s={1.6} lean={n === 4 && i === 1 ? -14 : 0} />)}
    </Camera>
  );
};

// "…सात?" — the wall behind him bulges like a palm pushing from inside, then cracks; dust falls.
const WallShot: React.FC<ShotP> = ({ t, a, b }) => {
  const k = t - T.js1;
  const bg = k < 0 ? 'bg-wall' : k < 0.35 ? 'bg-wall-bulge' : 'bg-wall-crack';
  const pop = k >= 0 ? interpolate(k, [0, 0.08, 0.5], [1.0, 1.06, 1.02], clamp) : 1;
  return (
    <Camera progress={p(t, a, b)} zoom={[1.0, 1.1]} origin="50% 55%" shake={k > 0 && k < 0.5 ? 32 : 3}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${pop})` }}><Pic name={bg} /></div>
      <Pic name="deepu-sit" kind="char" box={{ x: 135, y: 420, w: 810, h: 1440 }} />
      {k > 0.3 && <Pic name="dust" kind="light" style={{ opacity: 0.8, transform: `translateY(${(k - 0.3) * 260}px)` }} />}
      <Light t={t} pts={[{ x: 540, y: 2000 }]} dark={0.66} />
    </Camera>
  );
};

// The wall counts on; the flames lean toward the wall; the crowd of shadows presses in; a shadow hand slides
// along the floor toward Deepu's shadow's ankle.
const ChorusShot: React.FC<ShotP> = ({ t, a, b }) => {
  if (t < T.hand) {
    const lean = -interpolate(t, [a, a + 1.2], [0, 26], clamp);
    return (
      <Camera progress={p(t, a, T.hand)} zoom={[1.0, 1.12]} origin="50% 45%" shake={4}>
        <Pic name="bg-wall" />
        <Pic name="shadow-crowd" kind="shadow" style={{ opacity: 0.9, transform: `scale(${1 + p(t, a, T.hand) * 0.25})`, transformOrigin: '50% 80%' }} />
        <Light t={t} pts={[{ x: 300, y: 1900 }, { x: 780, y: 1900 }]} />
        {[{ x: 300, y: 1900 }, { x: 780, y: 1900 }].map((f, i) => <Flame key={i} i={i} x={f.x} y={f.y} t={t} s={1.4} lean={lean} />)}
      </Camera>
    );
  }
  const slide = p(t, T.hand, T.grab);
  const grab = t >= T.grab ? 1 : 0;
  return (
    <Camera progress={p(t, T.hand, b)} zoom={[1.15, 1.25]} origin="50% 60%" shake={grab ? 18 : 3}>
      <Pic name="bg-floor" />
      <Pic name="shadow-deepu" kind="shadow" box={{ x: 380, y: 520, w: 720, h: 1280 }} style={{ opacity: 0.85, transform: `translateX(${-grab * 60}px)` }} />
      <Pic name="shadow-hand" kind="shadow" box={{ x: -1100 + slide * 700, y: 420, w: 1080, h: 1920 }} style={{ opacity: 1 }} />
      <Light t={t} pts={POS.floorFlames} />
      {POS.floorFlames.map((f, i) => <Flame key={i} i={i} x={f.x} y={f.y} t={t} s={1.3} lean={-22} />)}
    </Camera>
  );
};

const MunniShot: React.FC<ShotP> = ({ t, a, b }) => (
  <Camera progress={p(t, a, b)} zoom={[1.1, 1.25]} origin="50% 40%" shake={2}>
    <Pic name="bg-wall" style={{ filter: 'blur(5px) brightness(0.4)' }} />
    <Pic name="munni-sit" kind="char" box={{ x: 90, y: 180, w: 900, h: 1600 }} style={{ filter: 'brightness(0.55)' }} />
    <Light t={t} pts={[{ x: 540, y: 1950 }]} dark={0.45} warm={0.6} />
  </Camera>
);

const CardBg: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    <Pic name="bg-wall-crack" style={{ filter: 'blur(10px) brightness(0.25)' }} />
    <Light t={t} pts={[{ x: 540, y: 1950 }]} dark={0.2} warm={0.6} />
  </AbsoluteFill>
);

// ---------- Text ----------
const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 28px rgba(0,0,0,0.95)';
const RED = '#E0242E';
const text = (size: number, color = '#F4F4F4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: 800,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const Pill: React.FC<{ top: number; opacity: number; red?: boolean; children: React.ReactNode }> = ({ top, opacity, red, children }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 42, color: '#fff', padding: '8px 28px', borderRadius: 16, border: `3px solid ${red ? RED : '#8a8f9c'}`, background: red ? 'rgba(120,12,18,0.6)' : 'rgba(0,0,0,0.6)', textShadow: OUTLINE }}>{children}</div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const els: React.ReactNode[] = [];
  if (t < T.hookEnd + 0.5 || t >= SEAM) {
    const out = t >= SEAM ? 1 : interpolate(t, [T.hookEnd + 0.1, T.hookEnd + 0.5], [1, 0], clamp);
    const pop = t >= SEAM ? 0 : interpolate(t, [1.6, 1.75], [0, 1], clamp);
    els.push(
      <div key="hook" style={{ ...text(92), top: 400, opacity: out }}>
        अभी… पीछे की दीवार<br />की तरफ़ मत देखना।
        <div style={{ fontSize: 86, color: RED, opacity: pop, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>चाहे कुछ भी सुनाई दे।</div>
      </div>,
    );
  }
  if (t >= T.title && t < T.titleEnd) {
    const op = interpolate(t, [T.title, T.title + 0.12, T.titleEnd - 0.2, T.titleEnd], [0, 1, 1, 0], clamp);
    const g = t - T.title < 0.3 ? (random(`tg${frame}`) - 0.5) * 26 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: 'rgba(0,0,0,0.7)', opacity: op }}>
        <div style={{ ...text(140, '#f3efe6', FONT.title), top: 640, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>बत्ती मत बुझाना</div>
        <div style={{ ...text(60, RED), top: 860 }}>PART 3 · तीन दीये</div>
        <Pill top={970} opacity={1} red>🔴 रात 3/10 · मुन्नी: रात 3/3</Pill>
      </AbsoluteFill>,
    );
  }
  T.counts.forEach((c, i) => {
    if (t < c - 0.05 || t > c + 0.9) return;
    const op = interpolate(t, [c - 0.05, c + 0.06, c + 0.6, c + 0.9], [0, 1, 1, 0], clamp);
    els.push(<div key={`n${i}`} style={{ position: 'absolute', top: 230, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 280, color: 'rgba(255,255,255,0.18)', opacity: op }}>{i + 1}</div>);
  });
  if (t >= T.saat && t < T.js1 + 1.0) {
    const op = interpolate(t, [T.saat, T.saat + 0.1, T.js1 + 0.6, T.js1 + 1.0], [0, 1, 1, 0], clamp);
    els.push(<div key="n7" style={{ position: 'absolute', top: 230, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 280, color: 'rgba(224,36,46,0.55)', opacity: op }}>7?</div>);
  }
  if (t >= T.count && t < T.chorus + 0.5) els.push(<Pill key="gin" top={1580} opacity={interpolate(t, [T.count, T.count + 0.2], [0, 1], clamp)}>गिनती: सिर्फ़ छह तक</Pill>);
  if (t >= T.card && t < SEAM) {
    const a = (d: number) => interpolate(t, [T.card + d, T.card + d + 0.3], [0, 1], clamp) * interpolate(t, [SEAM - 0.3, SEAM], [1, 0], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <div key="c1" style={{ ...text(130, '#f3efe6', FONT.title), top: 560, fontWeight: 400, opacity: a(0), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>बत्ती मत बुझाना</div>,
      <div key="c2" style={{ ...text(66, RED), top: 760, opacity: a(0.15) }}>PART 3 · तीन दीये</div>,
      <div key="c3" style={{ ...text(58), top: 870, opacity: a(0.3) }}>आज रात…</div>,
      <div key="c4" style={{ ...text(46, '#fff'), top: 1010, opacity: a(0.45) }}>@hauntedtoons.horror</div>,
      <div key="c5" style={{ position: 'absolute', top: 1100, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(0.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '12px 40px', border: `4px solid ${RED}`, borderRadius: 14, background: 'rgba(179,18,27,0.3)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>FOLLOW करो</div>
      </div>,
    );
  }
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {els}
      <div style={{ position: 'absolute', top: 132, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, color: '#fff', opacity: 0.3 }}>@hauntedtoons.horror</div>
    </AbsoluteFill>
  );
};

// ---------- Sound ----------
const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean }> = ({ src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop }) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = vol;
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

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((s) => (
        <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={Math.ceil(s.fileDuration * fps) + 3} layout="none" name={s.id}>
          <Html5Audio src={staticFile(s.file)} />
        </Sequence>
      ))}
      {/* beds */}
      <Cue src="sound/ambience/terror-night-ambiance.mp3" at={0} until={T.lunge} vol={0.16} fadeOut={0.2} />
      <Cue src="soundeffect/foley/diya-flame-flutter.wav" at={0} until={T.lunge} vol={0.25} loop />
      <Cue src="sound/drones/low-drone-loop.wav" at={T.dadi} until={T.lunge} vol={0.3} fadeIn={1.5} loop />
      <Cue src="sound/drones/creepy-organ-drone.mp3" at={T.chorus} until={T.lunge} vol={0.22} fadeIn={1} />
      <Cue src="sound/drones/low-drone-loop.wav" at={T.munni} until={T.end} vol={0.18} fadeIn={1} fadeOut={0.8} loop />
      <Cue src="soundeffect/foley/diya-flame-flutter.wav" at={SEAM} until={T.end} vol={0.25} />
      {/* the knock inside the wall: first sound, then after the hook */}
      <Cue src="soundeffect/foley/wood-tak.wav" at={0.1} vol={0.9} />
      <Cue src="soundeffect/foley/wood-tak-2.wav" at={T.hookEnd + 0.15} vol={0.8} />
      {/* title */}
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.title} vol={0.7} />
      {/* one knock under every number */}
      {T.counts.map((c, i) => <Cue key={i} src={i % 2 ? 'soundeffect/foley/wood-tak.wav' : 'soundeffect/foley/wood-tak-2.wav'} at={c + 0.35} vol={0.55} />)}
      {/* JS1: the wall */}
      <Cue src="soundeffect/foley/earth-thud.wav" at={T.js1} vol={1} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={T.js1} vol={0.9} />
      <Cue src="soundeffect/foley/soil-shift.wav" at={T.js1 + 0.3} vol={0.7} />
      {/* chorus, the hand */}
      <Cue src="soundeffect/human/whispers.mp3" at={T.chorus} until={T.shout} vol={0.25} fadeIn={0.5} fadeOut={0.4} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.grab} vol={0.7} />
      {/* the seventh shadow lunges at the diya; one flame dies; black */}
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={T.lunge - 0.05} vol={0.7} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={T.lunge} vol={1} />
      <Cue src="soundeffect/human/creature-breath.mp3" at={T.lunge} until={T.lunge + 0.8} vol={0.5} fadeOut={0.3} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={T.lunge + 0.5} vol={0.08} />
    </>
  );
};

// ---------- Composition ----------
export const S7Trailer3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const lk = t - T.lunge;
  let shot: React.ReactNode;
  if (t >= SEAM || t < T.dadi) shot = <RoomShot t={t} a={0} b={T.dadi} />;
  else if (t < T.title) shot = <DadiShot t={t} a={T.dadi} b={T.title} />;
  else if (t < T.count) shot = <DadiShot t={t} a={T.dadi} b={T.title} />;
  else if (t < T.saat) shot = <CountShot t={t} a={T.count} b={T.saat} />;
  else if (t < T.chorus) shot = <WallShot t={t} a={T.saat} b={T.chorus} />;
  else if (t < T.shout) shot = <ChorusShot t={t} a={T.chorus} b={T.shout} />;
  else if (t < T.lunge - 0.6) shot = <DadiShot t={t} a={T.shout} b={T.lunge} shout />;
  else if (lk < 0.3) shot = <RoomShot t={t} a={T.lunge - 0.6} b={T.lunge + 0.3} lunge={Math.max(0, Math.min(1, (lk + 0.25) / 0.45))} outIdx={lk > 0.05 ? 1 : -1} />;
  else if (t < T.munni) shot = <AbsoluteFill style={{ background: '#000' }} />;
  else if (t < T.card) shot = <MunniShot t={t} a={T.munni} b={T.card} />;
  else shot = <CardBg t={t} />;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill>{shot}</AbsoluteFill>
      <Vignette />
      <Grain />
      <ColorFlash t={t} at={T.title} peak={0.3} dur={0.35} />
      <ColorFlash t={t} at={T.js1} color="#ffffff" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={T.grab} color="#ffffff" peak={0.25} dur={0.15} />
      <ColorFlash t={t} at={T.lunge} peak={0.5} dur={0.3} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={['t3-hook', 't3-cta']} top={1480} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
