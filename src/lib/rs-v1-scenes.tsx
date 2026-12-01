// Real Survival Video 1 — Rich Extended 16:9 Scene Modules for 20+ Min YouTube Narrative.
// Covers Dhaba omen, Jeep fog hairpin drive, Checkpost Cabin + 1999 Logbook + 2023 Micro-Cassette,
// Watch macro (01:42 / 02:14), Relay tower + Milestone #7 pebble return, Banj Nala bridge + tin shelter,
// Story-1 3-call counting dread, 12-ft muffler + glove trap, Shattered phone drag trail,
// Dawn police dogs panic + 11-ft bark gouges + Generator blackout cabin window siege.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { EyeShine, ForestFloor, MistBands, NearForeground, NightCanyonBg, PineTree, SoundPulse, TorchCone, TrekkerHero } from './rs-v1';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const ease = (p: number) => p * p * (3 - 2 * p);

// ---------- SCENE A: Chakrata Tea Dhaba / Foggy Jeep Hairpin / Devban Gate ----------
export const DhabaAndJeep16x9: React.FC<{
  t: number;
  mode: 'dhaba' | 'jeep' | 'arrival';
  prog: number;
  signReveal?: number;
  brakePanic?: number;
}> = ({ t, mode, prog: p, signReveal = 0, brakePanic = 0 }) => {
  const e = ease(clamp01(p));
  if (mode === 'dhaba') {
    const bulbPulse = 0.88 + Math.sin(t * 7.2) * 0.06;
    const steamDrift = (t * 28) % 90;
    return (
      <g>
        <defs>
          <radialGradient id="dhWarm" cx={1120} cy={380} r={620} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffae4a" stopOpacity={0.56 * bulbPulse} />
            <stop offset="55%" stopColor="#6a3a14" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#05070c" stopOpacity={0} />
          </radialGradient>
        </defs>
        <NightCanyonBg id="dhb" t={t} moonX={260} moonY={190} mistAlpha={0.68} darkness={0.18} />
        {[140, 340, 560].map((px, i) => (
          <PineTree key={i} x={px} y={880} h={600 + i * 40} fill="#04060b" sway={Math.sin(t * 1.1 + i) * 1.8} />
        ))}
        {/* Timber Tea Dhaba structure right side */}
        <path d="M 730 220 L 1780 185 L 1840 940 H 710 Z" fill="#0d0907" />
        <path d="M 690 235 L 1280 115 L 1880 205 L 1850 245 L 705 268 Z" fill="#181210" stroke="#2c211b" strokeWidth={4} />
        <rect x={780} y={280} width={960} height={360} fill="#140d09" />
        <rect x={780} y={280} width={960} height={360} fill="url(#dhWarm)" />
        {/* Weathered Yellow Forest Circular Nailed on Back Timber Wall */}
        <g transform="translate(1395 335) rotate(-2)">
          <rect width={205} height={240} rx={4} fill="#b89844" opacity={0.82} />
          <rect x={14} y={14} width={177} height={34} fill="#8a181f" />
          <text x={102} y={38} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={20} fill="#ffe9d6">वन विभाग चेतावनी</text>
          <text x={102} y={84} textAnchor="middle" fontFamily="Mukta" fontWeight={700} fontSize={18} fill="#1f1508">सायं 5 बजे के बाद</text>
          <text x={102} y={114} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={21} fill="#8a1414">बाँज नाला बंद</text>
          <line x1={24} y1={142} x2={178} y2={142} stroke="#443016" strokeWidth={2.5} opacity={0.6} />
          <line x1={24} y1={164} x2={155} y2={164} stroke="#443016" strokeWidth={2.5} opacity={0.5} />
          <circle cx={102} cy={205} r={22} fill="none" stroke="#991a1a" strokeWidth={4} opacity={0.65} />
        </g>
        {/* Kettle stove & steaming brass samovar + biscuit jar */}
        <rect x={770} y={625} width={990} height={36} fill="#2b1b12" stroke="#472d1f" strokeWidth={3} />
        {/* Glowing Ember Core beneath Tea Stove + Kettle Handle & Spout */}
        <ellipse cx={966} cy={622} rx={48} ry={8} fill="#ff6e24" opacity={0.45 * bulbPulse} />
        <rect x={920} y={555} width={92} height={70} rx={12} fill="#5c3b1c" />
        <circle cx={966} cy={552} r={22} fill="#7d5329" />
        {/* Brass chai cups on wooden counter */}
        {[1018, 1044].map((mx) => (
          <rect key={mx} x={mx} y={602} width={16} height={22} rx={3} fill="#9c7238" />
        ))}
        {[0, 1, 2].map((s) => (
          <path key={s} d={`M ${955 + s * 11} ${532 - ((steamDrift + s * 28) % 85)} Q ${945 + s * 14} ${495 - ((steamDrift + s * 28) % 85)} ${965 + s * 10} ${462 - ((steamDrift + s * 28) % 85)}`} stroke="#e2d9cb" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.28} />
        ))}
        {/* Yellow Biscuit Packet Jar & Old Brass Lantern Hanging */}
        <rect x={1220} y={540} width={58} height={85} rx={8} fill="#d49e2a" opacity={0.78} />
        <circle cx={1120} cy={285} r={14} fill="#ffd584" />
        <line x1={1120} y1={240} x2={1120} y2={275} stroke="#2a221c" strokeWidth={4} />
        {/* Bahadur Chacha articulated leaning elder behind wooden counter */}
        <g transform="translate(1100 626)">
          <path d="M -72 0 C -80 -105 -52 -168 0 -172 C 52 -168 80 -105 72 0 Z" fill="#17100b" />
          <path d={`M -34 -115 Q -72 -118 ${-92 + Math.sin(t * 1.8) * 6} -92`} stroke="#1b120c" strokeWidth={18} strokeLinecap="round" fill="none" />
          <ellipse cx={0} cy={-205} rx={36} ry={40} fill="#17100b" />
          <path d="M -38 -230 Q 0 -264 38 -230 Z" fill="#32261e" />
          <path d="M -34 -200 Q -26 -235 0 -238" stroke="#ffb860" strokeWidth={3} strokeOpacity={0.4 * bulbPulse} fill="none" />
        </g>
        {/* Hanging torn blue cloth scrap outside left eaves swaying faintly in drizzle */}
        <path d={`M 695 268 Q ${680 + Math.sin(t * 2.4) * 14} 335 ${695 + Math.sin(t * 2.4) * 20} 400 L 718 394 Q 704 335 714 268 Z`} fill="#245180" opacity={0.68} />
        {/* Aman & Raghav at counter shivering subtly in cold wet rain */}
        <rect y={860} width={1920} height={220} fill="#040508" />
        <TrekkerHero x={450} y={900} s={1.08} t={t} headTurn={0.45} rim="#d49558" shiver={0.35} />
        <TrekkerHero x={615} y={920} s={0.98} t={t} headTurn={0.35} rim="#729fd1" shiver={0.5} armRaise={Math.max(0, Math.sin(t * 0.9) * 0.35)} />
        {/* Subtle cold rain streaks outside */}
        {Array.from({ length: 34 }).map((_, i) => {
          const rx = (i * 173 + t * 180) % 760;
          const ry = (i * 97 + t * 880) % 920;
          return <line key={i} x1={rx} y1={ry} x2={rx - 14} y2={ry + 46} stroke="#8aa8cc" strokeWidth={1.6} opacity={0.26} />;
        })}
      </g>
    );
  }

  if (mode === 'jeep') {
    const wiperAng = Math.sin(t * 3.1) * 34;
    const br = ease(clamp01(brakePanic));
    const sr = ease(clamp01(signReveal));
    return (
      <g>
        <NightCanyonBg id="jfg" t={t} moonX={380} moonY={180} mistAlpha={0.78} darkness={0.22} />
        {/* Serpentine mountain tarmac road curving into abyss */}
        <path d="M 380 1080 L 790 660 L 1060 660 L 1540 1080 Z" fill="#090c14" />
        <path d="M 900 1080 L 920 660" stroke="#47556b" strokeWidth={8} strokeDasharray="36 28" opacity={0.45} />
        {/* Twin high-beam jeep headlights tearing through swirling fog */}
        <TorchCone id="jh1" t={t} ox={640} oy={820} angleDeg={-12} len={1180} spreadDeg={21} power={0.85} tint="#ffefc2" showLens={false} />
        <TorchCone id="jh2" t={t} ox={1280} oy={820} angleDeg={-168} len={1180} spreadDeg={21} power={0.8} tint="#ffefc2" showLens={false} />
        {[190, 370, 1520, 1740].map((px, i) => (
          <PineTree key={i} x={px} y={840} h={520 + (i % 2) * 110} fill="#04070e" sway={Math.sin(t * 1.9 + i) * 2.5} />
        ))}
        {/* Rusted Slashed Warning Board Caught in Headlight Beam on Right Gravel Shoulder */}
        {sr > 0.05 && (
          <g transform={`translate(${lerp(1560, 1270, sr)} 690) scale(${0.7 + sr * 0.42}) rotate(4)`} opacity={clamp01(sr * 1.4)}>
            <rect x={-10} y={0} width={20} height={240} fill="#1c222e" />
            <rect x={-165} y={-165} width={330} height={170} rx={10} fill="#8a6c1e" stroke="#221908" strokeWidth={6} />
            <text x={0} y={-110} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={30} fill="#140c02">⚠ सायं 5 बजे के बाद</text>
            <text x={0} y={-62} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={34} fill="#6e0e0e">बाँज नाला प्रवेश वर्जित</text>
            {/* 3 Metallic Claw Slashes tearing board paint */}
            <path d="M -110 -150 L 95 -12 M -72 -156 L 125 -18 M -34 -152 L 152 -24" stroke="#080a0e" strokeWidth={9} strokeLinecap="round" opacity={0.88} />
          </g>
        )}
        {/* False Brake Scare: Broken Hanging Pine Bough Whipping Across Windshield! */}
        {br > 0.05 && (
          <g opacity={Math.sin(br * Math.PI)} transform={`translate(960 ${lerp(-180, 410, br)}) scale(${0.8 + br * 0.4})`}>
            <path d="M -220 -260 Q -40 -60 -90 180 L -35 280 L 20 140 L 110 210 L 55 20 Q 190 -90 260 -240 Z" fill="#020305" />
          </g>
        )}
        {/* Windshield glass streaks & sweeping wiper blades */}
        <g transform="translate(650 910) rotate(-32)">
          <line x1={0} y1={0} x2={Math.sin((wiperAng * Math.PI) / 180) * 340} y2={-Math.cos((wiperAng * Math.PI) / 180) * 340} stroke="#1a2232" strokeWidth={12} strokeLinecap="round" />
        </g>
        <g transform="translate(1280 910) rotate(-32)">
          <line x1={0} y1={0} x2={Math.sin((wiperAng * Math.PI) / 180) * 340} y2={-Math.cos((wiperAng * Math.PI) / 180) * 340} stroke="#1a2232" strokeWidth={12} strokeLinecap="round" />
        </g>
        {/* Interior Jeep Cabin Dashboard & Steering Silhouette */}
        <path d="M 0 0 H 1920 V 1080 H 0 Z M 95 72 V 835 H 1825 V 72 Z" fillRule="evenodd" fill="#020306" />
        <rect x={950} y={70} width={18} height={770} fill="#020306" opacity={0.6} />
        <rect y={830} width={1920} height={250} fill="#040509" />
        <circle cx={490} cy={970} r={215} fill="none" stroke="#0b0f18" strokeWidth={34} />
        <rect x={850} y={865} width={220} height={66} rx={10} fill="#09131c" stroke="#182b3d" strokeWidth={3} />
        <text x={960} y={910} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={36} fill={br > 0.1 ? '#ff444a' : '#73c2a4'}>
          {br > 0.1 ? 'STOP · 05:14' : '17:12 · 7,400 FT'}
        </text>
      </g>
    );
  }

  // arrival mode: Devban Checkpost exterior in twilight fog
  return (
    <g>
      <NightCanyonBg id="arr" t={t} moonX={1520} moonY={180} mistAlpha={0.62} />
      {[120, 310, 620, 1620, 1810].map((px, i) => (
        <PineTree key={i} x={px} y={880} h={640 + (i % 2) * 80} fill="#04060b" sway={Math.sin(t * 0.9 + i)} />
      ))}
      {/* Glowing Checkpost Hut */}
      <g transform="translate(1150 670)">
        <path d="M -290 -180 L 0 -305 L 290 -180 L 270 180 H -270 Z" fill="#0c0e14" />
        <path d="M -320 -170 L 0 -325 L 320 -170 L 300 -145 L 0 -290 L -300 -145 Z" fill="#182230" />
        <rect x={-160} y={-90} width={115} height={110} fill="#ffb254" opacity={0.78} />
        <rect x={40} y={-105} width={110} height={260} fill="#1a120d" stroke="#2c1d13" strokeWidth={5} />
        <rect x={-230} y={-250} width={460} height={46} rx={6} fill="#141e29" stroke="#304156" strokeWidth={2} />
        <text x={0} y={-219} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={26} fill="#dce6f5">देवबन वन चौकी · 7,400 FT</text>
      </g>
      <rect y={840} width={1920} height={240} fill="#04060a" />
      <TrekkerHero x={470 + e * 95} y={910} s={0.96} t={t} walk={0.45} headTurn={0.4} rim="#5d7496" />
      <TrekkerHero x={615 + e * 90} y={925} s={0.92} t={t} walk={0.45} headTurn={0.3} rim="#78a2d4" />
    </g>
  );
};

// ---------- SCENE B: Cabin Interior + 1999 Logbook + 2023 Found-Audio Cassette Deck ----------
export const CabinCassette16x9: React.FC<{
  t: number;
  mode: 'interior' | 'logbook' | 'cassette' | 'diary';
  prog: number;
  chew?: number;
}> = ({ t, mode, prog: p, chew = 0 }) => {
  const e = ease(clamp01(p));
  const sway = Math.sin(t * 1.45) * 4.5;
  const flk = 0.85 + Math.sin(t * 14) * 0.08 + Math.cos(t * 23) * 0.06;

  if (mode === 'interior') {
    return (
      <g>
        <defs>
          <radialGradient id="cbGlow" cx={960} cy={410} r={660} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffac48" stopOpacity={0.55 * flk} />
            <stop offset="50%" stopColor="#5e2a10" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#040303" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="#080605" />
        {[0, 1, 2, 3, 4, 5, 6].map((r) => (
          <rect key={r} y={r * 135} width={1920} height={128} fill="#100b08" stroke="#060403" strokeWidth={5} />
        ))}
        <rect width={1920} height={1080} fill="url(#cbGlow)" />
        {/* Window on Left Showing Pouring Rain & Pines */}
        <rect x={165} y={180} width={350} height={310} fill="#07101d" stroke="#22170f" strokeWidth={14} />
        <PineTree x={320} y={488} h={280} fill="#020408" />
        <line x1={340} y1={180} x2={340} y2={490} stroke="#22170f" strokeWidth={10} />
        <line x1={165} y1={335} x2={515} y2={335} stroke="#22170f" strokeWidth={10} />
        {/* Wall-Pinned Topo Map with Red Pins */}
        <g transform="translate(1310 175) rotate(1.5)">
          <rect width={430} height={310} rx={6} fill="#c4b28a" opacity={0.82} />
          <path d="M 40 240 Q 160 120 260 170 T 390 70" stroke="#36465c" strokeWidth={4} fill="none" />
          <path d="M 60 80 Q 180 180 350 250" stroke="#5c422c" strokeWidth={3} strokeDasharray="10 8" fill="none" />
          {[[135, 165], [248, 125], [322, 198]].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r={8 + (i === 1 ? Math.sin(t * 5) * 2 : 0)} fill="#c41a22" />
          ))}
          <text x={215} y={288} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={22} fill="#1a120a">देवबन सेक्टर — बाँज नाला मोड़</text>
        </g>
        {/* Swaying Ceiling Brass Oil Lantern Center */}
        <g transform={`translate(960 0) rotate(${sway} 0 0)`}>
          <line x1={0} y1={0} x2={0} y2={250} stroke="#2c221b" strokeWidth={6} />
          <ellipse cx={0} cy={295} rx={36} ry={48} fill="#ffb24f" opacity={0.78 * flk} />
          <path d="M -42 260 H 42 L 28 242 H -28 Z M -48 340 H 48 L 34 360 H -34 Z" fill="#1e150e" />
        </g>
        {/* Heavy Pine Desk + Boiling Spouted Brass Kettle + Open Green Logbook */}
        <rect x={480} y={690} width={960} height={390} fill="#170f0a" />
        <rect x={450} y={670} width={1020} height={42} fill="#261911" stroke="#3b2619" strokeWidth={3} />
        <g transform="translate(605 636)">
          <path d="M -38 34 C -46 -12 -30 -44 0 -46 C 30 -44 46 -12 38 34 Z" fill="#6e4a22" stroke="#422a11" strokeWidth={3} />
          <path d="M 32 4 Q 68 -12 72 -34 L 58 -36 Q 52 -16 28 -10 Z" fill="#6e4a22" />
          <path d="M -22 -42 Q 0 -78 22 -42" stroke="#472d14" strokeWidth={7} fill="none" strokeLinecap="round" />
          <ellipse cx={0} cy={-46} rx={18} ry={6} fill="#8a5f2d" />
          {[0, 1].map((s) => (
            <path key={s} d={`M ${65 + s * 8} ${-40 - ((t * 28 + s * 30) % 55)} Q ${56 + s * 10} ${-62 - ((t * 28 + s * 30) % 55)} ${70 + s * 6} ${-84 - ((t * 28 + s * 30) % 55)}`} stroke="#dfd4c4" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.25} />
          ))}
        </g>
        {/* Open Green Patrol Register Center Desk */}
        <g transform="translate(960 668)">
          <path d="M -185 4 L -15 -14 H 15 L 185 4 V 14 H -185 Z" fill="#193b26" />
          <path d="M -168 0 L -8 -10 V -84 L -168 -74 Z" fill="#dcd2ba" />
          <path d="M 8 -10 L 168 0 L 168 -74 L 8 -84 Z" fill="#d2c7ae" />
        </g>
        {/* Gopal Da Left + Aman & Raghav Seated Around Cabin Table */}
        <TrekkerHero x={470} y={960} s={1.06} t={t} headTurn={0.5} rim="#d99450" />
        <TrekkerHero x={1440} y={960} s={0.98} t={t} headTurn={-0.45} rim="#8ab3e0" />
      </g>
    );
  }

  if (mode === 'logbook') {
    return (
      <g>
        <defs>
          <radialGradient id="lgPool" cx={960} cy={520} r={780} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffae48" stopOpacity={0.28 * flk} />
            <stop offset="55%" stopColor="#4c230d" stopOpacity={0.14 * flk} />
            <stop offset="100%" stopColor="#070504" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="#070504" />
        <rect width={1920} height={1080} fill="url(#lgPool)" />
        <g transform={`translate(960 545) scale(${1.0 + e * 0.05})`}>
          <rect x={-640} y={-400} width={1280} height={800} rx={18} fill="#1c3b27" stroke="#0d2114" strokeWidth={12} />
          <rect x={-605} y={-370} width={595} height={740} rx={6} fill="#d8cca9" />
          <rect x={10} y={-370} width={595} height={740} rx={6} fill="#cfc29f" />
          <rect x={-12} y={-375} width={24} height={750} fill="#63553e" opacity={0.45} />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} opacity={0.28}>
              <line x1={-565} y1={-240 + i * 52} x2={-45} y2={-240 + i * 52} stroke="#4e6180" strokeWidth={2} />
              <line x1={45} y1={-240 + i * 52} x2={565} y2={-240 + i * 52} stroke="#4e6180" strokeWidth={2} />
            </g>
          ))}
          <text x={-308} y={-285} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={36} fill="#26190d">देवबन चौकी — गश्त लॉगबुक</text>
          <text x={-540} y={-155} fontFamily="Mukta" fontWeight={800} fontSize={34} fill="#1b140d">दिसंबर 1999 · गश्ती दल</text>
          <text x={-540} y={-102} fontFamily="Mukta" fontWeight={700} fontSize={30} fill="#522618">3 सिपाही नीचे खाई गए — 2 लापता</text>
          <text x={-540} y={-50} fontFamily="Mukta" fontWeight={700} fontSize={28} fill="#362418">1 वापस आया (ध्यान सिंह — सदमे में मूक)</text>

          <rect x={48} y={-225} width={508} height={240} rx={12} fill="none" stroke="#b81b22" strokeWidth={7} opacity={clamp01(e * 2)} />
          <text x={305} y={-155} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={38} fill="#9e141a">अक्टूबर 2023</text>
          <text x={305} y={-90} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={44} fill="#180d0b">सुमित और विशाल</text>
          <text x={305} y={-22} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={54} fill="#b8141c">लापता · कोई शव नहीं</text>
          <text x={80} y={108} fontFamily="Mukta" fontWeight={700} fontSize={30} fill="#2a1e16">बरामदगी: विशाल का नीला मफ़लर,</text>
          <text x={80} y={156} fontFamily="Mukta" fontWeight={700} fontSize={30} fill="#2a1e16">देवदार की डाल में 12 फीट ऊपर</text>
        </g>
      </g>
    );
  }

  if (mode === 'cassette') {
    const ch = ease(clamp01(chew));
    const spin = ch > 0.2 ? t * 40 : t * 210;
    const vu = Math.sin(t * 16) * 24;
    return (
      <g>
        <defs>
          <radialGradient id="csPool" cx={960} cy={510} r={760} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f29f42" stopOpacity={0.24 * flk} />
            <stop offset="58%" stopColor="#3c1b0a" stopOpacity={0.12 * flk} />
            <stop offset="100%" stopColor="#060403" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="#060403" />
        <rect width={1920} height={1080} fill="url(#csPool)" />
        {/* Handheld 2023 Metal-Brushed Micro-Cassette Recorder on Desk */}
        <g transform="translate(960 540)">
          <rect x={-460} y={-295} width={920} height={590} rx={30} fill="#151921" stroke="#303846" strokeWidth={8} />
          <rect x={-410} y={-245} width={490} height={240} rx={16} fill="#0c0e13" stroke="#2c3340" strokeWidth={4} />
          {/* Transparent Tape Cassette Shell (Orange-Amber 2023 Reel) */}
          <rect x={-385} y={-225} width={440} height={200} rx={12} fill="#8a3f15" opacity={0.88} />
          <text x={-165} y={-188} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={26} fill="#ffe0b2">OCT 2023 · SUMIT PATROL</text>
          {/* Twin Toothed Spools */}
          {[-265, -65].map((cx, idx) => (
            <g key={idx} transform={`translate(${cx} -112) rotate(${spin})`}>
              <circle r={42} fill="#0a0c10" stroke="#d8cfc0" strokeWidth={4} />
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <rect key={a} x={-4} y={-34} width={8} height={16} fill="#b8b0a0" transform={`rotate(${a})`} />
              ))}
            </g>
          ))}
          {/* Snarled Chewed Tape Loops if chew > 0 */}
          {ch > 0.15 && (
            <path d={`M -265 -70 Q -170 ${10 + Math.sin(t * 28) * 35} -160 -20 T -65 -70`} stroke="#2a160c" strokeWidth={6} fill="none" opacity={ch} />
          )}
          {/* Glowing Analog VU Meter & Red PLAY LED */}
          <rect x={125} y={-240} width={285} height={140} rx={14} fill="#19160c" stroke="#3c341f" strokeWidth={4} />
          <circle cx={162} cy={-208} r={9} fill="#ff2e34" opacity={0.5 + 0.5 * Math.sin(t * 6)} />
          <text x={182} y={-199} fontFamily="Mukta" fontWeight={800} fontSize={22} fill="#ff4f54">REC-RECOVERED</text>
          <line x1={270} y1={-110} x2={270 + Math.sin(((vu - 12) * Math.PI) / 180) * 84} y2={-110 - Math.cos(((vu - 12) * Math.PI) / 180) * 84} stroke="#ffd268" strokeWidth={5} strokeLinecap="round" />
          {/* Speaker Perforation Grille */}
          <g fill="#07090d">
            {Array.from({ length: 42 }).map((_, i) => (
              <circle key={i} cx={155 + (i % 7) * 38} cy={-38 + Math.floor(i / 7) * 36} r={8} />
            ))}
          </g>
          {/* Control Keys */}
          {['◀◀', '▶ PLAY', '■ STOP', '❚❚'].map((lbl, k) => (
            <g key={lbl} transform={`translate(${-400 + k * 124} 75)`}>
              <rect width={108} height={150} rx={10} fill={k === 1 ? '#361619' : '#202631'} stroke={k === 1 ? '#b82830' : '#3a4456'} strokeWidth={3} />
              <text x={54} y={88} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={22} fill="#dce4f2">{lbl}</text>
            </g>
          ))}
        </g>
        {ch > 0.2 && (
          <g opacity={ch * 0.7}>
            {[180, 410, 740, 890].map((y, i) => (
              <rect key={i} x={0} y={y + Math.sin(t * 48 + i) * 18} width={1920} height={8} fill="#ff4048" opacity={0.45} />
            ))}
          </g>
        )}
      </g>
    );
  }

  // diary mode: 1999 crumbling page scribbled sentence
  return (
    <g>
      <defs>
        <radialGradient id="drPool" cx={960} cy={520} r={740} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffb24f" stopOpacity={0.34 * flk} />
          <stop offset="58%" stopColor="#4c230c" stopOpacity={0.14 * flk} />
          <stop offset="100%" stopColor="#060403" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="#060403" />
      <rect width={1920} height={1080} fill="url(#drPool)" />
      <g transform={`translate(960 540) rotate(${-1.5 + Math.sin(t * 0.8) * 0.4})`}>
        <rect x={-520} y={-350} width={1040} height={700} rx={10} fill="#cab78d" />
        <path d="M 420 -350 L 520 -260 L 495 350 H -520 V -350 Z" fill="#bfa97c" opacity={0.45} />
        <text x={0} y={-230} textAnchor="middle" fontFamily="Mukta" fontWeight={700} fontSize={34} fill="#36281c">सिपाही ध्यान सिंह · दिसंबर 1999</text>
        <text x={0} y={-40} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={68} fill="#180f0a" opacity={clamp01(e * 1.8)}>
          “आवाज़ नीचे खाई से…”
        </text>
        <text x={0} y={95} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={74} fill="#8a1116" opacity={clamp01((e - 0.35) * 2)}>
          “आँखें हमेशा ऊपर पेड़ों से।”
        </text>
      </g>
    </g>
  );
};

// ---------- SCENE C: Macro Wristwatch (01:42 -> 02:14 Glitch) ----------
export const WatchMacro16x9: React.FC<{ t: number; timeText: '01:42' | '02:14'; glitch?: number }> = ({
  t, timeText, glitch = 0,
}) => {
  const gl = clamp01(glitch);
  const flicker = gl > 0.1 ? (Math.sin(t * 36) > -0.3 ? 1 : 0.2) : 1;
  const gx = gl > 0.1 ? Math.sin(t * 52) * 8 : 0;
  const col = timeText === '02:14' ? '#6be0ff' : '#78e8a8';
  return (
    <g>
      <NightCanyonBg id="wtm" t={t} moonX={1580} moonY={190} mistAlpha={0.55} darkness={0.35} />
      {[180, 1680].map((px, i) => (
        <PineTree key={i} x={px} y={960} h={720} fill="#04060b" />
      ))}
      <g transform="translate(960 555)">
        {/* Rugged Tactical Wristband & Sleeve */}
        <path d="M -290 60 C -420 70 -620 120 -820 260 L -820 525 H 240 L 140 60 Z" fill="#070a10" />
        <rect x={-110} y={-460} width={220} height={920} rx={24} fill="#0c1018" stroke="#1d2533" strokeWidth={6} />
        {/* Brushed Steel Bezel */}
        <rect x={-230} y={-230} width={460} height={460} rx={58} fill="#141a24" stroke="#2d384b" strokeWidth={12} />
        <rect x={-188} y={-188} width={376} height={376} rx={36} fill="#050a11" stroke="#182738" strokeWidth={5} />
        {gl > 0.1 && (
          <text x={gx * -1.4 + 4} y={32} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={122} fill="#ff2e38" opacity={0.55 * gl}>
            {timeText}
          </text>
        )}
        <text x={gx} y={32} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={122} fill={col} opacity={flicker}>
          {timeText}
        </text>
        <text x={0} y={-95} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={32} fill={col} opacity={0.78 * flicker}>
          {timeText === '02:14' ? 'CH-4 STATIC · AM' : 'DEVBAN · 7,400 FT'}
        </text>
        <text x={0} y={115} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={26} fill={gl > 0.1 ? '#ff4f54' : '#7a9ab8'}>
          {gl > 0.1 ? 'ALTITUDE: -4°C · RF ERR' : 'ALTITUDE: -2°C · TEMP'}
        </text>
      </g>
    </g>
  );
};

// ---------- SCENE D: Relay Tower #1 & Milestone #7 Pebble Return ----------
export const RelayAndMilestone16x9: React.FC<{
  t: number;
  mode: 'tower' | 'milestone';
  prog: number;
  pebblePhase?: number;
}> = ({ t, mode, prog: p, pebblePhase = 0 }) => {
  const e = ease(clamp01(p));
  if (mode === 'tower') {
    const ledBlink = Math.sin(t * 4) > 0 ? 1 : 0.45;
    return (
      <g>
        <NightCanyonBg id="twr" t={t} moonX={360} moonY={190} mistAlpha={0.62} />
        {[120, 320, 1520, 1780].map((px, i) => (
          <PineTree key={i} x={px} y={880} h={640 + (i % 2) * 80} fill="#04070e" />
        ))}
        {/* Tall Galvanized Weather Relay Lattice Mast */}
        <g transform="translate(960 920)">
          <path d="M -95 0 L -24 -790 H 24 L 95 0" stroke="#2d3b50" strokeWidth={8} fill="none" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} d={`M ${-82 + i * 9} ${-i * 112} L ${72 - i * 9} ${-(i + 1) * 112} M ${82 - i * 9} ${-i * 112} L ${-72 + i * 9} ${-(i + 1) * 112}`} stroke="#232e40" strokeWidth={4} />
          ))}
          <rect x={-62} y={-490} width={124} height={95} rx={8} fill="#141c29" stroke="#36465c" strokeWidth={4} />
          <circle cx={0} cy={-442} r={14} fill={e > 0.25 ? '#48ff95' : '#ff3d47'} opacity={ledBlink} />
          <text x={0} y={-370} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={26} fill={e > 0.25 ? '#7affb3' : '#ff7b82'}>
            {e > 0.25 ? 'MET-01 ONLINE' : 'NO LINK'}
          </text>
        </g>
        <MistBands id="twr" t={t} y={780} alpha={0.5} />
        <ForestFloor id="twr" t={t} y={860} lightX={960} lightY={930} seed={21} />
        <TrekkerHero x={740} y={920} s={0.94} t={t} headTurn={0.4} rim="#6280ab" torchAngleDeg={-38} />
        <TorchCone id="twc" t={t} ox={785} oy={715} angleDeg={-38} len={860} spreadDeg={18} power={0.75} tint="#fff0cf" />
        <NearForeground id="twr" t={t} />
      </g>
    );
  }

  // Milestone #7 + Turning Deer Hooves + TWO Stones Flying Back Upward!
  const pp = clamp01(pebblePhase);
  const dropY = pp < 0.35 ? lerp(580, 960, ease(pp / 0.35)) : 1200;
  const retP = pp > 0.55 ? ease((pp - 0.55) / 0.4) : 0;
  return (
    <g>
      <NightCanyonBg id="mls" t={t} moonX={1480} moonY={190} mistAlpha={0.7} />
      {[140, 1660, 1840].map((px, i) => (
        <PineTree key={i} x={px} y={880} h={640} fill="#04060b" />
      ))}
      <MistBands id="mls" t={t} y={820} alpha={0.6} />
      {/* Misty Right Rim & Abyss Drop Left */}
      <path d="M 620 1080 L 780 680 L 1920 620 V 1080 Z" fill="#090d16" />
      {/* Old Weathered White Stone Boundary Pillar: मील #7 (Clear right margin from Aman) */}
      <g transform="translate(1175 725)">
        <path d="M -64 0 L -56 -196 Q 0 -232 56 -196 L 64 0 Z" fill="#646f80" stroke="#1e2530" strokeWidth={6} />
        <text x={0} y={-124} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={40} fill="#141820">मील #7</text>
        <text x={0} y={-80} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={22} fill="#8a181e">निषिद्ध क्षेत्र</text>
      </g>
      {/* Barking Deer Hooves Running Forward Then Stopping Dead & Turning Back */}
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={1210 + i * 75} cy={835 - i * 24} rx={12} ry={6} fill="#020306" />
      ))}
      <ellipse cx={1435} cy={763} rx={15} ry={8} fill="#ff424a" opacity={0.55} />
      <TorchCone id="mltc" t={t} ox={820} oy={620} angleDeg={-162} len={1050} spreadDeg={22} power={0.8} tint="#f7ebd2" />
      <TrekkerHero x={820} y={840} s={0.96} t={t} headTurn={-0.65} rim="#6f90ba" torchAngleDeg={-162} />
      {/* Single Downward White Pebble -> Then TWO Violent Returning Stones Whipping Upward! */}
      {pp > 0.02 && pp < 0.36 && (
        <circle cx={lerp(720, 410, pp / 0.35)} cy={dropY} r={10} fill="#d7e1ef" />
      )}
      {retP > 0 && retP < 0.96 && (
        <g>
          <circle cx={lerp(360, 740, retP)} cy={lerp(980, 620, retP)} r={12} fill="#ffcf9e" />
          <circle cx={lerp(420, 795, retP)} cy={lerp(1020, 665, retP)} r={13} fill="#ffcf9e" />
          {retP > 0.78 && <SoundPulse cx={765} cy={650} t={t} active={1} rate={1.4} color="#ff5e48" />}
        </g>
      )}
      <NearForeground id="mls" t={t} left={false} />
    </g>
  );
};

// ---------- SCENE E: Banj Nala Swaying Bridge + Corroded Tin Shelter Clues ----------
export const BridgeAndShelter16x9: React.FC<{
  t: number;
  mode: 'bridge' | 'shelter';
  prog: number;
  clueSweep?: number;
}> = ({ t, mode, prog: p, clueSweep = 0 }) => {
  const e = ease(clamp01(p));
  if (mode === 'bridge') {
    const sway = Math.sin(t * 1.8) * 18;
    return (
      <g>
        <NightCanyonBg id="brg" t={t} moonX={960} moonY={180} mistAlpha={0.78} />
        {/* The nala far below: pale water glints sliding through the gorge, mist rolling over it. */}
        <rect y={930} width={1920} height={150} fill="#05080f" />
        {Array.from({ length: 22 }).map((_, i) => {
          const x = (((t * (60 + (i % 4) * 25) + i * 173) % 2100) + 2100) % 2100 - 90;
          return <line key={`wt${i}`} x1={x} y1={960 + (i % 5) * 22} x2={x + 40 + (i % 3) * 20} y2={960 + (i % 5) * 22} stroke="#7f96b8" strokeWidth={2} opacity={0.18 + (i % 3) * 0.06} />;
        })}
        <MistBands id="brg" t={t} y={900} alpha={0.75} />
        {/* Deep Frozen Static Mist Trees Below (Zero Wind Inside Gorge!) */}
        {[360, 620, 960, 1290, 1560].map((px, i) => (
          <PineTree key={i} x={px} y={1020} h={420 + (i % 2) * 80} fill="#060911" />
        ))}
        {/* Suspension Bridge Catenary Cables, Vertical Hangers, Handrails & Wooden Slats Stretching Into Fog */}
        <g transform={`translate(0 ${sway * 0.4}) rotate(${Math.sin(t * 1.4) * 0.8} 960 800)`}>
          <path d="M 300 420 Q 960 660 1620 420" stroke="#2d3a4f" strokeWidth={9} fill="none" />
          <path d="M 210 920 L 820 650 M 1710 920 L 1100 650" stroke="#232d3d" strokeWidth={7} />
          <path d="M 220 960 Q 960 720 1700 960" stroke="#182130" strokeWidth={12} fill="none" />
          {Array.from({ length: 11 }).map((_, i) => {
            const pct = i / 10;
            const y = lerp(955, 675, pct);
            const w = lerp(920, 150, pct);
            return (
              <g key={i}>
                <line x1={960 - w / 2} y1={y} x2={960 - w / 2} y2={y - lerp(120, 28, pct)} stroke="#1e2736" strokeWidth={4} />
                <line x1={960 + w / 2} y1={y} x2={960 + w / 2} y2={y - lerp(120, 28, pct)} stroke="#1e2736" strokeWidth={4} />
                <rect x={960 - w / 2} y={y} width={w} height={18 * (1 - pct * 0.6)} fill="#151b26" stroke="#263245" strokeWidth={2} />
              </g>
            );
          })}
        </g>
        <TrekkerHero x={890} y={880} s={0.9} t={t} walk={0.25} headTurn={0.15} rim="#627ca3" torchAngleDeg={-18 + Math.sin(t * 3.2) * 3} shiver={0.3} />
        <TrekkerHero x={1025} y={850} s={0.82} t={t} walk={0.2} headTurn={-0.3} rim="#78a2d4" shiver={0.4} />
        <TorchCone id="brc" t={t} ox={920} oy={705} angleDeg={-18 + Math.sin(t * 3.2) * 3} len={880} spreadDeg={19} power={0.72} tint="#ffeac2" />
        <NearForeground id="brg" t={t} left={false} right={false} />
      </g>
    );
  }

  // Corroded Tin Shelter: Overturned Tiffin, 4 Inside Claw Scratches, Knife Tally, Brass Whistle, Outward Only Prints!
  const cs = ease(clamp01(clueSweep));
  const doorHang = 14 + Math.sin(t * 2.2) * 5;
  return (
    <g>
      <NightCanyonBg id="shl" t={t} moonX={1520} moonY={170} mistAlpha={0.58} />
      {[120, 1680].map((px, i) => (
        <PineTree key={i} x={px} y={920} h={680} fill="#04060b" />
      ))}
      <MistBands id="shl" t={t} y={760} alpha={0.45} />
      <ForestFloor id="shl" t={t} y={820} lightX={600} lightY={900} seed={23} />
      {/* Corroded Corrugated Tin Shelter */}
      <g transform="translate(520 260)">
        <path d="M 0 560 V 45 L 440 -55 L 880 45 V 560 Z" fill="#0d1118" stroke="#313c4f" strokeWidth={7} />
        <TorchCone id="shc" t={t} ox={-90} oy={425} angleDeg={-20} len={980} spreadDeg={22} power={0.62} tint="#ffefc2" showLens={false} />
        {/* Black Interior Cavern + Bench + Tiffin + Whistle */}
        <rect x={220} y={95} width={440} height={465} fill="#040508" />
        {/* 4 Deep Parallel Downward Talon Rips Inside Corrugated Steel */}
        <g opacity={0.35 + cs * 0.65}>
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M ${515 + k * 22} 145 Q ${510 + k * 22} 260 ${502 + k * 22} 365`} stroke="#8e1b22" strokeWidth={7} strokeLinecap="round" fill="none" />
          ))}
          {/* Knife Tally Notches: I I I I / */}
          <path d="M 275 180 V 216 M 290 180 V 216 M 305 180 V 216 M 320 180 V 216 M 342 180 L 328 225" stroke="#b8c6da" strokeWidth={4} strokeLinecap="round" />
        </g>
        {/* Overturned Tiffin + Muddy Brass Whistle on Bench */}
        <ellipse cx={335} cy={520} rx={36} ry={18} fill="#505e73" />
        <rect x={445} y={405} width={185} height={24} fill="#1f2734" />
        <circle cx={495} cy={396} r={11} fill="#cfa148" />
        {/* Snapped Hanging Tin Door on One Top Hinge */}
        <g transform={`translate(220 95) rotate(${doorHang})`}>
          <rect width={205} height={455} fill="#181e29" stroke="#3c495e" strokeWidth={5} opacity={0.86} />
        </g>
      </g>
      {/* One-Way Boot Prints Marching OFF Threshold Straight Toward Ravine Brush */}
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx={640 - i * 85} cy={875 + i * 32} rx={22} ry={11} transform={`rotate(-18 ${640 - i * 85} ${875 + i * 32})`} fill="#010103" />
      ))}
      <TrekkerHero x={390} y={880} s={0.94} t={t} headTurn={0.45} rim="#6e8ab5" torchAngleDeg={-22} />
      <NearForeground id="shl" t={t} left={false} />
    </g>
  );
};

// ---------- SCENE F: Story-1 3-Step Counting Calls + Tall Upright Shadow in Mist ----------
export const CountingCallsFog16x9: React.FC<{
  t: number;
  callNum: 1 | 2 | 3;
  fogFigure?: number;
}> = ({ t, callNum, fogFigure = 0 }) => {
  const pulsePos = callNum === 1 ? { x: 260, y: 900 } : callNum === 2 ? { x: 590, y: 780 } : { x: 1380, y: 690 };
  const fig = clamp01(fogFigure);
  return (
    <g>
      <NightCanyonBg id="cnt" t={t} moonX={1510} moonY={190} mistAlpha={0.72} darkness={0.18} />
      {[180, 440, 1180, 1460, 1740].map((px, i) => (
        <PineTree key={i} x={px} y={880} h={640 + (i % 2) * 80} fill="#04070e" />
      ))}
      <MistBands id="cnt" t={t} y={700} alpha={0.65} />
      <ForestFloor id="cnt" t={t} y={760} lightX={callNum === 3 ? 1300 : 420} lightY={860} seed={25} />
      {/* White Roadside Boundary Boulder */}
      <ellipse cx={1390} cy={730} rx={58} ry={44} fill="#364152" />
      <SoundPulse cx={pulsePos.x} cy={pulsePos.y} t={t} active={1} rate={0.95} color="#ff3c44" />
      {/* Unnaturally Tall Narrow Figure Gliding Sideways Behind Two Pine Trunks at Call 3 */}
      {fig > 0.04 && (
        <g transform={`translate(${lerp(1220, 1435, fig)} 740)`} opacity={Math.sin(fig * Math.PI) * 0.85}>
          <path d="M -26 0 L -22 -445 Q 0 -485 22 -445 L 26 0 Z" fill="#0d1320" />
          <ellipse cx={0} cy={-495} rx={24} ry={34} fill="#121a2b" />
        </g>
      )}
      <TrekkerHero x={820} y={880} s={0.95} t={t} headTurn={callNum === 3 ? 0.5 : -0.65} rim="#5d7496" torchAngleDeg={callNum === 3 ? -12 : -158} />
      <TrekkerHero x={965} y={860} s={0.88} t={t} walk={callNum === 3 ? 0.4 : 0} headTurn={-0.6} rim="#78a2d4" />
      <TorchCone id="ctc" t={t} ox={860} oy={680} angleDeg={callNum === 3 ? -12 : -158} len={1020} spreadDeg={20} power={0.82} tint="#ffeac2" />
      <NearForeground id="cnt" t={t} />
    </g>
  );
};

// ---------- SCENE G: 12-FT Blue Muffler + Glove Strap + Dripping Sap + 4 Unblinking Eye-Pairs ----------
export const MufflerHighClue16x9: React.FC<{
  t: number;
  dripProg: number;
  stopBlink?: boolean;
}> = ({ t, dripProg, stopBlink = false }) => {
  const dp = (t * 0.55) % 1;
  const rot = Math.sin(t * 2.2) * 8;
  return (
    <g>
      <NightCanyonBg id="muf" t={t} moonX={380} moonY={200} mistAlpha={0.6} darkness={0.22} />
      {/* Thick Foreground Cedar Rising Vertically + Lateral High Branch 12-FT Up */}
      <rect x={1050} y={60} width={190} height={1020} fill="#04060b" />
      {Array.from({ length: 6 }).map((_, i) => (
        <path key={`mb${i}`} d={`M ${1068 + i * 30} 60 q ${i % 2 ? 9 : -9} 500 0 1020`} stroke="#0d1119" strokeWidth={5} fill="none" />
      ))}
      <line x1={1052} y1={60} x2={1052} y2={1080} stroke="#4a5d7c" strokeWidth={3} strokeOpacity={0.35} />
      <path d="M 1110 380 Q 1340 280 1620 265" stroke="#04060b" strokeWidth={42} strokeLinecap="round" fill="none" />
      <TorchCone id="mfc" t={t} ox={580} oy={780} angleDeg={-44} len={1280} spreadDeg={22} power={0.85} tint="#ffeed0" />
      {/* Ripped Sky-Blue Knitted Muffler + Torn Green Glove Strap 12 FT HIGH */}
      <g transform={`translate(1360 290) rotate(${rot})`}>
        <path d="M -22 0 C -34 75 -16 140 -32 215 L 18 222 C 8 155 34 80 16 0 Z" fill="#2c6eb8" stroke="#183d6b" strokeWidth={4} />
        <path d="M 48 16 C 60 55 44 90 56 122 L 80 116 L 68 18 Z" fill="#3da86d" />
      </g>
      {/* Dark Glossy Saliva Drops Dripping Without Breeze */}
      {clamp01(dripProg) > 0.1 && (
        <ellipse cx={1366} cy={lerp(525, 890, dp)} rx={7} ry={16} fill="#a8c0d8" opacity={0.75 * (1 - dp * 0.5)} />
      )}
      {/* Four Crimson Eye-Pairs Freezing Blink Mid-Shout */}
      {[
        { x: 240, y: 740 },
        { x: 420, y: 810 },
        { x: 1580, y: 775 },
        { x: 1765, y: 720 },
      ].map((pt, i) => {
        const b = stopBlink ? 1 : 0.25 + 0.75 * Math.abs(Math.sin(t * 2.5 + i));
        return <EyeShine key={i} x={pt.x} y={pt.y} s={1.08} blink={b} color="#ff2a2a" gap={26} slit />;
      })}
      <ForestFloor id="muf" t={t} y={860} lightX={900} lightY={930} seed={27} />
      <TrekkerHero x={540} y={920} s={0.96} t={t} headTurn={0.65} rim="#7aa0d0" torchAngleDeg={-44} />
      <NearForeground id="muf" t={t} right={false} branch={false} />
    </g>
  );
};

// ---------- SCENE H: Aman Gone + Shattered Phone Note (02:27) + Heel Trenches Stopping Under Canopy ----------
export const DroppedPhoneAndDrag16x9: React.FC<{
  t: number;
  prog: number;
  showNote?: boolean;
}> = ({ t, prog: p, showNote = true }) => {
  const e = ease(clamp01(p));
  return (
    <g>
      <NightCanyonBg id="drp" t={t} moonX={1540} moonY={180} mistAlpha={0.68} darkness={0.28} />
      {[180, 420, 1460, 1740].map((px, i) => (
        <PineTree key={i} x={px} y={880} h={680} fill="#03050a" />
      ))}
      <MistBands id="drp" t={t} y={680} alpha={0.6} />
      <ForestFloor id="drp" t={t} y={720} lightX={940} lightY={860} tint="#dbe9ff" seed={29} />
      {/* Deep 3-Inch Heel Trenches Terminating Abruptly Underneath Huge Cedar Base */}
      <path d="M 650 935 C 880 885 1120 845 1445 810" stroke="#010102" strokeWidth={34} strokeDasharray="48 16" strokeLinecap="round" fill="none" />
      {/* Shattered Smartphone Lying Face-Up Casting Upward Beam */}
      <TorchCone id="phl" t={t} ox={940} oy={875} angleDeg={-74} len={860} spreadDeg={26} power={0.78} tint="#e6f2ff" />
      <rect x={900} y={862} width={88} height={26} rx={5} transform="rotate(-12 940 875)" fill="#18202e" />
      {/* Cracked Smartphone Glass Detail on Muddy Foreground Right (No SaaS Box) */}
      {showNote && (
        <g transform="translate(1380 515) rotate(-4)" opacity={clamp01(e * 2)}>
          <rect x={-230} y={-285} width={460} height={570} rx={38} fill="#0c1018" stroke="#2c384b" strokeWidth={9} />
          <rect x={-205} y={-255} width={410} height={510} rx={24} fill="#08131f" />
          <text x={0} y={-170} textAnchor="middle" fontFamily="monospace" fontWeight={800} fontSize={44} fill="#88c2ff">02:27 AM</text>
          <text x={0} y={-80} textAnchor="middle" fontFamily="Mukta" fontWeight={700} fontSize={28} fill="#8aa2bf">अधूरा संदेश (DRAFT)</text>
          <text x={0} y={10} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={40} fill="#ffe4e6">“राघव भाई,</text>
          <text x={0} y={68} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={42} fill="#ff4c54">पेड़ों के ऊपर कोई—”</text>
          {/* Spiderweb Crack Lines Across Screen Glass */}
          <path d="M -205 -120 L -25 35 L 185 -195 M -25 35 L -130 250 M -25 35 L 195 160" stroke="#9ec4eb" strokeWidth={2.5} opacity={0.55} />
        </g>
      )}
      <TrekkerHero x={470} y={950} s={0.94} t={t} headTurn={0.45} rim="#7898c6" torchAngleDeg={-18} />
      <NearForeground id="drp" t={t} right={false} />
    </g>
  );
};

// ---------- SCENE I: 6:10 AM Search Dogs Panic / 11-FT Bark Gouges / Cabin Generator Blackout Window Siege ----------
export const DawnDogsBarkAndSiege16x9: React.FC<{
  t: number;
  mode: 'dogs' | 'bark11ft' | 'siege';
  prog: number;
  genDead?: boolean;
  knockCount?: number;
}> = ({ t, mode, prog: p, genDead = false, knockCount = 0 }) => {
  const e = ease(clamp01(p));
  if (mode === 'dogs') {
    const shv = Math.sin(t * 19) * 2.5;
    return (
      <g>
        {/* Cold Slate Overcast Morning Mist — Moody Low Luma */}
        <NightCanyonBg id="dgs" t={t} moonX={340} moonY={190} mistAlpha={0.72} dawn={0.45} />
        {[140, 410, 740, 1220, 1520, 1780].map((px, i) => (
          <PineTree key={i} x={px} y={880} h={660} fill="#0a101b" />
        ))}
        <MistBands id="dgs" t={t} y={760} alpha={0.7} />
        <ForestFloor id="dgs" t={t} y={820} seed={31} />
        {/* Two Detailed German Shepherd Tracking Dogs Flattened Shivering Looking Vertical UP Canopy */}
        {[680, 980].map((dx, i) => (
          <g key={i} transform={`translate(${dx + shv * (i === 0 ? 1 : -1)} 888)`}>
            {/* Tail tucked tight, low trembling haunches, arched spine, pointed ears craned vertical */}
            <path d="M -135 16 Q -105 4 -78 -14 C -58 -48 -10 -46 32 -32 L 68 -74 L 78 -98 L 88 -76 L 98 -96 L 104 -70 L 128 -62 L 122 -46 L 96 -40 L 82 -10 L 116 -2 L 106 8 H -86 L -120 18 Z" fill="#04060a" stroke="#243042" strokeWidth={3} />
            <circle cx={96} cy={-62} r={4} fill="#ffd98a" />
            <ellipse cx={128 + ((t * 28 + i * 20) % 45)} cy={-74 - ((t * 22 + i * 16) % 35)} rx={14} ry={7} fill="#a8bed9" opacity={0.22} />
          </g>
        ))}
        {/* Snapped Chewed Leather Collar Lying on Wet Ground */}
        <path d="M 1185 905 Q 1230 925 1275 898" stroke="#7d3b1e" strokeWidth={10} strokeLinecap="round" fill="none" />
        <circle cx={1232} cy={918} r={6} fill="#a8b4c4" />
        <TrekkerHero x={435} y={910} s={0.98} t={t} headTurn={0.45} rim="#788ea8" shiver={0.3} />
        <path d="M 480 770 L 660 845" stroke="#5e321a" strokeWidth={5} />
      </g>
    );
  }

  if (mode === 'bark11ft') {
    const lampBlink = Math.sin(t * 9) > 0.1 ? 0.95 : 0.1;
    const panY = lerp(110, -45, e);
    const beamSweep = lerp(-36, -64, e);
    return (
      <g>
        {/* Cold Slate Overcast Sky Stationary So Vertical Pan Never Reveals Top Gap */}
        <NightCanyonBg id="brk" t={t} moonX={360} moonY={180} mistAlpha={0.55} dawn={0.38} />
        <g transform={`translate(0 ${panY})`}>
          {[160, 410, 1540, 1780].map((px, i) => (
            <PineTree key={i} x={px} y={1020} h={640} fill="#070b14" />
          ))}
          {/* Massive Foreground Cedar Trunk Framed Vertically Showing 11-FT Height */}
          <rect x={810} y={-140} width={300} height={1400} fill="#06090f" stroke="#141c28" strokeWidth={5} />
          <path d="M 1060 220 Q 1320 150 1580 120" stroke="#06090f" strokeWidth={46} strokeLinecap="round" fill="none" />
          {/* 4 MASSIVE 4-INCH DEEP PARALLEL CLAW GOUGES AT 11 FT + Oozing Dark Pitch Sap */}
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <path d={`M ${890 + k * 42} 310 C ${882 + k * 42} 460 ${896 + k * 42} 620 ${886 + k * 42} 775`} stroke="#7a1820" strokeWidth={13} strokeLinecap="round" fill="none" />
              <line x1={888 + k * 42} y1={775} x2={886 + k * 42} y2={820 + (k % 2) * 35} stroke="#420e12" strokeWidth={4} strokeLinecap="round" />
            </g>
          ))}
          <text x={1185} y={470} fontFamily="Mukta" fontWeight={800} fontSize={40} fill="#ff545c">11 FT ऊँचाई · 4 इंच गहरे पंजे</text>
          {/* Patrol Flashlight Beam Sweeping Trunk Vertical Scars */}
          <TorchCone id="bktc" t={t} ox={360} oy={960} angleDeg={beamSweep} len={1360} spreadDeg={20} power={0.52} tint="#ffe6b5" showLens={false} />
          {/* Aman's Smashed Cracked Headlamp Still Blinking Weakly Up in Dark Pine Fork! */}
          <circle cx={1255} cy={175} r={14} fill="#fff3e0" opacity={lampBlink} />
          <circle cx={1255} cy={175} r={46} fill="#ff3c44" opacity={lampBlink * 0.45} />
        </g>
      </g>
    );
  }

  // siege mode: Bolted Checkpost Door + Barricaded Window Planks + Generator Dying -> 10-Ft Claw Silhouette Knocks!
  const flk = 0.8 + Math.sin(t * 17) * 0.14;
  return (
    <g>
      <defs>
        <radialGradient id="sgLant" cx={1230} cy={785} r={genDead ? 440 : 280} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff9e3d" stopOpacity={0.44 * flk} />
          <stop offset="48%" stopColor="#7a3210" stopOpacity={0.18 * flk} />
          <stop offset="100%" stopColor="#030305" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="sgBulb" cx={960} cy={60} r={460} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffb860" stopOpacity={0.34 * flk} />
          <stop offset="100%" stopColor="#120a07" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill={genDead ? '#030305' : '#120a07'} />
      {/* Plank wall texture */}
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={`pw${i}`} x1={0} y1={70 + i * 72} x2={1920} y2={70 + i * 72} stroke="#0a0605" strokeWidth={4} opacity={0.6} />
      ))}
      {/* The two men's shadows thrown huge up the back wall by the lantern, swaying with its flame. */}
      {[[470, -1], [1610, 1]].map(([sx, dir], i) => {
        const sw = Math.sin(t * 7 + i) * 6 + noise2D(`sgs${i}`, t * 3, i) * 8;
        const len = genDead ? 1.9 : 1.5;
        return (
          <g key={`sh${i}`} transform={`translate(${sx + (1230 - sx) * -0.25} 960) skewX(${dir * (18 + sw)}) scale(1 ${len})`} opacity={0.45}>
            <path d="M -90 0 C -98 -120 -65 -195 0 -198 C 65 -195 98 -120 90 0 Z" fill="#000000" />
            <ellipse cx={0} cy={-240} rx={46} ry={50} fill="#000000" />
          </g>
        );
      })}
      {/* Heavy Timber Door with Two Top & Bottom Iron Bolts Shot Tight */}
      <g transform={`translate(${knockCount > 0 ? Math.sin(t * 60) * 3 * Math.max(0, Math.sin(t * 2.4)) : 0} 0)`}>
      <rect x={140} y={120} width={440} height={960} fill="#140d09" stroke="#2c1d13" strokeWidth={8} />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={`dp${i}`} x1={140 + 88 * (i + 0.5)} y1={124} x2={140 + 88 * (i + 0.5)} y2={1076} stroke="#0c0806" strokeWidth={5} />
      ))}
      {[320, 740].map((by, i) => (
        <g key={i} transform={`translate(510 ${by})`}>
          <rect x={-48} y={-14} width={96} height={28} rx={4} fill="#505868" />
          <circle cx={34} cy={0} r={8} fill="#8a96ab" />
        </g>
      ))}
      </g>
      {/* High 10-FT Wooden Upper Transom Glass Window with Diagonal Nailed Barricade Planks */}
      <rect x={680} y={95} width={1080} height={360} fill="#0c070a" stroke="#261911" strokeWidth={14} />
      <line x1={680} y1={240} x2={1760} y2={180} stroke="#1a110b" strokeWidth={18} opacity={0.85} />
      <line x1={680} y1={345} x2={1760} y2={395} stroke="#1a110b" strokeWidth={18} opacity={0.85} />
      {/* Moonlight through the glass between the planks */}
      <rect x={694} y={109} width={1052} height={332} fill="#2a3a55" opacity={genDead ? 0.22 : 0.1} />
      {knockCount > 0 && (
        <g>
          {/* Giant clawed fingers pressing on the outside of the 10-ft transom glass, tapping in rhythm */}
          {[0, 1, 2].map((k) => {
            const tap = Math.max(0, Math.sin(t * 2.4 * Math.PI + k * 0.5)) * 14;
            return <path key={k} d={`M ${1185 + k * 40} 95 L ${1198 + k * 40} ${240 + tap + (k === 1 ? 24 : 0)}`} stroke="#010102" strokeWidth={18} strokeLinecap="round" opacity={0.92} />;
          })}
          <ellipse cx={1228} cy={180} rx={120} ry={60} fill="#c9d4e6" opacity={0.06 + 0.04 * Math.sin(t * 2)} />
          <SoundPulse cx={1225} cy={225} t={t} active={1} rate={1.3} color="#ff4a52" />
          {/* Dust shaken loose from the ceiling beams on every knock */}
          {Array.from({ length: 26 }).map((_, i) => {
            const p = ((t * (0.6 + (i % 4) * 0.15) + i * 0.13) % 1);
            const x = 700 + ((i * 97) % 1050);
            return <circle key={`du${i}`} cx={x + Math.sin(p * 6 + i) * 10} cy={60 + p * 900} r={1.4 + (i % 3) * 0.6} fill="#c8a37a" opacity={(1 - p) * 0.5} />;
          })}
        </g>
      )}
      {!genDead && <rect width={1920} height={1080} fill="url(#sgBulb)" />}
      <rect width={1920} height={1080} fill="url(#sgLant)" />
      {/* Single Shaking Kerosene Lantern Left on Checkpost Desk + Newly Inked Logbook ("नवंबर — अमन") */}
      <rect x={780} y={840} width={920} height={240} fill="#120b08" />
      <rect x={850} y={770} width={340} height={70} rx={4} fill="#1c3b27" />
      <rect x={1210} y={730} width={42} height={110} rx={8} fill="#ffb24f" opacity={flk} />
      <TrekkerHero x={470} y={960} s={0.96} t={t} headTurn={0.4} rim={genDead ? '#c86a3a' : '#d89a56'} shiver={genDead ? 0.5 : 0.15} />
      <TrekkerHero x={1610} y={960} s={0.94} t={t} headTurn={-0.35} rim={genDead ? '#c86a3a' : '#85a6cc'} shiver={genDead ? 0.6 : 0.2} />
    </g>
  );
};

