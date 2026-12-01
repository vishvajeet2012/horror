// Story 2 (कठपुतली) people: Abhay and his wooden double, the previous tenant, Kesar Bai, a wrist.
import React from 'react';
import { noise2D } from '@remotion/noise';

// Lighting palettes. nv = night-vision camera, warm = bulb/diya, phone = lit from below by a phone torch.
export type Pal = 'nv' | 'warm' | 'phone';
const PAL = {
  nv: { skinA: '#c4f7bd', skinB: '#1d4a23', hair: '#051208', cloth: '#0c2410', white: '#d8ffd2', iris: '#244d29', line: '#031006', lip: '#3d7a43', cheek: '#ff3030' },
  warm: { skinA: '#c99271', skinB: '#4a2a1c', hair: '#0b0807', cloth: '#2b2f3a', white: '#e9e0d2', iris: '#2a1a10', line: '#140c09', lip: '#7a3a32', cheek: '#c4121b' },
  phone: { skinA: '#c8d4f0', skinB: '#141a2a', hair: '#04060b', cloth: '#0d111b', white: '#e3ebff', iris: '#1d2236', line: '#04060b', lip: '#4a4f66', cheek: '#c4121b' },
};

// A young man's face and shoulders. Abhay by default; `tenant` = the previous tenant (messy hair, no beard).
//  eyes: shine = night-vision eyeshine (pupils glow white). paint 0..1 turns the face into a kathputli:
//  chalk-white skin, round red cheeks, kajal wings, a painted grin and a joint seam at the neck.
//  tilt (deg) bends the head at the neck. talk 0..1 opens the mouth a little.
export const ManFace: React.FC<{
  cx: number; cy: number; s?: number; t: number; id: string; pal?: Pal;
  eyes?: 'open' | 'closed' | 'wide' | 'shine'; look?: number; paint?: number; tilt?: number; talk?: number; tenant?: boolean;
  shadow?: number; // 0..1 face lost in darkness (eyeshine still shows)
  old?: boolean; pagdi?: string; curly?: boolean; headphones?: boolean; // the chaiwala, Sunny
  scream?: number; // 0..1 a wide-open screaming mouth, drawn over any paint
  headOnly?: boolean; // no neck or shoulders (a puppet's head)
  long?: string; // long hair of this colour, falling past the shoulders (the tourist)
  smile?: number; // 0..1 a closed smile instead of the neutral mouth (Story 4)
  hair?: string; // override the hair (and old moustache) colour, e.g. salt-and-pepper (Story 6 Papa)
}> = ({ cx, cy, s = 1, t, id, pal = 'warm', eyes = 'open', look = 0, paint = 0, tilt = 0, talk = 0, tenant = false, shadow = 0, old = false, pagdi, curly = false, headphones = false, scream = 0, headOnly = false, long, smile = 0, hair }) => {
  const P = { ...PAL[pal], ...(old ? { hair: '#cfc8bc' } : {}), ...(hair ? { hair } : {}) };
  const wide = eyes === 'wide' || eyes === 'shine';
  const tremble = noise2D(`${id}tr`, t * 9, 0) * (eyes === 'wide' ? 2.5 : 0.4);
  const ry = wide ? 18 : 12;
  const mouthOpen = talk * (0.5 + 0.5 * Math.abs(noise2D(`${id}m`, t * 7, 0)));
  return (
    <g transform={`translate(${cx + tremble} ${cy}) scale(${s})`}>
      <defs>
        <radialGradient id={`ms-${id}`} cx="40%" cy="36%" r="78%">
          <stop offset="0%" stopColor={P.skinA} />
          <stop offset="100%" stopColor={P.skinB} />
        </radialGradient>
        <radialGradient id={`mp-${id}`} cx="45%" cy="38%" r="72%">
          <stop offset="0%" stopColor={pal === 'nv' ? '#f2fff0' : '#f6f1e6'} />
          <stop offset="100%" stopColor={pal === 'nv' ? '#6fae74' : '#a69f90'} />
        </radialGradient>
        <radialGradient id={`mglow-${id}`}>
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`msh-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity={0.05} />
          <stop offset="55%" stopColor="#000" stopOpacity={0.12} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.8} />
        </linearGradient>
      </defs>
      {!headOnly && (
        <g>
          <path d="M -340 640 C -330 380 -210 270 -95 250 L 95 250 C 210 270 330 380 340 640 Z" fill={P.cloth} />
          <path d="M -95 250 Q 0 320 95 250" stroke={P.line} strokeWidth={6} fill="none" opacity={0.6} />
          <rect x={-64} y={140} width={128} height={125} fill={`url(#ms-${id})`} />
          {paint > 0 && <rect x={-64} y={140} width={128} height={125} fill={`url(#mp-${id})`} opacity={paint * 0.9} />}
          {paint > 0 && <path d="M -64 206 Q 0 222 64 206" stroke={P.line} strokeWidth={5} fill="none" opacity={paint} />}
        </g>
      )}
      <g transform={`rotate(${tilt} 0 80)`}>
        {long && <path d="M -170 -40 C -200 -230 200 -230 170 -40 C 190 120 200 300 160 420 L -160 420 C -200 300 -190 120 -170 -40 Z" fill={long} />}
        {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 140} cy={10} rx={24} ry={42} fill={`url(#ms-${id})`} />)}
        <ellipse cx={0} cy={0} rx={140} ry={182} fill={`url(#ms-${id})`} />
        {paint > 0 && <ellipse cx={0} cy={0} rx={140} ry={182} fill={`url(#mp-${id})`} opacity={paint * 0.95} />}
        {/* Hair: short with a side part, or the tenant's longer, messy mop. */}
        {long ? (
          <path d="M -150 -30 C -150 -190 150 -190 150 -30 C 120 -110 60 -130 0 -120 C -60 -130 -120 -110 -150 -30 Z" fill={long} />
        ) : curly ? (
          <g fill={P.hair}>
            <path d="M -150 -20 C -160 -170 -70 -224 10 -222 C 110 -220 166 -150 150 -20 C 130 -110 80 -140 0 -140 C -80 -140 -130 -110 -150 -20 Z" />
            {Array.from({ length: 11 }).map((_, i) => { const a = Math.PI * (1.05 + (i / 10) * 0.9); return <circle key={i} cx={Math.cos(a) * 150} cy={-40 + Math.sin(a) * 175} r={34} />; })}
          </g>
        ) : tenant ? (
          <path d="M -152 -10 C -170 -180 -60 -232 20 -226 C 120 -222 175 -150 152 -10 C 140 -80 120 -120 90 -140 C 70 -110 30 -120 10 -150 C -20 -110 -70 -120 -90 -140 C -120 -110 -140 -70 -152 -10 Z" fill={P.hair} />
        ) : (
          <path d="M -146 -40 C -152 -172 -70 -218 12 -214 C 102 -212 162 -152 146 -30 C 132 -112 84 -150 34 -150 C 10 -128 -30 -126 -60 -134 C -100 -126 -128 -96 -146 -40 Z" fill={P.hair} />
        )}
        {!tenant && !old && !long && <path d="M -130 40 C -112 168 -52 192 0 194 C 52 192 112 168 130 40 C 102 124 52 146 0 148 C -52 146 -102 124 -130 40 Z" fill={P.hair} opacity={0.32 * (1 - paint)} />}
        {old && (
          <g stroke={P.line} strokeWidth={3.5} fill="none" opacity={0.55} strokeLinecap="round">
            <path d="M -80 -112 Q 0 -124 80 -112 M -70 -96 Q 0 -106 70 -96" />
            {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 34} 56 Q ${sd * 60} 96 ${sd * 56} 136 M ${sd * 96} -36 l ${sd * 20} -8 M ${sd * 98} -24 l ${sd * 22} 4`} />)}
          </g>
        )}
        {pagdi && (
          <g>
            <path d="M -158 -50 C -170 -200 -80 -262 0 -262 C 80 -262 170 -200 158 -50 C 120 -96 60 -110 0 -110 C -60 -110 -120 -96 -158 -50 Z" fill={pagdi} />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-150 + i * 8} ${-70 - i * 40} Q 0 ${-150 - i * 38} ${150 - i * 8} ${-70 - i * 40}`} stroke="#000" strokeWidth={4} fill="none" opacity={0.22} />)}
          </g>
        )}
        {headphones && (
          <g fill="#15161a">
            <path d="M -150 -10 C -160 -250 160 -250 150 -10" stroke="#15161a" strokeWidth={22} fill="none" />
            <rect x={-178} y={-40} width={50} height={110} rx={22} /><rect x={128} y={-40} width={50} height={110} rx={22} />
          </g>
        )}
        {/* Brows: natural, or painted high black arches. */}
        {[-1, 1].map((sd) => (
          <path key={`b${sd}`}
            d={paint > 0.5 ? `M ${sd * 18} -92 Q ${sd * 60} -128 ${sd * 108} -88` : wide ? `M ${sd * 20} -88 Q ${sd * 56} -94 ${sd * 96} -68` : `M ${sd * 20} -70 Q ${sd * 56} -84 ${sd * 96} -68`}
            stroke={P.line} strokeWidth={paint > 0.5 ? 9 : 8} fill="none" strokeLinecap="round" />
        ))}
        {[-1, 1].map((sd) => {
          const ex = sd * 56, ey = -34;
          if (eyes === 'closed') return <path key={sd} d={`M ${ex - 30} ${ey} Q ${ex} ${ey + 10} ${ex + 30} ${ey}`} stroke={P.line} strokeWidth={5} fill="none" />;
          return (
            <g key={sd}>
              {/* Kajal wing out to the temple (painted face only). */}
              {paint > 0 && <path d={`M ${ex - 34} ${ey + 2} Q ${ex} ${ey - ry * 2.2} ${ex + 34} ${ey + 2} M ${ex + sd * 32} ${ey} L ${ex + sd * 92} ${ey - 26}`} stroke={P.line} strokeWidth={8} fill="none" opacity={paint} strokeLinecap="round" />}
              <path d={`M ${ex - 32} ${ey} Q ${ex} ${ey - ry * 2} ${ex + 32} ${ey} Q ${ex} ${ey + ry * 1.6} ${ex - 32} ${ey} Z`} fill={eyes === 'shine' ? P.line : P.white} />
              {eyes === 'shine' ? (
                <g>
                  <circle cx={ex + look * 10} cy={ey - 2} r={34} fill={`url(#mglow-${id})`} opacity={0.55} />
                  <circle cx={ex + look * 10} cy={ey - 2} r={11} fill="#ffffff" />
                </g>
              ) : (
                <g>
                  <circle cx={ex + look * 12} cy={ey - 2} r={wide ? 10 : 13} fill={P.iris} />
                  <circle cx={ex + look * 12} cy={ey - 2} r={wide ? 4 : 6} fill="#020202" />
                  <circle cx={ex + look * 12 - 4} cy={ey - 7} r={3} fill="#fff" opacity={0.75} />
                </g>
              )}
              <path d={`M ${ex - 32} ${ey} Q ${ex} ${ey - ry * 2} ${ex + 32} ${ey}`} stroke={P.line} strokeWidth={4} fill="none" />
            </g>
          );
        })}
        <path d="M -6 -18 Q -18 44 -24 60 Q 0 72 24 60" stroke="#00000066" strokeWidth={5} fill="none" />
        {old && <path d="M -6 84 C -40 70 -90 74 -116 100 C -90 92 -50 100 -6 100 Z M 6 84 C 40 70 90 74 116 100 C 90 92 50 100 6 100 Z" fill={P.hair} />}
        {paint > 0 && [-1, 1].map((sd) => <circle key={`c${sd}`} cx={sd * 84} cy={62} r={34} fill={P.cheek} opacity={paint * 0.85} />)}
        {/* Mouth: own mouth fades out under the painted grin. */}
        {mouthOpen > 0.05 || eyes === 'wide' ? (
          <ellipse cx={0} cy={112} rx={22 + mouthOpen * 6} ry={6 + mouthOpen * 16 + (eyes === 'wide' ? 4 : 0)} fill="#0b0607" opacity={1 - paint * 0.7} />
        ) : smile > 0 ? (
          <path d={`M -48 98 Q 0 ${104 + smile * 30} 48 98 Q 0 ${112 + smile * 26} -48 98 Z`} fill={P.lip} stroke={P.line} strokeWidth={3} opacity={1 - paint} />
        ) : (
          <path d="M -36 106 Q 0 102 36 106 Q 0 114 -36 106 Z" fill={P.lip} opacity={1 - paint} />
        )}
        {/* Under the paint it is wood: grain and a split running down from the hairline. */}
        {paint > 0.4 && (
          <g opacity={(paint - 0.4) / 0.6} stroke={P.line} fill="none">
            <path d="M -120 -120 Q -60 -150 10 -128 M -132 -60 Q -90 -84 -40 -76 M 60 140 Q 100 120 128 80" strokeWidth={2.5} opacity={0.45} />
            <path d="M 40 -150 L 52 -100 L 38 -70 L 60 -20 L 50 30" strokeWidth={5} />
          </g>
        )}
        {paint > 0 && (
          <g opacity={paint}>
            <path d="M -104 86 Q 0 176 104 86 Q 0 150 -104 86 Z" fill="#b3121b" />
            <path d="M -104 86 Q 0 176 104 86" stroke={P.line} strokeWidth={5} fill="none" />
            <path d="M -70 108 L 70 108" stroke="#f3eee2" strokeWidth={6} strokeDasharray="12 8" opacity={0.85} />
          </g>
        )}
        {scream > 0 && (
          <g>
            <ellipse cx={0} cy={116} rx={44 + scream * 14} ry={20 + scream * 46 + Math.abs(noise2D(`${id}sc`, t * 12, 0)) * 8} fill="#0a0405" />
            <path d={`M -30 ${100 - scream * 8} L 30 ${100 - scream * 8}`} stroke="#e8e0d0" strokeWidth={8} opacity={0.8} />
          </g>
        )}
        <ellipse cx={0} cy={0} rx={140} ry={182} fill={`url(#msh-${id})`} />
        {shadow > 0 && <ellipse cx={0} cy={-10} rx={168} ry={212} fill={P.line} opacity={shadow} />}
        {shadow > 0 && eyes === 'shine' && [-1, 1].map((sd) => (
          <g key={`sh${sd}`}>
            <circle cx={sd * 56 + look * 10} cy={-36} r={34} fill={`url(#mglow-${id})`} opacity={0.55} />
            <circle cx={sd * 56 + look * 10} cy={-36} r={11} fill="#ffffff" />
          </g>
        ))}
      </g>
    </g>
  );
};

// Kesar Bai, close: white odhni over her head, deep wrinkles, silver hoops and nose pin, pale cataract
// eyes that never blink. Lit from below-left by her lantern. talk 0..1 moves the mouth; smile 0..1.
// down 0..1 lowers her eyes (lids half shut, looking at her sewing). tears 0..1 wet streaks;
// wood 0..1 = she is turning into a kathputli: grain, cracks, the colour of old wood.
export const KesarFace: React.FC<{ cx: number; cy: number; s?: number; t: number; id: string; talk?: number; smile?: number; look?: number; down?: number; tears?: number; wood?: number }> = ({
  cx, cy, s = 1, t, id, talk = 0, smile = 0.3, look = 0, down = 0, tears = 0, wood = 0,
}) => {
  const open = talk * (0.35 + 0.65 * Math.abs(noise2D(`${id}k`, t * 6.5, 0)));
  const lamp = 0.85 + noise2D(`${id}l`, t * 5, 0) * 0.15;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <defs>
        <radialGradient id={`ks-${id}`} cx="32%" cy="70%" r="85%">
          <stop offset="0%" stopColor="#b9805a" stopOpacity={lamp} />
          <stop offset="55%" stopColor="#6b4129" />
          <stop offset="100%" stopColor="#1e120b" />
        </radialGradient>
        <linearGradient id={`ko-${id}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#d9cbb2" stopOpacity={lamp} />
          <stop offset="60%" stopColor="#7c7365" />
          <stop offset="100%" stopColor="#1b1814" />
        </linearGradient>
        <radialGradient id={`ke-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c9d2d6" />
          <stop offset="70%" stopColor="#8d989e" />
          <stop offset="100%" stopColor="#5b646a" />
        </radialGradient>
      </defs>
      {/* Odhni: hood around the face, falling over the shoulders. */}
      <path d="M -330 700 C -350 300 -330 -120 -200 -240 Q 0 -360 200 -240 C 330 -120 350 300 330 700 Z" fill={`url(#ko-${id})`} />
      <path d="M -330 700 C -350 300 -330 -120 -200 -240 Q 0 -360 200 -240" stroke="#a8956a" strokeWidth={5} fill="none" opacity={0.35} />
      <ellipse cx={0} cy={20} rx={128} ry={172} fill={`url(#ks-${id})`} />
      {/* Grey hair parting under the odhni. */}
      <path d="M -112 -80 C -100 -150 -40 -176 0 -176 C 40 -176 100 -150 112 -80 C 70 -128 30 -138 0 -136 C -30 -138 -70 -128 -112 -80 Z" fill="#8a857c" />
      {/* Wrinkles. */}
      <g stroke="#2a170d" strokeWidth={3} fill="none" opacity={0.7} strokeLinecap="round">
        <path d="M -70 -98 Q 0 -110 70 -98" /><path d="M -60 -82 Q 0 -92 60 -82" />
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <path d={`M ${sd * 96} -40 l ${sd * 22} -10 M ${sd * 98} -30 l ${sd * 24} 0 M ${sd * 96} -20 l ${sd * 20} 10`} />
            <path d={`M ${sd * 30} 62 Q ${sd * 50} 92 ${sd * 48} 124`} strokeWidth={4} />
            <path d={`M ${sd * 34} -6 Q ${sd * 56} 6 ${sd * 80} -4`} />
          </g>
        ))}
        <path d="M -40 150 Q 0 162 40 150" />
      </g>
      {/* Thin grey brows. */}
      {[-1, 1].map((sd) => <path key={`b${sd}`} d={`M ${sd * 20} -64 Q ${sd * 54} -74 ${sd * 90} -58`} stroke="#9a948a" strokeWidth={5} fill="none" strokeLinecap="round" />)}
      {/* Eyes: a little too wide, pale clouded irises, pinpoint pupils, no lids moving. */}
      {[-1, 1].map((sd) => {
        const ex = sd * 54, ey = -30;
        return (
          <g key={sd}>
            <path d={`M ${ex - 32} ${ey} Q ${ex} ${ey - 34} ${ex + 32} ${ey} Q ${ex} ${ey + 28} ${ex - 32} ${ey} Z`} fill="#d8cdb3" />
            <circle cx={ex + look * 10} cy={ey - 2 + down * 9} r={15} fill={`url(#ke-${id})`} />
            <circle cx={ex + look * 10} cy={ey - 2 + down * 9} r={3.5} fill="#050302" />
            <circle cx={ex + look * 10 - 5} cy={ey - 8 + down * 9} r={3} fill="#fff" opacity={0.6} />
            {down > 0 && <path d={`M ${ex - 34} ${ey + 1} Q ${ex} ${ey - 36} ${ex + 34} ${ey + 1} Q ${ex} ${ey - 34 + down * 46} ${ex - 34} ${ey + 1} Z`} fill="#6b4129" />}
            <path d={down > 0 ? `M ${ex - 32} ${ey} Q ${ex} ${ey - 34 + down * 44} ${ex + 32} ${ey}` : `M ${ex - 32} ${ey} Q ${ex} ${ey - 34} ${ex + 32} ${ey}`} stroke="#1a0e08" strokeWidth={5} fill="none" />
            <path d={`M ${ex - 26} ${ey + 14} Q ${ex} ${ey + 26} ${ex + 26} ${ey + 14}`} stroke="#2a170d" strokeWidth={3} fill="none" opacity={0.7} />
          </g>
        );
      })}
      <path d="M -4 -14 Q -16 50 -22 66 Q 0 78 22 66" stroke="#00000088" strokeWidth={5} fill="none" />
      <circle cx={20} cy={56} r={5} fill="#e8eef2" />
      {/* Mouth: thin dry lips, a slight smile; opens dark with a couple of teeth when she talks. */}
      {open > 0.08 ? (
        <g>
          <ellipse cx={0} cy={112} rx={30} ry={6 + open * 22} fill="#120706" />
          <rect x={-14} y={106 - open * 10} width={9} height={10} fill="#cbbf9c" />
          <rect x={8} y={106 - open * 10} width={8} height={9} fill="#b8aa84" />
        </g>
      ) : (
        <path d={`M -40 ${110 - smile * 4} Q 0 ${112 + smile * 10} 40 ${110 - smile * 4}`} stroke="#3a1a14" strokeWidth={5} fill="none" strokeLinecap="round" />
      )}
      {/* Silver hoops peeking out of the odhni. */}
      {[-1, 1].map((sd) => <ellipse key={`h${sd}`} cx={sd * 132} cy={70} rx={22} ry={30} fill="none" stroke="#cfd6db" strokeWidth={6} opacity={0.8} />)}
      {tears > 0 && [-1, 1].map((sd) => <path key={`t${sd}`} d={`M ${sd * 56} -12 Q ${sd * 64} 60 ${sd * 58} ${-12 + 150 * tears}`} stroke="#e8f0ff" strokeWidth={4} fill="none" opacity={0.6} />)}
      {wood > 0 && (
        <g opacity={wood}>
          <ellipse cx={0} cy={20} rx={128} ry={172} fill="#8a5a33" opacity={0.75} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${-110 + i * 36} -140 C ${-100 + i * 36} -20 ${-120 + i * 36} 80 ${-104 + i * 36} 180`} stroke="#4a2a12" strokeWidth={4} fill="none" />)}
          <path d="M 30 -160 L 46 -90 L 30 -40 L 52 20 L 40 90" stroke="#1a0c04" strokeWidth={6} fill="none" />
          {[-1, 1].map((sd) => <circle key={sd} cx={sd * 54} cy={-30} r={12} fill="#1a0c04" />)}
        </g>
      )}
      <ellipse cx={0} cy={20} rx={128} ry={172} fill="none" stroke="#000" strokeWidth={30} opacity={0.25} />
    </g>
  );
};

// An old hand gripping a door edge, three heavy silver kade on the wrist.
export const KesarHand: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const glint = 0.5 + 0.5 * Math.sin(t * 3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -60 380 L -40 60 L 50 60 L 70 380 Z" fill="#4e3020" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={-58} y={40 + i * 34} width={118} height={28} rx={12} fill="#9aa4ab" />
          <rect x={-50} y={44 + i * 34} width={100} height={7} rx={3} fill="#e6edf2" opacity={0.4 + glint * 0.5} />
          {Array.from({ length: 6 }).map((_, k) => <circle key={k} cx={-44 + k * 17} cy={58 + i * 34} r={3} fill="#5f6870" />)}
        </g>
      ))}
      <path d="M -44 40 C -60 -20 -50 -90 -20 -110 L 50 -110 C 70 -70 66 0 50 40 Z" fill="#5b3a27" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${-30 + i * 22} -105 C ${-36 + i * 22} -170 ${-20 + i * 22} -200 ${-4 + i * 22} -196 C ${8 + i * 22} -190 ${6 + i * 22} -160 ${2 + i * 22} -105`}
          fill="#5b3a27" stroke="#2a170d" strokeWidth={3} />
      ))}
      {[0, 1, 2, 3].map((i) => <path key={`k${i}`} d={`M ${-26 + i * 22} -150 q 10 4 18 0`} stroke="#2a170d" strokeWidth={3} fill="none" />)}
    </g>
  );
};

// A forearm and wrist across the frame. mark 0..1 draws a thin red thread-line around the wrist.
export const Wrist: React.FC<{ mark: number; t: number }> = ({ mark, t }) => {
  const pulse = 0.8 + 0.2 * Math.sin(t * 6);
  return (
    <g>
      <defs>
        <linearGradient id="armG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2418" />
          <stop offset="40%" stopColor="#a9775a" />
          <stop offset="100%" stopColor="#2a1810" />
        </linearGradient>
      </defs>
      <path d="M -40 860 C 300 820 560 840 760 860 C 880 870 960 880 1120 900 L 1120 1180 C 960 1170 880 1160 760 1150 C 560 1150 300 1170 -40 1150 Z" fill="url(#armG)" />
      <path d="M 640 870 C 660 960 660 1060 640 1150" stroke="#00000033" strokeWidth={10} fill="none" />
      <path d="M 140 1000 C 300 990 480 1000 600 1010" stroke="#4a6a9a" strokeWidth={5} fill="none" opacity={0.35} />
      <path d="M 680 864 C 700 960 700 1060 680 1152" stroke="#c4121b" strokeWidth={6} fill="none"
        strokeDasharray="300" strokeDashoffset={300 * (1 - mark)} opacity={pulse} />
      <path d="M 680 864 C 700 960 700 1060 680 1152" stroke="#ff2a2a" strokeWidth={22} fill="none"
        strokeDasharray="300" strokeDashoffset={300 * (1 - mark)} opacity={0.18 * mark} />
    </g>
  );
};
