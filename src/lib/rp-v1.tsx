// Begunkodor Station (real-places/video1 — RP1) 1920x1080 High-Detail Illustrated Animation Library.
// Cinematic multi-layered atmospheric SVG + procedural Remotion noise2D motion across all 7 scene systems:
// - Reusable NightSky16x9 (stars, textured hazy moon, layered Purulia hills, swaying trees & drifting mist)
// - Detailed IndianTrain16x9 (fluted ICF blue passenger coaches, barred lit windows, destination board, bogies, couplings, tail X)
// - Grounded StationBuilding (crushed ballast + timber sleepers, bevelled concrete platform, plaster/brick wear, corrugated roof, hanging brass bell, moths)
// - DieselCab16x9 (riveted ALCO-style console, tick gauges, brake/throttle notch levers, 1998 back-turned saree figure, grounded passing JS4 cabin + lunging bell-puller, spark trails)
// - PuruliaRailMap16x9 (topographic Purulia plateau, Jharkhand/WB border, sleeper track spline, moving telemetry train, radar sweep HUD & 1967 lock)
// - TeaStall16x9 (Kotshila yard twilight stall, steaming clay kulhads, hanging lanterns, vintage trunk, background freight coach)
// - BegunkodorPlatform16x9 (1967 dusk, departing passenger train, detailed mud toes + chain-link/barbed fence + dusty torch beam, 5:30 dawn box, newspaper cutout + chain padlock boycott, 2009 inaugurate glow)
// - MasterOffice16x9 (curling leather ledger pages + fountain pen + green lamp, tongue-groove plank door + sliding kundi bolt + hand turning key, Roman-numeral clock -> 11:47 + splintering 5-claw JS2)
// - SignalCabin16x9 (quadrant lever plates + latch grips, condensation wipe arc, back-arching draped white saree + streaming wet hair glide, door-crack hair & fingers JS3)
// - PlatformStandoffClimax16x9 (organic hunched clawed track entities, dropping 4-limb sprint JS5, receding twin tail lights, anatomical bloody/wet hand smear on cab pane for 11:47 sting).
import React from 'react';
import { noise2D } from '@remotion/noise';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * clamp01(p);
const nz = (k: string, t: number) => noise2D(k, t, 0);

const SoftLightPool: React.FC<{
  id: string;
  cx: number;
  cy: number;
  rx: number;
  ry?: number;
  color?: string;
  opacity?: number;
}> = ({ id, cx, cy, rx, ry = rx, color = '#ffd570', opacity = 0.45 }) => (
  <g>
    <defs>
      <radialGradient id={id} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={color} stopOpacity={opacity} />
        <stop offset="45%" stopColor={color} stopOpacity={opacity * 0.42} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} />
  </g>
);

const NightSky16x9: React.FC<{
  t: number;
  horizonY?: number;
  moonX?: number;
  moonY?: number;
  daylight?: boolean;
  dawn?: boolean;
  showHills?: boolean;
}> = ({ t, horizonY = 690, moonX = 1560, moonY = 165, daylight = false, dawn = false, showHills = true }) => {
  const skyTop = daylight ? '#4f7ea8' : dawn ? '#2a3c52' : '#0b1424';
  const skyBot = daylight ? '#7da6ca' : dawn ? '#4b6582' : '#1d2d45';
  const drift = Math.sin(t * 0.25) * 35;

  return (
    <g>
      <defs>
        <linearGradient id="rp-sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
      </defs>
      <rect width={1920} height={horizonY + 20} fill="url(#rp-sky-grad)" />
      {!daylight &&
        Array.from({ length: 34 }).map((_, i) => {
          const sx = (i * 197 + 43) % 1880 + 20;
          const sy = (i * 89 + 25) % Math.max(120, horizonY - 220) + 18;
          const tw = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.8 + i * 1.7));
          return <circle key={i} cx={sx} cy={sy} r={i % 4 === 0 ? 2.1 : 1.3} fill="#e6f0ff" opacity={dawn ? tw * 0.3 : tw} />;
        })}

      {!daylight && (
        <g transform={`translate(${moonX} ${moonY})`}>
          <SoftLightPool id="rp-moon-halo" cx={0} cy={0} rx={165} color={dawn ? '#bdd1ea' : '#cfe2ff'} opacity={dawn ? 0.16 : 0.24} />
          <circle r={54} fill="#dde8f8" opacity={dawn ? 0.45 : 0.9} />
          <circle cx={-16} cy={-12} r={11} fill="#bacbe2" opacity={0.42} />
          <circle cx={18} cy={14} r={14} fill="#b0c2db" opacity={0.35} />
          <circle cx={6} cy={-24} r={7} fill="#bacbe2" opacity={0.38} />
          <circle cx={-10} cy={22} r={6} fill="#b0c2db" opacity={0.32} />
        </g>
      )}
      {!daylight && (
        <g transform={`translate(${moonX - 110 + drift * 0.4} ${moonY + 72})`} opacity={0.22}>
          <ellipse cx={0} cy={0} rx={92} ry={16} fill="#6e86a8" />
          <ellipse cx={58} cy={-6} rx={54} ry={12} fill="#6e86a8" />
        </g>
      )}

      {showHills && (
        <g>
          <path
            d={`M -40 ${horizonY} Q 260 ${horizonY - 125} 620 ${horizonY - 68} T 1340 ${horizonY - 96} T 1960 ${horizonY - 58} V ${horizonY + 20} H -40 Z`}
            fill={daylight ? '#3e5e7a' : '#111c2c'}
          />
          <path
            d={`M -40 ${horizonY} Q 340 ${horizonY - 68} 780 ${horizonY - 40} T 1520 ${horizonY - 52} T 1960 ${horizonY - 25} V ${horizonY + 20} H -40 Z`}
            fill={daylight ? '#2e493d' : '#0c1522'}
          />
          {[95, 165, 1790, 1855].map((tx, idx) => {
            const lean = nz(`tr${idx}`, t * 0.6) * 4;
            return (
              <g key={tx} transform={`translate(${tx} ${horizonY - 15})`}>
                <path
                  d={`M -7 18 Q -3 -45 ${lean} -110 Q ${lean + 8} -45 7 18 Z`}
                  fill={daylight ? '#1f3328' : '#080e17'}
                />
                <ellipse cx={lean} cy={-115} rx={36 + (idx % 2) * 14} ry={28} fill={daylight ? '#253d2e' : '#09101b'} />
                <ellipse cx={lean - 18} cy={-96} rx={22} ry={18} fill={daylight ? '#253d2e' : '#09101b'} />
                <ellipse cx={lean + 18} cy={-94} rx={24} ry={18} fill={daylight ? '#253d2e' : '#09101b'} />
              </g>
            );
          })}
        </g>
      )}

      {/* Drifting low ground mist layer */}
      {!daylight && (
        <ellipse
          cx={960 + Math.sin(t * 0.4) * 180}
          cy={horizonY - 12}
          rx={920}
          ry={34}
          fill="#8fa9c9"
          opacity={0.1}
        />
      )}
    </g>
  );
};

const GravelBallastAndRails: React.FC<{
  topY: number;
  bottomY?: number;
  rail1Y: number;
  rail2Y: number;
  daylight?: boolean;
}> = ({ topY, bottomY = 1080, rail1Y, rail2Y, daylight = false }) => (
  <g>
    <rect x={0} y={topY} width={1920} height={bottomY - topY} fill={daylight ? '#332b24' : '#161310'} />
    {Array.from({ length: 44 }).map((_, i) => {
      const gx = (i * 47 + 19) % 1900;
      const gy = topY + 12 + ((i * 71) % Math.max(40, bottomY - topY - 24));
      return <ellipse key={i} cx={gx} cy={gy} rx={5 + (i % 4) * 2} ry={2.4} fill={daylight ? '#594e42' : '#2a241e'} opacity={0.75} />;
    })}
    {/* Vertical timber crossties under horizontal rails */}
    {Array.from({ length: 24 }).map((_, i) => (
      <rect
        key={i}
        x={24 + i * 80}
        y={rail1Y - 22}
        width={26}
        height={rail2Y - rail1Y + 46}
        rx={3}
        fill={daylight ? '#4f3a29' : '#2b2016'}
        stroke="#120d09"
        strokeWidth={2}
      />
    ))}
    {/* Twin steel rails with specular highlight */}
    {[rail1Y, rail2Y].map((ry, idx) => (
      <g key={idx}>
        <rect x={0} y={ry - 3} width={1920} height={11} fill={daylight ? '#5d6875' : '#4a5564'} />
        <line x1={0} y1={ry - 1} x2={1920} y2={ry - 1} stroke="#d5e2f2" strokeWidth={3} opacity={0.85} />
      </g>
    ))}
  </g>
);

const PersonFigure: React.FC<{
  x: number;
  y: number;
  s?: number;
  shirt: string;
  pants?: string;
  skin?: string;
  cap?: boolean;
  lantern?: boolean;
  torch?: boolean;
  facing?: 1 | -1;
  t?: number;
  pointDir?: boolean;
}> = ({
  x,
  y,
  s = 1,
  shirt,
  pants = '#262b36',
  skin = '#9c6b4d',
  cap = false,
  lantern = false,
  torch = false,
  facing = 1,
  t = 0,
  pointDir = false,
}) => {
  const breath = Math.sin(t * 2.2) * 1.6;
  const sw = Math.sin(t * 2.8) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      {/* Ground contact shadow */}
      <ellipse cx={0} cy={4} rx={44} ry={9} fill="#080a0e" opacity={0.55} />
      {/* Trousers & shoes */}
      <path d="M -28 -95 L -31 -6 L -6 -6 L -4 -95 Z" fill={pants} stroke="#14171f" strokeWidth={2.5} />
      <path d="M 4 -95 L 6 -6 L 31 -6 L 28 -95 Z" fill={pants} stroke="#14171f" strokeWidth={2.5} />
      <ellipse cx={-16} cy={-3} rx={17} ry={6} fill="#14161c" />
      <ellipse cx={21} cy={-3} rx={17} ry={6} fill="#14161c" />
      {/* Back arm */}
      <path d={`M -34 -192 Q -48 -148 ${pointDir ? -72 : -40} -112`} stroke={shirt} strokeWidth={16} strokeLinecap="round" fill="none" />
      {pointDir && <circle cx={-74} cy={-110} r={8} fill={skin} />}
      {/* Torso with shirt fold & leather belt */}
      <path
        d={`M -40 -94 L -45 ${-196 + breath} Q 0 ${-220 + breath} 45 ${-196 + breath} L 38 -94 Z`}
        fill={shirt}
        stroke="#16161b"
        strokeWidth={3}
      />
      <rect x={-39} y={-105} width={78} height={11} rx={2} fill="#211811" />
      <rect x={-7} y={-105} width={14} height={11} rx={2} fill="#c4943a" />
      <polygon points={`-15,${-206 + breath} 0,${-174 + breath} 15,${-206 + breath}`} fill="#1a1d24" opacity={0.38} />
      <line x1={0} y1={-174 + breath} x2={0} y2={-105} stroke="#181a20" strokeWidth={2} opacity={0.35} />
      {/* Neck & expressive head */}
      <rect x={-11} y={-224 + breath} width={22} height={24} fill={skin} />
      <circle cx={0} cy={-246 + breath} r={28} fill={skin} stroke="#18110c" strokeWidth={2.5} />
      <path d={`M -28 ${-248 + breath} C -28 ${-282 + breath} 27 ${-282 + breath} 29 ${-248 + breath} C 12 ${-258 + breath} -12 ${-258 + breath} -28 ${-248 + breath} Z`} fill="#191a20" />
      <circle cx={11} cy={-245 + breath} r={3.2} fill="#1a1410" />
      <circle cx={-6} cy={-245 + breath} r={3.2} fill="#1a1410" />
      <path d={`M -4 ${-233 + breath} Q 3 ${-230 + breath} 10 ${-233 + breath}`} stroke="#3d2318" strokeWidth={2} fill="none" />
      {cap && (
        <g transform={`translate(0 ${-266 + breath})`}>
          <rect x={-31} y={-14} width={62} height={21} rx={6} fill="#eae7df" stroke="#1f2128" strokeWidth={2.2} />
          <path d="M 8 5 L 44 12 L 8 10 Z" fill="#181c24" />
          <rect x={-29} y={2} width={58} height={5} fill="#252b36" />
        </g>
      )}
      {/* Foreground arm holding lantern or torch */}
      <path d={`M 34 ${-192 + breath} Q 52 ${-155 + breath} 56 -124`} stroke={shirt} strokeWidth={16} strokeLinecap="round" fill="none" />
      <circle cx={56} cy={-122} r={8.5} fill={skin} />
      {lantern && (
        <g transform={`translate(${56 + sw * 0.4} -112) rotate(${sw * 0.8})`}>
          <SoftLightPool id={`pl-${x}`} cx={0} cy={22} rx={95} color="#ffd06b" opacity={0.46} />
          <path d="M -9 0 Q 0 -14 9 0" stroke="#2c2f38" strokeWidth={3} fill="none" />
          <rect x={-13} y={6} width={26} height={34} rx={5} fill="#ffdc7a" stroke="#362c22" strokeWidth={3} />
          <rect x={-15} y={2} width={30} height={7} rx={2} fill="#2c303a" />
          <rect x={-15} y={38} width={30} height={6} rx={2} fill="#2c303a" />
          <ellipse cx={0} cy={23} rx={4} ry={8} fill="#fff7da" />
        </g>
      )}
      {torch && (
        <g transform="translate(56 -122)">
          <rect x={0} y={-6} width={32} height={13} rx={4} fill="#363c48" stroke="#181b22" strokeWidth={2} />
          <polygon points="32,-4 285,-88 285,88 32,4" fill="#ffe99c" opacity={0.24} />
        </g>
      )}
    </g>
  );
};

// Detailed flowing back-turned white-saree railway apparition (never geometric pill/triangles!)
const WhiteSareeFigure: React.FC<{
  x: number;
  y: number;
  s?: number;
  arch?: number;
  t?: number;
  rimColor?: string;
}> = ({ x, y, s = 1, arch = 0, t = 0, rimColor = '#cfe0f5' }) => {
  const hairSway = Math.sin(t * 4.5) * 8 + arch * 0.6;
  const hemSway = Math.sin(t * 3.1) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${arch} 0 -60)`}>
      {/* Ground wisps shadow */}
      <ellipse cx={0} cy={4} rx={38} ry={8} fill="#07090d" opacity={0.62} />
      {/* Pleated flowing white saree skirt */}
      <path
        d={`M -34 -2 C -38 -65 -30 -122 -24 -152 Q 0 -164 24 -152 C 30 -122 39 -65 ${35 + hemSway} -2 Q 0 5 -34 -2 Z`}
        fill="#eaedf5"
        stroke="#5c6c82"
        strokeWidth={3}
      />
      {/* Saree pleat vertical folds */}
      <path d={`M -12 -148 Q -15 -72 ${-14 + hemSway * 0.4} -2`} stroke="#9eb0c6" strokeWidth={2.5} fill="none" />
      <path d={`M 6 -150 Q 9 -70 ${10 + hemSway * 0.5} -2`} stroke="#8b9eb8" strokeWidth={2.5} fill="none" />
      {/* Draped saree pallu over left shoulder */}
      <path d="M -28 -154 L 28 -106 L 26 -78 L -30 -130 Z" fill="#ffffff" stroke="#7d90aa" strokeWidth={2.4} opacity={0.95} />
      {/* Crimson blouse edge & pale bony shoulders */}
      <path d="M -27 -152 Q 0 -166 27 -152 L 24 -138 Q 0 -145 -24 -138 Z" fill="#6b1d25" />
      {/* Gaunt pale arms held slightly outward */}
      <path d="M -27 -146 Q -44 -105 -38 -62" stroke="#d5dde8" strokeWidth={9} strokeLinecap="round" fill="none" />
      <path d="M 27 -146 Q 44 -105 39 -62" stroke="#d5dde8" strokeWidth={9} strokeLinecap="round" fill="none" />
      {/* Head tilted unnaturally with narrow parted raven hair revealing shoulders */}
      <circle cx={0} cy={-184} r={21} fill="#14161c" stroke={rimColor} strokeWidth={1.8} strokeOpacity={0.6} />
      <path
        d={`M -18 -186 C -22 -136 -18 -75 ${-12 + hairSway} -36 Q -2 -55 ${2 + hairSway * 0.4} -28 Q 10 -55 ${15 + hairSway} -38 C 19 -75 21 -136 18 -186 Z`}
        fill="#080a0f"
      />
      {/* Straggler loose hair wisps */}
      <path d={`M -14 -140 Q -24 -88 ${-26 + hairSway * 1.1} -48`} stroke="#0b0d13" strokeWidth={3} fill="none" />
      <path d={`M 14 -140 Q 24 -88 ${26 + hairSway * 1.1} -52`} stroke="#0b0d13" strokeWidth={3} fill="none" />
    </g>
  );
};

// Detailed Indian Railways Passenger Coach / Train Assembly (never a plain blue box!)
const IndianTrain16x9: React.FC<{
  x: number;
  y: number;
  t: number;
  lengthCoaches?: number;
  isExpressBlur?: boolean;
  tailLampOn?: boolean;
  litWindows?: boolean;
  boardText?: string;
}> = ({ x, y, t, lengthCoaches = 2, isExpressBlur = false, tailLampOn = true, litWindows = true, boardText = 'KOTSHILA–MURI PASSENGER' }) => {
  const coachW = 540;
  const totalW = coachW * lengthCoaches;
  const blink = 0.55 + 0.45 * Math.sin(t * 8);

  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: lengthCoaches }).map((_, ci) => {
        const cx = -totalW + ci * coachW;
        const isLast = ci === lengthCoaches - 1;
        return (
          <g key={ci} transform={`translate(${cx} 0)`}>
            {/* Bogie undercarriage & 4 steel wheels */}
            <rect x={28} y={196} width={155} height={24} rx={5} fill="#161920" />
            <rect x={355} y={196} width={155} height={24} rx={5} fill="#161920" />
            {[64, 146, 392, 474].map((wx, wi) => (
              <g key={wi} transform={`translate(${wx} 218)`}>
                <circle r={19} fill="#252c38" stroke="#98a8bc" strokeWidth={4} />
                <circle r={6} fill="#6f7c8f" />
              </g>
            ))}
            {/* ICF blue fluted coach shell */}
            <rect x={4} y={10} width={coachW - 12} height={192} rx={12} fill="#193963" stroke="#0b182b" strokeWidth={4} />
            {/* Curved roof & rain vents */}
            <path d={`M 8 18 Q ${coachW / 2} 0 ${coachW - 14} 18 Z`} fill="#2d3c52" />
            <rect x={6} y={42} width={coachW - 16} height={10} fill="#e8c23c" />
            <rect x={6} y={142} width={coachW - 16} height={12} fill="#e8c23c" />
            {/* Horizontal ICF side flute seams */}
            {[158, 168, 178].map((fy) => (
              <line key={fy} x1={10} y1={fy} x2={coachW - 18} y2={fy} stroke="#0f2340" strokeWidth={2} />
            ))}
            {/* Coach Doors (left & right vestibule) */}
            {[24, coachW - 76].map((dx, di) => (
              <g key={di}>
                <rect x={dx} y={56} width={44} height={138} rx={4} fill="#132a4a" stroke="#0a1628" strokeWidth={3} />
                <rect x={dx + 10} y={70} width={24} height={38} rx={2} fill="#ffe49e" opacity={litWindows ? 0.55 : 0.12} />
                <line x1={dx - 4} y1={95} x2={dx - 4} y2={155} stroke="#cad6e6" strokeWidth={3} />
              </g>
            ))}
            {/* Recessed passenger windows with steel safety bars */}
            {Array.from({ length: 5 }).map((_, wi) => {
              const wx = 88 + wi * 70;
              return (
                <g key={wi}>
                  <rect
                    x={wx}
                    y={64}
                    width={54}
                    height={56}
                    rx={4}
                    fill={litWindows && (wi + ci) % 3 !== 1 ? '#ffd87e' : '#0f1c2e'}
                    stroke="#0b1524"
                    strokeWidth={3}
                    opacity={isExpressBlur ? 0.92 : 0.85}
                  />
                  {[0, 1, 2].map((bi) => (
                    <line key={bi} x1={wx + 8} y1={77 + bi * 14} x2={wx + 46} y2={77 + bi * 14} stroke="#1a222e" strokeWidth={2.5} />
                  ))}
                </g>
              );
            })}
            {/* Destination Nameplate */}
            <rect x={130} y={154} width={280} height={22} rx={3} fill="#ebe4d2" stroke="#181c24" strokeWidth={2} />
            <text x={270} y={170} textAnchor="middle" fill="#18181c" fontSize={12} fontWeight={900} fontFamily="sans-serif">
              {boardText}
            </text>
            {/* Vestibule rubber coupler between coaches */}
            {!isLast && <rect x={coachW - 10} y={32} width={16} height={154} fill="#11141b" />}
            {/* Last Coach Guard X Plate & Flashing Tail Lamp */}
            {isLast && tailLampOn && (
              <g>
                <rect x={coachW - 40} y={75} width={28} height={60} rx={3} fill="#e8c23a" stroke="#14161b" strokeWidth={2} />
                <line x1={coachW - 36} y1={80} x2={coachW - 16} y2={130} stroke="#c81d25" strokeWidth={5} />
                <line x1={coachW - 16} y1={80} x2={coachW - 36} y2={130} stroke="#c81d25" strokeWidth={5} />
                <SoftLightPool id="tr-tail" cx={coachW - 12} cy={156} rx={58} color="#ff2a32" opacity={0.55 * blink} />
                <circle cx={coachW - 12} cy={156} r={10} fill="#ff4852" stroke="#18080a" strokeWidth={2.5} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

// Detailed Towering Track Phantom (no bowling-pin oval/straight bars!)
const ToweringTrackEntity: React.FC<{
  x: number;
  y: number;
  t: number;
  s?: number;
  bend?: number;
  dropChase?: number;
}> = ({ x, y, t, s = 1, bend = 0, dropChase = 0 }) => {
  const sway = Math.sin(t * 2.4) * 11;
  const hunch = dropChase > 0.2 ? lerp(0, 150, dropChase) : bend * 38;
  const tremble = nz(`ent-${x}`, t * 9) * 3;
  return (
    <g transform={`translate(${x + tremble} ${y + dropChase * 115}) scale(${s * (1 + dropChase * 0.24)})`}>
      {/* Organic tattered shrouded figure with soft flowing mist hem */}
      <path
        d={`M -54 10 C -48 -125 -42 -290 -44 -345 C -96 -455 -108 -548 ${-40 + hunch} -595 C -60 -638 -42 -704 2 -708 C 44 -712 62 -642 36 -595 C 106 -552 94 -450 48 -335 L 54 -115 C 56 -35 58 2 64 16 Q 28 24 0 12 Q -28 24 -54 10 Z`}
        fill="#06080c"
        stroke="#d62832"
        strokeOpacity={0.34}
        strokeWidth={3}
      />
      {/* Crooked spine & cloak fold highlights */}
      <path d={`M ${-18 + hunch * 0.25} -565 Q -32 -410 -34 -95`} stroke="#202838" strokeWidth={4} fill="none" opacity={0.62} />
      <path d={`M ${22 + hunch * 0.25} -565 Q 32 -410 34 -95`} stroke="#202838" strokeWidth={4} fill="none" opacity={0.62} />
      {/* Wide reaching gaunt predator arms with curved bony anatomy & asymmetrical scythe claws */}
      {[-1, 1].map((sd) => {
        const shX = sd * 60 + hunch * 0.2;
        const shY = -552;
        const elbowX = sd * (152 + bend * sd * 14);
        const elbowY = -442 + sway * sd * 0.35;
        const wristX = sd * (132 + sway * 0.65) + bend * 24;
        const wristY = -265;
        return (
          <g key={sd}>
            <path
              d={`M ${shX} ${shY} Q ${elbowX} ${elbowY} ${wristX} ${wristY}`}
              stroke="#07090e"
              strokeWidth={19}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${shX} ${shY} Q ${elbowX} ${elbowY} ${wristX} ${wristY}`}
              stroke="#d62832"
              strokeOpacity={0.28}
              strokeWidth={2}
              fill="none"
            />
            <ellipse cx={wristX} cy={wristY + 5} rx={13} ry={15} fill="#0e1118" />
            {[-14, -5, 5, 14].map((dx, j) => {
              const tipX = wristX + dx * 1.8 + sd * 12;
              const tipY = wristY + 68 + (j % 2) * 18;
              return (
                <path
                  key={j}
                  d={`M ${wristX + dx * 0.7} ${wristY + 10} Q ${wristX + dx * 1.6} ${wristY + 40} ${tipX} ${tipY}`}
                  stroke="#5d687b"
                  strokeWidth={4.2 - j * 0.3}
                  strokeLinecap="round"
                  fill="none"
                />
              );
            })}
          </g>
        );
      })}
      {/* Sunken hood & wild wisps + glowing red pinpoint eyes */}
      <path d={`M ${-34 + hunch * 0.3} -675 C ${-52 + hunch * 0.3} -610 -50 -520 -34 -465 L 34 -465 C 50 -520 52 -610 ${34 + hunch * 0.3} -675 Z`} fill="#030407" />
      <SoftLightPool id={`ey-${x}`} cx={hunch * 0.3} cy={-642} rx={52} ry={22} color="#ff202b" opacity={0.36} />
      <ellipse cx={-16 + hunch * 0.32} cy={-642} rx={7} ry={5} fill="#ff3b45" />
      <ellipse cx={16 + hunch * 0.32} cy={-642} rx={7} ry={5} fill="#ff3b45" />
      <circle cx={-16 + hunch * 0.32} cy={-642} r={2.3} fill="#fff2f2" />
      <circle cx={16 + hunch * 0.32} cy={-642} r={2.3} fill="#fff2f2" />
    </g>
  );
};

export const StationBoard: React.FC<{ x: number; y: number; s?: number; lit?: number; fresh?: boolean }> = ({
  x,
  y,
  s = 1,
  lit = 1,
  fresh = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.45 + 0.55 * clamp01(lit)}>
    <rect x={-194} y={0} width={14} height={162} fill="#252830" stroke="#111318" strokeWidth={2} />
    <rect x={180} y={0} width={14} height={162} fill="#252830" stroke="#111318" strokeWidth={2} />
    <rect x={-214} y={-54} width={428} height={110} rx={6} fill={fresh ? '#ffd32c' : '#deb128'} stroke="#18181c" strokeWidth={6} />
    <rect x={-205} y={-45} width={410} height={92} rx={3} fill="none" stroke="#18181c" strokeWidth={2} opacity={0.5} />
    <text x={0} y={-8} textAnchor="middle" fill="#121216" fontSize={36} fontWeight={900} fontFamily="sans-serif">
      बेगुनकोदोर
    </text>
    <text x={0} y={35} textAnchor="middle" fill="#121216" fontSize={26} fontWeight={900} letterSpacing={2} fontFamily="sans-serif">
      BEGUNKODOR
    </text>
  </g>
);

const StationBuilding: React.FC<{
  t: number;
  lit?: number;
  boardedDoor?: boolean;
  showPeople?: boolean;
  bellSwing?: number;
  fresh2009?: boolean;
  daylight?: boolean;
}> = ({ t, lit = 1, boardedDoor = false, showPeople = false, bellSwing = 0, fresh2009 = false, daylight = false }) => (
  <g>
    {/* Concrete station platform apron + bevel curb + yellow safety edge */}
    <rect x={0} y={690} width={1920} height={128} fill={daylight ? '#69707a' : '#40454e'} />
    <rect x={0} y={690} width={1920} height={10} fill="#1e2228" opacity={0.55} />
    <rect x={0} y={818} width={1920} height={15} fill="#e8bf2e" />
    <GravelBallastAndRails topY={833} rail1Y={912} rail2Y={998} daylight={daylight} />

    {/* Main masonry station building */}
    <rect x={230} y={300} width={1460} height={390} fill={fresh2009 ? '#d4b88e' : '#b29876'} stroke="#2c241b" strokeWidth={6} />
    {/* Weathered horizontal siding + damp base monsoon moss */}
    {Array.from({ length: 6 }).map((_, i) => (
      <line key={i} x1={230} y1={355 + i * 56} x2={1690} y2={355 + i * 56} stroke="#90785a" strokeWidth={2} opacity={0.42} />
    ))}
    {!fresh2009 && (
      <g opacity={0.38}>
        <rect x={232} y={642} width={1456} height={46} fill="#363c2c" />
        <path d="M 310 350 L 315 395 L 302 425" stroke="#473b2d" strokeWidth={3} fill="none" />
        <path d="M 1210 315 L 1222 365 L 1205 405" stroke="#473b2d" strokeWidth={3} fill="none" />
      </g>
    )}
    {/* Corrugated pitched roof with eaves & iron roof ribs */}
    <polygon points="165,300 1755,300 1705,230 215,230" fill="#4f372b" stroke="#24160e" strokeWidth={4} />
    {Array.from({ length: 24 }).map((_, i) => (
      <line key={i} x1={225 + i * 62} y1={230} x2={185 + i * 64} y2={300} stroke="#2b1b13" strokeWidth={3} opacity={0.55} />
    ))}
    <StationBoard x={960} y={136} s={1.12} lit={1} fresh={fresh2009} />

    {/* Hanging Dome Platform Lamps + Warm Pools */}
    {[440, 960, 1480].map((bx, i) => (
      <g key={i}>
        {!daylight && <SoftLightPool id={`st-l${i}`} cx={bx} cy={465} rx={290} ry={240} opacity={0.46 * lit} />}
        <path d={`M ${bx - 18} 322 Q ${bx} 308 ${bx + 18} 322 Z`} fill="#2c3038" />
        <circle cx={bx} cy={325} r={10} fill="#fff3be" />
      </g>
    ))}

    {/* Paneled Wooden Door with brass handle */}
    <rect x={370} y={405} width={165} height={285} fill="#4a3121" stroke="#1f140c" strokeWidth={5} />
    <rect x={388} y={425} width={129} height={112} fill="#3c2618" stroke="#28180e" strokeWidth={3} />
    <rect x={388} y={555} width={129} height={116} fill="#3c2618" stroke="#28180e" strokeWidth={3} />
    <circle cx={512} cy={550} r={7} fill="#d4a038" />

    {/* Ticket Counter Window + Barred Grill + Hindi Header */}
    <rect x={625} y={362} width={230} height={32} rx={3} fill="#252930" />
    <text x={740} y={385} textAnchor="middle" fill="#ffd54a" fontSize={19} fontWeight={900} fontFamily="sans-serif">
      टिकट घर · TICKET
    </text>
    <rect x={630} y={395} width={220} height={155} fill="#2a1f19" stroke="#1a120d" strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((bi) => (
      <line key={bi} x1={665 + bi * 38} y1={395} x2={665 + bi * 38} y2={550} stroke="#14161b" strokeWidth={5} />
    ))}

    {/* Nailed Wooden Planks + Iron Chain Padlock when Boycotted */}
    {boardedDoor && (
      <g>
        <line x1={356} y1={482} x2={548} y2={624} stroke="#784a27" strokeWidth={16} />
        <line x1={356} y1={624} x2={548} y2={482} stroke="#784a27" strokeWidth={16} />
        <circle cx={368} cy={491} r={3} fill="#181c22" />
        <circle cx={536} cy={615} r={3} fill="#181c22" />
        {/* Iron chain loop + keyhole padlock */}
        <path d="M 380 553 Q 452 572 524 553" stroke="#5c6673" strokeWidth={8} strokeDasharray="10 6" fill="none" />
        <rect x={432} y={538} width={44} height={48} rx={6} fill="#9c7a32" stroke="#1e1508" strokeWidth={4} />
        <path d="M 441 538 V 520 C 441 507 467 507 467 520 V 538" stroke="#788494" strokeWidth={7} fill="none" />
        <circle cx={454} cy={558} r={4} fill="#181209" />
        <rect x={452} y={560} width={4} height={10} fill="#181209" />
      </g>
    )}

    {/* Slatted Wooden Platform Bench */}
    <rect x={1080} y={555} width={280} height={14} rx={3} fill="#72563c" stroke="#2c1d11" strokeWidth={3} />
    <rect x={1080} y={572} width={280} height={12} rx={3} fill="#5e452f" stroke="#2c1d11" strokeWidth={2.5} />
    <rect x={1105} y={584} width={14} height={105} fill="#252830" />
    <rect x={1320} y={584} width={14} height={105} fill="#252830" />

    {/* Swinging Brass Bell on Iron Post */}
    <g transform="translate(1590 300)">
      <rect x={-8} y={0} width={16} height={390} fill="#2a303a" />
      <path d="M -30 48 Q 0 28 0 65" stroke="#2a303a" strokeWidth={6} fill="none" />
      <g transform={`rotate(${bellSwing || Math.sin(t * 2) * (showPeople ? 2 : 14)} 0 85)`}>
        <path d="M -38 124 Q -20 75 0 75 Q 20 75 38 124 Z" fill="#e2aa32" stroke="#5c3d0c" strokeWidth={3} />
        <circle cx={0} cy={127} r={7} fill="#5c3d0c" />
        <line x1={0} y1={127} x2={0} y2={245} stroke="#785636" strokeWidth={3} />
      </g>
    </g>

    {showPeople && (
      <g>
        <PersonFigure x={890} y={690} s={0.95} shirt="#e6e2d8" pants="#363942" cap torch t={t} />
        <PersonFigure x={1015} y={690} s={0.9} shirt="#4b6885" pants="#252b36" lantern facing={-1} t={t} />
      </g>
    )}
  </g>
);

// ---------- 1. Diesel Locomotive Cab POV (Fixes passing station horizon, cab frame, 1998 track figure, sparks) ----------

export const DieselCab16x9: React.FC<{
  t: number;
  speedKmh?: number;
  headlightFlicker?: number;
  signalGreen?: number;
  sharmaTrackFig?: number;
  assistantLean?: number;
  radioStatic?: number;
  fogOpacity?: number;
  showStationPass?: number;
  cabWindowLunge?: number;
  handThump?: number;
  brakeSparks?: number;
  cabInteriorDark?: number;
}> = ({
  t,
  speedKmh = 74,
  headlightFlicker = 0,
  signalGreen = 0,
  sharmaTrackFig = 0,
  assistantLean = 0,
  radioStatic = 0,
  fogOpacity = 0,
  showStationPass = 0,
  cabWindowLunge = 0,
  handThump = 0,
  brakeSparks = 0,
  cabInteriorDark = 0,
}) => {
  const vibe = nz('cabv', t * 18) * (speedKmh > 10 ? 3.2 : 0.7);
  const beamPow = headlightFlicker > 0.1 ? 0.45 + 0.55 * Math.sin(t * 48) : 1;
  const trackShift = (t * (speedKmh * 3.2)) % 140;
  const wiperDeg = Math.sin(t * 3.6) * 28;
  const speedAngle = -115 + clamp01(speedKmh / 100) * 230;

  return (
    <g transform={`translate(0 ${vibe})`}>
      <defs>
        <radialGradient id="rp1-beam" cx={960} cy={410} r={860} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff7d8" stopOpacity={0.78 * beamPow} />
          <stop offset="48%" stopColor="#8fa8c8" stopOpacity={0.3 * beamPow} />
          <stop offset="100%" stopColor="#0e1624" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="rp1-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d1626" />
          <stop offset="65%" stopColor="#1b2940" />
          <stop offset="100%" stopColor="#263348" />
        </linearGradient>
      </defs>

      <rect width={1920} height={1080} fill="url(#rp1-sky)" />
      {/* Stars & Textured Moon */}
      {Array.from({ length: 18 }).map((_, i) => (
        <circle key={i} cx={(i * 213 + 70) % 1800} cy={(i * 67 + 25) % 240} r={1.6} fill="#dce8fa" opacity={0.45} />
      ))}
      <g transform="translate(1545 170)">
        <SoftLightPool id="cab-mh" cx={0} cy={0} rx={135} color="#cfe0f8" opacity={0.22} />
        <circle r={52} fill="#dde8f7" opacity={0.85} />
        <circle cx={-12} cy={-10} r={10} fill="#b8cadf" opacity={0.4} />
        <circle cx={14} cy={12} r={13} fill="#b0c2da" opacity={0.35} />
      </g>

      {/* Distant Purulia ridges & treeline Silhouettes */}
      <path d="M 0 432 Q 320 355 680 412 T 1360 385 T 1920 422 V 560 H 0 Z" fill="#131c2b" />
      <polygon points="0,1080 680,435 1240,435 1920,1080" fill="#181f2b" />
      {/* Roadside ballast gravel slope */}
      <polygon points="0,1080 735,435 1185,435 1920,1080" fill="#212731" />
      <ellipse cx={960} cy={555} rx={790} ry={345} fill="url(#rp1-beam)" />

      {/* Passing dark trees & telegraph masts flanking tracks */}
      {Array.from({ length: 4 }).map((_, i) => {
        const d = ((i * 250 + t * speedKmh * 2.4) % 1000) / 1000;
        const sc = 0.25 + d * 1.1;
        const side = i % 2 === 0 ? -1 : 1;
        const px = 960 + side * (220 + d * d * 780);
        const py = 435 + d * d * 420;
        return (
          <g key={i} transform={`translate(${px} ${py}) scale(${sc})`} opacity={0.78}>
            <rect x={-5} y={-140} width={10} height={140} fill="#141922" />
            <line x1={-28} y1={-125} x2={28} y2={-125} stroke="#2a3140" strokeWidth={4} />
          </g>
        );
      })}

      {/* Receding Steel Rails & Timber Sleepers */}
      {Array.from({ length: 12 }).map((_, i) => {
        const d = ((i * 140 + trackShift) % 1680) / 1680;
        const y = 440 + d * d * 640;
        const w = 160 + d * d * 1160;
        return (
          <rect
            key={i}
            x={960 - w / 2}
            y={y - (2 + d * 6)}
            width={w}
            height={5 + d * 12}
            rx={2}
            fill="#473c33"
            opacity={0.88}
          />
        );
      })}
      <line x1={875} y1={438} x2={340} y2={1080} stroke="#a6b9cf" strokeWidth={9} />
      <line x1={1045} y1={438} x2={1580} y2={1080} stroke="#a6b9cf" strokeWidth={9} />

      {/* Yellow KM Milepost 387 */}
      {(() => {
        const d = ((t * speedKmh * 1.8) % 800) / 800;
        return (
          <g transform={`translate(${760 - d * d * 520} ${445 + d * d * 320}) scale(${0.35 + d * 0.9})`} opacity={0.88}>
            <rect x={-16} y={-40} width={32} height={58} rx={4} fill="#e8c23a" stroke="#18181c" strokeWidth={2.5} />
            <text x={0} y={-6} textAnchor="middle" fill="#141418" fontSize={14} fontWeight={900}>387</text>
          </g>
        );
      })()}

      {/* Semaphore Signal */}
      <g transform="translate(1310 215)">
        <rect x={-7} y={0} width={14} height={240} fill="#505866" />
        <g transform={`rotate(${signalGreen > 0.5 ? -38 : 0} 0 42)`}>
          <rect x={0} y={32} width={88} height={22} rx={4} fill={signalGreen > 0.5 ? '#2ec95d' : '#df2935'} stroke="#12161c" strokeWidth={2} />
        </g>
        <SoftLightPool id="sig-gl" cx={0} cy={42} rx={52} color={signalGreen > 0.5 ? '#3cff7a' : '#ff323e'} opacity={0.48} />
        <circle cx={0} cy={42} r={14} fill={signalGreen > 0.5 ? '#3cff7a' : '#ff323e'} />
      </g>

      {/* 1998 Back-Turned White-Saree Figure visible inside left windshield pane (x=865 avoids center pillar!) */}
      {sharmaTrackFig > 0.05 && sharmaTrackFig < 0.92 && (
        <WhiteSareeFigure x={862} y={485 + sharmaTrackFig * 125} s={0.44 + sharmaTrackFig * 0.62} t={t} />
      )}

      {/* Drifting December mountain mist */}
      {fogOpacity > 0.05 && (
        <SoftLightPool id="cab-fog" cx={960 + Math.sin(t * 0.8) * 140} cy={500} rx={820} ry={155} color="#adc2de" opacity={fogOpacity * 0.25} />
      )}

      {/* Grounded Wayside Begunkodor Platform & Cabin on RIGHT side of rails */}
      {showStationPass > 0.05 && (() => {
        const p = clamp01(showStationPass);
        const sc = 0.54 + p * 0.62;
        const gx = lerp(1280, 1480, p);
        const gy = lerp(455, 580, p);
        return (
          <g transform={`translate(${gx} ${gy}) scale(${sc})`}>
            <polygon points="-360,90 520,90 620,260 -420,260" fill="#464d59" stroke="#242932" strokeWidth={4} />
            <line x1={-400} y1={248} x2={600} y2={248} stroke="#ecc02c" strokeWidth={9} />
            <rect x={-230} y={-155} width={660} height={245} fill="#b8986c" stroke="#261d14" strokeWidth={5} />
            <polygon points="-255,-155 460,-155 430,-205 -225,-205" fill="#4a3228" />
            <SoftLightPool id="stpass-gl" cx={-20} cy={-25} rx={165} color="#ffd166" opacity={0.45} />
            <rect x={-110} y={-88} width={180} height={122} fill="#ffcf6b" stroke="#241a12" strokeWidth={5} />
            <line x1={-20} y1={-88} x2={-20} y2={34} stroke="#36281c" strokeWidth={4} />
            <line x1={-110} y1={-27} x2={70} y2={-27} stroke="#36281c" strokeWidth={4} />
            <line x1={120} y1={-155} x2={120} y2={-15} stroke="#785838" strokeWidth={5} />
            <path d="M 102 -120 Q 120 -145 138 -120 Z" fill="#e2aa32" />
            {cabWindowLunge > 0.02 ? (
              <g opacity={0.4 + 0.6 * clamp01(cabWindowLunge * 1.6)}>
                {/* Reached gaunt arm pulling rope outside cabin window */}
                <path d="M 48 -30 Q 88 -42 120 -35" stroke="#181b24" strokeWidth={14} strokeLinecap="round" fill="none" />
                <path d="M 120 -35 L 142 -22 M 120 -35 L 144 -36 M 120 -35 L 140 -48" stroke="#e4ecf8" strokeWidth={4} strokeLinecap="round" />
                {/* Shadowed female apparition silhouette slamming onto backlit pane */}
                <path d="M -68 34 C -74 -20 -58 -76 -18 -78 C 22 -80 42 -25 32 34 Z" fill="#0d0f15" />
                <ellipse cx={-34} cy={-38} rx={7} ry={5} fill="#ff3b45" />
                <ellipse cx={-4} cy={-38} rx={7} ry={5} fill="#ff3b45" />
                <ellipse cx={-19} cy={-10} rx={10} ry={17} fill="#2a0a0f" />
                <path d="M -56 -58 Q -74 -18 -66 26 M 22 -56 Q 40 -15 34 28" stroke="#080a0e" strokeWidth={4.5} fill="none" />
              </g>
            ) : null}
            <StationBoard x={240} y={-95} s={0.48} lit={1} />
          </g>
        );
      })()}

      {/* Emergency brake fiery orange spark comet trails */}
      {brakeSparks > 0.1 &&
        Array.from({ length: 20 }).map((_, i) => {
          const sx = 240 + ((i * 113 + t * 540) % 1440);
          const sy = 670 - ((i * 59 + t * 340) % 240);
          return (
            <g key={i} opacity={0.9 * brakeSparks}>
              <line x1={sx} y1={sy} x2={sx + (i % 2 === 0 ? -18 : 18)} y2={sy + 26} stroke="#ff8f24" strokeWidth={4} strokeLinecap="round" />
              <circle cx={sx} cy={sy} r={3.5} fill="#fff3b8" />
            </g>
          );
        })}

      {/* Dual Pantograph Windshield Wipers (clean parallel wiper blade along base glass, zero T-poles!) */}
      {[520, 1400].map((wx, wi) => {
        const tx = wx + Math.sin((wiperDeg * Math.PI) / 180) * 320;
        const ty = 680 - Math.cos((wiperDeg * Math.PI) / 180) * 320;
        const vx = (tx - wx) * 0.42;
        const vy = (ty - 680) * 0.42;
        return (
          <g key={wi}>
            <line x1={wx} y1={680} x2={tx} y2={ty} stroke="#141820" strokeWidth={6} strokeLinecap="round" opacity={0.78} />
            <line x1={tx - vx} y1={ty - vy} x2={tx + vx * 0.14} y2={ty + vy * 0.14} stroke="#0b0d12" strokeWidth={11} strokeLinecap="round" opacity={0.86} />
          </g>
        );
      })}

      {/* 1998 Co-Pilot leaning silhouette */}
      {assistantLean > 0.05 && (
        <g transform="translate(1545 520)" opacity={clamp01(assistantLean * 1.4)}>
          <path d="M -58 155 L -44 -42 Q 0 -64 44 -42 L 58 155 Z" fill="#181e29" stroke="#2c3545" strokeWidth={3} />
          <circle cx={0} cy={-92} r={40} fill="#141822" />
          <rect x={-32} y={-122} width={58} height={16} rx={5} fill="#252c38" />
          <path d="M -25 40 L -75 -15" stroke="#181e29" strokeWidth={18} strokeLinecap="round" />
        </g>
      )}

      {/* Cab Riveted Window Pillar Frame & Control Desk */}
      <path
        d="M 0 0 H 1920 V 1080 H 0 Z M 110 75 V 680 H 925 V 75 Z M 995 75 V 680 H 1810 V 75 Z"
        fillRule="evenodd"
        fill={cabInteriorDark > 0.5 ? '#0f131b' : '#222934'}
      />
      <rect x={110} y={75} width={815} height={605} fill="none" stroke="#364254" strokeWidth={5} />
      <rect x={995} y={75} width={815} height={605} fill="none" stroke="#364254" strokeWidth={5} />
      {/* Overhead steel grab rail */}
      <rect x={140} y={24} width={680} height={12} rx={6} fill="#3a4556" />

      {/* Lower Control Console Desk */}
      <rect x={0} y={670} width={1920} height={410} fill={cabInteriorDark > 0.5 ? '#0d1017' : '#1b212a'} stroke="#364152" strokeWidth={6} />
      <g transform="translate(960 850)" opacity={cabInteriorDark > 0.5 ? 0.35 : 1}>
        <rect x={-510} y={-115} width={1020} height={230} rx={18} fill="#141820" stroke="#455163" strokeWidth={5} />
        {[-345, -175].map((gx, i) => (
          <g key={i} transform={`translate(${gx} -10)`}>
            <circle r={56} fill="#1e242e" stroke="#8090a6" strokeWidth={4} />
            <circle r={47} fill="#2b2416" opacity={0.85} />
            <path d="M -32 -28 A 40 40 0 0 1 28 -30" stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.18} />
            <line x1={0} y1={0} x2={26 - i * 10} y2={-28} stroke="#ff9a3d" strokeWidth={4} strokeLinecap="round" />
            <circle r={5} fill="#9aa8ba" />
          </g>
        ))}
        {/* Speedometer Gauge */}
        <g transform="translate(0 -10)">
          <circle r={58} fill="#1e242e" stroke="#8090a6" strokeWidth={4.5} />
          <circle r={49} fill="#2b2416" opacity={0.88} />
          {Array.from({ length: 7 }).map((_, ti) => {
            const ang = ((-105 + ti * 35) * Math.PI) / 180;
            return (
              <line
                key={ti}
                x1={Math.sin(ang) * 38}
                y1={-Math.cos(ang) * 38}
                x2={Math.sin(ang) * 46}
                y2={-Math.cos(ang) * 46}
                stroke="#d6c598"
                strokeWidth={2.5}
              />
            );
          })}
          <line x1={0} y1={0} x2={Math.sin((speedAngle * Math.PI) / 180) * 38} y2={-Math.cos((speedAngle * Math.PI) / 180) * 38} stroke="#ff4852" strokeWidth={5} strokeLinecap="round" />
          <circle r={6} fill="#cfd9e6" />
        </g>
        <text x={0} y={68} textAnchor="middle" fill="#ffd27a" fontSize={26} fontWeight={800} fontFamily="monospace">
          {Math.round(speedKmh)} KM/H
        </text>
        {/* Notched Brake & Throttle Quadrant Levers */}
        <rect x={162} y={-64} width={28} height={132} rx={6} fill="#0c0e14" stroke="#4d596b" strokeWidth={2.5} />
        <rect x={169} y={-55 + brakeSparks * 42} width={14} height={60} rx={4} fill="#8a96a8" />
        <circle cx={176} cy={-55 + brakeSparks * 42} r={24} fill="#d62839" stroke="#160a0c" strokeWidth={4} />
        <rect x={282} y={-64} width={28} height={132} rx={6} fill="#0c0e14" stroke="#4d596b" strokeWidth={2.5} />
        <rect x={289} y={-40} width={14} height={60} rx={4} fill="#8a96a8" />
        <circle cx={297} cy={-40} r={22} fill="#e8a33d" stroke="#160a0c" strokeWidth={4} />
      </g>

      {/* Cab Walkie-Talkie Static Unit */}
      {radioStatic > 0.05 && (
        <g transform="translate(245 855)">
          <rect x={-130} y={-68} width={260} height={136} rx={12} fill="#0e141c" stroke="#4a5a73" strokeWidth={4} />
          <circle cx={-88} cy={-32} r={9} fill="#ff3640" opacity={0.5 + 0.5 * Math.sin(t * 28)} />
          <text x={15} y={-26} textAnchor="middle" fill="#ff5a64" fontSize={20} fontWeight={800} fontFamily="monospace">
            VHF RADIO ERR
          </text>
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x={-96 + i * 16}
              y={32 - Math.abs(nz(`rd${i}`, t * 24)) * 38}
              width={9}
              height={Math.abs(nz(`rd${i}`, t * 24)) * 38 + 6}
              fill="#46e88a"
            />
          ))}
        </g>
      )}

      {/* JS1 Windshield Slap Hand Silhouette */}
      {handThump > 0.05 && (
        <g transform="translate(1410 385)" opacity={clamp01(handThump)}>
          <SoftLightPool id="slap-r" cx={0} cy={0} rx={128} color="#ff2a32" opacity={0.38} />
          <path d="M -32 80 L -22 25 L -38 -36 M -10 22 L -12 -58 M 10 22 L 14 -60 M 30 28 L 42 -34 M -44 45 L -74 5" stroke="#d8e3f0" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.85} />
          <path d="M -28 24 C -28 -6 28 -6 30 26 C 32 58 20 82 0 85 C -20 82 -28 58 -28 24 Z" fill="#d8e3f0" opacity={0.72} />
        </g>
      )}
    </g>
  );
};

// ---------- 2. Purulia Google Maps Satellite HUD (Sleeper track spline, telemetry ID, radar sweep, border dashed line) ----------

export const PuruliaRailMap16x9: React.FC<{ t: number; zoomProg?: number; locked1967?: number }> = ({
  t,
  zoomProg = 0.5,
  locked1967 = 0,
}) => {
  const pulse = 1 + 0.16 * Math.sin(t * 5);
  const sc = 1 + clamp01(zoomProg) * 0.42;
  const trainU = (t * 0.16) % 1;
  const trainX = lerp(240, 1680, trainU);
  const trainY = 770 - trainU * 485 - Math.sin(trainU * Math.PI) * 35;
  const radarDeg = (t * 55) % 360;

  return (
    <g>
      <rect width={1920} height={1080} fill="#11202e" />
      <g transform={`translate(960 540) scale(${sc}) translate(-960 -540)`}>
        {/* Topographic Ajodhya Hills & plateau contour bands */}
        <ellipse cx={540} cy={420} rx={520} ry={380} fill="#1b3430" opacity={0.7} />
        <ellipse cx={520} cy={410} rx={360} ry={250} fill="none" stroke="#2f574e" strokeWidth={2} opacity={0.5} />
        <ellipse cx={1380} cy={680} rx={480} ry={340} fill="#182d38" opacity={0.72} />
        {/* Subarnarekha River bend + WB / JH dashed state border */}
        <path d="M -100 780 Q 460 660 890 820 T 2020 710" stroke="#245478" strokeWidth={28} fill="none" opacity={0.75} />
        <path d="M 1180 40 Q 1140 340 1210 660 T 1140 1050" stroke="#8596aa" strokeWidth={3} strokeDasharray="14 10" fill="none" opacity={0.45} />
        {/* Map grid */}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`mh${i}`} x1={0} y1={i * 95} x2={1920} y2={i * 95} stroke="#2a4459" strokeWidth={1.5} opacity={0.45} />
        ))}
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={`mv${i}`} x1={i * 100} y1={0} x2={i * 100} y2={1080} stroke="#2a4459" strokeWidth={1.5} opacity={0.45} />
        ))}
        {/* Railway Track Spline with crosstie sleeper markings */}
        <path d="M 180 790 Q 560 600 960 520 Q 1340 445 1740 270" stroke="#8a6c16" strokeWidth={18} strokeDasharray="5 12" fill="none" opacity={0.75} />
        <path d="M 180 790 Q 560 600 960 520 Q 1340 445 1740 270" stroke="#e8b824" strokeWidth={7} fill="none" />

        {/* Radar sweep wedge centered over Begunkodor */}
        <g transform={`translate(960 520) rotate(${radarDeg})`} opacity={0.28}>
          <path d="M 0 0 L 210 -65 A 220 220 0 0 1 210 65 Z" fill="#ff3b45" />
          <circle r={220} fill="none" stroke="#ff5964" strokeWidth={1.5} strokeDasharray="8 8" />
        </g>

        {/* Animated Moving Train Marker along spline */}
        <g transform={`translate(${trainX} ${trainY})`}>
          <circle r={24} fill="#ffd54a" opacity={0.28} />
          <circle r={12} fill="#ffd54a" stroke="#181c24" strokeWidth={3.5} />
          <rect x={-32} y={-36} width={64} height={20} rx={4} fill="#141a24" stroke="#ffd54a" strokeWidth={1.5} />
          <text x={0} y={-22} textAnchor="middle" fill="#ffd54a" fontSize={12} fontWeight={800} fontFamily="monospace">SER-EXP</text>
        </g>

        <circle cx={430} cy={665} r={16} fill="#6ea4d6" stroke="#fff" strokeWidth={4} />
        <text x={430} y={722} textAnchor="middle" fill="#cfe4f7" fontSize={28} fontWeight={800} fontFamily="sans-serif">KOTSHILA JN</text>
        <circle cx={1520} cy={365} r={16} fill="#6ea4d6" stroke="#fff" strokeWidth={4} />
        <text x={1520} y={422} textAnchor="middle" fill="#cfe4f7" fontSize={28} fontWeight={800} fontFamily="sans-serif">MURI JN</text>

        <SoftLightPool id="map-p" cx={960} cy={520} rx={125 * pulse} color="#d92632" opacity={0.45} />
        <path d="M 960 520 C 920 465 920 405 960 405 C 1000 405 1000 465 960 520 Z" fill="#e62b36" stroke="#fff" strokeWidth={4} />
        <circle cx={960} cy={442} r={14} fill="#fff" />
        <rect x={690} y={260} width={540} height={122} rx={12} fill="rgba(14,20,30,0.94)" stroke="#e62b36" strokeWidth={3.5} />
        <text x={960} y={306} textAnchor="middle" fill="#ffffff" fontSize={32} fontWeight={900} fontFamily="sans-serif">BEGUNKODOR STATION</text>
        <text x={960} y={346} textAnchor="middle" fill="#ff737b" fontSize={23} fontWeight={800} fontFamily="sans-serif">
          {locked1967 > 0.3 ? '🔒 LOCKED 1967–2009 · 42 YRS SHUT' : '23.38° N, 86.08° E · Purulia, WB'}
        </text>
      </g>
      {/* Compass HUD Top Right */}
      <g transform="translate(1820 140)" opacity={0.78}>
        <circle r={34} fill="rgba(16,24,36,0.8)" stroke="#6284a8" strokeWidth={2} />
        <polygon points="0,-24 -7,0 7,0" fill="#ff4752" />
        <polygon points="0,24 -7,0 7,0" fill="#cfe4f7" />
        <text x={0} y={-42} textAnchor="middle" fill="#cfe4f7" fontSize={16} fontWeight={800}>N</text>
      </g>
    </g>
  );
};

// ---------- 3. Purulia Station Tea Stall (Richer night yard, kettle spout, jars, pointing vendor & archive trunk) ----------

export const TeaStall16x9: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <NightSky16x9 t={t} horizonY={660} moonX={1680} moonY={150} />
    <rect y={660} width={1920} height={420} fill="#28211b" />
    {/* Distant parked freight coach on Kotshila siding */}
    <g transform="translate(1060 440) scale(0.8)" opacity={0.42}>
      <IndianTrain16x9 x={720} y={0} t={t} lengthCoaches={1} tailLampOn={false} litWindows={false} boardText="KOTSHILA YARD" />
    </g>
    {/* Wooden corrugated tea shack */}
    <rect x={220} y={240} width={680} height={490} fill="#3d2b1f" stroke="#1c120b" strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((bi) => (
      <line key={bi} x1={220} y1={295 + bi * 48} x2={900} y2={295 + bi * 48} stroke="#241810" strokeWidth={2.5} opacity={0.55} />
    ))}
    <polygon points="175,240 945,240 895,172 225,172" fill="#543828" stroke="#1c120b" strokeWidth={4} />
    {/* Biscuit glass jars on back shelf */}
    <rect x={280} y={395} width={220} height={10} fill="#5e4028" />
    {[305, 355, 405].map((jx, ji) => (
      <g key={ji}>
        <rect x={jx} y={352} width={34} height={43} rx={5} fill="#88a6c4" opacity={0.45} stroke="#2a303a" strokeWidth={2} />
        <rect x={jx + 3} y={346} width={28} height={8} rx={2} fill="#9e3636" />
      </g>
    ))}
    <SoftLightPool id="tea-l" cx={560} cy={360} rx={300} ry={255} color="#ffcf6b" opacity={0.46} />
    <circle cx={560} cy={275} r={14} fill="#fff3c4" />
    <PersonFigure x={645} y={665} s={0.9} shirt="#6e5a47" pants="#2c241d" facing={-1} t={t} pointDir />
    {/* Wooden Serving Counter */}
    <rect x={240} y={530} width={640} height={45} fill="#6b4b32" stroke="#24160c" strokeWidth={4} />
    {/* Detailed Aluminum Kettle with handle & spout */}
    <path d="M 465 505 L 495 480" stroke="#9aa8b8" strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={430} cy={505} rx={42} ry={34} fill="#b2bcc8" stroke="#424a54" strokeWidth={3} />
    <path d="M 405 478 Q 430 448 455 478" stroke="#424a54" strokeWidth={5} fill="none" />
    {/* Kulhad clay tea cup */}
    <polygon points="512,502 536,502 532,530 516,530" fill="#c7794a" stroke="#452310" strokeWidth={2.5} />
    {/* Rising wisps of chai steam */}
    {Array.from({ length: 5 }).map((_, i) => (
      <circle key={i} cx={485 + Math.sin(t * 2.5 + i) * 16} cy={460 - ((t * 45 + i * 24) % 95)} r={8} fill="#dce6f2" opacity={0.34} />
    ))}
    {/* Detailed Riveted Steel Railway Archive Trunk Box */}
    <g transform="translate(1520 675)">
      <rect x={-115} y={-68} width={230} height={136} rx={8} fill="#364252" stroke="#151920" strokeWidth={5} />
      <line x1={-115} y1={-32} x2={115} y2={-32} stroke="#1a2029" strokeWidth={5} />
      <rect x={-18} y={-40} width={36} height={38} rx={4} fill="#a87c2c" stroke="#201606" strokeWidth={3} />
      <text x={0} y={24} textAnchor="middle" fill="#e2ebf5" fontSize={21} fontWeight={900} letterSpacing={1}>1967 ARCHIVE</text>
    </g>
    <PersonFigure x={1185} y={760} s={1.08} shirt="#3b5a7d" pants="#1d2430" facing={-1} t={t} lantern />
  </g>
);

// ---------- 4. Begunkodor Platform (Departing Detailed Train, Toe Prints + Razor Fence, 5:30 Dawn, Newspaper Cutout Boycott, 2009) ----------

export const BegunkodorPlatform16x9: React.FC<{
  t: number;
  mode: 'dusk67' | 'trainLeave' | 'footprints' | 'dawnFaint' | 'boycott' | 'repaint2009';
  progress?: number;
}> = ({ t, mode, progress = 0.5 }) => {
  if (mode === 'footprints') {
    const p = clamp01(progress);
    const beamX = 410 + p * 760;
    const count = 1 + Math.floor(p * 6);
    return (
      <g>
        {/* Gravel mud earth platform ground with subtle texture */}
        <rect width={1920} height={580} fill="#3c4048" />
        {Array.from({ length: 42 }).map((_, i) => (
          <circle key={i} cx={(i * 157) % 1900} cy={190 + ((i * 83) % 360)} r={2 + (i % 3)} fill="#25282e" opacity={0.45} />
        ))}
        <rect x={0} y={565} width={1920} height={24} fill="#e8c83c" />
        <GravelBallastAndRails topY={589} rail1Y={765} rail2Y={925} />
        {/* Detailed Barbed Wire & Diamond Chain-Link Fence */}
        {Array.from({ length: 24 }).map((_, i) => (
          <line key={i} x1={i * 82} y1={180} x2={i * 82 + 65} y2={62} stroke="#505863" strokeWidth={2} opacity={0.45} />
        ))}
        <line x1={0} y1={72} x2={1920} y2={72} stroke="#6c7480" strokeWidth={4} />
        <line x1={0} y1={115} x2={1920} y2={115} stroke="#6c7480" strokeWidth={4} />
        <line x1={0} y1={158} x2={1920} y2={158} stroke="#6c7480" strokeWidth={4} />
        {/* Barbed spikes along wires */}
        {Array.from({ length: 18 }).map((_, i) => (
          <g key={i} transform={`translate(${90 + i * 105} 115)`}>
            <line x1={-7} y1={-9} x2={7} y2={9} stroke="#9aa6b5" strokeWidth={2.5} />
            <line x1={7} y1={-9} x2={-7} y2={9} stroke="#9aa6b5" strokeWidth={2.5} />
          </g>
        ))}
        {[240, 620, 1000, 1380, 1740].map((px, i) => (
          <rect key={i} x={px} y={48} width={14} height={152} fill="#262b34" stroke="#111318" strokeWidth={2} />
        ))}
        <SoftLightPool id="ft-torch" cx={beamX} cy={385} rx={480} ry={280} color="#ffe99c" opacity={0.46} />
        {/* Detailed Bare Footprints (heel + narrow arch + ball + 5 graduated toes) */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          if (i >= count) return null;
          const mir = i % 2 === 0 ? 1 : -1;
          return (
            <g key={i} transform={`translate(${410 + i * 116} ${230 + i * 50 + (i % 2 === 0 ? -18 : 18)}) rotate(26) scale(${mir} 1)`}>
              <path d="M -12 34 C -15 22 -8 10 -10 -2 C -14 -14 -16 -26 0 -30 C 16 -26 14 -12 10 0 C 8 12 15 24 12 34 Z" fill="#1b120c" opacity={0.92} />
              {[[-12, -37, 4.5], [-4, -40, 3.8], [3, -39, 3.3], [9, -37, 2.8], [14, -33, 2.4]].map(([tx, ty, tr], ti) => (
                <circle key={ti} cx={tx} cy={ty} r={tr} fill="#1b120c" />
              ))}
            </g>
          );
        })}
      </g>
    );
  }

  if (mode === 'dawnFaint') {
    return (
      <g>
        <NightSky16x9 t={t} horizonY={700} moonX={1520} moonY={140} dawn />
        <rect x={0} y={700} width={1920} height={380} fill="#241e18" />
        {/* Signal Box interior in misty 5:30 AM dawn */}
        <rect x={260} y={130} width={1400} height={620} fill="#42352b" stroke="#1e1510" strokeWidth={8} />
        {/* Multi-pane dawn windows overlooking misty forest */}
        <rect x={390} y={190} width={1140} height={320} fill="#5e7994" stroke="#221912" strokeWidth={6} />
        {[675, 960, 1245].map((mx) => (
          <line key={mx} x1={mx} y1={190} x2={mx} y2={510} stroke="#2c221b" strokeWidth={8} />
        ))}
        {/* Mechanical Quadrant Arcs & 6 Levers */}
        <rect x={540} y={565} width={840} height={145} fill="#2c221b" stroke="#140f0b" strokeWidth={4} />
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} transform={`translate(${665 + i * 115} 580)`}>
            <path d="M -22 100 C -18 25 18 25 22 100 Z" fill="#2e343e" />
            <rect x={-9} y={-95} width={18} height={185} rx={4} fill={i === 2 ? '#d62832' : '#586270'} stroke="#161920" strokeWidth={2.5} />
            <rect x={-12} y={-118} width={24} height={32} rx={4} fill={i === 2 ? '#e63b45' : '#242932'} />
          </g>
        ))}
        {/* Fainted Uniformed Bhola collapsed clutching red lever #3 + dropped railway cap */}
        <path d="M 795 705 Q 860 560 955 595 L 1015 705 Z" fill="#425e7a" stroke="#181e28" strokeWidth={4} />
        <path d="M 885 595 L 908 535" stroke="#425e7a" strokeWidth={18} strokeLinecap="round" />
        <circle cx={908} cy={532} r={10} fill="#9c6b4d" />
        <circle cx={852} cy={582} r={28} fill="#9c6b4d" stroke="#18120c" strokeWidth={2.5} />
        <ellipse cx={760} cy={705} rx={26} ry={12} fill="#eae7df" stroke="#1a1c22" strokeWidth={2} />
      </g>
    );
  }

  const isBoycott = mode === 'boycott';
  const isRepaint = mode === 'repaint2009';
  const trainLeaveX = mode === 'trainLeave' ? 760 + clamp01(progress) * 1450 : -9999;
  const bypassTrainX = isBoycott ? 1150 + clamp01(progress) * 1950 : -9999;

  return (
    <g>
      <NightSky16x9 t={t} horizonY={690} moonX={1600} moonY={165} />
      <StationBuilding t={t} lit={isBoycott ? 0.55 : 1} boardedDoor={isBoycott} showPeople={mode === 'dusk67'} fresh2009={isRepaint} />
      {mode === 'trainLeave' && (
        <IndianTrain16x9 x={trainLeaveX} y={672} t={t} lengthCoaches={2} tailLampOn litWindows />
      )}
      {isBoycott && (
        <g>
          <IndianTrain16x9 x={bypassTrainX} y={665} t={t} lengthCoaches={3} isExpressBlur tailLampOn={false} litWindows boardText="HOWRAH–RANCHI EXPRESS" />
          {/* Aged Ripped Newspaper Cutout instead of clean rectangle */}
          <g transform="translate(1515 268) rotate(2.5)">
            <path
              d="M -235 -148 L 235 -148 L 235 135 L 185 152 L 130 132 L 70 149 L 15 134 L -50 151 L -120 132 L -178 148 L -235 136 Z"
              fill="#d5c6a3"
              stroke="#2d2317"
              strokeWidth={6}
            />
            <line x1={-200} y1={-105} x2={200} y2={-105} stroke="#2a2219" strokeWidth={3} />
            <text x={0} y={-116} textAnchor="middle" fill="#2a2219" fontSize={18} fontWeight={900} fontFamily="serif">PURULIA TIMES · ARCHIVE EDITION</text>
            <text x={0} y={-68} textAnchor="middle" fill="#16130f" fontSize={33} fontWeight={900} fontFamily="serif">1967–2009 BOYCOTT</text>
            {/* Halftone faded photo square + columns */}
            <rect x={-198} y={-40} width={128} height={92} fill="#5c564a" stroke="#28221a" strokeWidth={2} />
            <rect x={-180} y={-18} width={92} height={48} fill="#8a7f6c" />
            <line x1={-48} y1={-30} x2={205} y2={-30} stroke="#362c22" strokeWidth={3} />
            <line x1={-48} y1={-6} x2={205} y2={-6} stroke="#362c22" strokeWidth={3} />
            <line x1={-48} y1={18} x2={165} y2={18} stroke="#362c22" strokeWidth={3} />
            {/* Slanted Red Ink Stamp */}
            <g transform="translate(45 78) rotate(-6)">
              <rect x={-172} y={-24} width={344} height={46} fill="none" stroke="#9e1922" strokeWidth={4} />
              <text x={0} y={8} textAnchor="middle" fill="#9e1922" fontSize={23} fontWeight={900} fontFamily="sans-serif">42 SAAL · NO NIGHT DUTY</text>
            </g>
          </g>
        </g>
      )}
    </g>
  );
};

// ---------- 5. Station Master's Office (Fixes doorLock plank/bolt/hand & clock1147 Roman clock & JS2 wood splinters) ----------

export const MasterOffice16x9: React.FC<{
  t: number;
  viewMode: 'desk' | 'doorLock' | 'clock1147' | 'shutter-js2';
  pageRead?: number;
  lockTurn?: number;
  clockTick?: number;
  shutterRun?: number;
}> = ({ t, viewMode, pageRead = 0, lockTurn = 0, clockTick = 0, shutterRun = 0 }) => {
  if (viewMode === 'desk') {
    const flip = clamp01(pageRead);
    return (
      <g>
        <rect width={1920} height={1080} fill="#1f1813" />
        {/* Wooden desk surface & leather corners */}
        <rect x={180} y={175} width={1560} height={830} rx={18} fill="#4a3322" stroke="#22140c" strokeWidth={8} />
        <line x1={180} y1={420} x2={1740} y2={420} stroke="#332114" strokeWidth={3} opacity={0.45} />
        <line x1={180} y1={720} x2={1740} y2={720} stroke="#332114" strokeWidth={3} opacity={0.45} />
        <SoftLightPool id="dsk-l" cx={960} cy={585} rx={780} ry={490} color="#f5ca6b" opacity={0.38} />
        {/* Open Ruled Hardbound Ledger */}
        <g transform="translate(960 595)">
          <rect x={-500} y={-295} width={1000} height={590} rx={12} fill="#361c11" stroke="#180d07" strokeWidth={6} />
          <rect x={-480} y={-280} width={960} height={560} rx={8} fill="#dfd0ad" stroke="#473322" strokeWidth={5} />
          <line x1={0} y1={-280} x2={0} y2={280} stroke="#8a7452" strokeWidth={7} />
          {Array.from({ length: 9 }).map((_, li) => (
            <line key={li} x1={-450} y1={-205 + li * 52} x2={450} y2={-205 + li * 52} stroke="#8ea4bf" strokeWidth={1.5} opacity={0.45} />
          ))}
          {flip < 0.25 && (
            <polygon points={`0,-280 ${480 - flip * 1920},-260 ${480 - flip * 1920},260 0,280`} fill="#eee1c7" opacity={0.82} />
          )}
          <text x={-240} y={-215} textAnchor="middle" fill="#241c14" fontSize={32} fontWeight={900} fontFamily="serif">OCT 1967 REGISTER</text>
          <text x={-240} y={-118} textAnchor="middle" fill="#8c1219" fontSize={26} fontWeight={800}>12 OCT — पर्दा मत उठाना</text>
          {/* Faint handwritten cursive ledger log lines on left page */}
          {[-42, 12, 66, 120].map((ly, hi) => (
            <path
              key={hi}
              d={`M -415 ${ly} Q -330 ${ly - 6} -245 ${ly + 3} T -70 ${ly - 2}`}
              stroke="#5c4b3a"
              strokeWidth={3.5}
              fill="none"
              opacity={0.72}
            />
          ))}
          <text x={240} y={-158} textAnchor="middle" fill="#a8141e" fontSize={32} fontWeight={900} fontFamily="sans-serif">16 OCT — 11:47 WARNING</text>
          <text x={240} y={-76} textAnchor="middle" fill="#8c1219" fontSize={28} fontWeight={800} fontFamily="sans-serif">घंटी ख़ुद बजे तो बाहर</text>
          <text x={240} y={-28} textAnchor="middle" fill="#8c1219" fontSize={28} fontWeight={800} fontFamily="sans-serif">मत झाँकना!!</text>
          {/* Fountain Pen resting diagonally on ledger page */}
          <g transform="translate(260 120) rotate(-24)">
            <rect x={-110} y={-6} width={180} height={12} rx={3} fill="#181c24" stroke="#c4943a" strokeWidth={2} />
            <polygon points="70,-5 104,0 70,5" fill="#d9a432" />
          </g>
        </g>
        {/* Emerald Banker's Desk Lamp */}
        <g transform="translate(360 220)">
          <rect x={-55} y={175} width={110} height={22} rx={6} fill="#a87c2c" stroke="#36240c" strokeWidth={3} />
          <rect x={-10} y={0} width={20} height={178} fill="#c4943a" stroke="#36240c" strokeWidth={3} />
          <path d="M -95 0 H 95 L 72 -78 H -72 Z" fill="#1e6b3f" stroke="#d9a432" strokeWidth={5} />
        </g>
        {/* Ink Bottle & Brass Stamp */}
        <g transform="translate(1555 825)">
          <rect x={-42} y={-35} width={84} height={70} rx={8} fill="#1e2430" stroke="#c4943a" strokeWidth={3} />
          <rect x={-20} y={-52} width={40} height={20} rx={3} fill="#c4943a" />
        </g>
      </g>
    );
  }

  if (viewMode === 'doorLock') {
    const p = clamp01(lockTurn);
    const boltSlide = -180 + p * 180;
    const keyTurn = p * 90;
    return (
      <g>
        <rect width={1920} height={1080} fill="#181310" />
        {/* Timber door frame jambs + heavy vertical wood planks door */}
        <rect x={360} y={40} width={1200} height={1040} fill="#261910" />
        <rect x={420} y={80} width={1040} height={960} fill="#4d3421" stroke="#1c1109" strokeWidth={10} />
        {/* Vertical tongue-and-groove door planks & wood grain */}
        {[590, 760, 930, 1100, 1270].map((px) => (
          <line key={px} x1={px} y1={85} x2={px} y2={1035} stroke="#2a1a0e" strokeWidth={6} />
        ))}
        {/* Horizontal oak brace bar & forged iron rivet hinges */}
        <rect x={424} y={240} width={1032} height={72} fill="#3c2617" stroke="#1e120a" strokeWidth={4} />
        <rect x={424} y={760} width={1032} height={72} fill="#3c2617" stroke="#1e120a" strokeWidth={4} />
        <SoftLightPool id="dl-l" cx={960} cy={520} rx={520} color="#ffb94d" opacity={0.34} />

        {/* Detailed Heavy Forged Steel Sliding Kundi / Tower Bolt Assembly */}
        <g transform="translate(960 475)">
          <rect x={-295} y={-48} width={590} height={96} rx={10} fill="#20252e" stroke="#0d0f14" strokeWidth={5} />
          {/* 4 mounting bolts */}
          {[[-255, -26], [-255, 26], [255, -26], [255, 26]].map(([bx, by], bi) => (
            <circle key={bi} cx={bx} cy={by} r={8} fill="#667182" stroke="#12151a" strokeWidth={2} />
          ))}
          {/* Sliding chrome/iron bar passing through keeper staples */}
          <rect x={boltSlide - 90} y={-18} width={285} height={36} rx={8} fill="#8a95a6" stroke="#1a1d24" strokeWidth={4} />
          <rect x={boltSlide + 10} y={-18} width={24} height={64} rx={5} fill="#5c6675" stroke="#1a1d24" strokeWidth={3} />
          {/* Twin steel keeper rings */}
          <rect x={-60} y={-28} width={24} height={56} rx={4} fill="#3a424f" stroke="#12151a" strokeWidth={3} />
          <rect x={165} y={-28} width={24} height={56} rx={4} fill="#3a424f" stroke="#12151a" strokeWidth={3} />
        </g>

        {/* Ornate Brass Mortise Keyhole + Anatomical Human Hand Gripping & Twisting Key */}
        <g transform="translate(960 660)">
          <rect x={-160} y={-55} width={96} height={140} rx={24} fill="#b5872b" stroke="#362408" strokeWidth={4} />
          <circle cx={-112} cy={0} r={14} fill="#14100c" />
          <polygon points="-118,8 -106,8 -102,42 -122,42" fill="#14100c" />
          {/* Brass key twisting inside lock */}
          <g transform={`translate(-112 12) rotate(${keyTurn})`}>
            <rect x={-6} y={-8} width={16} height={62} rx={3} fill="#e0b248" stroke="#473009" strokeWidth={2} />
            <circle cx={0} cy={-26} r={26} fill="none" stroke="#e0b248" strokeWidth={11} />
            <rect x={-8} y={36} width={22} height={8} fill="#e0b248" />
          </g>
          {/* Contoured wrist, palm, curled fingers & thumb pinching key bow */}
          <g transform={`translate(-112 -14) rotate(${keyTurn * 0.25})`}>
            <path d="M -290 78 C -235 45 -180 18 -118 2 C -85 -6 -48 -14 -38 2 C -26 22 -42 46 -75 56 C -115 68 -185 88 -260 124 Z" fill="#9c6b4d" stroke="#2c1a0e" strokeWidth={3} />
            {/* Curled index finger & thumb knuckle gripping brass bow */}
            <path d="M -66 -12 Q -12 -22 14 -8 Q 18 14 -14 18" fill="#a87658" stroke="#2c1a0e" strokeWidth={2.5} />
            <path d="M -68 24 Q -18 28 8 18" stroke="#4d2c19" strokeWidth={2.5} fill="none" />
            <rect x={-395} y={42} width={165} height={88} rx={10} transform="rotate(-14 -310 85)" fill="#e4e0d5" stroke="#2c2e36" strokeWidth={4} />
          </g>
        </g>
      </g>
    );
  }

  const runX = 320 + clamp01(shutterRun) * 1240;
  const minDeg = lerp(240, 282, clamp01(clockTick));
  const pendDeg = Math.sin(t * 4.2) * 14;
  return (
    <g>
      <rect width={1920} height={1080} fill="#221b16" />
      <SoftLightPool id="clk-l" cx={960} cy={460} rx={740} ry={460} color="#ffc95e" opacity={0.34} />
      {/* Wooden Slatted Louver Shutter Window */}
      <rect x={320} y={340} width={1280} height={560} fill="#4a311e" stroke="#1c120a" strokeWidth={12} />
      <rect x={950} y={340} width={20} height={560} fill="#362213" stroke="#1a1008" strokeWidth={4} />
      {Array.from({ length: 16 }).map((_, i) => (
        <line key={i} x1={328} y1={370 + i * 33} x2={1592} y2={370 + i * 33} stroke="#26170c" strokeWidth={6} />
      ))}

      {/* Ornate Wooden Regulator Clock & Beveled Pendulum */}
      <g transform="translate(960 190)">
        <rect x={-72} y={90} width={144} height={180} rx={12} fill="#26180f" stroke="#593a22" strokeWidth={6} />
        <g transform={`translate(0 65) rotate(${pendDeg})`}>
          <line x1={0} y1={0} x2={0} y2={145} stroke="#c4943a" strokeWidth={6} />
          <circle cx={0} cy={148} r={24} fill="#e0ab38" stroke="#4f360c" strokeWidth={4} />
        </g>
        <circle r={120} fill="#3b2617" stroke="#180e08" strokeWidth={6} />
        <circle r={106} fill="#dfd2b6" stroke="#c4943a" strokeWidth={5} />
        {/* Clock Hour Ticks */}
        {Array.from({ length: 12 }).map((_, hi) => {
          const ang = (hi * 30 * Math.PI) / 180;
          return (
            <line
              key={hi}
              x1={Math.sin(ang) * 86}
              y1={-Math.cos(ang) * 86}
              x2={Math.sin(ang) * 98}
              y2={-Math.cos(ang) * 98}
              stroke="#221912"
              strokeWidth={hi % 3 === 0 ? 4 : 2}
            />
          );
        })}
        <line x1={0} y1={0} x2={-16} y2={-60} stroke="#141418" strokeWidth={8} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.sin((minDeg * Math.PI) / 180) * 82} y2={-Math.cos((minDeg * Math.PI) / 180) * 82} stroke="#a8141e" strokeWidth={6} strokeLinecap="round" />
        <circle r={6} fill="#141418" />
        <text x={0} y={48} textAnchor="middle" fill="#a8141e" fontSize={24} fontWeight={900} fontFamily="monospace">
          {clockTick > 0.7 ? '11:47' : '11:46'}
        </text>
      </g>

      {/* 5 Splintering Jagged Claw Gouges ripping across shutter slats on JS2 */}
      {viewMode === 'shutter-js2' && shutterRun > 0.05 && (
        <g>
          {[-48, -22, 0, 26, 52].map((dy, i) => (
            <g key={i}>
              <path
                d={`M 320 ${590 + dy} Q ${lerp(320, runX, 0.5)} ${582 + dy + Math.sin(i * 2) * 14} ${runX} ${590 + dy}`}
                stroke="#d9222e"
                strokeWidth={9 - (i % 2) * 2}
                strokeLinecap="round"
                fill="none"
                opacity={0.9}
              />
              {/* Flying wood splinter shards at claw tip */}
              <polygon
                points={`${runX},${588 + dy} ${runX + 18},${578 + dy} ${runX + 10},${602 + dy}`}
                fill="#8c5a32"
              />
            </g>
          ))}
          <SoftLightPool id="scr-r" cx={runX} cy={590} rx={115} color="#ff3a45" opacity={0.62} />
        </g>
      )}
    </g>
  );
};

// ---------- 6. Pointsman Lever Cabin (Fixes capsule white figure, adds slotted iron quadrants, plank floor, ceiling lantern & hair crack JS3) ----------

export const SignalCabin16x9: React.FC<{
  t: number;
  leverPull?: number;
  wipeGlass?: number;
  glideProg?: number;
  doorShake?: number;
}> = ({ t, leverPull = 0, wipeGlass = 1, glideProg = 0, doorShake = 0 }) => {
  const g = clamp01(glideProg);
  const figScale = 0.62 + g * 1.12;
  const figX = 960 - g * 95;
  const figY = 515 + g * 195;
  const arch = g > 0.35 ? (g - 0.35) * 36 : 0;
  const shk = doorShake > 0.1 ? nz('shk3', t * 35) * 18 : 0;

  return (
    <g transform={`translate(${shk} 0)`}>
      <NightSky16x9 t={t} horizonY={432} moonX={1510} moonY={140} />
      {/* Yard Earth ground & crushed gravel (SINGLE clean receding perspective track, NO overlapping horizontal tracks!) */}
      <rect x={0} y={432} width={1920} height={310} fill="#14171d" />
      <polygon points="360,740 820,432 1100,432 1560,740" fill="#1c2028" />
      {/* Perspective Wooden Timber Sleepers receding smoothly */}
      {Array.from({ length: 10 }).map((_, i) => {
        const d = i / 9;
        const sy = 442 + d * d * 265;
        const sw = 185 + d * d * 740;
        return <rect key={i} x={960 - sw / 2} y={sy} width={sw} height={5 + d * 11} rx={2} fill="#382c22" opacity={0.9} />;
      })}
      {/* Single Pair of Converging Moonlit Steel Rails */}
      <line x1={878} y1={432} x2={520} y2={740} stroke="#b8cbe0" strokeWidth={7} />
      <line x1={1042} y1={432} x2={1400} y2={740} stroke="#b8cbe0" strokeWidth={7} />

      {/* Back-turned White Saree Figure hovering above perspective crossties */}
      <WhiteSareeFigure x={figX} y={figY} s={figScale} arch={arch} t={t} />

      {/* Window condensation + wipe swipe reveal arc */}
      {wipeGlass < 0.9 && (
        <rect x={180} y={65} width={1560} height={640} fill="#9eb5cf" opacity={0.22 * (1 - wipeGlass)} />
      )}
      <line x1={720} y1={65} x2={720} y2={705} stroke="#2a211b" strokeWidth={12} opacity={0.9} />
      <line x1={1200} y1={65} x2={1200} y2={705} stroke="#2a211b" strokeWidth={12} opacity={0.9} />

      {/* Timber Signal Cabin Wall Frame, Window Sill & Vertical Plank Wainscoting */}
      <path d="M 0 0 H 1920 V 1080 H 0 Z M 180 65 V 705 H 1740 V 65 Z" fillRule="evenodd" fill="#2c2420" />
      <rect x={0} y={700} width={1920} height={380} fill="#251d18" stroke="#47382e" strokeWidth={6} />
      <rect x={165} y={692} width={1590} height={24} rx={4} fill="#3c2b1e" stroke="#1c120b" strokeWidth={4} />
      {Array.from({ length: 16 }).map((_, wi) => (
        <line key={wi} x1={120 + wi * 115} y1={716} x2={120 + wi * 115} y2={1080} stroke="#1a120d" strokeWidth={3} opacity={0.55} />
      ))}
      <SoftLightPool id="cab-l" cx={420} cy={720} rx={390} ry={250} color="#ffb84d" opacity={0.4} />

      {/* Cast-Iron Lever Bedplate + Slotted Iron Quadrants + Numbered Mechanical Signal Levers */}
      <rect x={540} y={895} width={840} height={58} rx={6} fill="#181c22" stroke="#3c4452" strokeWidth={4} />
      {Array.from({ length: 6 }).map((_, i) => {
        const lx = 635 + i * 128;
        const ang = i === 2 ? lerp(14, -24, clamp01(leverPull)) : i % 2 === 0 ? 12 : -8;
        return (
          <g key={i} transform={`translate(${lx} 845)`}>
            <path d="M -32 80 C -26 -25 26 -25 32 80 Z" fill="#1c2026" stroke="#4c5666" strokeWidth={3} />
            <text x={0} y={76} textAnchor="middle" fill="#cbd5e3" fontSize={14} fontWeight={900} fontFamily="monospace">{i + 1}</text>
            <g transform={`rotate(${ang})`}>
              <rect x={-9} y={-155} width={18} height={240} rx={4} fill="#5c6675" stroke="#181c22" strokeWidth={3} />
              <rect x={11} y={-135} width={6} height={115} rx={2} fill="#98a4b5" />
              <rect x={-13} y={-188} width={26} height={44} rx={6} fill={i % 2 === 0 ? '#d62832' : '#181a1f'} stroke="#0e1015" strokeWidth={2.5} />
            </g>
          </g>
        );
      })}

      {/* Detailed Hurricane Cabin Lantern mounted inside upper-left corner */}
      <g transform={`translate(285 95) rotate(${Math.sin(t * 2) * 3})`}>
        <line x1={0} y1={-40} x2={0} y2={20} stroke="#2a2d36" strokeWidth={4} />
        <SoftLightPool id="lvr-lan" cx={0} cy={45} rx={175} color="#ffd06b" opacity={0.38} />
        <rect x={-22} y={14} width={44} height={9} rx={3} fill="#252932" />
        <rect x={-18} y={23} width={36} height={48} rx={6} fill="#ffd978" stroke="#362c22" strokeWidth={4} />
        <ellipse cx={0} cy={47} rx={7} ry={13} fill="#fff7da" />
        <rect x={-22} y={70} width={44} height={9} rx={3} fill="#252932" />
      </g>

      {/* JS3: Wet raven hair & bony white fingers snaking up under trembling cabin door crack */}
      {doorShake > 0.15 && (
        <g>
          <rect x={160} y={1030} width={960} height={18} fill="#0b0d12" />
          {[0, 1, 2, 3, 4].map((hi) => (
            <path
              key={hi}
              d={`M ${190 + hi * 110} 1075 Q ${340 + hi * 95} ${1010 - doorShake * 38} ${520 + hi * 110} 1075`}
              stroke="#07090d"
              strokeWidth={11}
              fill="none"
            />
          ))}
          {/* Pale clutching fingers curled over bottom jamb */}
          {[430, 452, 474, 496].map((fx, fi) => (
            <rect key={fi} x={fx} y={1012 - doorShake * 28} width={11} height={36} rx={5} fill="#cbd5e3" stroke="#181c24" strokeWidth={2} />
          ))}
        </g>
      )}
    </g>
  );
};

// ---------- 7. Standoff, Chase, Daylight Outro & Anatomical 11:47 Sting (Fixes sting egg+sticks & empty retreat) ----------

export const PlatformStandoffClimax16x9: React.FC<{
  t: number;
  mode: 'standoff' | 'retreat' | 'daylight' | 'sting';
  shadowChase?: number;
  dropChase?: number;
  stingPrint?: number;
}> = ({ t, mode, shadowChase = 0, dropChase = 0, stingPrint = 0 }) => {
  if (mode === 'sting') {
    const p = clamp01(stingPrint);
    const dragY = p * 175;
    return (
      <g>
        <rect width={1920} height={1080} fill="#0e1622" />
        {/* Cab Windshield Exterior/Interior View: moonlit rails & dark corridor reflection */}
        <NightSky16x9 t={t} horizonY={560} moonX={1480} moonY={190} />
        <polygon points="0,1080 710,560 1210,560 1920,1080" fill="#151b24" />
        <line x1={890} y1={560} x2={420} y2={1080} stroke="#8ea3bd" strokeWidth={6} opacity={0.55} />
        <line x1={1030} y1={560} x2={1500} y2={1080} stroke="#8ea3bd" strokeWidth={6} opacity={0.55} />
        <SoftLightPool id="stg-r" cx={960} cy={490} rx={420} color="#d9222e" opacity={0.28 + p * 0.28} />
        {p > 0.12 && (
          <g opacity={clamp01(p * 1.4)}>
            {/* Apparition grounded solidly all way down past lower cab windshield bezel */}
            <path d="M 635 1035 C 655 695 690 365 775 340 C 845 335 875 680 895 1035 Z" fill="#06080d" opacity={0.76} />
            <ellipse cx={755} cy={415} rx={8} ry={5} fill="#ff3842" opacity={p * 0.9} />
            <ellipse cx={800} cy={415} rx={8} ry={5} fill="#ff3842" opacity={p * 0.9} />
            {/* Dragging Wet Crimson/Ash Smear Streaks left down windshield */}
            {[-48, -20, 10, 40].map((sx, si) => (
              <line
                key={si}
                x1={960 + sx}
                y1={245}
                x2={960 + sx * 1.05}
                y2={315 + dragY}
                stroke="#8c151f"
                strokeWidth={12}
                strokeLinecap="round"
                opacity={0.55}
              />
            ))}
            {/* Single Seamless Unified Anatomical Hand extending down behind lower bezel */}
            <g transform={`translate(960 ${375 + dragY})`} opacity={0.86}>
              <path
                d="M -42 660 L -22 92 C -46 82 -56 54 -56 26 L -98 -22 C -106 -30 -94 -42 -84 -32 L -46 8 L -52 -106 C -52 -120 -36 -120 -34 -106 L -24 -20 L -22 -128 C -22 -142 -6 -142 -4 -128 L -4 -26 L 12 -124 C 14 -138 30 -136 28 -120 L 20 -20 L 46 -100 C 50 -114 66 -108 60 -94 L 38 14 C 44 52 34 80 20 92 L 42 660 Z"
                fill="#c7d3e2"
                stroke="#6b7a8f"
                strokeWidth={3}
              />
              <path d="M -22 24 Q 0 10 22 28" stroke="#7d8ba0" strokeWidth={3} fill="none" opacity={0.6} />
              {[[-92, -28], [-44, -112], [-13, -133], [21, -128], [54, -99]].map(([nx, ny], ni) => (
                <ellipse key={ni} cx={nx} cy={ny} rx={4.5} ry={6} fill="#3a1016" />
              ))}
            </g>
          </g>
        )}
        {/* Windshield Steel Gasket Frame drawn LAST so arm & figure disappear naturally behind lower cab bezel! */}
        <path d="M 0 0 H 1920 V 1080 H 0 Z M 155 70 V 1010 H 1765 V 70 Z" fillRule="evenodd" fill="#181f2b" />
        <rect x={155} y={70} width={1610} height={940} rx={10} fill="none" stroke="#3c495e" strokeWidth={12} />
      </g>
    );
  }

  if (mode === 'daylight') {
    return (
      <g>
        <NightSky16x9 t={t} horizonY={690} daylight />
        <StationBuilding t={t} lit={0.4} fresh2009 daylight />
        <PersonFigure x={720} y={690} s={0.92} shirt="#a84e32" t={t} />
        <PersonFigure x={1220} y={690} s={0.94} shirt="#3a7a52" facing={-1} t={t} />
      </g>
    );
  }

  const chase = clamp01(shadowChase);
  return (
    <g>
      <NightSky16x9 t={t} horizonY={690} moonX={1545} moonY={155} />
      <StationBuilding t={t} lit={mode === 'retreat' ? 0.68 : 1} showPeople={false} />
      {mode === 'standoff' ? (
        <g>
          <ToweringTrackEntity x={960 - (430 - chase * 95)} y={860 + chase * 40} t={t} s={1.06 + chase * 0.26} bend={1} dropChase={dropChase} />
          <ToweringTrackEntity x={960 + (430 - chase * 95)} y={860 + chase * 40} t={t} s={1.06 + chase * 0.26} bend={-1} dropChase={dropChase} />
        </g>
      ) : (
        <g>
          <SoftLightPool id="tl-r1" cx={905} cy={925} rx={88} color="#ff2630" opacity={0.55} />
          <SoftLightPool id="tl-r2" cx={1015} cy={925} rx={88} color="#ff2630" opacity={0.55} />
          <circle cx={905} cy={925} r={14} fill="#ff4852" />
          <circle cx={1015} cy={925} r={14} fill="#ff4852" />
        </g>
      )}
    </g>
  );
};
