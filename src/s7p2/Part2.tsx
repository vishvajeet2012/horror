// बत्ती मत बुझाना — PART 2 "बिना परछाईं" (HauntedToons, Story 7), v6 FINAL (story7/scriptStory/part02-script.md).
// Frame 0: khaali Munni sitting up, the lantern in her eyes, the wall behind her empty; hook "अभी अपना हाथ हिलाओ…
// परछाईं हिली?" over P1's last line. A hand waves, its shadow waves. Title (रात 2/10 · लोग 6 · परछाइयाँ 6 ⚠️). Next
// evening: the lantern set down in front of Munni; Deepu's hand throws a shadow, hers nothing; she repeats him, in
// his voice. Dadi at his ear: three nights (मुन्नी: रात 2/3). Raw flour by the fistful; "ये ख़ाली है। मुन्नी… दीवार
// में है।" — the small shadow by the door. A lullaby from inside the wall; she hums it a beat late; Dadi almost drops
// the lantern; Maa snaps. JS1 🤫: the eyes follow the flame across the room, then snap to Deepu (sub-hit, whistle).
// Midnight: a child breathing inside the wall at his pillow (sound only); khaali Munni smelling Maa's hair; the
// small shadow walks to his shadow, reaches for its hand, then writes in the soot. A whisper "भैया…"; he turns:
// nobody; JS2 💥 a nail scratches "भैया" by his face (khurchan, red, black): "भैया बु…". He lowers the wick. The
// long odhni shadow (trembling edges, there 3 s before it moves) takes the small one by the wrist and drags her;
// JS3 👁️ her hand catches his shadow's hand, his real arm is yanked to the wall, the elbow hits the lantern "खन्न".
// She is dragged into the dark corner; in the dark the soot keeps being written (new strokes after "बु", unreadable); at his ear,
// in Dadi's cadence: "तीसरी… रात…"; the writing stops mid-letter → total silence. CTA whisper, end card, loop seam.
// Humans vs shadows (bible): people are lantern-lit with coloured block-print razais; shadows only on the wall,
// near-black, soft. Khaali Munni casts no shadow anywhere. Dadi's shadow is never in frame while the hunter hunts.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S7P2.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { DadiLamp7, DimWall, MunniRise7, NightWall7, DOOR7_X } from '../lib/bm-p1';
import { Breath2, DadiSlip2, Eyes2, Flour2, KID2_SIT_X, MaaHold2, MidWall2, Sniff2, Soot2, Test2, Wave2, Wick2, Yank2 } from '../lib/bm-p2';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const LOOP = 0.6; // last seconds: back into the frame-0 shot (loop seam, AGENTS.md retention rules)

export const K = {
  wave: w('s7p2-hook', 'ज़रा') - 0.15,
  pop: w('s7p2-hook', 'हिलाकर'),
  title: s('s7p2-hook').end + 0.2,
  test: s('s7p2-shaam').start - 0.3,
  place: w('s7p2-shaam', 'लालटेन') - 0.3,
  dhand: s('s7p2-nahibani').start - 0.15,
  mhand: w('s7p2-nahibani', 'मुन्नी') - 0.1,
  face: s('s7p2-nahibani').end - 0.1,
  beat: s('s7p2-echo').end + 0.15,
  dadi: s('s7p2-teen').start - 0.5,
  raat: w('s7p2-teen', 'तीन'),
  flour: s('s7p2-aata').start - 0.6,
  dadi2: s('s7p2-khaali').start - 0.3,
  wallKid: w('s7p2-khaali', 'मुन्नी…') - 0.15,
  lori: s('s7p2-lori').start,
  humFace: s('s7p2-lori').start + 2.6,
  slip: s('s7p2-dadilori').start - 0.7,
  listen: s('s7p2-kahan').start - 0.25,
  maa: s('s7p2-maa').start - 0.25,
  lay: s('s7p2-maa').end + 0.05,
  night: s('s7p2-dekh').end + 0.6,
  breath: s('s7p2-dekh').end + 1.4,
  sniff: s('s7p2-baal').start - 2.8,
  wall: s('s7p2-aadhi').start - 1.2,
  walk0: s('s7p2-aadhi').start - 0.2,
  walk1: w('s7p2-aadhi', 'मेरी') + 0.5,
  reach: s('s7p2-aadhi').end - 0.2,
  toSoot: s('s7p2-aadhi').end + 2.2,
  atSoot: s('s7p2-aadhi').end + 3.9,
  close: s('s7p2-aadhi').end + 4.7,
  lean: s('s7p2-bhaiya').start - 2.6,
  turn: s('s7p2-bhaiya').end + 0.12,
  back: s('s7p2-bhaiya').end + 1.25,
  galti: s('s7p2-likha').end + 0.9,
  wick: s('s7p2-dheemi').start - 0.2,
  down: w('s7p2-dheemi', 'थोड़ी'),
  hunt: s('s7p2-dheemi').end + 2.0,
  away: s('s7p2-pakda').end + 0.3,
  ghost: s('s7p2-andhera').end + 0.5,
  ear: s('s7p2-teesri').start - 1.4,
  resume: s('s7p2-teesri').end + 0.4,
  end: s('s7p2-cta').start - 0.6,
};
const JS1 = s('s7p2-maa').end + 2.6; // the eyes snap to Deepu
const JS2 = K.back + 0.12; // the nail scratch by his face
const JS3 = s('s7p2-pakda').start - 1.6; // his real arm yanked, "खन्न"
const STOP = K.resume + 1.6; // the writing stops mid-letter: total silence
// The hunt, second by second (from the wick being lowered to JS3).
const H = {
  seen: K.hunt + 0.2, // the long shadow is in the corner, trembling, 3+ s before it moves
  slide: K.hunt + 3.8,
  stand: K.hunt + 5.6,
  grab: K.hunt + 6.6,
  drag: K.hunt + 7.2,
  clasp: JS3 - 0.9,
};
const DEEPU_HAND: [number, number] = [592, 1286];

// ---------- Picture ----------

const Black: React.FC = () => <rect x={-200} y={-200} width={1480} height={2320} fill="#000" />;

// The hunt on the wall: where the small shadow and the long one are at time t.
const hunt = (t: number) => {
  const slide = ease(prog(t, H.slide, H.grab));
  const drag = ease(prog(t, H.drag, K.away + 2.6));
  const hx = lerp(lerp(880, 735, slide), 1060, drag);
  const kidX = lerp(KID2_SIT_X + 30, 1000, drag);
  const wrist: [number, number] = [kidX + 46, 960 - 10 * drag];
  return { hx, kidX, wrist, drag, slide };
};

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= END - LOOP) return (
    <g>
      <MunniRise7 t={t} rise={1} eyes={2} />
      <rect width={1080} height={1920} fill="#000" opacity={1 - prog(t, END - LOOP, END - 0.25)} />
    </g>
  );
  // Frame 0: khaali Munni, the lantern in her eyes, the wall behind her empty.
  if (t < K.wave) return <MunniRise7 t={t} rise={1} eyes={2} z={1 + ease(prog(t, 0, K.wave)) * 0.06} />;
  if (t < K.title) return <Wave2 t={t} wave={prog(t, K.wave, K.wave + 0.4)} z={1.04 + prog(t, K.wave, K.title) * 0.04} />;
  if (t < K.test) return <MidWall2 t={t} id="tt" lit={0.32} z={1.05} kid={{ x: 905, op: 0.9 }} />;
  if (t < K.dadi) {
    // The test. Then close on her face as she says his words back.
    const p = ease(prog(t, K.face, s('s7p2-echo').start + 0.2));
    const e = s('s7p2-echo');
    const mouth = t >= e.start && t < e.end ? 0.45 + 0.55 * Math.abs(Math.sin((t - e.start) * 11)) : 0;
    return <Test2 t={t} place={prog(t, K.place, K.place + 0.9)} dhand={prog(t, K.dhand, K.dhand + 0.8) * (1 - prog(t, K.face + 0.6, K.face + 1.0))} mhand={prog(t, K.mhand, K.mhand + 0.7)}
      mouth={mouth} z={1 + p * 0.55} fx={540 + p * 90} fy={1100 + p * 60} />;
  }
  if (t < K.flour) return <DadiLamp7 t={t} z={1 + ease(prog(t, K.dadi, K.flour)) * 0.28} fy={1300 - ease(prog(t, K.dadi, K.flour)) * 60} />;
  if (t < K.dadi2) {
    const ph = (t - K.flour - 0.4) / 2.3;
    const scoop = t < K.flour + 0.4 ? 0 : 0.5 - 0.5 * Math.cos(Math.PI * 2 * ph);
    const chew = Math.max(0, Math.sin(Math.PI * 2 * ph - 1.2));
    return <Flour2 t={t} scoop={scoop} chew={chew} z={1.05 + ease(prog(t, K.flour, K.dadi2)) * 0.25} fx={600} fy={1250} />;
  }
  if (t < K.wallKid) return <DadiLamp7 t={t} k={0.92} z={1.3 + prog(t, K.dadi2, K.wallKid) * 0.08} fy={1240} />;
  if (t < K.humFace) {
    // "मुन्नी… दीवार में है।" The small shadow by the door, palms on the plaster. The lullaby starts inside the wall.
    return <NightWall7 t={t} id="dk2" lit={1} z={1.75 + ease(prog(t, K.wallKid, K.humFace)) * 0.25} fx={DOOR7_X - 120} fy={1060} munniGone kid={1} kidCower={0.6} hold={false} />;
  }
  if (t < K.slip) return <Flour2 t={t} hum={prog(t, K.humFace, K.humFace + 0.4)} z={1.6 + prog(t, K.humFace, K.slip) * 0.1} fx={690} fy={1300} />;
  if (t < K.listen) return <DadiSlip2 t={t} slip={prog(t, K.slip, K.slip + 2.4)} z={1.12} />;
  if (t < K.maa) return <Flour2 t={t} listen={ease(prog(t, K.listen, K.listen + 1.2))} z={1.55 + prog(t, K.listen, K.maa) * 0.1} fx={680} fy={1290} />;
  if (t < K.lay) return <MaaHold2 t={t} pull={prog(t, K.maa, K.maa + 1.2)} z={1.02 + prog(t, K.maa, K.lay) * 0.08} />;
  if (t < K.night) {
    // JS1 🤫: Maa carries the lantern away across the room; the open eyes follow the flame… then snap to Deepu.
    const lx = lerp(-150, 1250, ease(prog(t, K.lay + 0.2, JS1 - 0.1)));
    const snapped = t >= JS1;
    const look = snapped ? 0 : Math.max(-1, Math.min(1, (lx - 540) / 560));
    return <Eyes2 t={t} lx={snapped ? 1250 : lx} look={look} open={snapped ? 1 : 0} z={snapped ? 1.26 + prog(t, JS1, K.night) * 0.08 : 1 + ease(prog(t, K.lay, JS1)) * 0.2} />;
  }
  if (t < K.sniff) {
    // Midnight. Near dark; a child breathing inside the wall, right behind Deepu's pillow.
    const p = ease(prog(t, K.night, K.sniff));
    return <MidWall2 t={t} id="mn2" lit={0.3 - 0.1 * p} z={1 + p * 0.7} fx={540 - p * 10} fy={1100 - p * 120} kid={{ x: 905, op: 0.8 }} />;
  }
  if (t < K.wall) return <Sniff2 t={t} bend={prog(t, K.sniff, K.sniff + 1.8)} sniff={prog(t, K.sniff + 1.9, K.sniff + 2.2) * (1 - prog(t, K.wall - 1.2, K.wall - 0.8))} z={1.42 + prog(t, K.sniff, K.wall) * 0.08} fx={680} fy={1420} />;
  if (t < K.close) {
    // The small shadow walks along the wall to his, reaches for its hand (it doesn't close), then goes to the soot.
    const walk1 = ease(prog(t, K.walk0, K.walk1)), walk2 = ease(prog(t, K.toSoot, K.atSoot));
    const x = lerp(lerp(905, 668, walk1), 330, walk2);
    const walking = (t > K.walk0 && t < K.walk1) || (t > K.toSoot && t < K.atSoot);
    const reach = prog(t, K.reach, K.reach + 1.3) * (1 - prog(t, K.toSoot - 0.6, K.toSoot));
    const up = prog(t, K.atSoot - 0.2, K.atSoot + 0.4);
    const writing = up > 0 ? [270 + Math.sin(t * 7) * 30, 930 + Math.cos(t * 5) * 20] as [number, number] : null;
    return <MidWall2 t={t} id="wl2" lit={0.42} z={1.25 + ease(prog(t, K.wall, K.close)) * 0.1} fx={lerp(640, 460, walk2)} fy={1080}
      kid={{ x, walk: walking ? 1 : 0, ph: t * 7.5, reachTo: up > 0 ? writing : [DEEPU_HAND[0] + 20, DEEPU_HAND[1] - 30], reach: up > 0 ? up : reach * 0.88 }} />;
  }
  if (t < K.turn) {
    // On the soot: her finger writing (smudged), then Deepu leaning in to read.
    return <Soot2 t={t} smudge={prog(t, K.close, K.lean + 2.0) * 0.72} kidHand={1 - prog(t, K.lean + 1.6, K.lean + 2.2)} face={prog(t, K.lean, K.lean + 1.8)}
      z={1 + ease(prog(t, K.close, K.turn)) * 0.35} fx={lerp(540, 560, prog(t, K.lean, K.turn))} />;
  }
  if (t < K.back) return <MidWall2 t={t} id="bh2" lit={0.34} deepu={false} z={1.35} fx={680} fy={1250} />;
  if (t < JS2 + 0.42) {
    // JS2 💥: he turns back — a nail scratches "भैया" into the soot right by his face.
    return <Soot2 t={t} smudge={0.72} face={1} nail={prog(t, JS2, JS2 + 0.32)} dust={t >= JS2 ? t - JS2 : -1} z={1.45} fx={520} fy={960} />;
  }
  if (t < JS2 + 0.92) return <Black />;
  if (t < K.galti) {
    // "भैया बु…" — the last letter unfinished.
    return <Soot2 t={t} nail={1} bu={0.8 * prog(t, JS2 + 0.92, JS2 + 1.0)} dust={t - JS2} z={1.0 + ease(prog(t, JS2 + 0.92, K.galti)) * 0.14} fx={560} fy={960} />;
  }
  if (t < K.wick) {
    // Everyone asleep; the small shadow curled up beside his; his eyes burning.
    return <MidWall2 t={t} id="gl2" lit={0.62} z={1.15 + prog(t, K.galti, K.wick) * 0.06} fx={560} fy={1150} soot={1} sleepDroop={prog(t, s('s7p2-soi').start + 1.2, s('s7p2-soi').end)}
      kid={{ x: KID2_SIT_X, sit: 1, op: 0.95 }} />;
  }
  if (t < K.hunt) {
    // The mistake: the wick turned down; the flame shrinks and starts to tremble.
    const d = ease(prog(t, K.down, K.down + 1.6));
    return <Wick2 t={t} flame={1 - 0.62 * d} tremble={prog(t, K.down + 1.0, K.down + 2.4)} turn={-110 * d} z={1 + prog(t, K.wick, K.hunt) * 0.12} />;
  }
  if (t < JS3 - 0.45 || (t >= JS3 + 0.4 && t < K.ghost)) {
    // The hunt: trembling light; the long odhni shadow in the corner (there before it moves); it slides to the small
    // one, takes her wrist, drags her; her hand catches his shadow's hand; then into the dark corner.
    const hh = hunt(t);
    const stand = prog(t, H.stand, H.stand + 0.5);
    const arm = ease(prog(t, H.grab - 0.5, H.grab));
    const holdHand = prog(t, H.clasp - 0.6, H.clasp) * (1 - prog(t, K.away + 1.0, K.away + 1.5));
    const dArm = t < JS3 ? 0.55 * prog(t, H.clasp, JS3) : 1 - 0.85 * prog(t, K.away + 1.0, K.away + 1.8);
    const fade = 1 - prog(t, K.away + 2.2, K.away + 3.4);
    const lit = lerp(0.72, 0.13, prog(t, K.away, s('s7p2-andhera').end));
    const swing = t > JS3 ? 16 * Math.sin((t - JS3) * 7) * Math.exp(-(t - JS3) * 0.9) : 0;
    const handAt: [number, number] = [lerp(DEEPU_HAND[0], hh.kidX - 70, holdHand), lerp(DEEPU_HAND[1], 1080, holdHand)];
    return <MidWall2 t={t} id="hn2" lit={lit} flick={prog(t, K.hunt - 0.4, K.hunt + 0.6)} z={1.4} fx={700} fy={1080} dadiShade={false} swing={swing}
      deepuArm={dArm} armTo={handAt}
      kid={{ x: hh.kidX, op: fade, sit: 1 - stand, lean: 16 * hh.drag, heldTo: hh.wrist, held: arm, reachTo: handAt, reach: holdHand }}
      hunter={{ x: hh.hx, op: Math.min(prog(t, H.seen, H.seen + 1.2) * 0.92, fade), arm, ax: hh.wrist[0], ay: hh.wrist[1] }} />;
  }
  if (t < JS3 + 0.4) return <Yank2 t={t} yank={prog(t, JS3 - 0.45, JS3)} knock={t >= JS3 ? (t - JS3) / 1.4 : 0} />;
  if (t < K.ear) {
    // Dark. The soot keeps being written after "बु" (strokes, not yet a letter)… nobody is writing it.
    return <Soot2 t={t} nail={1} bu={0.8} glow={0.16} jha={0.42 * prog(t, K.ghost + 0.4, K.ear - 0.2)} z={1.06} fx={600} fy={960} />;
  }
  if (t < K.resume) {
    // At his ear, from behind: only breath, no face.
    const tt = s('s7p2-teesri');
    const puff = t < tt.start ? prog(t, K.ear + 0.1, tt.start - 0.1) : prog(t, tt.start + 1.9, tt.end + 0.2);
    return <Breath2 t={t} puff={puff} />;
  }
  if (t < STOP) return <Soot2 t={t} nail={1} bu={0.8} glow={0.14} jha={lerp(0.42, 0.6, prog(t, K.resume, STOP))} z={1.1} fx={640} fy={960} />;
  if (t < K.end) return <Black />;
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
const HU = 'soundeffect/human/';
const I = 'soundeffect/impacts/';
const R = 'soundeffect/risers/';
const P = 'story7/voiceover/part2/fx/';
const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  const lori = s('s7p2-lori');
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Frame 0 (and the loop seam): the lantern's "भक", the room, the wind at the door gap. */}
      <Cue src={`${F}diya-ignite.wav`} at={0} vol={0.3} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={K.title} vol={0.3} fadeOut={0.3} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={0} until={K.title} vol={0.22} fadeOut={0.3} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={0} until={K.title} vol={0.22} loop fadeOut={0.3} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.pop} vol={0.32} />
      {/* Title: sub-boom, the flame "फ़ुर्र". */}
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.42} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      <Cue src={`${R}flame-out-swoosh.mp3`} at={K.title + 0.3} vol={0.25} />
      {/* The evening room: wind, the angithi, the lantern. The lantern set down; one heartbeat after her echo. */}
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.test} until={K.lay} vol={0.18} fadeIn={0.4} fadeOut={0.5} />
      <Cue bed src={`${F}dhuni-fire.wav`} at={K.test} until={K.lay} vol={0.09} loop fadeIn={0.5} fadeOut={0.5} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.test} until={K.lay} vol={0.18} loop fadeIn={0.4} fadeOut={0.5} />
      <Cue src={`${F}steel-clink.wav`} at={K.place + 0.75} vol={0.18} />
      <Cue src={`${F}razai-drag.wav`} at={K.mhand - 0.2} vol={0.22} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={s('s7p2-nahibani').end} until={s('s7p2-echo').end + 0.4} vol={0.05} fadeIn={0.3} fadeOut={0.3} />
      <Cue src={`${HU}single-heartbeat.mp3`} at={K.beat} vol={0.75} />
      {/* Dadi's three nights: the drone comes in; the clock pill. */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.dadi} until={K.lori} vol={0.14} loop fadeIn={1.2} fadeOut={0.8} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.raat} vol={0.42} />
      <Cue src={`${I}sub-boom.wav`} at={K.raat} vol={0.32} />
      {/* The matka lid, a fist in the flour, munching. */}
      <Cue src={`${P}flour-eat.wav`} at={K.flour + 0.15} vol={0.55} />
      <Cue src={`${P}flour-eat.wav`} at={K.flour + 3.2} until={K.dadi2 + 0.4} vol={0.45} fadeOut={0.4} />
      {/* "मुन्नी… दीवार में है।" — a heartbeat; then nothing but the lullaby from inside the wall. */}
      <Cue src={`${HU}single-heartbeat.mp3`} at={w('s7p2-khaali', 'दीवार')} vol={0.6} />
      <Cue src={`${R}terror-sweep.mp3`} at={K.wallKid - 0.1} vol={0.18} />
      <Cue src={`${F}choodi.wav`} at={K.slip + 0.1} vol={0.55} />
      <Cue src={`${F}steel-clink.wav`} at={K.slip + 0.35} vol={0.3} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={lori.end + 0.6} until={K.lay} vol={0.12} loop fadeIn={0.8} fadeOut={0.4} />
      {/* JS1 🤫: quiet; the lantern carried away; the eyes; sub-hit, whistle. */}
      <Cue src={`${F}razai-drag.wav`} at={K.lay - 0.1} vol={0.28} />
      <Cue src={`${HU}sleep-breathing.mp3`} at={K.lay + 0.3} until={JS1} vol={0.12} fadeIn={0.4} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.lay} until={JS1} vol={0.14} fadeIn={0.3} />
      <Cue src={`${I}sub-boom.wav`} at={JS1} vol={1} />
      <Cue src={`${I}horror-impact.mp3`} at={JS1} until={JS1 + 1.4} vol={0.32} fadeOut={0.6} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={JS1 + 0.1} until={s('s7p2-dekh').end + 0.6} vol={0.3} fadeOut={1.4} />
      {/* Midnight: sleep, the room tone; a child breathing inside the wall, coming round to his pillow. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.night - 0.3} until={K.hunt} vol={0.26} fadeIn={0.8} fadeOut={0.4} />
      <Cue bed src={`${HU}sleep-breathing.mp3`} at={K.night} until={K.sniff} vol={0.14} fadeIn={0.8} fadeOut={0.4} />
      <Cue src={`${P}wall-breath.wav`} at={K.breath} until={s('s7p2-saans').end + 1.5} vol={0.85} fadeOut={1.0} />
      {/* She rises; she smells Maa's hair. */}
      <Cue src={`${F}razai-drag.wav`} at={K.sniff - 0.2} vol={0.3} />
      <Cue src={`${P}sniff.wav`} at={K.sniff + 2.0} vol={0.6} />
      <Cue src={`${P}sniff.wav`} at={s('s7p2-baal').end + 0.1} vol={0.5} />
      {/* The small shadow on the wall: no footsteps, only the drone; then the finger in the soot: "सर्र… सर्र…". */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.wall} until={K.turn} vol={0.13} loop fadeIn={1} fadeOut={0.2} />
      <Cue src={`${R}suspense-swell.mp3`} at={K.reach - 0.3} until={K.toSoot + 0.4} vol={0.2} fadeOut={0.6} />
      <Cue src={`${P}soot-write.wav`} at={K.atSoot - 0.1} until={K.lean + 2.2} vol={0.7} fadeOut={0.3} />
      {/* JS2 💥: the whisper, the turn, nothing; back — the nail. Then black. */}
      <Cue src={`${R}horror-swish.mp3`} at={K.turn - 0.05} vol={0.22} />
      <Cue src={`${P}nail-khurchan.wav`} at={JS2 - 0.04} vol={1} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS2} until={JS2 + 2.2} vol={1} fadeOut={0.8} />
      <Cue src={`${I}big-cinematic-impact.mp3`} at={JS2} until={JS2 + 2.4} vol={0.5} fadeOut={1} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={JS2 + 0.5} until={s('s7p2-likha').start + 1} vol={0.12} fadeOut={0.8} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={JS2 + 1} until={K.galti + 0.5} vol={0.12} loop fadeIn={1} fadeOut={0.5} />
      <Cue src={`${HU}slow-heartbeat.mp3`} at={s('s7p2-likha').start + 1.2} until={K.galti} vol={0.25} fadeIn={0.5} fadeOut={0.5} />
      {/* The mistake: Maa's light snores, a jackal far off; the wick knob clicking down; the flame starting to shake. */}
      <Cue bed src={`${HU}sleep-breathing.mp3`} at={K.galti} until={K.hunt} vol={0.16} fadeIn={0.6} />
      <Cue src={`${F}old-snore.wav`} at={K.galti + 0.4} until={K.wick + 0.6} vol={0.1} fadeIn={0.6} fadeOut={0.5} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={K.galti + 1.6} until={K.galti + 4.8} vol={0.2} fadeOut={0.8} />
      <Cue src={`${P}wick-turn.wav`} at={K.down - 0.05} vol={0.7} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.down + 0.8} until={K.away + 3} vol={0.4} loop fadeIn={0.8} fadeOut={1} />
      {/* The hunt: the drone, the swell; the wrist taken; the long "घर्र्र्". */}
      <Cue bed src="sound/drones/drone-terror-ambience.mp3" at={K.hunt} until={JS3} vol={0.2} fadeIn={1.5} />
      <Cue src={`${R}suspense-swell.mp3`} at={H.slide} until={H.grab + 0.3} vol={0.3} fadeOut={0.3} />
      <Cue src={`${HU}child-breath.wav`} at={H.stand - 0.2} until={H.drag + 0.5} vol={0.35} fadeOut={0.4} />
      <Cue src={`${F}thread-pull.wav`} at={H.grab - 0.1} vol={0.4} />
      <Cue src={`${P}wall-drag.wav`} at={H.drag} until={JS3} vol={0.85} fadeIn={0.1} />
      {/* JS3 👁️: the lantern "खन्न" + hit + whistle; panting. */}
      <Cue src={`${P}lantern-khann.wav`} at={JS3 - 0.02} vol={1} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS3} until={JS3 + 2.0} vol={0.95} fadeOut={0.8} />
      <Cue src={`${I}sub-boom.wav`} at={JS3} vol={0.6} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={JS3 + 0.2} until={s('s7p2-pakda').start + 1.2} vol={0.3} fadeOut={1.0} />
      <Cue src={`${HU}strong-breathing.mp3`} at={s('s7p2-pakda').start - 0.3} until={K.away + 1} vol={0.2} fadeIn={0.4} fadeOut={0.6} />
      {/* Cliffhanger: dragged into the corner; the flame nearly gone; the soot written in the dark; breath at the ear;
          the writing stops mid-letter → total silence. */}
      <Cue src={`${P}wall-drag.wav`} at={K.away} until={K.away + 3.6} vol={0.6} fadeOut={1.2} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={JS3 + 2} until={STOP} vol={0.12} loop fadeIn={1} />
      <Cue src={`${P}soot-write.wav`} at={K.ghost + 0.3} until={K.ear} vol={0.5} fadeIn={0.2} fadeOut={0.2} />
      <Cue src={`${HU}child-breath.wav`} at={K.ear} until={K.resume} vol={0.4} fadeIn={0.2} fadeOut={0.3} />
      <Cue src={`${P}soot-write.wav`} at={K.resume} until={STOP} vol={0.6} />
      {/* End card, then the seam: frame 0's room and lantern ("भक"). */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.end} until={END} vol={0.12} loop fadeIn={0.8} fadeOut={0.6} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={END - LOOP - 0.3} until={END} vol={0.3} fadeIn={0.4} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={END - LOOP - 0.3} until={END} vol={0.22} fadeIn={0.4} />
      <Cue src="sound/ambience/soft-wind-interior.mp3" at={END - LOOP - 0.3} until={END} vol={0.15} fadeIn={0.4} />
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
  // Frame 0 (and the loop seam, red line not yet in, so the seam matches frame 0): this part's hook, big.
  {
    const hkEnd = s('s7p2-hook').end;
    const hk = t < K.end ? interpolate(t, [hkEnd + 0.05, hkEnd + 0.2], [1, 0], clamp) : prog(t, END - LOOP, END - 0.25);
    if (hk > 0) {
      const red = t < K.end ? interpolate(t, [K.pop - 0.05, K.pop + 0.12], [0, 1], clamp) : 0;
      els.push(
        <div key="hk" style={{ position: 'absolute', top: 400, left: 60, width: 960, opacity: hk }}>
          <div style={{ ...text(90, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>अभी अपना<br />हाथ हिलाओ…</div>
          <div style={{ ...text(100, RED, FONT.title), position: 'relative', left: 0, marginTop: 14, opacity: red, textShadow: redGlow, transform: `scale(${1.2 - 0.2 * red})` }}>परछाईं हिली?</div>
        </div>,
        <div key="hp" style={{ ...text(34, '#cfd8e6'), top: 1760, opacity: hk * 0.8 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
      );
    }
  }
  // Recap label (≤ 6 s).
  const recap = t < K.end ? fade(t, 0, s('s7p2-recap').end + 0.3, 0.2) : 0;
  if (recap > 0) els.push(<Pill key="rc" label="पिछले भाग में…" opacity={recap * 0.9} top={250} size={36} />);
  // Title: ≤ 1.6 s, the night counter and the starting tally (rule 7).
  if (t >= K.title && t < K.test) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.15], [0, 1], clamp) * interpolate(t, [K.test - 0.15, K.test], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(150, '#f4f4f4', FONT.title), top: 470, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>बत्ती मत बुझाना</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 700, opacity: a(0.08), textShadow: redGlow }}>PART 2</div>,
      <Pill key="t4" label="🔴 रात 2/10" opacity={a(0.14)} top={800} red size={50} />,
      <Pill key="t5" label="लोग 6 · परछाइयाँ 6 ⚠️" opacity={a(0.2)} top={900} size={42} />,
    );
  }
  // The clock: मुन्नी: रात 2/3 — at Dadi's three nights, and again (trembling) at "तीसरी… रात…".
  const clock = fade(t, K.raat, s('s7p2-teen').end + 1.4, 0.2);
  const tt = s('s7p2-teesri');
  const clock2 = fade(t, tt.start - 0.2, tt.end + 0.5, 0.25);
  if (clock > 0) els.push(<Pill key="ck" label="मुन्नी: रात 2/3" opacity={clock} top={290} red size={52 + (1 - prog(t, K.raat, K.raat + 0.3)) * 20} />);
  if (clock2 > 0) els.push(<Pill key="ck2" label="मुन्नी: रात 2/3" opacity={clock2 * 0.85} top={290} red size={50} dx={Math.sin(t * 61) * 4} />);
  // End card (rule 13): the written comment question, the counter, the PART 3 teaser, the handle, FOLLOW.
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(96, '#e8d2b0', FONT.pen), top: 290, opacity: a(0.1), fontWeight: 700 }}>"भैया बु…" ?</div>,
      <div key="e1" style={{ ...text(54, '#f4f4f4', FONT.title), top: 430, opacity: a(0.4) }}>मुन्नी क्या लिखना चाहती थी?</div>,
      <div key="e2" style={{ ...text(44, '#cfd8e6'), top: 510, opacity: a(0.7) }}>कमेंट करो 👇</div>,
      <Pill key="e3" label="🔴 रात 2/10" opacity={a(1.0)} top={600} red size={50} />,
      <div key="nx" style={{ position: 'absolute', top: 740, left: 60, width: 960, opacity: a(1.5) }}>
        <div style={{ ...text(96, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 3 में…</div>
        <div style={{ ...text(72, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 6 }}>दीवार से मुन्नी को<br />कौन निकालेगा?</div>
      </div>,
      <div key="e4" style={{ ...text(60), top: 1130, opacity: a(2.1) }}>@hauntedtoons.horror</div>,
      <div key="e5" style={{ position: 'absolute', top: 1230, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.4) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 48, color: '#fff', padding: '10px 36px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>FOLLOW करो · ताकि PART 3 मिस न हो</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// ---------- Composition ----------

export const S7Part2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= JS1 && t < JS1 + 0.2;
  const hit2 = t >= JS2 - 0.05 && t < JS2 + 0.42;
  const hit3 = t >= JS3 && t < JS3 + 0.3;
  const trembling = t >= K.hunt && t < K.ghost;
  const shake = hit2 ? 34 : hit3 ? 30 : hit1 ? 24 : trembling ? 4 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={trembling ? 0.09 : 0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          {/* Lift (same as Part 1): the lantern-lit wall has to read as a screen for the black shadows on a phone. */}
          <AbsoluteFill style={{ filter: 'brightness(1.7) contrast(1.12)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.raat} color="#ff2020" peak={0.16} dur={0.3} />
      <ColorFlash t={t} at={JS1} color="#ffffff" peak={0.3} dur={0.15} />
      <ColorFlash t={t} at={JS2} color="#ff2020" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={JS3} color="#ffffff" peak={0.35} dur={0.2} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t < K.end && !(t >= K.title && t < K.test) ? <Captions t={t} tl={tl} hidden={['s7p2-hook']} top={1530} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
