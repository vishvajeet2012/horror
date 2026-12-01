import React from 'react';
import { BOLT } from './props';
import type { Timeline } from './timeline';

export type ShotProps = { t: number; tl: Timeline; start: number; end: number };

export const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export const smooth = (p: number) => p * p * (3 - 2 * p);
export const boltOrigin = `${(BOLT.x / 1080) * 100}% ${(BOLT.y / 1920) * 100}%`;

export const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
    {children}
  </svg>
);
