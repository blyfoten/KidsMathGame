import React, { ReactNode, useEffect, useState } from 'react';
import type { Character, Dance } from '../utils/catalogue';
import { playMusic } from '../utils/audio';
import { DANCES, LOOP_BEATS } from '../utils/dances';

interface DancingHeroProps {
  character: Character;
  dance: Dance;
  music: boolean;
  /** How high up the head or hat reaches. */
  top: number;
  skin: string;
  // The parts of the hero, drawn where they are when it stands still.
  behind: ReactNode;
  back: ReactNode;
  body: ReactNode;
  head: ReactNode;
  overBody: ReactNode;
  leftHand: ReactNode;
  rightHand: ReactNode;
  around: ReactNode;
  pet: ReactNode;
}

const SHOES: Record<Character, string> = {
  wizard: '#6b4226',
  knight: '#7c8aa3',
  fairy: '#a56be0',
  ninja: '#343c63',
  cat: '#f2a65a',
  pirate: '#343c63',
  robot: '#5a8f98',
};

/** One curved stroke from `from` towards `to`, no longer than two halves. Returns where it ends. */
const limb = (from: number[], to: number[], half: number, bend: number) => {
  const distance = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const reach = Math.min(1, (2 * half) / distance);
  const dx = (to[0] - from[0]) * reach;
  const dy = (to[1] - from[1]) * reach;
  const length = distance * reach;
  const out = (Math.sqrt(Math.max(0, half * half - (length * length) / 4)) * bend * 1.5) / length;
  const end = [from[0] + dx, from[1] + dy];
  return { d: `M${from} Q${from[0] + dx / 2 - dy * out} ${from[1] + dy / 2 + dx * out} ${end}`, end };
};

/** An arm that ripples from the shoulder out to the hand. */
const noodle = (from: number[], side: number, beat: number) => {
  const points = Array.from({ length: 19 }, (_, i) => {
    const t = i / 18;
    return [
      from[0] + side * 46 * t,
      from[1] - 8 * t + 13 * Math.sqrt(t) * Math.sin(6.2 * t - side * 1.2 - beat * Math.PI),
    ];
  });
  return { d: `M${points.join('L')}`, end: points[18] };
};

const DancingHero: React.FC<DancingHeroProps> = ({ character, dance, music, top, skin, ...parts }) => {
  const [beat, setBeat] = useState(0);
  const { bpm, musicFrom, pose } = DANCES[dance];

  useEffect(() => {
    const start = performance.now();
    let frame = requestAnimationFrame(function next(now) {
      setBeat((Math.max(0, now - start) / 60000) * bpm);
      frame = requestAnimationFrame(next);
    });
    const stopMusic = music
      ? playMusic(`/audio/${dance}.mp3`, musicFrom, (LOOP_BEATS * 60) / bpm, start)
      : () => {};
    // The page is hidden when the phone is locked or another app is opened.
    document.addEventListener('visibilitychange', stopMusic);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', stopMusic);
      stopMusic();
    };
  }, [bpm, dance, music, musicFrom]);

  const p = pose(beat, top);
  const [hipX, hipY] = p.hip;
  const [chestX, chestY] = p.chest;
  const lean = (hipX - chestX) / 57;
  const stretch = (48 + hipY - chestY) / 57;
  // Moves the shoulders with the chest and the hem with the hips.
  const torso = `matrix(1 0 ${lean} ${stretch} ${chestX - 86 * lean} ${86 + chestY - 86 * stretch})`;
  const pulse = Math.sin(beat * Math.PI);

  const arm = (hand: 'lh' | 'rh') => {
    const left = hand === 'lh';
    const shoulder = [(left ? 46 : 74) + chestX, 94 + chestY];
    const { d, end } = p.arms[1]
      ? noodle(shoulder, left ? -1 : 1, beat)
      : limb(shoulder, p[hand], p.arms[0], p[hand][2]);
    return (
      <g key={hand}>
        <path d={d} fill="none" strokeWidth="5" />
        <circle cx={end[0]} cy={end[1]} r="4.8" fill={skin} strokeWidth="2.6" />
        <g transform={`translate(${end[0] - (left ? 27 : 93)} ${end[1] - 113})`}>
          {left ? parts.leftHand : parts.rightHand}
        </g>
      </g>
    );
  };

  const leg = (foot: 'lf' | 'rf') => {
    const side = foot === 'lf' ? -1 : 1;
    const { d, end } = limb([60 + 8 * side + hipX, 130 + hipY], [p[foot][0], p[foot][1] - 3], 15.5, p[foot][2]);
    return (
      <>
        <path d={d} fill="none" strokeWidth="5" />
        <path
          d={`M${end[0] - 5 * side} ${end[1] + 5} q${-side} -8 ${4 * side} -8 q${8 * side} 0 ${9 * side} 8Z`}
          fill={SHOES[character]}
          strokeWidth="2.6"
        />
      </>
    );
  };

  const hands = ['lh', 'rh'] as const;

  return (
    <g transform="translate(60 147) scale(0.88) translate(-60 -164)">
      <ellipse cx={60 + p.move[0]} cy="164" rx="30" ry="4" fill="#1f2a5c" opacity="0.15" stroke="none" />
      <g transform={`translate(${p.move[0]} ${p.move[1]}) rotate(${p.move[2]} 60 110)`}>
        <g
          transform={
            character === 'cat'
              ? `translate(${hipX} ${hipY - 8}) rotate(${-hipX} 80 136)`
              : `translate(${chestX + 60} ${chestY}) scale(${character === 'fairy' ? 1 + 0.07 * pulse : 1} 1) translate(-60 0)`
          }
        >
          {parts.behind}
        </g>
        <g transform={torso}>{parts.back}</g>
        {hands.filter((hand) => p[hand][3] > 0.5).map(arm)}
        {leg('lf')}
        {leg('rf')}
        <g transform={torso}>{parts.body}</g>
        <g transform={`translate(${chestX + p.head[0]} ${chestY + p.head[1]}) rotate(${p.head[2]} 60 86)`}>
          {parts.head}
        </g>
        <g transform={torso}>{parts.overBody}</g>
        {hands.filter((hand) => p[hand][3] <= 0.5).map(arm)}
      </g>
      {parts.around}
      <g transform={`translate(16 ${17 - 4 * Math.abs(pulse)})`}>{parts.pet}</g>
    </g>
  );
};

export default DancingHero;
