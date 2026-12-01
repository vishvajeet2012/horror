// BEGUNKODOR STATION — Real Haunted Places Video 1 (Full ~10m43s YouTube 1920x1080 Horror Film)
// Full scene-by-scene & beat-by-beat visual + SFX sync:
// Every script beat wired cleanly to dedicated animations (1998 cab assistant + track figure vanish,
// 11:15 PM departing train, sequential torch footprints + fence, ledger page flip + door lock + ticking clock -> 11:47,
// 5-claw JS2 shutter rip, lever pull + glass wipe + backward arching spine glide + hair under door JS3,
// 5:30 AM dawn fainted Bhola + boycott lock + 2009 repaint, wireless static LEDs + mist + cab sparks + 4-leg drop JS5 + 11:44 switch-off).
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/RP1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { FONT } from '../lib/fonts';
import { ChannelName, END_COL, InstaLine, OUTLINE, SubscribeButton, YtBrand, YtCaptions, ytText } from '../lib/yt';
import { ChannelIntro, INTRO_SECONDS } from '../yt/ChannelIntro';
import {
  BegunkodorPlatform16x9,
  DieselCab16x9,
  MasterOffice16x9,
  PlatformStandoffClimax16x9,
  PuruliaRailMap16x9,
  SignalCabin16x9,
  TeaStall16x9,
} from '../lib/rp-v1';

const typedData = tlData as TimelineData;
export const tl = makeTimeline(typedData);
const s = tl.seg;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / Math.max(0.01, b - a)));
const RED = '#d0202a';
const redGlow = `0 0 28px rgba(255,40,40,0.65), ${OUTLINE}`;

const STING = 6.75;
const END_HOLD = 15.0;
export const RP1_TOTAL_FRAMES = Math.ceil((tl.duration + STING + END_HOLD) * 30);

export const K = {
  hook: s('rp1-hook').start,
  hookEnd: s('rp1-hook').end,
  pop: Math.max(0.2, s('rp1-hook').end - 2.6),
  intro: s('rp1-hook').end + 0.19,
  title: s('rp1-hook').end + 0.19 + INTRO_SECONDS,
  map: s('rp1-map1').start - 0.3,
  mapLock: s('rp1-map3').start,
  cab: s('rp1-cab1').start - 0.3,
  sharma3: s('rp1-sharma3').start - 0.2,
  sharma4: s('rp1-sharma4').start - 0.2,
  js1: s('rp1-js1-react').start - 1.75,
  tea: s('rp1-tea1').start - 0.3,
  hist: s('rp1-hist1').start - 0.3,
  trainLeave: s('rp1-hist3').start - 0.2,
  footprints: s('rp1-bh2').start - 0.2,
  office: s('rp1-log1').start - 0.3,
  doorLock: s('rp1-st3').start - 0.2,
  clock1147: s('rp1-log3').start - 0.4,
  bellFirst: s('rp1-log3').end - 1.2,
  js2: s('rp1-js2-react').start - 1.85,
  cabin: s('rp1-lev1').start - 0.3,
  leverPull: s('rp1-bh4').start + 0.8,
  figure: s('rp1-lev2').start - 0.2,
  glide: s('rp1-lev3').start - 0.2,
  js3: s('rp1-js3-react').start - 1.8,
  boycott: s('rp1-boycott1').start - 0.3,
  boycottLock: s('rp1-boycott2').start - 0.2,
  repaint2009: s('rp1-boycott4').start - 0.2,
  run2009: s('rp1-run1').start - 0.3,
  radioErr: s('rp1-run2').start + 1.8,
  signalDrop: s('rp1-run2b').start + 5.2,
  ghost: s('rp1-ghost1').start - 0.1,
  js4: s('rp1-js4-react').start - 1.85,
  climax: s('rp1-clim1').start - 0.3,
  climPlate: s('rp1-clim2').start - 0.2,
  standoff: s('rp1-clim3').start - 0.2,
  js5: s('rp1-js5-react').start - 1.8,
  retreat: s('rp1-clim4').start - 0.2,
  outro: s('rp1-outro1').start - 0.3,
  outroDark: s('rp1-outro2').start - 0.2,
  sting: tl.duration,
  stingHand: tl.duration + 1.6,
  stingHit: tl.duration + 4.4,
  endCard: tl.duration + STING,
  total: tl.duration + STING + END_HOLD,
};

const CHAPTERS: Array<[number, string]> = [
  [K.map + 0.5, 'GOOGLE MAPS · PURULIA, WEST BENGAL'],
  [K.cab + 0.5, 'CHAPTER 1 · 1998 LOCO CAB WARNING'],
  [K.tea + 0.5, 'CHAPTER 2 · KOTSHILA ARCHIVES'],
  [K.hist + 0.5, 'CHAPTER 3 · OCTOBER 1967 SHIFT'],
  [K.office + 0.5, 'CHAPTER 4 · THE 11:47 PM LEDGER'],
  [K.cabin + 0.5, 'CHAPTER 5 · SIGNAL BOX #1'],
  [K.boycott + 0.5, 'CHAPTER 6 · 42 YEARS ABANDONED (1967–2009)'],
  [K.run2009 + 0.5, 'CHAPTER 7 · DECEMBER 2009 NIGHT RUN'],
  [K.climax + 0.5, 'CHAPTER 8 · PLATFORM STANDOFF'],
  [K.outro + 0.5, 'TODAY · KOTSHILA–MURI LINE RULE'],
];

// ---------- Spatial Audio Engine ----------

const duck = (t: number) => {
  for (const seg of tl.segments) {
    if (seg.overlay || !seg.captions?.length) continue;
    if (t >= seg.start - 0.05 && t <= seg.end + 0.08) return 0.42;
  }
  return 1;
};

const isHit = (src: string) =>
  /impacts\/|scream|shriek|door-bang|bus-brake|power-cut|knocking|earth-thud|glass-crack|temple-bell|nail-scratch|giant-monster-footstep|train-horn|door-key-lock|old-door-lock|laptop-click/.test(
    src,
  );
const isBed = (src: string) =>
  /^sound\/(ambience|drones|music)\/|-loop|clock-tick-tock|toy-train-run|toy-train-tunnel/.test(src);

const BED_GAIN = 1.08;
const SCARE_TIMES = [K.js1, K.js2, K.js3, K.js4, K.js5, K.stingHit];
const scareDip = (t: number) => {
  let d = 1;
  for (const at of SCARE_TIMES) {
    d = Math.min(d, interpolate(t, [at - 2.3, at - 1.6, at - 0.02, at + 0.6], [1, 0.22, 0.22, 1], clamp));
  }
  return d;
};

const Cue: React.FC<{
  src: string;
  at: number;
  until?: number;
  vol: number;
  fadeIn?: number;
  fadeOut?: number;
  loop?: boolean;
}> = ({ src, at, until, vol, fadeIn = 0.05, fadeOut = 0.25, loop }) => {
  const from = Math.max(0, Math.round(at * 30));
  const dur = until ? Math.max(1, Math.round((until - at) * 30)) : undefined;
  const hit = isHit(src);
  const bed = isBed(src);
  return (
    <Sequence from={from} durationInFrames={dur}>
      <Html5Audio
        src={staticFile(src)}
        loop={loop}
        volume={(f) => {
          const lt = f / 30;
          const tAbs = at + lt;
          const total = dur ? dur / 30 : 99;
          const fi = fadeIn > 0 ? Math.min(1, lt / fadeIn) : 1;
          const fo = fadeOut > 0 && until ? Math.min(1, (total - lt) / fadeOut) : 1;
          const gain = bed ? BED_GAIN * scareDip(tAbs) : 1;
          const dk = hit ? 1 : duck(tAbs);
          return Math.min(1, vol * gain * fi * fo * dk);
        }}
      />
    </Sequence>
  );
};

// ---------- Visual Shot Router (Every chapter & beat animated, zero skipped moments) ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.intro) {
    return <DieselCab16x9 t={t} speedKmh={78} signalGreen={t >= K.pop ? 1 : 0} />;
  }
  if (t < K.title) return null;
  if (t < K.map) return <rect width={1920} height={1080} fill="#090c14" />;
  if (t < K.cab) {
    return <PuruliaRailMap16x9 t={t} zoomProg={prog(t, K.map, K.cab)} locked1967={t >= K.mapLock ? 1 : 0} />;
  }
  if (t < K.tea) {
    const fl = t >= K.sharma3 && t < K.tea ? prog(t, K.js1 - 0.8, K.js1 + 0.5) : 0;
    const fig = t >= K.sharma3 && t < K.js1 ? prog(t, K.sharma3 + 2.0, K.js1 - 0.3) : 0;
    const lean = t >= K.sharma3 && t < K.js1 ? prog(t, K.sharma3, K.sharma3 + 3.0) : 0;
    const thump = t >= K.js1 ? prog(t, K.js1, K.tea) : 0;
    return (
      <DieselCab16x9
        t={t}
        speedKmh={82}
        headlightFlicker={fl}
        sharmaTrackFig={fig}
        assistantLean={lean}
        handThump={thump}
      />
    );
  }
  if (t < K.hist) {
    return <TeaStall16x9 t={t} />;
  }
  if (t < K.trainLeave) {
    return <BegunkodorPlatform16x9 t={t} mode="dusk67" />;
  }
  if (t < K.footprints) {
    return <BegunkodorPlatform16x9 t={t} mode="trainLeave" progress={prog(t, K.trainLeave, K.footprints)} />;
  }
  if (t < K.office) {
    return <BegunkodorPlatform16x9 t={t} mode="footprints" progress={prog(t, K.footprints, K.office)} />;
  }
  if (t < K.doorLock) {
    return <MasterOffice16x9 t={t} viewMode="desk" pageRead={prog(t, K.office, K.office + 3.0)} />;
  }
  if (t < K.clock1147) {
    return <MasterOffice16x9 t={t} viewMode="doorLock" lockTurn={prog(t, K.doorLock, K.clock1147)} />;
  }
  if (t < K.js2) {
    return <MasterOffice16x9 t={t} viewMode="clock1147" clockTick={prog(t, K.clock1147, K.bellFirst)} />;
  }
  if (t < K.cabin) {
    return (
      <MasterOffice16x9
        t={t}
        viewMode="shutter-js2"
        clockTick={1}
        shutterRun={prog(t, K.js2 - 0.3, K.js2 + 1.6)}
      />
    );
  }
  if (t < K.boycott) {
    const lv = t >= K.leverPull ? prog(t, K.leverPull, K.leverPull + 2.2) : 0;
    const wp = t >= K.figure ? prog(t, K.figure, K.figure + 2.2) : 0.2;
    const g = t >= K.figure ? prog(t, K.glide, K.js3 + 0.4) : 0;
    const sh = t >= K.js3 ? prog(t, K.js3, K.boycott) : 0;
    return <SignalCabin16x9 t={t} leverPull={lv} wipeGlass={wp} glideProg={g} doorShake={sh} />;
  }
  if (t < K.boycottLock) {
    return <BegunkodorPlatform16x9 t={t} mode="dawnFaint" progress={prog(t, K.boycott, K.boycottLock)} />;
  }
  if (t < K.repaint2009) {
    return <BegunkodorPlatform16x9 t={t} mode="boycott" progress={prog(t, K.boycottLock, K.repaint2009)} />;
  }
  if (t < K.run2009) {
    return <BegunkodorPlatform16x9 t={t} mode="repaint2009" progress={prog(t, K.repaint2009, K.run2009)} />;
  }
  if (t < K.climax) {
    const rStat = t >= K.radioErr && t < K.signalDrop + 2 ? 1 : 0;
    const sig = t >= K.signalDrop ? 1 : 0;
    const st = t >= K.ghost ? prog(t, K.ghost, K.climax) : 0;
    const lg = t >= K.js4 - 0.55 ? prog(t, K.js4 - 0.55, K.js4 + 0.9) : 0;
    return (
      <DieselCab16x9
        t={t}
        speedKmh={68}
        signalGreen={sig}
        radioStatic={rStat}
        fogOpacity={0.75}
        showStationPass={st}
        cabWindowLunge={lg}
      />
    );
  }
  if (t < K.climPlate) {
    const sp = 68 - prog(t, K.climax, K.climPlate) * 52;
    return <DieselCab16x9 t={t} speedKmh={sp} signalGreen={1} fogOpacity={0.5} brakeSparks={1} />;
  }
  if (t < K.retreat) {
    const ch = t >= K.standoff ? prog(t, K.standoff, K.retreat) : 0;
    const drop = t >= K.js5 - 0.2 ? prog(t, K.js5 - 0.2, K.retreat) : 0;
    return <PlatformStandoffClimax16x9 t={t} mode="standoff" shadowChase={ch} dropChase={drop} />;
  }
  if (t < K.outro) {
    return <PlatformStandoffClimax16x9 t={t} mode="retreat" />;
  }
  if (t < K.outroDark) {
    return <PlatformStandoffClimax16x9 t={t} mode="daylight" />;
  }
  if (t < K.sting) {
    const sw = t >= K.outroDark + 4.2 ? 1 : 0;
    return <DieselCab16x9 t={t} speedKmh={76} cabInteriorDark={sw} fogOpacity={0.35} />;
  }
  if (t < K.endCard) {
    return <PlatformStandoffClimax16x9 t={t} mode="sting" stingPrint={prog(t, K.stingHand, K.endCard)} />;
  }
  return <PlatformStandoffClimax16x9 t={t} mode="retreat" />;
};

// ---------- Complete Curated Spatial SFX Mix (`sound/` + `soundeffect/`) ----------

const SoundDesign: React.FC = () => {
  const F = 'soundeffect/foley/';
  const H = 'soundeffect/human/';
  const I = 'soundeffect/impacts/';
  const G = 'soundeffect/glitch/';
  const R = 'soundeffect/risers/';

  return (
    <>
      {typedData.segments.map((seg) => (
        <Sequence key={seg.id} from={Math.max(0, Math.round(seg.start * 30))}>
          <Html5Audio src={staticFile(seg.file)} volume={1} />
        </Sequence>
      ))}

      {/* Anti-zero continuous room bed */}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={K.total} vol={0.14} loop />

      {/* Cold Open + Title */}
      <Cue src={`${F}toy-train-run.wav`} at={0} until={K.intro} vol={0.28} loop fadeOut={0.25} />
      <Cue src={`${F}train-horn-hills.wav`} at={1.2} vol={0.48} />
      <Cue src={`${F}steel-clink.wav`} at={K.pop} vol={0.62} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.title} until={K.map} vol={0.26} fadeIn={0.4} fadeOut={0.6} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.62} />

      {/* Act 1: Map UI Click, 1967 Lockout Padlock & Passing Express */}
      <Cue src="sound/ambience/scary-wind.mp3" at={K.map} until={K.cab} vol={0.16} loop fadeIn={0.6} fadeOut={0.5} />
      <Cue src="sound/music/fragments-of-bangkok.mp3" at={K.map} until={K.cab} vol={0.22} loop fadeIn={0.8} fadeOut={0.6} />
      <Cue src={`${F}laptop-click.wav`} at={K.map + 0.5} vol={0.58} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.mapLock + 3.2} vol={0.68} />
      <Cue src={`${F}train-horn-hills.wav`} at={s('rp1-map4').start + 0.8} vol={0.42} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={s('rp1-map5').start} vol={0.52} />

      {/* Act 2: Diesel Cab, Sharma Full Notch Click, 1998 Vanish -> JS1 Windshield Hand Slap */}
      <Cue src="sound/drones/low-drone-engine-hum.mp3" at={K.cab} until={K.tea} vol={0.18} loop fadeIn={0.6} fadeOut={0.5} />
      <Cue src="sound/music/xanthos-drone.mp3" at={K.cab} until={K.tea} vol={0.22} loop fadeIn={0.8} fadeOut={0.5} />
      <Cue src={`${F}toy-train-run.wav`} at={K.cab} until={K.tea} vol={0.22} loop fadeOut={0.4} />
      <Cue src={`${F}steel-clink.wav`} at={s('rp1-sharma1').end - 2.0} vol={0.68} />
      <Cue src={`${F}train-horn-hills.wav`} at={K.sharma4 + 0.2} vol={0.58} />
      <Cue src={`${R}reverse-riser.wav`} at={K.js1 - 1.4} vol={0.55} />
      <Cue src={`${I}door-bang.wav`} at={K.js1} vol={1.0} />
      <Cue src={`${G}glass-crack.wav`} at={K.js1 + 0.04} vol={0.88} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1 + 0.02} until={K.js1 + 1.5} vol={1.0} fadeOut={0.45} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={1.0} />

      {/* Act 3: Tea Stall -> 1967 Dusk Platform -> 11:15 PM Train Departure -> Sequential Footprints */}
      <Cue src={`${F}glass-slide.wav`} at={K.tea + 1.2} vol={0.58} />
      <Cue src={`${F}old-door-lock.mp3`} at={s('rp1-tea2').start + 4.5} vol={0.55} />
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={K.hist} until={K.trainLeave + 5.2} vol={0.18} loop fadeIn={0.5} fadeOut={0.5} />
      <Cue src="sound/music/piano-horror.mp3" at={K.tea} until={K.office} vol={0.22} loop fadeIn={0.6} fadeOut={0.6} />
      <Cue src={`${F}train-horn-hills.wav`} at={K.trainLeave + 0.5} vol={0.64} />
      <Cue src={`${F}toy-train-run.wav`} at={K.trainLeave} until={K.footprints} vol={0.34} fadeOut={1.2} />
      <Cue src={`${F}footsteps-deep-mud.mp3`} at={K.footprints} until={K.office - 0.5} vol={0.56} loop fadeOut={0.4} />

      {/* Act 4: Ledger Page Flip, Writing, Brass Door Bolt, Ticking 11:47, Brass Bell & 5-Claw JS2 */}
      <Cue src="sound/ambience/soft-wind-interior.mp3" at={K.office} until={K.cabin} vol={0.18} loop fadeIn={0.6} fadeOut={0.5} />
      <Cue src="sound/music/tapis-score.mp3" at={K.office} until={K.cabin} vol={0.22} loop fadeIn={0.6} fadeOut={0.5} />
      <Cue src={`${F}wooden-floorboard-creak.mp3`} at={K.office + 0.4} vol={0.48} />
      <Cue src={`${F}page-turn.wav`} at={K.office + 1.6} vol={0.72} />
      <Cue src={`${F}pen-write.wav`} at={s('rp1-log2').start + 0.8} vol={0.54} />
      <Cue src={`${F}steel-clink.wav`} at={K.doorLock + 0.65} vol={0.68} />
      <Cue src={`${F}door-key-lock.mp3`} at={K.doorLock + 2.2} vol={0.75} />
      <Cue src={`${F}clock-tick-tock.mp3`} at={K.clock1147 - 1.0} until={K.js2 - 1.6} vol={0.28} loop fadeOut={0.3} />
      <Cue src={`${F}temple-bell.wav`} at={K.bellFirst} vol={0.88} />
      <Cue src={`${R}horror-swish.mp3`} at={K.js2 - 1.0} vol={0.55} />
      <Cue src={`${F}temple-bell.wav`} at={K.js2 - 0.3} vol={0.96} />
      <Cue src={`${F}nail-scratch.wav`} at={K.js2} until={K.js2 + 2.5} vol={0.96} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} until={K.js2 + 1.5} vol={1.0} fadeOut={0.4} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={1.0} />

      {/* Act 5: Signal Cabin Lever Pull, Glass Wipe, Distant Forest Wolf/Owl, Barefoot Rush -> JS3 & Boycott */}
      <Cue src="sound/ambience/scary-woods-night.mp3" at={K.cabin} until={K.run2009} vol={0.18} loop fadeIn={0.6} fadeOut={0.5} />
      <Cue src="sound/music/selpan-drone.mp3" at={K.cabin} until={K.run2009} vol={0.22} loop fadeIn={0.8} fadeOut={0.5} />
      <Cue src={`${F}owl-in-forest.mp3`} at={K.cabin + 2.0} vol={0.42} />
      <Cue src={`${F}steel-clink.wav`} at={K.leverPull} vol={0.82} />
      <Cue src={`${F}glass-slide.wav`} at={K.figure} vol={0.45} />
      <Cue src={`${F}barefoot-steps.wav`} at={K.glide} until={K.js3 - 1.6} vol={0.58} loop fadeOut={0.25} />
      <Cue src={`${R}terror-sweep.mp3`} at={K.js3 - 0.9} until={K.js3} vol={0.34} fadeOut={0.05} />
      <Cue src={`${I}door-bang.wav`} at={K.js3} vol={1.0} />
      <Cue src={`${H}creature-scream.mp3`} at={K.js3 + 0.04} until={K.js3 + 1.8} vol={0.9} fadeOut={0.4} />
      <Cue src={`${H}chudail-hansi.mp3`} at={K.js3 + 0.35} until={K.js3 + 2.4} vol={0.28} fadeOut={0.5} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3 + 0.01} until={K.js3 + 1.5} vol={1.0} fadeOut={0.4} />
      <Cue src={`${I}hard-horror-hit-low.wav`} at={K.js3} vol={1.0} />
      <Cue src={`${I}sub-boom.wav`} at={K.js3} vol={1.0} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.boycottLock + 3.0} vol={0.78} />
      <Cue src={`${F}toy-train-tunnel.wav`} at={s('rp1-boycott3').start + 1.5} vol={0.42} />

      {/* Act 6: 2009 Cab Radio Static -> Semaphore Snap -> JS4 Window Lunge */}
      <Cue src="sound/music/delirium-drone.mp3" at={K.run2009} until={K.endCard} vol={0.22} loop fadeIn={0.8} fadeOut={0.6} />
      <Cue src="sound/drones/low-drone-engine-hum.mp3" at={K.run2009} until={K.climPlate + 14} vol={0.18} loop fadeIn={0.6} fadeOut={0.5} />
      <Cue src={`${G}broken-radio-signal.mp3`} at={K.radioErr} until={K.signalDrop} vol={0.56} fadeOut={0.3} />
      <Cue src={`${G}signal-interference.mp3`} at={K.radioErr + 1.0} until={K.signalDrop} vol={0.42} fadeOut={0.3} />
      <Cue src={`${F}steel-clink.wav`} at={K.signalDrop} vol={0.92} />
      <Cue src={`${R}suspense-swell.mp3`} at={K.js4 - 0.9} until={K.js4} vol={0.36} fadeOut={0.05} />
      <Cue src={`${I}big-cinematic-impact.mp3`} at={K.js4} vol={1.0} />
      <Cue src={`${H}monster-scream.mp3`} at={K.js4 + 0.05} until={K.js4 + 1.8} vol={0.82} fadeOut={0.4} />
      <Cue src={`${I}sub-boom.wav`} at={K.js4} vol={1.0} />

      {/* Act 7: Emergency Air Brake Sparks -> Towering Shadows Drop Chase (JS5) -> 11:44 Cab Switch Click -> Sting */}
      <Cue src={`${F}bus-brake.wav`} at={K.climax + 0.6} vol={0.88} />
      <Cue src="sound/drones/dark-choir-transition.mp3" at={K.standoff} until={K.retreat} vol={0.24} loop fadeIn={0.8} fadeOut={0.5} />
      <Cue src={`${R}rumbling-swell.mp3`} at={K.js5 - 0.9} until={K.js5} vol={0.36} fadeOut={0.05} />
      <Cue src={`${F}giant-monster-footstep.mp3`} at={K.js5 - 0.15} vol={1.0} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js5} until={K.js5 + 1.6} vol={1.0} fadeOut={0.4} />
      <Cue src={`${H}monster-scream.mp3`} at={K.js5 + 0.04} until={K.js5 + 1.8} vol={0.85} fadeOut={0.4} />
      <Cue src={`${I}sub-boom.wav`} at={K.js5} vol={1.0} />
      <Cue src={`${F}temple-bell.wav`} at={K.retreat + 4.5} vol={0.72} />
      <Cue src={`${F}laptop-click.wav`} at={K.outroDark + 4.2} vol={0.82} />

      {/* Final Sting & EndCard */}
      <Cue src={`${H}single-heartbeat.mp3`} at={K.sting + 0.35} vol={0.65} />
      <Cue src={`${H}single-heartbeat.mp3`} at={K.sting + 1.15} vol={0.72} />
      <Cue src={`${F}glass-slide.wav`} at={K.stingHand + 0.3} vol={0.64} />
      <Cue src={`${R}terror-sweep.mp3`} at={K.stingHit - 1.6} until={K.stingHit} vol={0.52} fadeOut={0.05} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.stingHit} until={K.stingHit + 1.6} vol={1.0} fadeOut={0.5} />
      <Cue src={`${I}sub-boom.wav`} at={K.stingHit} vol={1.0} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.stingHit + 0.35} until={K.endCard + 1.5} vol={0.09} fadeOut={0.6} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.endCard} until={K.total} vol={0.3} fadeIn={0.8} fadeOut={1.4} />
    </>
  );
};

// ---------- Text, TitleCard & EndCard ----------

const YouTubeTitleCard: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - K.title;
  const dur = K.map - K.title;
  const a = (d: number, len = 0.45) =>
    interpolate(lt, [d, d + len], [0, 1], clamp) * interpolate(lt, [dur - 0.45, dur], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#070a12', opacity: a(0) }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(200,32,42,0.28) 0%, rgba(0,0,0,0) 64%)' }} />
      <div
        style={{
          ...ytText(175, '#f4f4f4', FONT.title),
          fontWeight: 400,
          top: 250,
          opacity: a(0.1),
          textShadow: `0 0 42px rgba(179,18,27,0.75), ${OUTLINE}`,
        }}
      >
        बेगुनकोदोर स्टेशन
      </div>
      <div style={{ ...ytText(56, '#ff4d54'), top: 530, opacity: a(0.45), textShadow: redGlow, letterSpacing: 4 }}>
        REAL HAUNTED PLACES · 42 SAAL BAND STATION
      </div>
      <div style={{ ...ytText(38, '#d8e4f5'), top: 650, opacity: a(0.85) }}>🎧 हेडफ़ोन लगाकर देखें · Purulia, West Bengal</div>
    </AbsoluteFill>
  );
};

const YouTubeEndCard: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - K.endCard;
  const a = (d: number, len = 0.45) => interpolate(lt, [d, d + len], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 28% 50%, #1d0c10 0%, #070a12 72%)' }}>
      <div style={{ ...ytText(104, '#f4f4f4', FONT.title), ...END_COL, fontWeight: 400, top: 88, opacity: a(0.15) }}>
        बेगुनकोदोर स्टेशन
      </div>
      <div style={{ ...ytText(48, '#ff444b'), ...END_COL, top: 245, opacity: a(0.45), textShadow: redGlow, letterSpacing: 4 }}>
        — समाप्त —
      </div>
      <div style={{ ...ytText(38, '#e6eef8'), ...END_COL, top: 345, opacity: a(0.75), lineHeight: 1.35 }}>
        क्या आपने भी कभी रात की ट्रेन में<br />किसी सुनसान स्टेशन पर घंटी सुनी है? कमेंट में बताओ 👇
      </div>
      <ChannelName top={515} opacity={a(0.95)} />
      <SubscribeButton t={t} top={645} opacity={a(1.2)} />
      <InstaLine top={810} opacity={a(1.45)} />
    </AbsoluteFill>
  );
};

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  if (t < K.intro) {
    const hk = interpolate(t, [K.hookEnd, K.intro - 0.05], [1, 0], clamp);
    const pop = interpolate(t, [K.pop - 0.05, K.pop + 0.14], [0, 1], clamp);
    els.push(
      <div key="hk" style={{ position: 'absolute', top: 235, left: 160, width: 1600, opacity: hk }}>
        <div style={{ ...ytText(80, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>
          Google Maps पर आज भी यह भारतीय रेलवे स्टेशन दिखता है…
        </div>
        <div
          style={{
            ...ytText(88, RED, FONT.title),
            position: 'relative',
            left: 0,
            marginTop: 18,
            opacity: pop,
            textShadow: redGlow,
            transform: `scale(${1.18 - 0.18 * pop})`,
          }}
        >
          पर रात 11:47 के बाद यहाँ ट्रेन रोकना मत।
        </div>
      </div>,
      <div key="hp" style={{ ...ytText(34, '#d8e4f5'), bottom: 72, opacity: hk * 0.85 }}>
        🎧 हेडफ़ोन लगाकर देखें
      </div>,
    );
  }
  for (const [at, label] of CHAPTERS) {
    const lt = t - at;
    if (lt < 0 || lt > 4.8) continue;
    const op = interpolate(lt, [0, 0.35, 4.3, 4.8], [0, 1, 1, 0], clamp);
    els.push(
      <div key={label} style={{ position: 'absolute', top: 44, left: 52, opacity: op, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 6, height: 34, background: '#e0242e', borderRadius: 3 }} />
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 28, color: '#f4f4f4', letterSpacing: 2, textShadow: OUTLINE }}>
          {label}
        </div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

export const RealPlacesVideo1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit =
    (t >= K.js1 && t < K.js1 + 0.5) ||
    (t >= K.js2 && t < K.js2 + 0.5) ||
    (t >= K.js3 && t < K.js3 + 0.5) ||
    (t >= K.js4 && t < K.js4 + 0.5) ||
    (t >= K.js5 && t < K.js5 + 0.55) ||
    (t >= K.stingHit && t < K.stingHit + 0.5);
  const shake = hit ? 24 : 1.5;
  const camPush =
    t >= K.doorLock && t < K.clock1147
      ? prog(t, K.doorLock, K.clock1147)
      : t >= K.clock1147 && t < K.cabin
        ? prog(t, K.clock1147, K.js2 + 0.5)
        : t >= K.glide && t < K.boycott
          ? prog(t, K.glide, K.js3 + 0.4)
          : t >= K.standoff && t < K.retreat
            ? prog(t, K.standoff, K.retreat)
            : t >= K.sting && t < K.endCard
              ? prog(t, K.sting, K.endCard)
              : 0.12 + 0.08 * Math.sin(t * 0.45);

  return (
    <AbsoluteFill style={{ background: '#0e1624' }}>
      <Flicker amount={t >= K.map && t < K.endCard ? 0.025 : 0}>
        <Camera progress={camPush} zoom={[1.008, 1.055]} shake={shake}>
          <AbsoluteFill style={{ filter: 'brightness(1.18) contrast(1.06)' }}>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080">
              <Shot t={t} />
            </svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>

      {t >= K.intro && t < K.title && (
        <Sequence from={Math.round(K.intro * 30)} durationInFrames={Math.round(INTRO_SECONDS * 30)}>
          <ChannelIntro />
        </Sequence>
      )}
      {t >= K.title && t < K.map && <YouTubeTitleCard t={t} />}
      {t >= K.endCard && <YouTubeEndCard t={t} />}

      <ColorFlash t={t} at={K.js1} color="#ff2020" peak={0.34} dur={0.22} />
      <ColorFlash t={t} at={K.js2} color="#ffffff" peak={0.36} dur={0.2} />
      <ColorFlash t={t} at={K.js3} color="#ff2020" peak={0.38} dur={0.22} />
      <ColorFlash t={t} at={K.js4} color="#ffffff" peak={0.38} dur={0.2} />
      <ColorFlash t={t} at={K.js5} color="#ff2020" peak={0.44} dur={0.24} />
      <ColorFlash t={t} at={K.stingHit} color="#ff2020" peak={0.46} dur={0.25} />

      <Vignette strength={0.55} />
      <Grain opacity={0.06} />
      {t >= K.map && t < K.endCard && <YtCaptions t={t} tl={tl} hidden={['rp1-hook']} bottom={58} />}
      <Overlays t={t} />
      {t >= K.map && t < K.endCard && <YtBrand />}
      <SoundDesign />
    </AbsoluteFill>
  );
};
