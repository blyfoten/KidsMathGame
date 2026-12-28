import React from 'react';
import type { RivalId, Tier } from '../utils/rivals';

interface RivalProps {
  rival: RivalId;
  /** Gets a crown at three stars. */
  tier?: Tier;
  mood?: 'neutral' | 'happy' | 'sad';
  className?: string;
}

const MOUTH = {
  neutral: 'M50 82 H70',
  happy: 'M46 78 Q60 98 74 78 Z',
  sad: 'M50 87 Q60 77 70 87',
};

const Rival: React.FC<RivalProps> = ({ rival, tier = 1, mood = 'neutral', className }) => (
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

    {rival === 'ghost' && (
      <g>
        <path d="M22 143 V82 Q22 38 60 38 Q98 38 98 82 V143 L85 130 L72 143 L60 130 L48 143 L35 130Z" fill="#e4e9fb" />
        <path d="M22 98 Q6 98 8 84 M98 98 Q114 98 112 84" fill="none" />
        <circle cx="38" cy="82" r="5" fill="#ffc6da" stroke="none" />
        <circle cx="82" cy="82" r="5" fill="#ffc6da" stroke="none" />
      </g>
    )}
    {rival === 'octopus' && (
      <g>
        <g fill="none" strokeWidth="15">
          <path d="M36 98 Q14 104 14 134 M48 104 Q36 116 38 139 M72 104 Q84 116 82 139 M84 98 Q106 104 106 134" />
          <path d="M36 98 Q14 104 14 134 M48 104 Q36 116 38 139 M72 104 Q84 116 82 139 M84 98 Q106 104 106 134" stroke="#f08a5d" strokeWidth="9" />
        </g>
        <ellipse cx="60" cy="72" rx="38" ry="38" fill="#f08a5d" />
        <circle cx="36" cy="48" r="4" fill="#ffc2a3" stroke="none" />
        <circle cx="48" cy="41" r="3" fill="#ffc2a3" stroke="none" />
        <circle cx="86" cy="50" r="4" fill="#ffc2a3" stroke="none" />
      </g>
    )}
    {rival === 'cyclops' && (
      <g>
        <path d="M38 98 H82 L92 143 H28Z" fill="#8a5a33" />
        <path d="M34 128 H86" stroke="#ffc93c" strokeWidth="5" />
        <path d="M38 104 L18 126 M82 104 L102 126" strokeWidth="12" />
        <path d="M38 104 L18 126 M82 104 L102 126" stroke="#7aa7e0" strokeWidth="6" />
        <ellipse cx="60" cy="70" rx="35" ry="33" fill="#7aa7e0" />
        <path d="M53 38 L60 18 L67 38Z" fill="#fff3d6" />
      </g>
    )}
    {rival === 'yeti' && (
      <g>
        <path d="M24 143 L18 128 L24 118 L16 106 L26 98 L22 82 L30 74 Q26 38 60 38 Q94 38 90 74 L98 82 L94 98 L104 106 L96 118 L102 128 L96 143Z" fill="#f4f9ff" />
        <ellipse cx="60" cy="74" rx="27" ry="25" fill="#a9d3f5" />
        <path d="M42 118 l5 6 l5-6 M68 118 l5 6 l5-6 M55 130 l5 6 l5-6" fill="none" stroke="#a9c4e0" />
      </g>
    )}
    {rival === 'vampire' && (
      <g>
        <path d="M36 98 L10 143 H110 L84 98 L94 82 L60 104 L26 82Z" fill="#d62839" />
        <path d="M42 98 H78 L86 143 H34Z" fill="#343c63" />
        <path d="M54 100 H66 L62 124 H58Z" fill="#fff" />
        <ellipse cx="60" cy="70" rx="31" ry="32" fill="#dcd3f0" />
        <path d="M29 68 Q26 34 60 34 Q94 34 91 68 Q84 48 72 48 L60 60 L48 48 Q36 48 29 68Z" fill="#343c63" />
      </g>
    )}
    {rival === 'king' && (
      <g>
        <path d="M34 98 L12 143 H108 L86 98Z" fill="#5b3a94" />
        <path d="M14 137 H106" stroke="#fff" strokeWidth="7" />
        <path d="M30 137 v1 M50 137 v1 M70 137 v1 M90 137 v1" />
        <ellipse cx="60" cy="72" rx="34" ry="32" fill="#4a4f86" />
        <path d="M34 48 L28 18 L44 31 L60 11 L76 31 L92 18 L86 48 Q60 38 34 48Z" fill="#ffc93c" />
        <circle cx="60" cy="33" r="4" fill="#d62839" strokeWidth="2" />
      </g>
    )}
    {tier === 3 && rival !== 'king' && (
      <path d="M42 42 L38 20 L50 30 L60 14 L70 30 L82 20 L78 42Z" fill="#ffc93c" />
    )}

    {rival === 'cyclops' ? (
      <g>
        <circle cx="60" cy="64" r="13" fill="#fff" />
        <circle cx="57" cy="65" r="5.5" fill="#1f2a5c" stroke="none" />
        {mood !== 'sad' && <path d="M43 52 L60 57 L77 52" fill="none" />}
      </g>
    ) : (
      <g>
        <g fill={rival === 'king' ? '#ffe066' : '#fff'}>
          <circle cx="47" cy="66" r="8" />
          <circle cx="73" cy="66" r="8" />
        </g>
        <g fill="#1f2a5c" stroke="none">
          <circle cx="45" cy="67" r="3.5" />
          <circle cx="71" cy="67" r="3.5" />
        </g>
        {mood !== 'sad' && <path d="M38 54 L54 60 M82 54 L66 60" />}
      </g>
    )}
    <path
      d={MOUTH[mood]}
      transform={rival === 'cyclops' ? 'translate(0 4)' : undefined}
      fill={mood === 'happy' ? '#d62839' : 'none'}
    />
    {rival === 'vampire' && mood === 'neutral' && (
      <path d="M52 82 l3 8 l3-8 M62 82 l3 8 l3-8" fill="#fff" strokeWidth="1.5" />
    )}
    {rival !== 'slime' && rival !== 'ghost' && mood === 'happy' && (
      <path
        d="M52 79 l3 7 l3-7 M62 79 l3 7 l3-7"
        transform={rival === 'cyclops' ? 'translate(0 4)' : undefined}
        fill="#fff"
        strokeWidth="1.5"
      />
    )}
  </svg>
);

export default Rival;
