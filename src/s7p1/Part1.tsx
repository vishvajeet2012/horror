// बत्ती मत बुझाना — PART 1 "सातवीं परछाईं" (HauntedToons, Story 7), v7 FINAL (story7/scriptStory/part01-script.md).
// Cold open on the mud wall: six people, six shadows, the hook. Title (रात 1/10, लोग 6 · परछाइयाँ 6). The dhani;
// Munni asks to hold Deepu's hand. Dadi's lantern, Dadi's rule; she counts: एक… छह… सात — a seventh by the door
// (odhni, plait, still edges, nobody in front of her). Her grip: "बत्ती मत बुझाना… फ़ौरन तीली जलाना!" Night: the
// seventh lays her palm over the flame's image. JS1 👁️: she is by Deepu's shadow, then at his ear — hit, whistle,
// and she is back at the door. The oil runs out. Dark: "…मत…" eaten by the wind, bare feet round the sleepers,
// Dadi mumbling from her place, Deepu lets go of Munni's hand. Matches: shadows in the wrong places; JS2 💥 the
// odhni black over his lit face, fingers an inch from his wrist, "फ़्फ़ू"; the lantern relit. He counts six.
// Nothing behind Munni; her hand goes slack; a small shadow cowering by the door; Munni sits up: "भैया… बत्ती
// मत बुझाना।" JS3 🤫: she moth-crawls to the lantern, palms on the hot glass, "टन्न". End card, loop seam.
// Humans vs shadows (script's visual rule): people are lantern-lit with coloured razais; shadows are only on the
// wall, near-black and soft; Badki is the only one with nobody in front of her and edges that never move.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S7P1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { DadiLamp7, Dark7, Dhani, DimWall, HandHold7, MatchFlash7, MatchHand7, MunniRise7, NightWall7, Crawl7, Palms7, Profile7, Wall7, WristGrip7, DOOR7_X, LN7 } from '../lib/bm-p1';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const LOOP = 0.6; // last seconds: back into the frame-0 shot (loop seam, AGENTS.md retention rules)
const chunk = (id: string, i: number) => s(id).captions[i].start;

export const K = {
  pop: w('s7p1-hook2', 'बत्ती'),
  title: s('s7p1-hook2').end + 0.2,
  dhani: s('s7p1-dhani').start - 0.3,
  room: w('s7p1-dhani', 'कच्चे') - 0.2,
  hands: w('s7p1-haath', 'अँधेरे') - 0.2,
  clasp: s('s7p1-haath').end + 0.1,
  lamp: s('s7p1-niyam').start + 0.45,
  count: s('s7p1-count').start - 0.4,
  saat: s('s7p1-saat').start,
  grip: s('s7p1-rule').start - 0.15,
  squeeze: w('s7p1-rule', 'फ़ौरन'),
  night: s('s7p1-saatvi').start - 0.7,
  palm: w('s7p1-saatvi', 'लालटेन'),
  zoom: s('s7p1-saatvi').end + 0.35,
  js1a: s('s7p1-nazar').start - 1.5,
  js1cut: s('s7p1-nazar').end + 0.1,
  js1: s('s7p1-nazar').end + 0.9,
  doze: s('s7p1-teenbaje').start,
  oil: w('s7p1-teenbaje', 'तेल'),
  out: s('s7p1-teenbaje').end + 1.3,
  mat: s('s7p1-mat').start,
  walk: s('s7p1-kaan').end + 0.8,
  halt: s('s7p1-pair').end - 0.8,
  chhoda: s('s7p1-chhoda').start - 0.3,
  let: w('s7p1-chhoda', 'हाथ'),
  box: s('s7p1-teeli1').start - 1.2,
  m1: s('s7p1-teeli1').end + 0.15,
  m2: s('s7p1-teeli2').end + 0.45,
  m3: w('s7p1-teeli3', 'लालटेन') - 0.7,
  relit: w('s7p1-teeli3', 'लालटेन') + 0.45,
  count2: s('s7p1-gina').start,
  six: chunk('s7p1-gina', 6),
  empty: s('s7p1-peeche').start - 0.2,
  slack: s('s7p1-peeche').end + 0.3,
  door: s('s7p1-peeche').end + 2.4,
  sit: s('s7p1-munni').start - 2.0,
  crawl: s('s7p1-munni').end + 0.65,
  end: s('s7p1-cta').start - 0.6,
};
const FLASH1 = 1.2;
const JS2 = K.m2 + 1.9; // the match dies, MAX hit
const SLAP = K.crawl + 0.55; // JS3: palms on the hot glass, "टन्न"
// Which shadow is being counted (index) and how hard its glow is, from the per-number caption chunks.
const countAt = (t: number, id: string, first: number, order: number[]) => {
  for (let i = order.length - 1; i >= 0; i--) {
    const a = chunk(id, first + i);
    if (t >= a) return { idx: order[i], amt: interpolate(t, [a, a + 0.12, a + 0.7], [0, 1, 0.4], clamp) };
  }
  return { idx: -1, amt: 0 };
};
// Each bare-foot step: the coals dim, then flare.
const STEP = 0.78;
const ember = (t: number) => {
  let e = 1;
  if (t >= K.walk && t < K.halt + 1.6) {
    const u = ((t - K.walk) % STEP) / STEP;
    e = 0.45 + 0.55 * (1 - Math.exp(-u * 5)) + 0.22 * Math.exp(-((u - 0.45) ** 2) / 0.01);
  }
  const gust = interpolate(t, [K.mat + 0.3, K.mat + 0.6, K.mat + 1.8], [0, 1, 0], clamp);
  return e * (1 + 0.6 * gust);
};

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= END - LOOP) return (
    <g>
      <Wall7 t={t} id="hk" />
      <rect width={1080} height={1920} fill="#000" opacity={1 - prog(t, END - LOOP, END - 0.25)} />
    </g>
  );
  if (t < K.title) return <Wall7 t={t} id="hk" z={1 + ease(prog(t, 0, K.title)) * 0.05} />;
  if (t < K.dhani) return <Wall7 t={t} id="tt" k={0.32} z={1.05} />;
  if (t < K.room) return <Dhani t={t} p={prog(t, K.dhani, K.room)} />;
  if (t < K.hands) {
    // The six of them before sleep; Munni edges over to Deepu as she asks.
    const p = ease(prog(t, K.room, K.hands));
    return <Wall7 t={t} id="rm" z={1 + p * 0.32} fx={540 - p * 50} fy={1100 + p * 150} scoot={prog(t, s('s7p1-haath').start - 0.4, s('s7p1-haath').start + 1.6)} />;
  }
  if (t < K.lamp) return <HandHold7 t={t} reach={prog(t, K.hands, K.clasp - 0.4)} grip={prog(t, K.clasp - 0.35, K.clasp + 0.25)} z={1 + prog(t, K.hands, K.lamp) * 0.05} />;
  if (t < K.count) {
    // "बस एक लालटेन… और दादी का एक नियम।" — from the lantern up to Dadi.
    const p = ease(prog(t, K.lamp + 0.3, w('s7p1-niyam', 'दादी')));
    return <DadiLamp7 t={t} z={1.8 - p * 0.75} fy={1690 - p * 330} />;
  }
  if (t < K.grip) {
    const c = countAt(t, 's7p1-count', 0, [0, 1, 2, 3, 4, 5]);
    const seven = t >= K.saat + 0.15;
    const pb = ease(prog(t, K.saat + 0.1, K.saat + 2.0));
    return (
      <Wall7 t={t} id="ct" z={1.12 + pb * 0.4} fx={540 + pb * 300} fy={1080 - pb * 120}
        glowAt={seven ? 6 : c.idx} glowAmt={seven ? interpolate(t, [K.saat + 0.15, K.saat + 0.4, K.saat + 1.6], [0, 1, 0.3], clamp) : c.amt}
        point={seven ? 6 : Math.max(0, c.idx)} badki={seven ? 1 : 0.1} />
    );
  }
  if (t < K.night) return <WristGrip7 t={t} p={prog(t, K.grip, K.night)} squeeze={t >= K.squeeze ? Math.min(1, (t - K.squeeze) * 4) : 0} />;
  if (t < K.zoom) {
    // Night: the seventh stretches her arm across the wall and lays her palm over the flame's image.
    const arm = prog(t, K.palm - 0.5, K.palm + 1.6) * (1 - prog(t, K.zoom - 0.6, K.zoom));
    return <NightWall7 t={t} id="nt" lit={1} z={1 + ease(prog(t, K.night, K.zoom)) * 0.1} droop={0.2} badki={1} badkiArm={arm} />;
  }
  if (t < K.js1cut) {
    // JS1 set-up 👁️: close on Deepu's shadow; 1.5 s before he says it, she is there at the right edge.
    return <NightWall7 t={t} id="z1" lit={1} z={1.55 + prog(t, K.zoom, K.js1cut) * 0.06} fx={520} fy={1050} droop={0.3} badki={interpolate(t, [K.js1a, K.js1a + 0.25], [0, 1], clamp)} badkiX={792} />;
  }
  if (t < K.js1) return <DadiLamp7 t={t} k={0.85} droop={0.6} z={1.15} fy={1400} />;
  if (t < K.js1 + 0.42) return <NightWall7 t={t} id="z2" lit={1} z={1.62} fx={520} fy={1030} droop={0.3} badki={1} badkiX={792} badkiBend={1} />;
  if (t < K.out) {
    // …and the next frame she is at the door, as if she never moved. Then the oil goes: "भक… भक…", out.
    const going = prog(t, K.oil, K.out);
    const bhak = going > 0 ? 1 - going * 0.75 - 0.3 * going * Math.abs(Math.sin(t * 9)) : 1;
    return <NightWall7 t={t} id="nt2" lit={Math.max(0, bhak)} z={1 + ease(prog(t, K.js1, K.out)) * 0.14} fx={520} droop={0.3 + 0.7 * prog(t, K.doze, K.doze + 2.5)} badki={1} />;
  }
  if (t < K.chhoda) {
    // Dark. "…मत…", the wind; bare feet past the coals; they stop by a sleeper (whose, it doesn't show).
    const cross = prog(t, K.walk + 0.4, K.walk + 3.0);
    const halt = prog(t, K.halt, K.halt + 2.2);
    const walking = t >= K.walk + 0.4 && t < K.walk + 3.0;
    const halting = t >= K.halt && t < s('s7p1-jala').start - 0.3;
    const x = walking ? 160 + cross * 820 : 520 + ease(halt) * 170;
    const ph = walking ? (t - K.walk) * (Math.PI * 2 / (STEP * 2)) : halt < 1 ? halt * Math.PI * 3 : Math.PI / 2;
    const feet = walking ? 1 : halting ? interpolate(t, [K.halt, K.halt + 0.4, s('s7p1-jala').start - 0.9, s('s7p1-jala').start - 0.3], [0, 0.9, 0.9, 0], clamp) : 0;
    return <Dark7 t={t} e={ember(t)} walk={walking || halting ? x : null} phase={ph} feet={feet} sleeper={halting ? feet * 0.9 : 0} />;
  }
  if (t < K.box) return <HandHold7 t={t} ember part={prog(t, K.let - 0.2, K.let + 0.9)} slack={prog(t, K.let + 0.3, K.let + 1.2)} />;
  if (t < K.m1) return <Dark7 t={t} e={0.7} />;
  if (t < K.m1 + FLASH1) {
    const p = prog(t, K.m1, K.m1 + FLASH1);
    return <MatchFlash7 t={t} flame={interpolate(p, [0, 0.08, 0.7, 1], [0, 1, 0.8, 0], clamp)} />;
  }
  if (t < K.m2) return <Dark7 t={t} e={0.6} />;
  if (t < JS2) {
    // JS2 💥: the second match. Light, the black over his face, fingers from below, then "फ़्फ़ू".
    const f = interpolate(t, [K.m2, K.m2 + 0.08], [0, 1], clamp);
    return <Profile7 t={t} flame={f} creep={prog(t, K.m2 + 0.12, K.m2 + 0.5)} fingers={prog(t, K.m2 + 0.5, K.m2 + 1.55)} drag={prog(t, K.m2 + 0.1, K.m2 + 1.7)} blow={prog(t, K.m2 + 1.72, JS2)} />;
  }
  if (t < JS2 + 0.6) return <rect width={1080} height={1920} fill="#000" />;
  if (t < K.m3) return <Dark7 t={t} e={interpolate(t, [JS2 + 0.6, JS2 + 1.6], [0, 0.6], clamp)} />;
  if (t < K.count2) {
    // Third match: its small light by the lantern, then the wick catches.
    const m = interpolate(t, [K.m3, K.m3 + 0.1], [0, 1], clamp);
    const lamp = prog(t, K.relit, K.relit + 0.5);
    return (
      <g>
        <NightWall7 t={t} id="rl" lit={Math.max(0.28 * m, lamp)} munniGone kid={1} droop={1} hold={false} lampOverride={lamp} />
        {t < K.relit + 0.6 && <MatchHand7 x={LN7.x + 70} y={LN7.y - 60} flame={m * (1 - lamp * 0.7)} t={t} glowR={260} />}
      </g>
    );
  }
  if (t < K.empty) {
    // He counts like Dadi: Dadi, Maa, himself, Chacha, Chachi… and the small one by the door makes six.
    const c = countAt(t, 's7p1-gina', 1, [0, 1, 2, 4, 5, 6]);
    return <NightWall7 t={t} id="c2" lit={1} munniGone kid={1} droop={1} glowAt={c.idx} glowAmt={c.amt} />;
  }
  if (t < K.slack) {
    // Slow push to Munni's place: her razai… and nothing on the wall behind it.
    const p = ease(prog(t, K.empty, K.slack));
    return <NightWall7 t={t} id="em" lit={1} munniGone kid={1} droop={1} z={1 + p * 0.75} fx={540 + p * 66} fy={1100 + p * 230} empty={prog(t, w('s7p1-peeche', 'दीवार'), w('s7p1-peeche', 'कुछ'))} />;
  }
  if (t < K.door) return <HandHold7 t={t} slack={prog(t, K.slack + 0.5, K.slack + 1.6)} z={1.08} />;
  if (t < K.sit) return <NightWall7 t={t} id="dk" lit={1} z={1.75} fx={DOOR7_X - 120} fy={1080} munniGone kid={1} kidCower={1} droop={1} hold={false} />;
  if (t < K.crawl) return <MunniRise7 t={t} rise={prog(t, K.sit, K.sit + 1.6)} eyes={1 + prog(t, K.sit + 1.2, K.sit + 1.8)} z={1 + prog(t, K.sit, K.crawl) * 0.12} />;
  if (t < SLAP) return <Crawl7 t={t} p={prog(t, K.crawl, SLAP)} />;
  if (t < SLAP + 0.3) return <Palms7 t={t} slap={prog(t, SLAP, SLAP + 0.06)} />;
  if (t < K.end) return <rect width={1080} height={1920} fill="#000" />;
  return <DimWall t={t} k={0.14} shadows={false} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.55, 0.55, 1], clamp));
  return d;
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; bed?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, bed,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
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
const H = 'soundeffect/human/';
const I = 'soundeffect/impacts/';
const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  const munniEnd = s('s7p1-munni').end;
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Hook: the lantern's "भक", the room, the wind at the door gap. */}
      <Cue src={`${F}diya-ignite.wav`} at={0} vol={0.3} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={K.title} vol={0.3} fadeOut={0.3} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={0} until={K.title} vol={0.22} fadeOut={0.3} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={0} until={K.title} vol={0.22} loop fadeOut={0.3} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.pop} vol={0.32} />
      {/* Title: sub-boom, the flame "फ़ुर्र". */}
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.42} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.title + 0.3} vol={0.25} />
      {/* The dhani: desert wind, a jackal far off; inside: the angithi, the lantern. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.dhani} until={K.room + 0.6} vol={0.34} fadeIn={0.2} fadeOut={0.6} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={K.dhani + 1.4} until={K.dhani + 4.6} vol={0.24} fadeOut={0.8} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.room} until={K.out} vol={0.18} fadeIn={0.5} fadeOut={0.4} />
      <Cue bed src={`${F}dhuni-fire.wav`} at={K.room} until={K.out} vol={0.1} loop fadeIn={0.5} fadeOut={0.4} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.room} until={K.oil} vol={0.2} loop fadeIn={0.4} fadeOut={0.3} />
      <Cue src={`${F}razai-drag.wav`} at={s('s7p1-haath').start - 0.4} vol={0.35} />
      {/* The count, the seventh, Dadi's grip (her bangles). */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.count} until={K.out} vol={0.16} loop fadeIn={1.2} fadeOut={0.3} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.saat + 0.25} vol={0.45} />
      <Cue src={`${I}sub-boom.wav`} at={K.saat + 0.25} vol={0.42} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.saat + 0.5} until={K.night} vol={0.3} fadeIn={0.4} fadeOut={0.5} />
      <Cue src={`${F}choodi.wav`} at={K.grip} vol={0.45} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.grip} until={K.night} vol={0.04} fadeIn={0.6} fadeOut={0.4} />
      {/* Night: sleep breathing; her arm over the light; JS1; the oil going; out. */}
      <Cue bed src={`${H}sleep-breathing.mp3`} at={K.night} until={K.out + 2} vol={0.2} fadeIn={0.8} fadeOut={0.3} />
      <Cue src="soundeffect/risers/suspense-swell.mp3" at={K.palm - 0.3} until={K.zoom} vol={0.24} fadeOut={0.6} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.js1a} until={K.js1cut} vol={0.3} fadeIn={0.5} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 1.6} vol={0.9} fadeOut={0.6} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={0.7} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js1 + 0.15} until={K.js1 + 2.8} vol={0.3} fadeOut={1.2} />
      <Cue src={`${F}old-snore.wav`} at={K.doze + 2.4} until={K.oil + 0.4} vol={0.12} fadeIn={0.5} fadeOut={0.4} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.oil} until={K.out} vol={0.38} fadeOut={0.2} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.out - 0.2} vol={0.55} />
      {/* Dark: breathing, "…मत…" eaten by a gust, bare feet round the sleepers, the matchbox. */}
      <Cue src={`${H}strong-breathing.mp3`} at={K.out + 0.2} until={K.mat - 0.1} vol={0.14} fadeIn={0.5} fadeOut={0.3} />
      <Cue src="sound/ambience/scary-wind.mp3" at={K.mat + 0.3} until={K.mat + 2.4} vol={0.6} fadeIn={0.12} fadeOut={1.2} />
      <Cue src={`${F}door-creak-wind.mp3`} at={K.mat + 0.35} until={K.mat + 2.4} vol={0.35} fadeOut={1} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.out + 0.4} until={K.m1} vol={0.04} fadeIn={0.8} fadeOut={0.3} />
      <Cue src={`${F}barefoot-steps.wav`} at={K.walk} until={K.halt + 1.8} vol={0.55} fadeOut={0.6} />
      <Cue src={`${F}razai-drag.wav`} at={K.box - 0.6} vol={0.3} />
      <Cue src={`${F}glass-slide.wav`} at={K.box + 0.2} vol={0.5} />
      {/* Three matches. Match 1 = the wrong shadows. */}
      <Cue src={`${F}diya-ignite.wav`} at={K.m1 - 0.2} vol={0.85} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.m1 + FLASH1 - 0.35} vol={0.3} />
      {/* JS2: strike, the drag on the far wall, "फ़्फ़ू", MAX hit + breath, black. */}
      <Cue src={`${F}diya-ignite.wav`} at={K.m2 - 0.2} vol={0.9} />
      <Cue src={`${F}soil-shift.wav`} at={K.m2 + 0.2} until={K.m2 + 1.7} vol={0.28} fadeOut={0.3} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.m2 + 1.68} vol={0.95} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS2} until={JS2 + 2.2} vol={1} fadeOut={0.8} />
      <Cue src={`${I}big-cinematic-impact.mp3`} at={JS2} until={JS2 + 2.5} vol={0.55} fadeOut={1} />
      <Cue src={`${H}creature-breath.mp3`} at={JS2 + 0.05} vol={0.8} />
      <Cue src={`${H}tinnitus-ring.wav`} at={JS2 + 0.4} until={K.m3} vol={0.12} fadeOut={1} />
      <Cue src={`${F}diya-ignite.wav`} at={K.m3 - 0.2} vol={0.85} />
      <Cue src={`${F}dhuni-fire.wav`} at={K.relit} until={K.relit + 1.2} vol={0.4} fadeOut={0.6} />
      <Cue src={`${F}diya-ignite.wav`} at={K.relit} vol={0.45} />
      {/* Relief: 1.5 s of quiet and a breath, then the count; the flame steady again. */}
      <Cue src={`${H}strong-breathing.mp3`} at={K.relit + 0.9} until={K.relit + 2.6} vol={0.25} fadeOut={0.6} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.relit} until={munniEnd} vol={0.2} loop fadeIn={0.4} fadeOut={0.1} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.relit + 2} until={munniEnd} vol={0.14} loop fadeIn={1} fadeOut={0.1} />
      {/* The empty wall, her hand going slack, the small shadow trembling by the door, Munni sitting up. */}
      <Cue src={`${H}single-heartbeat.mp3`} at={w('s7p1-peeche', 'कुछ')} vol={0.6} />
      <Cue src={`${H}single-heartbeat.mp3`} at={K.slack + 1.0} vol={0.7} />
      <Cue src={`${H}child-breath.wav`} at={K.door} until={K.sit + 0.4} vol={0.3} fadeOut={0.4} />
      <Cue src="soundeffect/risers/terror-sweep.mp3" at={K.door - 0.2} vol={0.26} />
      <Cue src={`${F}neck-creak.wav`} at={K.sit + 0.3} vol={0.35} />
      <Cue src={`${F}razai-drag.wav`} at={K.sit} vol={0.3} />
      {/* JS3 🤫: 0.6 s of nothing, a scuttle, palms on the hot glass: "टन्न" + sub. No scream. */}
      <Cue src={`${F}razai-drag.wav`} at={K.crawl} until={SLAP} vol={0.7} />
      <Cue src={`${F}steel-clink.wav`} at={SLAP} vol={1} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={SLAP} until={SLAP + 2} vol={0.7} fadeOut={0.8} />
      <Cue src={`${I}sub-boom.wav`} at={SLAP} vol={0.95} />
      {/* End card, then the seam: frame 0's room and lantern ("भक"). */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.end} until={END} vol={0.12} loop fadeIn={0.8} fadeOut={0.6} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={END - LOOP - 0.3} until={END} vol={0.3} fadeIn={0.4} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={END - LOOP - 0.3} until={END} vol={0.22} fadeIn={0.4} />
      <Cue src={`${F}diya-ignite.wav`} at={END - 0.35} vol={0.22} />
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

// HauntedToons watermark: only the handle, small and faint (AGENTS.md retention rules: no promo look).
const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 140, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, color: '#ffffff', opacity: 0.3, textShadow: OUTLINE, letterSpacing: 1 }}>
    @hauntedtoons.horror
  </div>
);

const Pill: React.FC<{ label: string; opacity: number; top?: number; red?: boolean; size?: number; dx?: number }> = ({ label, opacity, top = 260, red, size = 46, dx = 0 }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity, transform: `translateX(${dx}px)` }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '6px 30px', borderRadius: 14, border: red ? `4px solid ${RED}` : 'none', background: red ? 'rgba(120,10,16,0.6)' : 'rgba(5,7,12,0.6)', textShadow: OUTLINE, letterSpacing: 1 }}>{label}</div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // Frame 0 (and the loop seam, red line not yet in, so the seam matches frame 0): the rule, big.
  {
    const hkEnd = s('s7p1-hook2').end;
    const hk = t < K.end ? interpolate(t, [hkEnd + 0.05, hkEnd + 0.2], [1, 0], clamp) : prog(t, END - LOOP, END - 0.25);
    if (hk > 0) {
      const red = t < K.end ? interpolate(t, [K.pop - 0.05, K.pop + 0.12], [0, 1], clamp) : 0;
      els.push(
        <div key="hp" style={{ ...text(34, '#cfd8e6'), top: 230, opacity: hk * 0.85 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
        <div key="hk" style={{ position: 'absolute', top: 380, left: 60, width: 960, opacity: hk }}>
          <div style={{ ...text(86, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>आज रात… दीवार पर<br />परछाइयाँ गिनना।</div>
          <div style={{ ...text(92, RED, FONT.title), position: 'relative', left: 0, marginTop: 14, opacity: red, textShadow: redGlow, transform: `scale(${1.2 - 0.2 * red})` }}>एक ज़्यादा हो…<br />तो बत्ती मत बुझाना।</div>
        </div>,
      );
    }
  }
  // Title: ≤ 1.6 s, the night counter and the starting tally (rule 7).
  if (t >= K.title && t < K.dhani) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.2], [0, 1], clamp) * interpolate(t, [K.dhani - 0.15, K.dhani], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(150, '#f4f4f4', FONT.title), top: 470, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>बत्ती मत बुझाना</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 700, opacity: a(0.1), textShadow: redGlow }}>PART 1</div>,
      <Pill key="t4" label="🔴 रात 1/10" opacity={a(0.2)} top={800} red size={50} />,
      <Pill key="t5" label="लोग 6 · परछाइयाँ 6" opacity={a(0.3)} top={900} size={42} />,
    );
  }
  // The tally as Dadi finds the seventh; again (trembling) as the oil runs out; six when Deepu counts.
  const seven = fade(t, K.saat + 0.25, K.night, 0.2) + fade(t, K.oil, K.out, 0.3);
  const shiver = t >= K.oil && t < K.out ? Math.sin(t * 61) * 5 * prog(t, K.oil, K.out) : 0;
  if (seven > 0) els.push(<Pill key="s7" label="लोग 6 · परछाइयाँ 7" opacity={Math.min(1, seven)} top={290} red dx={shiver} size={52 + (1 - prog(t, K.saat + 0.25, K.saat + 0.55)) * 20} />);
  const six = fade(t, K.six + 0.3, K.empty + 0.8, 0.2);
  if (six > 0) els.push(<Pill key="s6" label="लोग 6 · परछाइयाँ 6" opacity={six} top={290} size={48} />);
  // End card (rule 13): the question, the counter, the handle, the PART 2 teaser, FOLLOW.
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(60, '#f4f4f4', FONT.title), top: 330, opacity: a(0.1) }}>आज रात आपकी दीवार पर…</div>,
      <div key="e1" style={{ ...text(78, RED, FONT.title), top: 415, opacity: a(0.4), textShadow: redGlow }}>कितनी परछाइयाँ हैं?</div>,
      <div key="e2" style={{ ...text(44, '#cfd8e6'), top: 540, opacity: a(0.8) }}>कमेंट करो 👇</div>,
      <Pill key="e3" label="🔴 रात 1/10" opacity={a(1.1)} top={640} red size={52} />,
      <div key="nx" style={{ position: 'absolute', top: 790, left: 60, width: 960, opacity: a(1.6) }}>
        <div style={{ ...text(96, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 2 में…</div>
        <div style={{ ...text(74, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 6 }}>मुन्नी के अंदर<br />अब कौन है?</div>
      </div>,
      <div key="e4" style={{ ...text(60), top: 1150, opacity: a(2.2) }}>@hauntedtoons.horror</div>,
      <div key="e5" style={{ position: 'absolute', top: 1250, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.5) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 48, color: '#fff', padding: '10px 36px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>FOLLOW करो · ताकि PART 2 मिस न हो</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// ---------- Composition ----------

export const S7Part1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= K.js1 && t < K.js1 + 0.42;
  const hit2 = t >= JS2 - 0.05 && t < JS2 + 0.5;
  const hit3 = t >= SLAP && t < SLAP + 0.32;
  const flash = (t >= K.m1 && t < K.m1 + FLASH1) || (t >= K.m2 && t < JS2);
  const shake = hit2 ? 36 : hit1 ? 26 : hit3 ? 22 : flash ? 6 : t >= K.door && t < K.sit ? 4 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          {/* Lift: the lantern-lit wall has to read as a screen for the black shadows on a phone. */}
          <AbsoluteFill style={{ filter: 'brightness(1.7) contrast(1.12)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.saat + 0.25} color="#ff2020" peak={0.18} dur={0.3} />
      <ColorFlash t={t} at={K.js1} color="#ff2020" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={JS2} color="#ffffff" peak={0.5} dur={0.3} />
      <ColorFlash t={t} at={SLAP} color="#ffffff" peak={0.3} dur={0.2} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t < K.end && !(t >= K.title && t < K.dhani) ? <Captions t={t} tl={tl} hidden={['s7p1-hook1', 's7p1-hook2']} top={1530} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
