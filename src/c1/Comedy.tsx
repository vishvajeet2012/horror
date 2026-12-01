// डॉक्टर साहिबा का बर्थडे — Comedy Story 1 (HauntedToons). No narrator: the cartoon cast acts it out.
// Cold open on the wrecked surprise (cake on अपर्णा's face, खन्ना मैम at the door, टर्रू in the bag), freeze,
// rewind 24 hours: the alarm, the last bench (freeze-frame name cards), the frog in the bio lab, lunch on the
// stairs, "ऑपरेशन माइटोकॉन्ड्रिया" on अर्शिता's whiteboard, the birthday morning nobody wishes, the cake in the
// specimen fridge (रिया eats half), the surprise in the dark, back to the cold open, Ma'am tastes the cake,
// the song, the scrapbook and the hug, टर्रू in the bag that night, रिया's CTA and the end card.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/C1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { clamp, ColorFlash } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Bulb, capsule, ell, Frog, Girl, INK, lerp, ln, mixPose, o, POSE, Teacher, type Mood } from '../lib/toon';
import {
  AlarmClock, ArshitaRoom, Beaker, Bed, Bedroom, Book, Classroom, Corridor, Desk, FridgeInside, Lab, LabBench, PartyBg, Stairs, Step, Whiteboard,
} from '../lib/toon-places';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word, m = tl.mouth;
const END = tl.duration;
const ease = (p: number) => p * p * (3 - 2 * p);
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const on = (id: string, t: number) => t >= s(id).start && t < s(id).end;
const between = (t: number, a: number, b: number) => t >= a && t < b;

// ---------- Timing ----------

const K = {
  freeze: s('c-kya').end + 0.15,
  rewind: s('c-kya').end + 1.95,
  ago: s('c-kya').end + 2.65,
  title: s('c-kya').end + 3.85,
  alarm: s('i-mito').start - 2.45,
  klass: s('i-mito').start - 0.15,
  khannaIn: s('i-bermuda').start - 0.6,
  lab: s('l-amphi').start - 0.45,
  frogJump: s('l-mendhak').end + 0.1,
  frogLand: s('l-mendhak').end + 0.8,
  aparnaUp: s('l-scream').start - 0.05,
  aparnaDown: s('l-tarru').start - 0.4,
  frogAway: s('l-petshop').end + 0.25,
  remember: s('l-petshop').end + 0.6,
  lunch: s('u-bday').start - 0.6,
  wink: s('u-cake').end + 0.3,
  spy: s('u-cake').end + 1.9,
  op: s('o-mission').start - 0.5,
  dun: s('o-mushkil').end + 0.1,
  palm: s('o-surprise').end + 0.15,
  proofText: s('o-proof').end + 0.1,
  morning: s('m-athara').start - 0.6,
  gmIn: s('m-gm').start - 1.0,
  riyaIn: s('m-happyb').start - 0.6,
  elbow: s('m-happybio').start - 0.45,
  run: s('m-kuchnahi').start + 0.2,
  montage: s('m-kuchnahi').end + 0.25,
  cloud: s('m-dna').end + 0.1,
  fridgeLab: s('f-yahan').start - 1.2,
  fridgeIn: s('f-yahan').start - 0.1,
  fridge2: s('f-yahan').end + 0.2,
  arshitaOut: s('f-mari').end + 0.5,
  finger: s('f-ungli').start + 0.9,
  later: s('f-ungli').end + 0.25,
  halfCake: s('f-aadha').start - 0.6,
  aadha2: s('f-aadha').start + 0.15,
  idea: w('f-cross', 'बोलेंगे'),
  peek: s('f-cross').end + 0.45,
  corridor: s('s-chal').start - 0.8,
  dark: s('s-chal').end + 0.45,
  candle: s('s-surpri-a').start - 0.15,
  splat: s('s-surpri-a').start + 0.6,
  lightsOn: s('s-surpri-a').start + 1.4,
  khannaClose: s('k-chhipkali').start - 0.15,
  arshitaClose: s('k-trust').start - 0.15,
  taste: s('k-quality').start - 0.2,
  song: s('k-quality').end + 0.55,
  dil: s('d-power').start - 0.7,
  hug: s('d-power').end + 0.2,
  tag: s('t-scream').start - 2.6,
  frogOut: s('t-scream').start - 0.75,
  msg: s('t-scream').end + 0.45,
  cta: s('cta').start - 0.4,
  end: s('cta').end + 0.25,
};
// Freeze-frame name cards: the picture stops, the card slides in.
const FREEZES: [number, number][] = [
  [K.freeze, K.rewind],
  [s('i-resign').end + 0.15, s('i-trust').start - 0.15],
  [s('i-sorry').end + 0.15, s('i-riya').start - 0.15],
  [s('i-paratha').end + 0.15, s('i-bermuda').start - 0.6],
  [s('i-bermuda').end + 0.1, K.lab - 0.1],
];
const frozenAt = (t: number) => {
  for (const [a, b] of FREEZES) if (t >= a && t < b) return a;
  return t;
};

// ---------- Camera ----------

type CamKey = [number, number, number, number, number?];
const cam = (keys: CamKey[], t: number) => {
  let z = keys[0][1], fx = keys[0][2], fy = keys[0][3];
  for (const [t0, kz, kx, ky, d = 0.5] of keys) {
    if (t < t0) break;
    const p = ease(prog(t, t0, t0 + d));
    z = lerp(z, kz, p); fx = lerp(fx, kx, p); fy = lerp(fy, ky, p);
  }
  return `translate(540 960) scale(${z}) translate(${-fx} ${-fy})`;
};
const shake = (t: number, amt: number) => `translate(${Math.sin(t * 53) * amt} ${Math.cos(t * 47) * amt})`;
// A hop along an arc from (x0,y0) to (x1,y1); `jump` (0..1) drives the frog's squash.
const hop = (t: number, t0: number, dur: number, x0: number, y0: number, x1: number, y1: number, h: number) => {
  const p = prog(t, t0, t0 + dur);
  return { x: lerp(x0, x1, p), y: lerp(y0, y1, p) - Math.sin(p * Math.PI) * h, jump: p > 0 && p < 1 ? p : 0 };
};

// ---------- Shared pieces ----------

// अपर्णा's school bag (the frog peeks out of it in the cold open; it jumps out of it at night).
const Bag: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 -60 C -120 -100 120 -100 120 -60 L 130 90 C 130 110 -130 110 -130 90 Z" {...o('#c0742f', 5)} />
    <path d={`M -120 -60 C -120 -100 120 -100 120 -60 L 110 ${20 - 110 * open} L -110 ${20 - 110 * open} Z`} {...o('#a25e22', 5)} />
    <path d={capsule([-40, 10 - 110 * open], [40, 10 - 110 * open], 10)} {...o('#ffd23f', 3)} />
  </g>
);

// The tableau the story starts and ends on: lights on in the lab, cake on अपर्णा's face, Ma'am at the fridge.
const Tableau: React.FC<{
  t: number; ma?: { mood?: 'stern' | 'raised' | 'smile' | 'shock'; talk?: number; glint?: number }; riyaTalk?: number; riyaMood?: Mood;
  arTalk?: number; arMood?: Mood; sweat?: number; look?: number; frogPeek?: boolean;
}> = ({ t, ma = {}, riyaTalk = 0, riyaMood = 'shock', arTalk = 0, arMood = 'shock', sweat = 0, look = 0, frogPeek = true }) => (
  <g>
    <Lab t={t} fridge={false} />
    <Teacher x={880} y={860} s={0.74} t={t} mood={ma.mood ?? 'stern'} talk={ma.talk ?? 0} down={1} glint={ma.glint ?? 0} look={-0.6} pose={POSE.hips} />
    <Girl who="arshita" x={225} y={1190} s={0.8} t={t} mood={arMood} talk={arTalk} pose={POSE.cake} cake="crumbs" sweat={sweat} look={arTalk > 0 ? 1 : look} />
    <Girl who="riya" x={850} y={1220} s={0.78} t={t} mood={riyaMood} talk={riyaTalk} pose={riyaTalk > 0 ? POSE.down : POSE.up} choco sweat={sweat} look={look} />
    <Girl who="aparna" x={540} y={1110} s={0.92} t={t} mood="shock" pose={POSE.cheeks} cakeFace sweat={sweat} look={look} />
    <LabBench y={1500} />
    <Bag x={700} y={1430} s={0.75} open={0.6} />
    {frogPeek && <g transform="translate(700 1392) scale(0.7)"><Frog x={0} y={0} t={t} look={-0.5} /></g>}
  </g>
);

// Only eyes in the dark lab: white ovals, pupils, a blink.
const DarkEyes: React.FC<{ x: number; y: number; s?: number; t: number; look?: number; lookY?: number; wide?: boolean; seed?: number }> = ({ x, y, s = 1, t, look = 0, lookY = 0, wide, seed = 0 }) => {
  const shut = (t + seed) % 3.1 < 0.12 && !wide;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 1].map((sg) => shut
        ? <path key={sg} d={`M ${sg * 42 - 24} 0 C ${sg * 42 - 12} 10 ${sg * 42 + 12} 10 ${sg * 42 + 24} 0`} {...ln(7, '#ffffff')} />
        : (
          <g key={sg}>
            <path d={ell(sg * 42, 0, wide ? 30 : 25, wide ? 38 : 30)} fill="#ffffff" />
            <path d={ell(sg * 42 + look * 9, 2 + lookY * 10, wide ? 9 : 13)} fill="#05070c" />
          </g>
        ))}
    </g>
  );
};

const Scrapbook: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-110} width={300} height={220} rx={12} {...o('#ff9cc4', 6)} />
    <rect x={-130} y={-90} width={260} height={180} rx={8} {...o('#fff6e8', 3)} />
    <text x={0} y={-40} textAnchor="middle" fontFamily="Baloo2" fontWeight={800} fontSize={30} fill="#3fa66a">NCERT — क्लास 12</text>
    <text x={0} y={10} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={34} fill={INK}>चैप्टर: हम तीन</text>
    {[-70, 0, 70].map((dx) => <path key={dx} d="M 0 18 C -12 6 -14 -6 -4 -6 C 0 -6 0 -2 0 0 C 0 -2 0 -6 4 -6 C 14 -6 12 6 0 18 Z" transform={`translate(${dx} 50) scale(1.4)`} {...o('#ff6b9a', 2)} />)}
  </g>
);

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t: tReal }) => {
  const t = frozenAt(tReal);
  const ap = m('APARNA', t), ar = m('ARSHITA', t), ri = m('RIYA', t), kh = m('KHANNA', t);

  // Cold open: the tableau, Ma'am's line, freeze; rewind; "24 घंटे पहले"; title.
  if (t < K.rewind) {
    return (
      <g transform={cam([[0, 1.08, 540, 1060], [0.2, 1.0, 540, 960, 3]], t)}>
        <Tableau t={t} ma={{ talk: kh, glint: interpolate(t, [0.2, 0.5, 0.9], [0, 1, 0], clamp) }} />
      </g>
    );
  }
  if (t < K.ago) {
    // Rewind: the tableau shudders backwards under VHS lines.
    const p = prog(t, K.rewind, K.ago);
    return (
      <g>
        <g transform={`translate(${Math.sin(p * 40) * 30} 0)`}><Tableau t={K.freeze - p * 2} /></g>
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={0} y={((i * 211 + p * 4000) % 1920)} width={1080} height={10 + (i % 3) * 8} fill="#ffffff" opacity={0.35} />)}
      </g>
    );
  }
  if (t < K.alarm) return <PartyBg t={t} />;

  // Morning alarm: snooze, snooze, snooze…
  if (t < K.klass) {
    const smack = Math.floor((t - K.alarm) / 0.165) % 2 === 1;
    return (
      <g>
        <Bedroom t={t} />
        <AlarmClock x={190} y={880} t={t} ring={1} s={0.9} />
        <g transform="translate(330 1170) rotate(-78)"><Girl who="aparna" x={0} y={0} s={0.82} t={t} mood="sleep" noBlink /></g>
        <path d="M 450 1040 C 560 990 780 980 1060 1010 L 1060 1920 L 250 1920 L 250 1400 C 340 1360 420 1250 450 1040 Z" {...o('#7bd0ff', 6)} />
        {[480, 640, 800, 960].map((x) => <path key={x} d={`M ${x} ${1030 + (x - 480) * -0.02} L ${x} 1920`} {...ln(4, '#5fb6e8')} />)}
        <path d={capsule([330, 1230], smack ? [196, 900] : [230, 1040], 24)} {...o('#f6c7a1')} />
        <path d={ell(smack ? 196 : 230, smack ? 892 : 1030, 30, 26)} {...o('#f6c7a1')} />
      </g>
    );
  }

  // The last bench.
  if (t < K.khannaIn) {
    const drop = ease(prog(t, s('i-mito').start - 0.3, s('i-mito').start)) * (1 - ease(prog(t, s('i-aath').start + 1.2, s('i-aath').start + 2.2)));
    const riyaShot = t >= s('i-riya').start - 0.3;
    const keys: CamKey[] = [
      [K.klass, 1.0, 540, 960], [s('i-mito').start, 1.12, 540, 1150, 1],
      [FREEZES[1][0], 1.6, 540, 1050, 0.25], [FREEZES[1][1], 1.15, 420, 1150, 0.4],
      [FREEZES[2][0], 1.65, 250, 1090, 0.25], [FREEZES[2][1], 1.2, 700, 1150, 0.4],
      [s('i-paratha').start - 0.2, 1.45, 820, 1110, 0.6], [FREEZES[3][0], 1.7, 830, 1090, 0.25],
    ];
    return (
      <g transform={cam(keys, tReal)}>
        <Classroom t={t} />
        <Girl who="arshita" x={250} y={1130} s={0.8} t={t} mood={on('i-sorry', t) || between(t, s('i-sorry').start, FREEZES[2][1]) ? 'guilty' : on('i-aath', t) ? 'sly' : 'happy'} talk={ar}
          pose={t >= s('i-trust').start - 0.4 && t < s('i-riya').start ? POSE.marker : POSE.desk} look={riyaShot ? 1 : 0.6} />
        <Girl who="riya" x={830} y={1130} s={0.8} t={t} mood={ri > 0 ? 'happy' : 'chew'} talk={ri} pose={POSE.tiffin} look={-0.5} />
        <Girl who="aparna" x={540} y={1100} s={0.88} t={t} talk={ap}
          mood={on('i-riya', t) ? 'shock' : on('i-pichla', t) || between(t, s('i-pichla').start, s('i-sorry').end + 2) ? 'sly' : t < s('i-trust').start ? 'tired' : 'neutral'}
          headY={drop * 210} tilt={drop * -22} pose={POSE.desk} look={riyaShot ? 1 : on('i-trust', t) || on('i-pichla', t) ? -1 : 0} />
        <Desk y={1440} />
      </g>
    );
  }
  // Khanna Ma'am at the classroom door.
  if (t < K.lab) {
    const down = ease(prog(t, K.khannaIn, K.khannaIn + 0.4));
    const point = ease(prog(t, w('i-bermuda', 'चलो') - 0.2, w('i-bermuda', 'चलो') + 0.2));
    return (
      <g transform={cam([[K.khannaIn, 1.05, 540, 1000], [FREEZES[4][0], 1.25, 540, 960, 0.25]], tReal)}>
        <Classroom t={t} />
        <rect x={720} y={500} width={300} height={1420} {...o('#c98a4b', 8)} />
        <Teacher x={540} y={1040} s={1.25} t={t} mood={t > w('i-bermuda', 'चलो') ? 'raised' : 'stern'} talk={kh} down={down}
          glint={interpolate(t, [K.khannaIn + 0.3, K.khannaIn + 0.5, K.khannaIn + 0.9], [0, 1, 0], clamp)} pose={mixPose(POSE.down, POSE.point, point)} look={0} />
      </g>
    );
  }

  // Bio lab: the question, the frog, अपर्णा on the bench.
  if (t < K.lunch) {
    const up = ease(prog(t, K.aparnaUp, K.aparnaUp + 0.25)) * (1 - ease(prog(t, K.aparnaDown, K.aparnaDown + 0.4)));
    const jump = hop(t, K.frogJump, K.frogLand - K.frogJump, 880, 560, 690, 1395, 160);
    const away1 = hop(t, K.frogAway, 0.45, 690, 1395, 850, 1395, 110), away2 = hop(t, K.frogAway + 0.6, 0.5, 850, 1395, 1150, 1380, 140);
    const fr = t < K.frogJump ? null : t < K.frogLand ? jump : t < K.frogAway ? { x: 690, y: 1395, jump: 0 } : t < K.frogAway + 0.6 ? away1 : away2;
    const croak = t >= K.frogLand && t < K.frogLand + 0.4 ? Math.sin(prog(t, K.frogLand, K.frogLand + 0.4) * Math.PI) : 0;
    const keys: CamKey[] = [
      [K.lab, 1.0, 540, 960], [s('l-amphi').start, 1.12, 420, 1060, 0.6], [s('l-mendhak').start, 1.15, 640, 1100, 0.4],
      [K.frogJump, 1.0, 540, 960, 0.4], [s('l-insaan').start, 1.12, 640, 1000, 0.6], [s('l-tarru').start, 1.25, 760, 1180, 0.6],
      [s('l-petshop').start, 1.22, 330, 1060, 0.6], [K.frogAway, 1.0, 540, 960, 0.8],
    ];
    const aparnaMood: Mood = t >= K.aparnaUp && t < s('l-insaan').start ? 'scream' : on('l-insaan', t) ? 'serious' : t >= K.aparnaUp && t < K.aparnaDown ? 'worried' : 'happy';
    return (
      <g transform={`${cam(keys, t)} ${on('l-scream', t) ? shake(t, 7) : ''}`}>
        <Lab t={t} />
        <Teacher x={200} y={1010} s={0.82} t={t} mood={on('l-petshop', t) ? 'raised' : 'stern'} talk={kh} down={on('l-petshop', t) ? 1 : 0.3}
          glint={interpolate(t, [s('l-petshop').start, s('l-petshop').start + 0.2, s('l-petshop').start + 0.6], [0, 1, 0], clamp)}
          pose={on('l-amphi', t) ? POSE.point : POSE.down} look={0.8} />
        <Girl who="arshita" x={450} y={1170} s={0.7} t={t} mood={on('l-doctor', t) ? 'laugh' : 'happy'} talk={ar} pose={POSE.desk} look={1} />
        <Girl who="riya" x={905} y={1180} s={0.7} t={t} mood={on('l-tarru', t) ? 'dreamy' : 'neutral'} talk={ri}
          pose={t >= s('l-tarru').start - 0.3 && t < s('l-petshop').end ? POSE.reach : POSE.desk} flip look={fr ? 1 : 0} />
        <Girl who="aparna" x={690} y={1120 - up * 200} s={0.78} t={t} mood={aparnaMood} talk={ap}
          pose={on('l-insaan', t) ? POSE.fists : up > 0.1 ? POSE.up : POSE.desk} look={up > 0.1 ? 0.3 : -0.6} />
        <LabBench y={1450} />
        <Beaker x={520} y={1452} />
        <Beaker x={880} y={1452} c="#b6f0c0" />
        <Book x={690} y={1452} />
        {fr && <Frog x={fr.x} y={fr.y} s={0.62} t={t} jump={fr.jump} croak={croak} look={on('l-tarru', t) ? 1 : -0.4} flip={t >= K.frogAway} />}
      </g>
    );
  }

  // Lunch on the stairs; the wink.
  if (t < K.op) {
    const wink = t >= K.wink && t < K.wink + 0.45 ? 1 : 0;
    const both = (t >= K.wink + 0.7 && t < K.wink + 0.95) || (t >= K.wink + 1.15 && t < K.wink + 1.4) ? 1 : 0;
    return (
      <g transform={cam([[K.lunch, 1.0, 540, 960], [s('u-cake').start, 1.18, 700, 1120, 0.5], [K.wink - 0.1, 1.25, 540, 1120, 0.3]], t)}>
        <Stairs />
        <Girl who="arshita" x={230} y={1150} s={0.82} t={t} mood={t >= K.wink ? 'sly' : 'neutral'} talk={ar} pose={POSE.desk} look={t >= K.wink - 0.4 ? 1 : 0.5} winkR={wink} />
        <Girl who="aparna" x={540} y={1110} s={0.88} t={t} mood={on('u-bday', t) ? 'serious' : 'neutral'} talk={ap} pose={POSE.desk} lookY={t >= K.wink ? 1 : 0} look={on('u-cake', t) ? 1 : 0} />
        <Girl who="riya" x={850} y={1150} s={0.82} t={t} mood={on('u-cake', t) || between(t, s('u-cake').end, K.wink + 0.5) ? 'sad' : t >= K.wink ? 'happy' : 'chew'} talk={ri}
          pose={POSE.poori} winkL={both} winkR={both} look={t >= K.wink ? -1 : 0} tears={on('u-cake', t) ? 0.6 : 0} />
        <Step y={1470} />
        {t >= K.spy && <rect width={1080} height={1920} fill="#1a0f2e" opacity={0.45 * ease(prog(t, K.spy, K.spy + 0.3))} />}
      </g>
    );
  }

  // Operation माइटोकॉन्ड्रिया in अर्शिता's room.
  if (t < K.morning) {
    const steps = ['स्टेप वन', 'स्टेप टू', 'स्टेप थ्री'].filter((x) => t >= w('o-steps', x)).length;
    const ticks = ['स्टेप टू', 'स्टेप थ्री'].filter((x) => t >= w('o-steps', x) - 0.2).length + (t >= s('o-steps').end + 0.2 ? 1 : 0);
    const writing = t >= s('o-steps').start - 0.2 && t < s('o-steps').end;
    const chipsDrop = prog(t, K.dun, K.dun + 0.5);
    const palm = t >= K.palm && t < s('o-proof').end;
    const keys: CamKey[] = [
      [K.op, 1.0, 540, 960], [s('o-mission').start, 1.08, 540, 900, 0.6], [s('o-steps').start, 1.05, 520, 760, 0.6],
      [s('o-kaam').start, 1.1, 600, 1050, 0.5], [K.dun, 1.75, 820, 1130, 0.15], [K.dun + 1.6, 1.08, 560, 1000, 0.5],
      [K.palm, 1.3, 380, 1000, 0.25], [s('o-proof').end, 1.0, 540, 960, 0.5],
    ];
    return (
      <g transform={cam(keys, t)}>
        <ArshitaRoom t={t} />
        <Whiteboard title={t >= w('o-mission', 'ऑपरेशन') ? 1 : 0} steps={steps} ticks={Math.min(steps, ticks)} />
        <Girl who="arshita" x={330} y={1080} s={0.95} t={t} talk={ar}
          mood={palm ? 'tired' : on('o-mushkil', t) ? 'serious' : on('o-power', t) || on('o-shabash', t) ? 'proud' : on('o-mission', t) ? 'sly' : 'happy'}
          pose={palm && t < s('o-proof').start + 0.6 ? POSE.facepalm : writing ? POSE.board : POSE.marker} look={writing ? -0.5 : 0.8} />
        <Girl who="riya" x={810} y={1270} s={0.85} t={t} talk={ri} flip
          mood={on('o-shukr', t) ? 'sleep' : between(t, K.dun, K.dun + 1.6) ? 'shock' : on('o-surprise', t) ? 'proud' : ri > 0 ? 'happy' : t > K.dun ? 'worried' : 'chew'}
          pose={t >= K.dun ? POSE.down : POSE.chips} look={0.6} />
        {chipsDrop > 0 && chipsDrop < 1 && <path d="M -62 -110 L 62 -110 L 62 40 L -62 40 Z" transform={`translate(${790 + 60 * chipsDrop} ${1340 + 260 * chipsDrop * chipsDrop}) rotate(${chipsDrop * 160}) scale(0.85)`} {...o('#ffcf3f')} />}
        <Bed y={1490} />
      </g>
    );
  }

  // Birthday morning in the corridor: nobody wishes, रिया nearly bursts, the elbow.
  if (t < K.montage) {
    const walkIn = ease(prog(t, K.morning, K.morning + 1.1));
    const arX = t < K.run ? lerp(1300, 900, ease(prog(t, K.gmIn, K.gmIn + 0.9))) : lerp(900, 1500, ease(prog(t, K.run + 0.3, K.run + 1.1)));
    const riY = lerp(1700, 1130, ease(prog(t, K.riyaIn, K.riyaIn + 0.35)));
    const riX = t < K.run ? 640 + (t >= K.elbow && t < K.elbow + 0.3 ? -40 : 0) : lerp(640, 1400, ease(prog(t, K.run, K.run + 0.8)));
    const bob = (v: number) => Math.abs(Math.sin(t * 9)) * 10 * v;
    const holding = t >= K.riyaIn && t < s('m-happybio').start;
    return (
      <g transform={cam([[K.morning, 1.0, 540, 960], [s('m-happyb').start, 1.12, 600, 1060, 0.6]], t)}>
        <Corridor t={t} />
        <Girl who="aparna" x={lerp(-150, 330, walkIn)} y={1120 - bob(walkIn < 1 ? 1 : 0)} s={0.9} t={t} talk={ap}
          mood={on('m-bio', t) ? 'worried' : t > s('m-gm').end ? 'shock' : 'happy'} pose={POSE.down} look={t > K.gmIn ? 1 : 0.4} />
        {t >= K.riyaIn && <Girl who="riya" x={riX} y={riY} s={0.84} t={t} talk={holding ? ri * 0.4 : ri} red={holding ? 1 : 0}
          mood={holding && ri < 0.05 ? 'puff' : on('m-happybio', t) ? 'happy' : on('m-kuchnahi', t) ? 'scream' : 'worried'} pose={POSE.down} look={-1}
          tilt={t >= K.elbow && t < K.elbow + 0.4 ? -12 : 0} />}
        {t >= K.gmIn && <Girl who="arshita" x={arX} y={1130 - (t < K.gmIn + 0.9 ? bob(1) : 0)} s={0.86} t={t} talk={ar} flip
          mood="sly" pose={between(t, K.elbow, K.elbow + 0.5) ? POSE.elbow : POSE.down} look={-1} />}
      </g>
    );
  }
  // Montage: the periods tick by, nobody wishes; the rain cloud.
  if (t < K.fridgeLab) {
    const spin = (t - K.montage) * 900;
    return (
      <g transform={cam([[K.montage, 1.0, 540, 960], [s('m-dna').start, 1.2, 540, 1080, 1.5]], t)}>
        <Classroom t={t} />
        <path d={`M 930 820 L ${930 + Math.sin((spin * Math.PI) / 180) * 42} ${820 - Math.cos((spin * Math.PI) / 180) * 42}`} {...ln(6)} />
        <Girl who="aparna" x={540} y={1100} s={0.9} t={t} mood="sad" talk={ap} pose={POSE.chin} tilt={-8} look={-0.3} lookY={0.6} />
        <Desk y={1440} />
        {t >= K.cloud && (
          <g transform={`translate(540 ${lerp(600, 760, ease(prog(t, K.cloud, K.cloud + 0.5)))})`}>
            {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${-90 + i * 26} ${40 + ((t * 500 + i * 37) % 160)} l -4 22`} {...ln(4, '#5aa0d8')} />)}
            <path d="M -120 30 C -150 30 -150 -20 -110 -20 C -110 -70 -40 -80 -20 -40 C 0 -90 90 -80 90 -20 C 140 -24 140 30 100 30 Z" {...o('#9aa6b8', 5)} />
          </g>
        )}
      </g>
    );
  }

  // The cake goes into the specimen fridge.
  if (t < K.corridor) {
    const twoShot = (cakeLeft: boolean, arIn: boolean) => (
      <g transform={cam([[K.fridgeLab, 1.0, 540, 960], [s('f-chhipkali').start, 1.18, 560, 1080, 0.5]], t)}>
        <Lab t={t} />
        {arIn && <Girl who="arshita" x={t < K.halfCake ? lerp(420, -300, ease(prog(t, K.arshitaOut, K.arshitaOut + 0.8))) : 420} y={1150} s={0.85} t={t} talk={ar}
          mood={on('f-aadha', t) ? 'scream' : t >= K.idea ? 'proud' : on('f-mari', t) ? 'tired' : on('f-yahan', t) ? 'sly' : 'worried'} pose={POSE.down} look={1} />}
        <Girl who="riya" x={710} y={1170} s={0.82} t={t} talk={ri} choco={t >= K.halfCake}
          mood={on('f-ungli', t) ? 'sly' : t >= K.halfCake ? 'guilty' : on('f-chhipkali', t) ? 'worried' : 'neutral'} pose={POSE.down} look={cakeLeft ? -1 : 0.6} />
        <LabBench y={1460} />
        {t >= K.idea && t < s('f-cross').end + 0.3 && <Bulb x={420} y={760} p={ease(prog(t, K.idea, K.idea + 0.3))} />}
      </g>
    );
    if (t < K.fridgeIn) return twoShot(false, true);
    if (t < K.fridge2) {
      // अर्शिता's hand sliding the cake in next to the lizard jar.
      const p = ease(prog(t, K.fridgeIn, K.fridgeIn + 1.2));
      return (
        <g>
          <FridgeInside t={t} cake="full" />
          <path d={capsule([1180, 1500], [lerp(780, 1120, p), lerp(1080, 1400, p)], 40)} {...o('#f6c7a1')} />
        </g>
      );
    }
    if (t < K.finger) return twoShot(false, t < K.arshitaOut + 1);
    if (t < K.later) {
      // रिया's finger, "just one", towards the icing.
      const p = ease(prog(t, K.finger, s('f-ungli').end));
      return (
        <g>
          <FridgeInside t={t} cake="full" />
          <path d={capsule([1160, 1560], [lerp(1060, 800, p), lerp(1350, 1010, p)], 34)} {...o('#f6c7a1')} />
          <path d={capsule([lerp(1040, 780, p), lerp(1330, 990, p)], [lerp(1000, 740, p), lerp(1300, 960, p)], 12)} {...o('#f6c7a1')} />
        </g>
      );
    }
    if (t < K.halfCake) return <PartyBg t={t} />;
    if (t < K.aadha2) return <FridgeInside t={t} cake="half" />;
    if (t < K.peek) return twoShot(false, true);
    // Under the fridge: two eyes in the dark gap.
    const eyesUp = ease(prog(t, K.peek + 0.3, K.peek + 0.8));
    return (
      <g>
        <rect width={1080} height={1920} fill="#d6ecff" />
        <rect x={0} y={1500} width={1080} height={420} fill="#b9c9da" />
        <rect x={40} y={200} width={1000} height={1180} rx={40} {...o('#f4f7fb', 8)} />
        <rect x={60} y={1380} width={960} height={120} fill="#1b1f2a" />
        <g opacity={eyesUp}>
          <DarkEyes x={540} y={1440} s={0.9} t={t} look={-0.3} seed={1} />
        </g>
        <rect x={40} y={1500} width={1000} height={30} fill="#9fb0c2" />
      </g>
    );
  }

  // रिया the robot fetches अपर्णा; the dark lab; the surprise.
  if (t < K.dark) {
    const walkP = prog(t, K.corridor, s('s-chal').start + 1.8);
    const step = Math.floor(t / 0.32) % 2;
    return (
      <g transform={cam([[K.corridor, 1.0, 540, 960], [s('s-chal').start + 2, 1.12, 540, 1060, 0.6]], t)}>
        <Corridor t={t} />
        <Girl who="aparna" x={330} y={1120} s={0.9} t={t} mood={on('s-chal', t) && t > w('s-chal', 'केक') ? 'sly' : 'worried'} pose={POSE.down} look={1} />
        <Girl who="riya" x={lerp(1250, 720, walkP)} y={1130 + (walkP < 1 ? step * 6 : 0)} s={0.86} t={t} talk={ri} flip mood="worried" sweat={1}
          pose={walkP < 1 ? (step ? POSE.robotA : POSE.robotB) : POSE.down} look={-1} />
      </g>
    );
  }
  if (t < K.lightsOn) {
    const scream = t >= s('s-scream').start;
    const frogEyes = t >= s('s-pair').end - 0.6;
    const candle = t >= K.candle;
    const flash = t >= K.splat && t < K.splat + 0.12;
    if (flash) return <rect width={1080} height={1920} fill="#ffffff" />;
    return (
      <g transform={scream ? shake(t, 10) : undefined}>
        <rect width={1080} height={1920} fill="#05070c" />
        <path d="M 0 1920 L 0 1300 L 260 1340 L 420 1920 Z" fill="#fff6c9" opacity={0.12} />
        <DarkEyes x={540} y={1000} s={1.1} t={t} wide={scream} seed={0.4}
          look={on('s-mam', t) ? Math.sin(t * 3) : 0} lookY={t >= s('s-pair').start && !scream ? 1 : 0} />
        {frogEyes && <DarkEyes x={600} y={1660} s={0.55} t={t} look={-0.4} seed={1.7} />}
        {candle && (
          <g>
            <DarkEyes x={lerp(-100, 250, ease(prog(t, K.candle, K.candle + 0.3)))} y={1080} s={0.95} t={t} wide seed={2} />
            <DarkEyes x={lerp(1180, 830, ease(prog(t, K.candle, K.candle + 0.3)))} y={1100} s={0.9} t={t} wide seed={3} />
            <g transform={`translate(${lerp(120, 470, ease(prog(t, K.candle, K.splat)))} 1250)`}>
              <path d={ell(0, 0, 120)} fill="#ffb627" opacity={0.18} />
              <path d="M 0 -40 C 16 -22 16 -6 0 0 C -16 -6 -16 -22 0 -40 Z" fill="#ffb627" />
            </g>
          </g>
        )}
      </g>
    );
  }

  // Lights on: back to the cold open. Ma'am, the 3-second silence, रिया confesses.
  if (t < K.khannaClose) {
    const silence = between(t, s('k-kya').end, s('k-saans').start);
    return (
      <g transform={`${cam([[K.lightsOn, 1.0, 540, 960], [s('k-saans').start, 1.2, 760, 1080, 0.4]], t)} ${on('k-saans', t) ? shake(t, 3) : ''}`}>
        <Tableau t={t} ma={{ talk: kh, glint: interpolate(t, [K.lightsOn + 0.2, K.lightsOn + 0.4, K.lightsOn + 0.8], [0, 1, 0], clamp) }}
          riyaTalk={ri} riyaMood={on('k-saans', t) ? 'scream' : 'shock'} sweat={silence || t >= s('k-saans').start ? 1 : 0} look={on('k-saans', t) ? 0.8 : 0} />
      </g>
    );
  }
  if (t < K.arshitaClose) {
    return (
      <g transform={cam([[K.khannaClose, 1.0, 540, 960]], t)}>
        <Lab t={t} fridge={false} />
        <Teacher x={540} y={1060} s={1.25} t={t} mood="raised" talk={kh} down={1} pose={POSE.hips} />
      </g>
    );
  }
  if (t < K.taste) {
    return (
      <g transform={cam([[K.arshitaClose, 1.45, 260, 1080]], t)}>
        <Tableau t={t} sweat={1} look={-0.6} arTalk={ar} arMood="happy" />
      </g>
    );
  }
  if (t < K.song) {
    // Ma'am takes a fingerful of cake off अपर्णा's cheek and tastes it.
    const reach = ease(prog(t, K.taste, K.taste + 0.6)), toMouth = ease(prog(t, K.taste + 0.8, K.taste + 1.3)), done = ease(prog(t, K.taste + 2.0, K.taste + 2.5));
    const pose = mixPose(mixPose(mixPose(POSE.down, { l: POSE.down.l, r: [260, 250, 300, 100], rh: 'point' }, reach), { l: POSE.down.l, r: [190, 340, 30, 124], rh: 'fist' }, toMouth), POSE.down, done);
    const strict = t >= w('k-quality', '…और कल') - 0.1;
    return (
      <g transform={cam([[K.taste, 1.0, 540, 960]], t)}>
        <Lab t={t} fridge={false} />
        <Girl who="aparna" x={770} y={1130} s={0.98} t={t} mood={t > w('k-quality', 'हैप्पी') ? 'happy' : 'shock'} cakeFace pose={POSE.down} look={-1} />
        <Teacher x={320} y={1080} s={1.02} t={t} talk={kh} down={strict ? 1 : 0.4} look={1}
          mood={strict ? 'stern' : t > w('k-quality', 'हैप्पी') ? 'smile' : t > K.taste + 1.3 && kh < 0.05 ? 'chew' : 'raised'}
          glint={interpolate(t, [w('k-quality', '…और कल'), w('k-quality', '…और कल') + 0.2, w('k-quality', '…और कल') + 0.6], [0, 1, 0], clamp)} pose={pose} />
        <LabBench y={1520} />
      </g>
    );
  }

  // The birthday song: everyone, confetti, टर्रू croaking along on अपर्णा's head.
  if (t < K.dil) {
    const beat = Math.abs(Math.sin((t - K.song) * Math.PI / 0.84));
    return (
      <g transform={cam([[K.song, 1.0, 540, 960]], t)}>
        <Lab t={t} fridge={false} />
        <Teacher x={880} y={880} s={0.72} t={t} mood="smile" pose={POSE.down} />
        <Girl who="arshita" x={225} y={1190 - beat * 14} s={0.8} t={t} mood="laugh" pose={POSE.up} />
        <Girl who="riya" x={850} y={1210 - beat * 14} s={0.78} t={t} mood={ri > 0 ? 'yell' : 'laugh'} talk={ri} pose={POSE.up} choco />
        <Girl who="aparna" x={540} y={1110 - beat * 8} s={0.92} t={t} mood="laugh" cakeFace pose={POSE.down}
          frog={<g transform="translate(0 -170) scale(0.85)"><Frog x={0} y={0} t={t} croak={beat > 0.8 ? 1 : 0} /></g>} />
        <LabBench y={1500} />
        <g opacity={0.9}><ConfettiFall t={t} /></g>
      </g>
    );
  }

  // Evening on the stairs: the scrapbook, the hug, "बचा हुआ केक?"
  if (t < K.tag) {
    const hug = ease(prog(t, K.hug, K.hug + 0.5));
    const give = ease(prog(t, K.dil, K.dil + 0.7));
    return (
      <g transform={cam([[K.dil, 1.05, 540, 1050], [K.hug, 1.15, 540, 1080, 0.6]], t)}>
        <Stairs evening />
        <Girl who="arshita" x={lerp(230, 340, hug)} y={1160} s={0.82} t={t} mood="teary" talk={ar} tilt={hug * 10} pose={hug > 0.5 ? POSE.down : mixPose(POSE.desk, POSE.reach, 1 - give)} look={1} />
        <Girl who="riya" x={lerp(850, 740, hug)} y={1160} s={0.82} t={t} mood={on('d-cake', t) ? 'happy' : 'teary'} talk={ri} tilt={-hug * 10} choco pose={POSE.down} look={-1} />
        <Girl who="aparna" x={540} y={1110} s={0.88} t={t} mood={on('d-power', t) || hug > 0 ? 'teary' : 'happy'} talk={ap} cakeFace tears={on('d-power', t) ? 0.8 : 0}
          pose={hug > 0.5 ? mixPose(POSE.scrap, POSE.hug, hug) : POSE.scrap} />
        {hug < 0.5 && <Scrapbook x={540} y={1110 + 0.88 * 330} s={0.8} />}
        <Step y={1480} evening />
        {hug > 0 && [0, 1, 2].map((i) => {
          const hy = 760 - ((t - K.hug) * 120 + i * 90) % 300;
          return <path key={i} d="M 0 18 C -12 6 -14 -6 -4 -6 C 0 -6 0 -2 0 0 C 0 -2 0 -6 4 -6 C 14 -6 12 6 0 18 Z" transform={`translate(${440 + i * 100} ${hy}) scale(3)`} {...o('#ff6b9a', 1)} opacity={hug} />;
        })}
      </g>
    );
  }

  // That night: the bag, टर्रू, the scream, रिया's message.
  if (t < K.cta) {
    const out = hop(t, K.frogOut, 0.7, 560, 1520, 540, 1000, 220);
    const onHead = t >= K.frogOut + 0.7;
    const scream = on('t-scream', t);
    return (
      <g transform={`${cam([[K.tag, 1.0, 540, 960]], t)} ${scream ? shake(t, 8) : ''}`}>
        <Bedroom t={t} night />
        <Girl who="aparna" x={540} y={1180} s={0.95} t={t} mood={scream ? 'scream' : t >= K.frogOut ? 'shock' : 'neutral'} talk={ap} pose={scream ? POSE.up : POSE.bag}
          lookY={t < K.frogOut ? 1 : -1}
          frog={onHead ? <g transform="translate(0 -175) scale(0.8)"><Frog x={0} y={0} t={t} croak={on('t-scream', t) ? 0 : 0.5} /></g> : undefined} />
        <Bag x={560} y={1600} s={1.1} open={ease(prog(t, K.tag + 0.8, K.tag + 1.3))} />
        {t >= K.frogOut && !onHead && <Frog x={out.x} y={out.y} s={0.75} t={t} jump={out.jump} />}
      </g>
    );
  }

  // CTA: रिया to camera, then the end card.
  const wave = t >= w('cta', 'और फ़ॉलो') - 0.2;
  return (
    <g>
      <PartyBg t={t} />
      <Girl who="riya" x={540} y={t < K.end ? 1100 : lerp(1100, 1420, ease(prog(t, K.end, K.end + 0.6)))} s={t < K.end ? 1.25 : lerp(1.25, 0.85, ease(prog(t, K.end, K.end + 0.6)))} t={t}
        mood={ri > 0 ? 'happy' : 'laugh'} talk={ri} choco pose={wave ? POSE.wave : POSE.down} />
    </g>
  );
};

const ConfettiFall: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 60 }).map((_, i) => {
      const r = (k: number) => { const v = Math.sin((i + k) * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
      const x = r(0) * 1080 + Math.sin(t * 2 + i) * 20, y = ((r(100) * 1920 + (t - K.song) * (200 + r(7) * 200)) % 1980) - 40;
      return <rect key={i} x={x} y={y} width={14} height={24} rx={3} fill={['#ff6b9a', '#ffd23f', '#4cc9f0', '#7bd88f', '#b388ff'][i % 5]} transform={`rotate(${t * 300 * (r(9) - 0.5)} ${x + 7} ${y + 12})`} />;
    })}
  </g>
);

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; bed?: boolean; startFrom?: number }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, bed, startFrom = 0,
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
      <Html5Audio src={staticFile(src)} volume={volume} loop={loop} trimBefore={Math.round(startFrom * fps)} />
    </Sequence>
  );
};

const SX = (n: string) => `soundeffect/comedy/${n}`;

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Cold open, freeze, rewind, title. */}
      <Cue src={SX('glasses-ting.wav')} at={0.25} vol={0.5} />
      <Cue src={SX('record-scratch.mp3')} at={K.freeze} vol={0.8} />
      <Cue src={SX('rewind-scratch.mp3')} at={K.rewind} vol={0.7} />
      <Cue src={SX('whoosh-fast.mp3')} at={K.ago - 0.1} vol={0.5} />
      <Cue src={SX('whoosh-pop.mp3')} at={K.title} vol={0.7} />
      <Cue src={SX('positive.mp3')} at={K.title + 0.3} vol={0.45} />
      <Cue bed src="sound/music/owies-ukulele.mp3" at={K.title} until={K.op} vol={0.22} fadeIn={0.3} fadeOut={1.2} />
      {/* Alarm, snooze ×14, the bench. */}
      <Cue src={SX('alarm-clock.mp3')} at={K.alarm} until={K.klass} vol={0.45} />
      {Array.from({ length: 14 }).map((_, i) => <Cue key={`sn${i}`} src={SX('pop-click.mp3')} at={K.alarm + 0.165 * (2 * Math.floor(i / 2) + 1) + (i % 2) * 0.01} vol={0.18} />)}
      <Cue bed src="sound/ambience/children-school.mp3" at={K.klass} until={K.lunch} vol={0.12} fadeIn={0.5} fadeOut={0.6} />
      <Cue src="soundeffect/foley/wood-hit.mp3" at={s('i-mito').start - 0.05} vol={0.5} />
      {FREEZES.slice(1).map(([a], i) => <Cue key={`fz${i}`} src={SX('whoosh-pop.mp3')} at={a} vol={0.7} />)}
      {FREEZES.slice(1).map(([a], i) => <Cue key={`fc${i}`} src={SX('record-scratch.mp3')} at={a} vol={0.35} />)}
      <Cue src={SX('chips-crunch.wav')} at={s('i-riya').start + 0.2} vol={0.4} />
      <Cue src={SX('glasses-ting.wav')} at={K.khannaIn + 0.3} vol={0.55} />
      {/* The lab: टर्रू. */}
      <Cue src={SX('frog-ribbit.wav')} at={K.frogJump - 0.1} vol={0.6} />
      <Cue src={SX('boing.mp3')} at={K.frogLand - 0.05} vol={0.55} />
      <Cue src={SX('frog-tarr.wav')} at={K.frogLand + 0.05} vol={0.7} />
      <Cue src={SX('panic-squeak.mp3')} at={K.aparnaUp} vol={0.4} />
      <Cue src={SX('giggle.mp3')} at={s('l-doctor').end + 0.1} vol={0.35} />
      <Cue src={SX('frog-ribbit.wav')} at={s('l-tarru').end + 0.05} vol={0.45} />
      <Cue src={SX('glasses-ting.wav')} at={s('l-petshop').start} vol={0.5} />
      <Cue src={SX('boing.mp3')} at={K.frogAway + 0.4} vol={0.35} />
      <Cue src={SX('boing.mp3')} at={K.frogAway + 1.05} vol={0.3} />
      <Cue src={SX('clarinet-suspense.mp3')} at={K.remember + 0.1} vol={0.4} />
      {/* Lunch: chewing, the wink, the plot. */}
      <Cue bed src="sound/ambience/children-school.mp3" at={K.lunch} until={K.spy} vol={0.08} fadeOut={0.4} />
      <Cue src={SX('chips-crunch.wav')} at={K.lunch + 0.3} vol={0.3} />
      <Cue src={SX('sparkle.mp3')} at={K.wink} vol={0.4} />
      <Cue src={SX('cartoon-suspense.mp3')} at={K.spy} vol={0.6} />
      {/* Operation माइटोकॉन्ड्रिया. */}
      <Cue bed src="sound/music/comical.mp3" at={K.op} until={K.morning} vol={0.2} fadeIn={0.8} fadeOut={1} />
      <Cue src="soundeffect/foley/pen-write.wav" at={w('o-mission', 'ऑपरेशन')} vol={0.4} />
      <Cue src={SX('rimshot.mp3')} at={s('o-power').end + 0.05} vol={0.6} />
      {['स्टेप वन', 'स्टेप टू', 'स्टेप थ्री'].map((x) => <Cue key={x} src="soundeffect/foley/pen-write.wav" at={w('o-steps', x)} vol={0.35} />)}
      {['स्टेप टू', 'स्टेप थ्री'].map((x) => <Cue key={`t${x}`} src={SX('pop-click.mp3')} at={w('o-steps', x) - 0.2} vol={0.3} />)}
      <Cue src={SX('pop-click.mp3')} at={s('o-steps').end + 0.2} vol={0.3} />
      <Cue src={SX('chips-crunch.wav')} at={s('o-kyun').end + 0.1} vol={0.35} />
      <Cue src={SX('cartoon-suspense.mp3')} at={K.dun} vol={0.75} />
      <Cue src={SX('falling-whistle.mp3')} at={K.dun + 0.05} vol={0.3} />
      <Cue src={SX('slap.mp3')} at={K.palm} vol={0.9} />
      <Cue src={SX('bad-joke-drums.mp3')} at={K.proofText + 0.1} vol={0.6} />
      {/* Birthday morning. */}
      <Cue src={SX('school-bell.mp3')} at={K.morning - 0.5} until={K.morning + 1.5} vol={0.3} fadeOut={0.5} />
      <Cue bed src="sound/music/owies-ukulele.mp3" at={K.morning} until={K.gmIn + 0.3} vol={0.2} fadeIn={0.4} fadeOut={0.4} startFrom={30} />
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={s('m-gm').end} until={K.riyaIn + 0.3} vol={0.5} fadeOut={0.3} />
      <Cue src={SX('gasp.mp3')} at={K.riyaIn + 0.3} vol={0.4} />
      <Cue src={SX('slap.mp3')} at={K.elbow} vol={0.7} />
      <Cue src={SX('whoosh-fast.mp3')} at={K.run} vol={0.6} />
      <Cue bed src="soundeffect/foley/clock-tick-tock.mp3" at={K.montage} until={s('m-dna').start} vol={0.4} />
      <Cue src={SX('sad-trombone.mp3')} at={K.cloud} vol={0.6} />
      {/* The fridge. */}
      <Cue bed src="sound/music/comical.mp3" at={K.fridgeLab} until={K.peek} vol={0.16} fadeIn={0.6} fadeOut={0.5} startFrom={40} />
      <Cue src={SX('fridge-open.wav')} at={K.fridgeIn} vol={0.6} />
      <Cue src={SX('rimshot.mp3')} at={s('f-mari').end + 0.05} vol={0.55} />
      <Cue src={SX('fridge-open.wav')} at={K.finger - 0.4} vol={0.45} />
      <Cue src={SX('spin-whistle.mp3')} at={K.later} vol={0.5} />
      <Cue src={SX('gasp.mp3')} at={K.halfCake + 0.1} vol={0.45} />
      <Cue src={SX('sparkle.mp3')} at={K.idea} vol={0.5} />
      <Cue src={SX('rimshot.mp3')} at={s('f-cross').end + 0.05} vol={0.55} />
      <Cue src={SX('clarinet-suspense.mp3')} at={K.peek + 0.2} vol={0.4} />
      <Cue src={SX('frog-tarr.wav')} at={K.peek + 1.3} vol={0.7} />
      {/* रिया the robot, the dark lab, the splat. */}
      {Array.from({ length: 6 }).map((_, i) => <Cue key={`rb${i}`} src={SX('robot.mp3')} at={K.corridor + 0.1 + i * 0.32} vol={0.25} />)}
      <Cue src="soundeffect/foley/creaky-door-open.mp3" at={K.dark} vol={0.4} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={K.dark} until={K.lightsOn} vol={0.25} fadeOut={0.1} />
      <Cue src={SX('frog-tarr.wav')} at={s('s-pair').end + 0.1} vol={0.75} />
      <Cue src={SX('falling-whistle.mp3')} at={K.candle - 0.4} vol={0.35} />
      <Cue src={SX('splat.mp3')} at={K.splat} vol={0.9} />
      <Cue src={SX('splash.mp3')} at={K.splat + 0.05} vol={0.5} />
      <Cue src="soundeffect/foley/laptop-click.wav" at={K.lightsOn - 0.05} vol={0.6} />
      <Cue src={SX('glasses-ting.wav')} at={K.lightsOn + 0.25} vol={0.55} />
      {/* खन्ना मैम: the silence, the confession, the taste, the song. */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={s('k-kya').end + 0.1} until={s('k-saans').start} vol={0.6} fadeOut={0.2} />
      <Cue src={SX('rimshot.mp3')} at={s('k-trust').end + 0.05} vol={0.55} />
      <Cue src={SX('glasses-ting.wav')} at={w('k-quality', '…और कल')} vol={0.5} />
      <Cue src={SX('party-horn.mp3')} at={K.song - 0.1} vol={0.6} />
      <Cue src={SX('girls-cheer.mp3')} at={K.song} vol={0.35} />
      <Cue bed src="sound/music/happy-birthday-ukulele.wav" at={K.song + 0.2} until={K.dil + 0.4} vol={0.55} fadeOut={0.8} />
      {[0, 1, 2, 3].map((i) => <Cue key={`cr${i}`} src={SX('frog-ribbit.wav')} at={K.song + 2.2 + i * 2.5} vol={0.25} />)}
      {/* Evening, the hug. */}
      <Cue bed src="sound/music/smile.mp3" at={K.dil} until={K.tag} vol={0.2} fadeIn={1} fadeOut={0.6} />
      <Cue src={SX('bad-joke-drums.mp3')} at={s('d-cake').end + 0.1} vol={0.55} />
      {/* Night: the bag, the frog, the message. */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={K.tag} until={K.cta} vol={0.25} fadeIn={0.4} fadeOut={0.4} />
      <Cue src={SX('boing.mp3')} at={K.frogOut} vol={0.5} />
      <Cue src={SX('frog-tarr.wav')} at={K.frogOut + 0.7} vol={0.7} />
      <Cue src="soundeffect/foley/notif-ping.wav" at={K.msg} vol={0.6} />
      {/* CTA and the end card. */}
      <Cue bed src="sound/music/owies-ukulele.mp3" at={K.cta} until={END} vol={0.24} fadeIn={0.6} fadeOut={1.5} startFrom={60} />
      <Cue src={SX('whoosh-pop.mp3')} at={K.end} vol={0.6} />
    </>
  );
};

// ---------- Text ----------

const OUTLINE = '0 0 5px #4a2a1c, 0 0 5px #4a2a1c, 0 4px 0 #4a2a1c, 0 0 18px rgba(0,0,0,0.35)';
const box = (top: number, size: number, color: string): React.CSSProperties => ({
  position: 'absolute', top, left: 40, width: 1000, textAlign: 'center', fontFamily: FONT.bubbly, fontWeight: 800, fontSize: size, color, textShadow: OUTLINE, lineHeight: 1.2,
});
const popIn = (t: number, a: number) => interpolate(t, [a, a + 0.12, a + 0.22], [0.3, 1.18, 1], clamp);
const fade = (t: number, a: number, b: number, f = 0.2) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

// Comic sound words: "टर्र!", "छपाक!", "ठप्प!"…
const POPS: { at: number; dur: number; text: string; x: number; y: number; color: string; size?: number; rot?: number }[] = [
  { at: K.frogLand, dur: 1.1, text: 'टर्र!', x: 760, y: 1180, color: '#7bd88f', rot: -8 },
  { at: K.aparnaUp + 0.1, dur: 1.2, text: 'आआआ!', x: 300, y: 620, color: '#ff6b9a', rot: 6 },
  { at: s('o-power').end + 0.05, dur: 0.9, text: 'बा-डम-त्स!', x: 540, y: 300, color: '#ffd23f', size: 80 },
  { at: K.dun, dur: 1.4, text: 'डन-डन-डनन!', x: 540, y: 420, color: '#b388ff', size: 90 },
  { at: K.palm, dur: 1.0, text: 'ठप्प!', x: 260, y: 640, color: '#ff9a3c', rot: -10 },
  { at: K.elbow, dur: 0.9, text: 'धप!', x: 700, y: 820, color: '#ff9a3c', rot: 8 },
  { at: K.idea, dur: 1.0, text: 'आइडिया!', x: 330, y: 560, color: '#ffd23f', rot: -6, size: 80 },
  { at: K.peek + 1.3, dur: 1.2, text: 'टर्र!', x: 540, y: 1200, color: '#7bd88f' },
  { at: s('s-pair').end + 0.1, dur: 1.0, text: 'टर्र!', x: 700, y: 1500, color: '#7bd88f' },
  { at: K.splat, dur: 1.3, text: 'छपाक!', x: 540, y: 760, color: '#fff8ec', size: 150, rot: -8 },
  { at: K.frogOut + 0.7, dur: 1.0, text: 'टर्र!', x: 780, y: 720, color: '#7bd88f', rot: 8 },
];

const CARDS: { at: number; until: number; name: string; line: string; color: string }[] = [
  { at: FREEZES[1][0], until: FREEZES[1][1], name: 'अपर्णा', line: 'NEET की तैयारी: 2% · टेंशन: 98%', color: '#ff6b9a' },
  { at: FREEZES[2][0], until: FREEZES[2][1], name: 'अर्शिता', line: 'प्लान बनाए: 247 · कामयाब: 0', color: '#ffb627' },
  { at: FREEZES[3][0], until: FREEZES[3][1], name: 'रिया पाल', line: 'नाम में "पाल"… काम: पेट पालना', color: '#3fbf7f' },
  { at: FREEZES[4][0], until: FREEZES[4][1], name: 'खन्ना मैम', line: 'बायो टीचर · चश्मा नीचे = ख़तरा', color: '#8e2a5a' },
];

// Story texts sit on a dark rounded strip so they read over the busy sets.
const Banner: React.FC<{ top: number; size: number; color?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ top, size, color = '#ffffff', style, children }) => (
  <div style={{ position: 'absolute', top, left: 0, width: 1080, display: 'flex', justifyContent: 'center', ...style }}>
    <div style={{ background: 'rgba(74,42,28,0.88)', border: '5px solid #ffffff', borderRadius: 34, padding: '8px 36px 14px', maxWidth: 940, textAlign: 'center', fontFamily: FONT.bubbly, fontWeight: 800, fontSize: size, color, lineHeight: 1.2 }}>
      {children}
    </div>
  </div>
);

const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 34, color: '#ffffff', opacity: 0.75, textShadow: '0 0 4px #000, 0 2px 6px #000', letterSpacing: 1 }}>
    <span style={{ color: '#ff4a4a' }}>◉</span> @hauntedtoons.horror
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // Cold-open freeze: what's in the frame.
  if (between(t, K.freeze + 0.15, K.rewind)) {
    ['केक ✔️', 'खन्ना मैम ✔️', 'मेंढक ✔️'].forEach((l, i) => {
      const a = K.freeze + 0.15 + i * 0.4, pos = [[330, 820], [770, 520], [700, 1300]][i];
      if (t >= a) els.push(<div key={l} style={{ ...box(pos[1], 64, '#ffffff'), left: pos[0] - 300, width: 600, transform: `scale(${popIn(t, a)}) rotate(${-4 + i * 4}deg)` }}>{l}</div>);
    });
  }
  if (between(t, K.rewind, K.ago)) els.push(<div key="rw" style={{ ...box(860, 120, '#ffffff') }}>⏪</div>);
  if (between(t, K.ago, K.title)) els.push(<div key="ago" style={{ ...box(840, 96, '#ffffff'), opacity: fade(t, K.ago, K.title) }}>24 घंटे पहले…</div>);
  if (between(t, K.title, K.alarm)) {
    const a = (d: number) => popIn(t, K.title + d);
    els.push(
      <div key="t0" style={{ ...box(470, 44, '#5a2a82'), textShadow: 'none', opacity: fade(t, K.title, K.alarm) }}>HauntedToons प्रस्तुत करता है</div>,
      <div key="t1" style={{ ...box(560, 150, '#ffffff'), transform: `scale(${a(0.25)})`, textShadow: '0 0 6px #ff4f8b, 0 0 6px #ff4f8b, 0 0 6px #ff4f8b, 0 12px 0 #7a2850' }}>डॉक्टर साहिबा</div>,
      <div key="t2" style={{ ...box(760, 150, '#ffd23f'), transform: `scale(${a(0.6)})`, textShadow: '0 0 6px #5a2a82, 0 0 6px #5a2a82, 0 0 6px #5a2a82, 0 12px 0 #2e1245' }}>का बर्थडे</div>,
      <div key="t3" style={{ ...box(1010, 56, '#ffffff'), transform: `scale(${a(1.0)})` }}>🎂 स्कूल कॉमेडी 😂</div>,
    );
  }
  if (between(t, K.alarm, K.klass)) {
    const n = Math.min(14, 1 + Math.floor((t - K.alarm) / 0.165));
    els.push(<div key="snz" style={{ ...box(250, 110, '#ff6b6b'), transform: `scale(${1 + 0.06 * Math.sin(t * 40)})` }}>स्नूज़ ×{n}</div>);
  }
  for (const c of CARDS) {
    if (!between(t, c.at, c.until)) continue;
    const x = interpolate(t, [c.at, c.at + 0.25], [-1100, 0], clamp) + interpolate(t, [c.until - 0.2, c.until], [0, 1100], clamp);
    els.push(
      <div key={c.name} style={{ position: 'absolute', top: 1500, left: 60 + x, width: 960, background: c.color, border: '6px solid #4a2a1c', borderRadius: 28, padding: '14px 0 18px', transform: 'rotate(-2deg)', textAlign: 'center' }}>
        <div style={{ fontFamily: FONT.bubbly, fontWeight: 800, fontSize: 96, color: '#ffffff', textShadow: OUTLINE, lineHeight: 1.1 }}>{c.name}</div>
        <div style={{ fontFamily: FONT.bubbly, fontWeight: 800, fontSize: 46, color: '#ffffff', textShadow: OUTLINE }}>{c.line}</div>
      </div>,
    );
  }
  if (between(t, K.remember, K.lunch)) els.push(<Banner key="rem" top={290} size={56} style={{ opacity: fade(t, K.remember, K.lunch) }}>टर्रू उस दिन लैब से बाहर नहीं गया… 🐸<br /><span style={{ fontSize: 46, color: '#ffd23f' }}>(ये याद रखना)</span></Banner>);
  if (between(t, K.spy, K.op)) els.push(<Banner key="spy" top={560} size={90} color="#ffd23f" style={{ transform: `scale(${popIn(t, K.spy)})` }}>साज़िश शुरू… 🕵️‍♀️</Banner>);
  if (between(t, K.proofText, K.morning)) els.push(
    <Banner key="proof" top={560} size={74} style={{ transform: `scale(${popIn(t, K.proofText)})` }}>प्लान फ़ुल-प्रूफ़ ✔️<br /><span style={{ color: '#ff8a8a' }}>रिया-प्रूफ़ ❌</span></Banner>,
  );
  if (between(t, K.morning - 0.4, K.morning + 1.6)) els.push(<Banner key="bday" top={290} size={72} style={{ opacity: fade(t, K.morning - 0.4, K.morning + 1.6) }}>🎂 बर्थडे · सुबह 8:00</Banner>);
  if (between(t, K.montage, K.cloud + 0.5)) {
    const n = Math.min(4, 1 + Math.floor((t - K.montage) / 0.6));
    els.push(<Banner key="per" top={250} size={70}>पीरियड {Array.from({ length: n }).map((_, i) => i + 1).join('… ')}…<br /><span style={{ color: '#ff8a8a' }}>विश: 0</span></Banner>);
  }
  if (between(t, K.fridgeLab, K.fridgeIn)) els.push(<Banner key="idhar" top={290} size={72} style={{ opacity: fade(t, K.fridgeLab, K.fridgeIn) }}>इधर… बायो लैब में 🧪</Banner>);
  if (between(t, K.later, K.halfCake)) els.push(<div key="later" style={{ ...box(820, 110, '#ffffff'), transform: `scale(${popIn(t, K.later)}) rotate(${(t - K.later) * 30}deg)` }}>15 मिनट बाद…</div>);
  if (between(t, K.lightsOn + 0.3, s('k-kya').start)) els.push(<Banner key="back" top={290} size={66} style={{ transform: `scale(${popIn(t, K.lightsOn + 0.3)})` }}>(वापस वहीं 👆)</Banner>);
  if (between(t, K.msg, K.cta)) {
    const y = interpolate(t, [K.msg, K.msg + 0.25], [-300, 0], clamp);
    els.push(
      <div key="msg" style={{ position: 'absolute', top: 260 + y, left: 90, width: 900, background: '#ffffff', borderRadius: 34, border: '5px solid #4a2a1c', padding: '22px 34px', boxShadow: '0 12px 0 rgba(74,42,28,0.35)' }}>
        <div style={{ fontFamily: FONT.bubbly, fontWeight: 800, fontSize: 40, color: '#3fbf7f' }}>Riya 🍕</div>
        <div style={{ fontFamily: FONT.bubbly, fontWeight: 800, fontSize: 52, color: '#4a2a1c', lineHeight: 1.25 }}>टर्रू को मैंने बैग में नहीं रखा!! 🐸 मैंने कुछ नहीं बोला!!</div>
      </div>,
    );
  }
  for (const p of POPS) {
    if (!between(t, p.at, p.at + p.dur)) continue;
    els.push(
      <div key={`${p.text}${p.at}`} style={{ position: 'absolute', top: p.y - 80, left: p.x - 400, width: 800, textAlign: 'center', fontFamily: FONT.bubbly, fontWeight: 800, fontSize: p.size ?? 120, color: p.color,
        textShadow: OUTLINE, transform: `scale(${popIn(t, p.at)}) rotate(${p.rot ?? 0}deg)`, opacity: interpolate(t, [p.at + p.dur - 0.2, p.at + p.dur], [1, 0], clamp) }}>{p.text}</div>,
    );
  }
  if (t >= K.end) {
    const a = (d: number) => interpolate(t, [K.end + d, K.end + d + 0.4], [0, 1], clamp);
    els.push(
      <div key="e1" style={{ ...box(330, 110, '#ffffff'), opacity: a(0.1), textShadow: '0 0 6px #ff4f8b, 0 0 6px #ff4f8b, 0 0 6px #ff4f8b, 0 10px 0 #7a2850' }}>डॉक्टर साहिबा का बर्थडे</div>,
      <div key="e2" style={{ ...box(640, 60, '#ffffff'), opacity: a(0.6) }}>अपनी उस दोस्त को टैग करो 👇<br />जो एक भी सीक्रेट नहीं रख सकती 😂</div>,
      <div key="e3" style={{ ...box(860, 72, '#ffd23f'), opacity: a(1.1) }}>@hauntedtoons.horror</div>,
      <div key="e4" style={{ position: 'absolute', top: 980, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(1.5) }}>
        <div style={{ fontFamily: FONT.bubbly, fontWeight: 800, fontSize: 60, color: '#fff', padding: '10px 48px', border: '6px solid #4a2a1c', borderRadius: 40, background: '#ff4f8b', transform: `scale(${1 + Math.sin(t * 5) * 0.04})`, textShadow: OUTLINE }}>FOLLOW करो</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// ---------- Composition ----------

export const Comedy1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const showCaps = !(t >= K.end) && !FREEZES.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ background: '#fff4dc' }}>
      <AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
      </AbsoluteFill>
      <ColorFlash t={t} at={K.freeze} color="#ffffff" peak={0.5} dur={0.2} />
      {FREEZES.slice(1).map(([a]) => <ColorFlash key={a} t={t} at={a} color="#ffffff" peak={0.4} dur={0.18} />)}
      <ColorFlash t={t} at={K.lightsOn} color="#ffffff" peak={0.6} dur={0.3} />
      <ColorFlash t={t} at={K.song} color="#ffd23f" peak={0.3} dur={0.4} />
      <Overlays t={t} />
      {showCaps && <Captions t={t} tl={tl} hidden={[]} top={1560} />}
      <SoundDesign />
    </AbsoluteFill>
  );
};
