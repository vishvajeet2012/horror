// Story 4 (सुरंग 33) Part 1 "दो हाथ" shots. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';
import { SeatedBackSilhouette } from './props';
import { COLD, Dhaniram, GirlFace, Hand, INK, mixHex, Pine, Ridge, RED, Snow, SNOW, ToyTrain, TunnelMouth } from './sr';

const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const MONO = 'Consolas, "Courier New", monospace';

export const Black: React.FC = () => <rect width={1080} height={1920} fill={INK} />;

// ---------- Cold open: inside the tunnel, lamps sweeping past the window ----------

// Each lamp sweeps right-to-left in 0.35s and for that moment shows the two of them from behind.
export const ColdDark: React.FC<{ t: number; lamps: number[] }> = ({ t, lamps }) => {
  let I = 0, bx = -999;
  for (const at of lamps) {
    const p = (t - at) / 0.35;
    if (p >= 0 && p <= 1) { I = Math.max(I, Math.sin(Math.PI * p)); bx = 1300 - p * 1600; }
  }
  const rim = mixHex('#0b0d12', '#ffb347', I * 0.9);
  return (
    <g>
      <defs>
        <linearGradient id="lampBar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffb347" stopOpacity={0} />
          <stop offset="50%" stopColor="#ffb347" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#ffb347" stopOpacity={0} />
        </linearGradient>
      </defs>
      <Black />
      {I > 0 && <rect x={bx - 220} y={0} width={440} height={1920} fill="url(#lampBar)" opacity={I * 0.6} />}
      <rect x={70} y={470} width={940} height={620} rx={30} fill="none" stroke={rim} strokeWidth={14} opacity={0.35 + I * 0.5} />
      <SeatedBackSilhouette x={360} y={1720} s={1.55} fill="#020305" rim={rim} />
      <SeatedBackSilhouette x={720} y={1720} s={1.5} fill="#020305" rim={rim} />
    </g>
  );
};

// ---------- Title: the mouth of Tunnel 33 at dusk ----------

export const TitleBg: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <defs>
      <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0d1424" />
        <stop offset="100%" stopColor="#2a3446" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#duskSky)" />
    <Ridge y={820} amp={140} seed="tt" fill="#1a2232" snowCap={26} />
    <g transform={`translate(540 1400) scale(${1 + ease(p) * 0.12}) translate(-540 -1400)`}>
      <TunnelMouth t={t} cx={540} cy={1520} s={1.02} night={0.78} />
      {[90, 990].map((x) => <Pine key={x} x={x} y={1040} h={360} fill="#0f1c1a" />)}
    </g>
    <Snow t={t} n={60} wind={30} opacity={0.7} />
  </g>
);

// ---------- Shimla: the toy train on an arched bridge in the snow ----------

export const Mountains: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const tx = 120 + p * 1250;
  return (
    <g>
      <defs>
        <linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fa6bf" />
          <stop offset="100%" stopColor="#e3eaf1" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#daySky)" />
      <circle cx={820} cy={330} r={70} fill="#f6f2e4" opacity={0.55} />
      <Ridge y={640} amp={220} seed="m1" fill="#8195ab" snowCap={40} />
      <Ridge y={860} amp={160} seed="m2" fill="#617690" snowCap={30} />
      {Array.from({ length: 14 }).map((_, i) => <Pine key={i} x={-20 + i * 82} y={1010 + (i % 3) * 14} h={150 + (i % 4) * 26} fill="#26403a" />)}
      <Ridge y={1060} amp={60} seed="m3" fill="#4b5f73" />
      {/* The multi-arched bridge of the hill line, two tiers. */}
      <g fill="#a99d8a">
        <rect x={-60} y={1170} width={1200} height={34} />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${-60 + i * 124} 1204 h 124 v 170 h -14 a 48 60 0 0 0 -96 0 h -14 Z`} />)}
        {Array.from({ length: 12 }).map((_, i) => <path key={`l${i}`} d={`M ${-80 + i * 104} 1374 h 104 v 240 h -12 a 40 74 0 0 0 -80 0 h -12 Z`} fill="#93876f" />)}
      </g>
      <rect x={-60} y={1166} width={1200} height={8} fill="#3c3f46" />
      <ToyTrain x={tx} y={1168} s={0.62} t={t} />
      <Ridge y={1600} amp={50} seed="m4" fill="#dfe7ef" />
      {[60, 250, 840, 1010].map((x, i) => <Pine key={x} x={x} y={1760 + (i % 2) * 40} h={420 + (i % 2) * 80} fill="#1b302b" />)}
      <Snow t={t} n={80} wind={50} />
    </g>
  );
};

// ---------- Inside the compartment ----------

// The view out of a moving train window: snowy slope and pines sliding right-to-left.
const WindowView: React.FC<{ t: number; x: number; y: number; w: number; h: number; id: string; light?: number }> = ({ t, x, y, w, h, id, light = 1 }) => (
  <g>
    <defs><clipPath id={`win-${id}`}><rect x={x} y={y} width={w} height={h} rx={26} /></clipPath></defs>
    <g clipPath={`url(#win-${id})`}>
      <rect x={x} y={y} width={w} height={h} fill={mixHex('#2a3446', '#dfe7ef', light)} />
      {Array.from({ length: 10 }).map((_, i) => {
        const px = x + ((((i * 170 - t * 260) % 1700) + 1700) % 1700) - 300;
        return <Pine key={i} x={px} y={y + h * (0.78 + (i % 3) * 0.08)} h={h * (0.5 + (i % 4) * 0.12)} fill={mixHex('#0d1614', '#24403a', light)} />;
      })}
      <rect x={x} y={y + h * 0.82} width={w} height={h * 0.2} fill={mixHex('#3a4250', SNOW, light)} />
    </g>
    <rect x={x} y={y} width={w} height={h} rx={26} fill="none" stroke="#2b1c12" strokeWidth={22} />
    <rect x={x} y={y + h / 2 - 8} width={w} height={16} fill="#2b1c12" />
  </g>
);

const Panels: React.FC<{ dim?: number }> = ({ dim = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill={mixHex('#5a3a24', '#140d08', dim)} />
    {Array.from({ length: 13 }).map((_, i) => <rect key={i} x={i * 86} y={0} width={6} height={1920} fill="#000" opacity={0.22} />)}
    <rect x={0} y={360} width={1080} height={20} fill="#2b1c12" />
    <rect x={0} y={1500} width={1080} height={420} fill={mixHex('#2a1c14', '#0a0705', dim)} />
  </g>
);

// Dhaniram on the bench opposite. close 0 = wide, 1 = his face fills the frame.
export const Compartment: React.FC<{ t: number; talk: number; close: number }> = ({ t, talk, close }) => {
  const z = 1 + ease(close) * 0.95;
  return (
    <g transform={`translate(540 760) scale(${z}) translate(-540 -760)`}>
      <Panels />
      <WindowView t={t} x={40} y={470} w={300} h={520} id="cw" />
      <g stroke="#9aa0a8" strokeWidth={8}>{[230, 270].map((y) => <path key={y} d={`M 380 ${y} H 1080`} />)}</g>
      <rect x={620} y={190} width={170} height={70} rx={10} fill="#3d2a1c" />
      <circle cx={540} cy={140} r={26} fill="#ffe2a6" />
      <circle cx={540} cy={140} r={120} fill="#ffe2a6" opacity={0.12} />
      <rect x={250} y={900} width={800} height={330} rx={40} fill="#2f4a6b" />
      {[400, 560, 720, 880].map((x) => <rect key={x} x={x} y={930} width={6} height={270} fill="#000" opacity={0.18} />)}
      <Dhaniram cx={640} cy={780} s={0.82} t={t} id="dhw" talk={talk} look={-0.4} />
      <rect x={230} y={1300} width={840} height={110} rx={30} fill="#294260" />
    </g>
  );
};

// Dishu laughing at him, her red beanie on, the window behind her.
export const DishuLaugh: React.FC<{ t: number; laugh: number }> = ({ t, laugh }) => (
  <g>
    <Panels />
    <WindowView t={t} x={600} y={380} w={440} h={700} id="lw" />
    <GirlFace cx={470} cy={900} s={1.25} t={t} id="dl" beanie laugh={laugh} smile={0.8} look={-0.5} />
  </g>
);

// Dhaniram very close, looking only at you.
export const UncleEyes: React.FC<{ t: number; talk: number; p: number }> = ({ t, talk, p }) => (
  <g>
    <Panels dim={0.55} />
    <Dhaniram cx={540} cy={980 - ease(p) * 40} s={2.45 + ease(p) * 0.2} t={t} id="dhe" talk={talk} look={0} shadow={0.15} />
  </g>
);

// Dishu's selfie vlog on her phone: REC, the window rushing by, then Apvarg's palm over the lens.
export const Vlog: React.FC<{ t: number; t0: number; talk: number; laugh: number; cover: number }> = ({ t, t0, talk, laugh, cover }) => {
  const secs = 12 + Math.floor(t - t0);
  const bob = noise2D('vlb', t * 1.4, 0) * 14;
  return (
    <g>
      <g transform={`translate(${-cover * 120} ${bob})`}>
        <Panels />
        <WindowView t={t} x={-40} y={300} w={760} h={820} id="vw" />
        <GirlFace cx={600} cy={980} s={1.55} t={t} id="dv" beanie talk={talk} laugh={laugh} smile={0.7} look={0.15} />
      </g>
      {cover > 0 && (
        <g opacity={Math.min(1, cover * 1.4)}>
          <Hand x={620 - (1 - cover) * 700} y={1980} s={3.4} skin="#b98463" sleeve="#202733" spread={1.2} />
          <rect width={1080} height={1920} fill="#000" opacity={cover * 0.45} />
        </g>
      )}
      <g fill="#ffffff" fontFamily={MONO} fontWeight={700}>
        {(t * 1.25) % 1 < 0.6 && <circle cx={96} cy={276} r={15} fill="#ff2a2a" />}
        <text x={124} y={290} fontSize={44}>REC</text>
        <text x={984} y={290} fontSize={44} textAnchor="end">00:{String(secs % 60).padStart(2, '0')}</text>
        <g stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.85}>
          <path d="M 60 380 V 330 H 110" /><path d="M 1020 380 V 330 H 970" /><path d="M 60 1700 V 1750 H 110" /><path d="M 1020 1700 V 1750 H 970" />
        </g>
      </g>
    </g>
  );
};

// ---------- Into the tunnel ----------

// The tunnel mouth rushing at the window; `off` = the compartment lights die.
export const TunnelRush: React.FC<{ t: number; p: number; off: number }> = ({ t, p, off }) => {
  const z = 1 + p ** 3 * 4.5;
  return (
    <g>
      <rect width={1080} height={1920} fill="#cfd9e4" />
      <g transform={`translate(540 1020) scale(${z}) translate(-540 -1020)`}>
        <Ridge y={540} amp={120} seed="tr" fill="#5d6f84" snowCap={30} />
        <TunnelMouth t={t} cx={540} cy={1180} s={1} night={0.15} />
        {[110, 970].map((x) => <Pine key={x} x={x} y={700} h={330} fill="#24403a" />)}
      </g>
      <Snow t={t} n={70} wind={300} fast={2.2} />
      <rect width={1080} height={1920} fill={INK} opacity={Math.max(off, ease(prog(p, 0.9, 1)))} />
    </g>
  );
};

// Pitch dark. Dishu's phone light (right) shakes, drops and dies; later a pale hand presses on the
// window glass from outside (left), where nobody can be.
export const Darkness: React.FC<{ t: number; phone: number; drop: number; glass: number }> = ({ t, phone, drop, glass }) => {
  const py = 1100 + ease(drop) * 600, px = 860 + noise2D('ph', t * 6, 0) * 20 * (1 - drop);
  return (
    <g>
      <Black />
      <rect x={20} y={520} width={300} height={560} rx={26} fill="none" stroke="#141a26" strokeWidth={12} opacity={0.6} />
      {phone > 0 && (
        <g opacity={phone}>
          <defs>
            <radialGradient id="dkPhone">
              <stop offset="0%" stopColor="#c8d6ff" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#c8d6ff" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={px} cy={py} r={260} fill="url(#dkPhone)" />
          <rect x={px - 20} y={py - 36} width={40} height={72} rx={7} fill="#dfe8ff" opacity={0.75} transform={`rotate(${drop * 140} ${px} ${py})`} />
        </g>
      )}
      {glass > 0 && (
        <g opacity={glass * 0.85}>
          <rect x={20} y={520} width={300} height={560} rx={26} fill="#0d1422" />
          <Hand x={170} y={1040} s={0.75} skin="#c9d6e6" line="#1b2232" spread={1.3} frost={0.7} />
        </g>
      )}
    </g>
  );
};

// Two hands in the dark: his from the right, a pale one from the left. grip 0..1 closes her fingers
// over his; frost 0..1 creeps over his skin.
export const Clasp: React.FC<{ t: number; reach: number; grip: number; frost: number }> = ({ t, reach, grip, frost }) => {
  const r = ease(reach), g = ease(grip);
  return (
    <g>
      <defs>
        <radialGradient id="claspLight" cx="25%" cy="55%" r="70%">
          <stop offset="0%" stopColor="#1a2436" />
          <stop offset="100%" stopColor={INK} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#claspLight)" />
      <Hand x={1000 - r * 230} y={1060} rot={-90} s={1.3} skin={mixHex('#7d6150', '#c4d4ea', frost * 0.7)} line="#1b1410" sleeve="#141922" spread={0.8} frost={frost} />
      <g opacity={0.25 + r * 0.75}>
        <Hand x={-220 + r * 330 + g * 270} y={1045} rot={90} s={1.25} skin="#b8c7da" line="#1b2232" spread={0.6} curl={g * 0.9} frost={0.4} />
      </g>
      <Snow t={t} n={14} wind={0} opacity={0.15 * frost} />
    </g>
  );
};

// ---------- Out of the tunnel ----------

// Daylight again. Dishu sits on his LEFT, by the window, holding his hand, smiling too wide. No beanie.
export const SeatLeft: React.FC<{ t: number; flash: number; tilt: number; talk: number }> = ({ t, flash, tilt, talk }) => (
  <g>
    <Panels />
    <WindowView t={t} x={-60} y={300} w={520} h={900} id="sl" />
    <GirlFace cx={560} cy={860} s={1.2} t={t} id="dsl" copy={0.6} smile={0.95} look={0.35} tilt={tilt} talk={talk} />
    <Hand x={820} y={2000} rot={-30} s={1.4} skin="#b98463" sleeve="#202733" spread={0.7} />
    <Hand x={560} y={1960} rot={40} s={1.3} skin="#c3cedb" line="#1b2232" curl={0.8} spread={0.5} />
    <rect width={1080} height={1920} fill="#ffffff" opacity={flash} />
  </g>
);

// The seat on his right, where she was sitting: empty, her red beanie on the cushion.
export const SeatRight: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Panels />
    <rect x={120} y={700} width={900} height={560} rx={50} fill="#2f4a6b" />
    <rect x={80} y={1240} width={980} height={200} rx={40} fill="#294260" />
    <g transform="translate(560 1250) rotate(-12)">
      <path d="M -130 0 C -130 -150 130 -150 130 0 Z" fill="#a3262f" />
      <rect x={-140} y={-10} width={280} height={44} rx={10} fill="#c3303b" />
      <circle cx={0} cy={-150} r={40} fill="#cf4a52" stroke="#d96a70" strokeWidth={8} strokeDasharray="4 7" />
    </g>
    <rect width={1080} height={1920} fill="#9fb4d6" opacity={0.06 + 0.03 * Math.sin(t * 3)} />
  </g>
);

// Her phone, left behind in the tunnel: lying between the sleepers, the screen still lit, 1%.
export const PhoneOnTrack: React.FC<{ t: number }> = ({ t }) => {
  const glow = 0.85 + 0.15 * noise2D('pt', t * 4, 0);
  return (
    <g>
      <Black />
      <path d="M 0 1920 L 0 300 Q 540 -40 1080 300 L 1080 1920 Z" fill="#0b0e14" />
      <path d="M 120 1920 L 470 760 L 610 760 L 960 1920 Z" fill="#14161c" />
      {Array.from({ length: 9 }).map((_, i) => { const y = 780 + i * i * 15, w = 80 + i * 52; return <rect key={i} x={540 - w} y={y} width={w * 2} height={10 + i * 3} fill="#2b221c" />; })}
      {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 40} 760 L ${540 + sd * 330} 1920`} stroke="#3a3d45" strokeWidth={12} />)}
      <circle cx={600} cy={1460} r={330} fill="#bcd0ff" opacity={0.12 * glow} />
      <g transform="translate(600 1460) rotate(-18)">
        <rect x={-110} y={-200} width={220} height={400} rx={28} fill="#0d0f14" />
        <rect x={-98} y={-186} width={196} height={372} rx={20} fill="#1b2a44" opacity={glow} />
        <circle cx={-36} cy={-10} r={44} fill="#e8bf9a" opacity={glow} />
        <path d="M -82 -20 C -82 -90 10 -90 10 -20 Z" fill="#c3303b" opacity={glow} />
        <circle cx={40} cy={4} r={42} fill="#c99271" opacity={glow} />
        <path d="M 0 -14 C 0 -70 80 -70 80 -14 C 60 -40 20 -40 0 -14 Z" fill="#140d0a" opacity={glow} />
        <text x={60} y={-150} fontFamily={MONO} fontSize={28} fontWeight={700} fill="#ff3b3b" textAnchor="middle">1%</text>
      </g>
      <circle cx={540} cy={420} r={6} fill="#ffb347" opacity={0.25} />
    </g>
  );
};

// Dishu by the window, staring out, not smiling. Cold light.
export const WindowStare: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Panels />
    <WindowView t={t} x={-60} y={260} w={560} h={1000} id="ws" light={0.8} />
    <GirlFace cx={640} cy={880} s={1.35} t={t} id="dws" copy={0.75} smile={0} look={-1} lookY={0.2} />
    <rect width={1080} height={1920} fill="#9fb4d6" opacity={0.12} />
  </g>
);

// ---------- Night, the hotel room ----------

// From his bed: the opposite bed with Dishu asleep facing the wall, the snowy window, the phone on the
// bedside table. ring 0..1 lights the room from the phone. rise 0..1 = she sits up.
export const Room: React.FC<{ t: number; ring: number; rise: number; dawn?: number }> = ({ t, ring, rise, dawn = 0 }) => {
  const pulse = ring * (0.75 + 0.25 * Math.sin(t * 9));
  const r = ease(rise);
  return (
    <g>
      <defs>
        <radialGradient id="phoneGlow" cx="22%" cy="80%" r="70%">
          <stop offset="0%" stopColor="#bcd0ff" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#bcd0ff" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill={mixHex('#0a0e17', '#2c3546', dawn)} />
      {Array.from({ length: 13 }).map((_, i) => <rect key={i} x={i * 86} y={0} width={5} height={1500} fill="#000" opacity={0.3} />)}
      <rect x={300} y={330} width={480} height={520} rx={12} fill={mixHex('#1b2638', '#9aabc3', dawn)} />
      <circle cx={640} cy={460} r={60} fill="#dfe8f6" opacity={0.75 * (1 - dawn)} />
      <circle cx={640} cy={460} r={170} fill={COLD} opacity={0.12 + dawn * 0.2} />
      <g clipPath="url(#roomWin)"><Snow t={t} n={40} wind={20} opacity={0.6} /></g>
      <defs><clipPath id="roomWin"><rect x={300} y={330} width={480} height={520} /></clipPath></defs>
      <path d="M 300 590 H 780 M 540 330 V 850" stroke="#2b1c12" strokeWidth={18} />
      <rect x={300} y={330} width={480} height={520} rx={12} fill="none" stroke="#2b1c12" strokeWidth={24} />
      {/* Her bed. */}
      <rect x={440} y={860} width={620} height={110} rx={14} fill="#2b1c12" />
      <path d="M 420 1060 C 470 940 640 930 760 960 C 900 990 1040 960 1080 1000 L 1080 1240 L 420 1240 Z" fill="#26324a" />
      <ellipse cx={560} cy={985} rx={110} ry={44} fill="#c9d3e3" opacity={0.8} />
      {r < 0.98 && <path d={`M 470 ${990 - r * 10} C 470 ${930 - r * 40} 600 ${920 - r * 40} 610 ${980 - r * 20} Z`} fill="#05070b" />}
      {r > 0 && (
        <g transform={`translate(660 ${1070 - r * 300})`}>
          <path d="M -150 300 C -150 120 -110 40 -60 20 C -80 -40 -70 -120 0 -130 C 70 -120 80 -40 60 20 C 110 40 150 120 150 300 Z" fill="#03050a" />
          <path d="M -70 -60 C -100 40 -90 160 -110 240 M 70 -60 C 100 40 90 160 110 240" stroke="#03050a" strokeWidth={30} />
        </g>
      )}
      <path d="M 420 1080 C 520 1050 700 1080 820 1060 C 940 1040 1040 1070 1080 1060 L 1080 1500 L 420 1500 Z" fill="#1d2840" />
      {/* Bedside table and phone, near the camera. */}
      <rect x={30} y={1290} width={360} height={60} fill="#2b1c12" />
      <rect x={60} y={1350} width={300} height={300} fill="#1f150e" />
      <g transform="translate(210 1300) rotate(-8)">
        <rect x={-70} y={-24} width={140} height={34} rx={8} fill="#0d0f14" />
        {ring > 0 && <rect x={-62} y={-30} width={124} height={10} rx={4} fill="#dfe8ff" opacity={pulse} />}
      </g>
      {/* His blanket, foreground. */}
      <path d="M 0 1640 C 200 1580 500 1620 700 1600 C 860 1584 1000 1610 1080 1600 L 1080 1920 L 0 1920 Z" fill="#141b2a" />
      {ring > 0 && <rect width={1080} height={1920} fill="url(#phoneGlow)" opacity={pulse} />}
    </g>
  );
};

// The phone screen at 3:33: "दिशु" calling, then the call connected with a running timer.
export const PhoneScreen: React.FC<{ t: number; connected: number; callT: number; fade: number }> = ({ t, connected, callT, fade }) => {
  const mm = `00:${String(Math.max(0, Math.floor(callT))).padStart(2, '0')}`;
  const shake = connected ? 0 : noise2D('psv', t * 30, 0) * 6;
  return (
    <g transform={`translate(${shake} 0)`}>
      <defs>
        <linearGradient id="scr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14203a" />
          <stop offset="100%" stopColor="#05070c" />
        </linearGradient>
        <clipPath id="avatar"><circle cx={540} cy={760} r={170} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="#000" />
      <rect x={40} y={40} width={1000} height={1840} rx={90} fill="url(#scr)" stroke="#1a1d24" strokeWidth={14} />
      <g fill="#e8eeff" fontFamily={MONO}>
        <text x={120} y={150} fontSize={44} fontWeight={700}>3:33</text>
        <rect x={860} y={118} width={80} height={38} rx={6} fill="none" stroke="#e8eeff" strokeWidth={4} />
        <rect x={866} y={124} width={22} height={26} fill="#e8eeff" />
        <rect x={940} y={128} width={7} height={18} />
      </g>
      <text x={540} y={420} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={46} fill="#9fb0cf">{connected ? `कॉल चालू · ${mm}` : 'इनकमिंग कॉल…'}</text>
      <circle cx={540} cy={760} r={186} fill="#e8eeff" opacity={connected ? 0.15 : 0.18 + 0.12 * Math.sin(t * 7)} />
      <g clipPath="url(#avatar)">
        <rect x={360} y={580} width={360} height={360} fill="#2b3f5f" />
        <GirlFace cx={540} cy={780} s={0.62} t={t} id="pav" beanie smile={0.6} light={connected ? 'dark' : 'day'} cry={connected ? 0.6 : 0} tears={connected ? 0.8 : 0} />
        {connected > 0 && <rect x={360} y={580} width={360} height={360} fill="#000" opacity={0.25 + 0.2 * Math.abs(noise2D('avg', t * 3, 0))} />}
      </g>
      <text x={540} y={1060} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={120} fill="#ffffff">दिशु</text>
      <text x={540} y={1130} textAnchor="middle" fontFamily={MONO} fontSize={40} fill="#9fb0cf">Dishu · मोबाइल</text>
      {!connected ? (
        <g>
          <circle cx={300} cy={1600} r={84} fill="#d93b3b" />
          <circle cx={780} cy={1600} r={84 + 6 * Math.sin(t * 8)} fill="#2fb36a" />
          <path d="M 260 1612 q 40 -40 80 0" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" transform="rotate(135 300 1600)" />
          <path d="M 740 1612 q 40 -40 80 0" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" transform="rotate(-45 780 1600)" />
        </g>
      ) : (
        <g>
          {Array.from({ length: 21 }).map((_, i) => {
            const h = 20 + Math.abs(noise2D(`wv${i}`, t * 5, 0)) * 140;
            return <rect key={i} x={300 + i * 23} y={1290 - h / 2} width={12} height={h} rx={6} fill="#9fb0cf" opacity={0.7} />;
          })}
          <circle cx={540} cy={1640} r={84} fill="#d93b3b" />
          <path d="M 500 1652 q 40 -40 80 0" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" transform="rotate(135 540 1640)" />
        </g>
      )}
      <rect width={1080} height={1920} fill="#000" opacity={fade} />
    </g>
  );
};

// ⚡ Right above him, close enough to touch: her face, hair hanging down around it, black eyes.
export const FaceAbove: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <Black />
    <GirlFace cx={540} cy={900 + noise2D('fa', t * 0.8, 0) * 12} s={2.6 + ease(p) * 0.3} t={t} id="dfa" light="phone" copy={1} smile={0.95} hang={1} body={false} voidEyes />
    <rect width={1080} height={1920} fill="#0b1630" opacity={0.15} />
  </g>
);

// Half a second of the real Dishu, still in the tunnel, crying in the light of her dying phone.
export const CryFlash: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Black />
    <path d="M 60 1920 L 60 700 Q 540 160 1020 700 L 1020 1920" stroke="#141a26" strokeWidth={30} fill="none" />
    <GirlFace cx={540} cy={960} s={1.9} t={t} id="dcf" light="phone" cry={1} tears={1} look={0} lookY={-0.4} />
  </g>
);

// End card backdrop: the tunnel arch faint in the dark, snow.
export const EndBg: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Black />
    <path d="M 120 1920 L 120 980 A 420 420 0 0 1 960 980 L 960 1920" stroke="#141a26" strokeWidth={40} fill="none" />
    <text x={540} y={500} textAnchor="middle" fontFamily="Rozha" fontSize={140} fill="#141a26">33</text>
    <Snow t={t} n={40} wind={20} opacity={0.35} />
  </g>
);

// A subliminal flash of the copy, for the cold open.
export const CopyFlash: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Black />
    <GirlFace cx={540} cy={960} s={2.2} t={t} id="dcp" light="dark" copy={1} smile={0.9} body={false} />
  </g>
);

export { RED };
