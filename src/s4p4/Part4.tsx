// सुरंग 33 — भाग 4/5 "भूलना" (HauntedToons). Recap; snowed in, the power dies. By candlelight the copy
// remembers his school tiffin in the rain — and laughs with Dishu's snort: it is learning. "क्या फ़र्क़ पड़ता
// है?" 3:33: Dishu can't remember her name; the dark full of hands, "हाथ दो…" (Apvarg's own voice among
// them). Knocks on a second-floor window: people in the snow looking up, no shadows — ⚡ the brother's
// face on the glass. Dawn: blue finger marks on his wrist; she smiles. The fifth night: she smiles all
// the way to Barog; a hundred steps in, the torch dies; her hand slips; "अपवर्ग!" from far away — ⚡ and
// "अपवर्ग!" at his ear.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S4P4.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Black, EndBg, PhoneScreen, RED } from '../lib/sr-p1';
import { Mirror, RoadAbove, TitleMist } from '../lib/sr-p3';
import {
  CandleBoth, CandleRoom, DawnStare, DemonFace, FarLight, Forgetting, GlassFace, HandsDark, PeopleBelow, SmileClose, StormHotel, TiffinRain, TorchTunnel,
  WindowKnock, Wrist,
} from '../lib/sr-p4';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const ease = (p: number) => p * p * (3 - 2 * p);
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const talkOf = (t: number, id: string) => (t >= s(id).start && t < s(id).end ? 1 : 0);

const K = {
  storm: s('s4p4-hook').start - 0.6,
  power: w('s4p4-hook', 'बिजली'),
  title: s('s4p4-hook').end + 0.3,
  candle: s('s4p4-tiffin').start - 0.2,
  rain: w('s4p4-tiffin', 'बारिश में') - 0.1,
  rainEnd: w('s4p4-tiffin', 'क्योंकि'),
  laugh: s('s4p4-tiffin').end - 1.4,
  learn: s('s4p4-seekh').start - 0.3,
  closer: s('s4p4-yaad').start - 0.3,
  fark: w('s4p4-yaad', 'क्या फ़र्क़'),
  both: s('s4p4-fark').start - 0.4,
  ring: s('s4p4-333').start - 0.6,
  pickup: s('s4p4-bhool').start - 0.5,
  forget: w('s4p4-bhool', 'मुझे…'),
  hands: s('s4p4-bhool').end,
  forget2: s('s4p4-bhoolrahi').start - 0.3,
  window: s('s4p4-bhoolrahi').end + 0.6,
  knocks: [0.3, 0.75, 1.2].map((d) => s('s4p4-bhoolrahi').end + 0.6 + d),
  people: s('s4p4-dost').start - 1.8,
  glass: s('s4p4-dost').end + 0.9,
  decide: s('s4p4-tay').start - 1.0,
  dawn: s('s4p4-tay').end + 0.4,
  wrist: s('s4p4-nishan').start + 0.6,
  smile: s('s4p4-muskura').start - 0.2,
  drive: s('s4p4-chal').start - 0.6,
  mirror: w('s4p4-chal', 'उसने एक') - 0.1,
  walk: s('s4p4-sau').start - 0.8,
  off: w('s4p4-sau', 'बुझ') + 0.1,
  slip: s('s4p4-dark1').start + 0.6,
  far: s('s4p4-door').start - 0.8,
  jump: s('s4p4-paas').start - 0.12,
  black: s('s4p4-paas').end + 0.35,
  end: s('s4p4-cta').start - 0.6,
};
const chorus = [[s('s4p4-haath1').start, s('s4p4-haath3').end], [s('s4p4-dark1').start, s('s4p4-dark3').end]];

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.storm) return <Mirror t={t} zoom={1} close={1} />;
  if (t < K.title) return <StormHotel t={t} off={prog(t, K.power, K.power + 0.6)} />;
  if (t < K.candle) return <TitleMist t={t} p={prog(t, K.title, K.candle)} />;
  if (t >= K.rain && t < K.rainEnd) return <TiffinRain t={t} />;
  if (t < K.learn) return <CandleRoom t={t} talk={t < K.laugh ? talkOf(t, 's4p4-tiffin') : 0} laugh={t >= K.laugh && t < s('s4p4-tiffin').end + 0.2 ? 1 : 0} smile={0.5} tilt={0} zoom={0} />;
  if (t < K.closer) return <CandleRoom t={t} talk={0} laugh={0} smile={0.95} tilt={0} zoom={prog(t, K.learn, K.closer) * 0.5} />;
  if (t < K.both) return <CandleRoom t={t} talk={talkOf(t, 's4p4-yaad')} laugh={0} smile={0.6} tilt={-10 * ease(prog(t, K.fark, K.fark + 1))} zoom={0.5 + prog(t, K.closer, K.both) * 0.5} />;
  if (t < K.ring) return <CandleBoth t={t} />;
  if (t < K.pickup) return <PhoneScreen t={t} connected={0} callT={0} fade={0} />;
  if (t < K.forget) return <PhoneScreen t={t} connected={1} callT={t - K.pickup} fade={0} />;
  if (t < K.hands) return <Forgetting t={t} fade={0} />;
  if (t < K.forget2) return <HandsDark t={t} p={prog(t, K.hands, K.forget2)} />;
  if (t < K.window) return <Forgetting t={t} fade={prog(t, K.forget2, K.window - 0.2)} />;
  if (t < K.people) return <WindowKnock t={t} knocks={K.knocks} />;
  if (t < K.glass) return <PeopleBelow t={t} p={prog(t, K.people, K.glass)} />;
  if (t < K.decide) return <GlassFace t={t} crack={prog(t, K.glass + 0.05, K.glass + 0.25)} />;
  if (t < K.dawn) return <CandleBoth t={t} />;
  if (t < K.wrist) return <DawnStare t={t} p={prog(t, K.dawn, K.wrist)} />;
  if (t < K.smile) return <Wrist t={t} marks={prog(t, w('s4p4-nishan', 'नीले निशान'), w('s4p4-nishan', 'नीले निशान') + 1.2)} />;
  if (t < K.drive) return <SmileClose t={t} />;
  if (t < K.mirror) return <g><RoadAbove t={t} p={prog(t, K.drive, K.mirror)} /><rect width={1080} height={1920} fill="#05070c" opacity={0.55} /></g>;
  if (t < K.walk) return <g><Mirror t={t} zoom={prog(t, K.mirror, K.walk) * 0.7} close={0} /><rect width={1080} height={1920} fill="#05070c" opacity={0.45} /></g>;
  if (t < K.far) return <TorchTunnel t={t} walk={prog(t, K.walk, K.off) * 1.2} off={prog(t, K.off, K.off + 0.5)} slip={prog(t, K.slip, K.slip + 1.6)} />;
  if (t < K.jump) return <FarLight t={t} />;
  if (t < K.black) return <DemonFace t={t} p={prog(t, K.jump, K.black)} />;
  if (t < K.end) return <Black />;
  return <EndBg t={t} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.5, 0.5, 1], clamp));
  return d;
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; volAt?: (t: number) => number; bed?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, volAt, bed,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = volAt ? volAt(tAbs) : vol;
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

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Recap. */}
      <Cue src="soundeffect/glitch/static-whoosh.mp3" at={0} vol={0.35} />
      <Cue src="soundeffect/foley/car-interior.wav" at={0} until={K.storm} vol={0.2} fadeOut={0.4} />
      {/* The blizzard; the power dies. */}
      <Cue bed src="sound/ambience/scary-graveyard-wind.mp3" at={K.storm} until={K.title + 0.5} vol={0.45} fadeIn={0.3} fadeOut={0.5} />
      <Cue src="soundeffect/risers/cinematic-wind-swell.mp3" at={K.storm} vol={0.35} />
      <Cue src="soundeffect/glitch/power-cut.wav" at={K.power} vol={0.8} />
      {/* Title. */}
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.title - 1.1} vol={0.3} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.title} vol={0.55} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.5} />
      {/* Candlelight: the flame, the storm outside, a sad tune under the memory; rain in the memory. */}
      <Cue bed src="soundeffect/foley/diya-flame-flutter.wav" at={K.candle} until={K.ring} vol={0.3} loop />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.candle} until={K.ring} vol={0.25} fadeIn={0.5} />
      <Cue bed src="sound/music/haunted-slow-orchestra.mp3" at={K.candle} until={K.ring} vol={0.14} fadeIn={1.5} fadeOut={0.6} />
      <Cue src="sound/ambience/rain-loop.wav" at={K.rain} until={K.rainEnd + 0.3} vol={0.35} fadeIn={0.2} fadeOut={0.3} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={K.rain} until={K.rainEnd} vol={0.12} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={s('s4p4-seekh').end + 0.2} vol={0.4} />
      {/* 3:33: her call; the hands; she forgets. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.ring} until={K.drive} vol={0.35} loop />
      <Cue src="soundeffect/foley/phone-vibrate.wav" at={K.ring} until={K.pickup} vol={0.7} loop />
      <Cue src="soundeffect/foley/phone-ring-soft.wav" at={K.ring} until={K.pickup} vol={0.22} loop />
      <Cue src="soundeffect/foley/call-pick.wav" at={K.pickup} vol={0.6} />
      <Cue src="soundeffect/glitch/signal-interference.mp3" at={K.pickup} until={K.hands + 0.3} vol={0.12} fadeOut={0.2} />
      <Cue src="soundeffect/human/whispers.mp3" at={K.hands} until={K.forget2 + 0.5} vol={0.2} fadeIn={0.3} fadeOut={0.4} />
      <Cue src="soundeffect/foley/frost-crackle.wav" at={K.hands + 0.3} vol={0.35} />
      <Cue src="soundeffect/glitch/call-end.wav" at={K.forget2 - 0.2} vol={0.45} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.forget2} until={K.window} vol={0.1} fadeIn={0.4} fadeOut={0.3} />
      {/* Knocks on a second-floor window; the people below; ⚡ the brother on the glass. */}
      {K.knocks.map((at, i) => <Cue key={`k${i}`} src="soundeffect/foley/wood-hit.mp3" at={at} vol={0.75} />)}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.window} until={K.decide} vol={0.25} fadeIn={0.4} fadeOut={0.3} />
      <Cue src="soundeffect/human/whispers.mp3" at={K.people} until={K.glass} vol={0.15} fadeIn={0.5} fadeOut={0.2} />
      <Cue src="soundeffect/glitch/glass-crack.wav" at={K.glass} vol={0.9} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.glass} until={K.decide + 0.3} vol={1} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.glass} vol={0.9} />
      <Cue bed src="soundeffect/foley/diya-flame-flutter.wav" at={K.decide} until={s('s4p4-tay').end + 0.2} vol={0.3} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={s('s4p4-tay').end + 0.1} vol={0.5} />
      {/* Dawn: the marks; her smile. */}
      <Cue bed src="soundeffect/foley/clock-tick-tock.mp3" at={K.dawn} until={K.drive} vol={0.2} />
      <Cue src="soundeffect/foley/frost-crackle.wav" at={w('s4p4-nishan', 'नीले निशान')} vol={0.5} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.smile + 0.3} vol={0.35} />
      {/* The fifth night: the drive, the tunnel, the torch, the dark. */}
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={K.drive} until={K.jump} vol={0.2} fadeIn={1} fadeOut={0.2} />
      <Cue bed src="soundeffect/foley/car-interior.wav" at={K.drive} until={K.walk} vol={0.35} loop fadeIn={0.4} fadeOut={0.4} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.mirror + 3} until={K.walk} vol={0.08} fadeIn={1} />
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.walk} until={K.off} vol={0.35} fadeOut={0.2} />
      <Cue src="soundeffect/foley/well-drip.wav" at={K.walk + 0.8} vol={0.4} />
      <Cue src="soundeffect/foley/well-drip.wav" at={K.walk + 2.4} vol={0.3} />
      <Cue src="soundeffect/foley/laptop-click.wav" at={K.off} vol={0.5} />
      <Cue src="soundeffect/foley/laptop-click.wav" at={K.off + 0.35} vol={0.5} />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={K.off + 0.4} until={K.jump} vol={0.35} fadeIn={0.4} />
      <Cue src="soundeffect/human/whispers.mp3" at={s('s4p4-dark1').start} until={K.far + 0.3} vol={0.25} fadeIn={0.3} fadeOut={0.3} />
      <Cue src="soundeffect/foley/well-drip.wav" at={K.far + 0.3} vol={0.25} />
      {/* ⚡ At his ear. */}
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.black + 0.2} vol={1} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.95} />
      <Cue src="soundeffect/human/creature-scream.mp3" at={K.jump + 0.05} until={K.black} vol={0.45} fadeOut={0.15} />
      {/* End card; whispers as it loops to the recap. */}
      <Cue bed src="sound/music/best2.mp3" at={K.end} until={END} vol={0.2} fadeIn={1} fadeOut={0.6} />
      <Cue src="soundeffect/human/whispers.mp3" at={END - 2.6} until={END} vol={0.22} fadeIn={0.8} />
    </>
  );
};

// ---------- Text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 34, color: '#ffffff', opacity: 0.55, textShadow: OUTLINE, letterSpacing: 1 }}>
    <span style={{ color: '#ff4a4a' }}>◉</span> @hauntedtoons.horror
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  if (t < K.storm) els.push(<div key="pv" style={{ ...text(46, '#cfd8e6'), top: 236, opacity: 0.9 }}>पिछले भाग में…</div>);
  if (t >= K.title && t < K.candle) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.35], [0, 1], clamp) * interpolate(t, [K.candle - 0.3, K.candle], [1, 0], clamp);
    els.push(
      <div key="t1" style={{ ...text(44, '#cfd8e6'), top: 300, opacity: a(0), letterSpacing: 2 }}>HauntedToons प्रस्तुत करता है</div>,
      <div key="t2" style={{ ...text(200, '#f4f4f4', FONT.title), top: 420, opacity: a(0.4), transform: `scale(${1 + (1 - a(0.4)) * 0.15})` }}>सुरंग 33</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 700, opacity: a(0.9), textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>भाग 4/5 · भूलना</div>,
    );
  }
  chorus.forEach(([a, b], i) => {
    const o = fade(t, a, b + 0.3, 0.3);
    if (o > 0) els.push(<div key={`hd${i}`} style={{ ...text(92, '#ff3b3b', FONT.title), top: 360, opacity: o, textShadow: `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}` }}>हाथ दो… हाथ दो…</div>);
  });
  const r5 = fade(t, K.drive + 0.2, K.drive + 3.6, 0.3);
  if (r5 > 0) els.push(<div key="r5" style={{ ...text(72, '#ff3b3b', FONT.title), top: 330, opacity: r5, textShadow: `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}` }}>रात 5/5 · 2:40 AM</div>);
  if (t >= K.end) {
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="e1" style={{ ...text(84, '#f4f4f4', FONT.title), top: 360, opacity: a(0.1) }}>दो आवाज़ें… दोनों दिशु की।</div>,
      <div key="e2" style={{ ...text(64, '#cfd8e6'), top: 520, opacity: a(0.8) }}>आप किसकी तरफ़ भागते? 👇</div>,
      <div key="e4" style={{ ...text(70, RED, FONT.title), top: 820, opacity: a(1.6) }}>कल… आख़िरी भाग</div>,
      <div key="e5" style={{ ...text(78), top: 1180, opacity: a(2.4) }}>@hauntedtoons.horror</div>,
      <div key="e6" style={{ position: 'absolute', top: 1320, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.8) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 54, color: '#fff', padding: '12px 44px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE }}>
          FOLLOW करो
        </div>
      </div>,
      <div key="e7" style={{ ...text(48, '#cfd8e6'), top: 1470, opacity: a(3.3) }}>भाग 5 · "एक अंदर, एक बाहर"</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

const onPhone = (t: number) => t >= K.ring && t < K.forget;
const showCaps = (t: number) => !(t >= K.title && t < K.candle) && t < K.end;

// ---------- Composition ----------

export const S4Part4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.glass && t < K.glass + 0.5) || (t >= K.jump && t < K.jump + 0.6);
  const shake = jolt ? 32 : t >= K.walk && t < K.jump ? 4 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
        <AbsoluteFill>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920">
            <g style={t < K.storm ? { filter: 'grayscale(0.7) brightness(0.8)' } : undefined}><Shot t={t} /></g>
          </svg>
        </AbsoluteFill>
      </Camera>
      <ColorFlash t={t} at={K.title} color={RED} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={K.glass} color={RED} peak={0.6} dur={0.45} />
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.65} dur={0.5} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {showCaps(t) ? <Captions t={t} tl={tl} hidden={[]} top={onPhone(t) ? 1390 : 1250} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
