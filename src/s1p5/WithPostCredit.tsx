// Part 5 for Instagram followed by its post-credit scene (./PostCreditReel), as one reel.
import React from 'react';
import { Series } from 'remotion';
import s1p5 from '../generated/S1P5.json';
import { Part5 } from './Part5';
import { PC_REEL_SECONDS, PostCreditReel } from './PostCreditReel';

const PC_FRAMES = Math.round(PC_REEL_SECONDS * s1p5.fps);
export const P5_WITH_PC_FRAMES = s1p5.durationInFrames + PC_FRAMES;

export const Part5WithPostCredit: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={s1p5.durationInFrames}><Part5 /></Series.Sequence>
    <Series.Sequence durationInFrames={PC_FRAMES}><PostCreditReel /></Series.Sequence>
  </Series>
);
