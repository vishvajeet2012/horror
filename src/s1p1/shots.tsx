// Part 1 shots. Every event is pinned to a word in the voiceover via the timeline, so re-recording
// a line moves its visuals with it.
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { noise2D } from '@remotion/noise';
import { Camera, clamp, FilmDamage, Fog, Glitch } from '../lib/effects';
import { AMBER, Courtyard, Diya, Door, OldWomanSilhouette, Smoke, Village } from '../lib/props';
import { FONT } from '../lib/fonts';
import { Room } from '../lib/room';
import { boltOrigin, Frame, prog, smooth, type ShotProps } from '../lib/shot-utils';

export type { ShotProps };

// Nani by the diya, her giant shadow on the wall behind her.
const NaniScene: React.FC<{ t: number }> = ({ t }) => {
  const f = 0.9 + noise2D('nf', t * 4, 0) * 0.1;
  return (
    <g>
      <defs>
        <radialGradient id="nwall" cx="64%" cy="76%" r="62%">
          <stop offset="0%" stopColor="#8a531f" stopOpacity={f} />
          <stop offset="100%" stopColor="#120a04" />
        </radialGradient>
        {/* Lit only along the edge that faces the diya. */}
        <linearGradient id="naniLit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#050302" />
          <stop offset="78%" stopColor="#070403" />
          <stop offset="100%" stopColor="#6b3f14" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1520} fill="url(#nwall)" />
      <rect y={1520} width={1080} height={400} fill="#0d0805" />
      <g opacity={0.55}><OldWomanSilhouette x={300 - 30 * f} y={1520} s={2.3} fill="#0a0603" /></g>
      <OldWomanSilhouette x={440} y={1580} s={1.15} fill="url(#naniLit)" />
      <Diya x={660} y={1600} s={2.1} lit={1} t={t} id="ndiya" />
    </g>
  );
};

export const Phone: React.FC<{ screen: number; time?: string; day?: string }> = ({ screen, time = '3:03', day = 'मंगलवार' }) => (
  <g>
    <defs>
      <linearGradient id="scr" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#24375c" />
        <stop offset="100%" stopColor="#0c1322" />
      </linearGradient>
      <radialGradient id="phoneGlow">
        <stop offset="0%" stopColor="#a8c0ff" stopOpacity={0.45} />
        <stop offset="100%" stopColor="#a8c0ff" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="phoneVig" cx="50%" cy="52%" r="60%">
        <stop offset="35%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.95} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="#030303" />
    <g opacity={0.25 + screen * 0.5}>
      {Array.from({ length: 40 }).map((_, i) => (
        <g key={i}>
          <line x1={i * 60 - 900} y1={0} x2={i * 60 + 300} y2={1920} stroke="#3b2e20" strokeWidth={7} />
          <line x1={i * 60 + 300} y1={0} x2={i * 60 - 900} y2={1920} stroke="#30251a" strokeWidth={7} />
        </g>
      ))}
    </g>
    <rect width={1080} height={1920} fill="url(#phoneVig)" />
    <ellipse cx={540} cy={1000} rx={620} ry={760} fill="url(#phoneGlow)" opacity={screen} />
    <g transform="rotate(-8 540 1000)">
      <rect x={330} y={570} width={420} height={860} rx={52} fill="#0b0b0d" stroke="#1d1d22" strokeWidth={5} />
      <rect x={346} y={586} width={388} height={828} rx={40} fill="url(#scr)" opacity={screen} />
      <text x={540} y={870} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={190} fill="#ffffff" opacity={screen}>{time}</text>
      <text x={540} y={945} textAnchor="middle" fontFamily={FONT.caption} fontSize={46} fill="#dfe6ff" opacity={0.75 * screen}>{day}</text>
      <rect x={522} y={690} width={36} height={28} rx={5} fill="#dfe6ff" opacity={0.7 * screen} />
      <path d="M 528 690 L 528 678 Q 540 662 552 678 L 552 690" stroke="#dfe6ff" strokeWidth={5} fill="none" opacity={0.7 * screen} />
    </g>
  </g>
);

export const HookShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.14]} origin="50% 72%" shake={5}>
    <Frame><Door t={t} under={0.9} crack={0.45} moon={0.15} /></Frame>
  </Camera>
);

export const VillageShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const off = tl.word('s02-gaon', 'चली');
  const k = tl.word('s02-gaon', 'कुंडी');
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.12, 1.0]} y={[40, 0]} shake={4}>
      <Frame><Village t={t} powerOff={off} windowsOff={[k - 0.9, k - 0.4, k + 0.2, k + 0.7]} /></Frame>
      <Fog t={t} opacity={0.3} y={1460} />
    </Camera>
  );
};

export const FlashbackShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const naniStart = tl.seg('s03-niyam-nani').start - 0.25;
  const kundi = tl.word('s03-niyam-intro', 'कुंडी') + 0.2;
  const bolt = 1 - smooth(prog(t, kundi, kundi + 0.5));
  return (
    <AbsoluteFill style={{ filter: 'sepia(0.85) contrast(1.15) brightness(0.95)' }}>
      {t < naniStart ? (
        <Camera progress={prog(t, start, naniStart)} zoom={[2.0, 2.4]} origin={boltOrigin} shake={4}>
          <Frame>
            <defs>
              <radialGradient id="fbWarm" cx="30%" cy="70%" r="70%">
                <stop offset="0%" stopColor="#c27a2c" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#c27a2c" stopOpacity={0} />
              </radialGradient>
            </defs>
            <Door t={t} under={0.15} crack={0} bolt={bolt} moon={0} />
            <rect width={1080} height={1920} fill="url(#fbWarm)" />
          </Frame>
        </Camera>
      ) : (
        <Camera progress={prog(t, naniStart, end)} zoom={[1.0, 1.12]} origin="40% 72%" shake={3}>
          <Frame><NaniScene t={t} /></Frame>
        </Camera>
      )}
      <FilmDamage />
    </AbsoluteFill>
  );
};

export const RaatShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} x={[-560, -1280]} zoom={[1.0, 1.06]} shake={4}>
    <Room t={t} under={0.85} open={false} occupant="sleeping" maa={0} />
  </Camera>
);

// Peeking through the crack between the door leaves at the courtyard.
export const CrackShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const p = prog(t, start, end);
  const w = 70 + p * 70;
  return (
    <Camera progress={p} zoom={[1.0, 1.3]} origin="50% 60%" shake={4}>
      <Frame>
        <defs><clipPath id="slit"><rect x={540 - w / 2} y={0} width={w} height={1920} /></clipPath></defs>
        <rect width={1080} height={1920} fill="#000" />
        <g clipPath="url(#slit)"><Courtyard t={t} diyaLit={1} smoke={0} /></g>
        <rect x={540 - w / 2 - 30} y={0} width={30} height={1920} fill="#1a0f07" />
        <rect x={540 + w / 2} y={0} width={30} height={1920} fill="#1a0f07" />
        <line x1={540 - w / 2} y1={0} x2={540 - w / 2} y2={1920} stroke={AMBER} strokeWidth={2} opacity={0.35} />
        <line x1={540 + w / 2} y1={0} x2={540 + w / 2} y2={1920} stroke={AMBER} strokeWidth={2} opacity={0.35} />
      </Frame>
    </Camera>
  );
};

export const PhoneShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const off = tl.word('s04-3am', 'बंद') + 0.25;
  const screen = interpolate(t, [start, start + 0.25, off, off + 0.5], [0, 1, 1, 0], clamp);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} shake={3}>
      <Frame><Phone screen={screen} /></Frame>
    </Camera>
  );
};

// First call: we look at the door, then turn to Maa's cot. It is empty.
export const CallRoomShot: React.FC<ShotProps> = ({ t, tl }) => {
  const look = tl.word('s05-maa-awaaz', 'देखा') - 0.2;
  const khaali = tl.seg('s05-khaali').start;
  const x = -600 - 720 * smooth(prog(t, look, look + 1.6));
  const z = 1.02 * interpolate(t, [khaali + 0.2, khaali + 0.45], [1, 1.18], clamp);
  return (
    <Camera progress={0} x={[x, x]} zoom={[z, z]} shake={t > khaali ? 9 : 4}>
      <Room t={t} under={0.9} open={false} occupant="empty" maa={0} />
    </Camera>
  );
};

// Second + third call on the door. The light under it dies; later the bolt is slid open.
export const DoorCallShot: React.FC<ShotProps> = ({ t, tl, start }) => {
  const out = tl.word('s06-diya', 'बुझ') + 0.3;
  const under = interpolate(t, [out, out + 0.6], [1, 0], clamp);
  const k = tl.word('s07-insaan', 'कुंडी');
  const z = 1.0 + 0.1 * prog(t, start, k) + 1.3 * smooth(prog(t, k - 0.6, k + 0.4));
  const bolt = smooth(prog(t, k + 0.35, k + 0.9));
  const moon = interpolate(t, [out, out + 2.5], [0.2, 0.45], clamp);
  return (
    <Camera progress={0} zoom={[z, z]} origin={boltOrigin} shake={5}>
      <Frame><Door t={t} under={under} crack={under * 0.6} bolt={bolt} moon={moon} dark={0.55 * (1 - under)} /></Frame>
    </Camera>
  );
};

export const DoorOpenShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const open = smooth(prog(t, start + 0.15, start + 1.4));
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.25]} origin="50% 55%" shake={5}>
      <Frame>
        <Door t={t} under={0} crack={0} open={open} moon={0.4}
          outside={<g transform="translate(270 560) scale(0.5)"><Courtyard t={t} diyaLit={0} smoke={1} /></g>} />
      </Frame>
    </Camera>
  );
};

export const CourtyardShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.18]} origin="50% 66%" shake={4}>
    <Frame><Courtyard t={t} diyaLit={0} smoke={1} /></Frame>
    <Fog t={t} opacity={0.25} y={1500} />
  </Camera>
);

// "Kisse baat kar raha hai?" — we whip round from the open door to the dark corner.
export const BehindShot: React.FC<ShotProps> = ({ t, tl, end }) => {
  const turn = tl.seg('s08-maa-peeche').end + 0.25;
  const p = prog(t, turn, turn + 1.3);
  const x = -640 + 640 * smooth(p);
  const z = 1.0 + 0.18 * prog(t, turn + 1.3, end);
  return (
    <Camera progress={0} x={[x, x]} zoom={[z, z]} origin="25% 72%" shake={p > 0 && p < 1 ? 14 : 5}>
      <Room t={t} under={0} open occupant="empty" maa={1} />
    </Camera>
  );
};

// Nani's photo opens its eyes.
export const CliffShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const line = tl.seg('s09-aadha-niyam');
  const eyes = smooth(prog(t, line.start - 0.3, line.start));
  const red = prog(t, line.start, line.end);
  const g = (t > line.start - 0.35 && t < line.start - 0.15) || t > end - 0.25 ? 1 : 0;
  return (
    <Glitch intensity={g}>
      <Camera progress={prog(t, start, end)} zoom={[1.9, 2.7]} origin="50% 57.5%" shake={6}>
        <Frame><Courtyard t={t} diyaLit={0} smoke={0.5} eyes={eyes} red={red} smile={red} /></Frame>
      </Camera>
    </Glitch>
  );
};

export const CtaShot: React.FC<ShotProps> = ({ t }) => (
  <Frame>
    <rect width={1080} height={1920} fill="#000" />
    <Smoke x={540} y={1950} t={t} amount={0.45} id="ctaSmoke" s={1.8} />
  </Frame>
);
