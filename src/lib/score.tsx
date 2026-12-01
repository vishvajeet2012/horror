// The score under a part (Story 1 Part 1's recipe): a low drone that climbs through the night, and an organ under
// the last act. It is given as pieces [from, to, volume at from, volume at to]; a piece ends where a silence starts
// and the next begins where it ends, so nothing of the score exists in a silence. (One long looped cue with a
// volume curve left a faint drone in Story 6 Part 1's silences, so pieces are never looped.)
import React from 'react';
import { Html5Audio, Sequence, staticFile, useVideoConfig } from 'remotion';

export type ScorePiece = [from: number, to: number, v0: number, v1: number];

const DRONE = 'sound/drones/low-drone-loop.wav'; // 30 s
const ORGAN = 'sound/drones/creepy-organ-drone.mp3'; // 95 s

const Piece: React.FC<{ src: string; piece: ScorePiece; duck: (t: number) => number; fadeIn: number }> = ({ src, piece, duck, fadeIn }) => {
  const { fps } = useVideoConfig();
  const [a, b, v0, v1] = piece;
  const volume = (f: number) => {
    const t = a + f / fps;
    const v = (v0 + (v1 - v0) * Math.min(1, Math.max(0, (t - a) / (b - a)))) * duck(t) * Math.min(1, (t - a) / fadeIn) * Math.min(1, Math.max(0, (b - t) / 0.25));
    return Math.max(0, Math.min(1, v));
  };
  return (
    <Sequence from={Math.round(a * fps)} durationInFrames={Math.max(1, Math.round((b - a) * fps))} layout="none" name={`score ${src.split('/').pop()}`}>
      <Html5Audio src={staticFile(src)} volume={volume} />
    </Sequence>
  );
};

export const Score: React.FC<{ duck: (t: number) => number; drone: ScorePiece[]; organ?: ScorePiece[] }> = ({ duck, drone, organ = [] }) => {
  for (const [a, b] of drone) if (b - a > 29.5) throw new Error(`score: drone piece ${a.toFixed(1)}–${b.toFixed(1)} is longer than the 30 s file`);
  for (const [a, b] of [...drone, ...organ]) if (b <= a) throw new Error(`score: piece ${a.toFixed(1)}–${b.toFixed(1)} is empty`);
  return (
    <>
      {drone.map((p) => <Piece key={`d${p[0]}`} src={DRONE} piece={p} duck={duck} fadeIn={0.8} />)}
      {organ.map((p) => <Piece key={`o${p[0]}`} src={ORGAN} piece={p} duck={duck} fadeIn={2.5} />)}
    </>
  );
};
