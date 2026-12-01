// Instagram Story card for उतारा भाग 2: "PART 2 आ गया". Picture = the reel cover's (Guddi smiling at the upstairs
// window, the ghoonghat in the dark room behind her), scaled down to sit under the title and dimmed for the story.
import React from 'react';
import { StoryPromo } from '../lib/story-promo';
import { Ghoonghat, Guddi } from '../lib/ut';

const Window: React.FC = () => (
  <g transform="translate(54 300) scale(0.9)">
    <rect x={-60} y={-400} width={1200} height={2400} fill="#8a6a44" />
    <rect x={90} y={640} width={900} height={1060} fill="#0e0a09" />
    <defs><clipPath id="s5sWin"><rect x={90} y={640} width={900} height={1060} /></clipPath></defs>
    <g clipPath="url(#s5sWin)">
      <Ghoonghat cx={820} cy={900} s={0.95} t={2} id="s5sgh" light={0.5} tilt={-18} />
      <Guddi cx={470} cy={1140} s={1.15} t={0.4} id="s5sg" smile={0.85} cloth="#c8452a" dupatta="#e0602a" lookY={0.6} blinkSeed={9} />
    </g>
    <rect x={90} y={640} width={900} height={1060} fill="none" stroke="#5a3018" strokeWidth={36} />
  </g>
);

export const S5Story2: React.FC = () => (
  <StoryPromo
    picture={<Window />}
    pictureFilter="brightness(0.62) saturate(0.8)"
    badge="● नया PART 2 आ गया"
    title="उतारा"
    titleSize={200}
    partLine="भाग 2 · फेरे"
    pill="फेरा 1/7"
  />
);
