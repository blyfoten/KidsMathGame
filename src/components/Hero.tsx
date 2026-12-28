import React from 'react';
import { Character, danceOf, Item } from '../utils/catalogue';
import { stageFor } from '../utils/rivals';
import DancingHero from './DancingHero';
import Star from './Star';

interface HeroProps {
  character: Character;
  /** Worn items. */
  items?: Item[];
  level?: number;
  mood?: 'neutral' | 'happy' | 'sad';
  /** Does the worn dance. */
  dancing?: boolean;
  /** Plays the music of the dance. */
  music?: boolean;
  className?: string;
}

const BODY: Record<Character, string> = {
  wizard: '#7b5cd6',
  knight: '#9fb0c8',
  fairy: '#ff8fb8',
  ninja: '#46507e',
  cat: '#f2a65a',
  pirate: '#f4f6fb',
  robot: '#7fc4cc',
};
const FINAL_BODY: Record<Character, string> = {
  wizard: '#2f3a94',
  knight: '#ffc93c',
  fairy: '#a56be0',
  ninja: '#a8233c',
  cat: '#fff0c9',
  pirate: '#1f7a8c',
  robot: '#b48cf0',
};
const OUTFITS: Partial<Record<Item, string>> = {
  fireRobe: '#e2554a',
  royalArmour: '#5b7be0',
  leafDress: '#6fbf5f',
  snowSuit: '#eef4fb',
  spaceSuit: '#dfe6f2',
  captainCoat: '#a8233c',
  rainbowPaint: '#ff8fb8',
};
const SKIN = '#ffe0c2';
const FACE: Partial<Record<Character, string>> = { cat: '#ffd0a0', robot: '#dce6f2' };
const MOUTH = {
  neutral: 'M53 67 Q60 71 67 67',
  happy: 'M50 64 Q60 80 70 64 Z',
  sad: 'M53 71 Q60 64 67 71',
};

/** Drawn behind the body. */
const Behind = ({ character, stage }: { character: Character; stage: number }) => (
  <>
    {character === 'fairy' && (
      <g fill={stage === 3 ? '#ffe9a8' : '#d5f5ff'}>
        {stage >= 1 && (
          <>
            <ellipse cx="25" cy="64" rx="12" ry="26" transform="rotate(-40 25 64)" />
            <ellipse cx="95" cy="64" rx="12" ry="26" transform="rotate(40 95 64)" />
          </>
        )}
        <ellipse cx="25" cy="93" rx="14" ry="24" transform="rotate(-35 25 93)" />
        <ellipse cx="95" cy="93" rx="14" ry="24" transform="rotate(35 95 93)" />
      </g>
    )}
    {character === 'cat' && (
      <>
        <path d="M80 136 Q112 136 104 104" fill="none" strokeWidth="11" />
        <path d="M80 136 Q112 136 104 104" fill="none" stroke="#f2a65a" strokeWidth="5" />
      </>
    )}
    {character === 'ninja' && stage >= 2 && (
      <g>
        <path d="M84 104 L10 30" strokeWidth="9" />
        <path d="M22 42 L10 30" stroke="#ffc93c" strokeWidth="4" />
        <path d="M18 52 L32 38" strokeWidth="6" />
      </g>
    )}
  </>
);

/** What a character has on its body, over the clothes. */
const Front = ({ character, stage }: { character: Character; stage: number }) => (
  <>
    {character === 'wizard' && stage === 3 && (
      <g strokeWidth="1.5">
        <path d="M36 136 H84" stroke="#ffc93c" strokeWidth="5" />
        <Star x={45} y={122} size={0.45} />
        <Star x={76} y={122} size={0.45} />
      </g>
    )}
    {character === 'knight' && (
      <>
        <path d="M60 100 v22 M50 109 h20" stroke="#d62839" strokeWidth="6" />
        {stage >= 2 && (
          <path d="M50 88 Q30 82 28 100 L44 102Z M70 88 Q90 82 92 100 L76 102Z" fill="#d62839" />
        )}
      </>
    )}
    {character === 'fairy' && (
      <>
        <Star x={60} y={112} size={0.8} />
        {stage === 3 && (
          <path d="M34 143 q6.5-12 13 0 q6.5-12 13 0 q6.5-12 13 0 q6.5-12 13 0Z" fill="#ffc93c" />
        )}
      </>
    )}
    {character === 'ninja' && (
      <>
        <path d="M46 92 L68 118 M74 92 L52 118" />
        <path d="M39 119 H81 L83 128 H37Z" fill={stage === 3 ? '#ffc93c' : '#d62839'} />
      </>
    )}
    {character === 'cat' && (
      <>
        <ellipse cx="60" cy="122" rx="14" ry="17" fill="#ffe8cc" />
        {stage === 3 && <path d="M36 136 H84" stroke="#d62839" strokeWidth="5" />}
        {stage >= 1 && (
          <g fill="#d62839">
            <path d="M60 95 L44 87 V103Z M60 95 L76 87 V103Z" />
            <circle cx="60" cy="95" r="4" />
          </g>
        )}
      </>
    )}
    {character === 'pirate' && (
      <>
        {stage < 3 && (
          <path d="M42 98 H78 M40 109 H80 M38 120 H82" stroke="#d62839" strokeWidth="5" strokeLinecap="butt" />
        )}
        {stage === 3 && (
          <g fill="#ffc93c" strokeWidth="2">
            <path d="M60 90 V143" />
            <circle cx="52" cy="100" r="3" />
            <circle cx="68" cy="100" r="3" />
            <circle cx="52" cy="113" r="3" />
            <circle cx="68" cy="113" r="3" />
          </g>
        )}
        <path d="M37 126 H83 L84 134 H36Z" fill="#6b4226" />
        <rect x="54" y="125" width="12" height="10" fill="#ffc93c" />
      </>
    )}
    {character === 'robot' && (
      <>
        <rect x="46" y="98" width="28" height="22" rx="3" fill="#dce6f2" />
        <g strokeWidth="2">
          <circle cx="53" cy="105" r="3" fill="#d62839" />
          <circle cx="67" cy="105" r="3" fill="#ffc93c" />
          <path d="M51 114 H69" />
        </g>
        {stage >= 1 && (
          <path d="M44 88 a9 9 0 0 0 -18 6 l12 6Z M76 88 a9 9 0 0 1 18 6 l-12 6Z" fill="#ffc93c" />
        )}
        {stage === 3 && <path d="M36 134 H84" stroke="#8ff0e4" strokeWidth="5" />}
      </>
    )}
  </>
);

/** Trim that makes a bought outfit more than a new colour. */
const OutfitTrim = ({ items }: { items: Item[] }) => (
  <>
    {items.includes('fireRobe') && (
      <path d="M34 143 L41 122 L47 134 L54 116 L60 132 L66 116 L73 134 L79 122 L86 143Z" fill="#ffc93c" />
    )}
    {items.includes('royalArmour') && (
      <path d="M37 126 L60 138 L83 126 L86 143 H34Z" fill="#ffc93c" />
    )}
    {items.includes('leafDress') && (
      <path d="M34 143 L38 126 L47 141 L53 126 L60 141 L67 126 L73 141 L82 126 L86 143Z" fill="#2f8f4e" />
    )}
    {items.includes('snowSuit') && (
      <g stroke="#7fb4e8" strokeWidth="2.5">
        <path d="M46 131 v10 M41 136 h10 M74 131 v10 M69 136 h10" />
      </g>
    )}
    {items.includes('spaceSuit') && (
      <g>
        <path d="M35 136 H85" stroke="#3b82d6" strokeWidth="5" />
        <path d="M48 90 H72" stroke="#3b82d6" strokeWidth="5" />
      </g>
    )}
    {items.includes('captainCoat') && (
      <path d="M46 88 L58 108 L56 124 H40Z M74 88 L62 108 L64 124 H80Z" fill="#ffc93c" strokeWidth="2" />
    )}
    {items.includes('rainbowPaint') && (
      <g strokeWidth="5" strokeLinecap="butt">
        <path d="M38 126 H82" stroke="#ffc93c" />
        <path d="M37 132 H83" stroke="#6fd08c" />
        <path d="M36 138 H84" stroke="#5b9be6" />
      </g>
    )}
  </>
);

const Head = ({ character, stage }: { character: Character; stage: number }) => (
  <>
    {character === 'fairy' && <circle cx="60" cy="60" r="31" fill="#e07a2f" />}
    {character === 'knight' && (
      <path d="M29 86 V56 a31 31 0 0 1 62 0 V86Z" fill={stage === 3 ? '#e0a100' : '#c9d4e3'} />
    )}
    {character === 'ninja' && (
      <path d="M30 80 V56 a30 30 0 0 1 60 0 V80 Q60 98 30 80Z" fill={stage === 3 ? '#7d1a2d' : '#343c63'} />
    )}
    {character === 'cat' && (
      <g fill="#f2a65a">
        <path d="M34 56 L32 22 L58 38Z M86 56 L88 22 L62 38Z" />
        <circle cx="60" cy="62" r="29" />
        {stage >= 2 && <path d="M60 33 v9 M50 35 l2 7 M70 35 l-2 7" stroke="#b86a24" strokeWidth="4" />}
      </g>
    )}
    {character === 'pirate' && <path d="M36 66 Q30 92 42 90 M84 66 Q90 92 78 90" fill="none" strokeWidth="6" />}

    {character === 'robot' ? (
      <rect x="33" y="36" width="54" height="50" rx="10" fill={FACE.robot} />
    ) : (
      <circle cx="60" cy="62" r="25" fill={FACE[character] ?? SKIN} />
    )}

    {character === 'fairy' && (
      <path d="M36 55 Q50 52 60 38 Q70 52 84 55 Q80 34 60 34 Q40 34 36 55Z" fill="#e07a2f" />
    )}
    {character === 'wizard' && (
      <path
        d={
          stage >= 1
            ? 'M36 66 Q36 112 60 134 Q84 112 84 66 Q74 60 60 61 Q46 60 36 66Z'
            : 'M36 66 Q38 104 60 112 Q82 104 84 66 Q74 60 60 61 Q46 60 36 66Z'
        }
        fill="#f4f6fb"
      />
    )}
    {character === 'cat' && (
      <g strokeWidth="2">
        <path d="M37 64 L20 60 M37 70 L21 73 M83 64 L100 60 M83 70 L99 73" />
        <path d="M56 60 H64 L60 65Z" fill="#ff8fb8" />
      </g>
    )}
    {character === 'pirate' && stage >= 2 && (
      <path d="M37 70 Q40 98 60 100 Q80 98 83 70 Q74 80 72 64 Q60 60 48 64 Q46 80 37 70Z" fill="#6b4226" />
    )}
  </>
);

const Headwear = ({ character, stage }: { character: Character; stage: number }) => (
  <>
    {character === 'wizard' && <path d="M34 48 Q36 30 60 30 Q84 30 86 48 Q60 38 34 48Z" fill="#7b5cd6" />}
    {character === 'knight' && <path d="M60 26 Q58 8 80 12 Q72 18 72 28Z" fill="#d62839" />}
    {character === 'fairy' && <path d="M46 34 L44 19 L53 27 L60 15 L67 27 L76 19 L74 34Z" fill="#ffc93c" />}
    {character === 'ninja' && (
      <g fill={stage === 3 ? '#ffc93c' : '#d62839'}>
        <path d="M86 44 L108 36 L104 46 L110 54 L87 50Z" />
        <path d="M32 46 Q60 34 88 46 L88 38 Q60 26 32 38Z" />
      </g>
    )}
    {character === 'cat' && stage === 3 && (
      <path d="M48 34 L46 18 L54 25 L60 14 L66 25 L74 18 L72 34Z" fill="#ffc93c" />
    )}
    {character === 'pirate' && (
      <g fill="#d62839">
        <path d="M86 44 L104 50 L98 56 L102 66 L85 50Z" />
        <path d="M33 50 Q34 28 60 28 Q86 28 87 50 Q60 40 33 50Z" />
      </g>
    )}
    {character === 'robot' && (
      <g>
        <path d="M60 36 V22" />
        {stage >= 2 && <circle cx="60" cy="17" r="12" fill="#8ff0e4" stroke="none" opacity="0.6" />}
        <circle cx="60" cy="17" r="6" fill={stage >= 2 ? '#8ff0e4' : '#d62839'} />
      </g>
    )}
  </>
);

/** What evolving puts in the free hand or around the character. */
const Extras = ({ character, stage }: { character: Character; stage: number }) => (
  <>
    {character === 'wizard' && stage >= 2 && (
      <g>
        <path d="M22 86 V143" strokeWidth="6" />
        <circle cx="22" cy="78" r="14" fill="#8ff0e4" stroke="none" opacity="0.5" />
        <circle cx="22" cy="78" r="8" fill="#8ff0e4" />
      </g>
    )}
    {character === 'knight' && stage >= 1 && (
      <g>
        <path d="M8 100 H40 V118 Q38 134 24 140 Q10 134 8 118Z" fill="#3b4fc4" />
        <g strokeWidth="2"><Star x={24} y={117} size={0.9} /></g>
      </g>
    )}
    {character === 'fairy' && stage >= 2 && (
      <g strokeWidth="1.5">
        <Star x={12} y={24} size={0.6} />
        <Star x={100} y={20} size={0.7} />
        <Star x={14} y={128} size={0.7} />
        <Star x={106} y={132} size={0.55} />
      </g>
    )}
    {character === 'ninja' && stage >= 1 && (
      <g strokeWidth="2">
        <path d="M22 100 L27 112 L39 117 L27 122 L22 134 L17 122 L5 117 L17 112Z" fill="#c9d4e3" />
        <circle cx="22" cy="117" r="3" fill="#fff" />
      </g>
    )}
    {character === 'cat' && stage >= 2 && (
      <g fill="#7fb4e8">
        <path d="M22 122 L10 136 H34Z" />
        <ellipse cx="22" cy="110" rx="9" ry="15" />
        <circle cx="19" cy="103" r="1.5" fill="#1f2a5c" />
      </g>
    )}
    {character === 'pirate' && stage >= 1 && (
      <>
        <circle cx="26" cy="113" r="5" fill="#6b4226" />
        <path d="M24 117 Q22 134 12 130 Q6 126 11 120" fill="none" strokeWidth="6" />
        <path d="M24 117 Q22 134 12 130 Q6 126 11 120" fill="none" stroke="#c9d4e3" strokeWidth="2" />
      </>
    )}
  </>
);

const Treasure = ({ items }: { items: Item[] }) => (
  <>
    {items.includes('glasses') && (
      <g fill="#bfe3ff" fillOpacity="0.5">
        <circle cx="50" cy="55" r="9" />
        <circle cx="70" cy="55" r="9" />
        <path d="M59 55 H61" />
      </g>
    )}
    {items.includes('medal') && (
      <g>
        <path d="M48 88 L60 106 L72 88" fill="none" stroke="#3b4fc4" strokeWidth="5" />
        <circle cx="60" cy="112" r="10" fill="#ffc93c" />
        <g strokeWidth="1.5"><Star x={60} y={112} size={0.55} fill="#fff" /></g>
      </g>
    )}
    {items.includes('garland') && (
      <g strokeWidth="2">
        <path d="M42 90 Q60 112 78 90" fill="none" stroke="#2f8f4e" strokeWidth="4" />
        <circle cx="44" cy="93" r="5" fill="#ffc93c" />
        <circle cx="54" cy="100" r="5" fill="#fff" />
        <circle cx="66" cy="100" r="5" fill="#d62839" />
        <circle cx="76" cy="93" r="5" fill="#8ff0e4" />
      </g>
    )}
    {items.includes('scarf') && (
      <g fill="#1d9a8a">
        <path d="M46 92 Q30 100 6 90 L12 98 L4 104 Q32 112 52 98Z" />
        <path d="M40 84 Q60 98 80 84 L80 94 Q60 106 40 94Z" />
      </g>
    )}
    {items.includes('bell') && (
      <g>
        <path d="M42 88 Q60 98 78 88" fill="none" stroke="#3b4fc4" strokeWidth="6" />
        <circle cx="60" cy="100" r="8" fill="#ffc93c" />
        <path d="M54 101 H66 M60 101 V107" strokeWidth="2" />
      </g>
    )}
    {items.includes('parrot') && (
      <g>
        <path d="M84 90 L80 106 L90 96Z" fill="#3b82d6" />
        <ellipse cx="91" cy="82" rx="8" ry="12" fill="#6fbf5f" />
        <circle cx="93" cy="69" r="8" fill="#d62839" />
        <path d="M100 66 L108 70 L100 74Z" fill="#ffc93c" />
        <circle cx="95" cy="67" r="1.8" fill="#1f2a5c" stroke="none" />
      </g>
    )}
    {items.includes('powerHeart') && (
      <g>
        <circle cx="60" cy="109" r="15" fill="#ffd3dc" />
        <path d="M60 118 L50 107 Q50 99 56 101 Q59 102 60 105 Q61 102 64 101 Q70 99 70 107Z" fill="#d62839" />
      </g>
    )}
  </>
);

const Pet = ({ items }: { items: Item[] }) => (
  <>
    {items.includes('chick') && (
      <g>
        <path d="M94 142 v4 M102 142 v4" />
        <circle cx="98" cy="131" r="12" fill="#ffe066" />
        <path d="M86 130 l-7 3 l7 4Z" fill="#f08a24" />
        <circle cx="93" cy="128" r="1.8" fill="#1f2a5c" stroke="none" />
        <path d="M98 119 q-1-5 4-6" fill="none" />
        <path d="M99 132 q8 0 7-6" fill="none" />
      </g>
    )}
    {items.includes('owl') && (
      <g>
        <path d="M86 118 L84 110 L92 114 H104 L112 110 L110 118 Q114 146 98 146 Q82 146 86 118Z" fill="#a8743f" />
        <path d="M92 134 Q98 128 104 134 Q104 144 98 144 Q92 144 92 134Z" fill="#ffd9a0" strokeWidth="2" />
        <g strokeWidth="2" fill="#fff">
          <circle cx="93" cy="122" r="5" />
          <circle cx="103" cy="122" r="5" />
        </g>
        <circle cx="93" cy="122" r="1.8" fill="#1f2a5c" stroke="none" />
        <circle cx="103" cy="122" r="1.8" fill="#1f2a5c" stroke="none" />
        <path d="M96 127 H100 L98 131Z" fill="#ffc93c" strokeWidth="1.5" />
      </g>
    )}
    {items.includes('babyDragon') && (
      <g>
        <path d="M106 130 L118 118 L117 136Z" fill="#ffb067" />
        <ellipse cx="99" cy="137" rx="11" ry="9" fill="#6fd08c" />
        <path d="M88 111 L85 102 L94 108Z M104 111 L107 102 L98 108Z" fill="#ffd9a0" strokeWidth="2" />
        <circle cx="96" cy="119" r="12" fill="#6fd08c" />
        <circle cx="91" cy="117" r="2" fill="#1f2a5c" stroke="none" />
        <circle cx="101" cy="117" r="2" fill="#1f2a5c" stroke="none" />
        <path d="M91 124 Q96 128 101 124" fill="none" strokeWidth="2" />
      </g>
    )}
  </>
);

/** How high up the head reaches, without a bought hat. */
const TOP: Record<Character, number> = {
  wizard: 30, knight: 10, fairy: 15, ninja: 30, cat: 16, pirate: 28, robot: 8,
};

const Hero: React.FC<HeroProps> = ({
  character,
  items = [],
  level = 1,
  mood = 'neutral',
  dancing = false,
  music = false,
  className,
}) => {
  const stage = stageFor(level);
  const outfit = items.map((item) => OUTFITS[item]).find(Boolean);
  const body = outfit ?? (stage === 3 ? FINAL_BODY : BODY)[character];
  const arms = character === 'cat' ? BODY.cat : body;
  const dance =
    dancing && !matchMedia('(prefers-reduced-motion: reduce)').matches ? danceOf(items) : undefined;

  const behind = <Behind character={character} stage={stage} />;
  const back = (
    <>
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
      {items.includes('jetpack') && (
        <g>
          <path d="M22 122 L29 143 L36 122Z M84 122 L91 143 L98 122Z" fill="#ffb067" />
          <path d="M20 122 V94 a9 9 0 0 1 18 0 V122Z M82 122 V94 a9 9 0 0 1 18 0 V122Z" fill="#c9d4e3" />
          <path d="M20 108 H38 M82 108 H100" stroke="#d62839" strokeWidth="5" />
        </g>
      )}
    </>
  );
  const robe = <path d="M44 86 L76 86 L86 143 L34 143Z" fill={body} />;
  const trim = outfit && <OutfitTrim items={items} />;
  const front = !outfit && <Front character={character} stage={stage} />;
  const head = (
    <>
      <Head character={character} stage={stage} />
      {character === 'ninja' && (
        <path d="M36 62 Q60 70 84 62 Q84 86 60 87 Q36 86 36 62Z" fill={stage === 3 ? '#7d1a2d' : '#343c63'} />
      )}
      <path
        d={MOUTH[mood]}
        transform={character === 'ninja' || character === 'cat' ? 'translate(0 3)' : undefined}
        stroke={character === 'ninja' ? '#fff' : undefined}
        fill={mood === 'happy' ? '#d62839' : 'none'}
      />
      <g fill="#1f2a5c" stroke="none">
        <circle cx="51" cy="55" r="3.5" />
        <circle cx="69" cy="55" r="3.5" />
      </g>
      {character === 'pirate' && (
        <g>
          <path d="M37 47 L83 58" strokeWidth="2.5" />
          <circle cx="69" cy="55" r="7" fill="#1f2a5c" />
        </g>
      )}
      {items.includes('hat') && (
        <g>
          <path d="M36 40 L66 3 L84 40Z" fill="#3b4fc4" />
          <ellipse cx="60" cy="41" rx="35" ry="6" fill="#3b4fc4" />
          <g strokeWidth="1.5"><Star x={63} y={25} size={0.7} /></g>
        </g>
      )}
      {items.includes('viking') && (
        <g>
          <path d="M34 36 Q14 32 16 10 Q24 22 40 24Z M86 36 Q106 32 104 10 Q96 22 80 24Z" fill="#fff3d6" />
          <path d="M31 46 Q32 18 60 18 Q88 18 89 46Z" fill="#c9d4e3" />
          <path d="M30 44 H90" stroke="#1f2a5c" strokeWidth="9" />
          <path d="M31 44 H89" stroke="#e0a100" strokeWidth="4" />
        </g>
      )}
      {!items.includes('hat') && !items.includes('viking') && (
        <Headwear character={character} stage={stage} />
      )}
    </>
  );
  const extras = <Extras character={character} stage={stage} />;
  const treasure = <Treasure items={items} />;
  const pet = <Pet items={items} />;
  const wand = items.includes('wand') && (
        <g>
          <path d="M89 120 L104 86" strokeWidth="5" />
          <g strokeWidth="2"><Star x={106} y={80} size={1.1} /></g>
        </g>
  );
  const guitar = items.includes('guitar') && (
        <g transform="rotate(38 74 116)">
          <path d="M74 106 V68" strokeWidth="7" />
          <path d="M74 106 V68" stroke="#ffd9a0" strokeWidth="2.5" />
          <rect x="69" y="58" width="10" height="11" rx="2" fill="#d62839" />
          <path d="M62 104 Q60 96 68 102 H80 Q88 96 86 104 Q82 112 88 120 Q90 134 74 132 Q58 134 60 120 Q66 112 62 104Z" fill="#d62839" />
          <circle cx="74" cy="115" r="4" fill="#fff" strokeWidth="2" />
          <path d="M68 124 H80" strokeWidth="2.5" />
        </g>
  );

  return (
    <svg
      viewBox="0 0 120 150"
      className={className}
      overflow={dance && 'visible'}
      aria-hidden="true"
      stroke="#1f2a5c"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {dance ? (
        <DancingHero
          key={dance}
          character={character}
          dance={dance}
          music={music}
          top={items.includes('hat') ? 3 : items.includes('viking') ? 10 : TOP[character]}
          skin={FACE[character] ?? SKIN}
          behind={behind}
          back={back}
          body={<>{robe}{trim}{front}</>}
          head={<>{head}{items.includes('glasses') && treasure}</>}
          overBody={<>{!items.includes('glasses') && treasure}{guitar}</>}
          leftHand={character !== 'fairy' && extras}
          rightHand={wand}
          around={character === 'fairy' && extras}
          pet={pet}
        />
      ) : (
        <>
          {behind}
          {back}
          {robe}
          {trim}
          <path d="M44 94 L27 113 M76 94 L93 113" strokeWidth="9" />
          <path d="M44 94 L27 113 M76 94 L93 113" stroke={arms} strokeWidth="4" />
          {front}
          {head}
          {extras}
          {treasure}
          {pet}
          {wand}
          {guitar}
        </>
      )}
    </svg>
  );
};

export default Hero;
