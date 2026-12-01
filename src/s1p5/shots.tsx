// Part 5 (finale) shots. Opens on Part 4's last moment: 3:03, Maa's voice calling from the well.
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { Camera, clamp, Fog, Glitch } from '../lib/effects';
import { Face, TapeRecorder } from '../lib/props2';
import { Well, WellDown } from '../lib/props3';
import { GhostFace, Waveform } from '../lib/props5';
import { Frame, prog, smooth, type ShotProps } from '../lib/shot-utils';
import type { Timeline } from '../lib/timeline';

export type { ShotProps };

// When the whispered "shukriya" ends, Kamla comes up out of the water.
export const ghostAt = (tl: Timeline) => tl.seg('p5-thanks').end + 0.25;
// After the last whisper, the final scare.
export const finalScareAt = (tl: Timeline) => tl.seg('p5-final-whisper').end + 0.35;

export const HookShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="50% 65%" shake={3}>
    <Frame><Well t={t} tod="night" slab={1} freshName={1} /></Frame>
    <Fog t={t} opacity={0.25} y={1400} />
  </Camera>
);

export const RecapShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <AbsoluteFill style={{ filter: 'saturate(0.6)' }}>
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.5]} shake={4}>
      <Frame><WellDown t={t} ripple={(t - start) * 0.6} /></Frame>
    </Camera>
  </AbsoluteFill>
);

// Barefoot sprint to the well; then down: black water, Maa's chunni floating.
export const RunShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const down = tl.word('p5-run-1', 'काले') - 0.2;
  if (t < down) {
    const bob = Math.abs(Math.sin(t * 10)) * 22;
    return (
      <Camera progress={prog(t, start, down)} zoom={[1.0, 1.7]} y={[bob, bob]} origin="50% 62%" shake={16}>
        <Frame><Well t={t} tod="night" slab={1} freshName={1} /></Frame>
      </Camera>
    );
  }
  return (
    <Camera progress={prog(t, down, end)} zoom={[1.1, 1.5]} shake={5}>
      <Frame><WellDown t={t} chunni={1} ripple={(t - down) * 0.3} /></Frame>
    </Camera>
  );
};

// The third call, in Nani's voice, with his real name (buried under static in the sound).
export const ThirdShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const name = tl.seg('p5-third');
  const g = t > name.start + 0.6 && t < name.end + 0.1 ? 1 : 0;
  const pull = smooth(prog(t, tl.seg('p5-third-3').start, end));
  return (
    <Glitch intensity={g}>
      <Camera progress={0} zoom={[1.3 + pull * 0.8, 1.3 + pull * 0.8]} shake={4 + g * 18}>
        <Frame>
          <WellDown t={t} chunni={1} ripple={(t - start) * 0.5} />
          <rect width={1080} height={1920} fill="#5a0000" opacity={0.12 + g * 0.2} />
        </Frame>
      </Camera>
    </Glitch>
  );
};

export const NameShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[2.0, 2.6]} origin="50% 66%" shake={4}>
    <Frame><Well t={t} tod="night" slab={1} freshName={1} /></Frame>
  </Camera>
);

// "Kamla!" x3: each shout punches the camera and sends a ring across the water.
export const ShoutShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const shouts = ['p5-kamla-1', 'p5-kamla-2', 'p5-kamla-3'].map((id) => tl.seg(id).start);
  let punch = 0, last = -99;
  for (const s of shouts) { punch = Math.max(punch, interpolate(t, [s, s + 0.08, s + 0.6], [0, 0.14, 0], clamp)); if (t >= s) last = s; }
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.2 + punch, 1.35 + punch]} shake={4 + punch * 80}>
      <Frame><WellDown t={t} chunni={1} ripple={t > last ? Math.min(0.99, (t - last) * 0.7) : 0} /></Frame>
    </Camera>
  );
};

// Crying from below; he leans over and reaches down.
export const CryShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const reach = smooth(prog(t, tl.word('p5-cry-2', 'तरस') - 0.3, tl.seg('p5-cry-2').end + 0.4));
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.3, 1.6]} shake={4}>
      <Frame><WellDown t={t} chunni={1} ripple={(t - start) * 0.4} arm={reach} /></Frame>
    </Camera>
  );
};

export const LaughShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const red = prog(t, tl.seg('p5-laugh-a').start, end);
  const g = t > tl.seg('p5-laugh-a').start && t < tl.seg('p5-laugh-a').start + 0.3 ? 1 : 0;
  return (
    <Glitch intensity={g}>
      <Camera progress={prog(t, start, end)} zoom={[1.6, 1.9]} shake={6 + red * 10}>
        <Frame>
          <WellDown t={t} chunni={1} ripple={(t - start) * 0.9} arm={1} />
          <rect width={1080} height={1920} fill="#6b0000" opacity={red * 0.35} />
        </Frame>
      </Camera>
    </Glitch>
  );
};

// Flashback to the tape, now playing the whole sentence.
export const TruthShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const s = tl.seg('p5-tape-truth');
  return (
    <AbsoluteFill style={{ filter: 'sepia(0.7) saturate(0.6) contrast(1.1)' }}>
      <Camera progress={prog(t, start, end)} zoom={[1.1, 1.5]} origin="62% 53%" shake={3}>
        <Frame><TapeRecorder t={t} playing={t > s.start - 0.9 && t < s.end + 0.3} /></Frame>
      </Camera>
    </AbsoluteFill>
  );
};

export const RealizeShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.9, 2.3]} shake={5}>
    <Frame>
      <WellDown t={t} chunni={1} ripple={(t - start) * 0.2} arm={1} />
      <rect width={1080} height={1920} fill="#000" opacity={0.35} />
    </Frame>
  </Camera>
);

// Near-black stillness, "shukriya... Aaru." ⚡ Kamla rushes up out of the water. Then black.
export const JumpShot: React.FC<ShotProps> = ({ t, tl, end }) => {
  const g = ghostAt(tl);
  const k = t - g;
  if (k > 0.75) return <AbsoluteFill style={{ background: '#000' }} />;
  const rise = k > 0 ? Math.min(1, k / 0.28) : 0;
  return (
    <Glitch intensity={k > 0 && k < 0.12 ? 1 : 0}>
      <Camera progress={0} zoom={[2.3, 2.3]} shake={k > 0 ? 30 : 2}>
        <Frame>
          <WellDown t={t} arm={1} hand={k > 0.1 ? 1 : 0}>
            {k > 0 && <GhostFace cx={540} cy={960} s={0.25 + rise * 1.6} t={t} mouth={rise} />}
          </WellDown>
          <rect width={1080} height={1920} fill="#000" opacity={k > 0 ? 0 : 0.75} />
        </Frame>
      </Camera>
    </Glitch>
  );
};

// Morning: Maa sitting on the rim of the well, alone.
export const MorningShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.2]} origin="58% 62%" shake={3}>
    <Frame><Well t={t} tod="day" slab={1} maa={1} freshName={1} /></Frame>
    <Fog t={t} opacity={0.4} y={1300} color="170,178,190" />
  </Camera>
);

export const MaaCryShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.15, 1.4]} origin="50% 46%" shake={7}>
    <Frame>
      <defs>
        <linearGradient id="mcBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#59606b" /><stop offset="100%" stopColor="#1d2026" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#mcBg)" />
      <Face cx={540} cy={900} s={1.8} t={t} morning eyes="wide" tears={1} wet={0.45} id="m5maa" />
    </Frame>
  </Camera>
);

export const NamesShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[2.1, 2.5]} origin="50% 66%" shake={3}>
    <Frame><Well t={t} tod="day" slab={1} freshName={1} /></Frame>
  </Camera>
);

// Every night at 3:03: Maa on the rim, calling him.
export const EndingShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.25]} origin="58% 60%" shake={3}>
    <Frame><Well t={t} tod="night" slab={1} maa={1} freshName={1} /></Frame>
    <Fog t={t} opacity={0.25} y={1400} />
  </Camera>
);

// "...kiski awaaz me sun rahe the?" The narrator's voice as a line, tearing into three when it laughs.
export const VoiceShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const l = tl.seg('p5-final-laugh');
  const talking = tl.segments.some((s) => s.voice === 'NARRATOR' && t >= s.start && t <= s.end && (s.id === 'p5-end-2' || s.id === 'p5-final-laugh'));
  const split = smooth(prog(t, l.start + 0.6, l.start + 1.8));
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} shake={2 + split * 8}>
      <Frame>
        <Waveform t={t} level={talking ? 1 : 0.12} split={split} />
        <rect width={1080} height={1920} fill="#5a0000" opacity={split * 0.25} />
      </Frame>
    </Camera>
  );
};

// The last whisper over black, then ⚡ Kamla one more time.
export const FinalShot: React.FC<ShotProps> = ({ t, tl }) => {
  const k = t - finalScareAt(tl);
  if (k > 0.7) return <AbsoluteFill style={{ background: '#000' }} />;
  if (k < 0) return <AbsoluteFill style={{ background: '#000' }} />;
  return (
    <Glitch intensity={k < 0.12 ? 1 : 0}>
      <Camera progress={0} zoom={[1.0, 1.0]} shake={34}>
        <Frame>
          <rect width={1080} height={1920} fill="#020202" />
          <GhostFace cx={540} cy={900} s={2.2} t={t} mouth={1} />
        </Frame>
      </Camera>
    </Glitch>
  );
};
