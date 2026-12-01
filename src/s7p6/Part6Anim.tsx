// बत्ती मत बुझाना — PART 6 "ट्रक की रोशनी" (HauntedToons, Story 7), SVG animation matching Part 1, Part 2, Part 4 & Part 5.
// Frame 0 & Loop Seam: Part 5's final climax embers shot (Chachi's shadow waist-deep out on the mud wall).
// Bapu returns in truck (people 7, shadows 8); JS1 wall sweep piggyback rider + truck horn; JS2 two-headed Dadi shadow
// + ankle thread + Badki silent scream; flicker battery failure + Bapu slap + JS3 Chachi torn screaming into wall;
// prisoner shadow "शश्श्श" pointing to steady lantern -> cliffhanger empty Chachi bolt upright in dark.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S7P6.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { DimWall } from '../lib/bm-p1';
import { ShieldWall5 } from '../lib/bm-p5';
import {
  ChachiRest6,
  ChachiSitUp6,
  DoorHeadlight6,
  FamilyCount6,
  FlickerExtract6,
  HeadlightsDistance6,
  LanternRefill6,
  PrisonerPoint6,
  TwoHeadsWall6,
} from '../lib/bm-p6';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg;
const w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const LOOP = 0.6;

export const K = {
  hook: s('s7p6-hook').start,
  hookEnd: s('s7p6-hook').end,
  pop: w('s7p6-hook', 'तो') - 0.05,
  title: s('s7p6-hook').end + 0.15,
  aaye: s('s7p6-aaye').start - 0.1,
  bapuIn: w('s7p6-aaye', 'बापू') - 0.2,
  countStart: s('s7p6-ginta').start - 0.2,
  eightCount: w('s7p6-aath', 'आठ।') - 0.05,
  khatra: s('s7p6-khatra').start - 0.25,
  maachis: s('s7p6-maachis').start - 0.2,
  outLight: s('s7p6-bapu-out').start - 0.4,
  dadiKhush: s('s7p6-dadi-khush').start,
  fakeDoor: s('s7p6-dadi-khush').end + 0.4,
  dargaya: s('s7p6-dargaya').start,
  sweep: s('s7p6-dargaya').end + 0.6,
  js1: s('s7p6-dargaya').end + 2.35,
  chachi: s('s7p6-soja').start - 0.8,
  closeEyes: s('s7p6-chacha').end - 0.3,
  dosir: s('s7p6-lambi').start - 0.6,
  thread: s('s7p6-lambi').end + 0.5,
  yank: s('s7p6-dosir').end + 1.8,
  js2: s('s7p6-dosir').end + 2.4,
  badki: s('s7p6-badki1').start - 0.2,
  kaanp: s('s7p6-kaanp').start - 1.2,
  khinch: s('s7p6-khinch').start - 0.3,
  run: s('s7p6-khinch').end + 0.2,
  pagal: s('s7p6-pagal').start - 0.2,
  slap: s('s7p6-pagal').end + 0.25,
  js3: s('s7p6-pagal').end + 2.35,
  pill2: s('s7p6-pagal').end + 4.3,
  prison: s('s7p6-pagal').end + 5.2,
  shss: s('s7p6-pagal').end + 6.9,
  point: s('s7p6-pagal').end + 8.9,
  isharaEnd: s('s7p6-ishara').end,
  cutoff: s('s7p6-ishara').end + 0.4,
  battery: s('s7p6-battery').start - 0.2,
  lastFlicker: s('s7p6-battery').end + 1.1,
  headDead: s('s7p6-battery').end + 2.9,
  rukma: s('s7p6-rukma').start - 0.3,
  cta: s('s7p6-cta').start,
  end: tl.duration,
};

const SEAM = END - LOOP;

// Map each number word in Bapu's count to the glowing shadow index 0..7
const COUNT_MARKS: [number, number][] = [
  [w('s7p6-ginta', 'एक…'), 0],
  [w('s7p6-ginta', 'दो…'), 1],
  [w('s7p6-ginta', 'तीन…'), 2],
  [w('s7p6-ginta', 'चार…'), 3],
  [w('s7p6-ginta', 'पाँच…'), 4],
  [w('s7p6-aath', 'छह'), 5],
  [w('s7p6-aath', 'सात'), 6],
  [K.eightCount, 7],
];

// Deterministic battery flicker curve: erratic pulses ramping faster without dropping into dead black
const flickerWave = (t: number, start: number) => {
  const dt = Math.max(0, t - start);
  const pulse = Math.sin(dt * 21) * 0.45 + Math.cos(dt * 37) * 0.35 + Math.sin(dt * 9) * 0.2;
  return pulse > -0.1 ? 0.94 : 0.42;
};

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  // Frame 0 & Loop Seam: Part 5's angaare climax frame (Chachi torn waist-deep in red embers)
  if (t >= SEAM) {
    return (
      <g>
        <ShieldWall5 t={t} red={1} scream={1} razaiDrop={0} />
        <rect width={1080} height={1920} fill="#000" opacity={1 - prog(t, SEAM, END - 0.22)} />
      </g>
    );
  }
  if (t < K.hook - 0.2) return <ShieldWall5 t={t} red={1} scream={1} razaiDrop={0} />;
  if (t < K.title) return <HeadlightsDistance6 t={t} approach={prog(t, K.hook - 0.2, K.title) * 0.4} enter={0} />;
  if (t < K.aaye) return <DimWall t={t} k={0.14} shadows={false} />;
  if (t < K.countStart) return <HeadlightsDistance6 t={t} approach={0.45 + prog(t, K.aaye, K.countStart) * 0.55} enter={prog(t, K.bapuIn, K.countStart)} />;
  if (t < K.maachis) {
    let glowAt = -1;
    let glowAmt = 0;
    let pointFloat = -1;
    for (let i = 0; i < COUNT_MARKS.length; i++) {
      const at = COUNT_MARKS[i][0];
      const next = i + 1 < COUNT_MARKS.length ? COUNT_MARKS[i + 1][0] : K.eightCount + 1.2;
      if (t >= at && t < next) {
        glowAt = COUNT_MARKS[i][1];
        glowAmt = interpolate(t, [at, at + 0.15, Math.max(at + 0.2, next - 0.1)], [0, 1, 0.3], clamp);
        pointFloat = i === 0 ? 0 : lerp(i - 1, i, prog(t, at - 0.15, at + 0.22));
      }
    }
    const freeze = t >= K.eightCount && t < s('s7p6-mazak').start ? 1 : 0;
    const mazak = t >= s('s7p6-mazak').start && t < K.khatra ? prog(t, s('s7p6-mazak').start, K.khatra) : 0;
    const foc = t >= K.khatra ? prog(t, K.khatra, K.maachis) : 0;
    return <FamilyCount6 t={t} id="cnt" pointFloat={pointFloat} glowAt={glowAt} glowAmt={glowAmt} freeze={freeze} mazak={mazak} focusChachi={foc} />;
  }
  if (t < K.fakeDoor) {
    return (
      <LanternRefill6
        t={t}
        handGrip={prog(t, K.maachis, K.outLight)}
        crackGlow={t >= K.outLight ? prog(t, K.outLight, K.dadiKhush + 0.6) : 0}
      />
    );
  }
  if (t < K.sweep) return <DoorHeadlight6 t={t} fakeOpen={prog(t, K.fakeDoor, K.dargaya)} bapuSmile={prog(t, K.dargaya - 0.2, K.dargaya + 0.4)} />;
  if (t < K.chachi) {
    if (t >= K.js1 + 0.22 && t < K.js1 + 0.65) return <rect width={1080} height={1920} fill="#000" />;
    return <DoorHeadlight6 t={t} fakeOpen={1} bapuSmile={1} sweep={prog(t, K.sweep, K.js1 + 0.22)} />;
  }
  if (t < K.dosir) return <ChachiRest6 t={t} recline={prog(t, K.closeEyes - 0.4, K.dosir - 0.15)} />;
  if (t < K.badki) {
    if (t >= K.js2 + 0.25 && t < K.js2 + 0.8) return <rect width={1080} height={1920} fill="#000" />;
    return (
      <TwoHeadsWall6
        t={t}
        stretch={prog(t, K.dosir, K.thread)}
        splitOut={prog(t, s('s7p6-lambi').end + 0.15, K.yank)}
        revealThread={prog(t, K.thread, K.yank)}
        yank={prog(t, K.yank, K.js2)}
        scream={t >= K.js2 ? prog(t, K.js2, K.js2 + 0.2) : 0}
      />
    );
  }
  if (t < K.kaanp) {
    return <TwoHeadsWall6 t={t} stretch={1} splitOut={1} revealThread={1} yank={0.2} scream={0} />;
  }
  if (t < K.pill2) {
    if (t >= K.js3 + 0.32 && t < K.js3 + 0.95) return <rect width={1080} height={1920} fill="#000" />;
    const fb = t < K.slap ? flickerWave(t, K.kaanp) : t >= K.js3 ? 0.98 : flickerWave(t, K.slap);
    return (
      <FlickerExtract6
        t={t}
        flickerBeam={fb}
        pull={prog(t, K.kaanp, K.pagal)}
        runPov={t >= K.run && t < K.slap ? prog(t, K.run, K.pagal) : 0}
        bapuGrab={prog(t, K.pagal - 0.3, K.pagal + 0.25)}
        floorPov={prog(t, K.slap, K.slap + 0.4)}
        rip={t >= K.js3 ? prog(t, K.js3, K.js3 + 0.24) : 0}
      />
    );
  }
  if (t < K.cutoff) {
    const fl = t < K.prison ? 0.12 : flickerWave(t, K.prison) * 0.72;
    return (
      <PrisonerPoint6
        t={t}
        flick={fl}
        shss={prog(t, K.shss - 0.3, K.shss + 0.5)}
        point={prog(t, K.point - 0.4, K.isharaEnd)}
      />
    );
  }
  if (t < K.lastFlicker) {
    const dimOut = 1 - prog(t, K.cutoff, K.battery + 0.4);
    return <PrisonerPoint6 t={t} flick={dimOut * 0.4} shss={0} point={1} />;
  }
  if (t < K.cta - 0.5) {
    const pulse = t < K.headDead ? interpolate(t, [K.lastFlicker, K.lastFlicker + 0.14, K.headDead - 0.25, K.headDead], [0.1, 0.96, 0.82, 0], clamp) : 0;
    const sit = prog(t, K.lastFlicker, K.lastFlicker + 0.28);
    return <ChachiSitUp6 t={t} beamPulse={pulse} sitUp={sit} />;
  }
  if (t < K.cta - 0.2) return <rect width={1080} height={1920} fill="#000" />;
  return <DimWall t={t} k={0.14} shadows={false} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  for (const seg of tl.segments) {
    if (seg.overlay || !seg.captions?.length) continue;
    if (t >= seg.start - 0.05 && t <= seg.end + 0.08) return 0.42;
  }
  return 1;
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
  return (
    <Sequence from={from} durationInFrames={dur}>
      <Html5Audio
        src={staticFile(src)}
        loop={loop}
        volume={(f) => {
          const lt = f / 30;
          const total = dur ? dur / 30 : 99;
          const fi = fadeIn > 0 ? Math.min(1, lt / fadeIn) : 1;
          const fo = fadeOut > 0 && until ? Math.min(1, (total - lt) / fadeOut) : 1;
          return Math.min(1, vol * fi * fo * duck(at + lt));
        }}
      />
    </Sequence>
  );
};

const SoundDesign: React.FC = () => {
  const F = 'soundeffect/foley/';
  const I = 'soundeffect/impacts/';
  const HU = 'soundeffect/human/';
  const FX6 = 'story7/voiceover/part6/fx/';
  return (
    <>
      {tl.segments.map((seg) => (
        <Sequence key={seg.id} from={Math.max(0, Math.round(seg.start * 30))}>
          <Html5Audio src={staticFile(seg.file)} volume={1} />
        </Sequence>
      ))}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={K.headDead} vol={0.16} loop />
      <Cue src="sound/ambience/scary-wind.mp3" at={K.hook} until={K.title + 0.5} vol={0.14} fadeIn={0.3} fadeOut={0.3} />
      <Cue src={`${FX6}truck-idle.wav`} at={K.pop} until={K.title + 0.3} vol={0.28} fadeIn={0.2} fadeOut={0.3} />
      <Cue src="sound/drones/low-drone-loop.wav" at={K.title} until={K.cta} vol={0.18} loop fadeIn={1.2} fadeOut={0.9} />
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.42} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      <Cue src={`${FX6}truck-idle.wav`} at={K.outLight} until={K.kaanp} vol={0.15} loop fadeIn={0.6} fadeOut={0.3} />
      <Cue src={`${F}creaky-door-open.mp3`} at={K.fakeDoor} vol={0.4} />
      {/* JS1: truck horn blast + hard horror hit + tinnitus */}
      <Cue src={`${FX6}truck-horn.wav`} at={K.js1} vol={0.95} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 1.8} vol={0.95} fadeOut={0.6} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.js1 + 0.45} until={K.js1 + 2.4} vol={0.12} fadeOut={0.8} />
      {/* JS2: ankle thread pull + silent scream sub-boom */}
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.dosir + 1.4} until={K.js2 + 0.05} vol={0.11} fadeIn={0.5} fadeOut={0.05} />
      <Cue src={`${F}thread-pull.wav`} at={K.yank} vol={0.65} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={1.0} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} until={K.js2 + 0.65} vol={0.85} fadeOut={0.25} />
      {/* Battery sputter + slap + JS3 */}
      <Cue src={`${FX6}truck-sputter.wav`} at={K.kaanp} until={K.js3} vol={0.48} loop fadeIn={0.4} />
      <Cue src={`${FX6}thappad.wav`} at={K.slap} vol={0.95} />
      <Cue src={`${HU}creature-scream.mp3`} at={K.js3} until={K.js3 + 0.85} vol={0.58} fadeOut={0.2} />
      <Cue src={`${FX6}engine-cough.wav`} at={K.js3 + 0.05} vol={0.92} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3} until={K.js3 + 1.5} vol={0.95} fadeOut={0.5} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.pill2} vol={0.65} />
      {/* Cliffhanger whisper -> cutoff -> upright shock */}
      <Cue src={`${FX6}chachi-shss.wav`} at={K.shss} vol={0.85} />
      <Cue src={`${FX6}engine-cutoff.wav`} at={K.cutoff} vol={0.92} />
      <Cue src={`${I}sub-boom.wav`} at={K.lastFlicker} vol={0.92} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.lastFlicker + 0.2} until={K.rukma} vol={0.14} fadeOut={0.7} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={SEAM - 0.2} until={END} vol={0.18} />
    </>
  );
};

// ---------- Text & Overlays (matched cleanly to Part 1, Part 2, Part 4 & Part 5) ----------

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
    const hk = t < K.cta - 0.5 ? interpolate(t, [K.hookEnd + 0.05, K.hookEnd + 0.2], [1, 0], clamp) : prog(t, SEAM, END - 0.22);
    if (hk > 0) {
      const red = t < K.cta - 0.5 ? interpolate(t, [K.pop - 0.05, K.pop + 0.12], [0, 1], clamp) : 0;
      els.push(
        <div key="hk" style={{ position: 'absolute', top: 390, left: 60, width: 960, opacity: hk }}>
          <div style={{ ...text(82, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>
            आज रात कोई गाड़ी गुज़रे…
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
            तो दीवार मत देखना।
          </div>
        </div>,
        <div key="hp" style={{ ...text(34, '#cfd8e6'), top: 1760, opacity: hk * 0.8 }}>
          🎧 हेडफ़ोन लगाकर सुनें
        </div>,
      );
    }
  }
  const recap = t < K.cta - 0.5 ? fade(t, 0, s('s7p6-recap').end + 0.25, 0.2) : 0;
  if (recap > 0) els.push(<Pill key="rc" label="पिछले भाग में…" opacity={recap * 0.9} top={250} size={36} />);

  // Title card (<= 1.6s, starting night 6 count: लोग 6 · परछाइयाँ 7)
  if (t >= K.title && t < K.aaye) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.15], [0, 1], clamp) * interpolate(t, [K.aaye - 0.15, K.aaye], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(146, '#f4f4f4', FONT.title), top: 470, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>
        बत्ती मत बुझाना
      </div>,
      <div key="t3" style={{ ...text(60, '#ff3b3b'), top: 690, opacity: a(0.08), textShadow: redGlow }}>
        PART 6 · ट्रक की रोशनी
      </div>,
      <Pill key="t4" label="🔴 रात 6/10 · लोग 6 · परछाइयाँ 7" opacity={a(0.14)} top={795} red size={42} />,
    );
  }

  // Dynamic story tally pills (after Bapu counts 8 & after Chachi is pulled in)
  const p8 = fade(t, K.eightCount, K.maachis, 0.2);
  if (p8 > 0) els.push(<Pill key="c8" label="लोग 7 · परछाइयाँ 8" opacity={p8} top={290} red size={46} />);
  const ch1 = fade(t, K.pill2, K.shss + 1.8, 0.25);
  if (ch1 > 0) els.push(<Pill key="ch1" label="चाची: रात 1/3" opacity={ch1} top={290} red size={48} />);

  if (t >= K.cta - 0.8) {
    const out = 1 - prog(t, SEAM - 0.35, SEAM);
    const a = (d: number, len = 0.28) => interpolate(t, [K.cta - 0.8 + d, K.cta - 0.8 + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(52, '#f4f4f4', FONT.title), top: 340, opacity: a(0.05) }}>
        दादी की परछाईं के दो सिर क्यों थे?
      </div>,
      <div key="e2" style={{ ...text(42, '#cfd8e6'), top: 485, opacity: a(0.35) }}>
        कमेंट करो 👇
      </div>,
      <Pill key="e3" label="🔴 रात 6/10" opacity={a(0.6)} top={575} red size={50} />,
      <div key="nx" style={{ position: 'absolute', top: 715, left: 60, width: 960, opacity: a(0.95) }}>
        <div style={{ ...text(96, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 7 में…</div>
        <div style={{ ...text(68, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 10 }}>
          चाची लालटेन की तरफ़<br />इशारा क्यों कर रही थी?
        </div>
      </div>,
      <div key="e4" style={{ ...text(56), top: 1120, opacity: a(1.35) }}>
        @hauntedtoons.horror
      </div>,
      <div key="e5" style={{ position: 'absolute', top: 1220, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(1.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 48, color: '#fff', padding: '10px 36px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>
          FOLLOW करो · ताकि PART 7 मिस न हो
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

export const S7Part6Anim: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= K.js1 && t < K.js1 + 0.35;
  const hit2 = t >= K.js2 && t < K.js2 + 0.35;
  const hit3 = t >= K.js3 && t < K.js3 + 0.4;
  const slap = t >= K.slap && t < K.slap + 0.3;
  const jolt = t >= K.lastFlicker && t < K.lastFlicker + 0.3;
  const shake = hit1 || hit3 ? 34 : hit2 ? 28 : slap || jolt ? 24 : 2.5;
  const steadyDark = t >= K.headDead && t < K.cta;
  return (
    <AbsoluteFill style={{ background: '#040509' }}>
      <Flicker amount={steadyDark ? 0 : 0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill style={{ filter: 'brightness(1.7) contrast(1.12)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <Shot t={t} />
            </svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.title} color="#ff2020" peak={0.22} dur={0.3} />
      <ColorFlash t={t} at={K.js1} color="#ffffff" peak={0.42} dur={0.2} />
      <ColorFlash t={t} at={K.js2} color="#ff2020" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={K.js3} color="#ff2020" peak={0.48} dur={0.25} />
      <ColorFlash t={t} at={K.lastFlicker} color="#ffffff" peak={0.35} dur={0.18} />
      <Vignette strength={0.84} />
      <Grain opacity={0.12} />
      <Captions t={t} tl={tl} hidden={t < K.title || t >= SEAM ? ['s7p6-hook'] : []} top={1530} />
      <Overlays t={t} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
