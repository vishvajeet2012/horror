// सुरंग 33 — भाग 3/5 "बड़ोग" (HauntedToons). Recap; at dawn Apvarg takes a taxi to Barog. Dhaniram, forty
// years a gangman, on his bench outside the railway quarter: "तूने हाथ दे दिया ना?" The legend of Colonel
// Barog (sepia, a gunshot, crows). The rules: it asks for a hand, five nights, 3:33, walk the copy back in,
// take the right hand — one comes out, one stays in. His brother, forty years ago; the door opens on a
// young man with no shadow — ⚡. "अंदर रुकने की हिम्मत… मुझमें नहीं थी।" The taxi back over the tunnel: in
// the mirror she sits behind him — the back seat is empty — ⚡ in the mirror, right at his shoulder.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S4P3.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, FilmDamage, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Black, EndBg, RED } from '../lib/sr-p1';
import { FootOfBed } from '../lib/sr-p2';
import { BackSeat, BrotherScare, FiveNights, HillRoad, Legend, Mirror, OneOut, QuarterWide, RoadAbove, Station, TitleMist, TunnelHand, UncleClose, WalkIn } from '../lib/sr-p3';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const ease = (p: number) => p * p * (3 - 2 * p);
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const talkOf = (t: number, id: string) => (t >= s(id).start && t < s(id).end ? 1 : 0);

const K = {
  taxi: s('s4p3-hook').start - 0.5,
  station: w('s4p3-hook', 'बड़ोग पहुँच'),
  title: s('s4p3-hook').end + 0.3,
  quarter: s('s4p3-quarter').start - 0.15,
  name: w('s4p3-quarter', 'धनीराम'),
  uncle: s('s4p3-diya').start - 0.3,
  legend: s('s4p3-barog').start - 0.3,
  shot: w('s4p3-barog', 'को गोली') + 0.35,
  uncle2: s('s4p3-barog').end + 0.4,
  hand: w('s4p3-maangti', 'जो हाथ') - 0.1,
  rules: s('s4p3-paanch').start - 0.3,
  moons: [0, 0.4, 0.8, 1.2].map((d) => s('s4p3-paanch').start + 0.2 + d),
  fifth: w('s4p3-paanch', 'पाँचवीं रात'),
  clock: w('s4p3-paanch', 'बजकर तैंतीस'),
  walkin: s('s4p3-wapas').start - 0.3,
  oneout: s('s4p3-ek').start - 0.4,
  oneText: w('s4p3-ek', 'एक बाहर'),
  uncle3: s('s4p3-kaise').start - 0.4,
  door: s('s4p3-bhai').end + 0.5,
  bro: s('s4p3-bhai').end + 0.4,
  jump: s('s4p3-chaubis').end + 0.9,
  uncle4: s('s4p3-chaubis').end + 1.45,
  road: s('s4p3-wapsi').start - 0.5,
  mirror: s('s4p3-bata').start - 1.2,
  seat: s('s4p3-khaali').start - 0.2,
  mirror2: s('s4p3-khaali').end + 0.8,
  black: s('s4p3-khaali').end + 1.95,
  end: s('s4p3-cta').start - 0.6,
};
K.moons.push(K.fifth);

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.taxi) return <FootOfBed t={t} tilt={-12} voidEyes />;
  if (t < K.station) return <HillRoad t={t} p={prog(t, K.taxi, K.station)} />;
  if (t < K.title) return <Station t={t} />;
  if (t < K.quarter) return <TitleMist t={t} p={prog(t, K.title, K.quarter)} />;
  if (t < K.uncle) return <QuarterWide t={t} door={0} who={0} push={prog(t, K.quarter, K.uncle) * 0.3} />;
  if (t < K.legend) return <UncleClose t={t} talk={talkOf(t, 's4p3-diya')} eyes={t < s('s4p3-andar').start + 1.2 ? 'closed' : 'open'} look={t < s('s4p3-andar').start + 1.2 ? 0.4 : 0} />;
  if (t < K.uncle2) return <Legend t={t} shot={prog(t, K.shot, K.shot + 1.2)} p={prog(t, K.legend, K.uncle2)} />;
  if (t < K.hand) return <UncleClose t={t} talk={talkOf(t, 's4p3-maangti')} eyes="open" p={prog(t, K.uncle2, K.hand)} />;
  if (t < K.rules) return <TunnelHand t={t} p={prog(t, K.hand, K.rules)} />;
  if (t < K.walkin) return <FiveNights t={t} times={K.moons} />;
  if (t < K.oneout) return <WalkIn t={t} p={prog(t, K.walkin, K.oneout)} />;
  if (t < K.uncle3) return <OneOut t={t} p={prog(t, K.oneout, K.uncle3)} />;
  if (t < K.bro) return <UncleClose t={t} talk={talkOf(t, 's4p3-bhai')} eyes={t > s('s4p3-bhai').start ? 'closed' : 'open'} tilt={t > s('s4p3-bhai').start ? -6 : 0} />;
  if (t < K.jump) return <QuarterWide t={t} door={ease(prog(t, K.door, K.door + 1.2))} who={prog(t, K.door + 0.6, K.door + 1.6)} push={prog(t, K.door + 1.6, K.jump)} />;
  if (t < K.uncle4) return <BrotherScare t={t} />;
  if (t < K.road) return <UncleClose t={t} talk={talkOf(t, 's4p3-himmat')} eyes="closed" tilt={-10} />;
  if (t < K.mirror) return <RoadAbove t={t} p={prog(t, K.road, K.mirror)} />;
  if (t < K.seat) return <Mirror t={t} zoom={prog(t, K.mirror, s('s4p3-bata').end)} close={0} />;
  if (t < K.mirror2) return <BackSeat t={t} />;
  if (t < K.black) return <Mirror t={t} zoom={1} close={prog(t, K.mirror2, K.mirror2 + 0.35)} />;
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
      <Cue src="soundeffect/human/creature-breath.mp3" at={0} until={K.taxi} vol={0.15} fadeOut={0.3} />
      {/* Dawn road to Barog, the station. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.taxi} until={K.title} vol={0.18} fadeIn={0.5} fadeOut={0.3} />
      <Cue bed src="soundeffect/foley/car-interior.wav" at={K.taxi} until={K.station} vol={0.22} loop fadeIn={0.4} fadeOut={0.3} />
      <Cue src="soundeffect/foley/crow-caw.mp3" at={K.station + 0.4} until={K.station + 2.4} vol={0.25} fadeOut={0.4} />
      <Cue src="soundeffect/foley/train-horn-hills.wav" at={K.station + 1.6} vol={0.15} />
      {/* Title. */}
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.title - 1.1} vol={0.3} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.title} vol={0.55} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.5} />
      {/* Outside the quarter: wind, his angithi crackling, music low. */}
      <Cue bed src="sound/music/best1.mp3" at={K.title + 0.2} until={K.legend} vol={0.16} fadeIn={1.5} fadeOut={0.5} />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.quarter} until={K.road} vol={0.12} fadeIn={0.5} fadeOut={0.5} />
      <Cue bed src="soundeffect/foley/diya-flame-flutter.wav" at={K.quarter} until={K.legend} vol={0.25} loop />
      {/* The legend: an old film, one shot, crows, his dog. */}
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={K.legend} until={K.uncle2} vol={0.15} />
      <Cue bed src="sound/drones/creepy-organ-drone.mp3" at={K.legend} until={K.uncle2 + 0.5} vol={0.18} fadeIn={0.8} fadeOut={0.5} />
      <Cue src="soundeffect/foley/gunshot-hills.wav" at={K.shot} vol={0.85} />
      <Cue src="soundeffect/foley/wing-flaps.wav" at={K.shot + 0.15} vol={0.5} />
      <Cue src="soundeffect/foley/wing-flaps.wav" at={K.shot + 0.4} vol={0.4} />
      <Cue src="soundeffect/foley/crow-caw.mp3" at={K.shot + 0.3} until={K.shot + 2.6} vol={0.45} fadeOut={0.4} />
      <Cue src="soundeffect/foley/dog-whimper.wav" at={K.shot + 1.6} vol={0.3} />
      {/* The rules. */}
      <Cue bed src="soundeffect/foley/diya-flame-flutter.wav" at={K.uncle2} until={K.hand} vol={0.25} loop />
      <Cue src="soundeffect/foley/frost-crackle.wav" at={K.hand + 0.2} vol={0.4} />
      <Cue src="soundeffect/human/whispers.mp3" at={K.hand} until={K.rules} vol={0.15} fadeIn={0.3} fadeOut={0.3} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={K.rules} until={K.uncle3} vol={0.2} fadeIn={0.8} fadeOut={0.5} />
      {K.moons.slice(0, 4).map((at, i) => <Cue key={`m${i}`} src="soundeffect/human/single-heartbeat.mp3" at={at} vol={0.5} />)}
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.fifth} vol={0.55} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.clock} vol={0.4} />
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.walkin + 0.3} until={K.oneout} vol={0.25} fadeOut={0.5} />
      <Cue src="soundeffect/foley/well-drip.wav" at={K.walkin + 3.2} vol={0.35} />
      <Cue src="soundeffect/risers/cinematic-wind-swell.mp3" at={K.oneout} until={K.uncle3} vol={0.35} fadeOut={0.4} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.oneText} until={K.uncle3} vol={0.3} fadeOut={0.3} />
      {/* His brother. */}
      <Cue bed src="soundeffect/foley/diya-flame-flutter.wav" at={K.uncle3} until={K.jump} vol={0.25} loop />
      <Cue src="soundeffect/foley/creaky-door-open.mp3" at={K.door} vol={0.6} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.door + 1.0} until={K.jump} vol={0.35} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.uncle4 + 0.3} vol={1} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.9} />
      <Cue src="soundeffect/human/monster-scream.mp3" at={K.jump} until={K.uncle4} vol={0.45} fadeOut={0.15} />
      <Cue bed src="sound/music/haunted-slow-orchestra.mp3" at={K.uncle4 + 0.3} until={K.road + 0.5} vol={0.16} fadeIn={1.2} fadeOut={0.5} />
      {/* The taxi back. */}
      <Cue bed src="soundeffect/foley/car-interior.wav" at={K.road} until={K.black} vol={0.4} loop fadeIn={0.5} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={s('s4p3-bata').end - 1} until={K.seat} vol={0.1} fadeIn={0.6} />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.seat} vol={0.25} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.mirror2 + 0.05} until={K.black} vol={1} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.mirror2 + 0.05} vol={0.9} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.mirror2 + 0.3} until={K.black} vol={0.4} />
      {/* End card; a whisper as it loops back to the recap. */}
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
  if (t < K.taxi) els.push(<div key="pv" style={{ ...text(46, '#cfd8e6'), top: 236, opacity: 0.9 }}>पिछले भाग में…</div>);
  if (t >= K.title && t < K.quarter) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.35], [0, 1], clamp) * interpolate(t, [K.quarter - 0.3, K.quarter], [1, 0], clamp);
    els.push(
      <div key="t1" style={{ ...text(44, '#cfd8e6'), top: 300, opacity: a(0), letterSpacing: 2 }}>HauntedToons प्रस्तुत करता है</div>,
      <div key="t2" style={{ ...text(200, '#f4f4f4', FONT.title), top: 420, opacity: a(0.4), transform: `scale(${1 + (1 - a(0.4)) * 0.15})` }}>सुरंग 33</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 700, opacity: a(0.9), textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>भाग 3/5 · बड़ोग</div>,
    );
  }
  const nm = fade(t, K.name, K.uncle + 0.3, 0.3);
  if (nm > 0) els.push(
    <div key="nm" style={{ position: 'absolute', left: 70, top: 1470, opacity: nm, textShadow: OUTLINE, borderLeft: `8px solid ${RED}`, paddingLeft: 24 }}>
      <div style={{ fontFamily: FONT.title, fontSize: 84, color: '#f4f4f4', lineHeight: 1.1 }}>धनीराम</div>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6' }}>40 साल · सुरंग 33 का गैंगमैन</div>
    </div>,
  );
  const lg = fade(t, K.legend + 0.2, K.uncle2, 0.3);
  if (lg > 0) els.push(<div key="lg" style={{ ...text(52, '#3a2c1c', FONT.memory), top: 300, opacity: lg, textShadow: 'none' }}>कहते हैं… सौ साल से भी पहले</div>);
  if (t >= K.clock && t < K.walkin) {
    const o = interpolate(t, [K.clock, K.clock + 0.25], [0, 1], clamp);
    els.push(<div key="clk" style={{ ...text(170, '#ff3b3b', FONT.title), top: 250, opacity: o, textShadow: `0 0 30px rgba(255,40,40,0.6), ${OUTLINE}` }}>3:33</div>);
  }
  if (t >= K.oneText && t < K.uncle3) {
    const o = interpolate(t, [K.oneText, K.oneText + 0.3], [0, 1], clamp);
    els.push(<div key="one" style={{ ...text(84, '#ff3b3b', FONT.title), top: 330, opacity: o, textShadow: `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}` }}>एक बाहर…<br />तो एक अंदर।</div>);
  }
  if (t >= K.end) {
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="e1" style={{ ...text(84, '#f4f4f4', FONT.title), top: 380, opacity: a(0.1) }}>आप किसे अंदर छोड़ते?</div>,
      <div key="e2" style={{ position: 'absolute', top: 570, width: 1080, display: 'flex', justifyContent: 'center', gap: 60, opacity: a(0.8) }}>
        {['🙋 ख़ुद को', '🚶‍♀️ दिशु को'].map((l) => (
          <div key={l} style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 58, color: '#f4f4f4', border: '4px solid #cfd8e6', borderRadius: 24, padding: '10px 36px', textShadow: OUTLINE }}>{l}</div>
        ))}
      </div>,
      <div key="e3" style={{ ...text(52), top: 730, opacity: a(1.4) }}>कमेंट करो 👇</div>,
      <div key="e4" style={{ ...text(56, RED, FONT.title), top: 900, opacity: a(2.0) }}>रात 3/5</div>,
      <div key="e5" style={{ ...text(78), top: 1180, opacity: a(2.6) }}>@hauntedtoons.horror</div>,
      <div key="e6" style={{ position: 'absolute', top: 1320, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(3.0) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 54, color: '#fff', padding: '12px 44px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE }}>
          FOLLOW करो
        </div>
      </div>,
      <div key="e7" style={{ ...text(48, '#cfd8e6'), top: 1470, opacity: a(3.5) }}>भाग 4 जल्द… "भूलना"</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

const showCaps = (t: number) => !(t >= K.title && t < K.quarter) && t < K.end;

// ---------- Composition ----------

export const S4Part3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.jump && t < K.jump + 0.5) || (t >= K.mirror2 + 0.05 && t < K.mirror2 + 0.6);
  const inCar = t >= K.mirror && t < K.black;
  const shake = jolt ? 30 : inCar ? 5 : 2.5;
  const legend = t >= K.legend && t < K.uncle2;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
        <AbsoluteFill>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920">
            <g style={t < K.taxi ? { filter: 'grayscale(0.7) brightness(0.8)' } : undefined}><Shot t={t} /></g>
          </svg>
        </AbsoluteFill>
      </Camera>
      {legend ? <FilmDamage /> : null}
      <ColorFlash t={t} at={K.title} color={RED} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={K.fifth} color={RED} peak={0.3} dur={0.35} />
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.6} dur={0.45} />
      <ColorFlash t={t} at={K.mirror2 + 0.05} color={RED} peak={0.6} dur={0.45} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {showCaps(t) ? <Captions t={t} tl={tl} hidden={[]} top={1250} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
