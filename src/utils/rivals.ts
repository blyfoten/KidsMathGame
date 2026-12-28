export type RivalId =
  | 'slime'
  | 'goblin'
  | 'ghost'
  | 'dragon'
  | 'octopus'
  | 'cyclops'
  | 'yeti'
  | 'vampire'
  | 'king';

/** Star level: every rival can be fought at 1, 2 and 3 stars. */
export type Tier = 1 | 2 | 3;
export const TIERS: Tier[] = [1, 2, 3];

// In the order they unlock. startPace is the assumed answer time before the player has any.
export const RIVALS: { id: RivalId; example: string; startPace: number }[] = [
  { id: 'slime', example: '3 + 4', startPace: 12 },
  { id: 'goblin', example: '15 − 7', startPace: 12 },
  { id: 'ghost', example: '5 × 4', startPace: 12 },
  { id: 'dragon', example: '6 × 8', startPace: 12 },
  { id: 'octopus', example: '4 + 7 + 5', startPace: 15 },
  { id: 'cyclops', example: '12 ÷ 3', startPace: 15 },
  { id: 'yeti', example: '7 + ? = 12', startPace: 15 },
  { id: 'vampire', example: '2 × 3 + 4', startPace: 18 },
  { id: 'king', example: '+ − × ÷', startPace: 18 },
];

/** Rivals a new player can start from. */
export const FIRST_RIVALS: RivalId[] = ['slime', 'goblin', 'dragon'];

export const unlockedUpTo = (rival: RivalId) => RIVALS.findIndex((r) => r.id === rival) + 1;

export const HEARTS = 5;
export const rivalHeartsFor = (tier: Tier) => HEARTS + tier - 1;
export const XP_PER_ANSWER = 10;

// Reaching level n takes 25·n·(n−1) XP: 50, 150, 300, 500…
export const xpForLevel = (level: number) => 25 * level * (level - 1);
export const levelFor = (xp: number) => Math.floor((1 + Math.sqrt(1 + (4 * xp) / 25)) / 2);

// The hero gets a new look at each of these levels.
export const EVOLVE_LEVELS = [3, 6, 10];
export const stageFor = (level: number) => EVOLVE_LEVELS.filter((l) => level >= l).length;

// Harder questions take longer, so the pace is kept per rival and star level.
export const paceKey = (rival: RivalId, tier: Tier) => `${rival}${tier}`;
export const startPaceFor = (rival: RivalId, tier: Tier) =>
  RIVALS.find((r) => r.id === rival)!.startPace + 3 * (tier - 1);

// A rival strikes after this many times the player's usual answer time.
const HEAD_START = 1.25;
// It gets a little quicker for each item that helps in battle, so gear helps without deciding it.
const HEAD_START_PER_ITEM = -0.01;

export const strikeSeconds = (pace: number, items: number) =>
  Math.min(30, Math.max(3, Math.round(pace * (HEAD_START + HEAD_START_PER_ITEM * items))));

export const nextPace = (pace: number, seconds: number) => pace * 0.8 + seconds * 0.2;

export const coinsForWin = (bestStreak: number, rival: RivalId, tier: Tier) =>
  17 + 5 * bestStreak + 3 * unlockedUpTo(rival) + 15 * (tier - 1);
