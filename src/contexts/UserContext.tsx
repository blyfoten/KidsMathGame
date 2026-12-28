import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  Character,
  CHARACTERS,
  fromOldUnlocked,
  heroesWithNewDances,
  Item,
  ITEMS,
  progressOf,
  Stars,
  wear,
} from '../utils/catalogue';
import { nextPace, paceKey, RivalId, RIVALS, startPaceFor, Tier, unlockedUpTo } from '../utils/rivals';

export type Language = 'en' | 'sv';

export interface Profile {
  username: string;
  language: Language;
  character: Character;
}

/** Every character levels up and collects gear on its own. */
export interface HeroProgress {
  xp: number;
  /** Bought items. */
  items: Item[];
  worn: Item[];
}

export interface User extends Profile {
  score: number;
  heroes: Partial<Record<Character, HeroProgress>>;
  /** Bought characters; free and earned ones are not listed. */
  characters: Character[];
  /** How many rivals can be fought, counted from the first. */
  unlocked: number;
  /** Highest star level won against each rival. */
  stars: Stars;
  /** Usual answer time in seconds, by paceKey. */
  pace: Record<string, number>;
}

interface UserContextType {
  user: User | null;
  findPlayer: (username: string) => User | null;
  login: (profile: Profile, unlocked: number) => void;
  recordAnswer: (rival: RivalId, tier: Tier, seconds: number, xp: number) => void;
  winBattle: (rival: RivalId, tier: Tier, coins: number) => void;
  buyItem: (item: Item) => void;
  toggleItem: (item: Item) => void;
  buyCharacter: (character: Character) => void;
  chooseCharacter: (character: Character) => void;
}

const CURRENT_KEY = 'kidsmath:current';
const playerKey = (username: string) => `kidsmath:player:${username.toLowerCase()}`;

const NEW_PLAYER = { score: 0, heroes: {}, characters: [], unlocked: 1, stars: {}, pace: {} };


const loadPlayer = (username: string): User | null => {
  const saved = JSON.parse(localStorage.getItem(playerKey(username)) ?? 'null');
  if (saved?.stars) return { ...saved, heroes: heroesWithNewDances(saved.heroes) };
  if (!saved) return null;

  // Saved before star levels. The very first saves have a difficulty instead of unlocked rivals.
  const { difficulty, trophies = [], pace = {}, xp = 0, items, ...player } = saved;
  const unlocked = player.unlocked ?? ['easy', 'medium', 'hard'].indexOf(difficulty) + 1;
  return {
    ...NEW_PLAYER,
    ...player,
    heroes: { [player.character]: { xp, items, worn: items } },
    unlocked: fromOldUnlocked(unlocked),
    stars: Object.fromEntries(trophies.map((rival: RivalId) => [rival, 1])),
    pace: Object.fromEntries(
      Object.entries(pace).map(([rival, seconds]) => [paceKey(rival as RivalId, 1), seconds])
    ),
  };
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() =>
    loadPlayer(localStorage.getItem(CURRENT_KEY) ?? '')
  );

  // Each player keeps their own progress on this device.
  useEffect(() => {
    if (!user) return;
    localStorage.setItem(CURRENT_KEY, user.username);
    localStorage.setItem(playerKey(user.username), JSON.stringify(user));
  }, [user]);

  const update = (change: (u: User) => Partial<User>) =>
    setUser((u) => u && { ...u, ...change(u) });

  const withProgress = (u: User, change: Partial<HeroProgress>) => ({
    heroes: { ...u.heroes, [u.character]: { ...progressOf(u), ...change } },
  });

  const login = (profile: Profile, unlocked: number) =>
    setUser({ ...(loadPlayer(profile.username) ?? { ...NEW_PLAYER, unlocked }), ...profile });

  const recordAnswer = (rival: RivalId, tier: Tier, seconds: number, xp: number) =>
    update((u) => {
      const key = paceKey(rival, tier);
      const pace = nextPace(u.pace[key] ?? startPaceFor(rival, tier), seconds);
      return { ...withProgress(u, { xp: progressOf(u).xp + xp }), pace: { ...u.pace, [key]: pace } };
    });

  const winBattle = (rival: RivalId, tier: Tier, coins: number) =>
    update((u) => ({
      score: u.score + coins,
      stars: { ...u.stars, [rival]: Math.max(u.stars[rival] ?? 0, tier) },
      unlocked: Math.min(RIVALS.length, Math.max(u.unlocked, unlockedUpTo(rival) + 1)),
    }));

  const buyItem = (item: Item) =>
    update((u) => {
      const { items, worn } = progressOf(u);
      if (u.score < ITEMS[item].price || items.includes(item)) return {};
      return {
        score: u.score - ITEMS[item].price,
        ...withProgress(u, { items: [...items, item], worn: wear(worn, item) }),
      };
    });

  const toggleItem = (item: Item) =>
    update((u) => {
      const { worn } = progressOf(u);
      return withProgress(u, {
        worn: worn.includes(item) ? worn.filter((i) => i !== item) : wear(worn, item),
      });
    });

  const buyCharacter = (character: Character) =>
    update((u) => {
      const price = CHARACTERS[character].price ?? 0;
      return u.score >= price && !u.characters.includes(character)
        ? { score: u.score - price, characters: [...u.characters, character], character }
        : {};
    });

  const chooseCharacter = (character: Character) => update(() => ({ character }));

  return (
    <UserContext.Provider
      value={{
        user,
        findPlayer: loadPlayer,
        login,
        recordAnswer,
        winBattle,
        buyItem,
        toggleItem,
        buyCharacter,
        chooseCharacter,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
