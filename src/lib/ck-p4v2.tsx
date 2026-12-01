// Story 6 (चौथा कंधा) Part 4 v2 shots (story6/scriptStory/part04-script.md). New looks only; the Part 4 v1 shots in
// ck-p4.tsx are reused or wrapped here and never edited (Part 5 v1 imports MaaDoor and PapaChange from there).
//   HookRoomNV   the hook's "your room tonight": the night-vision room from high up, dimmed to dark greens only, REC.
//   FootageDim   Part 4's FootageRoom (Part 3's same night) held darker; the three faces at the crack become half-caught,
//                tearing IR smudges; Maa's quilt turns over (karvat).
//   IRBlack      the night-vision picture gone: black, "IR …" blinking, the camera overlay.
//   LensLow      Chutki under the niche, face tilted up into the lens (high angle), sobbing: mid/dark greens, a vignette,
//                only small glints in the eyes (luma held low).
//   PhoneBlack   the video ends: the black glass; Manu's faint reflection; behind his right shoulder Chutki's face rises.
//   FingerCount  Chutki's small hand at the dark doorway, fingers opening one by one (n of 5; the thumb stays folded).
//   WatchCot     night: Manu on the floor by Chutki's cot, keeping watch; ash sifting from the ceiling onto her quilt.
//   AshOnCap     on the roof, close behind his woollen cap: ash flakes settle on it; he tips his head back.
//   PapaAbove    from below: the stair-house ledge against the moon, Papa crouched on it, backlit, only the grey eyes and
//                the ash on his lips lit; a fistful of ash held down; no shadow anywhere. empty: the ledge bare.
//   TorchRoom    the dark room by phone torch: the beam finds a thin white thread from under Chutki's quilt to the door.
//   TiedToes     close in the torch beam: her feet toward the door, both big toes tied with white thread; sweep moves
//                the beam to the foot of the cot (truly empty); face shows a slice of a face there (≤ 0.6 s).
//   HalfDark     the phone picked up: its beam on the floor, the edge of a stooped dark shape (no face); the thread snaps.
//   HoldChutki   Amma's room: Chutki asleep on Manu's shoulder, the broken thread at her toes; eyes open on the door;
//                hide turns her face into his shoulder.
//   DarkDoorway  the doorway of Amma's room, the black stairwell; fig shows a blurred man's figure (not a shadow).
import React from 'react';
import { noise2D } from '@remotion/noise';
import { random } from 'remotion';
import { FogBank, Lantern } from './ut';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';
import { Ash } from './ck-t';
import { Breath } from './ck-p1';
import { FootageRoom } from './ck-p4';
import { FootageUI } from './footage';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => { const q = clamp01(p); return q * q * (3 - 2 * q); };
const NV = { bg: '#020a04', dark: '#05160a', mid: '#0f3416', soft: '#1f5a26', light: '#4e9a52', hi: '#c4f7bd' };

// ---------- The night video ----------

export const HookRoomNV: React.FC<{ t: number; frame: number; push: number }> = ({ t, frame, push }) => (
  <Zoom z={1 + ease(push) * 0.08} cx={540} cy={960}>
    <FootageRoom t={t} id="hkr" frame={frame} eyes={0} rise={0} turn={0} door={0} faces={0} approach={0} ui={false} />
    <rect width={1080} height={1920} fill="#000" opacity={0.55} />
    <FootageUI t={t} t0={0} clock={[2, 46, 51]} cam="PHONE" date="19-01-2026" frame={frame} label="NIGHT MODE" />
  </Zoom>
);

export const FootageDim: React.FC<{
  t: number; frame: number; eyes: number; rise: number; turn: number; door: number; faces: number; approach: number; karvat?: number; t0: number;
}> = ({ t, frame, eyes, rise, turn, door, faces, approach, karvat = 0, t0 }) => {
  const k = ease(karvat);
  return (
    <g>
      <FootageRoom t={t} id="fd" frame={frame} eyes={eyes} rise={rise} turn={turn} door={door} faces={faces} approach={approach} ui={false} />
      {/* The faces at the crack: half-caught, torn by IR noise bars. */}
      {faces > 0 && Array.from({ length: 7 }).map((_, i) => {
        const y = 1010 + i * 72 + (random(`fdy${frame}${i}`) - 0.5) * 30;
        return <rect key={i} x={985} y={y} width={95} height={18 + random(`fdh${frame}${i}`) * 26} fill={NV.bg} opacity={0.55 + 0.4 * random(`fdo${frame}${i}`)} transform={`translate(${(random(`fdx${frame}${i}`) - 0.5) * 22} 0)`} />;
      })}
      {/* Maa turns over under the quilt (the egg): her dark head moves away. */}
      {karvat > 0 && (
        <g>
          <ellipse cx={190} cy={980} rx={58} ry={48} fill={NV.dark} />
          <path d={`M 140 ${1010 - k * 20} Q ${200 + k * 40} ${930 - k * 30} ${300} ${990}`} stroke={NV.mid} strokeWidth={44} strokeLinecap="round" fill="none" />
          <ellipse cx={190 + k * 26} cy={978 - k * 6} rx={50} ry={42} fill="#0a2410" transform={`rotate(${k * 40} ${190 + k * 26} ${978})`} />
        </g>
      )}
      <rect width={1080} height={1920} fill="#000" opacity={0.36} />
      <FootageUI t={t} t0={t0} clock={[2, 47, 13]} cam="PHONE" date="19-01-2026" frame={frame} label="NIGHT MODE" />
    </g>
  );
};

export const IRBlack: React.FC<{ t: number; frame: number; t0: number }> = ({ t, frame, t0 }) => (
  <g>
    <rect width={1080} height={1920} fill="#010302" />
    {Array.from({ length: 26 }).map((_, i) => (
      <rect key={i} x={random(`irx${frame}${i}`) * 1080} y={random(`iry${frame}${i}`) * 1920} width={2 + random(`irw${i}`) * 3} height={2} fill={NV.soft} opacity={0.35} />
    ))}
    <text x={540} y={980} textAnchor="middle" fontFamily="Consolas, monospace" fontSize={44} fill={NV.light} opacity={Math.floor(t * 3) % 2 ? 0.55 : 0.15}>IR …</text>
    <FootageUI t={t} t0={t0} clock={[2, 47, 13]} cam="PHONE" date="19-01-2026" frame={frame} label="NIGHT MODE" />
  </g>
);

// High angle: the top of her head big at the top of frame, the face tipped up toward us below it.
export const LensLow: React.FC<{ t: number; frame: number; talk: number; z: number; t0: number }> = ({ t, frame, talk, z, t0 }) => {
  const sob = Math.abs(noise2D('lls', t * 6, 0));
  const mo = talk * (0.35 + 0.65 * Math.abs(noise2D('llm', t * 8, 0)));
  const shake = (noise2D('llk', t * 14, 0)) * 4 * talk;
  return (
    <g>
      <Zoom z={z} cx={540} cy={1000}>
        <rect width={1080} height={1920} fill={NV.bg} />
        {/* The floor far below her, and her shoulders. */}
        <ellipse cx={540} cy={1680} rx={420} ry={260} fill={NV.dark} />
        <g transform={`translate(${shake} ${sob * 6 * talk})`}>
          {/* Face, foreshortened (seen from above). */}
          <ellipse cx={540} cy={1060} rx={270} ry={300} fill={NV.mid} />
          <ellipse cx={540} cy={1110} rx={230} ry={230} fill={NV.soft} opacity={0.45} />
          {/* Hair: the crown and parting, big at the top. */}
          <path d="M 240 1000 Q 230 560 540 540 Q 850 560 840 1000 Q 760 820 540 806 Q 320 820 240 1000 Z" fill={NV.dark} />
          <path d="M 540 548 L 540 800" stroke={NV.bg} strokeWidth={10} />
          {[-1, 1].map((sd) => (
            <path key={`b${sd}`} d={`M ${540 + sd * 250} 960 Q ${540 + sd * 300} 1240 ${540 + sd * 280} 1500`} stroke={NV.dark} strokeWidth={70} strokeLinecap="round" fill="none" />
          ))}
          {/* Eyes looking up into the lens: dark, a small IR glint each, wet. */}
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <ellipse cx={540 + sd * 100} cy={1000} rx={58} ry={36} fill={NV.bg} />
              <circle cx={540 + sd * 100} cy={996} r={9} fill={NV.hi} opacity={0.85} />
              <path d={`M ${540 + sd * 100 - 30} 1036 Q ${540 + sd * 110} 1090 ${540 + sd * 104} ${1150 + sob * 30}`} stroke={NV.soft} strokeWidth={6} fill="none" opacity={0.8} />
            </g>
          ))}
          <path d="M 520 1080 Q 540 1110 560 1080" stroke={NV.dark} strokeWidth={9} fill="none" />
          <ellipse cx={540} cy={1200} rx={52} ry={8 + mo * 32} fill={NV.bg} />
        </g>
      </Zoom>
      <defs>
        <radialGradient id="llvig" cx="50%" cy="52%" r="62%">
          <stop offset="45%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.9} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#llvig)" />
      {Array.from({ length: 30 }).map((_, i) => (
        <rect key={i} x={random(`llx${frame}${i}`) * 1080} y={random(`lly${frame}${i}`) * 1920} width={2 + random(`llw${i}`) * 3} height={2} fill={NV.soft} opacity={0.3} />
      ))}
      <FootageUI t={t} t0={t0} clock={[2, 47, 13]} cam="PHONE" date="19-01-2026" frame={frame} label="NIGHT MODE" />
    </g>
  );
};

// ---------- The black screen ----------

export const PhoneBlack: React.FC<{ t: number; appear: number }> = ({ t, appear }) => {
  const a = ease(appear);
  return (
    <g>
      <rect width={1080} height={1920} fill="#030406" />
      {/* The door crack's blue line, reflected at the right edge. */}
      <rect x={960} y={300} width={6} height={1300} fill="#5a7aa6" opacity={0.35} />
      <Glow id="pbl" cx={960} cy={900} r={420} opacity={0.08} color="#7f9ac8" />
      {/* Manu's own face in the glass: the cap, a cheek, an eye, all faint. */}
      <g opacity={0.5}>
        <ellipse cx={520} cy={1020} rx={230} ry={270} fill="#0d1016" />
        <path d="M 290 960 Q 300 720 520 700 Q 740 720 750 960 Q 520 900 290 960 Z" fill="#141a26" />
        <path d="M 700 880 Q 760 1000 720 1180" stroke="#2a3446" strokeWidth={8} fill="none" opacity={0.7} />
        {[-1, 1].map((sd) => <ellipse key={sd} cx={520 + sd * 80} cy={1030} rx={26} ry={10} fill="#1e2532" />)}
        <path d="M 260 1920 Q 300 1360 520 1300 Q 760 1340 840 1520 L 1000 1920 Z" fill="#0b0e14" />
      </g>
      {/* Behind his right shoulder: a small pale face rising, a step up, close. */}
      <g opacity={a * 0.55} transform={`translate(0 ${lerp(30, 0, a)})`}>
        <ellipse cx={830} cy={760} rx={84} ry={98} fill="#2a2a30" />
        <path d="M 744 740 Q 748 640 830 632 Q 912 640 916 740 Q 870 690 830 688 Q 790 690 744 740 Z" fill="#0c0c10" />
        {[-1, 1].map((sd) => <ellipse key={sd} cx={830 + sd * 30} cy={768} rx={12} ry={6} fill="#5a5a62" />)}
        <path d="M 812 820 Q 830 826 848 820" stroke="#18181c" strokeWidth={4} fill="none" />
      </g>
      {/* His breath fogging the glass. */}
      <Breath t={t} x={540} y={1240} s={1.2} every={2.6} seed={0.6} />
      <rect x={20} y={20} width={1040} height={1880} rx={60} fill="none" stroke="#0e1014" strokeWidth={30} />
    </g>
  );
};

// ---------- Her count ----------

export const FingerCount: React.FC<{ t: number; n: number }> = ({ t, n }) => {
  const skin = '#5e4234';
  return (
    <Zoom z={1.05} cx={540} cy={1000}>
      <rect width={1080} height={1920} fill="#05070c" />
      {/* The doorway behind her: black, the blue dawn at its edge. */}
      <rect x={180} y={200} width={720} height={1720} fill="#020304" />
      <rect x={890} y={200} width={14} height={1720} fill="#3a4e70" opacity={0.6} />
      <Glow id="fcg" cx={900} cy={900} r={520} opacity={0.12} color="#9fb4d6" />
      {/* Her small hand, palm toward us. */}
      <g transform="translate(540 1180)">
        <path d="M -150 120 Q -170 -40 -120 -110 L 120 -110 Q 170 -40 150 120 Q 120 260 0 270 Q -120 260 -150 120 Z" fill={skin} />
        {/* Thumb folded across the palm. */}
        <path d="M -150 60 Q -60 20 30 50" stroke="#4e3428" strokeWidth={56} strokeLinecap="round" fill="none" />
        {[0, 1, 2, 3].map((k) => {
          const up = ease(clamp01(n - k)), x = -96 + k * 64, len = k === 0 || k === 3 ? 190 : 230;
          return (
            <g key={k} transform={`translate(${x} -100) rotate(${lerp(170, 0, up)})`}>
              <rect x={-26} y={-len} width={52} height={len} rx={26} fill={skin} />
              <ellipse cx={0} cy={-len + 26} rx={16} ry={12} fill="#7a5a48" opacity={0.6} />
            </g>
          );
        })}
      </g>
      <path d="M 300 1920 Q 400 1500 470 1360 L 610 1360 Q 680 1500 780 1920 Z" fill="#3e1420" />
      <Breath t={t} x={540} y={760} s={0.7} every={3.0} seed={1.7} />
      <rect width={1080} height={1920} fill="#0a1424" opacity={0.25} />
    </Zoom>
  );
};

// ---------- The night: watch, roof ----------

export const WatchCot: React.FC<{ t: number; look: number; ash: number; z?: number }> = ({ t, look, ash, z = 1 }) => {
  const lk = ease(look);
  return (
    <Zoom z={z} cx={540} cy={1100}>
      <rect width={1080} height={1920} fill="#0a0b10" />
      <rect y={1380} width={1080} height={540} fill="#08070a" />
      {/* Ceiling beams, a crack above the cot. */}
      <rect width={1080} height={240} fill="#06060a" />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-20} y={150 + k * 28} width={1120} height={14} fill="#120f0c" />)}
      <path d="M 560 250 l 30 -10 l 20 14 l 40 -6" stroke="#020203" strokeWidth={6} fill="none" />
      {/* Ash sifting from the crack onto the quilt. */}
      {ash > 0 && Array.from({ length: 34 }).map((_, i) => {
        const ph = (t * 0.55 + i / 34) % 1, y = lerp(250, 1210, ph), x = 600 + Math.sin(ph * 6 + i) * 18 + (i % 5) * 6;
        return <circle key={i} cx={x} cy={y} r={2.6 + (i % 3)} fill="#a8a49c" opacity={ash * 0.6 * (1 - ph * 0.3)} />;
      })}
      <Glow id="wca" cx={610} cy={700} r={140} opacity={0.06 * ash} color="#c8c4bc" />
      {/* The door (right), light under it. */}
      <rect x={930} y={520} width={150} height={870} fill="#1e3240" />
      <rect x={942} y={1382} width={140} height={8} fill="#ffd58a" opacity={0.45} />
      {/* Papa's corner, dark. */}
      <rect x={0} y={760} width={220} height={600} fill="#040406" />
      <Lantern x={130} y={1360} s={0.5} t={t} id="wcl" lit={0.45} glow={0.45} />
      {/* Chutki's cot, her quilt, head on the pillow left, feet toward the wall (away from the door). */}
      <g transform="translate(560 1280)">
        <rect x={-330} y={-14} width={660} height={34} rx={6} fill="#3a2614" />
        {[-1, 1].map((sd) => <rect key={sd} x={sd * 310 - 14} y={-6} width={28} height={140} fill="#2a1c10" />)}
        <path d="M -300 -16 Q -280 -96 -120 -96 Q 120 -92 250 -70 Q 300 -50 300 -16 Z" fill="#4a3236" />
        <ellipse cx={-250} cy={-78} rx={46} ry={36} fill="#0f0c0a" />
        <ellipse cx={-232} cy={-70} rx={28} ry={24} fill="#5e4234" />
        {/* The fine ash already lying grey on the quilt. */}
        <ellipse cx={40} cy={-86} rx={70 * ash} ry={8 * ash} fill="#8a8680" opacity={0.5} />
        <Breath t={t} x={-200} y={-86} s={0.5} every={2.8} seed={0.3} dir={-1} />
      </g>
      {/* Manu on the floor by the cot, back to us, cap; his head tips back to look up at the ceiling. */}
      <g transform="translate(330 1700)">
        <path d="M -230 260 Q -220 40 -40 10 Q 140 0 220 120 L 260 260 Z" fill="#0d1017" />
        <g transform={`rotate(${-lk * 18}) translate(0 ${-lk * 30})`}>
          <ellipse cx={0} cy={-60} rx={120} ry={110} fill="#0e1118" />
          <path d="M -122 -60 Q -118 -200 0 -206 Q 118 -200 122 -60 Q 0 -90 -122 -60 Z" fill="#232836" />
        </g>
        <Breath t={t} x={60} y={-140 - lk * 60} s={0.8} every={3.0} seed={0.8} />
      </g>
      <rect width={1080} height={1920} fill="#0a1424" opacity={0.18} />
    </Zoom>
  );
};

export const AshOnCap: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const up = ease(clamp01((p - 0.6) / 0.4));
  return (
    <g>
      <defs>
        <linearGradient id="aocs" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#02040a" />
          <stop offset="100%" stopColor="#0e1626" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#aocs)" />
      <Glow id="aocm" cx={820} cy={260} r={300} opacity={0.18} color="#c8d4ec" />
      {/* Flakes falling from above, settling. */}
      {Array.from({ length: 40 }).map((_, i) => {
        const ph = (t * 0.25 + i / 40) % 1, x = (i * 97) % 1080 + Math.sin(ph * 4 + i) * 30;
        return <ellipse key={i} cx={x} cy={lerp(-40, 1960, ph)} rx={4 + (i % 3) * 2} ry={3} fill="#b9b4aa" opacity={0.55 * clamp01(p * 2)} />;
      })}
      {/* His head from behind, the woollen cap, a shoulder; ash lying on the cap. */}
      <g transform={`translate(540 ${1380 + up * 60}) rotate(${up * 6})`}>
        <path d="M -460 600 Q -420 200 -160 140 Q 0 120 160 140 Q 420 200 460 600 Z" fill="#0b0d13" />
        <ellipse cx={0} cy={-40} rx={240} ry={230} fill="#0e1118" transform={`scale(1 ${1 - up * 0.25})`} />
        <path d="M -244 -40 Q -236 -330 0 -342 Q 236 -330 244 -40 Q 0 -100 -244 -40 Z" fill="#232836" transform={`scale(1 ${1 - up * 0.25})`} />
        {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={-160 + ((i * 47) % 320)} cy={-250 + ((i * 31) % 120) - up * 30} rx={7} ry={4} fill="#a8a49c" opacity={0.7 * clamp01(p * 1.5 - i * 0.05)} />)}
        <Breath t={t} x={0} y={-320} s={1} every={2.4} seed={1.1} />
      </g>
      <Ash t={t} n={30} opacity={0.3} speed={0.5} />
    </g>
  );
};

// Papa on the stair-house ledge above, seen from below against the moon: a black shape; only the eyes and the ash on
// the lips catch light. No shadow is drawn anywhere. talk/laugh move the mouth; puff blows ash from it (no breath).
export const PapaAbove: React.FC<{ t: number; talk: number; laugh: number; puff: number; empty?: number; z?: number }> = ({ t, talk, laugh, puff, empty = 0, z = 1 }) => {
  const mo = Math.max(talk, laugh) * (0.3 + 0.7 * Math.abs(noise2D('pam', t * 7, 0)));
  const shown = 1 - ease(empty);
  return (
    <Zoom z={z} cx={540} cy={880}>
      <defs>
        <linearGradient id="pask" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#03050c" />
          <stop offset="100%" stopColor="#141c2e" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#pask)" />
      {/* The moon right behind him, smoke across it. */}
      <Glow id="pamg" cx={560} cy={560} r={360} opacity={0.34} color="#c8d4ec" />
      <circle cx={560} cy={560} r={120} fill="#c9d0de" opacity={0.7} />
      {Array.from({ length: 5 }).map((_, i) => {
        const ph = (t * 0.04 + i / 5) % 1;
        return <ellipse key={i} cx={300 + ph * 600} cy={520 + Math.sin(i) * 80} rx={180} ry={50} fill="#1a1c24" opacity={0.45 * (1 - Math.abs(ph - 0.5) * 2)} />;
      })}
      {/* The stair-house wall rising up from below to its ledge. */}
      <polygon points="120,1920 220,860 860,860 960,1920" fill="#0b0c11" />
      <rect x={200} y={830} width={680} height={44} fill="#16181e" />
      {/* Papa crouched on the ledge: a black shape against the moon. */}
      <g opacity={shown}>
        <path d="M 400 846 Q 380 700 430 600 Q 540 540 650 600 Q 700 700 680 846 Z" fill="#030407" />
        <ellipse cx={540} cy={560} rx={86} ry={96} fill="#040508" />
        {/* The moon's rim on his head and shoulders. */}
        <path d="M 454 520 Q 540 448 626 520" stroke="#8a93a6" strokeWidth={5} fill="none" opacity={0.6} />
        {/* Grey, unblinking eyes. */}
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <ellipse cx={540 + sd * 32} cy={572} rx={14} ry={8} fill="#a8acb4" />
            <circle cx={540 + sd * 32} cy={572} r={4.5} fill="#3a3c42" />
          </g>
        ))}
        {/* Ash on the lips and chin. */}
        <ellipse cx={540} cy={622} rx={34} ry={8 + mo * 10} fill="#8a8680" opacity={0.85} />
        <ellipse cx={540} cy={622} rx={18} ry={2 + mo * 8} fill="#0a0a0c" />
        {/* The arm down, a fist full of ash held toward him. */}
        <path d="M 640 700 Q 700 800 690 940" stroke="#030407" strokeWidth={46} strokeLinecap="round" fill="none" />
        <circle cx={690} cy={960} r={30} fill="#050608" />
        <ellipse cx={690} cy={980} rx={26} ry={12} fill="#8a8680" opacity={0.75} />
        {Array.from({ length: 8 }).map((_, k) => <circle key={k} cx={690 + (k - 4) * 6} cy={1000 + ((t * 140 + k * 23) % 220)} r={3} fill="#9a968e" opacity={0.6} />)}
        {/* Ash puffed out of his mouth instead of breath. */}
        {puff > 0 && Array.from({ length: 10 }).map((_, k) => {
          const ph = ((t * 1.2 + k / 10) % 1);
          return <circle key={`p${k}`} cx={540 + (k - 5) * 6 + ph * 40} cy={630 - ph * 60} r={4 + ph * 10} fill="#8a8680" opacity={puff * (1 - ph) * 0.5} />;
        })}
      </g>
      <Ash t={t} n={50} opacity={0.4} speed={0.6} />
    </Zoom>
  );
};

// ---------- The torch ----------

const Beam: React.FC<{ tx: number; ty: number; r?: number; id: string; o?: number }> = ({ tx, ty, r = 170, id, o = 1 }) => (
  <g opacity={o}>
    <defs>
      <radialGradient id={`bm-${id}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#f2f4f8" stopOpacity={0.55} />
        <stop offset="70%" stopColor="#c8d0dc" stopOpacity={0.16} />
        <stop offset="100%" stopColor="#c8d0dc" stopOpacity={0} />
      </radialGradient>
    </defs>
    <polygon points={`500,1920 580,1920 ${tx + r * 0.6},${ty} ${tx - r * 0.6},${ty}`} fill="#c8d0dc" opacity={0.05} />
    <ellipse cx={tx} cy={ty} rx={r} ry={r * 0.62} fill={`url(#bm-${id})`} />
  </g>
);

// follow 0..1: the beam goes from the cot along the thread to the door gap, and back to her feet.
export const TorchRoom: React.FC<{ t: number; follow: number }> = ({ t, follow }) => {
  const f = clamp01(follow);
  const a = f < 0.6 ? ease(f / 0.6) : 1 - ease((f - 0.6) / 0.4);
  const tx = lerp(560, 990, a), ty = lerp(1330, 1500, a);
  return (
    <g>
      <rect width={1080} height={1920} fill="#030305" />
      {/* The door at the right: the warm line under it, the thread going into the gap. */}
      <rect x={930} y={600} width={150} height={900} fill="#0c1014" />
      <rect x={930} y={1494} width={150} height={7} fill="#ffcf7a" opacity={0.6} />
      {/* The cot (dark), the quilt, her feet end toward the door. */}
      <g transform="translate(450 1260)">
        <rect x={-330} y={-14} width={660} height={34} rx={6} fill="#1a120a" />
        <path d="M -300 -16 Q -280 -90 -120 -92 Q 120 -90 290 -66 Q 320 -46 320 -16 Z" fill="#1e1618" />
      </g>
      {/* The thread: from under the quilt's foot, across the floor, under the door. */}
      <path d={`M 770 1260 Q 820 1420 900 1480 L 1000 1497`} stroke="#e8e4da" strokeWidth={2.6} fill="none" opacity={0.25 + 0.6 * clamp01(1 - Math.abs(tx - 860) / 260)} />
      <Beam tx={tx} ty={ty} id="trm" />
      <Breath t={t} x={500} y={1800} s={1} every={2.5} seed={2.3} />
    </g>
  );
};

// Close on her feet in the beam. quilt 0..1 pulls the quilt off; sweep 0..1 moves the beam off the toes to the dark
// foot of the cot (empty) and back (sweep 2 = back on the toes); face 0..1: a slice of a face above the toes.
export const TiedToes: React.FC<{ t: number; quilt: number; sweep: number; face: number }> = ({ t, quilt, sweep, face }) => {
  const s = sweep <= 1 ? ease(sweep) : 1 - ease(sweep - 1);
  const bx = lerp(520, 860, s), by = lerp(1120, 900, s);
  const skin = '#6e4c3c';
  return (
    <g>
      <rect width={1080} height={1920} fill="#020203" />
      <Beam tx={bx} ty={by} r={300} id="ttb" />
      {/* Her feet, soles toward us, toes up; the thread round both big toes, running off to the right (the door). */}
      <g transform="translate(520 1180)">
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${sd * 90} 0)`}>
            <ellipse cx={0} cy={60} rx={70} ry={150} fill={skin} />
            {/* Toes along the top; the big toe on the inner side (toward the other foot), larger and lighter. */}
            {[0, 1, 2, 3, 4].map((k) => {
              const big = k === 0, x = -sd * (40 - k * 20), y = -88 + k * 7;
              return <ellipse key={k} cx={x} cy={y} rx={big ? 26 : 16} ry={big ? 32 : 20} fill={big ? '#9a7462' : '#86624f'} />;
            })}
          </g>
        ))}
        {/* The thread looped round the two big toes, then away. */}
        {/* The two big toes (inner side of each foot) bound together: white thread wound round both. */}
        {[0, 1, 2].map((k) => <path key={k} d={`M -64 ${-100 + k * 10} Q 0 ${-114 + k * 10} 64 ${-100 + k * 10}`} stroke="#f2efe6" strokeWidth={4} fill="none" />)}
        {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 50} cy={-88} rx={22} ry={20} fill="none" stroke="#f2efe6" strokeWidth={3.5} />)}
        <path d="M 64 -92 Q 260 -120 640 -60" stroke="#f2efe6" strokeWidth={3} fill="none" opacity={0.85} />
      </g>
      {/* The quilt, pulled back off the feet. */}
      <path d={`M -40 ${lerp(1500, 1980, ease(quilt))} Q 300 ${lerp(1420, 1900, ease(quilt))} 700 ${lerp(1480, 1960, ease(quilt))} L 1120 ${lerp(1520, 2000, ease(quilt))} L 1120 1960 L -40 1960 Z`} fill="#2a2024" />
      <path d="M -40 0 L 1120 0 L 1120 1960 L -40 1960 Z" fill="#000" opacity={0.3} />
      {/* The slice of a face above the toes: one grey eye, ash on the lips; the rest is dark. No shadow. */}
      {face > 0 && (
        <g opacity={face}>
          <defs><clipPath id="ttfc"><ellipse cx={bx} cy={by - 40} rx={240} ry={150} /></clipPath></defs>
          <g clipPath="url(#ttfc)">
            {/* Bent low over her toes: brow, one grey unblinking eye, the nose's edge, ash on the lips. */}
            <ellipse cx={560} cy={960} rx={140} ry={160} fill="#4a4640" />
            <path d="M 470 930 Q 520 905 570 922" stroke="#2a2622" strokeWidth={8} fill="none" />
            <ellipse cx={522} cy={955} rx={24} ry={12} fill="#b0b4bc" />
            <circle cx={522} cy={955} r={6} fill="#26282c" />
            <path d="M 585 950 Q 600 1010 585 1035" stroke="#2e2a26" strokeWidth={6} fill="none" />
            <ellipse cx={555} cy={1065} rx={46} ry={11} fill="#8a8680" />
            <rect x={600} y={760} width={400} height={420} fill="#030304" />
          </g>
        </g>
      )}
    </g>
  );
};

// The phone picked up: the beam on the boards, the edge of a stooped dark shape at the cot's foot (no face); snap 0..1
// pulls the thread tight in his fist until it breaks.
export const HalfDark: React.FC<{ t: number; snap: number }> = ({ t, snap }) => {
  const broke = snap >= 1;
  return (
    <g>
      <rect width={1080} height={1920} fill="#020203" />
      <Beam tx={420} ty={1560} r={260} id="hdb" o={0.9} />
      {/* The stooped shape, only an edge in the spill. */}
      <path d="M 640 1920 L 650 1180 Q 700 1000 820 980 Q 940 1000 980 1140 L 1000 1920 Z" fill="#050507" />
      <path d="M 652 1180 Q 700 1010 820 990" stroke="#2a2c32" strokeWidth={5} fill="none" opacity={0.6} />
      {/* His fist round the thread. */}
      <g transform="translate(360 1500)">
        <ellipse cx={0} cy={0} rx={70} ry={54} fill="#5a4232" />
        <path d={`M 60 0 Q ${200 + snap * 60} ${-20 - snap * 10} ${broke ? 320 : 600} ${broke ? -60 : -40}`} stroke="#f2efe6" strokeWidth={3} fill="none" />
        {broke && <path d="M -60 6 Q -120 40 -180 30" stroke="#f2efe6" strokeWidth={3} fill="none" opacity={0.8} />}
      </g>
    </g>
  );
};

// ---------- Amma's room ----------

export const HoldChutki: React.FC<{ t: number; eyes: number; hide: number }> = ({ t, eyes, hide }) => {
  const h = ease(hide), e = ease(eyes) * (1 - h);
  const skin = '#6e4c3c';
  return (
    <Zoom z={1.05} cx={540} cy={1000}>
      <rect width={1080} height={1920} fill="#14110d" />
      <Glow id="hcl" cx={300} cy={1700} r={900} opacity={0.32} color="#ffb05a" />
      {/* Chalk tallies on the wall behind. */}
      <g stroke="#d8d2c4" strokeWidth={3} opacity={0.18}>
        {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M ${(i * 113) % 1080} ${(i * 211) % 900 + 80} v 30 m 9 -30 v 30 m 9 -30 v 30 m 9 -30 v 30 m -40 24 l 46 -26`} />)}
      </g>
      {/* Manu's shoulder and chest (the dark sweater), his cap at the top left edge. */}
      <path d="M -60 1920 Q -40 1100 260 900 Q 520 760 720 860 Q 900 960 980 1920 Z" fill="#141924" />
      <path d="M -40 760 Q -20 520 200 500 Q 340 510 360 640 Q 200 610 -40 760 Z" fill="#232836" />
      {/* Chutki on his shoulder: her head, face toward us… or turned into his shoulder. */}
      <g transform={`translate(${560 - h * 60} 900) rotate(${-h * 30})`}>
        <ellipse cx={0} cy={0} rx={120} ry={136} fill={h > 0.5 ? '#100c0a' : skin} />
        <path d="M -124 -10 Q -120 -150 0 -158 Q 120 -150 124 -10 Q 60 -96 0 -98 Q -60 -96 -124 -10 Z" fill="#0f0c0a" />
        {h < 0.5 && [-1, 1].map((sd) => (
          <g key={sd}>
            <path d={`M ${sd * 44 - 22} 6 Q ${sd * 44} ${12 - e * 10} ${sd * 44 + 22} 6`} stroke="#1a100c" strokeWidth={5} fill="none" />
            {e > 0.3 && <ellipse cx={sd * 44 + 6} cy={4} rx={12} ry={8 * e} fill="#e8e2d8" />}
            {e > 0.3 && <circle cx={sd * 44 + 10} cy={4} r={5} fill="#120a08" />}
          </g>
        ))}
        {h < 0.5 && <path d="M -14 66 Q 0 72 14 66" stroke="#3a2420" strokeWidth={4} fill="none" />}
      </g>
      {/* Her frock and her bare feet dangling at the bottom; the broken thread at the big toes. */}
      <path d="M 520 1060 Q 600 1240 760 1300 Q 820 1340 800 1420 L 600 1420 Q 520 1300 470 1160 Z" fill="#4e1a28" />
      <g transform="translate(780 1520)">
        {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 34} cy={0} rx={26} ry={60} fill={skin} />)}
        <path d="M -40 -50 Q 0 -66 40 -50" stroke="#f2efe6" strokeWidth={3} fill="none" />
        <path d="M 40 -50 Q 70 -10 64 60 Q 60 110 80 150" stroke="#f2efe6" strokeWidth={2.5} fill="none" opacity={0.85} />
      </g>
      <Breath t={t} x={520} y={950} s={0.6} every={3.0} seed={2.6} dir={-1} />
      <Lantern x={180} y={1760} s={0.6} t={t} id="hcln" lit={0.7} glow={0.8} />
      <rect width={1080} height={1920} fill="#000" opacity={0.18} />
    </Zoom>
  );
};

export const DarkDoorway: React.FC<{ t: number; fig: number }> = ({ t, fig }) => (
  <g>
    <rect width={1080} height={1920} fill="#0d0b09" />
    <Glow id="ddl" cx={140} cy={1600} r={700} opacity={0.22} color="#ffb05a" />
    <rect x={260} y={320} width={560} height={1600} fill="#010101" />
    <rect x={230} y={300} width={40} height={1620} fill="#2a1c10" />
    <rect x={810} y={300} width={40} height={1620} fill="#2a1c10" />
    <rect x={230} y={280} width={620} height={44} fill="#2a1c10" />
    {/* A blurred man's figure in the black: a little less black than the dark, no breath. */}
    {fig > 0 && (
      <g opacity={fig * 0.5}>
        <ellipse cx={540} cy={760} rx={70} ry={86} fill="#14141a" />
        <path d="M 420 1920 Q 410 1100 460 900 Q 540 840 620 900 Q 670 1100 660 1920 Z" fill="#111116" />
      </g>
    )}
    <FogBank t={t} y={1700} id="ddf" opacity={0.08} spread={120} color="#3a3a44" />
  </g>
);
