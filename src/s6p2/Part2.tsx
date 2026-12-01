// चौथा कंधा — PART 2 "कफ़न" (HauntedToons), v2 (story6/scriptStory/part02-script.md, the only P2 script).
// Frame 0: P1's last shot, three pairs of bare feet in the light under the door, petals; Papa's "मनु… दरवाज़ा खोल
// दे।" (P1's take, 0.15 s) under "पिछले भाग में…" and this part's hook to the viewer: "आज रात आँख खुले… तो गिन
// लेना… सब अपने बिस्तर पर हैं?" (over the sleeping beds). Title (रात 2/5 · कंधे 3/4). The scrape line in the lane to
// the door (the bier still needs a fourth shoulder). Pre-dawn, blue: Maa lays Papa's thali (a still diya on it);
// he never looks at her: "तेरी माँ से कहना… मुझे भूख नहीं है।"; Manu nods to him silently; Maa: "वही चेहरा… वही
// ठोड़ी।" Evening, the kafan shop: "नाप तो उस दिन… ले ही लिया था।" JS1 🎭→💥 a bundle drops (nothing); a push-in on
// the hanging kafans, a child's bare feet under the last one; it swings at us; the feet are gone. Night by Papa's
// cot (his feet turned away from the door); the blink; in the black, small bare steps to the cot, the ropes, the
// sheet… the steps stop; Papa reversed again. The dogs stop, the far bamboo, the door bangs open; Chutki's place
// empty. The lane: the chant closer; the bier with Chutki under the fourth corner, crying (the counter's "4"
// flickers and never holds). "छोड़ो भैया!" JS2 💥 the bier drags her a step; the pole flies off at us; black. He runs
// with her; the three heads turned after him. Home, the chain; false relief; the scrape in the gap behind his back;
// the pole's end slides out and settles on his shoulder (कंधे 4/4?); JS3 💥 it bears down; black; Chutki at his ear:
// "भैया… वो तुम्हें बुला रहे हैं।" (P3's recap take). Whisper CTA, end card (PART 3 में… मुर्दों के रजिस्टर में किसका
// नाम?), loop seam back into frame 0 with the far chant.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S6P2.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Score } from '../lib/score';
import { Black, Zoom } from '../lib/ut-p1';
import { GaliNight, GROUND, scaleAt, TitleBg } from '../lib/ck-t';
import { Room, UnderDoor } from '../lib/ck-p1';
import { ChutkiFace, Kid } from '../lib/ck-p2';
import { FarCot } from '../lib/ck-p1v2';
import { BhorThaali, ChutkiPull, DoorBack, Ghisai, KafanQataar, KhaaliCot, KhaatPaas, KundiClose, MaaBhor, PapaBhor, ShaamDukaan } from '../lib/ck-p2v2';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const LOOP = 0.6; // last seconds: back into the frame-0 shot (loop seam, AGENTS.md retention rules)
const talkOf = (t: number, ...ids: string[]) => (ids.some((id) => t >= s(id).start && t < s(id).end) ? 1 : 0);

export const K = {
  recapEnd: s('s6p2-recap').end + 0.45, // → the sleeping beds under the hook
  pop: w('s6p2-hook2', 'घर में सब'), // the red line
  title: s('s6p2-hook2').end + 0.15,
  khatra: s('s6p2-hook2').end + 1.7, // title card 1.55 s
  chautha: w('s6p2-khatra', 'भी चौथा'),
  raatDo: w('s6p2-khatra', 'रात दो'),
  bhor: s('s6p2-maa1').start - 0.35,
  dekha: s('s6p2-dekha').start - 0.3,
  papa: s('s6p2-papa').start - 0.25,
  nod: s('s6p2-papa').end + 0.15, // Manu nods to Papa, silently
  maa: s('s6p2-maa2').start - 0.4,
  charr: s('s6p2-maa2').start + 4.0, // far off in the lane, the bamboo once (a ≤ 10 s tension beat)
  shaam: s('s6p2-maa2').end + 0.45,
  naap: w('s6p2-dukaan', 'नाप'),
  gaz: s('s6p2-dukaan').end + 0.05, // the gaz held up against him
  drop: s('s6p2-kabhi').end + 0.5, // JS1's false scare: the bundle
  qataar: s('s6p2-kabhi').end + 1.35, // the push-in on the hanging kafans
  raat: s('s6p2-raat').start - 0.6,
  pov: s('s6p2-raat').end - 0.6, // his eyes, heavy
  blink: s('s6p2-raat').end + 0.55,
  steps: s('s6p2-raat').end + 1.35, // the sound-only scare
  open: s('s6p2-ulte').start - 0.9,
  quiet: s('s6p2-ulte').end + 0.5, // the dogs stop
  charr2: s('s6p2-ulte').end + 1.25,
  bang: s('s6p2-khaali').start - 1.3,
  gone: s('s6p2-khaali').start - 0.85,
  jagah: w('s6p2-khaali', 'चुटकी की'),
  lane: s('s6p2-khaali').end + 0.15,
  chauthe: w('s6p2-arthi', 'और चौथे'),
  chutki: w('s6p2-arthi', 'चुटकी थी'),
  ro: s('s6p2-ro').start - 0.5,
  pull: s('s6p2-chutki1').start - 0.35,
  drag: s('s6p2-chutki1').end + 0.15, // the bier takes her one step back; 1 s of creaking
  run: s('s6p2-bhaaga').start - 0.25,
  turn: w('s6p2-bhaaga', 'वो तीनों'),
  home: s('s6p2-bache').start - 0.7,
  sit: s('s6p2-bache').start + 0.3,
  scrape: s('s6p2-baans').start - 2.0, // after ~2.3 s of breath and heartbeat
  pole0: s('s6p2-baans').start + 0.4,
  land: w('s6p2-baans', 'रुक'),
  end: s('s6p2-cta2').start - 0.35,
};
export const JS1 = s('s6p2-yaad').start - 1.5; // 🎭→💥 the kafan swings at us
export const JS2 = s('s6p2-cheekh').start - 0.05; // 💥 the pole flies off her shoulder
export const JS3 = s('s6p2-baans').end + 0.25; // 💥 the pole bears down
export const STOP = JS2 + 0.85; // after JS2's thud and 0.5 s of black
export const BLACK2 = JS2 + 0.32, BLACK3 = JS3 + 0.3;

// ---------- Picture ----------

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  // Loop seam: frame 0 again (no red line), out of black.
  if (t >= END - LOOP) return (
    <g>
      <UnderDoor t={t} inP={1} feet={1} z={1.2} />
      <rect width={1080} height={1920} fill="#000" opacity={1 - prog(t, END - LOOP, END - 0.2)} />
    </g>
  );
  if (t < K.recapEnd) return <UnderDoor t={t} inP={1} feet={1} z={1.2 + ease(prog(t, 0, K.recapEnd)) * 0.08} />;
  if (t < K.title) {
    // "…सब अपने बिस्तर पर हैं ना?" Maa and Chutki asleep under one quilt, in the dark.
    const p = ease(prog(t, K.recapEnd, K.title));
    return (
      <g>
        <FarCot t={t} z={1.18 + p * 0.2} cx={lerp(420, 470, p)} cy={1020} />
        <rect width={1080} height={1920} fill="#000" opacity={0.28 - p * 0.06} />
      </g>
    );
  }
  if (t < K.khatra) return <TitleBg t={t} />;
  if (t < K.bhor) return <Ghisai t={t} p={prog(t, K.khatra, K.bhor)} />;
  if (t < K.dekha) return <BhorThaali t={t} place={prog(t, K.bhor + 0.15, K.bhor + 1.55)} talk={talkOf(t, 's6p2-maa1')} z={1.02 + prog(t, K.bhor, K.dekha) * 0.05} />;
  if (t < K.papa) {
    // He doesn't look at her. The diya's flame stands dead still.
    const p = ease(prog(t, K.dekha, K.papa));
    return <BhorThaali t={t} place={1} z={1.28 + p * 0.14} cx={430} cy={1230} />;
  }
  if (t < K.nod) return <PapaBhor t={t} talk={talkOf(t, 's6p2-papa')} z={1 + prog(t, K.papa, K.nod) * 0.08} />;
  if (t < K.maa) {
    // Manu nods to him, twice, silently.
    const k = t - K.nod - 0.2;
    return <BhorThaali t={t} place={1} nod={k > 0 && k < 1.1 ? Math.max(0, Math.sin(k * Math.PI * 1.8)) : 0} z={1.22} cx={760} cy={1380} />;
  }
  if (t < K.shaam) return <MaaBhor t={t} talk={talkOf(t, 's6p2-maa2')} hand={ease(prog(t, s('s6p2-maa2').start + 0.3, s('s6p2-maa2').start + 2.3))} />;
  if (t < K.qataar) {
    const lift = ease(prog(t, K.gaz, K.gaz + 0.9)) * (1 - ease(prog(t, K.drop - 0.3, K.drop + 0.2)));
    return <ShaamDukaan t={t} talk={talkOf(t, 's6p2-dukaan')} lift={lift} drop={prog(t, K.drop, K.drop + 0.28)} z={1.04 + prog(t, K.shaam, K.qataar) * 0.06} />;
  }
  if (t < JS1 - 0.05) return <KafanQataar t={t} push={prog(t, K.qataar, JS1 - 0.25)} feet={1} tremble={prog(t, JS1 - 1.1, JS1 - 0.4)} />;
  if (t < K.raat) {
    // JS1 💥: the far kafan swings at us… and back: the feet are gone. Then the shop fades to black.
    return (
      <g>
        <KafanQataar t={t} push={1} feet={1} swing={prog(t, JS1 - 0.05, JS1 + 0.42)} gone={t > JS1 + 0.2} />
        <rect width={1080} height={1920} fill="#000" opacity={prog(t, K.raat - 1.0, K.raat - 0.3)} />
      </g>
    );
  }
  if (t < K.pov) {
    // Night: Papa's feet turned away from the door; Manu keeping watch by the cot.
    return <Room t={t} feetRight={false} pillowRight manu={1} z={1.08 + prog(t, K.raat, K.pov) * 0.12} cx={600} cy={1220} dark={0.08} />;
  }
  if (t < K.blink + 0.4) {
    const droop = 0.22 + 0.12 * Math.sin((t - K.pov) * 3.2);
    return <KhaatPaas t={t} ulte={false} lids={Math.max(droop * prog(t, K.pov, K.pov + 0.6), prog(t, K.blink, K.blink + 0.35))} z={1.05} />;
  }
  if (t < K.open) return <Black />;
  if (t < K.bang) {
    // His eyes open: Papa the wrong way round again, his feet to the door.
    const p = ease(prog(t, K.open, K.bang));
    return <KhaatPaas t={t} ulte lids={1 - prog(t, K.open, K.open + 0.35)} z={1.05 + p * 0.16} cx={lerp(540, 600, p)} cy={1080} dark={t >= K.quiet ? 0.08 : 0} />;
  }
  if (t < K.gone) return <KhaatPaas t={t} ulte door={ease(prog(t, K.bang, K.bang + 0.16))} z={1.21} cx={600} cy={1080} dark={0.06} />;
  if (t < K.lane) {
    // He turns: Maa asleep… Chutki's place empty, the door wide open.
    const p = ease(prog(t, K.gone, K.lane));
    const q = ease(prog(t, K.jagah - 0.3, K.jagah + 0.6));
    return <KhaaliCot t={t} z={1.1 + p * 0.12 + q * 0.3} cx={lerp(430, 520, q)} cy={lerp(1090, 1190, q)} />;
  }
  if (t < K.ro) {
    // The lane, running: the bier ahead in the fog… Chutki under the fourth corner.
    const d = 0.9 - ease(prog(t, K.lane, K.ro)) * 0.38;
    const sc = scaleAt(d), zc = 1 + 0.65 * ease(prog(t, K.chutki - 0.4, K.ro));
    return (
      <Zoom z={zc} cx={540 + 150 * sc} cy={GROUND(d) - 230 * sc}>
        <GaliNight t={t} d={d} lift={0} child={<Kid t={t} light={0.6} />} />
      </Zoom>
    );
  }
  if (t < K.pull) return <ChutkiFace t={t} talk={0} z={1 + prog(t, K.ro, K.pull) * 0.12} />;
  if (t < JS2 - 0.03) {
    return <ChutkiPull t={t} talk={talkOf(t, 's6p2-chutki1')} pull={ease(prog(t, K.pull + 0.2, K.pull + 0.8))} drag={prog(t, K.drag, K.drag + 0.8)} />;
  }
  if (t < BLACK2) return <ChutkiPull t={t} talk={1} pull={1} drag={1} snap={prog(t, JS2 - 0.03, JS2 + 0.22)} />;
  if (t < STOP) return <Black />;
  // The pole on the stones; the bier stopped dead.
  if (t < K.run) return <GaliNight t={t} d={0.5} lift={0} z={1.1 + prog(t, STOP, K.run) * 0.05} />;
  if (t < K.home) {
    // Running back with her; he looks round: the three covered heads turned after him, slowly.
    return <GaliNight t={t} d={0.5 + ease(prog(t, K.run, K.home)) * 0.2} lift={ease(prog(t, K.turn - 0.1, K.turn + 1.6))} z={1.05} />;
  }
  if (t < K.sit) return <KundiClose t={t} hook={prog(t, K.home + 0.15, K.home + 0.55)} />;
  if (t < JS3) {
    const pant = 1 - 0.6 * prog(t, s('s6p2-bache').end, K.scrape);
    return <DoorBack t={t} pant={pant} scrape={prog(t, K.scrape, K.scrape + 2.1)} pole={prog(t, K.pole0, K.land)} z={1.12 + prog(t, K.sit, JS3) * 0.14} />;
  }
  if (t < BLACK3) return <DoorBack t={t} pant={0.3} pole={1} press={prog(t, JS3 - 0.02, JS3 + 0.12)} z={1.26} />;
  if (t < K.end) return <Black />;
  return <TitleBg t={t} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.55, 0.55, 1], clamp));
  return d;
};

// The chant's journey: far down the lane → in the lane with them (outdoor) → gone; at the end, far, into the seam.
const chantVol = (id: string, t: number) => {
  const a = s(id).start;
  switch (id) {
    case 's6p2-chant-a':
    case 's6p2-chant-b': return interpolate(t, [a, a + 1.2, K.ro - 0.6, K.ro + 0.3], [0, 0.75, 0.75, 0], clamp) * (0.5 + 0.5 * duck(t));
    case 's6p2-chant-out-a':
    case 's6p2-chant-out-b': return interpolate(t, [a, a + 0.8, K.pull, K.drag - 0.3], [0, 0.6, 0.55, 0], clamp) * (0.45 + 0.55 * duck(t));
    case 's6p2-chant-loop': return interpolate(t, [a, a + 0.4], [0, 0.8], clamp);
    default: return 1;
  }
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
const R = 'soundeffect/risers/';
const P1 = 'story6/voiceover/part1/fx/';
const P = 'story6/voiceover/part2/fx/';
export const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  const creaks = (from: number, until: number, gap: number, vol: number) =>
    Array.from({ length: Math.max(0, Math.floor((until - from) / gap)) }).map((_, i) => <Cue key={`cr${from}${i}`} src={`${F}creaky-wood.mp3`} at={from + i * gap} until={from + i * gap + 1.4} vol={vol} fadeOut={0.3} />);
  return (
    <>
      {tl.segments.map((g) => {
        const from = g.start;
        return (
          <Sequence key={g.id} from={Math.round(from * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
            <Html5Audio src={staticFile(g.file)} volume={g.id.includes('chant') ? (f: number) => chantVol(g.id, from + f / fps) : 1} />
          </Sequence>
        );
      })}
      {/* The score (Story 1 Part 1's recipe): a drone that climbs, an organ under the last act; pieces stop at every silence. */}
      <Score duck={duck}
        drone={[
          [K.shaam, K.drop - 0.1, 0.1, 0.2], [K.qataar, JS1 - 1.1, 0.2, 0.3], [K.raat, K.blink + 0.3, 0.12, 0.16],
          [K.open, K.quiet, 0.16, 0.24], [K.bang, K.drag, 0.22, 0.42], [STOP + 0.8, K.home, 0.3, 0.44],
          [K.home + 1.5, s('s6p2-bache').end, 0.2, 0.2], [K.pole0, s('s6p2-baans').end, 0.3, 0.5],
        ]}
        organ={[[K.lane, K.drag, 0.14, 0.14], [STOP + 0.8, K.home, 0.14, 0.14], [K.pole0, s('s6p2-baans').end, 0.14, 0.14]]} />
      
      {/* Music only under Maa's thali for Papa (the calm before the night), cut dead at the shop. */}
      <Cue bed src="sound/music/haunted-slow-orchestra.mp3" at={K.bhor} until={K.shaam} vol={0.22} fadeIn={1.2} />
      <Cue bed src="sound/ambience/terror-night-ambiance.mp3" at={K.lane} until={K.drag} vol={0.18} fadeIn={1} fadeOut={0.3} />
      {/* Frame 0 (and the seam): the dark room, the wind at the door; Papa's voice; a heartbeat. */}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={K.title} vol={0.3} fadeOut={0.3} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={0} until={K.recapEnd + 0.6} vol={0.2} fadeOut={0.5} />
      <Cue src={`${H}single-heartbeat.mp3`} at={w('s6p2-recap', 'दरवाज़ा')} vol={0.4} />
      <Cue bed src="sound/drones/drone-terror-ambience.mp3" at={0.2} until={K.title} vol={0.26} fadeIn={2} fadeOut={0.3} />
      {/* The hook over the sleeping beds: their breathing, a clock. The red line: a sting. */}
      <Cue bed src={`${H}sleep-breathing.mp3`} at={K.recapEnd - 0.2} until={K.title} vol={0.14} fadeIn={0.4} fadeOut={0.3} />
      <Cue bed src={`${F}clock-tick-tock.mp3`} at={K.recapEnd} until={K.title} vol={0.12} fadeIn={0.3} fadeOut={0.2} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.pop} vol={0.32} />
      <Cue src={`${I}sub-boom.wav`} at={K.pop} vol={0.35} />
      {/* Title: sub-boom, the bamboo "चर्र". */}
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.42} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      <Cue src={`${P1}baans-charr.wav`} at={K.title + 0.1} vol={0.5} />
      {/* The scrape line in the night lane: wind, a far dog, a faint drag; the clock of the night. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.khatra} until={K.bhor} vol={0.22} fadeIn={0.3} fadeOut={0.5} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.khatra} until={K.bhor} vol={0.13} loop fadeIn={0.6} fadeOut={0.5} />
      <Cue src={`${F}soil-shift.wav`} at={K.khatra + 0.2} until={K.khatra + 3.4} vol={0.16} fadeIn={0.4} fadeOut={0.8} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={K.khatra + 1.0} until={K.khatra + 5.0} vol={0.1} fadeOut={1} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.chautha} vol={0.26} />
      <Cue src={`${I}sub-boom.wav`} at={K.raatDo} vol={0.35} />
      {/* Pre-dawn: a far temple bell, a crow; the thali set down; the diya; far off in the lane, the bamboo once. */}
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.bhor} until={K.shaam} vol={0.12} fadeIn={0.6} fadeOut={0.5} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.bhor} until={K.shaam} vol={0.15} fadeIn={0.5} fadeOut={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={K.bhor + 0.3} until={K.bhor + 4.5} vol={0.06} fadeOut={1.5} />
      <Cue src={`${F}crow-caw.mp3`} at={K.bhor + 2.6} vol={0.1} />
      <Cue src={`${F}steel-clink.wav`} at={K.bhor + 1.45} vol={0.3} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.bhor + 1.2} until={K.papa} vol={0.08} loop fadeIn={0.4} fadeOut={0.3} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.papa} until={K.shaam} vol={0.1} loop fadeIn={0.8} fadeOut={0.5} />
      <Cue src={`${P1}baans-charr.wav`} at={K.charr} vol={0.3} />
      {/* Evening, the kafan shop: the lane thin and far; the cloth measured; the gaz. On "नाप" a ring creeps in. */}
      <Cue bed src="sound/ambience/bazaar-crowd.mp3" at={K.shaam} until={K.naap + 1.2} vol={0.05} fadeIn={0.4} fadeOut={1.2} />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.shaam} until={K.qataar} vol={0.08} fadeIn={0.5} fadeOut={0.5} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.shaam} until={JS1} vol={0.1} loop fadeIn={0.4} />
      <Cue src={`${F}thread-pull.wav`} at={K.shaam + 0.2} until={K.shaam + 1.8} vol={0.2} fadeOut={0.4} />
      <Cue src={`${F}wood-tak.wav`} at={K.gaz + 0.05} vol={0.35} />
      <Cue src={`${H}tinnitus-ring.wav`} at={s('s6p2-kabhi').start - 0.3} until={K.drop} vol={0.06} fadeIn={1} fadeOut={0.1} />
      {/* JS1 🎭: the bundle drops (only cloth). Then the held breath, the push-in, the lantern shaking… 💥 */}
      <Cue src={`${P}dhapp.wav`} at={K.drop} vol={0.85} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.drop} vol={0.18} />
      <Cue src={`${H}strong-breathing.mp3`} at={K.drop + 0.5} until={K.drop + 1.7} vol={0.16} fadeOut={0.5} />
      <Cue bed src="sound/drones/deep-cinematic-wind-hum.mp3" at={K.qataar - 0.3} until={JS1} vol={0.13} fadeIn={1.2} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={JS1 - 2.4} until={JS1} vol={0.3} fadeIn={0.4} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={JS1 - 1.1} until={JS1} vol={0.28} fadeIn={0.3} />
      <Cue src={`${R}horror-swish.mp3`} at={JS1 - 0.15} vol={0.35} />
      <Cue src={`${P}kafan-ffrr.wav`} at={JS1 - 0.05} vol={0.95} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS1} until={JS1 + 2.0} vol={1} fadeOut={0.8} />
      <Cue src={`${I}sub-boom.wav`} at={JS1} vol={0.6} />
      <Cue src={`${H}tinnitus-ring.wav`} at={JS1 + 0.3} until={s('s6p2-yaad').end} vol={0.22} fadeOut={1.4} />
      {/* Night by the cot: the lantern, Maa's breathing, the dogs far off. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.raat} until={K.blink + 0.3} vol={0.22} fadeIn={0.5} fadeOut={0.3} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.raat} until={K.blink + 0.3} vol={0.1} loop fadeIn={0.4} fadeOut={0.3} />
      <Cue bed src={`${H}sleep-breathing.mp3`} at={K.raat + 0.3} until={K.blink + 0.3} vol={0.1} fadeIn={0.5} fadeOut={0.3} />
      <Cue bed src={`${F}dogs-howling-chorus.mp3`} at={K.raat + 0.4} until={K.blink + 0.3} vol={0.09} loop fadeIn={1.0} fadeOut={0.3} />
      {/* 🤫 Sound only, in the black: small bare feet from the dark to Papa's cot, the ropes, the sheet… they stop. */}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={K.blink + 0.3} until={K.open} vol={0.1} fadeIn={0.4} />
      <Cue src={`${P}chhote-qadam.wav`} at={K.steps} vol={0.95} />
      <Cue src={`${P}rassi-chirr.wav`} at={K.steps + 3.1} vol={0.75} />
      <Cue src={`${F}razai-drag.wav`} at={K.steps + 3.45} until={K.steps + 4.5} vol={0.3} fadeOut={0.3} />
      <Cue src={`${P}rassi-chirr.wav`} at={K.steps + 3.95} vol={0.42} />
      {/* His eyes open: Papa reversed (a sting); the night again… */}
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.open + 0.2} vol={0.34} />
      <Cue src={`${I}sub-boom.wav`} at={K.open + 0.2} vol={0.3} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.open} until={K.quiet} vol={0.2} fadeIn={0.4} fadeOut={0.05} />
      <Cue bed src={`${F}dogs-howling-chorus.mp3`} at={K.open} until={K.quiet} vol={0.13} loop fadeIn={0.6} fadeOut={0.05} />
      <Cue bed src={`${H}sleep-breathing.mp3`} at={K.open} until={K.quiet} vol={0.08} fadeIn={0.5} fadeOut={0.05} />
      {/* …and then all at once nothing. The bamboo far off, "चर्र… चर्र…"; the house door bangs open. */}
      <Cue src={`${P1}baans-charr.wav`} at={K.charr2} vol={0.5} />
      <Cue src={`${F}creaky-wood.mp3`} at={K.charr2 + 0.95} until={K.charr2 + 2.0} vol={0.16} fadeOut={0.3} />
      <Cue src={`${I}door-bang.wav`} at={K.bang} until={K.bang + 1.2} vol={1} fadeOut={0.4} />
      <Cue src={`${I}sub-boom.wav`} at={K.bang} vol={0.55} />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.bang + 0.05} until={K.lane + 0.5} vol={0.2} fadeIn={0.2} fadeOut={0.4} />
      <Cue src={`${H}fast-heartbeat.mp3`} at={K.gone} until={K.lane} vol={0.3} fadeIn={0.3} fadeOut={0.3} />
      {/* The lane: running barefoot, panting; the bier's creak; the chant (timeline lines). */}
      <Cue src={`${F}walking-on-stones.mp3`} at={K.lane} until={K.ro} vol={0.35} fadeOut={0.3} />
      <Cue src={`${H}strong-breathing.mp3`} at={K.lane} until={K.ro + 1.0} vol={0.25} fadeIn={0.3} fadeOut={0.6} />
      <Cue bed src="sound/drones/deep-cinematic-wind-hum.mp3" at={K.lane} until={K.drag} vol={0.2} fadeIn={0.8} fadeOut={0.4} />
      {creaks(K.lane + 0.3, K.drag - 0.4, 1.4, 0.2)}
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.chutki} vol={0.3} />
      <Cue src={`${H}single-heartbeat.mp3`} at={K.chutki} vol={0.5} />
      {/* JS2: the bier takes her a step back (1 s: only the bamboo creaking)… 💥 the pole flies; her cry; the thud. */}
      <Cue src={`${F}creaky-wood.mp3`} at={K.drag} until={K.drag + 1.4} vol={0.6} fadeOut={0.3} />
      <Cue src={`${F}soil-shift.wav`} at={K.drag} until={K.drag + 0.9} vol={0.32} fadeOut={0.2} />
      <Cue src={`${R}horror-swish.mp3`} at={JS2 - 0.15} vol={0.4} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS2} until={JS2 + 2.0} vol={1} fadeOut={0.8} />
      <Cue src={`${P}lakdi-kadak.wav`} at={JS2} vol={0.95} />
      <Cue src={`${I}sub-boom.wav`} at={JS2} vol={0.6} />
      <Cue src={`${F}wood-hit.mp3`} at={BLACK2} vol={0.8} />
      <Cue src={`${H}tinnitus-ring.wav`} at={BLACK2 + 0.1} until={STOP + 1.6} vol={0.15} fadeOut={0.8} />
      {/* The bier stopped; then running back, the heads turned after him. */}
      <Cue bed src="sound/drones/deep-cinematic-wind-hum.mp3" at={STOP} until={K.home} vol={0.18} fadeIn={0.6} fadeOut={0.3} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={STOP} until={K.run} vol={0.3} fadeIn={0.3} fadeOut={0.2} />
      <Cue src={`${F}walking-on-stones.mp3`} at={K.run} until={K.home} vol={0.4} fadeOut={0.2} />
      <Cue src={`${H}fast-heartbeat.mp3`} at={K.run} until={K.home} vol={0.32} />
      <Cue src={`${H}strong-breathing.mp3`} at={K.run} until={K.home} vol={0.28} fadeOut={0.3} />
      <Cue src={`${F}neck-creak.wav`} at={K.turn + 0.3} vol={0.25} />
      {/* Home: the door, the chain; panting, her shaky breath; quiet; the scrape in the gap behind his back. */}
      <Cue src={`${F}creaky-closing-wood-door.mp3`} at={K.home - 0.15} vol={0.4} />
      <Cue src={`${P1}kundi-rattle.wav`} at={K.home + 0.35} vol={0.7} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.home} until={JS3} vol={0.22} fadeIn={0.4} />
      <Cue src={`${H}strong-breathing.mp3`} at={K.sit - 0.6} until={K.scrape} vol={0.3} fadeOut={1.2} />
      <Cue src={`${H}child-breath.wav`} at={K.sit} until={K.scrape} vol={0.25} fadeIn={0.3} fadeOut={0.8} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={s('s6p2-bache').end} until={JS3} vol={0.45} fadeIn={0.2} />
      <Cue src={`${P}baans-darar.wav`} at={K.scrape} vol={1} />
      <Cue src={`${F}soil-shift.wav`} at={K.pole0} until={K.land} vol={0.12} fadeIn={0.4} fadeOut={0.2} />
      <Cue src={`${F}wood-hit.mp3`} at={K.land} vol={0.45} />
      <Cue src={`${I}sub-boom.wav`} at={K.land} vol={0.35} />
      {/* JS3 💥: the pole bears down ("कड़क"); black. Then only her whisper (a timeline line). */}
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS3} until={JS3 + 1.2} vol={1} fadeOut={0.5} />
      <Cue src={`${P}lakdi-kadak.wav`} at={JS3} vol={0.9} />
      <Cue src={`${I}sub-boom.wav`} at={JS3} until={JS3 + 1.0} vol={0.8} fadeOut={0.5} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={BLACK3 + 0.4} until={K.end} vol={0.08} fadeIn={0.5} fadeOut={0.3} />
      {/* End card, then the seam: frame 0's room and wind (and the far chant, a timeline line). */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.end + 0.2} until={END - LOOP} vol={0.08} loop fadeIn={0.8} fadeOut={0.3} />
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
// four 0..1: the "4" flickers in (the fourth dot lit) for an instant and falls back. ask: "कंधे 4/4?" (all four
// taken, the fourth red, a question).
const KandhePill: React.FC<{ opacity: number; hot: number; t: number; top?: number; size?: number; four?: number; ask?: boolean }> = ({ opacity, hot, t, top = 290, size = 52, four = 0, ask = false }) => {
  const on = four > 0.5 || ask;
  return (
    <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '6px 28px', borderRadius: 14, border: `4px solid ${RED}`, background: ask ? 'rgba(120,10,16,0.66)' : 'rgba(5,7,12,0.66)', textShadow: on ? redGlow : OUTLINE, letterSpacing: 1 }}>
        <span>
          कंधे <span style={{ color: on ? '#ff3b3b' : '#fff', display: 'inline-block', transform: four > 0.5 ? `translateX(${Math.sin(t * 90) * 3}px)` : undefined }}>{on ? 4 : 3}</span>/4{ask ? '?' : ''}
        </span>
        <span style={{ display: 'flex', gap: 8 }}>
          {[0, 1, 2].map((k) => <span key={k} style={{ width: 22, height: 22, borderRadius: 11, background: '#e9e5d8' }} />)}
          <span style={{ width: 22, height: 22, borderRadius: 11, border: `3px solid ${RED}`, boxSizing: 'border-box', background: on ? '#ff3030' : `rgba(255,32,32,${0.25 + 0.5 * hot * (0.6 + 0.4 * Math.sin(t * 6))})`, boxShadow: `0 0 ${10 + 18 * (on ? 1 : hot)}px rgba(255,40,40,${0.4 + 0.5 * (on ? 1 : hot)})` }} />
        </span>
      </div>
    </div>
  );
};

// The "4" flickers in for an instant now and then while Chutki carries the corner, and never holds.
const flick = (t: number) => (Math.sin(t * 23.0) + Math.sin(t * 37.3 + 1.3) > 1.35 ? 1 : 0);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // Recap pill.
  const recap = t >= K.end ? prog(t, END - LOOP, END - 0.2) : t < K.recapEnd - 0.2 ? 1 : fade(t, -1, K.recapEnd, 0.2);
  if (recap > 0) els.push(<Pill key="rc" label="पिछले भाग में…" opacity={recap} />);
  // Frame 0 (and the loop seam, without the red line so the seam matches frame 0): this part's hook, big.
  const q = t < K.end ? interpolate(t, [K.title - 0.2, K.title], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
  if (q > 0) {
    const red = t < K.end ? interpolate(t, [K.pop - 0.05, K.pop + 0.12], [0, 1], clamp) : 0;
    els.push(
      <div key="hp" style={{ ...text(32, '#cfd8e6'), top: 345, opacity: q * 0.8 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
      <div key="q1" style={{ ...text(96, '#f4f4f4', FONT.title), top: 420, opacity: q }}>आज रात आँख खुले…<br />तो गिन लेना</div>,
    );
    if (red > 0) els.push(
      <div key="q2" style={{ ...text(86, RED, FONT.title), top: 690, opacity: q * red, textShadow: redGlow, transform: `scale(${1.2 - 0.2 * red})` }}>सब अपने बिस्तर<br />पर हैं?</div>,
    );
  }
  // Title: ≤ 1.6 s with the night and the part's starting count (rule 7).
  if (t >= K.title && t < K.khatra) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.2], [0, 1], clamp) * interpolate(t, [K.khatra - 0.15, K.khatra], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(190, '#f4f4f4', FONT.title), top: 460, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>चौथा कंधा</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 740, opacity: a(0.12), textShadow: redGlow }}>PART 2</div>,
      <Pill key="t4" label="🔴 रात 2/5" opacity={a(0.24)} top={840} red size={50} />,
      <KandhePill key="t5" t={t} opacity={a(0.36)} hot={0.6} top={950} size={50} />,
    );
  }
  // The night clock: "और आज… रात दो थी।", and again as he keeps watch.
  const n1 = fade(t, K.raatDo, K.bhor, 0.25);
  if (n1 > 0) els.push(<Pill key="n1" label="🔴 रात 2/5" opacity={n1 * 0.9} top={290} red size={44} />);
  const n2 = fade(t, K.raat + 0.3, s('s6p2-raat').end, 0.3);
  if (n2 > 0) els.push(<Pill key="n2" label="🔴 रात 2/5" opacity={n2 * 0.9} top={290} red size={44} />);
  // The counter in the lane: Chutki under the fourth corner: the "4" flickers and falls back.
  const k1 = fade(t, K.chauthe - 0.1, K.ro, 0.25);
  if (k1 > 0) els.push(<KandhePill key="k1" t={t} opacity={k1} hot={1} four={t > K.chutki - 0.2 ? flick(t) : 0} />);
  // After JS2: back to 3/4.
  const k2 = fade(t, STOP + 0.15, K.run + 0.6, 0.25);
  if (k2 > 0) els.push(<KandhePill key="k2" t={t} opacity={k2} hot={0.5} />);
  // The pole on his shoulder: 4/4?
  const k3 = fade(t, K.land - 0.05, JS3 + 0.1, 0.15);
  if (k3 > 0) els.push(<KandhePill key="k3" t={t} opacity={k3} hot={1} ask size={56 + (1 - prog(t, K.land - 0.05, K.land + 0.25)) * 16} />);
  // End card (rule 13): the comment question (written), the night, the PART 3 teaser, the handle, FOLLOW.
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(62, '#f4f4f4', FONT.title), top: 330, opacity: a(0.1) }}>वो बाँस…</div>,
      <div key="e1" style={{ ...text(76, RED, FONT.title), top: 415, opacity: a(0.4), textShadow: redGlow }}>मेरे ही कंधे पर क्यों रुका?</div>,
      <div key="e2" style={{ ...text(44, '#cfd8e6'), top: 540, opacity: a(0.8) }}>कमेंट करो 👇</div>,
      <Pill key="e3" label="🔴 रात 2/5" opacity={a(1.1)} top={640} red size={52} />,
      <div key="nx" style={{ position: 'absolute', top: 790, left: 60, width: 960, opacity: a(1.5) }}>
        <div style={{ ...text(100, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 3 में…</div>
        <div style={{ ...text(76, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 6 }}>मुर्दों के रजिस्टर में<br />किसका नाम?</div>
      </div>,
      <div key="e4" style={{ ...text(60), top: 1160, opacity: a(2.1) }}>@hauntedtoons.horror</div>,
      <div key="e5" style={{ position: 'absolute', top: 1260, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.4) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 48, color: '#fff', padding: '10px 36px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>FOLLOW करो · ताकि PART 3 मिस न हो</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// ---------- Composition ----------

// silent: picture only (the YouTube cut's blurred side fill draws a second, muted copy).
export const S6Part2: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const inW = (a: number, b: number) => t >= a && t < b;
  const shake = inW(JS2 - 0.05, BLACK2) ? 34
    : inW(JS3, BLACK3) ? 30
      : inW(JS1 - 0.05, JS1 + 0.35) ? 26
        : inW(K.bang, K.bang + 0.3) ? 22
          : inW(K.drop, K.drop + 0.25) ? 12
            : inW(K.lane, K.ro) || inW(K.run, K.home) ? 12
              : inW(K.land, K.land + 0.2) ? 8
                : inW(K.pull, K.drag) ? 5
                  : 2.5;
  const quiet = inW(K.qataar, JS1 - 0.1) || inW(K.drag, JS2 - 0.05); // held breath: the camera stops too
  const capsOff = inW(K.title, K.khatra) || inW(JS1 - 0.1, JS1 + 0.6) || inW(JS2 - 0.05, STOP) || t >= K.end;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={quiet ? 0.6 : shake}>
          <AbsoluteFill>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.pop} color="#ff2020" peak={0.2} dur={0.3} />
      <ColorFlash t={t} at={JS1} color="#eef3ff" peak={0.4} dur={0.2} />
      <ColorFlash t={t} at={JS2} color="#ff2020" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={JS3} color="#eef3ff" peak={0.45} dur={0.18} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {!capsOff ? <Captions t={t} tl={tl} hidden={['s6p2-hook2']} top={1540} /> : null}
      {silent ? null : <SoundDesign />}
    </AbsoluteFill>
  );
};
