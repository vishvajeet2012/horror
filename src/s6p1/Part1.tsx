// चौथा कंधा — PART 1 "कफ़नवाली गली" (HauntedToons), v2 (story6/scriptStory/part01-script.md, the only P1 script).
// Frame 0: a dark room, a sleeper's feet (a shape under the sheet) pointing at the door, a white kafan billowing
// outside its gap; the first sound is the danger, the far chant (0.15 s, far left), then the hook to the viewer.
// "मेरे पापा… हमेशा ऐसे ही सोते थे।" Title (रात 1/5). The kafan lane at night; house no. 4; the family goes in, Papa
// last in the fog; Amma draws three strokes (never mentioned); her rule (कंधे 3/4). Night: Manu turns the cot; Papa,
// warm, asleep: "सो जा, मनु…"; JS1 🤫 his hand clamps Manu's wrist, eyes shut (0.4 s of nothing, then a low hit,
// a whistle); ice-cold, ghee and wood smoke; Maa: "…काशी में।" The dogs stop, the fan winds down, 0.8 s of nothing;
// bamboo creaking far left; the chant with no footsteps, far → in front of the house. Chutki sits up asleep: "भैया…
// वो चौथे को लेने आए हैं।" Through the jaali: three shoulders, the fourth corner empty, the pole dragging; it stops.
// JS2 💥 the three covered heads turn as one, smash push-in, black. The bamboo scrapes along the wall behind his
// head (L → R); the chant goes away (false relief). Papa reversed, feet to the door again; Maa, half asleep:
// "पापा को… आराम करने दे।"; Papa: "मनु… दरवाज़ा खोल दे।" (the take Part 2's recap reuses). The camera slides along
// his feet to the door: petals, three pairs of feet; 2.5 s of heartbeat; the chant right behind the door, stops;
// "राम… नाम…" at the ear; JS3 💥 the door slammed inward once (it holds), black, silence. Whisper CTA, end card
// (PART 2 में… वो अर्थी किसे लेने आई है?), loop seam back into frame 0 with the far chant.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S6P1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Black, Zoom } from '../lib/ut-p1';
import { GROUND, scaleAt, TitleBg } from '../lib/ck-t';
import { DarkWake, JaaliPOV, Room, UnderDoor } from '../lib/ck-p1';
import { AmmaNight, Crouch, FarCot, GaliRaat, HookCot, LauDark, Makaan4Raat, PapaGrab, Ulte } from '../lib/ck-p1v2';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const LOOP = 0.6; // last seconds: back into the frame-0 shot (loop seam, AGENTS.md retention rules)
const talkOf = (t: number, ...ids: string[]) => (ids.some((id) => t >= s(id).start && t < s(id).end) ? 1 : 0);

// Word times measured on the takes (the caption chunks are only estimates): seconds after the line starts.
export const K = {
  murde: s('s6p1-hook2').start + 3.1, // "…मुर्दों"
  title: s('s6p1-hamesha').end + 0.2,
  gali: s('s6p1-hamesha').end + 1.75, // title card 1.55 s
  makaan: w('s6p1-gali2', 'ऊपर') - 0.15,
  amma: s('s6p1-gali2').end + 0.25,
  teen: s('s6p1-amma2').start + 3.6, // "जिसे तीन…"
  rule: s('s6p1-amma4').end + 0.1,
  room: s('s6p1-raat').start - 0.15,
  flip: s('s6p1-raat').start + 3.75, // "…खाट घुमा दी।"
  face: s('s6p1-sojaa').start - 0.4,
  pull: s('s6p1-sojaa').end - 0.15,
  hush1: s('s6p1-sojaa').end + 0.55, // 1.2 s of nothing, a slow push-in
  maa: s('s6p1-maa').start - 0.4,
  dark: s('s6p1-maa').end + 0.45,
  quiet: s('s6p1-kutte').start + 3.1, // "एक साथ चुप…": the dogs, the breathing, the room stop
  fanDown: s('s6p1-kutte').start + 0.75,
  still: s('s6p1-kutte').end + 0.48, // the fan's last tick; 0.8 s of nothing
  creak: s('s6p1-kutte').end + 1.28,
  wake: s('s6p1-awaaz').start - 1.0,
  chutki: s('s6p1-chutki').start - 1.1,
  jaali: s('s6p1-teen').start - 1.3,
  chautha: s('s6p1-teen').start + 1.85, // "चौथे कंधे…"
  stop: s('s6p1-teen').end + 0.05, // the bier stops in front of no. 4
  turn0: s('s6p1-sir').start + 1.25, // "एक साथ…": the heads begin to turn
  crouch: s('s6p1-sir').end + 1.0,
  ulte: s('s6p1-khaat').start - 1.3,
  maa2: s('s6p1-maa2').start - 0.25,
  maa2b: s('s6p1-maa2').start + 2.55, // "पापा को…"
  papa: s('s6p1-papa').start - 0.35,
  slide: s('s6p1-papa').end + 0.3,
  under: s('s6p1-pair').start + 0.75,
  pairs: s('s6p1-pair').start + 1.75, // "तीन जोड़ी…"
  beat: s('s6p1-pair').end + 0.05, // 2.5 s of heartbeat only
  end: s('s6p1-cta2').start - 0.35,
};
export const JS1 = s('s6p1-sojaa').end + 1.75; // 🤫 the grab, silent
export const HIT1 = JS1 + 0.4; // …0.4 s of nothing, then the low hit
export const JS2 = s('s6p1-sir').end + 0.2; // 💥 smash push-in (≤ 0.5 s after "घुमाया")
export const JS3 = s('s6p1-ramnaam').end + 0.12; // 💥 the door slammed inward
export const BLACK2 = JS2 + 0.32, BLACK3 = JS3 + 0.32;

// ---------- Picture ----------

// Where the bier's empty fourth corner is on screen in JaaliPOV (GaliNight's Zoom about (540, 1100), the bier at
// GROUND(d), scaled), so it can glow red.
const cornerAt = (t: number, d: number, z: number): [number, number] => {
  const sc = scaleAt(d), sway = Math.sin(t * 1.3) * 3, bob = Math.sin(t * 2.1) * 4, drag = Math.sin(t * 2.1) * 5;
  const Dx = lerp(250, 190 + drag, 0.42), Dy = lerp(-640, -4, 0.42);
  const X = 540 + (Dx + sway) * sc, Y = GROUND(d) + (Dy + bob) * sc;
  return [540 + (X - 540) * z, 960 + (Y - 1100) * z];
};

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  // Loop seam: frame 0 again (no red line), out of black.
  if (t >= END - LOOP) return (
    <g>
      <HookCot t={t} />
      <rect width={1080} height={1920} fill="#000" opacity={1 - prog(t, END - LOOP, END - 0.2)} />
    </g>
  );
  if (t < K.title) {
    const p = ease(prog(t, 0, K.title));
    return <HookCot t={t} z={1 + p * 0.12} cy={960 + p * 160} />;
  }
  if (t < K.gali) return <TitleBg t={t} />;
  if (t < K.makaan) return <GaliRaat t={t} p={prog(t, K.gali, K.makaan)} />;
  if (t < K.amma) return <Makaan4Raat t={t} go={prog(t, K.makaan + 0.2, K.makaan + 1.9)} p={prog(t, K.makaan + 1.2, K.amma - 0.2)} />;
  if (t < K.room) {
    // Amma: three fresh strokes on the sill, then up to her face ("neeche se upar"); the rule card dims her.
    const up = ease(prog(t, K.amma + 1.1, s('s6p1-amma1').end));
    const dim = prog(t, K.rule, K.rule + 0.5);
    return (
      <g>
        <AmmaNight t={t} p={0.15 + ease(prog(t, K.amma, K.rule)) * 0.45} talk={talkOf(t, 's6p1-amma1', 's6p1-amma2', 's6p1-amma3', 's6p1-amma4')}
          fresh={prog(t, K.amma + 0.1, K.amma + 1.0)} zc={[lerp(570, 540, up), lerp(1240, 880, up)]} />
        <rect width={1080} height={1920} fill="#000" opacity={dim * 0.7} />
      </g>
    );
  }
  if (t < K.face) {
    // Night: Papa feet to the door; Manu turns the cot round ("घर्र्र्").
    return <Room t={t} feetRight pillowRight={false} flip={ease(prog(t, K.flip, K.flip + 1.0))} manu={prog(t, K.room + 0.3, K.room + 1.1)} z={1.05 + prog(t, K.room, K.face) * 0.12} cx={560} cy={1180} />;
  }
  if (t < HIT1 + 0.05) {
    // "सो जा, मनु…" — he pulls the sheet up to Papa's chest; 1.2 s of quiet push-in; the hand clamps his wrist.
    const push = ease(prog(t, K.hush1, JS1));
    return <PapaGrab t={t} pull={prog(t, K.pull, K.pull + 0.75)} grab={prog(t, JS1, JS1 + 0.1)} talk={talkOf(t, 's6p1-sojaa')}
      z={1.08 + push * 0.32} cx={lerp(540, 480, push)} cy={lerp(980, 1000, push)} />;
  }
  if (t < K.maa) {
    // Held. Rime on his cuff, a thread of smoke from Papa's sleeve; at the end the fingers let go.
    return <PapaGrab t={t} pull={1} grab={1} frost={prog(t, w('s6p1-thande', 'बर्फ़'), w('s6p1-thande', 'बर्फ़') + 1.4)} smoke={prog(t, w('s6p1-thande', 'कपड़ों') - 0.2, w('s6p1-thande', 'कपड़ों') + 1.0)}
      loosen={prog(t, s('s6p1-thande').end - 0.3, s('s6p1-thande').end + 0.4)} z={1.36 - prog(t, HIT1, K.maa) * 0.12} cx={500} cy={1010} />;
  }
  if (t < K.dark) return <FarCot t={t} eyes={1} talk={talkOf(t, 's6p1-maa')} z={1.25 + prog(t, K.maa, K.dark) * 0.1} cx={330} cy={1040} />;
  if (t < K.wake) return <LauDark t={t} lit={t < K.quiet ? 0.55 : 0.4} />;
  if (t < K.chutki) return <DarkWake t={t} rise={ease(prog(t, s('s6p1-awaaz').start, s('s6p1-awaaz').end))} />;
  if (t < K.jaali) {
    // Chutki sits up, eyes shut, face to the door; then lies back down. Maa sleeps on.
    const up = prog(t, K.chutki + 0.1, s('s6p1-chutki').start - 0.1) * (1 - prog(t, s('s6p1-chutki').end + 0.25, s('s6p1-chutki').end + 1.15));
    return <FarCot t={t} sit={up} talk2={talkOf(t, 's6p1-chutki')} z={1.3 + prog(t, K.chutki, K.jaali) * 0.12} cx={470} cy={980} />;
  }
  if (t < JS2) {
    // Through the jaali: the bier comes up the lane on three shoulders and stops at no. 4. Then the three covered
    // heads turn up to the window, slowly, exactly together.
    const d = 0.86 - ease(prog(t, K.jaali + 0.3, K.stop)) * 0.44;
    const lift = ease(prog(t, K.turn0, s('s6p1-sir').end));
    const z = 1 + prog(t, K.stop, JS2) * 0.1;
    const glow = prog(t, K.chautha - 0.1, K.chautha + 0.5) * (1 - prog(t, K.stop + 0.6, K.stop + 1.4));
    const [gx, gy] = cornerAt(t, d, z);
    return (
      <g>
        <JaaliPOV t={t} d={d} lift={lift} z={z} />
        <defs>
          <radialGradient id="p1-corner">
            <stop offset="0%" stopColor="#ff2a2a" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#ff2a2a" stopOpacity={0} />
          </radialGradient>
        </defs>
        {glow > 0 && <circle cx={gx} cy={gy} r={90 * scaleAt(d) * 2 * z} fill="url(#p1-corner)" opacity={glow * (0.55 + 0.25 * Math.sin(t * 6))} style={{ mixBlendMode: 'screen' }} />}
      </g>
    );
  }
  if (t < BLACK2) {
    // JS2 💥: the moment they stop, the camera smashes in through the jaali onto the covered faces.
    const p = prog(t, JS2 - 0.02, JS2 + 0.14);
    return <Zoom z={1 + p * p * 1.8} cx={540} cy={1040}><JaaliPOV t={t} d={0.42} lift={1} z={1.1} /></Zoom>;
  }
  if (t < BLACK2 + 0.5) return <Black />;
  if (t < K.ulte) return <Crouch t={t} scrape={prog(t, K.crouch - 0.05, K.crouch + 2.45)} z={1.05 + prog(t, BLACK2, K.ulte) * 0.08} />;
  if (t < K.maa2) return <Ulte t={t} manu={1} z={1.02 + ease(prog(t, K.ulte, K.maa2)) * 0.2} cx={520} cy={1240} />;
  if (t < K.maa2b) return <FarCot t={t} eyes={0} talk={talkOf(t, 's6p1-maa2')} z={1.35} cx={300} cy={1060} />;
  if (t < K.papa) return <Ulte t={t} z={1.3 + prog(t, K.maa2b, K.papa) * 0.12} cx={420} cy={1260} dark={0.05} />;
  if (t < K.slide) {
    // "मनु… दरवाज़ा खोल दे।" — his face in darkness, eyes shut, the lips barely moving; no breath.
    return <PapaGrab t={t} sheet={false} manuHand={false} talk={talkOf(t, 's6p1-papa') * 0.6} shadow={0.7} tilt={14} dark={0.1}
      z={1.5 + prog(t, K.papa, K.slide) * 0.18} cx={360} cy={880} />;
  }
  if (t < K.under) {
    // Low along his feet (a black shape now, the sheet on the floor), sliding to the door… to the gap.
    const p = ease(prog(t, K.slide, K.under));
    return <HookCot t={t} bare cloth={0} z={1 + p * 1.5} cx={540} cy={lerp(1300, 1385, p)} dark={0.05} />;
  }
  if (t < JS3) return <UnderDoor t={t} inP={prog(t, K.under + 0.1, K.under + 1.6)} feet={prog(t, K.pairs, K.pairs + 0.5)} z={1 + prog(t, K.under, JS3) * 0.3} />;
  if (t < BLACK3) {
    // JS3 💥: the door is slammed inward once against its chain (it holds): the whole door jumps at us.
    const k = (t - JS3) / 0.32;
    const jump = Math.exp(-k * 4) * Math.sin(k * Math.PI * 3);
    return (
      <g>
        <g transform={`translate(540 1500) scale(${1 + 0.1 * Math.max(0, jump)}) translate(-540 -1500)`}>
          <UnderDoor t={t} inP={1} feet={1} z={1.3} />
        </g>
        {/* The leaves jump on their chain: the gap between them flares, dust shakes down. */}
        <line x1={540} y1={-40} x2={540} y2={1000} stroke="#ffe3a8" strokeWidth={10 + 26 * Math.abs(jump)} opacity={0.85 * Math.abs(jump)} />
        {Array.from({ length: 24 }).map((_, i) => (
          <circle key={i} cx={160 + ((i * 97) % 760)} cy={(i * 53) % 300 + k * 600} r={2 + (i % 3)} fill="#a8a296" opacity={0.7 * (1 - k)} />
        ))}
      </g>
    );
  }
  if (t < K.end) return <Black />;
  return <TitleBg t={t} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.55, 0.55, 1], clamp));
  return d;
};

// The chant's journey: each copy has its own level over time (absolute t), ducked under the voices.
const chantVol = (id: string, t: number) => {
  const a = s(id).start;
  switch (id) {
    // Frame 0: far left, clear for 0.75 s, then under hook1; gone after one "राम… नाम… सत्य है…".
    case 's6p1-chant-a': return interpolate(t, [a, a + 0.12, s('s6p1-hook1').start - 0.05, s('s6p1-hook1').start + 0.2, 3.5, 4.3], [0, 0.85, 0.85, 0.4, 0.4, 0], clamp);
    // Far down the lane, coming.
    case 's6p1-chant-b':
    case 's6p1-chant-far-a': return interpolate(t, [a, a + 1.4, s('s6p1-awaaz').end - 0.9, s('s6p1-awaaz').end + 0.6], [0, 0.8, 0.8, 0], clamp) * (0.5 + 0.5 * duck(t));
    // In front of the house, centre.
    case 's6p1-chant-out-a':
    case 's6p1-chant-out-b': return interpolate(t, [a, a + 1.0, a + 6.0, a + 6.5], [0, 0.6, 0.6, 0.3], clamp) * (0.45 + 0.55 * duck(t));
    case 's6p1-chant-out-c':
    case 's6p1-chant-out-d': return interpolate(t, [a, a + 0.4, K.stop - 0.6, K.stop + 0.05], [0.3, 0.55, 0.55, 0], clamp) * (0.45 + 0.55 * duck(t));
    // Going away: in front of the house → down the lane → gone.
    case 's6p1-chant-go': return interpolate(t, [a, a + 0.5, a + 3.6], [0, 0.6, 0.12], clamp);
    case 's6p1-chant-gone': return interpolate(t, [a, a + 0.6, a + 1.9, a + 3.0], [0, 0.42, 0.18, 0], clamp);
    // Into the loop seam: faint, far.
    case 's6p1-chant-loop': return interpolate(t, [a, a + 0.4], [0, 0.8], clamp);
    default: return 1;
  }
};

// The score (Story 1 Part 1's recipe: a drone that climbs through the night) goes quiet wherever silence is the
// weapon: before the grab (JS1), when the dogs stop, when the bier stops, in the black after JS2.
const hush = (t: number) => Math.min(
  interpolate(t, [K.hush1, K.hush1 + 0.25, HIT1 + 0.6, HIT1 + 2.6], [1, 0, 0, 1], clamp),
  interpolate(t, [K.quiet - 0.05, K.quiet, K.creak + 0.4, K.creak + 2.4], [1, 0, 0, 1], clamp),
  interpolate(t, [K.stop - 0.1, K.stop + 0.05, s('s6p1-sir').start - 0.1, s('s6p1-sir').start + 1.2], [1, 0, 0, 1], clamp),
  interpolate(t, [JS2 + 0.25, JS2 + 0.4, K.crouch + 2.6, K.crouch + 4.6], [1, 0, 0, 1], clamp),
);
// The climbing drone: low in the room, up with the chant, highest at the heads; down for the false relief; up again
// from Papa reversed to the feet under the door.
const climb = (t: number) => interpolate(t,
  [K.room, K.creak, K.jaali, JS2, K.crouch + 2.6, K.ulte, K.beat],
  [0.1, 0.18, 0.3, 0.44, 0.12, 0.26, 0.5], clamp);

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; bed?: boolean; volAt?: (t: number) => number; score?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, bed, volAt, score,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = volAt ? volAt(tAbs) : vol;
    if (bed) v *= duck(tAbs);
    if (score) v *= hush(tAbs);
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

// The score is cut into pieces that end where a silence starts and begin where it ends, so nothing of it exists in
// a silence (one long looped cue with a volume curve left a faint drone in the 1.5 s after the bier stops).
const SCORE: [number, number][] = [
  [K.room, K.hush1 + 0.25], [HIT1 + 0.6, K.quiet], [K.creak + 0.4, K.stop + 0.05],
  [s('s6p1-sir').start - 0.1, JS2 + 0.4], [K.crouch + 2.6, K.beat],
];
const Score: React.FC<{ src: string; from: number; volAt: (t: number) => number }> = ({ src, from, volAt }) => (
  <>
    {SCORE.filter(([, b]) => b > from).map(([a, b]) => (
      <Cue key={a} bed score src={src} at={Math.max(a, from)} until={b} volAt={volAt} fadeOut={b === K.beat ? 0.2 : 0} />
    ))}
  </>
);

const F = 'soundeffect/foley/';
const H = 'soundeffect/human/';
const I = 'soundeffect/impacts/';
const R = 'soundeffect/risers/';
const P = 'story6/voiceover/part1/fx/';
export const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  const creaks = (from: number, until: number, gap: number, vol: number) =>
    Array.from({ length: Math.max(0, Math.floor((until - from) / gap)) }).map((_, i) => <Cue key={`cr${from}${i}`} src={`${F}creaky-wood.mp3`} at={from + i * gap} until={from + i * gap + 1.4} vol={vol} fadeOut={0.3} />);
  return (
    <>
      {tl.segments.map((g) => {
        const from = g.start;
        const isChant = g.id.includes('chant');
        return (
          <Sequence key={g.id} from={Math.round(from * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
            <Html5Audio src={staticFile(g.file)} volume={isChant && g.id !== 's6p1-chant-door' ? (f: number) => chantVol(g.id, from + f / fps) : 1} />
          </Sequence>
        );
      })}
      {/* Frame 0 (and the seam): the dark room, the wind at the door, the kafan outside; a sting on "मुर्दों". */}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={K.title} vol={0.3} fadeOut={0.3} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={0} until={K.title} vol={0.2} fadeOut={0.3} />
      <Cue bed src="sound/drones/drone-terror-ambience.mp3" at={0.2} until={K.title} vol={0.26} fadeIn={2} fadeOut={0.3} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.murde} vol={0.32} />
      <Cue src={`${I}sub-boom.wav`} at={K.murde} vol={0.35} />
      {/* Title: sub-boom, the bamboo "चर्र". */}
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.42} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      <Cue src={`${F}creaky-wood.mp3`} at={K.title + 0.1} until={K.gali + 0.2} vol={0.35} fadeOut={0.3} />
      {/* The lane at night: wind, a dog far off; the family's steps, the door. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.gali} until={K.amma + 0.6} vol={0.24} fadeIn={0.3} fadeOut={0.6} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.gali} until={K.room} vol={0.13} loop fadeIn={0.8} fadeOut={0.5} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={K.gali + 1.0} until={K.gali + 5.0} vol={0.12} fadeOut={1} />
      <Cue src={`${F}walking-on-stones.mp3`} at={K.makaan + 0.2} until={K.makaan + 2.0} vol={0.18} fadeOut={0.4} />
      <Cue src={`${F}creaky-door-open.mp3`} at={K.makaan + 1.7} vol={0.16} />
      {/* Amma: chalk on the sill (three strokes); a thin wind; the counter; the rule. */}
      <Cue src={`${F}pen-write.wav`} at={K.amma + 0.1} until={K.amma + 1.05} vol={0.3} fadeOut={0.15} />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.amma + 0.4} until={K.room} vol={0.1} fadeIn={0.6} fadeOut={0.5} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.teen} vol={0.3} />
      <Cue src={`${I}sub-boom.wav`} at={K.teen} vol={0.25} />
      <Cue src={`${I}sub-boom.wav`} at={K.rule} vol={0.35} />
      {/* Music only under Amma's rule (the trusted elder), cut dead on the rule card. */}
      <Cue bed src="sound/music/haunted-slow-orchestra.mp3" at={s('s6p1-amma1').start - 0.3} until={K.rule + 0.05} vol={0.3} fadeIn={1.2} />
      {/* The score from the night on: the climbing drone; an organ under it once the chant comes. */}
      <Score src="sound/drones/low-drone-loop.wav" from={K.room} volAt={(t) => climb(t) * Math.min(1, (t - K.room) / 1.0)} />
      <Score src="sound/drones/creepy-organ-drone.mp3" from={s('s6p1-awaaz').start} volAt={(t) => 0.14 * Math.min(1, (t - s('s6p1-awaaz').start) / 3)} />
      <Cue bed score src="sound/ambience/terror-night-ambiance.mp3" at={K.jaali} until={K.stop} vol={0.18} fadeIn={1} />
      {/* Night in the room: the lantern, the ceiling fan's loose blade, Maa and Chutki asleep; the cot "घर्र्र्". */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.room - 0.3} until={K.hush1 + 0.2} vol={0.24} fadeIn={0.4} fadeOut={0.3} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.room} until={K.hush1 + 0.2} vol={0.15} loop fadeIn={0.4} fadeOut={0.3} />
      <Cue bed src={`${P}pankha-chal.wav`} at={K.room} until={K.hush1 + 0.2} vol={0.4} loop fadeIn={0.5} fadeOut={0.3} />
      <Cue bed src={`${H}sleep-breathing.mp3`} at={K.room + 0.4} until={K.hush1 + 0.2} vol={0.12} fadeIn={0.5} fadeOut={0.3} />
      <Cue src={`${P}khaat-gharr.wav`} at={K.flip - 0.05} vol={0.7} />
      <Cue src={`${F}wooden-floorboard-creak.mp3`} at={K.flip + 0.95} vol={0.25} />
      {/* JS1 🤫: the sheet pulled up; 1.2 s of nothing; the grab (silent); 0.4 s of nothing; a low hit; a whistle. */}
      <Cue src={`${F}razai-drag.wav`} at={K.pull - 0.05} until={K.pull + 0.8} vol={0.3} fadeOut={0.2} />
      <Cue src={`${P}hit-low.wav`} at={HIT1} until={HIT1 + 2.4} vol={0.95} fadeOut={1.0} />
      <Cue src={`${I}sub-boom.wav`} at={HIT1} vol={1} />
      <Cue src={`${H}tinnitus-ring.wav`} at={HIT1 + 0.1} until={s('s6p1-thande').start + 1.6} vol={0.3} fadeOut={1.2} />
      <Cue src={`${F}frost-crackle.wav`} at={w('s6p1-thande', 'बर्फ़')} until={w('s6p1-thande', 'बर्फ़') + 2.0} vol={0.22} fadeIn={0.2} fadeOut={0.5} />
      {/* The night carries on: the room, the fan, the breathing; dogs far off. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={s('s6p1-thande').start + 0.6} until={K.quiet} vol={0.22} fadeIn={1.0} fadeOut={0.05} />
      <Cue bed src={`${P}pankha-chal.wav`} at={s('s6p1-thande').start + 0.6} until={K.fanDown} vol={0.4} loop fadeIn={1.0} fadeOut={0.05} />
      <Cue bed src={`${H}sleep-breathing.mp3`} at={K.maa} until={K.quiet} vol={0.13} fadeIn={0.6} fadeOut={0.05} />
      <Cue bed src={`${F}dogs-howling-chorus.mp3`} at={s('s6p1-maa').start + 1.0} until={K.quiet} vol={0.16} loop fadeIn={1.2} fadeOut={0.05} />
      {/* "…एक साथ चुप हो गए।" Everything at once: dogs, breath, room. The fan winds down "ठक… ठक"; 0.8 s of nothing. */}
      <Cue src={`${P}pankha-ruk.wav`} at={K.fanDown} until={K.still + 0.05} vol={0.4} />
      {/* Far left: the bamboo "चर्र… चर्र…"; the chant with no footsteps, coming (far → in front of the house). */}
      <Cue src={`${P}baans-charr.wav`} at={K.creak} vol={0.55} />
      <Cue bed src="sound/drones/deep-cinematic-wind-hum.mp3" at={s('s6p1-awaaz').start - 0.5} until={K.stop} vol={0.2} fadeIn={1.2} fadeOut={0.1} />
      {creaks(s('s6p1-awaaz').end - 0.5, K.stop - 0.6, 1.5, 0.16)}
      {/* Chutki sits up. */}
      <Cue src={`${F}razai-drag.wav`} at={K.chutki} vol={0.22} />
      <Cue src={`${H}single-heartbeat.mp3`} at={w('s6p1-chutki', 'चौथे')} vol={0.45} />
      {/* The jaali: the pole dragging on the stones; it stops. 1.5 s of nothing. */}
      <Cue src={`${F}soil-shift.wav`} at={K.jaali} until={K.stop} vol={0.2} loop fadeIn={0.5} fadeOut={0.15} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.chautha} vol={0.28} />
      {/* The heads turn (a heartbeat under it); JS2 💥 smash push-in, black. */}
      <Cue src={`${H}slow-heartbeat.mp3`} at={s('s6p1-sir').start} until={JS2} vol={0.35} fadeIn={0.4} />
      <Cue src={`${F}neck-creak.wav`} at={K.turn0 + 0.2} vol={0.3} />
      <Cue src={`${R}horror-swish.mp3`} at={JS2 - 0.15} vol={0.4} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS2} until={JS2 + 2.0} vol={1} fadeOut={0.8} />
      <Cue src={`${I}big-cinematic-impact.mp3`} at={JS2 - 0.9} until={JS2 + 1.6} vol={0.5} fadeOut={0.8} />
      <Cue src={`${I}sub-boom.wav`} at={JS2} vol={0.6} />
      <Cue src={`${H}tinnitus-ring.wav`} at={BLACK2} until={K.crouch + 1.0} vol={0.12} fadeOut={0.6} />
      {/* Under the window: the bamboo scraping the outside of the wall behind his head, L → R; his breath; the chant
          going away (in front → down the lane → gone). */}
      <Cue src={`${P}baans-khrr.wav`} at={K.crouch} vol={0.95} />
      <Cue src={`${H}strong-breathing.mp3`} at={K.crouch - 0.2} until={s('s6p1-door').end} vol={0.16} fadeIn={0.3} fadeOut={0.6} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.crouch + 1.5} until={K.slide} vol={0.2} fadeIn={1.0} fadeOut={0.4} />
      {/* Papa reversed: a sting; the lantern; Maa's sleep-breath. */}
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.ulte + 0.35} vol={0.36} />
      <Cue src={`${I}sub-boom.wav`} at={K.ulte + 0.35} vol={0.3} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.ulte} until={K.beat} vol={0.12} loop fadeIn={0.4} fadeOut={0.2} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.papa} until={K.slide + 0.4} vol={0.06} fadeIn={0.5} fadeOut={0.4} />
      {/* To the door: the wind outside, petals sliding in, the feet. Then nothing but the heartbeat (2.5 s). */}
      <Cue src="sound/ambience/soft-wind-interior.mp3" at={K.slide} until={K.beat} vol={0.16} fadeIn={0.4} fadeOut={0.2} />
      <Cue src={`${P}pankhudi-sarr.wav`} at={K.under + 0.1} vol={0.5} />
      <Cue src={`${H}single-heartbeat.mp3`} at={K.pairs} vol={0.6} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.beat} until={JS3} vol={0.6} fadeIn={0.15} />
      {/* JS3 💥: the door slammed inward ("धड़"), the chain-latch jumping, the hit; then black and 1 s of silence. */}
      <Cue src={`${I}door-bang.wav`} at={JS3} until={JS3 + 0.8} vol={1} fadeOut={0.35} />
      <Cue src={`${P}kundi-rattle.wav`} at={JS3 + 0.02} until={JS3 + 0.8} vol={0.8} fadeOut={0.3} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS3} until={JS3 + 0.8} vol={1} fadeOut={0.45} />
      <Cue src={`${I}sub-boom.wav`} at={JS3} until={JS3 + 0.8} vol={0.85} fadeOut={0.45} />
      {/* End card, then the seam: frame 0's room and wind (and the far chant, a timeline line). */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={s('s6p1-cta2').start + 0.2} until={END - LOOP} vol={0.08} loop fadeIn={0.8} fadeOut={0.3} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={END - LOOP - 0.3} until={END} vol={0.3} fadeIn={0.4} />
      <Cue src="sound/ambience/soft-wind-interior.mp3" at={END - LOOP - 0.3} until={END} vol={0.2} fadeIn={0.4} />
    </>
  );
};

// ---------- Text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const RED = '#c0141c';
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

// Watermark: only the handle, small and faint (AGENTS.md retention rules: no promo look).
const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 140, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, color: '#ffffff', opacity: 0.3, textShadow: OUTLINE, letterSpacing: 1 }}>
    @hauntedtoons.horror
  </div>
);

const Pill: React.FC<{ label: string; opacity: number; top?: number; red?: boolean; size?: number }> = ({ label, opacity, top = 260, red, size = 46 }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '6px 30px', borderRadius: 14, border: red ? `4px solid ${RED}` : 'none', background: red ? 'rgba(120,10,16,0.6)' : 'rgba(5,7,12,0.6)', textShadow: OUTLINE, letterSpacing: 1 }}>{label}</div>
  </div>
);

// The counter: "कंधे 3/4" with four shoulders, three taken and the fourth empty, glowing red (hot = how hard).
const KandhePill: React.FC<{ opacity: number; hot: number; t: number; top?: number; size?: number }> = ({ opacity, hot, t, top = 290, size = 52 }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '6px 28px', borderRadius: 14, border: `4px solid ${RED}`, background: 'rgba(5,7,12,0.66)', textShadow: OUTLINE, letterSpacing: 1 }}>
      <span>कंधे 3/4</span>
      <span style={{ display: 'flex', gap: 8 }}>
        {[0, 1, 2].map((k) => <span key={k} style={{ width: 22, height: 22, borderRadius: 11, background: '#e9e5d8' }} />)}
        <span style={{ width: 22, height: 22, borderRadius: 11, border: `3px solid ${RED}`, boxSizing: 'border-box', background: `rgba(255,32,32,${0.25 + 0.5 * hot * (0.6 + 0.4 * Math.sin(t * 6))})`, boxShadow: `0 0 ${10 + 18 * hot}px rgba(255,40,40,${0.4 + 0.5 * hot})` }} />
      </span>
    </div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // Frame 0 (and the loop seam, without the red line so the seam matches frame 0): the question, big.
  const q = t < K.end ? interpolate(t, [K.title - 0.2, K.title], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
  if (q > 0) {
    const red = t < K.end ? interpolate(t, [K.murde - 0.05, K.murde + 0.12], [0, 1], clamp) : 0;
    els.push(
      <div key="hp" style={{ ...text(34, '#cfd8e6'), top: 250, opacity: q * 0.85 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
      <div key="q1" style={{ ...text(96, '#f4f4f4', FONT.title), top: 420, opacity: q }}>अभी… आपके पैर<br />किस तरफ़ हैं?</div>,
    );
    if (red > 0) els.push(
      <div key="q2" style={{ ...text(84, RED, FONT.title), top: 690, opacity: q * red, textShadow: redGlow, transform: `scale(${1.2 - 0.2 * red})` }}>दरवाज़े की तरफ़ पैर…<br />सिर्फ़ मुर्दों के।</div>,
    );
  }
  // Title: ≤ 1.6 s with the night counter (rule 7).
  if (t >= K.title && t < K.gali) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.2], [0, 1], clamp) * interpolate(t, [K.gali - 0.15, K.gali], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(190, '#f4f4f4', FONT.title), top: 460, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>चौथा कंधा</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 740, opacity: a(0.12), textShadow: redGlow }}>PART 1</div>,
      <Pill key="t4" label="🔴 रात 1/5" opacity={a(0.24)} top={840} red size={50} />,
    );
  }
  // कंधे 3/4: first at Amma's "तीन लोग", again through the jaali (the fourth corner glowing).
  const k1 = fade(t, K.teen, s('s6p1-amma3').start + 1.6, 0.2);
  const k2 = fade(t, K.chautha - 0.15, s('s6p1-sir').start, 0.25);
  if (k1 > 0) els.push(<KandhePill key="k1" t={t} opacity={k1} hot={0.4} size={52 + (1 - prog(t, K.teen, K.teen + 0.3)) * 16} />);
  if (k2 > 0) els.push(<KandhePill key="k2" t={t} opacity={k2} hot={1} />);
  // The rule card.
  const rule = fade(t, K.rule, s('s6p1-raat').start + 0.7, 0.3);
  if (rule > 0) els.push(
    <div key="rb" style={{ position: 'absolute', top: 500, left: 0, width: 1080, height: 380, opacity: rule, background: 'linear-gradient(180deg, rgba(5,7,12,0) 0%, rgba(5,7,12,0.85) 25%, rgba(5,7,12,0.85) 75%, rgba(5,7,12,0) 100%)' }} />,
    <div key="r1" style={{ ...text(64, '#f4f4f4', FONT.title), top: 560, opacity: rule }}>दरवाज़े की तरफ़ पैर मत करना।</div>,
    <div key="r2" style={{ ...text(76, RED, FONT.title), top: 680, opacity: rule, textShadow: redGlow }}>उस अर्थी को मत देखना।</div>,
  );
  // The night clock, once, as the room goes dark.
  const night = fade(t, s('s6p1-raat').start + 0.8, s('s6p1-raat').end, 0.3);
  if (night > 0) els.push(<Pill key="n" label="🔴 रात 1/5" opacity={night * 0.9} top={290} red size={44} />);
  // End card (rule 13): the comment question (written), the counter, the PART 2 teaser, the handle, FOLLOW.
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(62, '#f4f4f4', FONT.title), top: 330, opacity: a(0.1) }}>आपके पैर अभी…</div>,
      <div key="e1" style={{ ...text(84, RED, FONT.title), top: 415, opacity: a(0.4), textShadow: redGlow }}>किस तरफ़ हैं?</div>,
      <div key="e2" style={{ ...text(44, '#cfd8e6'), top: 540, opacity: a(0.8) }}>कमेंट करो 👇</div>,
      <Pill key="e3" label="🔴 रात 1/5" opacity={a(1.1)} top={640} red size={52} />,
      <div key="nx" style={{ position: 'absolute', top: 790, left: 60, width: 960, opacity: a(1.5) }}>
        <div style={{ ...text(100, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 2 में…</div>
        <div style={{ ...text(76, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 6 }}>वो अर्थी किसे<br />लेने आई है?</div>
      </div>,
      <div key="e4" style={{ ...text(60), top: 1160, opacity: a(2.1) }}>@hauntedtoons.horror</div>,
      <div key="e5" style={{ position: 'absolute', top: 1260, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.4) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 48, color: '#fff', padding: '10px 36px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>FOLLOW करो · ताकि PART 2 मिस न हो</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// ---------- Composition ----------

// silent: picture only (the YouTube cut's blurred side fill draws a second, muted copy).
export const S6Part1: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= HIT1 && t < HIT1 + 0.3;
  const hit2 = t >= JS2 - 0.05 && t < BLACK2;
  const hit3 = t >= JS3 && t < BLACK3;
  const turning = t >= K.turn0 && t < JS2;
  const shake = hit2 ? 34 : hit3 ? 30 : hit1 ? 22 : turning ? 3.5 : 2.5;
  const quiet = t >= K.hush1 && t < HIT1; // JS1's held breath: the camera stops breathing too
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={quiet ? 0.6 : shake}>
          <AbsoluteFill>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.murde} color="#ff2020" peak={0.2} dur={0.3} />
      <ColorFlash t={t} at={HIT1} color="#eef3ff" peak={0.3} dur={0.15} />
      <ColorFlash t={t} at={JS2} color="#ff2020" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={JS3} color="#eef3ff" peak={0.45} dur={0.18} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {((t < K.end && t >= K.gali - 0.05) || t < K.title) && !(t >= JS2 && t < BLACK2 + 0.5) && !(t >= JS3 && t < K.end) ? <Captions t={t} tl={tl} hidden={['s6p1-hook1', 's6p1-hook2']} top={1540} /> : null}
      {silent ? null : <SoundDesign />}
    </AbsoluteFill>
  );
};
