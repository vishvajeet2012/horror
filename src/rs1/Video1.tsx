// बच्चे की आवाज़ — Real Survival Video 1 (Full ~22-Minute YouTube 1920×1080 Horror Film)
// Complete uninterrupted single-film architecture:
// Cold Open Hook -> ChannelIntro -> TitleCard -> 10 High-Tension Chapters (Dhaba Omen, Jeep Mist Drive,
// 1999/2023 Cabin + Found-Audio Cassette + Diary, Campfire 3 Rules, 01:42 Watch, Relay #1 False Relief,
// Milestone #7 Two-Stone Return, 02:14 Watch Glitch, Banj Nala Bridge & Tin Shelter Clues, 3 Counting Calls,
// JS1 Owl Burst & Cry Teleport, Upriver Mist Stalker & 12-Ft Muffler/Glove, JS2 Hollow Cedar Roar,
// Aman Vanished + 02:27 Shattered Phone Draft, Loop Waveform Proof, Dead Silence Vacuum & Walkie Panic,
// JS3 14-Ft Imposing Predator Reveal, Dawn 18-In Tracks, 6:10 AM Search Dogs Panic, 11-Ft Bark Gouges,
// 6:30 PM Generator Blackout Siege + Stolen Aman/Raghav Horizon Climax -> Left-Column YouTube EndCard).
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { noise2D } from '@remotion/noise';
import tlData from '../generated/RS1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { FONT } from '../lib/fonts';
import { ChannelName, END_COL, InstaLine, OUTLINE, SubscribeButton, YtBrand, YtCaptions, ytText } from '../lib/yt';
import { ChannelIntro, INTRO_SECONDS } from '../yt/ChannelIntro';
import {
  AmbushTrail16x9,
  CampfireRulesScene16x9,
  DawnTracksAndHorizon16x9,
  HollowTrunkJs2_16x9,
  ImposingReveal16x9,
  Js1WingBurst16x9,
  MimicCanyon16x9,
  TrailHook16x9,
  WalkieSilence16x9,
  WaveformCheck16x9,
} from '../lib/rs-v1';
import {
  BridgeAndShelter16x9,
  CabinCassette16x9,
  CountingCallsFog16x9,
  DawnDogsBarkAndSiege16x9,
  DhabaAndJeep16x9,
  DroppedPhoneAndDrag16x9,
  MufflerHighClue16x9,
  RelayAndMilestone16x9,
  WatchMacro16x9,
} from '../lib/rs-v1-scenes';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg;
const w = tl.word;
// The imposing final stinger after the last spoken law (window eye + stolen voice), before the end card.
const STING = 6.75;
export const RS1_TOTAL_FRAMES = Math.ceil((tl.duration + STING) * 30);

const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / Math.max(0.01, b - a)));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const RED = '#d0202a';
const redGlow = `0 0 28px rgba(255,40,40,0.65), ${OUTLINE}`;

export const K = {
  hook: s('rs1-hook').start,
  hookEnd: s('rs1-hook').end,
  pop: w('rs1-hook', 'तो') - 0.05,
  intro: s('rs1-hook').end + 0.19,
  title: s('rs1-hook').end + 0.19 + INTRO_SECONDS,
  arrStart: s('rs1-arr1').start - 0.2,
  dhaba: s('rs1-dhaba1').start - 0.3,
  jeep: s('rs1-arr2').start - 0.2,
  jeepSign: s('rs1-jeep-sign').start - 0.2,
  jeepBrake: s('rs1-jeep-stop').start + 2.8,
  arrGate: s('rs1-aman-arr').start - 0.3,
  cabin: s('rs1-cab1').start - 0.3,
  logbook: s('rs1-cab3').start - 0.3,
  cassette: s('rs1-tape-intro').start - 0.3,
  tapePlay: s('rs1-tape-play').start - 0.1,
  tapeChew: s('rs1-tape-cut').start + 0.3,
  diary: s('rs1-diary-1999').start - 0.2,
  cabRain: s('rs1-cab-rain').start - 0.3,
  camp: s('rs1-camp1').start - 0.3,
  rule1: s('rs1-gopal1').start - 0.2,
  rule2: s('rs1-gopal2').start - 0.2,
  warnRed: s('rs1-gopal3').start - 0.1,
  watch1: s('rs1-watch1').start - 0.3,
  tower: s('rs1-trail-breath').start - 0.3,
  towerLed: s('rs1-tower1').start + 4.2,
  milestone: s('rs1-mile1').start - 0.3,
  pebbleStart: s('rs1-mile-pebble').start + 4.5,
  pebbleHit: s('rs1-mile-pebble2').start - 0.4,
  watch2: s('rs1-watch2').start - 0.3,
  watch2Glitch: s('rs1-watch2').start + 1.8,
  bridge: s('rs1-bridge1').start - 0.3,
  shelter: s('rs1-shelter1').start - 0.3,
  shelterSweep: s('rs1-shelter2').start + 1.2,
  crywait: s('rs1-cry1').start - 0.4,
  cryFirst: s('rs1-cry1').start + 0.3,
  count1: s('rs1-count1').start - 0.4,
  count2: s('rs1-count2').start - 0.4,
  countPause: s('rs1-count-pause').start - 0.2,
  count3: s('rs1-count-third').start - 0.3,
  trailgo: s('rs1-step1').start - 0.3,
  fogFigure: s('rs1-fog-figure').start - 0.1,
  js1App: s('rs1-step2').start - 0.2,
  js1: s('rs1-step2').end + 0.12,
  mimic: s('rs1-mimic1').start - 0.4,
  echoWave: s('rs1-mimic3').start - 0.3,
  ambush: s('rs1-ambush1').start - 0.3,
  muffler: s('rs1-clue-high').start - 0.3,
  shout: s('rs1-shout').start,
  stopBlink: s('rs1-echo-trap').start - 0.1,
  hollow: s('rs1-hollow').start - 0.3,
  js2: s('rs1-hollow').end + 0.12,
  dropped: s('rs1-fall1').start - 0.4,
  phoneNote: s('rs1-phone-msg').start - 0.3,
  check: s('rs1-aman-lure1').start - 0.3,
  loopClue: s('rs1-wave1').start + 0.5,
  climax: s('rs1-silence').start - 0.3,
  deadSilence: s('rs1-silence').end + 0.05,
  walkie: s('rs1-walkie').start - 0.15,
  impose: s('rs1-impose').start - 0.3,
  imposeEyes: s('rs1-impose-eyes').start - 0.2,
  imposeAntler: s('rs1-impose-antler').start - 0.2,
  js3: s('rs1-impose-antler').end + 0.25,
  dawn: s('rs1-rescue').start - 0.4,
  tracks: s('rs1-ending1').start - 0.3,
  dogs: s('rs1-dogs1').start - 0.3,
  barkclue: s('rs1-ending2').start - 0.3,
  siege: s('rs1-log-add').start - 0.3,
  genDead: s('rs1-gen-fail').start + 5.8,
  siegeKnock: s('rs1-siege-knock').start - 0.1,
  horizon: s('rs1-twist-final').start - 0.3,
  mimicR1: s('rs1-mimic-raghav-1').start,
  mimicR2: s('rs1-mimic-raghav-2').start,
  mimicCh: s('rs1-horizon-chorus').start,
  windowRise: s('rs1-window-rise').start - 0.2,
  finalRule: s('rs1-rule-final').start,
  sting: s('rs1-rule-final').end + 0.6, // 1.4 s of dead silence first
  stingVoice: s('rs1-rule-final').end + 1.4, // "राघव भाई…" right outside the glass
  stingEye: s('rs1-rule-final').end + 2.0,
  stingHit: s('rs1-rule-final').end + 6.45,
  endCard: s('rs1-rule-final').end + 0.55 + STING,
  total: tl.duration + STING,
};

// YouTube-style chapter tags (top-left), one per act.
const CHAPTERS: Array<[number, string]> = [
  [K.arrStart, 'अध्याय 1 · चकराता का ढाबा'],
  [K.cabin, 'अध्याय 2 · देवबन चौकी'],
  [K.camp, 'अध्याय 3 · तीन नियम'],
  [K.tower, 'अध्याय 4 · मील नंबर सात'],
  [K.bridge, 'अध्याय 5 · बाँज नाला'],
  [K.crywait, 'अध्याय 6 · रोने की आवाज़'],
  [K.mimic, 'अध्याय 7 · नक़ल'],
  [K.dropped, 'अध्याय 8 · अमन'],
  [K.climax, 'अध्याय 9 · चौदह फ़ीट'],
  [K.dawn, 'अध्याय 10 · घेराबंदी'],
];

// ---------- Picture ----------

const ease = (p: number) => p * p * (3 - 2 * p);

// Weather / atmosphere drawn over every shot (director pass): rain at the dhaba and on the jeep, embers off the
// campfire, frost specks falling on the ridge (they FREEZE mid-air in the dead-silence beat), ground fog crawling
// over the trail, red ash over the horizon. Deterministic per frame (no randomness).
const win = (t: number, a: number, b: number, f = 1.0) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);
const Atmos: React.FC<{ t: number }> = ({ t }) => {
  if (t >= K.sting) return null;
  const rain = Math.max(win(t, K.dhaba, K.jeep, 0.6) * 0.9, win(t, K.jeep, K.arrGate, 0.6) * 0.55);
  const embers = win(t, K.camp, K.watch1, 0.6);
  const frost = Math.max(win(t, K.tower, K.dawn, 1.2) * 0.75, win(t, K.dawn, K.siege, 1.2) * 0.35);
  const fog = Math.max(win(t, K.bridge, K.dawn, 1.5) * 0.55, win(t, K.dawn, K.siege, 1.5) * 0.35);
  const ash = win(t, K.horizon, K.sting, 1.5) * 0.8;
  // Dead silence: the specks hang in the air, frozen, until the breath behind him.
  const ft = t >= K.deadSilence && t < K.impose ? K.deadSilence : t;
  return (
    <g style={{ pointerEvents: 'none' }}>
      {fog > 0.01 && (
        <g opacity={fog}>
          <defs>
            <radialGradient id="atFog">
              <stop offset="0%" stopColor="#8ea3c2" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#8ea3c2" stopOpacity={0} />
            </radialGradient>
          </defs>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = (((t * (22 + i * 9) * (i % 2 ? -1 : 1) + i * 610) % 2900) + 2900) % 2900 - 500;
            return <ellipse key={i} cx={x} cy={930 + (i % 3) * 55} rx={760} ry={110 + (i % 2) * 40} fill="url(#atFog)" />;
          })}
        </g>
      )}
      {rain > 0.01 && Array.from({ length: 150 }).map((_, i) => {
        const x = (i * 137.5) % 1990 - 30;
        const sp = 1100 + (i % 5) * 140;
        const y = ((t * sp + i * 211) % 1300) - 140;
        return <line key={`r${i}`} x1={x} y1={y} x2={x - 12} y2={y + 34 + (i % 3) * 10} stroke="#a9bcd8" strokeWidth={1.5} opacity={(0.1 + (i % 4) * 0.05) * rain} />;
      })}
      {embers > 0.01 && Array.from({ length: 34 }).map((_, i) => {
        const life = 3.2 + (i % 4) * 0.7;
        const p = ((t + i * 0.37) % life) / life;
        const x = 740 + noise2D('emx', i, t * 0.6) * 120 + (i % 7 - 3) * 22;
        const y = 870 - p * 520;
        return <circle key={`e${i}`} cx={x} cy={y} r={1.8 + (i % 3)} fill={i % 3 ? '#ffb45a' : '#ff7a2a'} opacity={(1 - p) * 0.85 * embers} />;
      })}
      {frost > 0.01 && Array.from({ length: 90 }).map((_, i) => {
        const sp = 26 + (i % 6) * 9;
        const y = ((ft * sp + i * 173) % 1180) - 60;
        const x = (i * 97.3) % 1920 + noise2D('fsx', i, ft * 0.25) * 40;
        return <circle key={`f${i}`} cx={x} cy={y} r={1.1 + (i % 3) * 0.8} fill="#dbe6f7" opacity={(0.25 + (i % 4) * 0.1) * frost} />;
      })}
      {ash > 0.01 && Array.from({ length: 60 }).map((_, i) => {
        const sp = 18 + (i % 5) * 7;
        const y = ((t * sp + i * 151) % 1150) - 40;
        const x = (i * 131.7) % 1920 + noise2D('asx', i, t * 0.3) * 60;
        return <rect key={`a${i}`} x={x} y={y} width={3 + (i % 3)} height={2 + (i % 2)} fill={i % 4 ? '#5a1a1e' : '#b0262e'} opacity={(0.35 + (i % 3) * 0.15) * ash} transform={`rotate(${(t * 40 + i * 30) % 360} ${x} ${y})`} />;
      })}
    </g>
  );
};

// Final imposing stinger: inside the dark checkpost, the boarded window. Behind the glass, filling all of it, one
// colossal eye opens (red iris, slit pupil, bark-cracked skin), its breath fogs the pane in time with Aman's
// stolen "राघव भाई…" from right outside; three long finger smears on the glass; a hard hit; black.
const WindowEyeSting: React.FC<{ t: number }> = ({ t }) => {
  if (t >= K.stingHit + 0.06) return <rect width={1920} height={1080} fill="#010102" />;
  const open = ease(prog(t, K.stingEye, K.stingEye + 2.8));
  const fog = prog(t, K.stingVoice, K.stingHit);
  const breath = 0.55 + 0.45 * Math.sin((t - K.stingVoice) * 2.3);
  const push = 1 + ease(prog(t, K.sting, K.stingHit)) * 0.14;
  const look = Math.sin(t * 0.9) * 26 * open; // the pupil searches the room
  const snap = t >= K.stingHit - 0.25 ? prog(t, K.stingHit - 0.25, K.stingHit) : 0; // pupil snaps onto us
  const lamp = 0.55 + 0.45 * Math.abs(Math.sin(t * 7.3) * Math.cos(t * 3.1));
  const GX = 300, GY = 120, GW = 1320, GH = 700; // the glass
  return (
    <g transform={`translate(960 470) scale(${push}) translate(-960 -470)`}>
      <defs>
        <clipPath id="stGlass"><rect x={GX} y={GY} width={GW} height={GH} /></clipPath>
        <radialGradient id="stIris" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffb13a" />
          <stop offset="35%" stopColor="#e0242e" />
          <stop offset="80%" stopColor="#5a0a10" />
          <stop offset="100%" stopColor="#1a0306" />
        </radialGradient>
        <radialGradient id="stSclera" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c9b99a" />
          <stop offset="70%" stopColor="#7a5a48" />
          <stop offset="100%" stopColor="#2a1a14" />
        </radialGradient>
        <radialGradient id="stFog" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#dfe8f5" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#dfe8f5" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="#030205" />
      <g clipPath="url(#stGlass)">
        {/* Bark-cracked skin around the eye, filling the whole pane. */}
        <rect x={GX} y={GY} width={GW} height={GH} fill="#0d0807" />
        {Array.from({ length: 26 }).map((_, i) => (
          <path key={i} d={`M ${GX + ((i * 197) % GW)} ${GY + ((i * 89) % GH)} q ${40 + (i % 5) * 18} ${-30 + (i % 3) * 22} ${90 + (i % 4) * 30} ${10 - (i % 2) * 40}`} stroke="#1f1310" strokeWidth={6 + (i % 3) * 3} fill="none" />
        ))}
        <g transform={`translate(960 ${470 + Math.sin(t * 1.3) * 6})`}>
          <ellipse rx={560} ry={250 * Math.max(0.02, open)} fill="url(#stSclera)" />
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M ${(i % 2 ? 1 : -1) * (520 - i * 12)} ${-60 + i * 14} Q ${(i % 2 ? 1 : -1) * 360} ${-20 + i * 9} ${(i % 2 ? 1 : -1) * 240} ${i * 6 - 20}`} stroke="#7a1218" strokeWidth={3} fill="none" opacity={0.7 * open} />
          ))}
          <g transform={`translate(${look * (1 - snap)} 0)`} opacity={open}>
            <circle r={225} fill="url(#stIris)" />
            <ellipse rx={lerp(34, 16, snap)} ry={200} fill="#020101" />
            <ellipse cx={-70} cy={-90} rx={30} ry={18} fill="#fff1d6" opacity={0.45} />
          </g>
          {/* Lids closing over the open part. */}
          <path d={`M -620 -300 H 620 V ${-250 * open} Q 0 ${-330 * open} -620 ${-250 * open} Z`} fill="#0d0807" />
          <path d={`M -620 300 H 620 V ${250 * open} Q 0 ${330 * open} -620 ${250 * open} Z`} fill="#0d0807" />
        </g>
        {/* Its breath fogging the glass, pulsing. */}
        <ellipse cx={960} cy={700} rx={520} ry={190} fill="url(#stFog)" opacity={fog * breath} />
        {/* Three long finger smears dragged down the pane. */}
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M ${820 + k * 90} ${GY + 30} q ${10 - k * 6} ${240} ${-4 + k * 4} ${200 + 230 * fog}`} stroke="#b9c7d8" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.16 * fog} />
        ))}
      </g>
      {/* The window frame, boards and nails, lit from below by a dying lantern. */}
      <path d={`M 0 0 H 1920 V 1080 H 0 Z M ${GX} ${GY} V ${GY + GH} H ${GX + GW} V ${GY} Z`} fillRule="evenodd" fill="#060407" />
      <rect x={954} y={GY} width={12} height={GH} fill="#060407" />
      <rect x={GX} y={GY + GH / 2 - 5} width={GW} height={10} fill="#060407" />
      <rect x={GX - 40} y={GY - 40} width={GW + 80} height={40} fill="#140c08" />
      <rect x={GX - 40} y={GY + GH} width={GW + 80} height={46} fill="#140c08" />
      {[[GX - 60, GY + 160, -8], [GX + GW - 260, GY + 520, 6]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x + 160} ${y + 22})`}>
          <rect x={x} y={y} width={320} height={44} fill="#22140c" />
          <circle cx={x + 22} cy={y + 22} r={6} fill="#6a6a70" />
          <circle cx={x + 298} cy={y + 22} r={6} fill="#6a6a70" />
        </g>
      ))}
      <ellipse cx={250} cy={1020} rx={420} ry={140} fill="#c86b3a" opacity={0.12 * lamp} />
      <rect x={GX - 40} y={GY + GH} width={GW + 80} height={46} fill="#c86b3a" opacity={0.08 * lamp} />
    </g>
  );
};

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= K.sting) return <WindowEyeSting t={t} />;
  // Cold Open Hook
  if (t < K.intro) {
    return (
      <TrailHook16x9
        t={t}
        walk={0.4}
        beamAngle={lerp(-14, -22, prog(t, 0, K.intro))}
        headTurn={lerp(-0.1, -0.45, prog(t, 0, K.intro))}
        cryPulse={0.9}
        zoom={1 + prog(t, 0, K.intro) * 0.06}
      />
    );
  }
  if (t < K.arrStart) return <rect width={1920} height={1080} fill="#030407" />;

  // Chapter 1: Ridge Approach -> Chakrata Dhaba -> Fog Jeep Hairpin -> Checkpost Gate
  if (t < K.dhaba) return <DhabaAndJeep16x9 t={t} mode="jeep" prog={prog(t, K.arrStart, K.dhaba)} />;
  if (t < K.jeep) return <DhabaAndJeep16x9 t={t} mode="dhaba" prog={prog(t, K.dhaba, K.jeep)} />;
  if (t < K.arrGate) {
    return (
      <DhabaAndJeep16x9
        t={t}
        mode="jeep"
        prog={prog(t, K.jeep, K.arrGate)}
        signReveal={prog(t, K.jeepSign, K.jeepBrake)}
        brakePanic={t >= K.jeepBrake ? prog(t, K.jeepBrake, K.jeepBrake + 3.2) : 0}
      />
    );
  }
  if (t < K.cabin) return <DhabaAndJeep16x9 t={t} mode="arrival" prog={prog(t, K.arrGate, K.cabin)} />;

  // Chapter 2: Checkpost Cabin -> 1999/2023 Logbook -> Micro-Cassette Deck -> 1999 Diary
  if (t < K.logbook) return <CabinCassette16x9 t={t} mode="interior" prog={prog(t, K.cabin, K.logbook)} />;
  if (t < K.cassette) return <CabinCassette16x9 t={t} mode="logbook" prog={prog(t, K.logbook, K.cassette)} />;
  if (t < K.diary) {
    return (
      <CabinCassette16x9
        t={t}
        mode="cassette"
        prog={prog(t, K.cassette, K.diary)}
        chew={t >= K.tapeChew ? prog(t, K.tapeChew, K.tapeChew + 2.5) : 0}
      />
    );
  }
  if (t < K.cabRain) return <CabinCassette16x9 t={t} mode="diary" prog={prog(t, K.diary, K.cabRain)} />;
  if (t < K.camp) return <CabinCassette16x9 t={t} mode="interior" prog={prog(t, K.cabRain, K.camp)} />;

  // Chapter 3: Campfire 3 Rules & 01:42 Wristwatch
  if (t < K.watch1) {
    const stage = t >= K.rule2 ? 2 : t >= K.rule1 ? 1 : 0;
    const redW = t >= K.warnRed ? prog(t, K.warnRed, K.warnRed + 0.5) : 0;
    return <CampfireRulesScene16x9 t={t} ruleStage={stage} warnRed={redW} />;
  }
  if (t < K.tower) return <WatchMacro16x9 t={t} timeText="01:42" />;

  // Chapter 4: Relay Tower #1 False Relief & Milestone #7 Returning Stones + 02:14 Watch Glitch
  if (t < K.milestone) {
    return <RelayAndMilestone16x9 t={t} mode="tower" prog={t >= K.towerLed ? prog(t, K.towerLed, K.towerLed + 4) : 0} />;
  }
  if (t < K.watch2) {
    return (
      <RelayAndMilestone16x9
        t={t}
        mode="milestone"
        prog={prog(t, K.milestone, K.watch2)}
        pebblePhase={prog(t, K.pebbleStart, K.pebbleHit + 3.5)}
      />
    );
  }
  if (t < K.bridge) {
    return <WatchMacro16x9 t={t} timeText="02:14" glitch={t >= K.watch2Glitch ? prog(t, K.watch2Glitch, K.watch2Glitch + 4.5) : 0} />;
  }

  // Chapter 5: Banj Nala Suspension Bridge & Corroded Tin Shelter
  if (t < K.shelter) return <BridgeAndShelter16x9 t={t} mode="bridge" prog={prog(t, K.bridge, K.shelter)} />;
  if (t < K.crywait) {
    return (
      <BridgeAndShelter16x9
        t={t}
        mode="shelter"
        prog={prog(t, K.shelter, K.crywait)}
        clueSweep={prog(t, K.shelterSweep, K.crywait)}
      />
    );
  }

  // Chapter 6: Trail Cry + Story-1 3-Call Escalation + Upright Fog Stalker + JS1
  if (t < K.count1) {
    const turn = prog(t, K.cryFirst, K.count1);
    return (
      <TrailHook16x9
        t={t}
        walk={0}
        beamAngle={lerp(-18, -146, turn)}
        headTurn={lerp(-0.1, -0.9, turn)}
        cryPulse={prog(t, K.cryFirst - 0.2, K.cryFirst + 1.2)}
        zoom={1 + turn * 0.06}
      />
    );
  }
  if (t < K.js1App) {
    const callNum: 1 | 2 | 3 = t >= K.count3 ? 3 : t >= K.count2 ? 2 : 1;
    const fig = t >= K.fogFigure ? prog(t, K.fogFigure, K.js1App) : 0;
    return <CountingCallsFog16x9 t={t} callNum={callNum} fogFigure={fig} />;
  }
  if (t < K.mimic) {
    if (t >= K.js1 + 0.72 && t < K.js1 + 1.38) return <rect width={1920} height={1080} fill="#010204" />;
    return <Js1WingBurst16x9 t={t} approach={prog(t, K.js1App, K.js1)} burst={t >= K.js1 ? prog(t, K.js1, K.js1 + 0.42) : 0} />;
  }

  // Chapter 7: Mimic Canyon -> Encirclement -> 12-Ft Muffler & Glove Trap -> JS2 Hollow Trunk
  if (t < K.ambush) return <MimicCanyon16x9 t={t} sweep={prog(t, K.mimic, K.ambush)} echoWave={prog(t, K.echoWave, K.ambush)} />;
  if (t < K.muffler) return <AmbushTrail16x9 t={t} trapProg={prog(t, K.ambush, K.muffler)} shout={0} />;
  if (t < K.hollow) {
    return (
      <MufflerHighClue16x9
        t={t}
        dripProg={prog(t, K.muffler, K.hollow)}
        stopBlink={t >= K.stopBlink}
      />
    );
  }
  if (t < K.dropped) {
    if (t >= K.js2 + 0.55 && t < K.js2 + 1.55) return <rect width={1920} height={1080} fill="#010204" />;
    return <HollowTrunkJs2_16x9 t={t} focus={prog(t, K.hollow, K.js2)} eyeSnap={t >= K.js2 ? prog(t, K.js2, K.js2 + 0.08) : 0} />;
  }

  // Chapter 8: Aman Vanished + Shattered Phone 02:27 + Waveform Proof + Dead Silence
  if (t < K.check) return <DroppedPhoneAndDrag16x9 t={t} prog={prog(t, K.dropped, K.check)} showNote={t >= K.phoneNote - 4} />;
  if (t < K.climax) return <WaveformCheck16x9 t={t} contrast={prog(t, K.loopClue - 0.5, K.loopClue + 2.4)} />;
  if (t < K.impose) {
    const rad = t >= K.walkie ? prog(t, K.walkie, K.walkie + 0.3) : 0;
    const br = prog(t, K.deadSilence + 0.4, K.impose);
    return <WalkieSilence16x9 t={t} radioOn={rad} breathIn={br} />;
  }

  // Chapter 9 (JS3 CLIMAX): Towering 14-Ft Horned Canyon Predator Vertical Reveal
  if (t < K.dawn) {
    const tu = prog(t, K.impose, K.js3 - 0.4);
    const lm = prog(t, K.imposeEyes, K.js3 + 0.8);
    const sl = t >= K.js3 ? prog(t, K.js3, K.js3 + 0.25) : 0;
    return <ImposingReveal16x9 t={t} tiltUp={tu} loom={lm} slam={sl} />;
  }

  // Chapter 10: Jeep Rescue -> 18-In Tracks -> 6:10 AM Search Dogs -> 11-Ft Bark -> Generator Blackout Siege -> Horizon Climax
  if (t < K.tracks) return <DawnTracksAndHorizon16x9 t={t} mode="jeep" prog={prog(t, K.dawn, K.tracks)} />;
  if (t < K.dogs) return <DawnTracksAndHorizon16x9 t={t} mode="tracks" prog={prog(t, K.tracks, K.dogs)} />;
  if (t < K.barkclue) return <DawnDogsBarkAndSiege16x9 t={t} mode="dogs" prog={prog(t, K.dogs, K.barkclue)} />;
  if (t < K.siege) return <DawnDogsBarkAndSiege16x9 t={t} mode="bark11ft" prog={prog(t, K.barkclue, K.siege)} />;
  if (t < K.horizon) {
    return (
      <DawnDogsBarkAndSiege16x9
        t={t}
        mode="siege"
        prog={prog(t, K.siege, K.horizon)}
        genDead={t >= K.genDead}
        knockCount={t >= K.siegeKnock ? 1 : 0}
      />
    );
  }
  const rise = prog(t, K.mimicR1 - 0.3, K.windowRise + 9.0);
  const pulse =
    (t >= K.mimicR1 && t < K.mimicR1 + 2.2) ||
    (t >= K.mimicR2 && t < K.mimicR2 + 2.2) ||
    (t >= K.mimicCh && t < K.mimicCh + 3.0)
      ? 1
      : 0;
  return <DawnTracksAndHorizon16x9 t={t} mode="horizon" prog={prog(t, K.horizon, K.endCard)} eyesRise={rise} loopSound={pulse} />;
};

// ---------- Spatial Audio Engine ----------

const duck = (t: number) => {
  for (const seg of tl.segments) {
    if (seg.overlay || !seg.captions?.length) continue;
    if (t >= seg.start - 0.05 && t <= seg.end + 0.08) return 0.42;
  }
  return 1;
};

// Sound mix rules (measured on the render: JS1 rose only +3.4 dB, beds sat ~18 dB under the voice, the dead
// silence went to digital zero):
//  - HITS (impacts, screams, shrieks, the brake, the door bang) are never ducked under the voice.
//  - BEDS (ambience, drones, loops, fire, flame) get +5 dB, and dip hard in the 1.6 s before every scare so the
//    hit lands out of near-silence.
const isHit = (src: string) => /impacts\/|scream|shriek|cry-to-predator|twig-ambush|door-bang|bus-brake|power-cut|knocking|earth-thud|head-knock|glass-crack/.test(src);
const isBed = (src: string) => /^sound\/(ambience|drones)\/|-loop|dhuni-fire|diya-flame|tactical|bridge-creak|cabin-rain/.test(src);
const BED_GAIN = 1.8; // ≈ +5 dB
const scareDip = (t: number) => {
  let d = 1;
  for (const at of [K.jeepBrake, K.pebbleHit, K.js1, K.js2, K.js3, K.stingHit]) {
    d = Math.min(d, interpolate(t, [at - 2.2, at - 1.6, at - 0.02, at + 0.6], [1, 0.25, 0.25, 1], clamp));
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
}> = ({ src, at, until, vol, fadeIn = 0.04, fadeOut = 0.25, loop }) => {
  const from = Math.max(0, Math.round(at * 30));
  const dur = until ? Math.max(1, Math.round((until - at) * 30)) : undefined;
  const hit = isHit(src), bed = isBed(src);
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

const SoundDesign: React.FC = () => {
  const FX = 'real-survival/video1/voiceover/fx/';
  const F = 'soundeffect/foley/';
  const I = 'soundeffect/impacts/';
  const HU = 'soundeffect/human/';
  const GL = 'soundeffect/glitch/';
  const R = 'soundeffect/risers/';
  return (
    <>
      {tl.segments.map((seg) => (
        <Sequence key={seg.id} from={Math.max(0, Math.round(seg.start * 30))}>
          <Html5Audio src={staticFile(seg.file)} volume={1} />
        </Sequence>
      ))}
      {/* Cold Open wind & child cry */}
      <Cue src="sound/ambience/scary-wind.mp3" at={0} until={K.intro} vol={0.18} loop fadeOut={0.25} />
      <Cue src={`${FX}baby-cry-far.wav`} at={0.08} until={5.2} vol={0.34} fadeOut={0.5} />

      {/* Title boom & Jeep雾 road drive */}
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.65} />
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.45} />
      <Cue src={`${F}car-interior.wav`} at={K.arrStart} until={K.dhaba} vol={0.32} loop fadeOut={0.4} />

      {/* Dhaba Rain + Fog Jeep Hairpin + False Brake Shock */}
      <Cue src={`${FX}cabin-rain-loop.wav`} at={K.dhaba} until={K.jeep} vol={0.22} loop fadeOut={0.5} />
      <Cue src={`${F}car-interior.wav`} at={K.jeep} until={K.arrGate} vol={0.34} loop fadeOut={0.4} />
      <Cue src={`${F}bus-brake.wav`} at={K.jeepBrake} vol={0.75} />
      <Cue src={`${I}sub-boom.wav`} at={K.jeepBrake + 0.15} vol={0.65} />

      {/* Checkpost Cabin + 1999 Logbook + 2023 Micro-Cassette + Diary */}
      <Cue src={`${FX}cabin-rain-loop.wav`} at={K.cabin} until={K.camp} vol={0.22} loop fadeIn={0.5} fadeOut={0.6} />
      <Cue src="sound/ambience/wind-cold-interior.mp3" at={K.cabin} until={K.camp} vol={0.14} loop fadeIn={0.8} fadeOut={0.6} />
      <Cue src={`${F}page-turn.wav`} at={K.logbook} vol={0.65} />
      <Cue src={`${F}cassette-player.mp3`} at={K.cassette + 1.0} vol={0.55} />
      <Cue src={`${GL}tape-hiss.wav`} at={K.tapePlay} until={K.tapeChew + 1.0} vol={0.3} loop fadeOut={0.1} />
      <Cue src={`${FX}baby-cry-far.wav`} at={K.tapePlay + 4.5} until={K.tapePlay + 11.5} vol={0.24} loop fadeOut={0.3} />
      <Cue src={`${GL}tape-chew.wav`} at={K.tapeChew} vol={0.85} />
      <Cue src={`${F}tape-stop.wav`} at={K.tapeChew + 1.4} vol={0.75} />
      <Cue src={`${F}page-turn.wav`} at={K.diary} vol={0.65} />

      {/* Campfire 3 Laws */}
      <Cue src={`${FX}campfire-loop.wav`} at={K.camp} until={K.watch1} vol={0.32} loop fadeIn={0.5} fadeOut={0.6} />
      <Cue src={`${F}dhuni-fire.wav`} at={K.camp + 0.4} until={K.watch1} vol={0.18} loop fadeOut={0.6} />

      {/* Night Forest Trek + Milestone #7 Returning Stones + 02:14 Watch Glitch */}
      <Cue src="sound/ambience/crickets-night-nature.mp3" at={K.watch1} until={K.pebbleStart + 5.0} vol={0.15} loop fadeIn={0.6} fadeOut={0.4} />
      <Cue src="sound/ambience/wind-mountain-top.mp3" at={K.tower} until={K.pebbleStart + 4.0} vol={0.14} loop fadeIn={0.8} fadeOut={0.3} />
      <Cue src="sound/ambience/scary-woods-night.mp3" at={K.tower} until={K.deadSilence} vol={0.12} loop fadeIn={0.8} fadeOut={0.05} />
      <Cue src="sound/drones/low-drone-loop.wav" at={K.tower} until={K.deadSilence} vol={0.15} loop fadeIn={1.2} fadeOut={0.05} />
      <Cue src={`${F}walking-on-stones.mp3`} at={K.tower} until={K.tower + 12} vol={0.25} fadeOut={0.5} />
      <Cue src={`${F}earth-thud.wav`} at={K.pebbleHit - 0.1} vol={0.85} />
      <Cue src={`${F}wood-tak-2.wav`} at={K.pebbleHit + 0.5} vol={0.8} />
      <Cue src={`${I}hard-horror-hit-low.wav`} at={K.pebbleHit + 0.55} vol={0.65} />
      <Cue src={`${GL}signal-interference.mp3`} at={K.watch2Glitch} until={K.watch2Glitch + 4.2} vol={0.45} fadeOut={0.5} />

      {/* Bridge + Corroded Shelter + Cry + 3-Step Counting Calls */}
      <Cue src="sound/ambience/crickets-night-nature.mp3" at={K.watch2Glitch + 4.5} until={K.countPause} vol={0.16} loop fadeIn={0.8} fadeOut={0.2} />
      <Cue src={`${FX}bridge-creak.wav`} at={K.bridge} until={K.shelter} vol={0.34} loop fadeOut={0.4} />
      <Cue src={`${FX}shelter-hinge.wav`} at={K.shelter + 0.5} vol={0.75} />
      <Cue src={`${F}nail-scratch.wav`} at={K.shelterSweep + 2.0} vol={0.65} />
      <Cue src={`${FX}baby-cry-far.wav`} at={K.cryFirst} until={K.count1} vol={0.36} loop fadeOut={0.4} />
      <Cue src={`${FX}walkie-squelch.wav`} at={K.crywait + 22.0} vol={0.75} />
      <Cue src={`${F}clock-tick-tock.mp3`} at={K.countPause} until={K.count3 + 3.0} vol={0.36} loop fadeOut={0.3} />
      <Cue src={`${FX}baby-cry-right.wav`} at={K.count3 + 0.5} until={K.trailgo} vol={0.32} loop fadeOut={0.3} />
      <Cue src="sound/ambience/crickets-night-nature.mp3" at={K.count3 + 3.0} until={K.deadSilence} vol={0.16} loop fadeIn={0.6} fadeOut={0.05} />
      <Cue src="sound/ambience/creepy-cavern-ambience.mp3" at={K.mimic} until={K.js2} vol={0.14} loop fadeIn={0.8} fadeOut={0.1} />
      <Cue src="sound/drones/tactical-drone-ambience.mp3" at={K.ambush} until={K.deadSilence} vol={0.13} loop fadeIn={1.0} fadeOut={0.05} />

      {/* JS1 Wing Burst & Teleport Right */}
      <Cue src={`${FX}twig-ambush.wav`} at={K.js1 - 0.08} vol={0.95} />
      <Cue src={`${F}owl-shriek.mp3`} at={K.js1} until={K.js1 + 1.2} vol={0.85} fadeOut={0.3} />
      <Cue src={`${FX}baby-cry-right.wav`} at={K.js1 + 0.25} until={K.mimic + 6.0} vol={0.52} fadeOut={0.4} />
      <Cue src={`${I}hard-horror-hit-low.wav`} at={K.js1} vol={0.95} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.js1 + 0.45} until={K.mimic + 2.0} vol={0.09} fadeOut={0.6} />

      {/* JS2 Hollow Cedar Predator Roar */}
      <Cue src={`${R}suspense-swell.mp3`} at={K.hollow + 4.5} until={K.js2} vol={0.45} fadeOut={0.05} />
      <Cue src={`${FX}cry-to-predator.wav`} at={K.js2 - 0.62} vol={0.96} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={1.0} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} until={K.js2 + 1.5} vol={0.9} fadeOut={0.5} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.js2 + 0.5} until={K.dropped + 2.5} vol={0.1} fadeOut={0.7} />

      {/* Torch Flicker, Waveform Proof & Climax Silence -> Walkie -> JS3 Imposing Beast */}
      <Cue src={`${FX}torch-click.wav`} at={K.dropped + 3.0} vol={0.8} />
      <Cue src="sound/drones/mystery-heartbeat-transition.mp3" at={K.dropped + 4.0} until={K.climax} vol={0.15} loop fadeIn={1.0} fadeOut={0.3} />
      <Cue src={`${FX}torch-flicker.wav`} at={K.check - 0.2} until={K.loopClue + 3.0} vol={0.32} fadeOut={0.4} />
      <Cue src={`${FX}baby-cry-right.wav`} at={K.loopClue + 1.8} until={K.loopClue + 5.2} vol={0.28} fadeOut={0.3} />
      <Cue src={`${HU}fast-heartbeat.mp3`} at={K.deadSilence} until={K.walkie} vol={0.45} fadeOut={0.2} />
      <Cue src={`${FX}walkie-squelch.wav`} at={K.walkie - 0.1} vol={0.9} />
      <Cue src={`${HU}creature-breath.mp3`} at={K.impose + 0.5} until={K.imposeEyes} vol={0.52} fadeOut={0.4} />
      <Cue src="sound/drones/deep-drums-suspense-swell.mp3" at={K.imposeEyes} until={K.js3} vol={0.22} fadeIn={0.6} fadeOut={0.05} />
      <Cue src={`${FX}imposing-rumble.wav`} at={K.imposeEyes} until={K.js3 + 3.0} vol={0.92} fadeIn={1.2} fadeOut={0.5} />
      <Cue src={`${FX}torch-click.wav`} at={K.impose + 4.2} vol={0.85} />
      <Cue src={`${I}sub-boom.wav`} at={K.js3} vol={1.0} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3} until={K.js3 + 2.2} vol={0.95} fadeOut={0.5} />
      <Cue src={`${HU}monster-scream.mp3`} at={K.js3 + 0.04} until={K.js3 + 1.8} vol={0.62} fadeOut={0.4} />

      {/* Dawn Rescue -> 6:10 AM Search Dogs -> 11-Ft Bark -> Generator Blackout Siege -> Horizon Climax */}
      <Cue src={`${FX}jeep-approach.wav`} at={K.dawn} until={K.dawn + 3.5} vol={0.78} fadeOut={0.4} />
      <Cue src="sound/ambience/nightfall-bell-dog.mp3" at={K.dawn + 3.5} until={K.siege} vol={0.12} loop fadeIn={1.0} fadeOut={0.6} />
      <Cue src={`${F}dog-whimper.wav`} at={K.dogs + 2.0} until={K.dogs + 18.0} vol={0.42} loop fadeOut={0.6} />
      <Cue src={`${F}pen-write.wav`} at={K.siege + 2.5} vol={0.65} />
      <Cue src="sound/drones/low-drone-engine-hum.mp3" at={K.siege + 4.0} until={K.genDead} vol={0.16} loop fadeIn={0.8} fadeOut={0.1} />
      <Cue src={`${GL}power-cut.wav`} at={K.genDead - 0.1} vol={0.95} />
      <Cue src={`${F}knocking-wooden-door.mp3`} at={K.siegeKnock} vol={0.9} />
      <Cue src="sound/drones/low-drone-loop.wav" at={K.horizon} until={K.sting} vol={0.24} loop fadeIn={1.2} fadeOut={0.35} />
      <Cue src="sound/drones/dark-choir-transition.mp3" at={K.windowRise} until={K.sting} vol={0.24} fadeIn={1.0} fadeOut={0.35} />
      <Cue src={`${I}sub-boom.wav`} at={K.windowRise} vol={0.78} />
      <Cue src={`${I}sub-boom.wav`} at={K.finalRule + 4.5} vol={0.85} />

      {/* ===== Director pass (library sounds from sound/ + soundeffect/) ===== */}
      {/* Cold open: woods bed, slow steps on stones, his own breath. */}
      <Cue src="sound/ambience/scary-woods-night.mp3" at={0} until={K.intro} vol={0.12} loop fadeOut={0.25} />
      <Cue src={`${F}walking-on-stones.mp3`} at={0.2} until={4.0} vol={0.16} fadeOut={0.6} />
      <Cue src={`${HU}strong-breathing.mp3`} at={1.0} until={K.intro} vol={0.1} fadeIn={0.6} fadeOut={0.3} />
      {/* Title card bed. */}
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.title} until={K.arrStart} vol={0.28} fadeIn={0.5} fadeOut={0.8} />

      {/* Ch1 dhaba: glasses, tea poured, a raven on the warning, a far dog after it. */}
      <Cue src={`${F}steel-clink.wav`} at={K.dhaba + 2.5} vol={0.5} />
      <Cue src={`${F}glass-slide.wav`} at={s('rs1-dhaba-tea').start + 1.0} vol={0.45} />
      <Cue src={`${F}raven-call.mp3`} at={s('rs1-dhaba-warn1').start - 0.4} vol={0.4} />
      <Cue src={`${R}mysterious-swoosh.mp3`} at={s('rs1-dhaba-warn2').start} vol={0.3} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={s('rs1-dhaba-warn2').end - 0.2} until={s('rs1-dhaba-warn2').end + 3} vol={0.28} fadeOut={0.8} />
      {/* Jeep: drizzle on the roof; a reverse riser into the false brake. */}
      <Cue src="sound/ambience/rain-loop.wav" at={K.jeep} until={K.arrGate} vol={0.12} loop fadeIn={0.6} fadeOut={0.6} />
      <Cue src={`${R}reverse-riser.wav`} at={K.jeepBrake - 1.3} vol={0.35} />
      {/* Gate: mountain wind, a dog far off, the cabin door. */}
      <Cue src="sound/ambience/wind-mountain-top.mp3" at={K.arrGate} until={K.cabin + 2} vol={0.16} loop fadeIn={0.6} fadeOut={0.8} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={K.arrGate + 1.2} until={K.arrGate + 5} vol={0.22} fadeOut={0.8} />
      <Cue src={`${F}creaky-door-open.mp3`} at={K.cabin - 1.6} vol={0.5} />

      {/* Ch2 cabin: lantern flame, the swinging lantern, floorboards, tape REC beep, ice-rain thunder, the latch. */}
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.cabin} until={K.camp} vol={0.14} loop fadeIn={0.5} fadeOut={0.5} />
      <Cue src={`${F}creaky-wood.mp3`} at={K.cabin + 4} vol={0.25} />
      <Cue src={`${F}creaky-wood.mp3`} at={K.cabin + 19} vol={0.2} />
      <Cue src={`${F}wooden-floorboard-creak.mp3`} at={s('rs1-gopal-log1').start - 0.6} vol={0.4} />
      <Cue src={`${GL}rec-beep.wav`} at={K.tapePlay - 0.3} vol={0.45} />
      <Cue src={`${I}impact-thunder.mp3`} at={K.cabRain + 0.4} vol={0.45} />
      <Cue src="sound/ambience/rain-loop.wav" at={K.cabRain} until={K.camp} vol={0.28} loop fadeIn={0.5} fadeOut={0.8} />
      <Cue src={`${F}old-door-lock.mp3`} at={s('rs1-cab-rain').end - 2.2} vol={0.55} />

      {/* Ch3 camp: a cold sting on the red warning; the watch ticking. */}
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.warnRed} vol={0.4} />
      <Cue src={`${F}clock-tick-tock.mp3`} at={K.watch1} until={K.tower} vol={0.22} loop fadeOut={0.3} />

      {/* Ch4 trail: breath in the cold, frost crackling, the relay box, steps to the milestone, a swell into the stones. */}
      <Cue src={`${HU}strong-breathing.mp3`} at={K.tower} until={K.tower + 11} vol={0.14} fadeIn={0.5} fadeOut={1.0} />
      <Cue src={`${F}frost-crackle.wav`} at={K.tower + 6} vol={0.35} />
      <Cue src={`${F}steel-clink.wav`} at={K.towerLed - 1.5} vol={0.4} />
      <Cue src={`${F}walking-on-stones.mp3`} at={K.milestone} until={K.pebbleStart - 1} vol={0.2} fadeOut={0.6} />
      <Cue src={`${R}suspense-swell.mp3`} at={K.pebbleHit - 3.0} until={K.pebbleHit} vol={0.3} fadeOut={0.05} />

      {/* Ch5 bridge: canyon wind, the cable creaking as something unseen walks it; the shelter: tunnel wind, frost, one heartbeat. */}
      <Cue src="sound/ambience/wild-winds-echo.mp3" at={K.bridge} until={K.shelter} vol={0.16} loop fadeIn={0.6} fadeOut={0.6} />
      <Cue src="sound/ambience/damp-cavern-ambience.mp3" at={K.bridge} until={K.shelter} vol={0.1} loop fadeIn={0.8} fadeOut={0.6} />
      <Cue src={`${F}creaky-wood.mp3`} at={s('rs1-bridge-cable').start + 3} vol={0.45} />
      <Cue src={`${F}creaky-wood.mp3`} at={s('rs1-bridge-cable').start + 7} vol={0.5} />
      <Cue src="sound/ambience/horror-wind-tunnel.mp3" at={K.shelter} until={K.crywait} vol={0.12} loop fadeIn={0.6} fadeOut={0.5} />
      <Cue src={`${F}frost-crackle.wav`} at={s('rs1-shelter-cold').start + 2} vol={0.45} />
      <Cue src={`${HU}single-heartbeat.mp3`} at={s('rs1-shelter-cold').end - 0.5} vol={0.5} />

      {/* Ch6 the calls: a slow heartbeat under the held breath; a swish when the figure slips away; a riser + wings into JS1. */}
      <Cue src={`${HU}slow-heartbeat.mp3`} at={K.countPause} until={K.count3} vol={0.3} fadeIn={0.4} fadeOut={0.2} />
      <Cue src={`${R}horror-swish.mp3`} at={K.fogFigure + 5} vol={0.35} />
      <Cue src={`${R}reverse-riser.wav`} at={K.js1 - 1.4} vol={0.4} />
      <Cue src={`${F}wing-flaps.wav`} at={K.js1 + 0.05} vol={0.7} />

      {/* Ch7 mimic: whispers under the echo, bark creaking as the shape climbs, heavy breathing in the bushes, a sting when the eyes stop blinking. */}
      <Cue src={`${HU}whispers.mp3`} at={K.echoWave} until={K.ambush} vol={0.12} fadeIn={0.6} fadeOut={0.4} />
      <Cue src={`${F}creaky-wood.mp3`} at={s('rs1-mist-upright').start + 5} vol={0.4} />
      <Cue src={`${HU}creepy-heavy-breathing.mp3`} at={K.ambush + 2} until={K.muffler} vol={0.18} fadeIn={0.6} fadeOut={0.5} />
      <Cue src="sound/ambience/wild-winds-echo.mp3" at={K.muffler} until={K.hollow} vol={0.13} loop fadeIn={0.5} fadeOut={0.4} />
      <Cue src={`${I}glitchy-suspense-hit.mp3`} at={K.stopBlink + 1.2} vol={0.4} />

      {/* Ch8 the fall: thud + head knock + ringing; the drag in the mud; the phone buzz; leaves above, counted. */}
      <Cue src={`${F}earth-thud.wav`} at={K.dropped + 0.9} vol={0.7} />
      <Cue src={`${HU}head-knock.wav`} at={K.dropped + 1.2} vol={0.7} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.dropped + 1.3} until={K.dropped + 5.5} vol={0.08} fadeOut={1.2} />
      <Cue src={`${F}soil-shift.wav`} at={s('rs1-mud-drag').start + 1} until={s('rs1-mud-drag').start + 6} vol={0.3} fadeOut={0.6} />
      <Cue src={`${F}phone-vibrate.wav`} at={K.phoneNote - 0.5} vol={0.4} />
      <Cue src={`${HU}strong-breathing.mp3`} at={s('rs1-lone-breath').start} until={s('rs1-lone-breath').end} vol={0.16} fadeIn={0.4} fadeOut={0.5} />
      <Cue src={`${F}creaky-wood.mp3`} at={s('rs1-lone-breath').start + 4} vol={0.3} />
      <Cue src={`${F}creaky-wood.mp3`} at={s('rs1-lone-breath').start + 7.2} vol={0.34} />
      <Cue src={`${GL}rec-beep.wav`} at={K.check + 0.2} vol={0.4} />

      {/* Dead silence is near-silence, never digital zero: a barely-there room tone and his own heartbeat
          until the breath behind him. */}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={K.deadSilence} until={K.dawn} vol={0.05} loop fadeIn={0.8} fadeOut={0.4} />
      <Cue src={`${HU}slow-heartbeat.mp3`} at={K.walkie + 1.2} until={K.impose + 0.6} vol={0.3} fadeIn={0.4} fadeOut={0.3} />
      {/* Camp: the fire must be heard crackling under Gopal Da. */}
      <Cue src={`${F}dhuni-fire.wav`} at={K.camp + 0.4} until={K.watch1} vol={0.2} loop fadeIn={0.6} fadeOut={0.6} />
      {/* Ch9 the drop of sap on his shoulder; a terror sweep into JS3. */}
      <Cue src={`${F}well-drip.wav`} at={s('rs1-look-up').start + 4} vol={0.6} />
      <Cue src={`${R}terror-sweep.mp3`} at={K.js3 - 2.5} until={K.js3} vol={0.35} fadeOut={0.05} />

      {/* Ch10 dawn: ravens; the dogs refuse, howl; claws in bark; boarding up; the dead generator; the horizon. */}
      <Cue src={`${F}raven-call.mp3`} at={K.tracks + 2} vol={0.35} />
      <Cue src={`${F}dogs-howling-chorus.mp3`} at={s('rs1-dogs-refuse').start + 0.5} until={s('rs1-dogs-refuse').start + 6} vol={0.3} fadeOut={1.0} />
      <Cue src={`${F}wood-carve.wav`} at={K.barkclue + 3} vol={0.35} />
      <Cue src={`${F}wood-hit.mp3`} at={s('rs1-siege-door').start + 1.5} vol={0.55} />
      <Cue src={`${F}wood-hit.mp3`} at={s('rs1-siege-door').start + 2.6} vol={0.55} />
      <Cue src={`${F}wood-hit.mp3`} at={s('rs1-siege-door').start + 3.7} vol={0.55} />
      <Cue src={`${F}door-key-lock.mp3`} at={s('rs1-siege-door').start + 6} vol={0.5} />
      <Cue src="sound/drones/drone-terror-ambience.mp3" at={K.genDead} until={K.horizon} vol={0.18} fadeIn={0.4} fadeOut={0.6} />
      <Cue src={`${F}diya-ignite.wav`} at={K.genDead + 1.5} vol={0.45} />
      <Cue src={`${R}horror-trailer-long-sweep.mp3`} at={K.windowRise - 1} vol={0.35} />
      <Cue src="sound/drones/large-drone-engine.mp3" at={K.windowRise} until={K.sting} vol={0.2} fadeIn={1.0} fadeOut={0.35} />
      <Cue src={`${I}impact-thunder.mp3`} at={K.windowRise + 6} vol={0.6} />
      <Cue src={`${HU}monster-scream.mp3`} at={K.windowRise + 8} until={K.windowRise + 10} vol={0.25} fadeOut={0.8} />

      {/* Final imposing sting: 1.4 s of nothing; two heartbeats; the stolen voice right outside; its breath on the glass;
          fingers dragged down the pane; a sweep; the hit; ringing into the end card; the end-card bed. */}
      <Cue src={`${HU}single-heartbeat.mp3`} at={K.sting + 0.35} vol={0.55} />
      <Cue src={`${HU}single-heartbeat.mp3`} at={K.sting + 1.05} vol={0.6} />
      <Cue src={`${FX}rs1-aman-lure1.wav`} at={K.stingVoice} vol={0.95} />
      <Cue src={`${HU}creature-breath.mp3`} at={K.stingEye} until={K.stingHit} vol={0.5} fadeIn={0.5} fadeOut={0.1} />
      <Cue src={`${F}nail-scratch.wav`} at={K.stingEye + 1.2} vol={0.55} />
      <Cue src={`${R}terror-sweep.mp3`} at={K.stingHit - 2.0} until={K.stingHit} vol={0.4} fadeOut={0.05} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.stingHit} until={K.stingHit + 1.6} vol={1} fadeOut={0.5} />
      <Cue src={`${I}sub-boom.wav`} at={K.stingHit} vol={1} />
      <Cue src={`${HU}monster-scream.mp3`} at={K.stingHit + 0.03} until={K.stingHit + 1.4} vol={0.55} fadeOut={0.4} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.stingHit + 0.4} until={K.endCard + 1.0} vol={0.07} fadeOut={0.6} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.endCard} until={K.total} vol={0.3} fadeIn={1.0} fadeOut={1.5} />
    </>
  );
};

// ---------- Text, Title Card & Left-Column YouTube EndCard ----------

const YouTubeTitleCard: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - K.title;
  const dur = K.arrStart - K.title;
  const a = (d: number, len = 0.45) => interpolate(lt, [d, d + len], [0, 1], clamp) * interpolate(lt, [dur - 0.45, dur], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#030305', opacity: a(0) }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(180,18,26,0.28) 0%, rgba(0,0,0,0) 62%)' }} />
      <div style={{ ...ytText(210, '#f4f4f4', FONT.title), fontWeight: 400, top: 240, opacity: a(0.1), transform: `scale(${1 + (1 - a(0.1)) * 0.12})`, textShadow: `0 0 42px rgba(179,18,27,0.75), ${OUTLINE}` }}>
        बच्चे की आवाज़
      </div>
      <div style={{ ...ytText(58, '#ff4048'), top: 560, opacity: a(0.55), textShadow: redGlow, letterSpacing: 4 }}>
        REAL SURVIVAL · पूरी कहानी
      </div>
      <div style={{ ...ytText(38, '#cfd8e6'), top: 675, opacity: a(0.9) }}>
        🎧 हेडफ़ोन लगाकर देखें
      </div>
    </AbsoluteFill>
  );
};

const YouTubeEndCard: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - K.endCard;
  const a = (d: number, len = 0.45) => interpolate(lt, [d, d + len], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 28% 50%, #19070a 0%, #030305 72%)' }}>
      <div style={{ ...ytText(130, '#f4f4f4', FONT.title), ...END_COL, fontWeight: 400, top: 90, opacity: a(0.15) }}>
        बच्चे की आवाज़
      </div>
      <div style={{ ...ytText(50, '#ff3b3b'), ...END_COL, top: 280, opacity: a(0.45), textShadow: redGlow, letterSpacing: 4 }}>
        — समाप्त —
      </div>
      <div style={{ ...ytText(40, '#e6eef8'), ...END_COL, top: 380, opacity: a(0.75), lineHeight: 1.35 }}>
        क्या आपने भी रात को जंगल या पहाड़ पर<br />कोई अजीब आवाज़ सुनी है? कमेंट में बताओ 👇
      </div>
      <ChannelName top={545} opacity={a(1.0)} />
      <SubscribeButton t={t} top={670} opacity={a(1.25)} />
      <InstaLine top={835} opacity={a(1.5)} />
    </AbsoluteFill>
  );
};

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  if (t < K.intro) {
    const hk = interpolate(t, [K.hookEnd, K.intro - 0.05], [1, 0], clamp);
    const pop = interpolate(t, [K.pop - 0.05, K.pop + 0.14], [0, 1], clamp);
    els.push(
      <div key="hk" style={{ position: 'absolute', top: 270, left: 160, width: 1600, opacity: hk }}>
        <div style={{ ...ytText(86, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>
          रात को पहाड़ या जंगल में बच्चे का रोना…
        </div>
        <div
          style={{
            ...ytText(96, RED, FONT.title),
            position: 'relative',
            left: 0,
            marginTop: 18,
            opacity: pop,
            textShadow: redGlow,
            transform: `scale(${1.18 - 0.18 * pop})`,
          }}
        >
          तो मदद करने एक क़दम भी मत बढ़ाना।
        </div>
      </div>,
      <div key="hp" style={{ ...ytText(34, '#cfd8e6'), bottom: 72, opacity: hk * 0.85 }}>
        🎧 हेडफ़ोन लगाकर देखें
      </div>,
    );
  }
  // The sting's stolen voice is outside the timeline, so its caption is drawn here (red: it isn't Aman).
  const sv = interpolate(t, [K.stingVoice, K.stingVoice + 0.2, K.stingVoice + 4.7, K.stingVoice + 4.9], [0, 1, 1, 0], clamp);
  if (sv > 0) els.push(
    <div key="sv" style={{ ...ytText(50, '#ff5a5a'), bottom: 56, top: undefined, opacity: sv, textShadow: redGlow }}>
      राघव भाई… पैर फँस गया है… जल्दी ऊपर आ…
    </div>,
  );
  // Chapter tag, top-left (the channel brand sits top-right): a red bar wipes in, the title fades, 4.5 s.
  for (const [at, label] of CHAPTERS) {
    const lt = t - at;
    if (lt < 0 || lt > 4.8) continue;
    const a = interpolate(lt, [0, 0.4, 4.2, 4.8], [0, 1, 1, 0], clamp);
    const bar = interpolate(lt, [0, 0.5], [0, 1], clamp);
    els.push(
      <div key={label} style={{ position: 'absolute', top: 40, left: 56, opacity: a, display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 8, height: 52 * bar, background: RED, boxShadow: '0 0 18px rgba(224,36,46,0.8)' }} />
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 36, color: '#f4f4f4', textShadow: OUTLINE, letterSpacing: 1, transform: `translateX(${(1 - a) * -18}px)` }}>{label}</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const RealSurvivalVideo1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= K.js1 && t < K.js1 + 0.45;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.75;
  const hitS = t >= K.stingHit && t < K.stingHit + 0.5;
  // Handheld gets more nervous once the crying starts (but dead still in the dead-silence beat).
  const tense = t >= K.crywait && t < K.dawn && !(t >= K.deadSilence && t < K.impose);
  const shake = hit3 || hitS ? 36 : hit1 || hit2 ? 28 : t >= K.impose && t < K.js3 ? 6 : t >= K.deadSilence && t < K.impose ? 0.6 : tense ? 4.5 : 2;
  const inIntro = t >= K.intro && t < K.title;
  const inTitle = t >= K.title && t < K.arrStart;
  const inEnd = t >= K.endCard;
  const deadCalm = t >= K.deadSilence && t < K.impose;

  const drift = 1.02 + Math.sin(t * 0.36) * 0.014 + (t >= K.impose && t < K.dawn ? 0.025 : 0);
  const driftX = Math.sin(t * 0.25) * 9;

  return (
    <AbsoluteFill style={{ background: '#020307' }}>
      {!inIntro && !inTitle && !inEnd && (
        <Flicker amount={deadCalm ? 0 : 0.032}>
          <Camera progress={0} zoom={[drift, drift]} x={[driftX, driftX]} shake={shake}>
            <AbsoluteFill style={{ filter: 'brightness(1.2) contrast(1.08)' }}>
              <svg width={1920} height={1080} viewBox="0 0 1920 1080">
                <Shot t={t} />
                <Atmos t={t} />
              </svg>
            </AbsoluteFill>
          </Camera>
        </Flicker>
      )}
      {inIntro && (
        <Sequence from={Math.round(K.intro * fps)} durationInFrames={Math.round(INTRO_SECONDS * fps)}>
          <ChannelIntro />
        </Sequence>
      )}
      {inTitle && <YouTubeTitleCard t={t} />}
      {inEnd && <YouTubeEndCard t={t} />}

      <ColorFlash t={t} at={K.js1} color="#ffffff" peak={0.38} dur={0.18} />
      <ColorFlash t={t} at={K.js2} color="#ff2020" peak={0.32} dur={0.16} />
      <ColorFlash t={t} at={K.js3} color="#ff2020" peak={0.36} dur={0.24} />
      <ColorFlash t={t} at={K.stingHit} color="#ff2020" peak={0.4} dur={0.2} />
      {!inIntro && !inEnd && <Vignette strength={0.8} />}
      {!inIntro && !inEnd && <Grain opacity={0.085} />}
      {!inEnd && !inIntro && !inTitle && <YtCaptions t={t} tl={tl} hidden={t < K.title ? ['rs1-hook'] : []} bottom={56} />}
      <Overlays t={t} />
      {!inIntro && !inEnd && <YtBrand />}
      <SoundDesign />
    </AbsoluteFill>
  );
};
