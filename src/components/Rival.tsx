import React from 'react';
import type { RivalId } from '../utils/rivals';

interface RivalProps {
  rival: RivalId;
  mood?: 'neutral' | 'happy' | 'sad';
  className?: string;
}

const MOUTH = {
  neutral: 'M50 82 H70',
  happy: 'M46 78 Q60 98 74 78 Z',
  sad: 'M50 87 Q60 77 70 87',
};

const Rival: React.FC<RivalProps> = ({ rival, mood = 'neutral', className }) => (
  <svg
    viewBox="0 0 120 150"
    className={className}
    aria-hidden="true"
    stroke="#1f2a5c"
    strokeWidth="3"
    strokeLinejoin="round"
    strokeLinecap="round"
  >
    {rival === 'slime' && (
      <g>
        <path d="M12 143 Q6 122 20 100 Q28 40 60 40 Q92 40 100 100 Q114 122 108 143 Q60 149 12 143Z" fill="#6fd08c" />
        <path d="M36 66 Q42 53 54 50" fill="none" stroke="#fff" strokeWidth="5" />
        <circle cx="32" cy="122" r="5" fill="#a9e8bb" />
        <circle cx="88" cy="114" r="7" fill="#a9e8bb" />
      </g>
    )}
    {rival === 'goblin' && (
      <g>
        <path d="M44 100 H76 L84 143 H36Z" fill="#a8743f" />
        <path d="M44 106 L26 124 M76 106 L94 124" strokeWidth="9" />
        <path d="M44 106 L26 124 M76 106 L94 124" stroke="#8fbf4d" strokeWidth="4" />
        <path d="M34 62 L4 46 L30 86Z M86 62 L116 46 L90 86Z" fill="#8fbf4d" />
        <ellipse cx="60" cy="72" rx="32" ry="32" fill="#8fbf4d" />
        <path d="M46 43 Q52 24 58 40 Q64 18 72 42Z" fill="#d6562b" />
      </g>
    )}
    {rival === 'dragon' && (
      <g>
        <path d="M36 98 L4 70 L12 118 L36 124Z M84 98 L116 70 L108 118 L84 124Z" fill="#ffb067" />
        <path d="M40 94 H80 L90 143 H30Z" fill="#e2554a" />
        <path d="M48 104 H72 L76 143 H44Z" fill="#ffd9a0" />
        <path d="M46 118 H74 M45 131 H75" />
        <path d="M36 50 L26 20 L50 40Z M84 50 L94 20 L70 40Z" fill="#ffd9a0" />
        <ellipse cx="60" cy="70" rx="33" ry="31" fill="#e2554a" />
        <path d="M54 39 L60 24 L66 39Z" fill="#ffb067" />
      </g>
    )}

    <g fill="#fff">
      <circle cx="47" cy="66" r="8" />
      <circle cx="73" cy="66" r="8" />
    </g>
    <g fill="#1f2a5c" stroke="none">
      <circle cx="45" cy="67" r="3.5" />
      <circle cx="71" cy="67" r="3.5" />
    </g>
    {mood !== 'sad' && <path d="M38 54 L54 60 M82 54 L66 60" />}
    <path d={MOUTH[mood]} fill={mood === 'happy' ? '#d62839' : 'none'} />
    {rival !== 'slime' && mood === 'happy' && <path d="M52 79 l3 7 l3-7 M62 79 l3 7 l3-7" fill="#fff" strokeWidth="1.5" />}
  </svg>
);

export default Rival;
