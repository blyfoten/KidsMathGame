import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { nextPace, RivalId, RIVALS, XP_PER_ANSWER } from '../utils/rivals';

export type Language = 'en' | 'sv';
export type Character = 'wizard' | 'knight' | 'fairy';
export type Item = 'hat' | 'wand' | 'cape';

export interface Profile {
  username: string;
  language: Language;
  character: Character;
}

export interface User extends Profile {
  score: number;
  items: Item[];
  xp: number;
  /** How many rivals can be fought, counted from the first. */
  unlocked: number;
  trophies: RivalId[];
  /** Usual answer time in seconds against each rival. */
  pace: Record<RivalId, number>;
}

interface UserContextType {
  user: User | null;
  isKnown: (username: string) => boolean;
  login: (profile: Profile, unlocked: number) => void;
  recordAnswer: (rival: RivalId, seconds: number, correct: boolean) => void;
  winBattle: (rival: RivalId, coins: number) => void;
  buyItem: (item: Item, price: number) => void;
}

const CURRENT_KEY = 'kidsmath:current';
const playerKey = (username: string) => `kidsmath:player:${username.toLowerCase()}`;

const START_PACE = Object.fromEntries(RIVALS.map((r) => [r.id, r.startPace])) as User['pace'];

const loadPlayer = (username: string): User | null => {
  const saved = JSON.parse(localStorage.getItem(playerKey(username)) ?? 'null');
  if (!saved) return null;
  // Players saved before battles existed have a difficulty instead of unlocked rivals.
  const { difficulty, ...player } = saved;
  const unlocked = ['easy', 'medium', 'hard'].indexOf(difficulty) + 1;
  return { xp: 0, unlocked, trophies: [], pace: START_PACE, ...player };
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() =>
    loadPlayer(localStorage.getItem(CURRENT_KEY) ?? '')
  );

  // Each player keeps their own coins and items on this device.
  useEffect(() => {
    if (!user) return;
    localStorage.setItem(CURRENT_KEY, user.username);
    localStorage.setItem(playerKey(user.username), JSON.stringify(user));
  }, [user]);

  const isKnown = (username: string) => loadPlayer(username) !== null;

  const login = (profile: Profile, unlocked: number) => {
    const saved = loadPlayer(profile.username);
    setUser({
      ...(saved ?? { score: 0, items: [], xp: 0, unlocked, trophies: [], pace: START_PACE }),
      ...profile,
    });
  };

  const recordAnswer = (rival: RivalId, seconds: number, correct: boolean) =>
    setUser(
      (u) =>
        u && {
          ...u,
          xp: u.xp + (correct ? XP_PER_ANSWER : 0),
          pace: { ...u.pace, [rival]: nextPace(u.pace[rival], seconds) },
        }
    );

  const winBattle = (rival: RivalId, coins: number) =>
    setUser(
      (u) =>
        u && {
          ...u,
          score: u.score + coins,
          trophies: u.trophies.includes(rival) ? u.trophies : [...u.trophies, rival],
          unlocked: Math.min(
            RIVALS.length,
            Math.max(u.unlocked, RIVALS.findIndex((r) => r.id === rival) + 2)
          ),
        }
    );

  const buyItem = (item: Item, price: number) =>
    setUser((u) =>
      u && u.score >= price && !u.items.includes(item)
        ? { ...u, score: u.score - price, items: [...u.items, item] }
        : u
    );

  return (
    <UserContext.Provider value={{ user, isKnown, login, recordAnswer, winBattle, buyItem }}>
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
