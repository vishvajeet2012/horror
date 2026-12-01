// बत्ती मत बुझाना — PART 5 "एक पल देर" (HauntedToons, Story 7), SVG animation version matching Part 1, 2 & 4.
// Frame 0: continues Part 4's LateShadow4 (Deepu raises his hand, wall shadow lags 1s late) -> hook over SleepRoom5;
// Title (रात 5/10 · लोग 6 · परछाइयाँ 7 · तीलियाँ: 5); Dadi's warning glare; 5-match box; Deepu gives 1 match to Munni (4);
// Maa sleeping next to him while fake Maa sings lullaby from corner; JS1 ceiling upside-down hunter crawl -> black;
// curved hurricane lantern glass reflection (Dadi's cot EMPTY, Badki rocking still in corner) -> JS2 snap closer + die;
// Dark Stretch 1 (steady moonlight sliver only, zero flicker): cold fingers on Deepu's wrist before striking -> scattered matches;
// 3 blows on red angithi embers: blow 2 shows Dadi arms spread over Chachi with ZERO wall shadow -> JS3 Chachi waist-deep out
// + razai "धप" black; Dark Stretch 2 (steady moonlight sliver): hiss, Chachi gasps alive, Munni's braid match clue, crawling pick-up;
// Cliffhanger: matchbox pressed into Deepu's palm -> 1 faint lullaby line -> Part 6 end card + loop seam.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S7P5.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { DimWall } from '../lib/bm-p1';
import { LateShadow4 } from '../lib/bm-p4';
import {
  CeilingCrawl5,
  ColdFingers5,
  DadiStare5,
  DoorMoon5,
  EmbersBlow5,
  GiveMatch5,
  GlassReflection5,
  Matchbox5,
  MoonPortrait5,
  MoonScatterFloor5,
  PalmMatch5,
  ShieldWall5,
  SleepRoom5,
} from '../lib/bm-p5';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg;
const w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const LOOP = 0.6;
const LAG = 1.0;

export const K = {
  raise: 0.3,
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

const SEAM = K.end - LOOP;
const M = {
  door1: K.dark + 1.25,
  match: s('s7p5-teeli').start - 0.6,
  floor: s('s7p5-bikhar').start - 1.5,
  chachi: s('s7p5-phunkaar').start - 0.2,
  deepu: s('s7p5-phunkaar').end + 0.3,
  dadi: s('s7p5-garv').start - 0.3,
  munni: s('s7p5-garv').end + 0.4,
  crawl: s('s7p5-garv').end + 3.5,
  door3: s('s7p5-maachis').end + 0.9,
};

const MOON_DIMS = [K.fingers, K.hiss, s('s7p5-lori5').start];
const moonDim = (t: number) =>
  MOON_DIMS.reduce((m, d) => Math.min(m, interpolate(t, [d, d + 0.12, d + 0.9], [1, 0.3, 1], clamp)), 1);

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  // Loop seam & Frame 0: Part 4's final image (Deepu raises hand, wall shadow 1s late).
  if (t >= SEAM) {
    return (
      <g>
        <LateShadow4 t={t} deepuUp={0} shadowUp={0} knock={0} />
        <rect width={1080} height={1920} fill="#000" opacity={1 - prog(t, SEAM, END - 0.25)} />
      </g>
    );
  }
  if (t < K.hook - 0.3) {
    return <LateShadow4 t={t} z={1 + prog(t, 0, K.hook) * 0.06} deepuUp={prog(t, K.raise, K.raise + 0.35)} shadowUp={prog(t, K.raise + LAG, K.raise + LAG + 0.4)} knock={0} />;
  }
  if (t < K.title) return <SleepRoom5 t={t} id="hk5" lit={0.7} z={1.04 + prog(t, K.hook - 0.3, K.title) * 0.08} deepuLie={false} />;
  if (t < K.nazar) return <DimWall t={t} k={0.14} shadows={false} />;
  if (t < K.tel) return <DadiStare5 t={t} z={1.04 + prog(t, K.nazar, K.tel) * 0.12} />;
  if (t < K.munni) return <Matchbox5 t={t} count={5} z={1.04 + prog(t, K.tel, K.munni) * 0.14} />;
  if (t < K.rakh) return <MoonPortrait5 t={t} kind="munni" p={prog(t, K.munni, K.rakh)} />;
  if (t < K.munni2) return <GiveMatch5 t={t} p={prog(t, K.rakh, K.munni2)} />;
  if (t < K.lori) return <MoonPortrait5 t={t} kind="munni" p={0.5 + prog(t, K.munni2, K.lori) * 0.5} />;
  if (t < K.build1) return <SleepRoom5 t={t} id="lr5" lit={0.62} z={1.08 + prog(t, K.lori, K.build1) * 0.14} deepuLie />;
  if (t < K.after1) {
    const k1 = t - K.js1;
    if (k1 >= 0.35 && k1 < 0.85) return <rect width={1080} height={1920} fill="#000" />;
    return <CeilingCrawl5 t={t} drop={k1 >= 0 ? prog(k1, 0, 0.2) : 0} z={1 + prog(t, K.build1, K.js1) * 0.14} />;
  }
  if (t < K.sheesha) return <SleepRoom5 t={t} id="af5" lit={0.58} z={1.12} deepuLie />;
  if (t < K.dark) {
    const k2 = t - K.js2;
    if (k2 >= 0.45) return <rect width={1080} height={1920} fill="#000" />;
    return <GlassReflection5 t={t} z={1 + prog(t, K.sheesha, K.js2) * 0.18} jump={k2 >= 0 ? prog(k2, 0, 0.12) : 0} dying={k2 >= 0 ? prog(k2, 0.1, 0.45) : 0} />;
  }
  // Dark stretch 1 (lantern dead): visible dark room with steady subtle door-crack light (no neon blue, short dark blink)
  if (t < K.dark + 0.35) return <rect width={1080} height={1920} fill="#000" />;
  if (t < M.match) return <DoorMoon5 t={t} p={prog(t, K.dark + 0.35, M.match)} dim={moonDim(t)} />;
  if (t < K.fingers) return <Matchbox5 t={t} count={4} pull={prog(t, M.match + 0.2, K.fingers)} cold z={1.1 + prog(t, M.match, K.fingers) * 0.12} />;
  if (t < M.floor) return <ColdFingers5 t={t} p={prog(t, K.fingers, M.floor)} grip={prog(t, K.fingers + 0.1, K.fingers + 0.55)} />;
  if (t < K.glowIn) return <MoonScatterFloor5 t={t} scatter={prog(t, M.floor, M.floor + 0.5)} p={prog(t, M.floor, K.glowIn)} />;
  if (t < K.blow1 - 0.5) {
    const g = interpolate(t, [K.glowIn, K.blow1 - 0.5], [0, 0.45], clamp);
    return (
      <g>
        <rect width={1080} height={1920} fill="#010101" />
        <ellipse cx={640} cy={1560} rx={240} ry={120} fill="#ff4e14" opacity={0.3 * g} />
      </g>
    );
  }
  if (t < K.blow2) {
    const b1 = interpolate(t, [K.blow1, K.blow1 + 0.35, K.blow2], [0.2, 1, 0.35], clamp);
    return <EmbersBlow5 t={t} red={b1} p={prog(t, K.blow1 - 0.5, K.blow2)} />;
  }
  if (t < K.js3 + 0.7) {
    const b2 = interpolate(t, [K.blow2, K.blow2 + 0.35, K.js3, K.js3 + 0.2], [0.4, 0.85, 0.55, 1], clamp);
    const rz = t >= K.razai ? prog(t, K.razai, K.js3 + 0.65) : 0;
    return <ShieldWall5 t={t} red={b2} scream={t >= K.js3 ? prog(t, K.js3, K.js3 + 0.2) : 0} razaiDrop={rz} />;
  }
  // Dark stretch 2 (embers smothered): real dark room + door slit immediately after 0.35s black beat
  if (t < K.razai + 0.35) return <rect width={1080} height={1920} fill="#000" />;
  if (t < M.chachi) return <DoorMoon5 t={t} p={prog(t, K.razai + 0.35, M.chachi)} dim={moonDim(t)} />;
  if (t < M.deepu) return <MoonPortrait5 t={t} kind="chachi" p={prog(t, M.chachi, M.deepu)} />;
  if (t < M.dadi) return <MoonPortrait5 t={t} kind="deepu" p={prog(t, M.deepu, M.dadi)} />;
  if (t < M.munni) return <MoonPortrait5 t={t} kind="dadi" p={prog(t, M.dadi, M.munni)} />;
  if (t < M.crawl) return <MoonPortrait5 t={t} kind="munni" p={prog(t, M.munni, M.crawl)} />;
  if (t < K.palm) {
    const ticks = CRAWL_TICKS.filter((at) => t >= at).length;
    return <MoonScatterFloor5 t={t} scatter={1} crawl={Math.min(1, ticks / CRAWL_TICKS.length)} p={prog(t, M.crawl, K.palm)} />;
  }
  if (t < K.palmEnd) return <PalmMatch5 t={t} grip={prog(t, K.palm, K.palm + 0.45)} />;
  if (t < M.door3) return <Matchbox5 t={t} count={3} cold z={1.2 + prog(t, K.palmEnd, M.door3) * 0.14} />;
  if (t < K.cta - 0.5) return <DoorMoon5 t={t} p={prog(t, M.door3, K.cta - 0.5)} dim={moonDim(t)} />;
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
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={0} until={K.dark} vol={0.18} loop />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={0} until={K.dark} vol={0.18} loop />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.hook} until={K.title + 0.4} vol={0.16} fadeIn={0.3} fadeOut={0.3} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.title} until={K.cta} vol={0.18} loop fadeIn={1.2} fadeOut={0.9} />
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.42} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      <Cue src={`${F}wood-tak-2.wav`} at={K.tel + 0.2} vol={0.36} />
      <Cue src={`${F}wood-tak.wav`} at={K.tel + 0.32} vol={0.28} />
      <Cue src={`${F}thread-pull.wav`} at={s('s7p5-rakh').end + 0.4} vol={0.32} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.build1} until={K.js1} vol={0.48} fadeIn={0.4} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 1.8} vol={1} fadeOut={0.6} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={0.65} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} until={K.js2 + 1.8} vol={1} fadeOut={0.6} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.js2 + 0.35} vol={0.8} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.js2 + 0.6} until={K.teeli} vol={0.1} fadeOut={0.8} />
      <Cue src={`${F}wood-tak-2.wav`} at={K.teeli + 0.2} vol={0.42} />
      <Cue src={`${F}wood-tak.wav`} at={K.teeli + 0.5} vol={0.32} />
      <Cue src={`${F}frost-crackle.wav`} at={K.fingers} vol={0.65} />
      <Cue src={`${I}sub-boom.wav`} at={K.fingers + 0.2} vol={0.5} />
      {SCATTER.map((at, i) => (
        <Cue key={`sc${i}`} src={i % 2 ? `${F}wood-tak.wav` : `${F}wood-tak-2.wav`} at={at} vol={0.38 - i * 0.03} />
      ))}
      <Cue bed src={`${F}dhuni-fire.wav`} at={K.glowIn} until={K.razai} vol={0.32} fadeIn={1} loop />
      {[K.blow1, K.blow2, K.js3].map((at, i) => (
        <Cue key={`bl${i}`} src={`${HU}whistle-breath.wav`} at={at - 0.35} vol={0.52} />
      ))}
      <Cue src={`${HU}creature-scream.mp3`} at={K.js3} until={K.js3 + 0.7} vol={0.35} fadeOut={0.2} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3} until={K.js3 + 1.6} vol={0.95} fadeOut={0.6} />
      <Cue src={`${F}earth-thud.wav`} at={K.razai} vol={0.95} />
      <Cue src={`${HU}creature-breath.mp3`} at={K.hiss} until={K.hiss + 1.3} vol={0.75} fadeOut={0.3} />
      <Cue src={`${HU}strong-breathing.mp3`} at={K.breathBack} until={K.breathBack + 2.4} vol={0.38} fadeOut={0.6} />
      <Cue src={`${F}razai-drag.wav`} at={K.crawl} until={K.palm} vol={0.32} fadeIn={0.5} fadeOut={0.2} />
      {CRAWL_TICKS.map((at, i) => (
        <Cue key={`ct${i}`} src={`${F}wood-tak.wav`} at={at} vol={0.18 + i * 0.07} />
      ))}
      <Cue src={`${I}sub-boom.wav`} at={K.palm} vol={0.9} />
      <Cue src={`${F}wood-tak-2.wav`} at={K.palm} vol={0.82} />
      <Cue src={`${HU}strong-breathing.mp3`} at={K.palm + 0.1} until={K.palm + 1.2} vol={0.42} fadeOut={0.3} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={SEAM - 0.2} until={END} vol={0.18} />
    </>
  );
};

// ---------- Text (matched to Part 1, Part 2 & Part 4) ----------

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

const Pill: React.FC<{ label: string; opacity: number; top?: number; red?: boolean; size?: number }> = ({
  label,
  opacity,
  top = 260,
  red,
  size = 46,
}) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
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
          <div style={{ ...text(82, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>
            आज रात माँ की आवाज़ में<br />लोरी सुनाई दे…
          </div>
          <div
            style={{
              ...text(92, RED, FONT.title),
              position: 'relative',
              left: 0,
              marginTop: 14,
              opacity: red,
              textShadow: redGlow,
              transform: `scale(${1.2 - 0.2 * red})`,
            }}
          >
            तो आँखें मत खोलना।
          </div>
        </div>,
        <div key="hp" style={{ ...text(34, '#cfd8e6'), top: 1760, opacity: hk * 0.8 }}>
          🎧 हेडफ़ोन लगाकर सुनें
        </div>,
      );
    }
  }
  const recap = t < K.cta - 0.5 ? fade(t, 0, s('s7p5-recap').end + 0.25, 0.2) : 0;
  if (recap > 0) els.push(<Pill key="rc" label="पिछले भाग में…" opacity={recap * 0.9} top={250} size={36} />);

  if (t >= K.title && t < K.nazar) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.15], [0, 1], clamp) * interpolate(t, [K.nazar - 0.15, K.nazar], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(146, '#f4f4f4', FONT.title), top: 470, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>
        बत्ती मत बुझाना
      </div>,
      <div key="t3" style={{ ...text(60, '#ff3b3b'), top: 690, opacity: a(0.08), textShadow: redGlow }}>
        PART 5 · एक पल देर
      </div>,
      <Pill key="t4" label="🔴 रात 5/10 · लोग 6 · परछाइयाँ 7" opacity={a(0.14)} top={795} red size={42} />,
      <Pill key="t5" label="तीलियाँ: 5" opacity={a(0.2)} top={895} size={40} />,
    );
  }
  // Matchbox countdown clock pills
  const t5 = fade(t, K.tel, K.rakh + 0.6, 0.2);
  if (t5 > 0) els.push(<Pill key="c5" label="तीलियाँ: 5" opacity={t5} top={290} red size={46} />);
  const t4 = fade(t, K.rakh + 0.6, K.munni2, 0.2) + fade(t, M.match + 0.3, K.fingers, 0.2);
  if (t4 > 0) els.push(<Pill key="c4" label="तीलियाँ: 4" opacity={Math.min(1, t4)} top={290} red size={46} />);
  const tq = fade(t, s('s7p5-bikhar').start, K.blow1, 0.2);
  if (tq > 0) els.push(<Pill key="cq" label="तीलियाँ: ?" opacity={tq} top={290} red size={46} />);

  if (t >= K.cta - 0.4) {
    const out = 1 - prog(t, SEAM - 0.35, SEAM);
    const a = (d: number, len = 0.38) => interpolate(t, [K.cta - 0.4 + d, K.cta - 0.4 + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(54, '#f4f4f4', FONT.title), top: 340, opacity: a(0.05) }}>
        लोरी असल में कौन गा रहा था?
      </div>,
      <div key="e2" style={{ ...text(42, '#cfd8e6'), top: 495, opacity: a(0.35) }}>
        कमेंट करो 👇
      </div>,
      <Pill key="e3" label="🔴 रात 5/10" opacity={a(0.6)} top={585} red size={50} />,
      <div key="nx" style={{ position: 'absolute', top: 725, left: 60, width: 960, opacity: a(0.95) }}>
        <div style={{ ...text(96, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 6 में…</div>
        <div style={{ ...text(72, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 8 }}>
          वो ओढ़नी वाली…<br />किसकी परछाईं है?
        </div>
      </div>,
      <div key="e4" style={{ ...text(56), top: 1120, opacity: a(1.35) }}>
        @hauntedtoons.horror
      </div>,
      <div key="e5" style={{ position: 'absolute', top: 1220, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(1.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 48, color: '#fff', padding: '10px 36px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>
          FOLLOW करो · ताकि PART 6 मिस न हो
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

export const S7Part5Anim: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= K.js1 && t < K.js1 + 0.35;
  const hit2 = t >= K.js2 && t < K.js2 + 0.4;
  const hit3 = t >= K.js3 && t < K.js3 + 0.4;
  const coldShake = t >= K.fingers && t < K.fingers + 0.35;
  const shake = hit1 ? 34 : hit2 ? 32 : hit3 ? 30 : coldShake ? 12 : 2.5;
  const isSteadyDark = (t >= K.dark && t < K.glowIn) || (t >= K.razai + 0.8 && t < K.cta);
  return (
    <AbsoluteFill style={{ background: '#050404' }}>
      <Flicker amount={isSteadyDark ? 0 : 0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill style={{ filter: 'brightness(1.7) contrast(1.12)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <Shot t={t} />
            </svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.title} color="#ff2020" peak={0.22} dur={0.3} />
      <ColorFlash t={t} at={K.js1} color="#ff2020" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={K.js2} color="#ffffff" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={K.js3} color="#ff2020" peak={0.48} dur={0.25} />
      <ColorFlash t={t} at={K.palm} color="#ff2020" peak={0.2} dur={0.2} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t < K.cta - 0.35 && !(t >= K.title && t < K.nazar) ? <Captions t={t} tl={tl} hidden={['s7p5-hook', 's7p5-cta']} top={1530} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};

