// YouTube (16:9) version of src/s4p1. Same timeline, shots and sound as the reel; only the framing (focusAt),
// on-screen text and end card are laid out for landscape.
// सुरंग 33 — भाग 1/5 "दो हाथ" (HauntedToons). Cold open in the tunnel's dark; Apvarg and Dishu on the
// Kalka-Shimla toy train, her vlog; the old gangman: "कोई हाथ माँगे… तो मत देना"; Tunnel 33, the lights
// die, her voice from the right, then from the left at the window; he takes the left hand — ice cold.
// Daylight: she sits on his left, smiling too wide; her beanie on the empty right seat, her phone on the
// tracks. 3:33 at night: Dishu calls from inside the tunnel while Dishu sleeps opposite — ⚡ her face
// right above him: "फ़ोन रख दो… वो मैं नहीं हूँ।"
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../../generated/S4P1.json';
import { makeTimeline, type TimelineData } from '../../lib/timeline';
import { Camera, clamp, ColorFlash, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { END_COL, Landscape, OUTLINE, SubscribeButton, YtCaptions, ytText as text } from '../../lib/yt';
import {
  Black, Clasp, ColdDark, Compartment, CopyFlash, CryFlash, Darkness, DishuLaugh, EndBg, FaceAbove, Mountains, PhoneOnTrack, PhoneScreen,
  RED, Room, SeatLeft, SeatRight, TitleBg, TunnelRush, UncleEyes, Vlog, WindowStare,
} from '../../lib/sr-p1';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const ease = (p: number) => p * p * (3 - 2 * p);
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const talkOf = (t: number, id: string) => (t >= s(id).start && t < s(id).end ? 1 : 0);

const K = {
  lamps: Array.from({ length: 10 }).map((_, i) => 0.4 + i * 1.25),
  copyFlash: w('s4p1-badal', 'बदल') + 0.2,
  rule: s('s4p1-hook').end + 0.05,
  title: s('s4p1-badal').end + 0.3,
  hills: s('s4p1-intro').start - 0.15,
  vlog: s('s4p1-vlog').start - 0.2,
  cover: w('s4p1-vlog', 'बोरिंग'),
  uncle: s('s4p1-uncle').start - 0.3,
  laugh: s('s4p1-movie').start - 0.25,
  eyes: s('s4p1-khaali').start - 0.35,
  rush: s('s4p1-khaali').end + 0.3,
  inside: w('s4p1-ghusi', 'में घुसी'),
  lightsOff: w('s4p1-ghusi', 'बत्ती') + 0.25,
  drop: s('s4p1-right').end,
  glass: s('s4p1-left').start + 0.8,
  clasp: s('s4p1-pakda').start - 0.6,
  grip: w('s4p1-pakda', 'पकड़'),
  exit: s('s4p1-bahar').start - 0.7,
  emptySeat: s('s4p1-daayi').start - 0.1,
  backLeft: s('s4p1-nahi').start - 0.35,
  track: s('s4p1-gira').start - 0.3,
  stare: w('s4p1-gira', 'और पूरे') - 0.1,
  room: s('s4p1-333').start - 0.6,
  ring: w('s4p1-333', 'मेरा फ़ोन') + 0.5,
  screen: w('s4p1-333', 'स्क्रीन') - 0.1,
  bed: s('s4p1-bed').start - 0.2,
  call: s('s4p1-call').start - 0.5,
  pickup: s('s4p1-call').start - 0.3,
  hangup: s('s4p1-call').end + 0.4,
  jump: s('s4p1-rakh').start - 0.6,
  cry: s('s4p1-rakh').end + 0.2,
  black: s('s4p1-rakh').end + 0.7,
  end: s('s4p1-cta').start - 0.6,
};

// ---------- Picture ----------

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.title) {
    if (t >= K.copyFlash && t < K.copyFlash + 0.1) return <CopyFlash t={t} />;
    return <ColdDark t={t} lamps={K.lamps} />;
  }
  if (t < K.hills) return <TitleBg t={t} p={prog(t, K.title, K.hills)} />;
  if (t < K.vlog) return <Mountains t={t} p={prog(t, K.hills, K.vlog)} />;
  if (t < K.uncle) return <Vlog t={t} t0={K.vlog} talk={talkOf(t, 's4p1-vlog')} laugh={t > s('s4p1-vlog').end - 1.6 && t < s('s4p1-vlog').end ? 1 : 0} cover={ease(prog(t, K.cover, K.cover + 0.6))} />;
  if (t < K.laugh) return <Compartment t={t} talk={talkOf(t, 's4p1-niyam')} close={prog(t, s('s4p1-niyam').start - 0.3, s('s4p1-niyam').start + 0.9) * 0.35} />;
  if (t < K.eyes) return <DishuLaugh t={t} laugh={t < s('s4p1-movie').end ? 1 : 0.3} />;
  if (t < K.rush) return <UncleEyes t={t} talk={talkOf(t, 's4p1-khaali')} p={prog(t, K.eyes, K.rush)} />;
  if (t < K.inside) return <TunnelRush t={t} p={prog(t, K.rush, K.inside)} off={0} />;
  if (t < K.lightsOff) {
    // The compartment in the tunnel's dark, its bulb stuttering, then dead.
    const f = Math.sin(t * 40) > 0.2 ? 0.55 : 0.85;
    return <g><Compartment t={t} talk={0} close={0.35} /><rect width={1080} height={1920} fill="#000" opacity={f} /></g>;
  }
  if (t < K.clasp) return <Darkness t={t} phone={t < K.drop + 0.7 ? 1 - prog(t, K.drop + 0.5, K.drop + 0.7) : 0} drop={prog(t, K.drop, K.drop + 0.55)} glass={ease(prog(t, K.glass, s('s4p1-baayin').end))} />;
  if (t < K.exit) return <Clasp t={t} reach={prog(t, K.clasp, K.grip)} grip={prog(t, K.grip, K.grip + 0.5)} frost={prog(t, s('s4p1-thanda').start, s('s4p1-thanda').end + 0.3)} />;
  if (t < K.emptySeat) return <SeatLeft t={t} flash={interpolate(t, [K.exit, K.exit + 0.9], [1, 0], clamp)} tilt={0} talk={0} />;
  if (t < K.backLeft) return <SeatRight t={t} />;
  if (t < K.track) return <SeatLeft t={t} flash={0} tilt={-10 * ease(prog(t, K.backLeft, s('s4p1-nahi').end))} talk={talkOf(t, 's4p1-nahi')} />;
  if (t < K.stare) return <PhoneOnTrack t={t} />;
  if (t < K.room) return <WindowStare t={t} />;
  if (t < K.screen) return <Room t={t} ring={t >= K.ring ? 1 : 0} rise={0} />;
  if (t < K.bed) return <PhoneScreen t={t} connected={0} callT={0} fade={0} />;
  if (t < K.call) return <Room t={t} ring={1} rise={0} />;
  if (t < K.hangup) return <PhoneScreen t={t} connected={t >= K.pickup ? 1 : 0} callT={t - K.pickup} fade={0} />;
  if (t < K.jump) return <Room t={t} ring={0.25} rise={prog(t, K.hangup + 0.2, K.jump - 0.2)} />;
  if (t < K.cry) return <FaceAbove t={t} p={prog(t, K.jump, K.cry)} />;
  if (t < K.black) return <CryFlash t={t} />;
  if (t < K.end) return <Black />;
  return <EndBg t={t} />;
};

// ---------- 16:9 framing ----------

// The stage-y (on the 1080x1920 reel stage) each of Shot's states is centred on in the 16:9 frame, which shows
// stage [focus-540, focus+540]. Same thresholds as Shot; captions sit over the frame's bottom ~180px.
export const focusAt = (t: number): number => {
  if (t < K.title) return 1000; // ColdDark: the lamp-lit window (470..1090) and both heads; CopyFlash's face (608..1334) fits too
  if (t < K.hills) return 1250; // TitleBg: the "33" plaque above, the black arch behind the title
  if (t < K.vlog) return 1150; // Mountains: the toy train (~1095..1185) on both tiers of the bridge (1166..1614)
  if (t < K.uncle) return 960; // Vlog: beanie to chin (493..1244), eyes mid-frame; Apvarg's palm rises over the lower half
  if (t < K.laugh) return 800; // Compartment: Dhaniram cap to chest (zooms around 760), the window at the left
  if (t < K.eyes) return 850; // DishuLaugh: her face (508..1112) and the whole window (380..1080)
  if (t < K.rush) return 1000; // UncleEyes: cap badge, eyes (~850..900) upper third, mouth (~1250) above the captions
  if (t < K.inside) return 1020; // TunnelRush: centred on the zoom origin (1020), plaque and arch in frame
  if (t < K.lightsOff) return 800; // the compartment in the dark: as Compartment
  if (t < K.clasp) return 1000; // Darkness: the window (520..1080) with the hand on the glass; her phone light at 1100, then it drops
  if (t < K.exit) return 960; // Clasp: both hands (~865..1255), with room above them for the "नियम टूटा" stamp
  if (t < K.emptySeat) return 1000; // SeatLeft: her too-wide smile (hair 614 .. chin 1064) and the window
  if (t < K.backLeft) return 1070; // SeatRight: the empty seat (700..1440), beanie at ~1060..1284
  if (t < K.track) return 1000; // SeatLeft, "नहीं तो": her face tilting
  if (t < K.stare) return 1360; // PhoneOnTrack: the phone (1236..1684) between the sleepers, "1%" at ~1300
  if (t < K.room) return 920; // WindowStare: her face (603..1110), eyes on the window
  if (t < K.screen) return 1020; // Room: the window, Dishu asleep (head ~985) and the ringing phone (~1300) clear of the captions
  if (t < K.bed) return 760; // PhoneScreen: status line, avatar (574..946) and "दिशु" (~970..1060)
  if (t < K.call) return 1020; // Room: as above
  if (t < K.hangup) return 760; // PhoneScreen, connected: timer, crying avatar, name
  if (t < K.jump) return 1020; // Room: her silhouette sitting up against the window (head top ~640 at the end)
  if (t < K.cry) return 940; // FaceAbove: the whole face (523..1393), void eyes upper-middle
  if (t < K.black) return 960; // CryFlash: her face (713..1283) with the hair above
  if (t < K.end) return 960; // Black
  return 880; // EndBg: the faint "33" (400..500) and the arch's crown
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
      {/* Cold open: the train roaring in the tunnel, a lamp whooshing past now and then. */}
      <Cue bed src="soundeffect/foley/toy-train-tunnel.wav" at={0} until={K.title + 0.3} vol={0.5} loop fadeOut={0.4} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={K.title} vol={0.3} loop fadeOut={0.3} />
      {K.lamps.filter((a) => a < K.title - 0.5).map((at, i) => <Cue key={`l${i}`} src="soundeffect/risers/horror-swish.mp3" at={at} vol={0.12} />)}
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.copyFlash} vol={0.55} />
      {/* Title: HauntedToons sting, the horn echoing off the hills. */}
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.title - 1.1} vol={0.35} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.title} vol={0.6} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.55} />
      <Cue src="soundeffect/foley/train-horn-hills.wav" at={K.title + 0.5} vol={0.45} />
      {/* Daytime: the train outside, then inside; music until the tunnel. */}
      <Cue bed src="sound/music/best1.mp3" at={K.title + 0.2} until={K.lightsOff} fadeIn={1.5} fadeOut={0.3}
        volAt={(t) => 0.22 * (t >= K.eyes ? 0.45 : 1)} />
      <Cue bed src="soundeffect/foley/toy-train-run.wav" at={K.title + 0.3} until={K.vlog} vol={0.45} loop fadeIn={0.8} fadeOut={0.3} />
      <Cue bed src="soundeffect/foley/toy-train-run.wav" at={K.vlog} until={K.inside + 0.3} vol={0.26} loop fadeOut={0.3} />
      <Cue src="soundeffect/glitch/rec-beep.wav" at={K.vlog + 0.1} vol={0.35} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={s('s4p1-khaali').end + 0.1} vol={0.35} />
      {/* Tunnel 33: the horn, the roar, the lights die. */}
      <Cue src="soundeffect/foley/train-horn-hills.wav" at={K.rush} vol={0.75} />
      <Cue bed src="soundeffect/foley/toy-train-tunnel.wav" at={K.inside - 0.3} until={K.exit} vol={0.55} loop fadeIn={0.3} fadeOut={0.2} />
      <Cue src="soundeffect/glitch/power-cut.wav" at={K.lightsOff} vol={0.8} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={s('s4p1-right').start} until={K.grip} vol={0.35} fadeIn={0.5} fadeOut={0.3} />
      <Cue src="soundeffect/foley/steel-clink.wav" at={K.drop + 0.55} vol={0.35} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={s('s4p1-left').start} until={s('s4p1-baayin').end} vol={0.08} fadeIn={0.6} fadeOut={0.4} />
      <Cue src="soundeffect/human/whispers.mp3" at={s('s4p1-baayin').start} until={K.clasp + 0.5} vol={0.12} fadeIn={0.5} fadeOut={0.4} />
      {/* The hand. */}
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.grip + 0.1} vol={0.5} />
      <Cue src="soundeffect/foley/frost-crackle.wav" at={s('s4p1-thanda').start} vol={0.55} />
      <Cue src="soundeffect/human/whistle-breath.wav" at={s('s4p1-thanda').start + 0.3} vol={0.3} />
      {/* Out into the light. */}
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={K.exit} vol={0.55} />
      <Cue bed src="soundeffect/foley/toy-train-run.wav" at={K.exit} until={K.track} vol={0.32} loop fadeOut={0.3} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={K.exit + 0.5} until={K.room} vol={0.22} fadeIn={1} fadeOut={0.5} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.backLeft + 0.2} vol={0.35} />
      <Cue bed src="sound/ambience/creepy-tomb-ambience.mp3" at={K.track} until={K.stare} vol={0.3} fadeIn={0.2} fadeOut={0.2} />
      <Cue src="soundeffect/foley/well-drip.wav" at={K.track + 0.4} vol={0.4} />
      <Cue src="soundeffect/foley/well-drip.wav" at={K.track + 1.5} vol={0.3} />
      <Cue bed src="soundeffect/foley/toy-train-run.wav" at={K.stare} until={K.room} vol={0.2} loop fadeOut={0.3} />
      {/* 3:33 in the hotel room. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.room} until={END} vol={0.35} loop fadeOut={1} />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.room} until={K.jump} vol={0.15} fadeIn={0.8} fadeOut={0.3} />
      <Cue bed src="soundeffect/foley/clock-tick-tock.mp3" at={K.room} until={K.ring} vol={0.2} fadeOut={0.2} />
      <Cue src="soundeffect/foley/phone-vibrate.wav" at={K.ring} until={K.pickup} vol={0.7} loop />
      <Cue src="soundeffect/foley/phone-ring-soft.wav" at={K.ring} until={K.pickup} vol={0.22} loop />
      <Cue src="soundeffect/foley/call-pick.wav" at={K.pickup} vol={0.6} />
      <Cue src="soundeffect/glitch/signal-interference.mp3" at={K.pickup} until={K.hangup} vol={0.1} fadeOut={0.2} />
      <Cue src="soundeffect/glitch/call-end.wav" at={K.hangup - 0.2} vol={0.5} />
      <Cue src="soundeffect/foley/slow-floorboard-creak.mp3" at={K.hangup + 0.4} vol={0.35} />
      {/* ⚡ Her face above him. */}
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.cry} vol={1} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.9} />
      <Cue src="soundeffect/impacts/horror-impact.mp3" at={K.jump} vol={0.7} />
      <Cue src="soundeffect/human/creature-breath.mp3" at={K.jump + 0.4} until={K.cry} vol={0.2} fadeOut={0.3} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.cry} vol={0.7} />
      {/* End card, and the loop back to the first frame: the tunnel, her voice. */}
      <Cue bed src="sound/music/best2.mp3" at={K.end} until={END} vol={0.2} fadeIn={1} fadeOut={0.6} />
      <Cue src="soundeffect/foley/toy-train-tunnel.wav" at={END - 3.4} until={END} vol={0.25} fadeIn={1} />
      <Cue src={s('s4p1-cold').file} at={END - 3.0} vol={0.3} />
    </>
  );
};

// ---------- On-screen text (16:9) ----------

const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

// HauntedToons watermark, on every frame: small, top-right.
const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 40, right: 48, fontFamily: FONT.caption, fontWeight: 800, fontSize: 28, color: '#ffffff', opacity: 0.55, textShadow: OUTLINE, letterSpacing: 1 }}>
    <span style={{ color: '#ff4a4a' }}>◉</span> @hauntedtoons.horror
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const rule = fade(t, K.rule, K.title + 0.05, 0.3);
  if (rule > 0) els.push(
    <div key="rule" style={{ ...text(76, RED), top: 300, opacity: rule }}>अँधेरे में कोई हाथ माँगे…<br />तो मत देना।</div>,
  );
  if (t >= K.title && t < K.hills) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.35], [0, 1], clamp) * interpolate(t, [K.hills - 0.3, K.hills], [1, 0], clamp);
    els.push(
      <div key="t1" style={{ ...text(40, '#cfd8e6'), top: 250, opacity: a(0), letterSpacing: 2 }}>HauntedToons प्रस्तुत करता है</div>,
      <div key="t2" style={{ ...text(170, '#f4f4f4', FONT.title), top: 320, fontWeight: 400, opacity: a(0.4), transform: `scale(${1 + (1 - a(0.4)) * 0.15})` }}>सुरंग 33</div>,
      <div key="t3" style={{ ...text(58, '#ff3b3b'), top: 570, opacity: a(0.9), textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>भाग 1/5 · दो हाथ</div>,
    );
  }
  if (t >= K.grip + 0.3 && t < K.exit) {
    const o = interpolate(t, [K.grip + 0.3, K.grip + 0.45], [0, 1], clamp);
    els.push(
      <div key="toota" style={{ position: 'absolute', top: 300, left: 0, width: 1920, display: 'flex', justifyContent: 'center', opacity: o }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 70, color: RED, border: `6px solid ${RED}`, padding: '6px 34px', transform: `rotate(-6deg) scale(${1.25 - 0.25 * o})`, textShadow: OUTLINE }}>नियम टूटा</div>
      </div>,
    );
  }
  if (t >= K.end) {
    // End card: everything in the left column; the right half stays free for YouTube's end-screen elements.
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="e1" style={{ ...text(76, '#f4f4f4', FONT.title), ...END_COL, top: 100, fontWeight: 400, opacity: a(0.1) }}>आप कौन सा हाथ पकड़ते?</div>,
      <div key="e2" style={{ position: 'absolute', top: 230, ...END_COL, display: 'flex', justifyContent: 'center', gap: 90, opacity: a(0.8) }}>
        {['बायाँ', 'दायाँ'].map((l) => (
          <div key={l} style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 56, color: '#f4f4f4', border: '4px solid #cfd8e6', borderRadius: 22, padding: '8px 38px', textShadow: OUTLINE }}>✋ {l}</div>
        ))}
      </div>,
      <div key="e3" style={{ ...text(46), ...END_COL, top: 370, opacity: a(1.4) }}>कमेंट करो 👇</div>,
      <div key="e4" style={{ ...text(50, RED, FONT.title), ...END_COL, top: 455, fontWeight: 400, opacity: a(2.0) }}>रात 1/5</div>,
      <div key="e5" style={{ ...text(58), ...END_COL, top: 560, opacity: a(2.6) }}>@hauntedtoons.horror</div>,
      <SubscribeButton key="e6" t={t} top={655} opacity={a(3.0)} />,
      <div key="e7" style={{ ...text(44, '#cfd8e6'), ...END_COL, top: 810, opacity: a(3.5) }}>भाग 2 जल्द… "परछाईं"</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// ---------- Composition ----------

export const YtS4Part1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = t >= K.jump && t < K.jump + 0.5;
  const shake = jolt ? 30 : t >= K.lightsOff && t < K.exit ? 4 : t < K.title ? 4 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Landscape focus={focusAt(t)}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Landscape>
      <ColorFlash t={t} at={K.copyFlash} color={RED} peak={0.35} dur={0.2} />
      <ColorFlash t={t} at={K.title} color={RED} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.6} dur={0.45} />
      <ColorFlash t={t} at={K.cry} color="#ffffff" peak={0.35} dur={0.15} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t >= K.hills && t < K.end ? <YtCaptions t={t} tl={tl} hidden={[]} /> : null}
      {t < K.title ? <YtCaptions t={t} tl={tl} hidden={[]} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
