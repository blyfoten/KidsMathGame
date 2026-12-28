import React from 'react';
import type { Character, Item } from '../contexts/UserContext';

interface HeroProps {
  character: Character;
  items?: Item[];
  mood?: 'neutral' | 'happy' | 'sad';
  className?: string;
}

const BODY = { wizard: '#7b5cd6', knight: '#9fb0c8', fairy: '#ff8fb8' };
const MOUTH = {
  neutral: 'M53 67 Q60 71 67 67',
  happy: 'M50 64 Q60 80 70 64 Z',
  sad: 'M53 71 Q60 64 67 71',
};

const Star = ({ x, y, size }: { x: number; y: number; size: number }) => (
  <path
    transform={`translate(${x} ${y}) scale(${size})`}
    d="M0-10 3-3 10-3 4 2 6 10 0 5-6 10-4 2-10-3-3-3Z"
    fill="#ffc93c"
  />
);

const Hero: React.FC<HeroProps> = ({ character, items = [], mood = 'neutral', className }) => (
  <svg
    viewBox="0 0 120 150"
    className={className}
    aria-hidden="true"
    stroke="#1f2a5c"
    strokeWidth="3"
    strokeLinejoin="round"
    strokeLinecap="round"
  >
    {character === 'fairy' && (
      <g fill="#d5f5ff">
        <ellipse cx="25" cy="93" rx="14" ry="24" transform="rotate(-35 25 93)" />
        <ellipse cx="95" cy="93" rx="14" ry="24" transform="rotate(35 95 93)" />
      </g>
    )}
    {items.includes('cape') && (
      <g>
        <path d="M42 86 Q22 112 14 143 L106 143 Q98 112 78 86Z" fill="#d62839" />
        <g strokeWidth="1.5">
          <Star x={27} y={130} size={0.5} />
          <Star x={94} y={130} size={0.5} />
          <Star x={34} y={110} size={0.35} />
          <Star x={87} y={112} size={0.35} />
        </g>
      </g>
    )}

    <path d="M44 86 L76 86 L86 143 L34 143Z" fill={BODY[character]} />
    <path d="M44 94 L27 113 M76 94 L93 113" strokeWidth="9" />
    <path d="M44 94 L27 113 M76 94 L93 113" stroke={BODY[character]} strokeWidth="4" />
    {character === 'knight' && <path d="M60 100 v22 M50 109 h20" stroke="#d62839" strokeWidth="6" />}
    {character === 'fairy' && <Star x={60} y={112} size={0.8} />}

    {character === 'fairy' && <circle cx="60" cy="60" r="31" fill="#e07a2f" />}
    {character === 'knight' && <path d="M29 86 V56 a31 31 0 0 1 62 0 V86Z" fill="#c9d4e3" />}
    <circle cx="60" cy="62" r="25" fill="#ffe0c2" />
    {character === 'fairy' && <path d="M36 55 Q50 52 60 38 Q70 52 84 55 Q80 34 60 34 Q40 34 36 55Z" fill="#e07a2f" />}
    {character === 'wizard' && (
      <path d="M36 66 Q38 104 60 112 Q82 104 84 66 Q74 60 60 61 Q46 60 36 66Z" fill="#f4f6fb" />
    )}
    <path d={MOUTH[mood]} fill={mood === 'happy' ? '#d62839' : 'none'} />
    <g fill="#1f2a5c" stroke="none">
      <circle cx="51" cy="55" r="3.5" />
      <circle cx="69" cy="55" r="3.5" />
    </g>

    {items.includes('hat') ? (
      <g>
        <path d="M36 40 L66 3 L84 40Z" fill="#3b4fc4" />
        <ellipse cx="60" cy="41" rx="35" ry="6" fill="#3b4fc4" />
        <g strokeWidth="1.5"><Star x={63} y={25} size={0.7} /></g>
      </g>
    ) : (
      <>
        {character === 'wizard' && <path d="M34 48 Q36 30 60 30 Q84 30 86 48 Q60 38 34 48Z" fill="#7b5cd6" />}
        {character === 'knight' && <path d="M60 26 Q58 8 80 12 Q72 18 72 28Z" fill="#d62839" />}
        {character === 'fairy' && <path d="M46 34 L44 19 L53 27 L60 15 L67 27 L76 19 L74 34Z" fill="#ffc93c" />}
      </>
    )}
    {items.includes('wand') && (
      <g>
        <path d="M89 120 L104 86" strokeWidth="5" />
        <g strokeWidth="2"><Star x={106} y={80} size={1.1} /></g>
      </g>
    )}
  </svg>
);

export default Hero;
