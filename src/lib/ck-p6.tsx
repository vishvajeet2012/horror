// Story 6 (चौथा कंधा) Part 6 finale shots that Parts 1–5 do not already have. The bier stays on the floor until
// the fourth shoulder lifts it; the pret lunges sideways (never at the lens); the bend dips and is caught;
// the register's red line through "पुत्र (कंधा)" fades; Maa and Chutki walk behind; the last thread comes off
// at the threshold; a stranger's phone-lit room ends on three still pairs under the door. Each returns SVG
// for a 1080×1920 frame. t = seconds. Imports from ck-p2/p3/p4/p5 are used by Part6, not edited here.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { Hand } from './sr';
import { FogBank } from './ut';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';
import { Ash, BanarasDoor, Bearer, GROUND, Lane, NIGHT, scaleAt, type LanePal } from './ck-t';
import { Breath } from './ck-p1';
import { Kid } from './ck-p2';
import { FONT } from './fonts';
import { KalashName } from './ck-p5';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => { const q = clamp01(p); return q * q * (3 - 2 * q); };

const PAPA_HAIR = '#4a4640';
const SAREE = '#4a3034';
const DAWN: LanePal = { sky1: '#3a4458', sky2: '#222836', wallL: '#1c2028', wallR: '#161a22', ground: '#14161a', far: '#242a36', win: '#0c0e12', ledge: '#12141a' };

// A lamplit room: jaali left, blue door right, light under the door. lamp 0..1.
const Room: React.FC<{ t: number; id: string; lamp?: number }> = ({ t, id, lamp = 0.7 }) => (
  <g>
    <rect width={1080} height={1920} fill="#0c0d12" />
    <rect y={1500} width={1080} height={420} fill="#090a0c" />
    <rect x={70} y={420} width={240} height={320} fill="#121826" />
    <g stroke="#05060a" strokeWidth={10}>{[0, 1, 2].map((k) => <path key={k} d={`M ${110 + k * 70} 420 V 740`} />)}<path d="M 70 540 H 310 M 70 650 H 310" /></g>
    <rect x={70} y={420} width={240} height={320} fill="none" stroke="#2a1c10" strokeWidth={18} />
    <rect x={900} y={480} width={180} height={900} fill="#2a4252" />
    {Array.from({ length: 7 }).map((_, r) => <circle key={r} cx={960} cy={560 + r * 110} r={8} fill="#8a6a26" />)}
    <rect x={888} y={460} width={22} height={940} fill="#2a1c10" />
    <rect x={910} y={1372} width={160} height={8} fill="#ffd58a" opacity={0.55 * lamp * (0.85 + 0.15 * noise2D(`${id}u`, t * 4, 0))} />
    <Glow id={`${id}g`} cx={180} cy={1480} r={640} opacity={0.28 * lamp} />
  </g>
);

// The bier lying on the floor (not carried). empty: the front-right pole is down. lift raises the whole frame.
const BierFloor: React.FC<{ lift?: number }> = ({ lift = 0 }) => (
  <g transform={`translate(540 ${lerp(1580, 1280, lift)})`}>
    <rect x={-340} y={-36} width={680} height={28} rx={6} fill="#3a2a18" />
    <path d="M -300 -20 Q -80 -150 40 -130 Q 220 -160 300 -40 Z" fill="#e6e2d6" />
    <path d="M -280 -16 Q -60 -120 60 -108 Q 200 -130 270 -36" stroke="#c8c2b4" strokeWidth={8} fill="none" />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 300} -20 L ${sd * 360} ${lift > 0.2 ? -180 : 40}`} stroke="#6b5030" strokeWidth={16} strokeLinecap="round" />)}
    <path d="M -40 -8 L -40 80" stroke="#6b5030" strokeWidth={16} strokeLinecap="round" opacity={lift > 0.35 ? 0 : 1} />
    {Array.from({ length: 9 }).map((_, k) => <circle key={k} cx={-220 + k * 52} cy={-100 - Math.sin((k / 8) * Math.PI) * 16} r={8} fill={k % 3 ? '#e8801a' : '#f2c12e'} />)}
  </g>
);

const Squat: React.FC<{ x: number; y: number; id: string; s?: number }> = ({ x, y, id, s = 0.62 }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * 0.62})`}>
    <Bearer id={id} lift={0.12} light={0.45} />
  </g>
);

// Wide: bier on the floor, three bearers squatting, the fourth corner empty. Chutki in Maa's lap (breath).
// Papa by the door; ash 0..1 climbs from his lip onto the cheek.
export const StakeRoom: React.FC<{ t: number; ash?: number }> = ({ t, ash = 0.35 }) => {
  const a = clamp01(ash);
  return (
    <g>
      <Room t={t} id="sk" lamp={0.75} />
      <rect width={1080} height={1920} fill="#000" opacity={0.28} />
      <Squat x={220} y={1500} id="sk1" />
      <Squat x={540} y={1460} id="sk2" s={0.56} />
      <Squat x={860} y={1500} id="sk3" />
      <BierFloor />
      {/* Maa seated, Chutki in her lap, both breathing. */}
      <g transform="translate(180 1680)">
        <path d="M -120 80 Q -140 -180 -40 -260 Q 40 -300 110 -220 Q 150 -40 120 80 Z" fill={SAREE} />
        <ellipse cx={20} cy={-300} rx={46} ry={52} fill="#8a6a56" />
        <path d="M -30 -310 Q 20 -360 70 -310 Q 40 -330 20 -328 Q 0 -330 -30 -310 Z" fill={SAREE} />
        <g transform="translate(70 -40) scale(0.55)"><Kid t={t} light={0.55} /></g>
        <Breath t={t} x={20} y={-250} s={0.45} every={3.2} seed={0.4} />
        <Breath t={t} x={90} y={-80} s={0.35} every={2.4} seed={1.2} />
      </g>
      {/* Papa, own face, ash climbing the cheek. No breath. */}
      <g transform="translate(780 1560) scale(0.85)">
        <path d="M -70 40 Q -80 -280 -20 -420 Q 40 -460 90 -400 Q 120 -240 100 40 Z" fill="#2a3140" />
        <ManFace cx={30} cy={-500} s={0.72} t={t} id="skp" pal="warm" eyes="open" look={-0.4} old hair={PAPA_HAIR} headOnly />
        <path d="M 8 -430 Q 20 -400 16 -370" stroke="#6a6560" strokeWidth={8} fill="none" opacity={0.3 + a * 0.7} />
        <path d={`M 4 -448 Q ${18 + a * 10} ${-410 + a * 20} ${10 + a * 16} ${-360 + a * 30}`} stroke="#8a8680" strokeWidth={10 + a * 8} fill="none" opacity={a} strokeLinecap="round" />
      </g>
      <Ash t={t} n={28} opacity={0.35} />
    </g>
  );
};

// ⚡ JS1: Papa's own face greys to ash, then he drops and slides sideways toward Chutki. He never faces the lens
// and he never reaches her. lunge 0..1.
export const AshLunge: React.FC<{ t: number; lunge: number }> = ({ t, lunge }) => {
  const q = ease(lunge);
  const x = lerp(820, 460, q);
  const y = lerp(980, 1120, q);
  return (
    <g>
      <Room t={t} id="al" lamp={0.4} />
      <rect width={1080} height={1920} fill="#000" opacity={0.45} />
      <g transform="translate(200 1500) scale(0.7)">
        <path d="M -80 40 Q -90 -160 0 -220 Q 80 -160 70 40 Z" fill={SAREE} />
        <g transform="translate(40 -20) scale(0.7)"><Kid t={t} light={0.4} /></g>
      </g>
      <g transform={`translate(${x} ${y}) scale(1.15) rotate(${-q * 18})`}>
        <path d="M -90 420 Q -100 80 -20 20 Q 40 -10 100 40 Q 160 120 140 420 Z" fill="#232a36" />
        <ManFace cx={20} cy={-80} s={1.05} t={t} id="alf" pal="phone" eyes="open" look={-0.7} old hair={PAPA_HAIR} headOnly tilt={q * 12} />
        <ellipse cx={20} cy={-80} rx={120} ry={150} fill="#6a6560" opacity={0.25 + q * 0.45} />
        <path d="M -20 -20 Q 10 10 30 40" stroke="#3a3834" strokeWidth={8} fill="none" opacity={0.7} />
        {[-1, 1].map((sd) => <ellipse key={sd} cx={20 + sd * 36} cy={-100} rx={14} ry={8} fill="#c8c4bc" opacity={0.55 + q * 0.4} />)}
      </g>
      <Ash t={t} n={40} opacity={0.45} />
    </g>
  );
};

// Overhead: Manu swings the cot so the feet leave the door. spin 0..1.
export const CotSpin: React.FC<{ t: number; spin: number }> = ({ t, spin }) => {
  const ang = ease(spin) * 140;
  return (
    <Zoom z={1.05} cx={540} cy={1100}>
      <rect width={1080} height={1920} fill="#07080c" />
      <rect x={980} y={360} width={100} height={900} fill="#1c2c3a" />
      <rect x={972} y={360} width={8} height={900} fill="#ffd58a" opacity={0.45 * (0.85 + 0.15 * noise2D('csu', t * 4, 0))} />
      <g transform={`rotate(${ang} 540 1100)`}>
        <rect x={200} y={920} width={680} height={300} rx={8} fill="#3a2614" />
        <rect x={230} y={950} width={620} height={240} fill="#5a4028" />
        <path d="M 250 1000 Q 500 960 840 1000 Q 860 1080 820 1140 Q 500 1180 260 1140 Q 220 1080 250 1000 Z" fill="#b7b3a6" />
        <ellipse cx={280} cy={1070} rx={54} ry={46} fill="#3a2a22" />
        <ellipse cx={820} cy={1040} rx={22} ry={16} fill="#c8c2b4" />
        <ellipse cx={820} cy={1100} rx={22} ry={16} fill="#c8c2b4" />
        <Hand x={760} y={1280} rot={-20} s={1.1} skin="#9a6a50" sleeve="#141820" />
        <Hand x={900} y={1240} rot={16} s={1.1} skin="#9a6a50" sleeve="#141820" />
      </g>
      <rect width={1080} height={1920} fill="#0a1430" opacity={0.28} />
    </Zoom>
  );
};

// Chutki's small hands turn the feet back toward the door. back 0..1. Cold, no new trick on the feet themselves.
export const ChutkiUndo: React.FC<{ t: number; back: number }> = ({ t, back }) => {
  const ang = -ease(back) * 50;
  return (
    <Zoom z={1.08} cx={640} cy={1100}>
      <rect width={1080} height={1920} fill="#08090c" />
      <rect x={900} y={200} width={180} height={1000} fill="#243848" />
      <rect x={900} y={1190} width={180} height={10} fill="#ffd58a" opacity={0.5} />
      <g transform={`rotate(${ang} 520 1080)`}>
        <path d="M 180 1000 Q 360 920 620 960 L 640 1180 Q 360 1220 180 1140 Z" fill="#cfc9bc" />
        {[0, 1].map((k) => <ellipse key={k} cx={700} cy={1020 + k * 70} rx={28} ry={18} fill="#c8b8ae" />)}
      </g>
      <Hand x={lerp(420, 560, ease(back))} y={lerp(1500, 1180, ease(back))} rot={-30} s={0.85} skin="#c09070" sleeve="#6a2030" />
      <Breath t={t} x={380} y={1600} s={0.7} every={2.5} seed={0.6} />
      <rect width={1080} height={1920} fill="#0a1430" opacity={0.3} />
    </Zoom>
  );
};

// Manu sets his right shoulder under the fourth pole. up 0..1: the three rise with him and the bier leaves the floor.
export const ShoulderUp: React.FC<{ t: number; up: number }> = ({ t, up }) => {
  const q = ease(up);
  return (
    <g>
      <Room t={t} id="su" lamp={0.6} />
      <rect width={1080} height={1920} fill="#000" opacity={0.3} />
      <g transform={`translate(0 ${-q * 220})`}>
        <Squat x={200} y={1480} id="su1" />
        <Squat x={500} y={1440} id="su2" s={0.55} />
        <Squat x={250} y={1720} id="su3" />
        <BierFloor lift={q} />
        {/* Manu, shaved head, white kurta, under the front-right pole. */}
        <g transform={`translate(860 ${lerp(1760, 1540, q)}) scale(0.9)`}>
          <path d="M -80 40 Q -90 -200 -20 -280 Q 30 -300 70 -260 Q 110 -160 90 40 Z" fill="#d9d3c4" />
          <ellipse cx={10} cy={-340} rx={52} ry={58} fill="#6a4a38" />
          <ellipse cx={0} cy={-360} rx={28} ry={16} fill="#8a6a54" opacity={0.4} />
          <path d="M -40 -200 L -160 -80" stroke="#6b5030" strokeWidth={14} strokeLinecap="round" />
          <Breath t={t} x={-70} y={-300} s={0.45} every={2.8} seed={0.8} dir={-1} />
        </g>
      </g>
      <Ash t={t} n={24} opacity={0.3} />
    </g>
  );
};

const Shrine: React.FC<{ t: number }> = ({ t }) => (
  <g transform="translate(230 1040)">
    <path d="M -120 150 L -120 -110 Q 0 -240 120 -110 L 120 150 Z" fill="#6a2410" />
    <path d="M -90 140 L -90 -90 Q 0 -190 90 -90 L 90 140 Z" fill="#c04416" />
    <ellipse cx={0} cy={16} rx={58} ry={80} fill="#e05818" />
    {[-1, 1].map((sd) => <circle key={sd} cx={sd * 14} cy={-36} r={6} fill="#f4f0e0" />)}
    <path d={`M 36 120 C 30 108 32 96 36 84 C 40 96 42 108 36 120 Z`} fill="#ffcf6a" opacity={0.85 + 0.15 * noise2D('p6sh', t * 6, 0)} />
    <Glow id="p6shg" cx={0} cy={20} r={360} opacity={0.32} color="#ff8a2a" />
  </g>
);

// The same bend. knee: his knee hits the stones. pass: "us din wala main" runs across the side of the frame
// and out (never at the camera). dip: the fourth corner sags. hold: he catches it and stands.
export const ModCatch: React.FC<{ t: number; knee: number; pass: number; dip: number; hold: number }> = ({ t, knee, pass, dip, hold }) => {
  const k = ease(knee) * (1 - ease(hold));
  const d = ease(dip) * (1 - ease(hold));
  const p = clamp01(pass);
  return (
    <g>
      <Lane t={t} id="mc" pal={NIGHT} night shops={false} />
      <rect width={1080} height={1920} fill="#000" opacity={0.32} />
      <Shrine t={t} />
      <FogBank t={t} y={1280} id="mcf" opacity={0.4} spread={180} color="#5a6a88" />
      {/* The bier, front-right corner sagging. */}
      <g transform={`translate(560 ${lerp(1500, 1560, k)}) rotate(${d * 8} 200 -200)`}>
        <g transform="translate(-220 -40) scale(0.55)"><Bearer id="mc1" lift={0.1} light={0.4} /></g>
        <g transform="translate(40 -80) scale(0.5)"><Bearer id="mc2" lift={0.1} light={0.4} /></g>
        <g transform="translate(-180 80) scale(0.5)"><Bearer id="mc3" lift={0.1} light={0.4} /></g>
        <path d="M -160 -220 L 180 -250" stroke="#6b5030" strokeWidth={14} strokeLinecap="round" />
        <path d={`M 40 -230 L ${180 + d * 40} ${-40 + d * 70}`} stroke="#6b5030" strokeWidth={14} strokeLinecap="round" />
        <path d="M -150 -210 Q 20 -300 170 -230 Q 190 -180 40 -170 Q -40 -160 -150 -210 Z" fill="#e6e2d6" />
        {/* Manu under the sagging corner. */}
        <g transform={`translate(150 ${lerp(40, 120, k)})`}>
          <path d="M -50 80 Q -60 -80 0 -120 Q 50 -80 40 80 Z" fill="#d9d3c4" />
          <ellipse cx={0} cy={-160} rx={36} ry={40} fill="#6a4a38" />
          <path d={`M -10 ${lerp(70, 110, k)} l ${lerp(8, 28, k)} ${lerp(36, 8, k)}`} stroke="#d9d3c4" strokeWidth={16} strokeLinecap="round" />
        </g>
      </g>
      {/* The boy he was, crossing out of the fog to the side. */}
      {p > 0 && p < 1 && (
        <g transform={`translate(${lerp(-180, 1240, p)} 1360) scale(0.55)`} opacity={p < 0.08 ? p / 0.08 : p > 0.88 ? (1 - p) / 0.12 : 1}>
          <path d="M -40 40 Q -50 -160 0 -200 Q 46 -160 36 40 Z" fill="#f2efe6" />
          <ellipse cx={0} cy={-240} rx={40} ry={46} fill="#6a4a38" />
          <path d="M -16 -200 Q -8 -186 0 -198" stroke="#2a0c0a" strokeWidth={3} fill="none" />
        </g>
      )}
      <Ash t={t} n={36} opacity={0.35} />
    </g>
  );
};

// The register at the ghat: column "पुत्र (कंधा)", मनु मिश्रा, the red line fading. clear 0..1.
export const RegisterKandha: React.FC<{ t: number; clear: number }> = ({ t, clear }) => {
  const c = ease(clear);
  const fl = 0.8 + 0.2 * noise2D('rk', t * 5, 0);
  return (
    <Zoom z={1.08} cx={540} cy={980}>
      <rect width={1080} height={1920} fill="#0b0907" />
      <Glow id="rkg" cx={160} cy={1500} r={800} opacity={0.28 * fl} />
      <g transform="rotate(-3 540 1000)">
        <path d="M 120 460 L 980 440 L 1000 1500 L 100 1520 Z" fill="#d7c7a0" />
        <path d="M 540 450 L 548 1510" stroke="#8a7a58" strokeWidth={5} />
        <text x={300} y={560} textAnchor="middle" fontFamily={FONT.pen} fontWeight={700} fontSize={52} fill="#2a1a0e">मृतक</text>
        <text x={760} y={552} textAnchor="middle" fontFamily={FONT.pen} fontWeight={700} fontSize={48} fill="#2a1a0e">पुत्र (कंधा)</text>
        {Array.from({ length: 12 }).map((_, r) => (
          <path key={r} d={`M 150 ${660 + r * 64} L 940 ${650 + r * 64}`} stroke="#9a8a66" strokeWidth={2} />
        ))}
        <text x={170} y={1004} fontFamily={FONT.pen} fontWeight={700} fontSize={54} fill="#1a120b">अरविंद मिश्रा</text>
        <text x={590} y={1004} fontFamily={FONT.pen} fontWeight={700} fontSize={54} fill="#1a120b">मनु मिश्रा</text>
        <path d="M 580 986 L 930 978" stroke="#c0141c" strokeWidth={10} strokeLinecap="round" opacity={0.85 * (1 - c)} />
      </g>
      <rect width={1080} height={1920} fill="#000" opacity={0.2} />
    </Zoom>
  );
};

// Dawn lane, still dark blue: the bier ahead on four shoulders, Maa and Chutki walking behind it.
export const LaneFamily: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const d = lerp(0.42, 0.62, ease(p));
  const s = scaleAt(d);
  return (
    <g>
      <Lane t={t} id="lf" pal={DAWN} night shops={false} />
      <FogBank t={t} y={1100} id="lff" opacity={0.4} spread={180} color="#8a96aa" />
      <g transform={`translate(520 ${GROUND(d)}) scale(${s})`}>
        <g transform="translate(-180 -40) scale(0.7)"><Bearer id="lf1" lift={0} light={0.4} /></g>
        <g transform="translate(160 -40) scale(0.7)"><Bearer id="lf2" lift={0} light={0.4} /></g>
        <path d="M -200 -460 L 180 -500" stroke="#6b5030" strokeWidth={14} />
        <path d="M -180 -450 Q 0 -560 170 -470 Z" fill="#e6e2d6" />
      </g>
      {/* Behind the bier, closer to us: Maa, and Chutki holding her hand. Both breathe. */}
      <g transform="translate(620 1760) scale(0.85)">
        <path d="M -70 20 Q -80 -280 -10 -380 Q 50 -400 80 -300 Q 100 -80 70 20 Z" fill={SAREE} />
        <ellipse cx={20} cy={-430} rx={40} ry={46} fill="#8a6a56" />
        <path d="M -24 -440 Q 20 -490 64 -440 Q 36 -460 20 -458 Q 4 -460 -24 -440 Z" fill={SAREE} />
        <Breath t={t} x={30} y={-390} s={0.4} every={3.1} seed={0.5} />
      </g>
      <g transform="translate(430 1840) scale(0.5)">
        <Kid t={t} light={0.5} />
        <Breath t={t} x={0} y={-340} s={0.6} every={2.4} seed={1.1} />
      </g>
      <Ash t={t} n={26} color="#c8ccd4" opacity={0.28} speed={0.45} />
    </g>
  );
};

// The threshold at dawn: Maa's hands set the last bit of thread on the stone. Three breaths. Amma's window is shut.
export const DehleezThread: React.FC<{ t: number; down: number }> = ({ t, down }) => {
  const q = ease(down);
  return (
    <g>
      <rect width={1080} height={1920} fill="#1a2230" />
      <rect y={900} width={1080} height={1020} fill="#14181e" />
      {/* The closed window, upstairs. */}
      <rect x={360} y={180} width={360} height={280} fill="#12161c" stroke="#2a241c" strokeWidth={16} />
      <rect x={376} y={196} width={156} height={248} fill="#2a1c12" />
      <rect x={548} y={196} width={156} height={248} fill="#24180f" />
      {[0, 1, 2].map((k) => <rect key={k} x={390} y={230 + k * 70} width={128} height={48} fill="#1a120c" />)}
      {/* Stone threshold. */}
      <rect y={1280} width={1080} height={70} fill="#5a574f" />
      <rect y={1280} width={1080} height={10} fill="#8a857c" opacity={0.45} />
      {/* Her hands lowering the thread. */}
      <g transform={`translate(540 ${lerp(980, 1240, q)})`}>
        <Hand x={-80} y={0} rot={70} s={1.3} skin="#9a7a62" sleeve={SAREE} />
        <Hand x={80} y={10} rot={-70} s={1.3} skin="#9a7a62" sleeve={SAREE} />
        <path d={`M -30 ${lerp(-20, 40, q)} Q 0 ${lerp(0, 56, q)} 36 ${lerp(-16, 44, q)}`} stroke="#f2efe6" strokeWidth={4} fill="none" />
      </g>
      {q > 0.85 && <path d="M 500 1310 Q 540 1324 586 1308" stroke="#f4f1ea" strokeWidth={4} fill="none" />}
      {/* Three breaths on the step. Papa is not among them. */}
      <Breath t={t} x={260} y={1500} s={0.9} every={3.0} seed={0.2} />
      <Breath t={t} x={540} y={1560} s={1} every={2.7} seed={0.8} />
      <Breath t={t} x={800} y={1520} s={0.7} every={2.4} seed={1.4} />
      <rect width={1080} height={1920} fill="#0a1424" opacity={0.28} />
    </g>
  );
};

// "Aapka ghar": an ordinary dark bedroom, phone light, the sleeper's feet already toward the door.
// reach / stop move a hand. The sleeper does not breathe. The hand's owner does.
export const PhoneRoom: React.FC<{ t: number; reach: number; stop: number }> = ({ t, reach, stop }) => {
  const q = ease(reach) * (1 - 0.55 * ease(stop));
  const glow = 0.75 + 0.25 * noise2D('phn', t * 3, 0);
  return (
    <g>
      <rect width={1080} height={1920} fill="#0c0e0d" />
      <rect y={1460} width={1080} height={460} fill="#090b0a" />
      <rect x={860} y={520} width={200} height={820} fill="#2a261e" />
      <rect x={860} y={1332} width={200} height={6} fill="#f2e2b0" opacity={0.35 * glow} />
      {/* The phone, face-down light on the floor. */}
      <rect x={150} y={1560} width={150} height={240} rx={16} fill="#10140f" stroke="#1c2418" strokeWidth={6} transform="rotate(-8 225 1680)" />
      <rect x={168} y={1588} width={116} height={180} rx={6} fill="#c8d4b0" opacity={0.55 * glow} transform="rotate(-8 225 1680)" />
      <Glow id="phg" cx={240} cy={1680} r={520} opacity={0.22 * glow} color="#d5ddc0" />
      {/* Cot: head left, feet already toward the door. No breath from the sleeper. */}
      <g transform="translate(520 1240)">
        <rect x={-360} y={-20} width={740} height={26} rx={6} fill="#3a3024" />
        <path d="M -300 0 Q -280 -70 -160 -74 Q 80 -80 250 -50 Q 320 -40 330 0 Z" fill="#3a403c" />
        <ellipse cx={-280} cy={-50} rx={48} ry={36} fill="#4a4038" />
        <ellipse cx={300} cy={-16} rx={22} ry={12} fill="#5a4a40" />
        <ellipse cx={300} cy={14} rx={22} ry={12} fill="#5a4a40" />
      </g>
      <Hand x={lerp(300, 620, q)} y={lerp(1900, 1280, q)} rot={-36} s={1.25} skin="#a07858" sleeve="#1c201c" />
      <Breath t={t} x={280} y={1780} s={1.05} every={3.0} seed={0.3} />
      <rect width={1080} height={1920} fill="#000" opacity={0.22} />
    </g>
  );
};

// The light under a shut door, broken by three still pairs of bare feet. They do not move.
export const DoorPairs: React.FC<{ t: number }> = ({ t }) => (
  <Zoom z={1.42} cx={540} cy={1520}>
    <BanarasDoor t={t} under={0.85} crack={0.2} pairs={3} pairsOp={1} />
    <rect width={1080} height={900} fill="#05060a" />
  </Zoom>
);

// Frame 0 and the loop: the kalash name, and the crown of Manu's shaved head in front of her.
export const Frame0: React.FC<{ t: number; p?: number }> = ({ t, p = 0 }) => (
  <g>
    <KalashName t={t} p={p} />
    <ellipse cx={540} cy={1760} rx={240} ry={150} fill="#5a4034" />
    <ellipse cx={500} cy={1688} rx={130} ry={46} fill="#8a6a54" opacity={0.35} />
    <ellipse cx={540} cy={1760} rx={240} ry={150} fill="#2a2018" opacity={0.35} />
  </g>
);
