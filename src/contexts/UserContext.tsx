import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Language = 'en' | 'sv';
export type Character = 'wizard' | 'knight' | 'fairy';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Item = 'hat' | 'wand' | 'cape';

export interface Profile {
  username: string;
  language: Language;
  character: Character;
  difficulty: Difficulty;
}

export interface User extends Profile {
  score: number;
  items: Item[];
}

interface UserContextType {
  user: User | null;
  login: (profile: Profile) => void;
  addCoins: (coins: number) => void;
  buyItem: (item: Item, price: number) => void;
}

const CURRENT_KEY = 'kidsmath:current';
const playerKey = (username: string) => `kidsmath:player:${username.toLowerCase()}`;

const loadPlayer = (username: string): User | null =>
  JSON.parse(localStorage.getItem(playerKey(username)) ?? 'null');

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

  const login = (profile: Profile) => {
    const saved = loadPlayer(profile.username);
    setUser({ ...profile, score: saved?.score ?? 0, items: saved?.items ?? [] });
  };

  const addCoins = (coins: number) =>
    setUser((u) => u && { ...u, score: u.score + coins });

  const buyItem = (item: Item, price: number) =>
    setUser((u) =>
      u && u.score >= price && !u.items.includes(item)
        ? { ...u, score: u.score - price, items: [...u.items, item] }
        : u
    );

  return (
    <UserContext.Provider value={{ user, login, addCoins, buyItem }}>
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
