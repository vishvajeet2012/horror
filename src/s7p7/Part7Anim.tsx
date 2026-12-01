// बत्ती मत बुझाना — PART 7 "सत्तर साल पहले" (HauntedToons, Story 7), SVG animation matching Part 1, Part 2 & Part 6.
// Frame 0 & Loop Seam: P6 prison wall point -> Grandma breathing while her wall shadow never breathes ("वो उनके साथ साँस लेती है?").
// Title (रात 7/10 · लोग 7 · परछाइयाँ 8 · चाची: रात 2/3). Setup around hearth: Dadi holding lantern + Munni sleeping on knees,
// Khaali Chachi with zero shadow whispering what the plaster whispers ("…बड़की ने… ख़ुद बुझाया…").
// 70-yr famine sepia hut -> JS1 (0:53) tall trembling odhni ceiling shadow & brass thaali "छन्न" crash ->
// Badki reverse wall shadow-play (Badki blows diya; little Dhapu lights match) -> Deepu lowers wick wheel ->
// JS2 (1:30) all 8 shadows bend toward low flame & dual "डर" shriek -> relief hug -> JS3 (1:57) Dadi grips Munni's wrist,
// real head never turns while her wall shadow's head turns 180° -> Badki ankle thread yank drops wall peg mirror
// crashing face-up -> Nightmare inside glass: EMPTY Dadi lap & lit brass lantern hovering mid-air -> silent black ->
// Whisper CTA ("भाग 8… ठीक यहीं से शुरू होगा। फ़ॉलो कर लो।") + Part 8 EndCard -> 0.6s Loop.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S7P7.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { DimWall } from '../lib/bm-p1';
import {
  BaatiAndPull7,
  FamineSepiaJS1_7,
  GrandmaHook7,
  HearthSetup7,
  MirrorCliff7,
  P7RecapFrame,
  ReverseShadowPlay7,
  ShadowHeadTurnJS3_7,
} from '../lib/bm-p7';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg;
const w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / Math.max(0.01, b - a)));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const LOOP = 0.6;
const SEAM = END - LOOP;

const wordAt = (id: string, word: string, fallback: number) => {
  try {
    return w(id, word);
  } catch {
    return fallback;
  }
};

export const K = {
  recap: s('s7p7-recap').start,
  hook: s('s7p7-hook').start,
  hookEnd: s('s7p7-hook').end,
  pop: wordAt('s7p7-hook', 'साँस', s('s7p7-hook').end - 1.2) - 0.05,
  title: s('s7p7-hook').end + 0.15,
  setup: s('s7p7-dadi1').start - 0.3,
  pill: s('s7p7-dadi1').start + 0.25,
  wallWhisp: s('s7p7-wall-whisp').start - 0.2,
  chachiEcho: s('s7p7-wall-whisp').end,
  flashback: s('s7p7-dadi2').start - 0.3,
  andhera: s('s7p7-dadi3').start + 1.2,
  js1: s('s7p7-maa-plate').start - 1.4,
  famineBack: s('s7p7-dadi4').start - 0.2,
  comfort: s('s7p7-dadi6').start - 0.2,
  wallstory: s('s7p7-nar-look').start - 0.2,
  dadiMatch: s('s7p7-dadi-match').start - 0.3,
  narLie: s('s7p7-nar-lie').start - 0.2,
  baati: s('s7p7-baati').start - 2.1,
  wallPull: s('s7p7-baati').start - 0.3,
  js2: s('s7p7-dadi-dar').start + 0.2,
  laaltenTruth: s('s7p7-nar-laalten').start - 0.3,
  rahat: s('s7p7-maa-rahat').start - 0.5,
  js3prep: s('s7p7-dadi-dur').start - 1.2,
  js3: s('s7p7-nar-mud').start - 1.6,
  cliff: s('s7p7-dadi-badki').start - 0.4,
  threadYank: s('s7p7-dadi-badki').end + 0.2,
  mirrorCrash: s('s7p7-mirror').start - 2.6,
  inMirror: s('s7p7-mirror').start - 0.6,
  backReal: s('s7p7-mirror').end - 1.4,
  deadBlack: s('s7p7-mirror').end + 0.6,
  cta: s('s7p7-cta').start,
  end: END,
};

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  // Final 0.6s Loop Seam back into P7 Frame 0 Chachi prisoner point
  if (t >= SEAM) {
    return (
      <g>
        <P7RecapFrame t={t} />
        <rect width={1080} height={1920} fill="#000" opacity={1 - prog(t, SEAM, END - 0.22)} />
      </g>
    );
  }
  // Frame 0–3.2s: Recap -> Grandma Breathing vs Frozen Shadow Hook
  if (t < K.hook + 1.2) return <P7RecapFrame t={t} />;
  if (t < K.title) return <GrandmaHook7 t={t} z={1 + prog(t, K.hook + 1.2, K.title) * 0.08} />;
  if (t < K.setup) return <DimWall t={t} k={0.14} shadows={false} />;

  // Story Setup around Hearth (Dadi lap + Munni + Khaali Chachi zero shadow + wall whisper ripples)
  if (t < K.flashback) {
    const rw = t >= K.wallWhisp ? prog(t, K.wallWhisp, K.chachiEcho + 0.5) * (1 - prog(t, K.chachiEcho + 1.2, K.chachiEcho + 2.0)) : 0;
    const chL = t >= K.wallWhisp + 0.1 && t < K.chachiEcho + 0.2 ? 1 : 0;
    const z = 1 + prog(t, K.setup, K.flashback) * 0.09;
    return <HearthSetup7 t={t} wallRipple={rw} chachiLips={chL} z={z} />;
  }

  // 70-Year Famine Sepia Flashback -> JS1 Flame Dip & Ceiling Odhni + Falling Thaali -> Post-scare Grief
  if (t < K.wallstory) {
    if (t >= K.js1 + 0.25 && t < K.js1 + 0.78) return <rect width={1080} height={1920} fill="#000" />;
    const inPres = t >= K.andhera && t < K.famineBack + 0.5;
    const flash = inPres ? 0 : t >= K.famineBack + 0.5 && t < K.comfort ? 0.85 : t < K.andhera ? 1 : 0;
    const dip = t >= K.andhera && t < K.js1 + 0.25 ? prog(t, K.andhera, K.js1) : 0;
    const surge = t >= K.js1 - 0.05 && t < K.js1 + 0.3 ? 1 : 0;
    const pd = t >= K.js1 ? prog(t, K.js1, K.js1 + 0.55) : 0;
    const cm = t >= K.comfort ? prog(t, K.comfort, K.wallstory) : 0;
    return (
      <FamineSepiaJS1_7
        t={t}
        flashback={flash}
        flameDip={dip}
        badkiSurge={surge}
        plateDrop={pd}
        comfort={cm}
        z={inPres ? 1 + prog(t, K.andhera, K.js1) * 0.18 : 1.04}
      />
    );
  }

  // Badki's Reverse Wall Shadow-Play (blows diya, small Dhapu strikes match)
  if (t < K.baati) {
    const play = prog(t, K.wallstory + 0.6, K.narLie - 0.5);
    return <ReverseShadowPlay7 t={t} playProg={play} z={1 + prog(t, K.wallstory, K.baati) * 0.08} />;
  }

  // Secret Wick Dial Pull -> JS2 All Wall Shadows Pull to Flame + Dual "डर" -> Rahat Embrace
  if (t < K.js3prep) {
    if (t >= K.js2 + 0.22 && t < K.js2 + 0.75) return <rect width={1080} height={1920} fill="#000" />;
    const isDial = t < K.wallPull ? 1 : 0;
    const tn = prog(t, K.baati, K.wallPull);
    const pf = prog(t, K.baati + 0.8, K.wallPull);
    const lean = t >= K.wallPull && t < K.rahat ? prog(t, K.wallPull, K.js2) : 0;
    const dar = t >= K.js2 - 0.05 && t < K.laaltenTruth ? 1 : 0;
    const rel = t >= K.rahat ? prog(t, K.rahat, K.js3prep) : 0;
    return (
      <BaatiAndPull7
        t={t}
        dialMode={isDial}
        turn={tn}
        palmFlame={pf}
        leanToFlame={lean}
        darSplit={dar}
        relief={rel}
        z={isDial ? 1 + tn * 0.14 : 1.02 + lean * 0.12}
      />
    );
  }

  // JS3 🤫: Dadi's back stays motionless while hand grips Munni wrist & wall shadow head turns 180°!
  if (t < K.cliff) {
    if (t >= K.js3 + 0.3 && t < K.js3 + 0.82) return <rect width={1080} height={1920} fill="#000" />;
    const mg = prog(t, K.js3prep, K.js3prep + 1.8);
    const fr = prog(t, K.js3prep + 0.8, K.js3 - 0.4);
    const ht = t >= K.js3 - 0.4 ? prog(t, K.js3 - 0.4, K.js3 + 0.25) : 0;
    return <ShadowHeadTurnJS3_7 t={t} munniGrip={mg} shadowFreeze={fr} headTurn={ht} z={1 + ht * 0.12} />;
  }

  // Cliffhanger: Badki ankle thread yank -> Peg Mirror Drops Crashing -> EMPTY LAP + HOVERING LANTERN!
  if (t < K.deadBlack) {
    const bp = prog(t, K.cliff, K.threadYank);
    const ty = t >= K.threadYank ? prog(t, K.threadYank, K.mirrorCrash) : 0;
    const mf = t >= K.mirrorCrash ? prog(t, K.mirrorCrash, K.mirrorCrash + 0.65) : 0;
    const im = t >= K.inMirror ? prog(t, K.inMirror, K.backReal) : 0;
    const br = t >= K.backReal ? prog(t, K.backReal, K.deadBlack) : 0;
    return <MirrorCliff7 t={t} badkiPoint={bp} threadYank={ty} mirrorFall={mf} inMirror={im} backReality={br} z={1.04} />;
  }

  if (t < K.cta - 0.2) return <rect width={1080} height={1920} fill="#000" />;
  return <DimWall t={t} k={0.14} shadows={false} />;
};

// ---------- Spatial Audio ----------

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
  return (
    <>
      {tl.segments.map((seg) => (
        <Sequence key={seg.id} from={Math.max(0, Math.round(seg.start * 30))}>
          <Html5Audio src={staticFile(seg.file)} volume={1} />
        </Sequence>
      ))}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={K.deadBlack} vol={0.16} loop />
      <Cue src="sound/ambience/scary-wind.mp3" at={K.hook} until={K.title + 0.4} vol={0.14} fadeIn={0.3} fadeOut={0.3} />
      <Cue src="sound/drones/low-drone-loop.wav" at={K.title} until={K.deadBlack} vol={0.18} loop fadeIn={1.2} fadeOut={0.5} />
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.42} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.pill} vol={0.62} />

      {/* JS1: Lantern flutter -> Peetal ki thaali falls "छन्न" + hard horror hit + dual hidden breath */}
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.andhera} until={K.js1 + 0.1} vol={0.55} fadeOut={0.1} />
      <Cue src={`${F}steel-clink.wav`} at={K.js1} vol={0.95} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 1.5} vol={0.92} fadeOut={0.5} />
      <Cue src={`${HU}creature-breath.mp3`} at={K.comfort + 1.2} until={K.wallstory} vol={0.32} fadeOut={0.4} />

      {/* JS2: Flame flutter -> Dual "डर" pull -> hard horror hit + tinnitus ring */}
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.wallPull} until={K.rahat} vol={0.45} loop fadeOut={0.4} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} until={K.js2 + 1.4} vol={0.95} fadeOut={0.5} />
      <Cue src={`${HU}tinnitus-ring.wav`} at={K.js2 + 0.35} until={K.laaltenTruth + 0.6} vol={0.12} fadeOut={0.7} />

      {/* JS3: Shadow Head Turn -> hard horror hit + black */}
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3} until={K.js3 + 1.3} vol={0.95} fadeOut={0.5} />

      {/* Cliffhanger: Ankle thread yank -> Mirror falls "खड़ाक" + Sub-boom -> Total silence */}
      <Cue src={`${F}thread-pull.wav`} at={K.threadYank} vol={0.68} />
      <Cue src={`${F}wood-hit.mp3`} at={K.mirrorCrash + 0.55} vol={0.92} />
      <Cue src={`${I}sub-boom.wav`} at={K.mirrorCrash + 0.58} vol={0.95} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={SEAM - 0.2} until={END} vol={0.18} />
    </>
  );
};

// ---------- Text, Overlays & Part 8 EndCard ----------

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
          <div style={{ ...text(78, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>
            आज रात अपनी दादी-नानी की परछाईं देखना…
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
            वो उनके साथ साँस लेती है?
          </div>
        </div>,
        <div key="hp" style={{ ...text(34, '#cfd8e6'), top: 1760, opacity: hk * 0.8 }}>
          🎧 हेडफ़ोन लगाकर सुनें
        </div>,
      );
    }
  }
  if (t >= K.title && t < K.setup) {
    const a = fade(t, K.title, K.setup, 0.25);
    els.push(
      <div key="t1" style={{ ...text(165, '#f4f4f4', FONT.title), top: 610, opacity: a, transform: `scale(${1 + (1 - a) * 0.15})` }}>
        बत्ती मत बुझाना
      </div>,
      <div key="t2" style={{ ...text(62, '#d8e4f5'), top: 845, opacity: a, letterSpacing: 6 }}>
        PART 7 · सत्तर साल पहले
      </div>,
      <div key="t3" style={{ ...text(44, '#ff666b'), top: 945, opacity: a, letterSpacing: 2 }}>
        🔴 रात 7/10 · लोग 7 · परछाइयाँ 8
      </div>,
    );
  }
  if (t >= K.pill && t < K.pill + 3.2) {
    els.push(<Pill key="ch2" label="चाची: रात 2/3" opacity={fade(t, K.pill, K.pill + 3.2)} red />);
  }
  if (t >= K.cta && t < SEAM) {
    const lt = t - K.cta;
    const a = (d: number) => interpolate(lt, [d, d + 0.35], [0, 1], clamp) * interpolate(t, [SEAM - 0.3, SEAM], [1, 0], clamp);
    const pulse = 1 + 0.03 * Math.sin(lt * 5);
    els.push(
      <div key="ec0" style={{ ...text(40, '#ff8086'), top: 620, opacity: a(0.1), letterSpacing: 3 }}>
        🔴 रात 7/10
      </div>,
      <div key="ec1" style={{ ...text(112, '#e0242e', FONT.title), top: 700, opacity: a(0.15), textShadow: redGlow }}>
        PART 8 में…
      </div>,
      <div key="ec2" style={{ ...text(54, '#f4f4f4'), top: 865, opacity: a(0.35), lineHeight: 1.35 }}>
        शीशे में दादी क्यों नहीं दिखीं?
      </div>,
      <div key="ec3" style={{ ...text(32, '#d8e4f5'), top: 1030, opacity: a(0.55) }}>
        @hauntedtoons.horror
      </div>,
      <div
        key="ec4"
        style={{
          position: 'absolute',
          top: 1120,
          left: 140,
          width: 800,
          opacity: a(0.7),
          transform: `scale(${pulse})`,
          padding: '22px 24px',
          borderRadius: 18,
          background: 'rgba(180,16,24,0.88)',
          border: '3px solid #ff6b72',
          boxShadow: '0 0 32px rgba(255,40,40,0.45)',
          textAlign: 'center',
          fontFamily: FONT.caption,
          fontWeight: 800,
          fontSize: 40,
          color: '#fff',
          textShadow: OUTLINE,
        }}
      >
        FOLLOW करो · ताकि PART 8 मिस न हो
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const S7Part7Anim: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= K.js1 && t < K.js1 + 0.4;
  const hit2 = t >= K.js2 && t < K.js2 + 0.4;
  const hit3 = t >= K.js3 && t < K.js3 + 0.4;
  const shake = hit1 || hit2 || hit3 ? 28 : 2;
  const inEnd = t >= K.cta && t < SEAM;

  return (
    <AbsoluteFill style={{ background: '#030304' }}>
      <Flicker amount={t >= K.title && t < K.cta ? 0.045 : 0}>
        <Camera progress={0} zoom={[1.01, 1.01]} shake={shake}>
          <AbsoluteFill style={{ filter: 'brightness(1.22) contrast(1.06)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <Shot t={t} />
            </svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.js1} color="#ff2020" peak={0.28} dur={0.2} />
      <ColorFlash t={t} at={K.js2} color="#ffffff" peak={0.35} dur={0.18} />
      <ColorFlash t={t} at={K.js3} color="#ff2020" peak={0.28} dur={0.2} />
      <Vignette strength={0.82} />
      <Grain opacity={0.1} />
      {!inEnd && t < SEAM && (
        <Captions
          t={t}
          tl={tl}
          hidden={['s7p7-hook']}
          top={t < K.title ? 1280 : t >= K.wallstory && t < K.baati ? 1240 : 1130}
        />
      )}
      <Overlays t={t} />
      {!inEnd && t >= K.setup && <Brand />}
      <SoundDesign />
    </AbsoluteFill>
  );
};

