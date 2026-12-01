// Instagram trailer (~45s) for Story 5 "उतारा", before Part 1 is out. Nothing at the crossroads but the peepal;
// no title, no wedding, nothing that gives away whose story it is. A bell, the peepal in a flash: "रात को इस पीपल
// के पास मत रुकना।" Bua calls Ankit — "…आख़िरी बस से। सब तेरा इंतज़ार कर रहे हैं।" (the line catches on
// "इंतज़ार"); the bus stand at 9:30; alone on the last bus; it brakes hard in the dark and the conductor puts him
// off before the village — "रात को… ये बस उस चौराहे से नहीं जाती।" The door opens on black; the highway, the
// fields, "…और एक चौराहा।" The peepal: the crickets stop, not a leaf moves, its bell swings anyway — "…सब इंतज़ार
// कर रहे थे।" — then the song comes in on lightning, the tree closer with every flash, crows bursting out. Card:
// HauntedToons की अगली कहानी · जल्द आ रही है · "कमेंट करो: RELEASE". song = false renders it without the film
// song (add it from Instagram's library instead).
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/IGS5.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Glitch, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { RED } from '../lib/ut';
import { Black, CallBua, EndBg, FieldWide, Highway, PhoneRing } from '../lib/ut-p1';
import { BusDoorNight, BusNight, BusStand, Conductor, LonePeepal, TreeLunge } from '../lib/ut-t';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const talkOf = (t: number, id: string) => (t >= s(id).start && t < s(id).end ? 1 : 0);

export const K = {
  flash: 0.35,
  ring: 1.5,
  call: 2.3,
  wait: w('t5-bua', 'सब तेरा'),
  stand: s('t5-bua').end + 0.2,
  bus: s('t5-akela').start - 1.4,
  brake: s('t5-akela').end + 0.6,
  cond: s('t5-c1').start - 0.4,
  ankit: s('t5-a1').start - 0.2,
  cond2: s('t5-c2').start - 0.3,
  door: s('t5-c2').end + 0.4,
  hwy: s('t5-gaon').start - 0.9,
  field: w('t5-gaon', 'बीच में') - 0.1,
  tree: s('t5-gaon').end + 0.3,
  hush: s('t5-gaon').end + 1.1,
  bell: s('t5-gaon').end + 2.1,
  kick: s('t5-gaon').end + 4.5,
  end: s('t5-gaon').end + 6.4,
};
export const FLASHES = [K.kick, K.kick + 0.55, K.kick + 1.1];
const BLACK = K.kick + 1.65;

// ---------- Picture ----------

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.flash) return <Black />;
  if (t < K.ring) return <LonePeepal t={t} id="hk" light={0.15 + 0.7 * (1 - prog(t, K.flash, K.flash + 0.5))} z={1.05 + prog(t, K.flash, K.ring) * 0.08} />;
  if (t < K.call) return <PhoneRing t={t} name="बुआ" />;
  if (t < K.stand) return <CallBua t={t} />;
  if (t < K.bus) return <BusStand t={t} p={prog(t, K.stand, K.bus)} />;
  // The tube light dies for a moment while he says it.
  if (t < K.cond) {
    const lights = t > s('t5-akela').start + 1 && t < s('t5-akela').start + 1.25 ? 0 : 1;
    return <BusNight t={t} alarm={prog(t, K.brake, K.brake + 0.3)} lights={lights} />;
  }
  if (t < K.ankit) return <Conductor t={t} talk={talkOf(t, 't5-c1')} p={prog(t, K.cond, K.cond2) * 0.3} />;
  if (t < K.cond2) return <BusNight t={t} alarm={1} />;
  if (t < K.door) return <Conductor t={t} talk={talkOf(t, 't5-c2')} p={0.3 + prog(t, K.cond2, K.door) * 0.7} shadow={0.5 + prog(t, K.cond2, K.door) * 0.35} />;
  if (t < K.hwy) return <BusDoorNight t={t} open={prog(t, K.door, K.door + 0.6)} />;
  if (t < K.field) return <Highway t={t} p={prog(t, K.hwy, K.field)} />;
  if (t < K.tree) return <FieldWide t={t} p={prog(t, K.field, K.tree)} />;
  if (t < K.kick) return <LonePeepal t={t} id="tw" swing={t >= K.bell ? Math.min(1, (t - K.bell) * 3) : 0} z={1.15 + prog(t, K.tree, K.kick) * 0.35} />;
  for (let k = 2; k >= 0; k--) if (t >= FLASHES[k] && t < BLACK) return <TreeLunge t={t} k={k} p={prog(t, FLASHES[0], FLASHES[1])} />;
  if (t < K.end) return <Black />;
  return <EndBg t={t} />;
};

// ---------- Sound ----------

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = vol;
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

// The film song comes in at the bus stand, a bed only: very low under the voices; its own quiet break (from
// 1:15) runs under the highway, the fields and the peepal — dead at the tree — and its chorus comes back at
// 1:22.6, exactly on the first lightning flash, still under the hits.
const SONG = 'sound/music/muskaanein-jhooti-hai.mp3', SONG_HIT = 82.6;
const songVol = (t: number) => {
  const shape = interpolate(t, [K.stand, K.stand + 0.8, K.hwy, K.hwy + 1, K.tree, K.hush, K.kick - 0.05, K.kick, K.end, END - 1.5, END], [0, 0.1, 0.07, 0.22, 0.22, 0.02, 0.02, 0.5, 0.38, 0.35, 0], clamp);
  const voice = tl.segments.some((g) => t >= g.start - 0.15 && t < g.end + 0.3) ? 0.6 : 1;
  return shape * voice;
};

const F = 'soundeffect/foley/';
export const SoundDesign: React.FC<{ song: boolean }> = ({ song }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {song && (
        <Sequence from={Math.round(K.stand * fps)} layout="none" name="song">
          <Html5Audio src={staticFile(SONG)} trimBefore={Math.round((SONG_HIT - (K.kick - K.stand)) * fps)} volume={(f) => songVol(K.stand + f / fps)} />
        </Sequence>
      )}
      {/* The bell; the peepal in a flash. */}
      <Cue src="sound/drones/low-drone-loop.wav" at={0} until={K.ring} vol={0.25} loop fadeIn={0.2} fadeOut={0.1} />
      <Cue src={`${F}temple-bell.wav`} at={K.flash} until={K.ring + 0.2} vol={0.3} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.flash} vol={0.55} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.flash} vol={0.35} />
      {/* Bua calls. */}
      <Cue src={`${F}phone-ring-soft.wav`} at={K.ring} until={K.call + 0.05} vol={0.35} />
      <Cue src={`${F}phone-vibrate.wav`} at={K.ring} until={K.call + 0.05} vol={0.2} />
      <Cue src={`${F}call-pick.wav`} at={K.call} vol={0.4} />
      <Cue src="sound/ambience/soft-wind-interior.mp3" at={K.call} until={K.stand} vol={0.12} fadeIn={0.3} fadeOut={0.3} />
      {/* "…इंतज़ार" — the line catches, and somewhere far off, a bell. */}
      <Cue src="soundeffect/glitch/signal-interference.mp3" at={K.wait} until={K.wait + 0.5} vol={0.25} fadeOut={0.15} />
      <Cue src={`${F}temple-bell.wav`} at={K.wait + 0.1} until={K.wait + 1.8} vol={0.07} fadeOut={1} />
      {/* The bus stand; the last bus; it stops dead in the dark. */}
      <Cue src="sound/ambience/road-traffic.mp3" at={K.stand} until={K.bus} vol={0.15} fadeIn={0.3} fadeOut={0.3} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={K.stand + 0.4} vol={0.12} />
      <Cue src={`${F}car-interior.wav`} at={K.bus} until={K.brake + 0.3} vol={0.4} loop fadeIn={0.3} fadeOut={0.2} />
      <Cue src={`${F}bus-brake.wav`} at={K.brake - 0.2} vol={0.55} />
      <Cue src={`${F}car-interior.wav`} at={K.brake + 0.3} until={K.door} vol={0.14} loop fadeOut={0.3} />
      <Cue src="sound/drones/suspense-mystery-bass.mp3" at={K.cond} until={K.hwy} vol={0.2} fadeIn={1} fadeOut={0.5} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={s('t5-c2').end + 0.1} vol={0.5} />
      <Cue src={`${F}bus-door.wav`} at={K.door} vol={0.5} />
      <Cue src={`${F}walking-on-stones.mp3`} at={K.door + 0.8} until={K.hwy + 0.3} vol={0.3} fadeOut={0.2} />
      {/* The highway, the bus pulling away; the fields; crickets. */}
      <Cue src="sound/ambience/road-traffic.mp3" at={K.hwy} until={K.field + 0.5} vol={0.25} fadeOut={1.2} />
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={K.hwy + 0.4} until={K.hush} vol={0.3} fadeIn={1} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={K.field + 0.4} vol={0.15} />
      {/* The peepal: crickets… then none. A bell, with no wind. */}
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.hush + 0.1} until={K.kick} vol={0.04} fadeIn={0.3} />
      <Cue src={`${F}temple-bell.wav`} at={K.bell} until={K.kick} vol={0.25} fadeOut={0.2} />
      {/* ⚡ Lightning; the tree closer each time; the crows. */}
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.kick} until={K.kick + 1} vol={0.95} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.kick} vol={0.9} />
      <Cue src="soundeffect/impacts/impact-thunder.mp3" at={K.kick} vol={0.55} />
      <Cue src={`${F}wing-flaps.wav`} at={K.kick + 0.05} vol={0.6} />
      <Cue src={`${F}crow-caw.mp3`} at={K.kick + 0.2} vol={0.5} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={FLASHES[1]} vol={0.5} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={FLASHES[2]} until={FLASHES[2] + 1} vol={0.75} fadeOut={0.5} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={BLACK} vol={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={END - 1.6} until={END} vol={0.15} />
    </>
  );
};

// ---------- Text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

// HauntedToons watermark (Instagram and YouTube, same handle), on every frame.
const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 132, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, color: '#ffffff', opacity: 0.55, textShadow: OUTLINE, letterSpacing: 1, lineHeight: 1.15 }}>
    <div style={{ fontSize: 34 }}><span style={{ color: '#ff4a4a' }}>◉</span> @hauntedtoons.horror</div>
    <div style={{ fontSize: 24 }}><span style={{ color: '#ff4a4a' }}>▶</span> YouTube · Instagram</div>
  </div>
);

const Clock: React.FC<{ label: string; opacity: number }> = ({ label, opacity }) => (
  <div style={{ position: 'absolute', top: 260, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#fff', padding: '6px 30px', borderRadius: 14, background: 'rgba(5,7,12,0.6)', textShadow: OUTLINE, letterSpacing: 1 }}>🕓 {label}</div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const rule = fade(t, K.flash + 0.05, K.ring, 0.12);
  if (rule > 0) els.push(
    <div key="r1" style={{ ...text(84, '#f4f4f4', FONT.title), top: 520, opacity: rule, transform: `scale(${1.15 - prog(t, K.flash, K.flash + 0.25) * 0.15})` }}>रात को इस पीपल के पास</div>,
    <div key="r2" style={{ ...text(120, RED, FONT.title), top: 640, opacity: rule, textShadow: redGlow, transform: `scale(${1.15 - prog(t, K.flash, K.flash + 0.25) * 0.15})` }}>मत रुकना।</div>,
  );
  const clocks: [string, number, number][] = [['शाम 4:10', K.ring, K.stand], ['रात 9:30', K.stand, K.bus], ['रात 11:38', K.bus, K.brake]];
  for (const [label, a, b] of clocks) { const o = fade(t, a, b, 0.2); if (o > 0) els.push(<Clock key={label} label={label} opacity={o} />); }
  const echo = fade(t, K.bell + 0.1, K.kick, 0.2);
  if (echo > 0) els.push(<div key="ec" style={{ ...text(92, RED, FONT.title), top: 560, opacity: echo, textShadow: redGlow }}>…सब इंतज़ार<br />कर रहे थे।</div>);
  if (t >= K.end) {
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="e0" style={{ ...text(46, '#cfd8e6'), top: 330, opacity: a(0.1), letterSpacing: 2 }}>HauntedToons की</div>,
      <div key="e1" style={{ ...text(150, '#f4f4f4', FONT.title), top: 390, opacity: a(0.3), transform: `scale(${1 + (1 - a(0.3)) * 0.15})` }}>अगली कहानी</div>,
      <div key="e2" style={{ ...text(60, '#ff3b3b'), top: 620, opacity: a(0.7), textShadow: redGlow, letterSpacing: 2 }}>जल्द आ रही है…</div>,
      <div key="e3" style={{ ...text(66, '#f4f4f4', FONT.title), top: 800, opacity: a(1.2) }}>पूरी कहानी चाहिए?</div>,
      <div key="e4" style={{ position: 'absolute', top: 920, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(1.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#fff', padding: '12px 44px', borderRadius: 18, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.55)', textShadow: OUTLINE, transform: `scale(${1 + Math.sin(t * 5) * 0.03})` }}>
          कमेंट करो: RELEASE 🔔
        </div>
      </div>,
      <div key="e5" style={{ ...text(70), top: 1150, opacity: a(2.2) }}>@hauntedtoons.horror</div>,
      <div key="e5b" style={{ ...text(42, '#cfd8e6'), top: 1245, opacity: a(2.2) }}><span style={{ color: '#ff4a4a' }}>▶</span> YouTube · Instagram</div>,
      <div key="e6" style={{ position: 'absolute', top: 1340, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.5) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '10px 40px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>SUBSCRIBE · FOLLOW करो</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// ---------- Composition ----------

export const S5Trailer: React.FC<{ song: boolean }> = ({ song }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.flash && t < K.flash + 0.3) || FLASHES.some((f) => t >= f && t < f + 0.3);
  const shake = jolt ? 26 : t >= K.brake && t < K.brake + 0.45 ? 18 : t >= K.tree && t < K.kick ? 3 : 2.5;
  const glitch = interpolate(t, [K.wait, K.wait + 0.06, K.wait + 0.35], [0, 0.6, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <Glitch intensity={glitch}>
            <AbsoluteFill>
              <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
            </AbsoluteFill>
          </Glitch>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.flash} color="#dce8ff" peak={0.55} dur={0.3} />
      {FLASHES.map((f) => <ColorFlash key={f} t={t} at={f} color="#dce8ff" peak={0.25} dur={0.15} />)}
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t >= K.ring && t < K.end ? <Captions t={t} tl={tl} hidden={[]} top={1250} /> : null}
      <SoundDesign song={song} />
    </AbsoluteFill>
  );
};
