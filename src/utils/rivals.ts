export type RivalId = 'slime' | 'goblin' | 'dragon';

// In the order they unlock. startPace is the assumed answer time before the player has any.
export const RIVALS: { id: RivalId; example: string; startPace: number }[] = [
  { id: 'slime', example: '3 + 4', startPace: 12 },
  { id: 'goblin', example: '15 − 7', startPace: 12 },
  { id: 'dragon', example: '6 × 8', startPace: 12 },
];

export const HEARTS = 5;
export const XP_PER_ANSWER = 10;

// Reaching level n takes 25·n·(n−1) XP: 50, 150, 300, 500…
export const xpForLevel = (level: number) => 25 * level * (level - 1);
export const levelFor = (xp: number) => Math.floor((1 + Math.sqrt(1 + (4 * xp) / 25)) / 2);

// The hero gets a new look at each of these levels.
export const EVOLVE_LEVELS = [3, 6, 10];
export const stageFor = (level: number) => EVOLVE_LEVELS.filter((l) => level >= l).length;

// A rival strikes after this many times the player's usual answer time.
const HEAD_START = 1.25;
// It gets a little quicker for each item the hero wears, so gear helps without deciding the battle.
const HEAD_START_PER_ITEM = -0.015;

export const strikeSeconds = (pace: number, items: number) =>
  Math.min(30, Math.max(3, Math.round(pace * (HEAD_START + HEAD_START_PER_ITEM * items))));

export const nextPace = (pace: number, seconds: number) => pace * 0.8 + seconds * 0.2;

export const coinsForWin = (bestStreak: number) => 20 + 5 * bestStreak;
