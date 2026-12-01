// YouTube (16:9) version of Story 1 Part 4. Same timeline, shots and sound as the reel (src/s1p4); only the framing,
// on-screen text and end card are laid out for landscape.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../../generated/S1P4.json';
import { makeTimeline, type TimelineData } from '../../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { ChannelName, END_COL, InstaLine, Landscape, OUTLINE, SubscribeButton, YtBrand, YtCaptions, ytText as text } from '../../lib/yt';
import { CtaShot } from '../../s1p1/shots';
import {
  BackwardsShot, CliffClockShot, CliffShot, HookShot, JumpShot, LaneShot, LoriShot, Night3Shot, PalHumShot, PalMaaShot,
  PalShot, RecapShot, RecapWellShot, SachFaceShot, SachShot, TapeShot, WakeShot, type ShotProps,
} from '../../s1p4/shots';

const tl = makeTimeline(tlData as TimelineData);

const T = {
  hookEnd: tl.seg('p4-hook').end,
  title: tl.seg('p4-hook').end + 0.25,
  recap: tl.seg('p4-recap-maa').start,
  recapEnd: tl.seg('p4-recap-cry').end,
  yank: tl.word('p4-pal-1', 'कलाई'),
  hum: tl.seg('p4-hum').start,
  lane: tl.scene('lane').start,
  sach: tl.scene('sach').start,
  tape: tl.scene('tape').start,
  fake: tl.seg('p4-fake').start,
  fakeEnd: tl.seg('p4-fake').end,
  lori: tl.scene('lori').start,
  night3: tl.scene('night3').start,
  sleep: tl.word('p4-raat-1', 'आँख'),
  wake: tl.scene('wake').start,
  look: tl.seg('p4-raat-3').start,
  jump: tl.seg('p4-jump').start,
  backwards: tl.scene('backwards').start,
  cliff: tl.scene('cliff').start,
  call1: tl.seg('p4-call1').start,
  call2: tl.seg('p4-call2').start,
  cut: tl.scene('cta').start,
  end: tl.duration,
};

// focus: the stage-y (on the 1080x1920 reel stage) each shot is centred on in the 16:9 frame.
// scale < 1 where the shot needs more of the stage's height than a 1080-tall slice.
const SHOTS: { scenes: string[]; C: React.FC<ShotProps>; fadeIn?: number; fadeOut?: number; focus: number; scale?: number }[] = [
  { scenes: ['hook'], C: HookShot, fadeIn: 0, focus: 1300 },
  { scenes: ['recap'], C: RecapShot, fadeIn: 0, focus: 900 },
  { scenes: ['recapWell'], C: RecapWellShot, fadeIn: 0, fadeOut: 0.1, focus: 960 },
  { scenes: ['pal'], C: PalShot, focus: 1280 },
  { scenes: ['palMaa'], C: PalMaaShot, fadeIn: 0, focus: 900 },
  { scenes: ['palHum'], C: PalHumShot, focus: 960 },
  { scenes: ['lane'], C: LaneShot, fadeIn: 0.15, focus: 1250 },
  { scenes: ['sach'], C: SachShot, focus: 900 },
  { scenes: ['sachFace'], C: SachFaceShot, focus: 900 },
  { scenes: ['tape'], C: TapeShot, focus: 1018 },
  // Maa, the diya and her tall shadow on the wall (shadow's head is up at y≈490).
  { scenes: ['lori'], C: LoriShot, focus: 1120, scale: 0.9 },
  { scenes: ['night3'], C: Night3Shot, fadeOut: 0, focus: 1000 },
  { scenes: ['wake'], C: WakeShot, fadeIn: 0, fadeOut: 0, focus: 960 },
  { scenes: ['jump'], C: JumpShot, fadeIn: 0, fadeOut: 0.1, focus: 900 },
  // The whole doorway plus Maa backing into it.
  { scenes: ['backwards'], C: BackwardsShot, focus: 1160, scale: 0.9 },
  { scenes: ['cliff'], C: CliffShot, focus: 960 },
  { scenes: ['cliffClock'], C: CliffClockShot, fadeIn: 0, fadeOut: 0, focus: 1010 },
  { scenes: ['cta'], C: CtaShot, fadeIn: 0, focus: 1380 },
];
const RANGES = SHOTS.map((s) => ({ ...s, start: tl.scene(s.scenes[0]).start, end: tl.scene(s.scenes[s.scenes.length - 1]).end }));

// ---------- Sound (same mix as the reel) ----------

const duck = (t: number) => {
  let d = 1;
  for (const s of tl.segments) d = Math.min(d, interpolate(t, [s.start - 0.15, s.start, s.end, s.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Everything drains away while he wakes and looks up, so the jumpscare lands in silence.
const hush = (t: number) =>
  Math.min(
    interpolate(t, [T.sleep + 0.5, T.sleep + 1.5, T.jump, T.jump + 0.5], [1, 0.08, 0.08, 1], clamp),
    interpolate(t, [T.cliff - 0.3, T.cliff, T.call1, T.call1 + 0.4], [1, 0.3, 0.3, 1], clamp),
  );

const Cue: React.FC<{
  src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean;
  volAt?: (tAbs: number) => number; bed?: boolean;
}> = ({ src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, volAt, bed }) => {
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
      <Html5Audio src={staticFile(src)} volume={volume} loop={loop} />
    </Sequence>
  );
};

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((s) => {
        // The recap crying stops dead, exactly like at the end of Part 3.
        const frames = s.id === 'p4-recap-cry' ? Math.ceil((s.end - s.start) * fps) : Math.ceil(s.fileDuration * fps) + 3;
        return (
          <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={frames} layout="none" name={s.id}>
            <Html5Audio src={staticFile(s.file)} volume={s.id.startsWith('p4-hum') ? 0.7 : 1} />
          </Sequence>
        );
      })}

      {/* Beds */}
      <Cue bed src="sound/ambience/crickets-night-nature.mp3" at={0} until={T.recap} vol={0.2} fadeIn={0.5} fadeOut={0.3} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={T.sach} vol={0.3} fadeIn={0.5} fadeOut={1} loop />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={T.yank} until={T.lane + 3.5} vol={0.3} fadeIn={0.3} fadeOut={0.6} loop />
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={T.lane - 0.2} until={T.sach - 0.2} vol={0.45} fadeOut={0.4} />
      <Cue bed src="sound/music/haunted-slow-orchestra.mp3" at={T.sach} until={T.tape} vol={0.28} fadeIn={1.2} fadeOut={1} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={T.fake - 0.6} until={T.fakeEnd + 0.5} vol={0.12} fadeIn={0.2} loop />
      <Cue bed src="sound/drones/creepy-organ-drone.mp3" at={T.fake} until={T.lori} vol={0.22} fadeIn={1.5} fadeOut={1} />
      <Cue bed src="soundeffect/foley/diya-flame-flutter.wav" at={T.lori} until={T.night3} vol={0.25} fadeIn={0.5} loop />
      <Cue bed src="sound/ambience/crickets-night-nature.mp3" at={T.lori} until={T.wake} vol={0.16} fadeIn={1} />
      <Cue src="soundeffect/foley/clock-tick-tock.mp3" at={T.night3} until={T.sleep + 1.4} vol={0.22} fadeOut={1.2} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={T.tape} until={T.cut} loop
        volAt={(t) => interpolate(t, [T.tape, T.wake, T.cliff, T.cut], [0.15, 0.3, 0.45, 0.6], clamp)} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={T.wake + 0.5} until={T.jump - 0.1} vol={0.6} fadeIn={0.8} />
      <Cue src="soundeffect/foley/dogs-howling-chorus.mp3" at={T.cliff + 0.2} until={T.call1 - 0.2} vol={0.22} fadeOut={0.3} />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={T.call2} until={T.cut} vol={0.4} fadeIn={0.5} loop />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={T.cut + 1.0} until={T.end} vol={0.12} fadeIn={1.5} fadeOut={1} loop />

      {/* Hook / title / recap */}
      <Cue src="soundeffect/foley/dog-howl-distant.mp3" at={1.2} vol={0.12} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.title} vol={0.8} />
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={T.title} vol={0.45} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={T.title + 0.03} vol={0.25} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={T.recapEnd + 0.1} vol={0.35} />

      {/* Being dragged away; the humming in the well */}
      <Cue src="soundeffect/risers/horror-swish.mp3" at={T.yank} vol={0.5} />
      {[0, 1.9].map((d) => <Cue key={d} src="soundeffect/foley/well-drip.wav" at={T.hum - 0.8 + d} vol={0.45} />)}

      {/* Flashback + tape */}
      <Cue src="soundeffect/foley/wooden-floorboard-creak.mp3" at={T.sach + 1.2} vol={0.3} />
      <Cue src="soundeffect/foley/cassette-player.mp3" at={T.fake - 1.0} vol={0.6} />
      <Cue src="soundeffect/foley/tape-stop.wav" at={T.fakeEnd + 0.1} vol={0.55} />

      {/* Wake → ⚡ jumpscare */}
      {[0.3, 1.3, 2.1, 2.8].map((d) => <Cue key={d} src="soundeffect/foley/cave-drop-splash.mp3" at={T.wake + d} vol={0.35} />)}
      <Cue src="soundeffect/impacts/door-bang.wav" at={T.jump + 0.08} vol={1} />
      <Cue src="soundeffect/human/monster-scream.mp3" at={T.jump + 0.08} vol={0.45} />
      <Cue src="soundeffect/human/creature-scream.mp3" at={T.jump + 0.1} vol={0.25} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.jump + 0.08} vol={0.8} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={T.jump + 0.1} vol={0.45} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={T.jump + 1.0} vol={0.1} />
      <Cue src="soundeffect/foley/footsteps-mud-puddle.mp3" at={T.backwards + 0.4} vol={0.4} />
      <Cue src="soundeffect/foley/door-creak-wind.mp3" at={T.backwards + 2.2} vol={0.35} />

      {/* Cliff */}
      {[0.4, 2.6].map((d) => <Cue key={d} src="soundeffect/foley/well-drip.wav" at={T.cliff + d} vol={0.5} />)}
      <Cue src="soundeffect/risers/reverse-riser.wav" at={T.cut - 4} vol={0.45} />
      <Cue src="soundeffect/foley/clock-tick-tock.mp3" at={T.cut - 2.2} until={T.cut - 0.05} vol={0.35} />
      <Cue src="soundeffect/impacts/horror-impact.mp3" at={T.cut - 0.05} vol={1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.cut - 0.02} vol={0.8} />
    </>
  );
};

// ---------- On-screen text (16:9) ----------

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const els: React.ReactNode[] = [];

  const hookOut = interpolate(t, [T.hookEnd + 0.05, T.hookEnd + 0.25], [1, 0], clamp);
  if (hookOut > 0) {
    els.push(
      <div key="hp" style={{ ...text(32, '#bfc6d6'), top: 54, opacity: 0.8 * hookOut, fontWeight: 400 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
      <div key="hook" style={{ ...text(80), top: 120, opacity: hookOut }}>
        22 साल में किसी ने मुझे<br />
        <span style={{ color: '#E0242E', textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>असली नाम से नहीं पुकारा…</span>
      </div>,
    );
  }

  if (t >= T.title && t < T.recap - 0.1) {
    const tOut = T.recap - 0.1;
    const op = interpolate(t, [T.title, T.title + 0.15, tOut - 0.35, tOut], [0, 1, 1, 0], clamp);
    const g = t - T.title < 0.35 ? (random(`tg${frame}`) - 0.5) * 30 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: '#000', opacity: op }}>
        <div style={{ ...text(170, '#f3efe6', FONT.title), top: 330, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>जवाब मत देना</div>
        <div style={{ ...text(52, '#c9c2b5'), top: 580, fontWeight: 400, letterSpacing: 4 }}>PART 4</div>
      </AbsoluteFill>,
    );
  }

  if (t >= T.recap - 0.1 && t < T.recapEnd + 0.3) {
    els.push(<div key="pichhle" style={{ ...text(38, '#cfc8bb'), top: 54, fontWeight: 400, letterSpacing: 2, opacity: 0.85 }}>पिछले भाग में…</div>);
  }

  // The phone fills the middle of the frame here, so "रात 3/3" sits in the left side column.
  if (t >= T.night3 + 0.1 && t < T.night3 + 2.8) {
    const op = interpolate(t, [T.night3 + 0.1, T.night3 + 0.5, T.night3 + 2.2, T.night3 + 2.8], [0, 1, 1, 0], clamp);
    els.push(<div key="night" style={{ ...text(110, '#f3efe6', FONT.title), left: 30, width: 420, top: 470, fontWeight: 400, opacity: op, textShadow: `0 0 40px rgba(179,18,27,0.7), ${OUTLINE}` }}>रात 3/3</div>);
  }

  ([['p4-call1', '1', 'पहली पुकार'], ['p4-call2', '2', 'दूसरी पुकार']] as const).forEach(([id, n, label]) => {
    const s = tl.seg(id).start;
    if (t < s - 0.1 || t > s + 2.8) return;
    const op = interpolate(t, [s - 0.1, s + 0.1, s + 2.2, s + 2.8], [0, 1, 1, 0], clamp);
    els.push(
      <div key={id} style={{ position: 'absolute', top: 40, left: 0, width: 1920, textAlign: 'center', opacity: op }}>
        <div style={{ fontFamily: FONT.title, fontSize: 300, lineHeight: 1, color: 'rgba(255,255,255,0.16)' }}>{n}</div>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 54, color: '#E0242E', textShadow: OUTLINE }}>{label}</div>
      </div>,
    );
  });

  if (t >= T.cut) {
    const a = (d: number, len = 0.5) => interpolate(t, [T.cut + d, T.cut + d + len], [0, 1], clamp);
    els.push(
      <div key="p5" style={{ ...text(140, '#f3efe6'), ...END_COL, top: 170, opacity: a(0.9), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>PART 5</div>,
      <div key="yahi" style={{ ...text(56, '#cfc8bb'), ...END_COL, top: 380, opacity: a(1.3) }}>ठीक यहीं से…</div>,
      <ChannelName key="ch" top={460} opacity={a(2.0)} />,
      <SubscribeButton key="sub" t={t} top={565} opacity={a(2.2)} />,
      <div key="cm" style={{ ...text(42, '#EBD3A4'), ...END_COL, top: 705, opacity: a(3.6) }}>कमेंट करो —<br />"वो" असल में कौन है?</div>,
      <InstaLine key="ig" top={840} opacity={a(4.3)} />,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<YtBrand /></AbsoluteFill>;
};

// ---------- Composition ----------

export const YtPart4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shot = RANGES.find((s) => t >= s.start && t < s.end) ?? RANGES[RANGES.length - 1];
  const fi = shot.fadeIn ?? 0.35, fo = shot.fadeOut ?? 0.25;
  const opacity = Math.min(
    fi > 0 ? interpolate(t, [shot.start, shot.start + fi], [0, 1], clamp) : 1,
    fo > 0 ? interpolate(t, [shot.end - fo, shot.end], [1, 0], clamp) : 1,
  );
  const C = shot.C;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ opacity }}>
        <Flicker amount={0.05}>
          <Landscape focus={shot.focus} scale={shot.scale}><C t={t} tl={tl} start={shot.start} end={shot.end} /></Landscape>
        </Flicker>
      </AbsoluteFill>
      <Vignette />
      <Grain />
      <ColorFlash t={t} at={T.title} peak={0.35} dur={0.4} />
      <ColorFlash t={t} at={T.jump + 0.08} color="#ffffff" peak={0.5} dur={0.3} />
      <ColorFlash t={t} at={T.cut - 0.25} peak={0.6} dur={0.25} />
      <Overlays t={t} />
      <YtCaptions t={t} tl={tl} hidden={['p4-cta']} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
