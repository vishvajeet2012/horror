// चौथा कंधा — PART 3 "रजिस्टर" (HauntedToons), v2 (story6/scriptStory/part03-script.md, the only P3 script).
// Frame 0 (a flash-forward to this night): lying on the floor, his own pale feet toward the door, a warm line of
// light under it; Chutki at the ear (Part 2's take, 0.15 s): "भैया… वो तुम्हें बुला रहे हैं।"; the hook to the
// viewer: "आज रात… पैर चादर के अंदर रखना।" + the series rule in red. Title (रात 3/5 · कंधे 3/4). Pre-dawn blue: his
// right shoulder heavy; the bier on three shoulders (a 1 s insert); Chutki's bamboo bruise: "उन्हें कंधा चाहिए।";
// Maa: "घाट चलेगा मेरे साथ?…"; the crows on the jaali staring at Papa: "घाट मत जाया कर… तेरा कंधा दुखता है ना?";
// his eye, unblinking, ash-grey: "और वो… पलक नहीं झपका रहे थे।" Manikarnika at night: JS1 💥 a corpse jerks upright
// toward the munshi's lit kiosk; the register: मनु मिश्रा struck through in red; "चौथे कंधे के बिना… ये अर्थी घाट
// नहीं पहुँचेगी।"; the lantern dies. Home: the kundi, the phone in the niche (REC), sleep slides him down along the
// wall, feet to the door; Amma's rule as a memory (the only music). Black: the far chant stops mid-word; 2.2 s of
// heartbeat (Maa's breath goes on); the chant at the door, urgent and muffled; the kundi opens from inside. JS2 💥 his
// eyes open on the door a crack, three faces stacked in the gap; one unfiltered "राम—"; the grip; the slow drag. Maa,
// half asleep: "…दरवाज़ा किसने खोला? बंद कर दे।" "कुंडी… मैंने अंदर से लगाई थी।" They lift him; Amma's window passes
// overhead; the lane upside down; the cold cheek (👁️, moustache never in frame); he counts the shoulders 1/4 2/4 3/4
// (relief); the chant thins; the fourth corner dips: 4/4. Amma, around his head: "उन्हें तेरी लाश नहीं चाहिए। तेरा
// कंधा चाहिए।" The fourth shoulder: himself. The bend: JS3 💥 the pole drops, the tumble, the tilted ground and the
// ringing; upright: the boy running past the shrine into the fog (Part 4's recap shot): "और मोड़ पर… वो "मैं"… कंधा
// छोड़कर भाग गया।" Whisper CTA, end card (PART 4 में… कुंडी अंदर से किसने खोली?), loop seam into frame 0.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S6P3.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Score } from '../lib/score';
import { Black } from '../lib/ut-p1';
import { GaliNight, Register, TitleBg } from '../lib/ck-t';
import { PapaWindow } from '../lib/ck-p2';
import { BhorThaali, KundiClose } from '../lib/ck-p2v2';
import { BabuRoom, ChutkiMark, CrowsJaali, DawnDoor, FallPOV, GhatNight, LeanOver, MandirMod, ShoulderGrip, SleepWall } from '../lib/ck-p3';
import {
  AalaNeend, ArthiPOV2, FeetDoor, FourthShoulderShade, KafanCheekCrop, KundiKhuli, MaaKarvat, PapaEyesDawn, PhoneAala, PyreKothri, TirchaZameen,
} from '../lib/ck-p3v2';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const LOOP = 0.6; // last seconds: back into the frame-0 shot (loop seam, AGENTS.md retention rules)
const talkOf = (t: number, ...ids: string[]) => (ids.some((id) => t >= s(id).start && t < s(id).end) ? 1 : 0);

export const K = {
  pop: w('s6p3-hook2', 'उस रात'), // the red line (the series rule)
  title: s('s6p3-hook2').end + 0.15,
  dawn: s('s6p3-hook2').end + 1.75, // title card 1.6 s
  grip: w('s6p3-kandha', 'दायाँ'),
  insert: w('s6p3-premise', 'वो अर्थी'), // 1 s+: the bier on three shoulders, the fourth corner empty
  insertEnd: s('s6p3-premise').end + 0.35,
  maa: s('s6p3-maa2').start - 0.35,
  crows: s('s6p3-maa2').end + 0.25,
  papa: s('s6p3-papa').start + 1.4,
  eye: s('s6p3-papa').end + 0.1,
  shoulder: s('s6p3-bataya').start - 0.15,
  ghat: s('s6p3-bataya').end + 0.3,
  pyre: s('s6p3-ghat').end + 0.15, // the push-in on one pyre; the ghat's noise drops away
  look: s('s6p3-murda').end + 0.2, // his eyes follow where it faced: the kiosk
  babu: s('s6p3-babu1').start - 0.8,
  penStop: s('s6p3-babu1').start - 0.45,
  register: s('s6p3-naam').start - 0.8,
  strike: w('s6p3-naam', 'लाल'),
  verdict: s('s6p3-babu2').start - 0.3,
  lampOut: s('s6p3-babu3').end + 0.15,
  bolt: s('s6p3-neend').start - 0.6, // home: the kundi
  phone: s('s6p3-neend').start + 0.75,
  sleep: s('s6p3-neend').start + 2.2,
  slump: s('s6p3-neend').end + 0.05,
  feet: s('s6p3-amma-yaad').start + 1.6, // the frame-0 shot: his feet to the door
  shut: s('s6p3-amma-yaad').end + 0.15, // eyes close: black, the music cut
  heart: s('s6p3-chant-far').end,
  door: s('s6p3-chant-jaldi').start,
  kundi: s('s6p3-chant-jaldi').end + 0.35, // "खट" from inside
  creak: s('s6p3-chant-jaldi').end + 0.6,
  open: s('s6p3-ram').start - 0.08, // eyes open with the "राम—"
  maaK: s('s6p3-maa-kaun').start - 0.45,
  turn: s('s6p3-maa-kaun').end - 0.2,
  latch: s('s6p3-kundi').start - 0.25,
  lift: s('s6p3-kundi').end + 0.25,
  pov: s('s6p3-kundi').end + 1.6,
  cheek: s('s6p3-bagal').start - 0.4,
  hold: w('s6p3-bagal', 'कोई मेरे'),
  count: s('s6p3-bagal').end + 0.45,
  ek: w('s6p3-ginti', 'एक'),
  doo: w('s6p3-ginti', 'दो'),
  teen: w('s6p3-ginti', 'तीन'),
  thin: s('s6p3-ginti').end,
  dip: s('s6p3-amma-palat').start - 1.15, // the fourth corner dips… and rises: 4/4
  turnHead: s('s6p3-amma-palat').end + 0.1,
  reveal: w('s6p3-main', 'वो…'),
  mod: s('s6p3-main').end + 0.4,
  end: s('s6p3-cta2').start - 0.35,
};
export const JS1 = s('s6p3-murda').start - 1.1; // 💥 the corpse jerks upright toward the kiosk
export const JS2 = s('s6p3-ram').end + 0.3; // 💥 the grip on his ankles
export const JS3 = K.mod + 1.8; // 💥 the pole drops at the bend
export const TUMBLE = JS3 + 0.8; // then the tilted ground, ringing
export const UPRIGHT = s('s6p3-bhaaga').start - 0.35;

// ---------- Picture ----------

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  // Loop seam: frame 0 again (no red line).
  if (t >= END - LOOP) return (
    <g>
      <FeetDoor t={t} />
      <rect width={1080} height={1920} fill="#000" opacity={0.6 * (1 - prog(t, END - LOOP, END - 0.2))} />
    </g>
  );
  if (t < K.title) return <FeetDoor t={t} />;
  if (t < K.dawn) return <TitleBg t={t} />;
  if (t < K.insert) return <DawnDoor t={t} wake={prog(t, K.dawn, K.dawn + 0.6)} grip={prog(t, K.grip, K.grip + 1.0)} p={prog(t, K.dawn, K.insert)} />;
  if (t < K.insertEnd) return <GaliNight t={t} d={0.62 - prog(t, K.insert, K.insertEnd) * 0.08} lift={0} z={1.04} />;
  if (t < K.maa) return <ChutkiMark t={t} talk={talkOf(t, 's6p3-chutki')} z={1 + prog(t, K.insertEnd, K.maa) * 0.15} />;
  // Maa at pre-dawn by Papa's thali (wide and dim, no big face in the first 30 s), asking Manu to come to the ghat.
  if (t < K.crows) return <BhorThaali t={t} place={1} talk={talkOf(t, 's6p3-maa2')} z={1.04 + prog(t, K.maa, K.crows) * 0.06} />;
  if (t < K.papa) return <CrowsJaali t={t} stare={prog(t, K.crows + 0.2, K.papa - 0.2)} p={prog(t, K.crows, K.papa)} />;
  if (t < K.eye) return <PapaWindow t={t} talk={talkOf(t, 's6p3-papa')} z={1 + prog(t, K.papa, K.eye) * 0.08} />;
  if (t < K.shoulder) return <PapaEyesDawn t={t} p={prog(t, K.eye, K.shoulder)} />;
  if (t < K.ghat) return <ShoulderGrip t={t} p={prog(t, K.shoulder, K.ghat)} />;
  if (t < K.pyre) return <GhatNight t={t} p={prog(t, K.ghat, K.pyre)} />;
  if (t < K.babu) {
    const sit = prog(t, JS1 - 0.04, JS1 + 0.3);
    const push = prog(t, s('s6p3-murda').end - 0.6, K.look + 0.4);
    return <PyreKothri t={t} sit={sit} push={push} look={prog(t, K.look, K.babu - 0.1)} />;
  }
  if (t < K.register) return <BabuRoom t={t} talk={talkOf(t, 's6p3-babu1')} up={prog(t, K.penStop, K.penStop + 0.6)} lamp={1} write={t < K.penStop ? 1 : 0} z={1 + prog(t, K.babu, K.register) * 0.08} />;
  if (t < K.verdict) return <Register t={t} p={prog(t, K.register, K.verdict)} strike={prog(t, K.strike, K.strike + 0.7)} />;
  if (t < K.lampOut + 1.0) return <BabuRoom t={t} talk={talkOf(t, 's6p3-babu2', 's6p3-babu4', 's6p3-babu3')} up={1} lamp={1 - prog(t, K.lampOut, K.lampOut + 0.7)} z={1.22 + prog(t, K.verdict, K.lampOut) * 0.12} />;
  if (t < K.bolt) return <Black />;
  if (t < K.phone) return <KundiClose t={t} hook={prog(t, K.bolt + 0.3, K.bolt + 0.8)} />;
  if (t < K.sleep) return <PhoneAala t={t} place={prog(t, K.phone + 0.2, K.phone + 1.0)} />;
  if (t < K.slump) return <SleepWall t={t} droop={prog(t, w('s6p3-neend', 'पर तीन'), K.slump + 0.3) * 0.7} />;
  if (t < K.feet) return <AalaNeend t={t} slump={prog(t, K.slump + 0.2, K.feet - 0.3)} droop={prog(t, K.slump, K.feet)} z={1.04 + prog(t, K.slump, K.feet) * 0.06} />;
  if (t < K.shut) {
    const lids = prog(t, K.shut - 0.35, K.shut);
    return (
      <g>
        <FeetDoor t={t} />
        <rect width={1080} height={1920} fill="#000" opacity={0.15 + lids * 0.85} />
      </g>
    );
  }
  if (t < K.open) return <Black />;
  if (t < K.maaK) {
    // JS2: his eyes open on the door a crack, three faces stacked in the gap; the grip; then the slow drag.
    const eyes = prog(t, K.open, K.open + 0.25);
    const jolt = t >= JS2 ? Math.max(0, 1 - (t - JS2) / 0.35) : 0;
    const slide = 0.12 * prog(t, JS2, JS2 + 0.12) + 0.75 * prog(t, JS2 + 0.5, K.maaK);
    return (
      <g>
        <FeetDoor t={t} crack={1} faces={1} slide={slide} jolt={jolt} />
        <rect width={1080} height={1920} fill="#000" opacity={1 - eyes} />
      </g>
    );
  }
  if (t < K.latch) return <MaaKarvat t={t} lift={prog(t, s('s6p3-maa-kaun').start, s('s6p3-maa-kaun').start + 0.8)} turn={prog(t, K.turn, K.turn + 0.7)} />;
  if (t < K.lift) return <KundiKhuli t={t} />;
  if (t < K.pov) return <LeanOver t={t} lean={prog(t, K.lift, K.lift + 1.1)} />;
  if (t < K.cheek) {
    // Out of the house: Amma's window passes overhead (3/4); the lane upside down; the other face at the edge.
    return <ArthiPOV2 t={t} p={prog(t, K.pov, K.cheek)} other={prog(t, K.pov + 2.5, K.pov + 4)} amma={prog(t, K.pov + 0.1, K.pov + 1.5)} fourGlow={0.6} />;
  }
  if (t < K.count) return <KafanCheekCrop t={t} z={ease(prog(t, K.hold, K.hold + 1.2))} />;
  if (t < K.turnHead) {
    // He counts: each covered head comes into the lamplight; the fourth corner empty… the chant thins… the dip: 4/4.
    const heads: [number, number, number] = [prog(t, K.ek, K.ek + 0.35), prog(t, K.doo, K.doo + 0.35), prog(t, K.teen, K.teen + 0.35)];
    const four = prog(t, K.dip + 0.35, K.dip + 0.9);
    const thin = prog(t, K.thin, K.thin + 1.6) * (1 - prog(t, K.dip, K.dip + 0.6));
    return <ArthiPOV2 t={t} p={1} other={1} heads={heads} fourGlow={1} four={four} dip={prog(t, K.dip, K.dip + 1.0)} thin={thin} />;
  }
  if (t < K.mod) return <FourthShoulderShade t={t} reveal={prog(t, K.reveal - 0.4, K.reveal + 0.5)} z={1 + prog(t, K.turnHead, K.mod) * 0.08} />;
  if (t < JS3) return <MandirMod t={t} tremble={prog(t, K.mod, K.mod + 0.9)} run={0} />;
  if (t < TUMBLE) return <MandirMod t={t} tremble={1} run={prog(t, JS3 - 0.05, JS3 + 0.25) * 0.35} />;
  if (t < TUMBLE + 0.5) return <FallPOV t={t} p={prog(t, JS3 + 0.2, TUMBLE + 0.5)} />;
  if (t < K.end) return <TirchaZameen t={t} straighten={prog(t, UPRIGHT, UPRIGHT + 0.7)} run={prog(t, UPRIGHT + 0.2, K.end)} />;
  return <TitleBg t={t} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.55, 0.55, 1], clamp));
  return d;
};

// The chant overhead on the bier sits under the narration, still right above him.
const segVol = (id: string, t: number) => {
  if (id === 's6p3-chant-a' || id === 's6p3-chant-b2') return interpolate(t, [s(id).start, s(id).start + 0.8], [0, 0.6], clamp) * (0.55 + 0.45 * duck(t));
  if (id === 's6p3-chant-paas') return 0.55 * (0.6 + 0.4 * duck(t));
  return 1;
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; bed?: boolean; shape?: (t: number) => number }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, bed, shape,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = vol;
    if (bed) v *= duck(tAbs);
    if (shape) v *= shape(tAbs);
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
const P2 = 'story6/voiceover/part2/fx/';
const P = 'story6/voiceover/part3/fx/';
export const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  const creaks = (from: number, until: number, gap: number, vol: number) =>
    Array.from({ length: Math.max(0, Math.floor((until - from) / gap)) }).map((_, i) => <Cue key={`cr${from}${i}`} src={`${F}creaky-wood.mp3`} at={from + i * gap} until={from + i * gap + 1.4} vol={vol} fadeOut={0.3} />);
  // The chant on the bier between the timeline takes: slower and thinner before 4/4, fuller after it, buried at JS3.
  const bierChant = (tt: number) => {
    const before = interpolate(tt, [K.count - 0.4, K.count + 0.4, K.thin, K.thin + 1.8], [0, 0.5, 0.45, 0.1], clamp);
    const after = interpolate(tt, [K.dip + 0.3, K.dip + 1.2, JS3, JS3 + 1.4], [0, 0.55, 0.5, 0], clamp);
    return Math.max(tt < K.dip + 0.3 ? before : 0, after) * (0.55 + 0.45 * duck(tt));
  };
  return (
    <>
      {tl.segments.map((g) => {
        const from = g.start;
        return (
          <Sequence key={g.id} from={Math.round(from * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
            <Html5Audio src={staticFile(g.file)} volume={(f: number) => segVol(g.id, from + f / fps)} />
          </Sequence>
        );
      })}
      {/* The score (Story 1 Part 1's recipe): a drone that climbs, an organ under the last act; pieces stop at every silence. */}
      <Score duck={duck}
        drone={[
          [K.dawn, K.crows, 0.1, 0.16], [JS1 + 1.2, K.lampOut, 0.14, 0.34], [K.bolt, s('s6p3-amma-yaad').start - 0.4, 0.12, 0.12],
          [JS2 + 1.0, K.lift, 0.2, 0.34], [K.pov, K.thin, 0.2, 0.4], [K.dip + 0.4, JS3 - 0.2, 0.36, 0.5],
        ]}
        organ={[[K.pov, K.thin, 0.12, 0.12], [K.dip + 0.4, JS3 - 0.2, 0.14, 0.14]]} />
      {/* Frame 0 (and the seam): the dark room, Maa's breathing, the wind at the door; the red line: a sting. */}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={K.title} vol={0.3} fadeOut={0.3} />
      <Cue bed src={`${H}sleep-breathing.mp3`} at={0} until={K.title} vol={0.14} fadeOut={0.3} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={0} until={K.title} vol={0.18} fadeOut={0.3} />
      <Cue src={`${H}single-heartbeat.mp3`} at={w('s6p3-recap', 'बुला')} vol={0.4} />
      <Cue bed src="sound/drones/drone-terror-ambience.mp3" at={0.2} until={K.title} vol={0.26} fadeIn={2} fadeOut={0.3} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.pop} vol={0.32} />
      <Cue src={`${I}sub-boom.wav`} at={K.pop} vol={0.35} />
      {/* Title. */}
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.42} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      <Cue src={`${P1}baans-charr.wav`} at={K.title + 0.1} vol={0.5} />
      {/* Pre-dawn: cold wind in the room, a far temple bell, a crow; his shoulder. */}
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.dawn} until={K.ghat} vol={0.12} fadeIn={0.5} fadeOut={0.5} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.dawn} until={K.ghat} vol={0.14} fadeIn={0.5} fadeOut={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={K.dawn + 0.3} until={K.dawn + 4} vol={0.06} fadeOut={1.5} />
      <Cue src={`${F}neck-creak.wav`} at={K.grip + 0.2} vol={0.3} />
      {/* The insert: the bier in the night lane, the fourth corner empty, the pole scraping. */}
      <Cue src="sound/ambience/scary-wind.mp3" at={K.insert} until={K.insertEnd} vol={0.22} fadeIn={0.2} fadeOut={0.3} />
      <Cue src={`${P1}baans-charr.wav`} at={K.insert + 0.05} vol={0.55} />
      <Cue src={`${F}soil-shift.wav`} at={K.insert} until={K.insertEnd} vol={0.2} fadeOut={0.3} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={w('s6p3-premise', 'उसे चौथा')} vol={0.26} />
      {/* Chutki, her bruise; Maa; the crows; Papa; his unblinking eye; the ring and the heartbeat. */}
      <Cue src={`${H}child-breath.wav`} at={K.insertEnd + 0.2} until={K.maa} vol={0.12} fadeIn={0.4} fadeOut={0.4} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={s('s6p3-chutki').end + 0.1} vol={0.3} />
      <Cue src={`${F}crow-caw.mp3`} at={K.crows + 0.3} vol={0.16} />
      <Cue src={`${F}wing-flaps.wav`} at={K.crows + 0.5} vol={0.22} />
      <Cue src={`${F}raven-call.mp3`} at={K.crows + 1.1} vol={0.18} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={K.crows} until={K.ghat} vol={0.16} fadeIn={0.8} fadeOut={0.6} />
      <Cue src={`${H}single-heartbeat.mp3`} at={K.eye + 0.2} vol={0.5} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.eye} until={K.ghat} vol={0.06} fadeIn={0.6} fadeOut={0.4} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.shoulder} until={K.ghat + 0.3} vol={0.3} fadeIn={0.3} fadeOut={0.4} />
      <Cue src={`${P1}baans-charr.wav`} at={s('s6p3-bataya').start + 1.6} vol={0.28} />
      {/* Manikarnika: fire, the river wind, far bells. JS1: the noise drops away… the "फट्" — 💥. */}
      <Cue bed src={`${F}dhuni-fire.wav`} at={K.ghat} until={K.pyre + 0.2} vol={0.34} loop fadeIn={0.5} fadeOut={0.3} />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.ghat} until={K.pyre} vol={0.14} fadeIn={0.5} fadeOut={0.4} />
      <Cue src={`${F}dogs-howling-chorus.mp3`} at={K.ghat + 0.8} until={K.pyre} vol={0.07} fadeOut={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={K.ghat + 1.5} until={K.pyre} vol={0.08} fadeOut={0.8} />
      <Cue src={`${F}dhuni-fire.wav`} at={K.pyre} until={JS1} vol={0.12} loop fadeIn={0.2} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.pyre + 0.2} until={JS1} vol={0.28} fadeIn={0.3} />
      <Cue src={`${F}bone-snap.wav`} at={JS1} vol={0.75} />
      <Cue src={`${F}wood-hit.mp3`} at={JS1 + 0.03} vol={0.55} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS1} until={JS1 + 2.0} vol={1} fadeOut={0.8} />
      <Cue src={`${I}sub-boom.wav`} at={JS1} vol={0.6} />
      <Cue src={`${H}tinnitus-ring.wav`} at={JS1 + 0.3} until={s('s6p3-murda').end} vol={0.2} fadeOut={1.2} />
      <Cue bed src={`${F}dhuni-fire.wav`} at={JS1 + 0.4} until={K.babu + 0.4} vol={0.3} loop fadeIn={0.6} fadeOut={0.6} />
      <Cue src={`${F}wood-tak.wav`} at={s('s6p3-murda').end - 0.2} vol={0.3} />
      {/* The munshi's kiosk: lantern, pen; the page; the rule; the lantern dies. */}
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.babu} until={K.lampOut + 0.6} vol={0.16} loop fadeIn={0.4} fadeOut={0.5} />
      <Cue src={`${F}dhuni-fire.wav`} at={K.babu} until={K.lampOut} vol={0.07} loop fadeIn={0.5} fadeOut={0.6} />
      <Cue src={`${F}pen-write.wav`} at={K.babu + 0.2} until={K.penStop} vol={0.22} fadeOut={0.1} />
      <Cue src={`${F}page-turn.wav`} at={K.register + 0.1} vol={0.4} />
      <Cue src={`${H}single-heartbeat.mp3`} at={K.strike} vol={0.55} />
      <Cue src={`${I}sub-boom.wav`} at={K.strike} vol={0.3} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.verdict} until={K.lampOut} vol={0.28} fadeIn={0.4} fadeOut={0.3} />
      <Cue src={`${R}flame-out-swoosh.mp3`} at={K.lampOut - 0.1} vol={0.5} />
      {/* Home: the kundi ("खट", the sound to remember); the phone starts recording; the room, Maa's breathing. */}
      <Cue src={`${F}old-door-lock.mp3`} at={K.bolt + 0.3} vol={0.45} />
      <Cue src="soundeffect/glitch/rec-beep.wav" at={K.phone + 0.5} vol={0.25} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={K.bolt} until={K.lift} vol={0.24} fadeIn={0.5} fadeOut={0.4} />
      <Cue bed src={`${H}sleep-breathing.mp3`} at={K.bolt + 0.5} until={K.lift} vol={0.11} fadeIn={0.8} fadeOut={0.4} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.bolt} until={K.shut} vol={0.07} loop fadeIn={0.4} fadeOut={0.2} />
      <Cue src="sound/ambience/soft-wind-interior.mp3" at={K.slump} until={K.shut} vol={0.08} fadeIn={0.5} fadeOut={0.2} />
      {/* Amma's rule as a memory: the only music in the part, cut dead when his eyes close. */}
      <Cue src={`${P}tanpura-yaad.wav`} at={s('s6p3-amma-yaad').start - 0.4} until={K.shut} vol={0.3} fadeIn={0.6} />
      {/* The far chant (timeline), cut mid-word; 2.2 s of heartbeat; the chant at the door (timeline); the kundi from inside. */}
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.heart} until={K.door + 0.1} vol={0.55} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.kundi} vol={0.55} />
      <Cue src={`${F}creaky-door-open.mp3`} at={K.creak} until={K.creak + 0.9} vol={0.3} fadeOut={0.3} />
      <Cue src="sound/ambience/scary-wind.mp3" at={K.creak + 0.2} until={K.maaK} vol={0.14} fadeIn={0.6} fadeOut={0.4} />
      {/* JS2 💥: the "राम—" (timeline) — the grip — the slow drag over the boards. */}
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS2} until={JS2 + 1.6} vol={1} fadeOut={0.6} />
      <Cue src={`${P1}hit-low.wav`} at={JS2} vol={0.8} />
      <Cue src={`${I}sub-boom.wav`} at={JS2} vol={0.6} />
      <Cue src={`${H}tinnitus-ring.wav`} at={JS2 + 0.25} until={s('s6p3-ghaseet').start + 1.5} vol={0.18} fadeOut={1.0} />
      <Cue src={`${F}razai-drag.wav`} at={JS2 + 0.5} until={K.maaK} vol={0.32} loop fadeIn={0.3} fadeOut={0.3} />
      <Cue src={`${F}soil-shift.wav`} at={JS2 + 0.6} until={K.maaK} vol={0.22} loop fadeIn={0.3} fadeOut={0.3} />
      <Cue src={`${H}fast-heartbeat.mp3`} at={JS2 + 0.8} until={K.lift} vol={0.26} fadeIn={0.4} fadeOut={0.4} />
      {/* Maa turns over: the quilt. The latch hanging open. */}
      <Cue src={`${F}razai-drag.wav`} at={K.turn} until={K.turn + 0.9} vol={0.35} fadeOut={0.3} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.latch + 0.2} vol={0.3} />
      {/* They lift him; the bier: the bamboo creaking under him, wind down the lane, the chant (timeline + beds). */}
      <Cue src={`${R}horror-swish.mp3`} at={K.lift} vol={0.35} />
      {creaks(K.pov, JS3, 1.4, 0.22)}
      <Cue src="sound/drones/deep-cinematic-wind-hum.mp3" at={K.pov} until={JS3} vol={0.2} fadeIn={0.8} fadeOut={0.3} />
      <Cue src={`${P}s6p3-chant-a.wav`} at={K.count - 0.4} until={K.dip + 0.4} vol={1} loop shape={bierChant} />
      <Cue src={`${P}s6p3-chant-a.wav`} at={K.dip + 0.3} until={JS3 + 1.5} vol={1} loop shape={bierChant} />
      <Cue src={`${P}s6p3-chant-b2.wav`} at={K.dip + 0.5} until={JS3 + 1.5} vol={0.8} loop shape={bierChant} />
      {/* 👁️ The cold cheek: a sub-hit, frost, one heartbeat on the hold. */}
      <Cue src={`${I}sub-boom.wav`} at={K.cheek + 0.3} vol={0.55} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.cheek} until={K.count} vol={0.06} fadeIn={0.5} fadeOut={0.3} />
      <Cue src={`${F}frost-crackle.wav`} at={K.hold} until={K.hold + 2} vol={0.2} fadeOut={0.5} />
      <Cue src={`${H}single-heartbeat.mp3`} at={K.hold + 0.3} vol={0.55} />
      {/* The count: a soft tick as each head comes into the light; the thinning: only the heartbeat. */}
      <Cue src={`${F}wood-tak.wav`} at={K.ek} vol={0.25} />
      <Cue src={`${F}wood-tak.wav`} at={K.doo} vol={0.25} />
      <Cue src={`${F}wood-tak.wav`} at={K.teen} vol={0.25} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.thin} until={K.dip + 0.4} vol={0.5} fadeIn={0.2} />
      {/* 4/4: the fourth corner taken (a heavy creak), the boy's sobbing under the chant. */}
      <Cue src={`${F}creaky-wood.mp3`} at={K.dip + 0.2} until={K.dip + 1.6} vol={0.65} fadeOut={0.3} />
      <Cue src={`${I}sub-boom.wav`} at={K.dip + 0.6} vol={0.4} />
      <Cue src={`${H}sobbing-in-fear.mp3`} at={K.dip + 0.8} until={JS3} vol={0.16} fadeIn={0.6} />
      <Cue bed src="sound/drones/deep-cinematic-wind-hum.mp3" at={K.turnHead} until={JS3} vol={0.22} fadeIn={1.0} />
      {/* The bend: the shrine's bell, his heart; JS3 💥 the pole drops; the tumble; the ground; the ringing. */}
      <Cue src={`${F}temple-bell.wav`} at={K.mod + 0.3} until={K.mod + 3} vol={0.18} fadeOut={1} />
      <Cue src={`${H}fast-heartbeat.mp3`} at={K.mod} until={JS3} vol={0.35} fadeIn={0.3} />
      <Cue src={`${H}sobbing-in-fear.mp3`} at={K.mod} until={JS3} vol={0.28} fadeIn={0.3} />
      <Cue src={`${R}horror-swish.mp3`} at={JS3 - 0.15} vol={0.45} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS3} until={JS3 + 2.0} vol={1} fadeOut={0.8} />
      <Cue src={`${P2}lakdi-kadak.wav`} at={JS3} vol={0.95} />
      <Cue src={`${I}sub-boom.wav`} at={JS3} vol={0.7} />
      <Cue src={`${P2}dhapp.wav`} at={TUMBLE - 0.05} vol={0.9} />
      <Cue src={`${F}wood-hit.mp3`} at={TUMBLE} vol={0.6} />
      <Cue src={`${H}tinnitus-ring.wav`} at={TUMBLE} until={UPRIGHT + 0.8} vol={0.32} fadeOut={0.8} />
      {/* Upright: the boy's bare feet running away up the lane, fading; the lane's wind. */}
      <Cue src={`${F}walking-on-stones.mp3`} at={UPRIGHT + 0.2} until={K.end + 0.3} vol={0.4} fadeOut={1.4} />
      <Cue src="sound/ambience/scary-wind.mp3" at={UPRIGHT} until={K.end + 0.5} vol={0.14} fadeIn={0.5} fadeOut={0.6} />
      {/* End card, then the seam: frame 0's room, Maa's breathing, the wind. */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.end + 0.2} until={END - LOOP} vol={0.08} loop fadeIn={0.8} fadeOut={0.3} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={END - LOOP - 0.3} until={END} vol={0.3} fadeIn={0.4} />
      <Cue src={`${H}sleep-breathing.mp3`} at={END - LOOP - 0.3} until={END} vol={0.14} fadeIn={0.4} />
      <Cue src="sound/ambience/soft-wind-interior.mp3" at={END - LOOP - 0.3} until={END} vol={0.18} fadeIn={0.4} />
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

// The counter: "कंधे n/4" with four dots (n taken). hot makes the empty fourth glow; full = 4/4, red and steady.
const KandhePill: React.FC<{ opacity: number; n: number; hot: number; t: number; top?: number; size?: number }> = ({ opacity, n, hot, t, top = 290, size = 52 }) => {
  const full = n >= 4;
  return (
    <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '6px 28px', borderRadius: 14, border: `4px solid ${RED}`, background: full ? 'rgba(120,10,16,0.7)' : 'rgba(5,7,12,0.66)', textShadow: full ? redGlow : OUTLINE, letterSpacing: 1 }}>
        <span>कंधे <span style={{ color: full ? '#ff3b3b' : '#fff' }}>{n}</span>/4</span>
        <span style={{ display: 'flex', gap: 8 }}>
          {[0, 1, 2].map((k) => <span key={k} style={{ width: 22, height: 22, borderRadius: 11, boxSizing: 'border-box', background: k < n ? '#e9e5d8' : 'transparent', border: k < n ? 'none' : '3px solid #8a8a8a' }} />)}
          <span style={{ width: 22, height: 22, borderRadius: 11, border: `3px solid ${RED}`, boxSizing: 'border-box', background: full ? '#ff3030' : `rgba(255,32,32,${0.2 + 0.5 * hot * (0.6 + 0.4 * Math.sin(t * 6))})`, boxShadow: `0 0 ${10 + 18 * (full ? 1 : hot)}px rgba(255,40,40,${0.4 + 0.5 * (full ? 1 : hot)})` }} />
        </span>
      </div>
    </div>
  );
};

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // Frame 0 (and the loop seam, without the red line so the seam matches frame 0): this part's hook, big.
  const q = t < K.end ? interpolate(t, [K.title - 0.2, K.title], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
  if (q > 0) {
    const red = t < K.end ? interpolate(t, [K.pop - 0.05, K.pop + 0.12], [0, 1], clamp) : 0;
    els.push(
      <div key="hp" style={{ ...text(32, '#cfd8e6'), top: 345, opacity: q * 0.8 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
      <div key="q1" style={{ ...text(96, '#f4f4f4', FONT.title), top: 420, opacity: q }}>आज रात…<br />पैर चादर के अंदर रखना</div>,
    );
    if (red > 0) els.push(
      <div key="q2" style={{ ...text(78, RED, FONT.title), top: 690, opacity: q * red, textShadow: redGlow, transform: `scale(${1.2 - 0.2 * red})` }}>पैर दरवाज़े की तरफ़ हों…<br />तो वो खींच लेते हैं।</div>,
    );
  }
  // Title: ≤ 1.6 s with the night and the part's starting count (rule 7).
  if (t >= K.title && t < K.dawn) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.2], [0, 1], clamp) * interpolate(t, [K.dawn - 0.15, K.dawn], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(190, '#f4f4f4', FONT.title), top: 460, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>चौथा कंधा</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 740, opacity: a(0.12), textShadow: redGlow }}>PART 3</div>,
      <Pill key="t4" label="🔴 रात 3/5" opacity={a(0.24)} top={840} red size={50} />,
      <KandhePill key="t5" t={t} n={3} opacity={a(0.36)} hot={0.6} top={950} size={50} />,
    );
  }
  // The insert: the bier on three shoulders.
  const k1 = fade(t, K.insert, K.insertEnd, 0.2);
  if (k1 > 0) els.push(<KandhePill key="k1" t={t} n={3} opacity={k1} hot={1} />);
  // The register: the same count, like a clock.
  const k2 = fade(t, s('s6p3-babu1').start + 0.3, s('s6p3-babu1').end + 0.8, 0.25);
  if (k2 > 0) els.push(<KandhePill key="k2" t={t} n={3} opacity={k2 * 0.95} hot={0.8} size={46} />);
  // The night clock while he fights sleep.
  const n1 = fade(t, K.phone + 0.1, s('s6p3-neend').end, 0.3);
  if (n1 > 0) els.push(<Pill key="n1" label="🔴 रात 3/5" opacity={n1 * 0.9} top={290} red size={44} />);
  // Out of the house on the bier (Amma's window): 3/4.
  const k3 = fade(t, K.pov + 0.2, K.cheek, 0.25);
  if (k3 > 0) els.push(<KandhePill key="k3" t={t} n={3} opacity={k3 * 0.9} hot={0.7} />);
  // The count: 1/4, 2/4, 3/4 (the empty fourth glowing) … 4/4, red and steady … and 3/4 again at the bend.
  if (t >= K.ek - 0.1 && t < K.mod) {
    const n = t >= K.dip + 0.6 ? 4 : t >= K.teen ? 3 : t >= K.doo ? 2 : 1;
    const op = interpolate(t, [K.ek - 0.1, K.ek + 0.1], [0, 1], clamp) * (1 - prog(t, K.mod - 0.3, K.mod));
    const pop = n === 4 ? 1 + 0.25 * (1 - prog(t, K.dip + 0.6, K.dip + 0.95)) : 1;
    els.push(<div key="k4" style={{ transform: `scale(${pop})`, transformOrigin: '540px 330px', position: 'absolute', inset: 0 }}><KandhePill t={t} n={n} opacity={op} hot={n === 3 ? 1 : 0.5} size={n === 4 ? 58 : 52} /></div>);
  }
  const k5 = fade(t, JS3 + 0.05, s('s6p3-bhaaga').end, 0.15);
  if (k5 > 0) els.push(<KandhePill key="k5" t={t} n={3} opacity={k5} hot={1} />);
  // End card (rule 13): the comment question (written), the night, the PART 4 teaser, the handle, FOLLOW.
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(60, '#f4f4f4', FONT.title), top: 320, opacity: a(0.1) }}>अगर अर्थी पर मैं था…</div>,
      <div key="e1" style={{ ...text(74, RED, FONT.title), top: 405, opacity: a(0.4), textShadow: redGlow }}>तो भागने वाला कौन था?</div>,
      <div key="e2" style={{ ...text(44, '#cfd8e6'), top: 525, opacity: a(0.8) }}>कमेंट करो 👇</div>,
      <Pill key="e3" label="🔴 रात 3/5" opacity={a(1.1)} top={625} red size={52} />,
      <div key="nx" style={{ position: 'absolute', top: 775, left: 60, width: 960, opacity: a(1.5) }}>
        <div style={{ ...text(100, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 4 में…</div>
        <div style={{ ...text(76, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 6 }}>कुंडी अंदर से<br />किसने खोली?</div>
      </div>,
      <div key="e4" style={{ ...text(60), top: 1160, opacity: a(2.1) }}>@hauntedtoons.horror</div>,
      <div key="e5" style={{ position: 'absolute', top: 1260, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.4) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 48, color: '#fff', padding: '10px 36px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>FOLLOW करो · ताकि PART 4 मिस न हो</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// Grades: everything pre-dawn stays blue and dark (rules 5/12); the crows' dusk sky becomes pre-dawn blue; Maa's
// close-up and the cold cheek held down for the luma limit.
export const grade = (t: number) => {
  if (t >= K.crows && t < K.papa) return 'hue-rotate(185deg) saturate(0.5) brightness(0.72)';
  if (t >= K.register && t < K.verdict) return 'brightness(0.6) saturate(0.85)';
  if (t >= K.papa && t < K.eye) return 'brightness(0.8) saturate(0.6)';
  if (t >= K.eye && t < K.shoulder) return 'saturate(0.45)';
  return 'none';
};

// ---------- Composition ----------

// silent: picture only (the YouTube cut's blurred side fill draws a second, muted copy).
export const S6Part3: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const inW = (a: number, b: number) => t >= a && t < b;
  const shake = inW(JS1 - 0.04, JS1 + 0.35) ? 26
    : inW(JS2, JS2 + 0.35) ? 30
      : inW(JS3, TUMBLE + 0.3) ? 34
        : inW(K.mod, JS3) ? 8
          : inW(JS2 + 0.35, K.maaK) ? 4
            : inW(K.pov, JS3) ? 3
              : 2.5;
  const quiet = inW(K.pyre, JS1 - 0.04) || inW(K.thin, K.dip) || inW(K.open, JS2); // held breath: the camera stops too
  const capsOff = inW(K.title, K.dawn) || inW(JS1 - 0.1, JS1 + 0.6) || inW(JS2 - 0.05, JS2 + 0.5) || inW(JS3 - 0.1, UPRIGHT) || t >= K.end;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={quiet ? 0.6 : shake}>
          <AbsoluteFill style={{ filter: grade(t) }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.pop} color="#ff2020" peak={0.2} dur={0.3} />
      <ColorFlash t={t} at={JS1} color="#ffd0a0" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={JS2} color="#eef3ff" peak={0.35} dur={0.2} />
      <ColorFlash t={t} at={JS3} color="#ff2020" peak={0.45} dur={0.2} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {!capsOff ? <Captions t={t} tl={tl} hidden={['s6p3-hook2']} top={1540} /> : null}
      {silent ? null : <SoundDesign />}
    </AbsoluteFill>
  );
};
