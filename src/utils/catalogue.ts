import type { HeroProgress, User } from '../contexts/UserContext';
import { unlockedUpTo, RivalId, RIVALS } from './rivals';

export type Character = 'wizard' | 'knight' | 'fairy' | 'ninja' | 'cat' | 'pirate' | 'robot';

/** One item can be worn per slot. The dance is done after a win. */
export type Slot = 'head' | 'hand' | 'back' | 'pet' | 'outfit' | 'treasure' | 'dance';

export type Power = 'heart' | 'firstHit' | 'block' | 'streak' | 'heal' | 'start' | 'coins' | 'xp';

export type Dance =
  | 'noodleArms' | 'floss' | 'bodyWave' | 'fastFeet' | 'moonwalk' | 'backflip' | 'headSpin';

export type Item =
  | 'hat' | 'viking' | 'wand' | 'guitar' | 'cape' | 'jetpack'
  | 'chick' | 'owl' | 'babyDragon'
  | 'fireRobe' | 'glasses' | 'royalArmour' | 'medal' | 'leafDress' | 'garland'
  | 'snowSuit' | 'scarf' | 'spaceSuit' | 'bell' | 'captainCoat' | 'parrot'
  | 'rainbowPaint' | 'powerHeart'
  | Dance;

interface ItemInfo {
  slot: Slot;
  price: number;
  power?: Power;
  /** Only this character can wear it. */
  character?: Character;
}

export const ITEMS: Record<Item, ItemInfo> = {
  hat: { slot: 'head', price: 50, power: 'heart' },
  viking: { slot: 'head', price: 200, power: 'streak' },
  wand: { slot: 'hand', price: 100, power: 'firstHit' },
  guitar: { slot: 'hand', price: 250, power: 'heal' },
  cape: { slot: 'back', price: 150, power: 'block' },
  jetpack: { slot: 'back', price: 300, power: 'start' },

  chick: { slot: 'pet', price: 150, power: 'coins' },
  owl: { slot: 'pet', price: 250, power: 'xp' },
  babyDragon: { slot: 'pet', price: 500, power: 'firstHit' },

  fireRobe: { slot: 'outfit', price: 80, character: 'wizard' },
  glasses: { slot: 'treasure', price: 300, power: 'xp', character: 'wizard' },
  royalArmour: { slot: 'outfit', price: 80, character: 'knight' },
  medal: { slot: 'treasure', price: 300, power: 'coins', character: 'knight' },
  leafDress: { slot: 'outfit', price: 80, character: 'fairy' },
  garland: { slot: 'treasure', price: 300, power: 'heal', character: 'fairy' },
  snowSuit: { slot: 'outfit', price: 80, character: 'ninja' },
  scarf: { slot: 'treasure', price: 300, power: 'start', character: 'ninja' },
  spaceSuit: { slot: 'outfit', price: 80, character: 'cat' },
  bell: { slot: 'treasure', price: 300, power: 'streak', character: 'cat' },
  captainCoat: { slot: 'outfit', price: 80, character: 'pirate' },
  parrot: { slot: 'treasure', price: 300, power: 'coins', character: 'pirate' },
  rainbowPaint: { slot: 'outfit', price: 80, character: 'robot' },
  powerHeart: { slot: 'treasure', price: 300, power: 'heart', character: 'robot' },

  noodleArms: { slot: 'dance', price: 40 },
  floss: { slot: 'dance', price: 60 },
  bodyWave: { slot: 'dance', price: 100 },
  fastFeet: { slot: 'dance', price: 150 },
  moonwalk: { slot: 'dance', price: 200 },
  backflip: { slot: 'dance', price: 300 },
  headSpin: { slot: 'dance', price: 400 },
};

export const danceOf = (items: Item[]) =>
  items.find((item): item is Dance => ITEMS[item].slot === 'dance');

/** Dances that were replaced, and what their owners have now. */
const OLD_DANCES: Record<string, Dance> = {
  jump: 'noodleArms',
  wiggle: 'floss',
  spin: 'bodyWave',
  robotDance: 'fastFeet',
};
const withNewDances = (items: Item[]) => items.map((item) => OLD_DANCES[item] ?? item);

export const heroesWithNewDances = (heroes: User['heroes']): User['heroes'] =>
  Object.fromEntries(
    Object.entries(heroes).map(([character, { xp, items, worn }]) => [
      character,
      { xp, items: withNewDances(items), worn: withNewDances(worn) },
    ])
  );

const NEW_HERO: HeroProgress = { xp: 0, items: [], worn: [] };

export const progressOf = (user: User, character = user.character) =>
  user.heroes[character] ?? NEW_HERO;

/** What a character costs, or what earns it. */
export const CHARACTERS: Record<Character, { price?: number; beat?: RivalId; stars?: number }> = {
  wizard: {},
  knight: {},
  fairy: {},
  ninja: { price: 200 },
  cat: { price: 400 },
  pirate: { beat: 'octopus' },
  robot: { stars: 10 },
};

export type Stars = Partial<Record<RivalId, number>>;

export const totalStars = (stars: Stars) =>
  RIVALS.reduce((sum, { id }) => sum + (stars[id] ?? 0), 0);

export const hasCharacter = (
  character: Character,
  player?: { characters: Character[]; stars: Stars } | null
) => {
  const { price, beat, stars } = CHARACTERS[character];
  if (price) return !!player?.characters.includes(character);
  if (beat) return !!player?.stars[beat];
  if (stars) return !!player && totalStars(player.stars) >= stars;
  return true;
};

/** Puts an item on, taking off whatever was in the same place. */
export const wear = (worn: Item[], item: Item) => [
  ...worn.filter((other) => ITEMS[other].slot !== ITEMS[item].slot),
  item,
];

/** Saves from before star levels counted unlocked rivals in this shorter list. */
const OLD_RIVALS: RivalId[] = ['slime', 'goblin', 'dragon'];
export const fromOldUnlocked = (count: number) =>
  unlockedUpTo(OLD_RIVALS[Math.min(Math.max(count, 1), 3) - 1]);
