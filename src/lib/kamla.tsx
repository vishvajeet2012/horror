// Story 1's Kamla at her most frightening, for thumbnails and Stories: drowned and climbing out of the well.
import React from 'react';

// Her face, jaw hanging open past the chin.
const FACE = 'M 540 612 C 642 612 694 700 690 806 C 688 900 652 980 612 1040 C 592 1080 566 1100 540 1102 C 514 1100 488 1080 468 1040 C 428 980 392 900 390 806 C 386 700 438 612 540 612 Z';
const MOUTH = 'M 497 948 C 510 918 570 918 583 948 C 600 1010 574 1072 540 1084 C 506 1072 480 1010 497 948 Z';
// Wet strands in front of her face: [x at the top, sway, length, width].
const STRANDS: [number, number, number, number][] = [
  [430, -18, 1150, 7], [452, 10, 1100, 5], [470, -6, 1180, 8], [492, 14, 990, 4], [510, -10, 1060, 6], [566, 12, 1000, 4],
  [586, -14, 1140, 7], [606, 8, 1090, 5], [628, -8, 1170, 8], [650, 16, 1120, 6], [446, 30, 1210, 9], [636, -26, 1220, 9],
];

// Kamla drowned, coming up out of the well (stage coordinates: face round (540, 850), the well's mouth at y 1150 —
// clip her to it). Grey-green skin and veins, sunken black eyes with a red point in each and black tears, her jaw
// hanging open too far, ragged teeth, wet hair over her face dripping, an old stained pallu.
export const DrownedKamla: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="tgSkin" cx="50%" cy="42%" r="62%">
        <stop offset="0%" stopColor="#c6cfc6" />
        <stop offset="55%" stopColor="#7d8a81" />
        <stop offset="100%" stopColor="#2e3833" />
      </radialGradient>
      <radialGradient id="tgSocket">
        <stop offset="0%" stopColor="#000" />
        <stop offset="60%" stopColor="#050304" />
        <stop offset="100%" stopColor="#2a1c26" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="tgEye">
        <stop offset="0%" stopColor="#ff3a2a" stopOpacity={0.95} />
        <stop offset="100%" stopColor="#ff0000" stopOpacity={0} />
      </radialGradient>
      <linearGradient id="tgUnder" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stopColor="#c0141e" stopOpacity={0.55} />
        <stop offset="60%" stopColor="#c0141e" stopOpacity={0} />
      </linearGradient>
      <clipPath id="tgFace"><path d={FACE} /></clipPath>
    </defs>
    {/* the pallu, old and stained, over her head */}
    <path d="M 286 1160 C 300 960 320 760 380 660 C 430 580 490 548 540 548 C 590 548 650 580 700 660 C 760 760 780 960 794 1160 Z" fill="#6c6e68" />
    <path d="M 286 1160 C 300 960 320 760 380 660 C 430 580 490 548 540 548 C 590 548 650 580 700 660 C 760 760 780 960 794 1160 Z" fill="#14181a" opacity={0.45} />
    {[[350, 900, 40, 120], [740, 980, 46, 110], [610, 600, 60, 26]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#2a2a24" opacity={0.5} />)}
    {/* wet hair behind her face */}
    <path d="M 372 1160 C 360 920 372 720 430 650 C 480 596 600 596 650 650 C 708 720 720 920 708 1160 Z" fill="#040405" />
    <g transform="rotate(-6 540 850)">
      <path d={FACE} fill="url(#tgSkin)" />
      <g clipPath="url(#tgFace)">
        <rect x={380} y={600} width={320} height={520} fill="url(#tgUnder)" />
        {/* veins */}
        <g stroke="#3c2c40" strokeWidth={2.4} fill="none" opacity={0.65}>
          <path d="M 420 700 q 20 30 12 60 q -6 24 10 50 M 432 760 q 18 6 26 -8" />
          <path d="M 660 720 q -18 34 -8 66 q 8 22 -6 46 M 652 786 q -20 4 -26 -10" />
          <path d="M 470 880 q 14 26 4 54 M 612 872 q -10 30 2 60" />
        </g>
        {/* cracks at the corners of the mouth */}
        <path d="M 497 950 l -20 -10 l -10 14 M 583 950 l 22 -12 l 8 16" stroke="#2a1c22" strokeWidth={2.4} fill="none" />
      </g>
      {/* sunken eye sockets, uneven */}
      <ellipse cx={484} cy={792} rx={58} ry={50} fill="url(#tgSocket)" />
      <ellipse cx={598} cy={786} rx={62} ry={54} fill="url(#tgSocket)" />
      <ellipse cx={486} cy={794} rx={30} ry={24} fill="#000" />
      <ellipse cx={600} cy={788} rx={33} ry={27} fill="#000" />
      {/* a red point in each */}
      {[[488, 795], [602, 789]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={30} fill="url(#tgEye)" />
          <circle cx={x} cy={y} r={7} fill="#ff2a1e" />
          <circle cx={x - 2} cy={y - 2} r={2.2} fill="#fff" opacity={0.85} />
        </g>
      ))}
      {/* black tears running from both eyes */}
      <g stroke="#120607" strokeWidth={6} fill="none" strokeLinecap="round">
        <path d="M 470 816 C 466 850 476 880 468 920" />
        <path d="M 500 818 C 504 846 496 870 502 896" strokeWidth={4} />
        <path d="M 586 812 C 582 852 592 886 584 934" />
        <path d="M 618 814 C 622 840 614 860 620 882" strokeWidth={4} />
      </g>
      {[[468, 924, 7], [584, 938, 7], [502, 900, 5]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#120607" />)}
      {/* nose: two slits */}
      <path d="M 528 880 l -6 14 M 552 880 l 6 14" stroke="#1c2420" strokeWidth={4} strokeLinecap="round" />
      {/* the mouth, hanging open, ragged teeth */}
      <path d={MOUTH} fill="#050303" stroke="#3a1f2c" strokeWidth={5} />
      <g fill="#c9c1a6">
        {[506, 520, 534, 548, 562, 574].map((x, i) => <path key={i} d={`M ${x} ${930 + (i % 2) * 2} l 6 ${18 + (i % 3) * 6} l 6 ${-18 - (i % 3) * 6} Z`} />)}
        {[514, 532, 550, 566].map((x, i) => <path key={`b${i}`} d={`M ${x} ${1066 - (i % 2) * 4} l 6 ${-16 - (i % 2) * 6} l 6 ${16 + (i % 2) * 6} Z`} />)}
      </g>
    </g>
    {/* wet strands across her face, dripping */}
    <g stroke="#020203" fill="none" strokeLinecap="round">
      {STRANDS.map(([x, sw, len, w], i) => (
        <path key={i} d={`M ${x} 600 C ${x + sw} 760 ${x - sw} 920 ${x + sw * 0.5} ${len}`} strokeWidth={w} />
      ))}
    </g>
    {STRANDS.filter((_, i) => i % 3 === 0).map(([x, sw, len], i) => (
      <ellipse key={i} cx={x + sw * 0.5} cy={len + 18 + (i % 2) * 22} rx={4} ry={7} fill="#9fc3d2" opacity={0.65} />
    ))}
  </g>
);

// Bony fingers hooked over the front of the well's rim, black nails. (x, y) = the knuckles; dir 1 or -1 fans them.
export const RimGrip: React.FC<{ x: number; y: number; dir: number }> = ({ x, y, dir }) => (
  <g>
    <ellipse cx={x + dir * 34} cy={y - 18} rx={58} ry={30} fill="#7d8a81" />
    {[0, 1, 2, 3].map((k) => {
      const fx = x + dir * k * 24, len = [64, 74, 70, 56][k];
      return (
        <g key={k}>
          <path d={`M ${fx} ${y - 14} C ${fx + dir * 2} ${y + 10} ${fx - dir * 4} ${y + len * 0.6} ${fx - dir * 2} ${y + len}`} stroke="#8f9a92" strokeWidth={17} strokeLinecap="round" fill="none" />
          <path d={`M ${fx - 7} ${y + 14} h 14`} stroke="#4d5751" strokeWidth={2.4} />
          <path d={`M ${fx - dir * 2 - 7} ${y + len - 4} L ${fx - dir * 2} ${y + len + 18} L ${fx - dir * 2 + 7} ${y + len - 4} Z`} fill="#0e0606" />
        </g>
      );
    })}
  </g>
);
