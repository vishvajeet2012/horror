// तेरह दिन — भाग 5/5 "आख़िरी हिसाब" (days 11-13, the finale, the user's script), in काठ-छाप. Inside the
// chained kothri a child scratches the door: "नानाजी… दरवाज़ा खोल दो…" — "रोना बंद कर! सुबह खोलूँगा!" —
// "अब आपकी बारी है…"; day 11: the photo clears, Gauri was Kamla's daughter, under the tulsi; eleven years ago:
// the ink pot, the chain, the rain water rising, Amma with the key, Babuji's no — ⚡ white eyes in the empty
// kothri; day 12: the forged will, the two pills, and Chinu points at Kamla — the other six; her last
// night with him and the milk, Gauri in the corner; day 13: both anklets at the tulsi, ⚡ Gauri's face;
// night: behind the kothri door, Babuji: "अम्मा… दरवाज़ा खोल दो…" — "दादाजी… अब सुबह नहीं होगी।"
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S3P5.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { prog } from '../lib/shot-utils';
import { PAPER, PindThali, PrintFrame, RED, WoodDefs } from '../lib/wc';
import { Black, SaankalShot } from '../lib/wc-p1';
import { Payal } from '../lib/wc-p2';
import { Chaura, ChinuNight, KamlaBox, Photo, ShadowWall } from '../lib/wc-p3';
import { BabujiBed, Envelope, FaceTears, WillReading } from '../lib/wc-p4';
import {
  AmmaKey, AmmaTable, BabujiFace, ChinuDay, ChinuPoints, CornerGirl, GauriFace, InkPot, KamlaPills, KothriCorridor, KothriEyes, KothriInside, KothriMorning,
  KothriWater, PenDrop,
} from '../lib/wc-p5';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg;
const END = tl.duration;
const ease = (p: number) => p * p * (3 - 2 * p);

const K = {
  scratch: 0.3,
  khats: [6.9, 7.4, 7.9],
  stop: s('s3p5-subah').end + 0.2,
  title: s('s3p5-bari').end + 0.4,
  day11: s('s3p5-din11').start - 0.4,
  kamla: s('s3p5-gauri').start - 0.2,
  clear: s('s3p5-gauri').end + 0.2,
  amma: s('s3p5-neeche').start - 0.15,
  beti: s('s3p5-beti').start - 0.2,
  chinu: s('s3p5-batao').start - 0.3,
  past: s('s3p5-batao').end + 0.3,
  angry: s('s3p5-kothri').start - 0.15,
  shut: s('s3p5-kothri').end + 0.2,
  water: s('s3p5-pani').start - 0.6,
  amma2: s('s3p5-pani').end + 0.2,
  no: s('s3p5-ekbaar').end + 0.2,
  morning: s('s3p5-awaaz').start - 0.2,
  dark1: s('s3p5-awaaz').end + 0.3,
  js1: s('s3p5-yahin').start - 0.6,
  day12: s('s3p5-yahin').end + 0.5,
  vakil: s('s3p5-vakil').start - 0.1,
  pen: s('s3p5-vakil').end + 0.15,
  rameshF: s('s3p5-ramesh').start - 0.15,
  sunitaF: s('s3p5-sunita').start - 0.2,
  line: s('s3p5-chup').start - 0.2,
  point: s('s3p5-chup').end + 0.1,
  kamlaF: s('s3p5-maine').start - 0.2,
  callback: s('s3p5-maine').end + 0.3,
  lastnight: s('s3p5-kyon').start - 1.7,
  kyon: s('s3p5-kyon').start - 0.1,
  peeche: s('s3p5-peeche').start - 0.1,
  pills2: s('s3p5-peeche').end + 0.15,
  corner: s('s3p5-badla').start - 0.2,
  day13: s('s3p5-din13').start - 1.6,
  maafF: s('s3p5-maaf').start - 0.15,
  shadow: s('s3p5-maaf').end + 0.2,
  js2: s('s3p5-cheekh').start - 0.4,
  calm: s('s3p5-cheekh').end + 0.2,
  night: s('s3p5-shant').start - 0.3,
  corridor: s('s3p5-shant').end + 0.3,
  scratch2: s('s3p5-andhera').end + 0.2,
  chinuF: s('s3p5-nahi').start - 0.2,
  final: s('s3p5-nahi').end + 0.2,
  slam: s('s3p5-kholo').end + 0.1,
};
const inPast = (t: number) => (t >= K.past && t < K.day12) || (t >= K.lastnight && t < K.day13);
const raining = (t: number) => t >= K.past && t < K.morning;

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  // Inside the kothri.
  if (t < K.title) return <KothriInside t={t} scratch={t >= K.scratch && t < K.stop ? 1 : 0} feet={t >= K.khats[2] && t < K.stop + 0.6 ? ease(prog(t, K.khats[2], K.khats[2] + 0.3)) : 0} />;
  if (t < K.day11) return <Black />;
  // Day 11: her name.
  if (t < K.kamla) return <AmmaTable t={t} push={prog(t, K.day11, K.kamla)} />;
  if (t < K.clear) return <FaceTears t={t} n={3} mood="worried" tears={ease(prog(t, K.kamla, K.clear - 0.5))} />;
  if (t < K.amma) return <Photo t={t} push={0.6} clear={ease(prog(t, K.clear + 0.2, K.amma - 0.2))} />;
  if (t < K.beti) return <FaceTears t={t} n={5} mood="scared" tears={ease(prog(t, K.amma, K.beti - 0.4))} />;
  if (t < K.chinu) return <Photo t={t} clear={1} push={0.6 - prog(t, K.beti, K.chinu) * 0.45} />;
  if (t < K.past) return <ChinuDay t={t} push={prog(t, K.chinu, K.past)} />;
  // Eleven years ago.
  if (t < K.angry) return <InkPot t={t} p={prog(t, K.past + 0.2, K.past + 1.4)} />;
  if (t < K.shut) return <BabujiFace t={t} mood="stern" no={0.25} />;
  if (t < K.water) return <SaankalShot t={t} p={prog(t, K.shut + 0.1, K.shut + 1.0)} />;
  if (t < K.amma2) return <KothriWater t={t} level={0.15 + prog(t, K.water, K.amma2) * 0.55} />;
  if (t < K.no) return <AmmaKey t={t} push={prog(t, K.amma2, K.no)} />;
  if (t < K.morning) return <BabujiFace t={t} mood="stern" no={1} />;
  if (t < K.dark1) return <KothriMorning t={t} push={prog(t, K.morning, K.dark1)} />;
  if (t < K.day12) return <KothriEyes t={t} p={t < K.js1 ? 0 : prog(t, K.js1, K.js1 + 0.3)} />;
  // Day 12.
  if (t < K.vakil) return <Envelope t={t} open={prog(t, K.day12 + 0.2, K.day12 + 1.4)} />;
  if (t < K.pen) return <WillReading t={t} envelope push={prog(t, K.vakil, K.pen) * 0.5} />;
  if (t < K.rameshF) return <PenDrop t={t} p={prog(t, K.pen, K.rameshF)} />;
  if (t < K.sunitaF) return <FaceTears t={t} n={1} mood="guilty" tears={ease(prog(t, K.rameshF, K.sunitaF - 1))} />;
  if (t < K.line) return <FaceTears t={t} n={2} mood="scared" tears={ease(prog(t, K.sunitaF, K.line - 1))} />;
  if (t < K.kamlaF) return <ChinuPoints t={t} point={prog(t, K.point, K.point + 0.7)} />;
  if (t < K.callback) return <FaceTears t={t} n={3} mood="blank" tears={0.35 * ease(prog(t, K.kamlaF, K.callback))} />;
  if (t < K.lastnight) return <KamlaBox t={t} />;
  // Her last night with him.
  if (t < K.kyon) return <KamlaPills t={t} p={prog(t, K.lastnight + 0.2, K.kyon) * 0.5} />;
  if (t < K.peeche) return <BabujiBed t={t} push={prog(t, K.kyon, K.peeche) * 0.3} mood="worried" />;
  if (t < K.pills2) return <BabujiBed t={t} push={0.5 + prog(t, K.peeche, K.pills2) * 0.2} />;
  if (t < K.corner) return <KamlaPills t={t} p={0.5 + prog(t, K.pills2, K.corner) * 0.5} />;
  if (t < K.day13) return <CornerGirl t={t} push={prog(t, K.corner, K.day13)} />;
  // Day 13: the last rite.
  if (t < K.maafF) return (
    <Chaura t={t} amma="kneel" diya={1} push={prog(t, K.day13, K.maafF) * 0.35} ground={
      <g><Payal x={430} y={1450} s={0.7} rot={-6} /><Payal x={660} y={1452} s={0.7} rot={6} /><PindThali x={820} y={1560} s={0.6} /></g>
    } />
  );
  if (t < K.shadow) return <FaceTears t={t} n={5} mood="scared" tears={ease(prog(t, K.maafF, K.shadow - 0.4))} />;
  if (t < K.js2) return <ShadowWall t={t} child={ease(prog(t, K.shadow + 0.2, K.shadow + 1.2))} near={t < s('s3p5-kyunahi').end ? 0 : 0.5} push={prog(t, K.shadow, K.js2) * 0.4} />;
  if (t < K.calm) return <GauriFace t={t} p={prog(t, K.js2, K.js2 + 0.4)} />;
  if (t < K.night) return <Chaura t={t} khStand soil={0.3} push={0.2} />;
  // Night: the last door.
  if (t < K.corridor) return <Chaura t={t} night khStand push={0.2 + prog(t, K.night, K.corridor) * 0.2} />;
  if (t < K.chinuF) return <KothriCorridor t={t} push={prog(t, K.corridor, K.chinuF) * 0.3} shake={t >= K.scratch2 ? 0.6 : 0} />;
  if (t < K.final) return <ChinuNight t={t} push={prog(t, K.chinuF, K.final)} />;
  if (t < K.slam) return <KothriCorridor t={t} chinu={false} push={0.3 + ease(prog(t, K.final, K.slam)) * 0.7} shake={t >= s('s3p5-kholo').start ? 2 : 0.2} />;
  return <Black />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Silences: when the scratching stops; from the morning he opened the door to her eyes; no melody while
// the will is read; after Kamla's confession; from Gauri's question to her face; and the last door.
const musicGate = (t: number) => {
  const off = (a: number, b: number, f = 0.3) => (t > a && t < b ? interpolate(t, [a, a + f], [1, 0], clamp) : 1);
  return Math.min(off(K.stop, K.title), off(s('s3p5-awaaz').end, K.day12 + 0.5), off(K.day12, K.point), off(s('s3p5-maine').end, K.lastnight), off(s('s3p5-kyunahi').end, K.calm + 1), off(s('s3p5-andhera').start - 0.3, END + 1));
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

const PILL_POPS = [0, 1, 2, 3, 4, 5].map((i) => (i < 3 ? K.lastnight + 0.2 + i * 0.5 : K.pills2 + (i - 3) * 0.5));

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Music: best2 in the kothri, best1 (low) for her name and the past, none for the will, best2 to the end. */}
      <Cue bed src="sound/music/best2.mp3" at={0} until={K.day11 + 1} fadeOut={1} volAt={(t) => 0.2 * musicGate(t)} />
      <Cue bed src="sound/music/best1.mp3" at={K.day11} until={K.day12 + 1} fadeIn={1.2} fadeOut={1} volAt={(t) => 0.22 * musicGate(t)} />
      <Cue bed src="sound/music/best2.mp3" at={K.point - 1} until={END} fadeIn={1.5} fadeOut={1} volAt={(t) => 0.22 * musicGate(t)} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={0} until={END} vol={0.3} loop fadeOut={1} />
      {/* The kothri: small nails on the wood, his khadaun outside, then nothing. */}
      <Cue src="soundeffect/foley/nail-scratch.wav" at={K.scratch} until={K.stop} vol={0.6} loop fadeOut={0.05} />
      {K.khats.map((at, i) => <Cue key={`k${i}`} src="soundeffect/foley/wood-tak.wav" at={at} vol={0.75 + i * 0.1} />)}
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.6} />
      {/* Day 11: the anklets. */}
      <Cue src="soundeffect/foley/payal.wav" at={K.day11 + 1.0} vol={0.4} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.clear + 0.4} vol={0.3} />
      {/* Eleven years ago: thunder and rain, the ink pot, the door and the chain, the water; the morning;
          ⚡ her eyes. */}
      <Cue src="sound/ambience/rain-loop.wav" at={K.past} until={K.morning} vol={0.45} loop fadeIn={0.4} fadeOut={0.6} />
      <Cue src="soundeffect/impacts/impact-thunder.mp3" at={K.past + 0.1} vol={0.45} />
      <Cue src="soundeffect/glitch/glass-crack.wav" at={K.past + 0.85} vol={0.7} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.shut + 0.05} vol={0.7} />
      <Cue src="soundeffect/foley/old-door-lock.mp3" at={K.shut + 0.4} vol={0.6} />
      <Cue src="soundeffect/foley/steel-clink.wav" at={K.shut + 0.9} vol={0.5} />
      <Cue src="soundeffect/foley/deep-water-bubbles.mp3" at={K.water} until={K.amma2} vol={0.3} fadeOut={0.4} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.amma2} until={K.morning} vol={0.3} fadeOut={0.4} />
      <Cue src="soundeffect/foley/crow-caw.mp3" at={K.morning + 0.3} until={K.morning + 2.3} vol={0.15} fadeOut={0.4} />
      <Cue src="soundeffect/foley/well-drip.wav" at={K.morning + 1.5} vol={0.4} />
      <Cue src="soundeffect/human/strong-breathing.mp3" at={K.js1 - 0.25} until={K.js1 + 0.6} vol={0.7} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.js1} until={K.day12} vol={1} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.js1} until={K.day12} vol={0.8} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.js1} vol={0.8} />
      <Cue src="soundeffect/impacts/horror-impact.mp3" at={K.js1} until={K.day12} vol={1} fadeOut={0.2} />
      <Cue src="soundeffect/foley/paper-rip.wav" at={K.js1 + 0.03} vol={0.9} />
      {/* Day 12: only a clock; the envelope; the pen hitting the floor; then the low bass and an anklet. */}
      <Cue src="soundeffect/foley/clock-tick-tock.mp3" at={K.day12} until={K.point} vol={0.3} fadeOut={0.5} />
      <Cue src="soundeffect/foley/page-turn.wav" at={K.day12 + 0.3} vol={0.55} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.pen + 0.75} vol={0.6} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.point} until={K.day13} loop vol={0.2} fadeIn={0.8} fadeOut={1} />
      <Cue src="soundeffect/foley/payal.wav" at={K.point + 0.6} vol={0.35} />
      {/* Her last night: the pills popping out of the strip; the lamp; an anklet in the corner. */}
      <Cue src="soundeffect/foley/diya-flame-flutter.wav" at={K.lastnight} until={K.day13} vol={0.25} loop fadeOut={0.5} />
      {PILL_POPS.map((at, i) => <Cue key={`p${i}`} src="soundeffect/foley/laptop-click.wav" at={at} vol={0.45} />)}
      <Cue src="soundeffect/foley/payal.wav" at={s('s3p5-badla').end + 0.1} vol={0.55} />
      <Cue src="soundeffect/foley/payal.wav" at={s('s3p5-badla').end + 0.8} vol={0.4} />
      {/* Day 13: the bell of the rite, the anklets, a child's breath, ⚡ her face; one last khat. */}
      <Cue src="soundeffect/foley/temple-bell.wav" at={K.day13 + 0.3} vol={0.3} />
      <Cue src="soundeffect/foley/payal.wav" at={s('s3p5-maaf').end + 0.1} vol={0.5} />
      <Cue src="soundeffect/human/child-breath.wav" at={K.shadow + 0.3} vol={0.45} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.js2} until={K.calm} vol={1} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.js2} until={K.calm} vol={0.8} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.js2} vol={0.9} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.calm + 0.5} vol={0.6} />
      {/* Night: crickets; the old door creaking; nails on the inside of it; the slam. */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={K.night} until={K.final} vol={0.18} loop fadeIn={0.8} fadeOut={0.5} />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.corridor + 0.4} vol={0.4} />
      <Cue src="soundeffect/foley/nail-scratch.wav" at={K.scratch2} until={K.chinuF + 0.3} vol={0.65} loop fadeOut={0.2} />
      <Cue src="soundeffect/foley/slow-floorboard-creak.mp3" at={K.final + 0.3} vol={0.35} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.slam} vol={1} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.slam} vol={0.85} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.slam} vol={0.9} />
    </>
  );
};

// ---------- Text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const text = (size: number, color = PAPER, font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);
const Stamp: React.FC<{ t: number; a: number; b: number; children: React.ReactNode }> = ({ t, a, b, children }) => (
  <div style={{ position: 'absolute', top: 90, width: 1080, display: 'flex', justifyContent: 'center', opacity: fade(t, a, b, 0.3) }}>
    <div style={{ fontFamily: FONT.title, fontSize: 56, color: PAPER, padding: '4px 34px', border: `4px solid ${PAPER}`, background: '#060505', textShadow: OUTLINE }}>{children}</div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const title = fade(t, K.title, K.day11 - 0.05, 0.3);
  if (title > 0) els.push(<div key="title" style={{ ...text(150, PAPER, FONT.title), top: 640, opacity: title }}>तेरह दिन<br /><span style={{ color: RED, fontSize: 92 }}>आख़िरी हिसाब</span></div>);
  els.push(
    <Stamp key="d11" t={t} a={K.day11 + 0.1} b={K.day11 + 2.6}>दिन 11</Stamp>,
    <Stamp key="past" t={t} a={K.past + 0.1} b={K.past + 2.8}>ग्यारह साल पहले</Stamp>,
    <Stamp key="d12" t={t} a={K.day12 + 0.1} b={K.day12 + 2.6}>दिन 12</Stamp>,
    <Stamp key="last" t={t} a={K.lastnight + 0.1} b={K.lastnight + 2.6}>आख़िरी रात</Stamp>,
    <Stamp key="d13" t={t} a={K.day13 + 0.1} b={K.day13 + 2.6}>दिन 13</Stamp>,
  );
  // Day 7 she asked "who is this girl?" — she knew.
  const cb = fade(t, K.callback + 0.1, K.lastnight - 0.05, 0.25);
  if (cb > 0) {
    els.push(
      <div key="cb1" style={{ ...text(64, PAPER, FONT.title), top: 210, opacity: cb }}>दिन 7 · कमला: “ये बच्ची कौन है?”</div>,
      <div key="cb2" style={{ ...text(92, RED, FONT.title), top: 340, opacity: fade(t, K.callback + 0.9, K.lastnight - 0.05, 0.2) }}>वो सब जानती थी।</div>,
    );
  }
  if (t >= K.slam) {
    const a = (d: number, len = 0.6) => interpolate(t, [K.slam + d, K.slam + d + len], [0, 1], clamp);
    els.push(
      <div key="e1" style={{ ...text(120, PAPER, FONT.title), top: 620, opacity: a(0.4) }}>तेरह दिन<br /><span style={{ fontSize: 80 }}>समाप्त।</span></div>,
      <div key="e2" style={{ ...text(62, RED, FONT.title), top: 960, opacity: a(1.2) }}>कुछ दरवाज़े… मौत के बाद भी नहीं खुलते।</div>,
      <div key="e3" style={{ ...text(46), top: 1360, opacity: a(2.2) }}>क्या कमला ने सही किया? कमेंट करो 👇</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const S3Part5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shake = (t >= K.js1 && t < K.js1 + 0.7) || (t >= K.js2 && t < K.calm) || (t >= K.slam - 1.3 && t < K.slam) ? 30 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#060505' }}>
      <Camera progress={0} zoom={[1.02, 1.02]} shake={shake}>
        <AbsoluteFill>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920">
            <WoodDefs frame={frame} />
            <g filter="url(#wcRough)"><Shot t={t} /></g>
            {/* Rain across the past; memories get a faint carved wash and dark edges. */}
            {raining(t) && Array.from({ length: 46 }).map((_, i) => {
              const x = (i * 97 + t * 260) % 1180 - 50, y = (i * 211 + t * 2300) % 2100 - 100;
              return <line key={i} x1={x} y1={y} x2={x - 22} y2={y + 70} stroke={PAPER} strokeWidth={2.4} opacity={0.35} />;
            })}
            {inPast(t) && <g><rect width={1080} height={1920} fill="url(#wcT3)" opacity={0.14} />{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={540} cy={960} rx={760 + k * 90} ry={1180 + k * 120} fill="none" stroke="#060505" strokeWidth={180} opacity={0.22} />)}</g>}
            <PrintFrame />
          </svg>
        </AbsoluteFill>
      </Camera>
      <ColorFlash t={t} at={K.js1} color={RED} peak={0.5} dur={0.4} />
      <ColorFlash t={t} at={K.js2} color={RED} peak={0.65} dur={0.45} />
      <ColorFlash t={t} at={K.slam} color={RED} peak={0.4} dur={0.5} />
      <Overlays t={t} />
      {t < K.slam ? <Captions t={t} tl={tl} hidden={[]} top={210} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
