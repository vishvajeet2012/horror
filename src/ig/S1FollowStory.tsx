// Instagram Story (~17s) for जवाब मत देना, with Part 4 out and Part 5 to come: a horror nudge to follow and like.
// "रुको… तुमने अभी तक FOLLOW नहीं किया?" — 3:03 at night: the door with the lamp-light under it and Maa's "आरू…" from
// outside; the well, its slab pushed aside; Kamla climbing out of it, lit red. Then the page's profile card: her wet,
// pale hand comes up and taps Follow — "उसने तो FOLLOW कर लिया… 👀 अब तुम्हारी बारी।" ⚡ her face, and the film song's
// chorus. End card: more stories are coming, FOLLOW करो, LIKE, "वरना आज रात 3:03 पर… वो आपका नाम पुकारेगी।" The narrator
// says each beat.
// song = false renders it without the film song (add it from Instagram's library). Text stays inside the safe area.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { FONT } from '../lib/fonts';
import { DrownedKamla, RimGrip } from '../lib/kamla';
import { Door, RED } from '../lib/props';
import { Well } from '../lib/props3';
import { Hand } from '../lib/sr';

export const FOLLOW_STORY_SECONDS = 22.4;

const K = {
  night: 3.1, cuts: [3.7, 5.1, 6.5], card: 8.1, reach: 8.4, tap: 9.9, done: 10.1, turn: 11.1, jump: 12.8, end: 13.6,
};
// The narrator's lines (story1/scriptStory/ig-follow-voiceover.json): id, when each starts, its length.
const VOICE: [string, number, number][] = [['fv-ruko', 0.35, 2.777], ['fv-baari', K.done, 2.403], ['fv-warna', K.end + 0.6, 6.533]];
const speaking = (t: number) => VOICE.some(([, at, len]) => t >= at - 0.1 && t < at + len + 0.2);

const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

// ---------- Picture ----------

// The well with Kamla climbing out of it, lit red from inside; zoom pushes in on her.
const Rising: React.FC<{ t: number; zoom: number }> = ({ t, zoom }) => (
  <g transform={`translate(540 980) scale(${zoom}) translate(-540 -930)`}>
    <defs>
      <clipPath id="fsMouth">
        <rect x={0} y={0} width={1080} height={1150} />
        <ellipse cx={540} cy={1152} rx={252} ry={70} />
      </clipPath>
      <radialGradient id="fsRed">
        <stop offset="0%" stopColor="#b3121b" stopOpacity={0.6} />
        <stop offset="100%" stopColor="#b3121b" stopOpacity={0} />
      </radialGradient>
    </defs>
    <Well t={t} tod="night" slab={1} names={false} />
    <ellipse cx={540} cy={1120} rx={420} ry={520} fill="url(#fsRed)" />
    <g clipPath="url(#fsMouth)"><DrownedKamla /></g>
    <RimGrip x={360} y={1196} dir={1} />
    <RimGrip x={720} y={1200} dir={-1} />
  </g>
);

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= K.night && t < K.card) {
    // A beat of black before each cut: the door, the well, then her.
    const step = K.cuts.reduce((n, c, i) => (t >= c ? i : n), -1);
    if (step >= 0 && t < K.cuts[step] + 0.12) return <rect width={1080} height={1920} fill="#000" />;
    if (step <= 0) return <Door t={t} under={0.9} crack={0.45} moon={0.15} dark={0.2} />;
    if (step === 1) return <g transform="translate(540 1150) scale(1.35) translate(-540 -1150)"><Well t={t} tod="night" slab={1} names={false} /></g>;
    return <Rising t={t} zoom={1.15 + prog(t, K.cuts[2], K.card) * 0.15} />;
  }
  if (t >= K.jump && t < K.end) {
    return (
      <g>
        <rect width={1080} height={1920} fill="#020203" />
        <g transform={`translate(540 940) scale(${2.0 + prog(t, K.jump, K.end) * 0.35}) translate(-540 -850)`}><DrownedKamla /></g>
      </g>
    );
  }
  if (t >= K.end) return <g opacity={0.3}><Well t={t} tod="night" slab={1} names={false} /></g>;
  return <rect width={1080} height={1920} fill="#000" />;
};

// ---------- The profile card and her hand ----------

const BTN = { x: 540, y: 1130 }; // centre of the Follow button

const ProfileCard: React.FC<{ t: number }> = ({ t }) => {
  const op = fade(t, K.card, K.jump, 0.3);
  if (op <= 0) return null;
  const following = t >= K.tap;
  const press = interpolate(t, [K.tap - 0.05, K.tap, K.tap + 0.15], [1, 0.92, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <div style={{ position: 'absolute', left: 140, top: 740, width: 800, padding: '40px 0 44px', borderRadius: 36, background: 'rgba(18,18,22,0.92)', border: '2px solid rgba(255,255,255,0.08)', textAlign: 'center' }}>
        <div style={{ width: 170, height: 170, margin: '0 auto', borderRadius: '50%', padding: 7, background: 'conic-gradient(#f9ce34, #ee2a7b, #6228d7, #f9ce34)' }}>
          <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#120406', border: '6px solid #121216', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.title, fontSize: 70, color: '#e0242e' }}>HT</div>
        </div>
        <div style={{ marginTop: 20, fontFamily: FONT.caption, fontWeight: 800, fontSize: 48, color: '#f4f4f4' }}>hauntedtoons.horror</div>
        <div style={{ fontFamily: FONT.caption, fontWeight: 400, fontSize: 32, color: '#a8adb8' }}>HauntedToons · Horror Stories</div>
        <div style={{ marginTop: 34, display: 'flex', justifyContent: 'center', gap: 20 }}>
          <div style={{ width: 330, padding: '16px 0', borderRadius: 16, fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: following ? '#f4f4f4' : '#fff', background: following ? '#3a3a40' : '#0095f6', transform: `scale(${press})` }}>
            {following ? 'Following ✓' : 'Follow'}
          </div>
          <div style={{ width: 230, padding: '16px 0', borderRadius: 16, fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#f4f4f4', background: '#3a3a40' }}>Message</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Kamla's hand: wet, grey-pale, black nails, the white saree at the wrist, water running off it.
const FINGERS = [[-48, 112], [-16, 130], [16, 124], [46, 100]] as const;
const KamlaHand: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g>
    <Hand x={x} y={y} rot={8} s={s} skin="#9aa39d" line="#1a1d1c" sleeve="#8f8b83" spread={1.1} curl={0.15} />
    <g transform={`translate(${x} ${y}) rotate(8) scale(${s})`}>
      {FINGERS.map(([fx, len], i) => {
        const a = (fx / 48) * 9 * 1.1, l = len * (1 - 0.15 * 0.55);
        return <path key={i} transform={`rotate(${a} ${fx} -140)`} d={`M ${fx - 12} ${-140 - l + 6} L ${fx} ${-140 - l - 46} L ${fx + 12} ${-140 - l + 6} Z`} fill="#0c0f0e" />;
      })}
      {[[-30, 40], [22, 90], [-8, 170]].map(([dx, dy], i) => <ellipse key={i} cx={dx} cy={dy} rx={5} ry={9} fill="#9fc3d2" opacity={0.6} />)}
    </g>
  </g>
);

// Her hand comes up from below and taps Follow with one long nail, then sinks back.
const Reach: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.reach || t >= K.jump) return null;
  const S = 1.15, tip = 270 * S;
  const up = prog(t, K.reach, K.tap - 0.1), down = prog(t, K.tap + 0.2, K.tap + 0.9);
  const rest = BTN.y - 110 + tip; // fingertip just above the button's centre
  const y = 1920 + 420 - (1920 + 420 - rest) * (up * up * (3 - 2 * up)) + down * 900 + interpolate(t, [K.tap - 0.1, K.tap, K.tap + 0.15], [0, 34, 0], clamp);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <KamlaHand x={BTN.x - 150} y={y} s={S} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------- Text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const ruko = fade(t, 0.3, K.night, 0.3), q = fade(t, 0.9, K.night, 0.3);
  if (ruko > 0) els.push(
    <div key="r" style={{ ...text(70, '#cfc8bb'), top: 700, opacity: ruko }}>रुको…</div>,
    <div key="q" style={{ ...text(84, '#f4f4f4', FONT.title), top: 820, opacity: q }}>तुमने अभी तक<br /><span style={{ color: RED, textShadow: redGlow }}>FOLLOW</span> नहीं किया?</div>,
  );
  const top = fade(t, K.night + 0.2, K.card, 0.3);
  if (top > 0) els.push(
    <div key="p4" style={{ ...text(58), top: 290, opacity: top }}>जवाब मत देना · PART 4 आ गया</div>,
    <div key="clk" style={{ position: 'absolute', top: 380, width: 1080, display: 'flex', justifyContent: 'center', opacity: top }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 52, color: '#fff', padding: '6px 34px', borderRadius: 16, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.55)', textShadow: OUTLINE }}>🕒 रात 3:03</div>
    </div>,
  );
  const last = fade(t, K.cuts[2] + 0.2, K.card, 0.25);
  if (last > 0) els.push(<div key="l" style={{ ...text(66, '#ff3b3b'), top: 1430, opacity: last, textShadow: redGlow }}>आख़िरी भाग…<br />PART 5 जल्द</div>);
  const did = fade(t, K.done, K.jump, 0.25), turn = fade(t, K.turn, K.jump, 0.25);
  if (did > 0) els.push(
    <div key="d" style={{ ...text(66), top: 470, opacity: did }}>उसने तो FOLLOW कर लिया… 👀</div>,
    <div key="t" style={{ ...text(84, '#ff3b3b', FONT.title), top: 580, opacity: turn, textShadow: redGlow }}>अब तुम्हारी बारी।</div>,
  );
  if (t >= K.end) {
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="e1" style={{ ...text(60, '#cfc8bb'), top: 330, opacity: a(0.1) }}>आगे और भी कहानियाँ आएँगी…</div>,
      <div key="e2" style={{ position: 'absolute', top: 470, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(0.4) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 88, color: '#fff', padding: '14px 60px', borderRadius: 22, border: `5px solid ${RED}`, background: 'rgba(179,18,27,0.4)', textShadow: OUTLINE, transform: `scale(${1 + Math.sin(t * 5) * 0.04})` }}>FOLLOW करो</div>
      </div>,
      <div key="e3" style={{ ...text(54), top: 660, opacity: a(0.8) }}>❤️ LIKE करो · 🔔 नोटिफ़िकेशन ऑन</div>,
      <div key="e4" style={{ ...text(70), top: 790, opacity: a(1.2) }}>@hauntedtoons.horror</div>,
      <div key="e5" style={{ ...text(40, '#cfd8e6'), top: 880, opacity: a(1.2) }}><span style={{ color: '#ff4a4a' }}>▶</span> YouTube · Instagram</div>,
      <div key="e6" style={{ ...text(72, '#ff3b3b', FONT.title), top: 1100, opacity: a(1.9), textShadow: redGlow }}>वरना आज रात 3:03 पर…<br />वो आपका नाम पुकारेगी।</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Sound ----------

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeOut?: number }> = ({ src, at, until, vol = 1, fadeOut = 0 }) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  return (
    <Sequence from={Math.round(at * fps)} durationInFrames={dur} layout="none" name={src.split('/').pop()}>
      <Html5Audio src={staticFile(src)} volume={(f) => (fadeOut > 0 && until !== undefined ? Math.min(vol, vol * ((until - at - f / fps) / fadeOut)) : vol)} />
    </Sequence>
  );
};

// The film song runs under the whole Story; it drops out just before the jump and its chorus (1:22.6) lands on it.
const SONG = 'sound/music/muskaanein-jhooti-hai.mp3', SONG_HIT = 82.6;
const songVol = (t: number) => (speaking(t) ? 0.5 : 1) * interpolate(t, [0, 0.6, K.card, K.card + 0.4, K.jump - 0.4, K.jump - 0.05, K.jump, K.end, FOLLOW_STORY_SECONDS - 1.2, FOLLOW_STORY_SECONDS], [0, 0.2, 0.2, 0.12, 0.12, 0, 0.55, 0.42, 0.42, 0], clamp);

const F = 'soundeffect/foley/';
const SoundDesign: React.FC<{ song: boolean }> = ({ song }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {song && (
        <Sequence from={0} layout="none" name="song">
          <Html5Audio src={staticFile(SONG)} trimBefore={Math.round((SONG_HIT - K.jump) * fps)} volume={(f) => songVol(f / fps)} />
        </Sequence>
      )}
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={0.2} until={K.night} vol={0.5} fadeOut={0.3} />
      <Cue src="sound/drones/low-drone-loop.wav" at={0} until={K.jump} vol={0.2} fadeOut={0.2} />
      {/* 3:03: Maa calls from outside the door; the well; she climbs out. */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={K.night} until={K.cuts[1]} vol={0.22} fadeOut={0.1} />
      <Cue src="story1/voiceover/part1/fx/s00-hook-call.wav" at={K.cuts[0] + 0.25} vol={0.9} />
      {K.cuts.map((c, i) => <Cue key={c} src="soundeffect/impacts/sub-boom.wav" at={c} vol={0.45 + i * 0.15} />)}
      <Cue src={`${F}well-drip.wav`} at={K.cuts[1] + 0.2} vol={0.5} />
      <Cue src="soundeffect/human/creature-breath.mp3" at={K.cuts[2]} until={K.card} vol={0.45} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.cuts[2]} vol={0.5} />
      {/* The tap. */}
      <Cue src="soundeffect/comedy/pop-click.mp3" at={K.tap} vol={0.55} />
      <Cue src={`${F}notif-ping.wav`} at={K.tap + 0.12} vol={0.4} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.turn} vol={0.5} />
      {/* ⚡ */}
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.end + 0.5} vol={0.95} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.9} />
      <Cue src="soundeffect/human/creature-scream.mp3" at={K.jump} until={K.end} vol={0.55} fadeOut={0.15} />
      {VOICE.map(([id, at]) => <Cue key={id} src={`story1/voiceover/ig-follow/fx/${id}.wav`} at={at} vol={1} />)}
      <Cue src="story1/voiceover/part1/fx/s10-loop-call.wav" at={FOLLOW_STORY_SECONDS - 1.5} vol={0.4} />
    </>
  );
};

export const S1FollowStory: React.FC<{ song: boolean }> = ({ song }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.jump && t < K.jump + 0.5) || K.cuts.some((c) => t >= c && t < c + 0.25);
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.05}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={jolt ? 26 : 3}>
          <AbsoluteFill>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ProfileCard t={t} />
      <Reach t={t} />
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.6} dur={0.45} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      <SoundDesign song={song} />
    </AbsoluteFill>
  );
};
