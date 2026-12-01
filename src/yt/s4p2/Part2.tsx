// YouTube (16:9) version of src/s4p2. Same timeline, shots and sound as the reel; only the framing (focusAt),
// on-screen text and end card are laid out for landscape.
// सुरंग 33 — भाग 2/5 "परछाईं" (HauntedToons). Recap; dawn, she has sat up all night facing the wall.
// He watches her: the Maggi going cold, the hill dogs backing away whining, coal smoke and tunnel water
// coming off her, "मैं बिल्कुल ठीक हूँ", a laugh with no sound; his video from the Mall — no shadow under
// her. 3:33: Dishu from inside the tunnel, people standing in the dark, "पाँचवीं रात", 1%. A reel posts
// itself at 3:33 — ⚡ her own face behind her. "हाथ दो।" from her number. In his black screen, she sits at
// the foot of his bed: "जो चीज़ अँधेरे से बनी हो… उसकी परछाईं नहीं होती।"
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../../generated/S4P2.json';
import p1Data from '../../generated/S4P1.json';
import { makeTimeline, type TimelineData } from '../../lib/timeline';
import { Camera, clamp, ColorFlash, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { END_COL, Landscape, OUTLINE, SubscribeButton, YtCaptions, ytText as text } from '../../lib/yt';
import { Black, EndBg, FaceAbove, PhoneScreen, RED, Room, Vlog } from '../../lib/sr-p1';
import { BatteryCry, BlackScreen, Dogs, FootOfBed, Maggi, MallRoad, Message, Okay, Reel, SilentLaugh, Smell, TitleRidge, TunnelPeople } from '../../lib/sr-p2';

const tl = makeTimeline(tlData as TimelineData);
const p1 = makeTimeline(p1Data as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const ease = (p: number) => p * p * (3 - 2 * p);
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const talkOf = (t: number, id: string) => (t >= s(id).start && t < s(id).end ? 1 : 0);

const K = {
  recap2: s('s4p2-recap2').start - 0.25,
  dawn: s('s4p2-hook').start - 0.5,
  title: s('s4p2-hook').end + 0.3,
  maggi: s('s4p2-maggi').start - 0.15,
  dogs: s('s4p2-kutte').start - 0.3,
  smell: s('s4p2-gandh').start - 0.3,
  okay: s('s4p2-theek').start - 0.3,
  laugh: s('s4p2-hansi').start - 0.3,
  silent: w('s4p2-hansi', 'ये दिशु') - 0.1,
  mall: s('s4p2-video').start - 0.6,
  feet: w('s4p2-parchhai', 'दिशु की'),
  noShadow: w('s4p2-parchhai', 'कोई परछाईं'),
  night: s('s4p2-333').start - 0.6,
  ring: w('s4p2-333', 'फ़ोन फिर') + 0.2,
  pickup: s('s4p2-log').start - 0.6,
  call: s('s4p2-paanch').start - 0.3,
  fifth: w('s4p2-paanch', 'पाँचवीं रात'),
  battery: s('s4p2-battery').start - 0.3,
  hangup: s('s4p2-battery').end + 0.3,
  ping: s('s4p2-reel').start - 1.0,
  reel: s('s4p2-reel').start - 0.2,
  emerge: s('s4p2-reelvoice').start + 0.3,
  jump: s('s4p2-reelvoice').end + 1.6,
  black: s('s4p2-reelvoice').end + 2.05,
  typing: s('s4p2-likha').start - 1.8,
  shown: s('s4p2-likha').start - 1.0,
  mirror: s('s4p2-likha').end + 0.5,
  foot: w('s4p2-mat', 'मत ढूँढो') - 0.1,
  voidAt: w('s4p2-mat', 'जो चीज़'),
  blackEnd: s('s4p2-mat').end + 0.5,
  end: s('s4p2-cta').start - 0.6,
};

// ---------- Picture ----------

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.recap2) return <PhoneScreen t={t} connected={1} callT={t + 3} fade={0} />;
  if (t < K.dawn) return <FaceAbove t={t} p={prog(t, K.recap2, K.dawn)} />;
  if (t < K.title) return <Room t={t} ring={0} rise={1} dawn={0.4 + 0.4 * prog(t, K.dawn, K.title)} />;
  if (t < K.maggi) return <TitleRidge t={t} p={prog(t, K.title, K.maggi)} />;
  if (t < K.dogs) return <Maggi t={t} t0={K.maggi} />;
  if (t < K.smell) return <Dogs t={t} t0={K.dogs} />;
  if (t < K.okay) return <Smell t={t} t0={K.smell} />;
  if (t < K.laugh) return <Okay t={t} talk={talkOf(t, 's4p2-haan')} smile={t > s('s4p2-haan').end ? 0.9 : 0.4} />;
  if (t < K.silent) {
    // Memory: the real Dishu laughing in her vlog, warm and faded.
    return <g><Vlog t={t} t0={K.laugh} talk={0} laugh={1} cover={0} /><rect width={1080} height={1920} fill="#c8913e" opacity={0.28} /></g>;
  }
  if (t < K.mall) return <SilentLaugh t={t} />;
  if (t < K.night) return <MallRoad t={t} t0={K.mall} feet={prog(t, K.feet, K.feet + 1.4)} />;
  if (t < K.pickup) return <Room t={t} ring={t >= K.ring ? 1 : 0} rise={0} />;
  if (t < K.call) return <TunnelPeople t={t} look={prog(t, s('s4p2-log').end - 1.5, s('s4p2-log').end)} />;
  if (t < K.battery) return <PhoneScreen t={t} connected={1} callT={t - K.pickup} fade={0} />;
  if (t < K.hangup) return <BatteryCry t={t} />;
  if (t < K.reel) return <Room t={t} ring={t >= K.ping ? 0.6 : 0} rise={0} />;
  if (t < K.black) return <Reel t={t} emerge={prog(t, K.emerge, K.jump - 0.4)} jump={prog(t, K.jump, K.jump + 0.3)} />;
  if (t < K.typing) return <Black />;
  if (t < K.mirror) return <Message t={t} typing={t < K.shown ? 1 : 0} shown={t >= K.shown ? 1 : 0} />;
  if (t < K.foot) return <BlackScreen t={t} reveal={prog(t, K.mirror, K.mirror + 1.5)} />;
  if (t < K.blackEnd) return <FootOfBed t={t} tilt={-12 * ease(prog(t, K.foot, s('s4p2-mat').end))} voidEyes={t >= K.voidAt} />;
  if (t < K.end) return <Black />;
  return <EndBg t={t} />;
};

// ---------- 16:9 framing ----------

// Stage-y (on the 1080x1920 reel stage) to centre the 16:9 frame on, for each state of `Shot` (same thresholds).
// scale < 1 only where the subject is taller than the 1080 window. Captions sit over the bottom ~150px.
export const focusAt = (t: number): { focus: number; scale?: number } => {
  if (t < K.recap2) return { focus: 880 };                                   // call status, avatar, name, waveform
  if (t < K.dawn) return { focus: 910 };                                     // her face above him, brow to chin
  if (t < K.title) return { focus: 830 };                                    // the window and her, sat up facing the wall
  if (t < K.maggi) return { focus: 1060 };                                   // church tower to the lamp's foot
  if (t < K.dogs) return { focus: 1110 };                                    // her face and the plate
  if (t < K.smell) return { focus: 1380, scale: 0.85 };                      // her face and both dogs (too tall at 1:1)
  if (t < K.okay) return { focus: 900 };                                     // her face, wisps rising, drips
  if (t < K.laugh) return { focus: 880 };                                    // her face, talking
  if (t < K.silent) return { focus: 880 };                                   // vlog: beanie to chin (mouth above captions)
  if (t < K.mall) return { focus: 880 };                                     // laughing face
  if (t < K.night) return { focus: 1300 + 80 * ease(prog(t, K.feet, K.feet + 1.4)) }; // lamp, her, his shadow; tilts down with the push-in on her feet
  if (t < K.pickup) return { focus: 920 };                                   // moon window, her asleep, the phone above the captions
  if (t < K.call) return { focus: 1160 };                                    // the standing people, heads to feet
  if (t < K.battery) return { focus: 880 };                                  // the call screen again
  if (t < K.hangup) return { focus: 1200, scale: 0.8 };                      // her face and the 1% phone, clear of the captions
  if (t < K.reel) return { focus: 920 };                                     // the room again, phone glowing
  if (t < K.black) return { focus: 1300 - 440 * ease(prog(t, K.emerge, K.jump - 0.4)) }; // Dishu + "3:33 AM" row, tilting up as the copy emerges
  if (t < K.typing) return { focus: 960 };
  if (t < K.mirror) return { focus: 730 };                                   // 3:35 and the message bubble
  if (t < K.foot) return { focus: 1020 };                                    // her reflection
  if (t < K.blackEnd) return { focus: 800 };                                 // moon window and her face
  if (t < K.end) return { focus: 960 };
  return { focus: 880 };                                                     // "33" and the arch
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.5, 0.5, 1], clamp));
  return d;
};
// No music or ambience while she laughs without a sound.
const hush = (t: number) => (t >= K.silent && t < K.mall ? 0 : 1);

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; volAt?: (t: number) => number; bed?: boolean; trim?: number }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, volAt, bed, trim,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = volAt ? volAt(tAbs) : vol;
    if (bed) v *= duck(tAbs) * hush(tAbs);
    if (fadeIn > 0) v *= Math.min(1, local / fadeIn);
    if (fadeOut > 0 && until !== undefined) v *= Math.min(1, Math.max(0, (until - tAbs) / fadeOut));
    return Math.max(0, Math.min(1, v));
  };
  return (
    <Sequence from={Math.round(at * fps)} durationInFrames={dur} layout="none" name={src.split('/').pop()}>
      <Html5Audio src={staticFile(src)} volume={volume} loop={loop} trimBefore={trim ? Math.round(trim * fps) : undefined} />
    </Sequence>
  );
};

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  const vlog = p1.seg('s4p1-vlog');
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Recap. */}
      <Cue src="soundeffect/glitch/static-whoosh.mp3" at={0} vol={0.35} />
      <Cue src="soundeffect/glitch/signal-interference.mp3" at={0} until={K.recap2} vol={0.1} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.recap2} until={K.dawn} vol={0.6} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.recap2} vol={0.6} />
      {/* Dawn: she has sat up all night, facing the wall. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.dawn} until={K.title} vol={0.35} fadeIn={0.4} />
      <Cue bed src="soundeffect/foley/clock-tick-tock.mp3" at={K.dawn} until={K.title} vol={0.22} />
      {/* Title sting. */}
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.title - 1.1} vol={0.3} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.title} vol={0.55} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.5} />
      <Cue src="soundeffect/foley/train-horn-hills.wav" at={K.title + 0.4} vol={0.18} />
      {/* Day: music under everything until the night. */}
      <Cue bed src="sound/music/best1.mp3" at={K.title + 0.2} until={K.night} vol={0.18} fadeIn={1.5} fadeOut={0.6} />
      <Cue src="soundeffect/foley/steel-clink.wav" at={K.maggi + 0.5} vol={0.35} />
      <Cue bed src="soundeffect/foley/clock-tick-tock.mp3" at={K.maggi} until={K.dogs} vol={0.15} />
      <Cue bed src="sound/ambience/bazaar-crowd.mp3" at={K.dogs} until={K.smell} vol={0.12} fadeIn={0.3} fadeOut={0.3} />
      <Cue src="soundeffect/foley/dog-whimper.wav" at={K.dogs + 0.8} vol={0.6} />
      <Cue src="soundeffect/foley/dog-whimper.wav" at={K.dogs + 3.4} vol={0.35} />
      {/* The tunnel coming off her. */}
      <Cue bed src="soundeffect/foley/toy-train-tunnel.wav" at={K.smell} until={K.okay} vol={0.12} fadeIn={0.8} fadeOut={0.4} />
      <Cue bed src="sound/ambience/creepy-tomb-ambience.mp3" at={K.smell} until={K.okay} vol={0.2} fadeIn={0.5} fadeOut={0.3} />
      <Cue src="soundeffect/foley/well-drip.wav" at={K.smell + 0.6} vol={0.4} />
      <Cue src="soundeffect/foley/well-drip.wav" at={K.smell + 1.9} vol={0.3} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.okay} until={K.silent} vol={0.2} fadeIn={0.3} fadeOut={0.2} />
      {/* Her real laugh, from Part 1's vlog — then the silent one. */}
      <Cue src={vlog.file} at={K.laugh + 0.3} until={K.silent} trim={vlog.end - vlog.start - 1.7} vol={0.45} fadeOut={0.3} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={K.laugh} until={K.silent} vol={0.12} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={s('s4p2-hansi').end + 0.3} vol={0.4} />
      {/* Mall Road at dusk, his video. */}
      <Cue src="soundeffect/glitch/rec-beep.wav" at={K.mall + 0.1} vol={0.35} />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.mall} until={K.night} vol={0.2} fadeIn={0.5} fadeOut={0.4} />
      <Cue bed src="sound/ambience/bazaar-crowd.mp3" at={K.mall} until={K.noShadow} vol={0.06} fadeOut={0.4} />
      <Cue src="soundeffect/impacts/glitchy-suspense-hit.mp3" at={K.noShadow} vol={0.6} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.noShadow} vol={0.45} />
      {/* 3:33. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.night} until={END} vol={0.35} loop fadeOut={1} />
      <Cue bed src="soundeffect/foley/clock-tick-tock.mp3" at={K.night} until={K.ring} vol={0.2} fadeOut={0.2} />
      <Cue src="soundeffect/foley/phone-vibrate.wav" at={K.ring} until={K.pickup} vol={0.7} loop />
      <Cue src="soundeffect/foley/phone-ring-soft.wav" at={K.ring} until={K.pickup} vol={0.22} loop />
      <Cue src="soundeffect/foley/call-pick.wav" at={K.pickup} vol={0.6} />
      <Cue src="soundeffect/glitch/signal-interference.mp3" at={K.pickup} until={K.hangup} vol={0.1} fadeOut={0.2} />
      <Cue src="soundeffect/human/whispers.mp3" at={K.pickup} until={K.call} vol={0.15} fadeIn={0.5} fadeOut={0.4} />
      <Cue bed src="sound/ambience/creepy-tomb-ambience.mp3" at={K.pickup} until={K.call} vol={0.25} fadeIn={0.3} fadeOut={0.3} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={s('s4p2-log').end - 1.2} vol={0.35} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.fifth} until={K.hangup} vol={0.3} fadeIn={0.4} fadeOut={0.3} />
      <Cue src="soundeffect/glitch/call-end.wav" at={K.hangup - 0.2} vol={0.5} />
      {/* The reel. */}
      <Cue src="soundeffect/foley/notif-ping.wav" at={K.ping} vol={0.5} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={K.reel} until={K.jump} vol={0.1} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.emerge} until={K.jump} vol={0.1} fadeIn={1.5} />
      <Cue src="soundeffect/human/creature-scream.mp3" at={K.jump} until={K.black + 0.3} vol={0.7} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.jump} vol={0.8} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.9} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.jump + 0.2} until={K.black + 0.1} vol={0.5} />
      {/* "हाथ दो।" — then her, at the foot of his bed. */}
      <Cue src="soundeffect/foley/notif-ping.wav" at={K.shown} vol={0.55} />
      <Cue src="soundeffect/foley/slow-floorboard-creak.mp3" at={K.mirror + 0.2} vol={0.35} />
      <Cue src="soundeffect/human/creature-breath.mp3" at={s('s4p2-mat').start} until={K.blackEnd} vol={0.14} fadeIn={0.5} fadeOut={0.3} />
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.voidAt - 0.2} vol={0.3} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.blackEnd} vol={0.6} />
      {/* End card; the phone buzzes again as it loops to the recap's call. */}
      <Cue bed src="sound/music/best2.mp3" at={K.end} until={END} vol={0.2} fadeIn={1} fadeOut={0.6} />
      <Cue src="soundeffect/foley/phone-vibrate.wav" at={END - 2.6} until={END} vol={0.45} />
    </>
  );
};

// ---------- Text (16:9) ----------

// Small watermark in the top-right corner, outside the picture.
const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 40, right: 48, textAlign: 'right', fontFamily: FONT.caption, fontWeight: 800, fontSize: 28, color: '#ffffff', opacity: 0.55, textShadow: OUTLINE, letterSpacing: 1 }}>
    <span style={{ color: '#ff4a4a' }}>◉</span> @hauntedtoons.horror
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // Between the call status and the avatar on the phone; on the hair above her face after the jolt.
  if (t < K.dawn) els.push(<div key="pv" style={{ ...text(40, '#cfd8e6'), top: 100, opacity: 0.9 }}>पिछले भाग में…</div>);
  if (t >= K.title && t < K.maggi) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.35], [0, 1], clamp) * interpolate(t, [K.maggi - 0.3, K.maggi], [1, 0], clamp);
    els.push(
      <div key="t1" style={{ ...text(40, '#cfd8e6'), top: 250, opacity: a(0), letterSpacing: 2 }}>HauntedToons प्रस्तुत करता है</div>,
      <div key="t2" style={{ ...text(180, '#f4f4f4', FONT.title), top: 330, fontWeight: 400, opacity: a(0.4), transform: `scale(${1 + (1 - a(0.4)) * 0.15})` }}>सुरंग 33</div>,
      <div key="t3" style={{ ...text(58, '#ff3b3b'), top: 590, opacity: a(0.9), textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>भाग 2/5 · परछाईं</div>,
    );
  }
  if (t >= K.noShadow && t < K.night) {
    const o = interpolate(t, [K.noShadow, K.noShadow + 0.2], [0, 1], clamp);
    els.push(<div key="ns" style={{ ...text(80, '#ff3b3b', FONT.title), top: 340, fontWeight: 400, opacity: o, transform: `scale(${1.2 - 0.2 * o})`, textShadow: `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}` }}>परछाईं नहीं थी।</div>);
  }
  if (t >= K.fifth && t < K.battery) {
    // In the gap between "कॉल चालू" and the avatar, as in the reel.
    const o = interpolate(t, [K.fifth, K.fifth + 0.25], [0, 1], clamp);
    els.push(<div key="p5" style={{ ...text(64, '#ff3b3b', FONT.title), top: 108, fontWeight: 400, opacity: o, textShadow: `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}` }}>पाँचवीं रात?</div>);
  }
  if (t >= K.end) {
    // End card in the left column; the right half stays free for YouTube's end-screen elements.
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="e1" style={{ ...text(84, '#f4f4f4', FONT.title), ...END_COL, top: 85, fontWeight: 400, opacity: a(0.1) }}>असली दिशु कौन है?</div>,
      <div key="e2" style={{ position: 'absolute', top: 235, ...END_COL, display: 'flex', justifyContent: 'center', gap: 40, opacity: a(0.8) }}>
        {['📱 फ़ोन वाली', '🛏️ कमरे वाली'].map((l) => (
          <div key={l} style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#f4f4f4', border: '4px solid #cfd8e6', borderRadius: 24, padding: '8px 30px', textShadow: OUTLINE }}>{l}</div>
        ))}
      </div>,
      <div key="e3" style={{ ...text(46), ...END_COL, top: 370, opacity: a(1.4) }}>कमेंट करो 👇</div>,
      <div key="e4" style={{ ...text(54, RED, FONT.title), ...END_COL, top: 455, fontWeight: 400, opacity: a(2.0) }}>रात 2/5</div>,
      <div key="e5" style={{ ...text(56), ...END_COL, top: 540, opacity: a(2.6) }}>@hauntedtoons.horror</div>,
      <SubscribeButton key="e6" t={t} top={635} opacity={a(3.0)} />,
      <div key="e7" style={{ ...text(44, '#cfd8e6'), ...END_COL, top: 795, opacity: a(3.5) }}>भाग 3 जल्द… "बड़ोग"</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

const showCaps = (t: number) => !(t >= K.title && t < K.maggi) && t < K.end;

// ---------- Composition ----------

export const YtS4Part2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.jump && t < K.jump + 0.5) || (t >= K.recap2 && t < K.recap2 + 0.3);
  const shake = jolt ? 30 : t >= K.night ? 3 : 2.5;
  const { focus, scale } = focusAt(t);
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Landscape focus={focus} scale={scale}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <g style={t < K.dawn ? { filter: 'grayscale(0.7) brightness(0.8)' } : undefined}><Shot t={t} /></g>
            </svg>
          </AbsoluteFill>
        </Camera>
      </Landscape>
      <ColorFlash t={t} at={K.recap2} color={RED} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={K.title} color={RED} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={K.noShadow} color={RED} peak={0.3} dur={0.3} />
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.6} dur={0.45} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {showCaps(t) ? <YtCaptions t={t} tl={tl} hidden={[]} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
