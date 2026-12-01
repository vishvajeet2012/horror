// Contact sheets of the comedy reel C1: 9 frozen moments per page (3x3 at 1/3 size), labelled with their time.
// Frame N = page N (fps 30, so page N is at N/30 s):
//   node tools/stills.mjs C1Sheet 0 0.034 0.067 0.1 0.134 0.167 0.2 0.234 0.267 --png
import React from 'react';
import { AbsoluteFill, Freeze, useCurrentFrame } from 'remotion';
import { Comedy1 } from '../c1/Comedy';

const TIMES = [
  1.5, 4, 5.6, 6.5, 8.5, 11, 14, 19, 29.5,
  33, 41, 48, 54, 60, 66.5, 69, 73.6, 74.6,
  80, 87, 93, 98.5, 103, 108.4, 110.2, 112.5, 125,
  136.5, 143, 152, 158, 161, 166, 170, 172.6, 177.6,
  180, 185.8, 186.8, 189, 194, 199.8, 201.5, 202.3, 205,
  214.5, 219.6, 224, 233, 238, 243, 244.5, 246.6, 252,
  255, 260.5, 264, 268.5, 271.5, 274, 279, 288, 296.5,
  301, 302.6, 306, 310, 316, 320,
  11, 98.5, 158, 161, 180, 189, 205, 214.5, 246.6,
];

export const C1Sheet: React.FC = () => {
  const page = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: '#222' }}>
      {TIMES.slice(page * 9, page * 9 + 9).map((t, i) => (
        <div key={t} style={{ position: 'absolute', left: (i % 3) * 360, top: Math.floor(i / 3) * 640, width: 1080, height: 1920, transform: 'scale(0.3333)', transformOrigin: '0 0', overflow: 'hidden' }}>
          <Freeze frame={Math.round(t * 30)}><Comedy1 /></Freeze>
          <div style={{ position: 'absolute', left: 10, top: 10, fontSize: 90, fontWeight: 800, color: '#fff', background: '#000a', padding: '0 20px', fontFamily: 'sans-serif' }}>{t}s</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
