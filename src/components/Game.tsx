import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../contexts/UserContext';
import { Coins, Lock, ShoppingBag, Trophy, Users } from 'lucide-react';
import { EVOLVE_LEVELS, levelFor, RIVALS } from '../utils/rivals';
import { translations } from '../utils/translations';
import Hero from './Hero';
import LevelBar from './LevelBar';
import Rival from './Rival';

const Game: React.FC<{ user: User }> = ({ user }) => {
  const navigate = useNavigate();
  const t = translations[user.language];
  const level = levelFor(user.xp);
  const nextLook = EVOLVE_LEVELS.find((l) => l > level);

  return (
    <main className="mx-auto max-w-md px-4 py-4">
      <header className="flex items-center justify-between gap-2">
        <button onClick={() => navigate('/login')} className="btn" aria-label={t.changePlayer}>
          <Users className="h-6 w-6" />
        </button>
        <p className="flex items-center gap-2 text-2xl font-bold">
          <Coins className="h-7 w-7 fill-sun" aria-hidden="true" />
          {user.score}
          <span className="sr-only">{t.coins}</span>
        </p>
        <button onClick={() => navigate('/store')} className="btn">
          <ShoppingBag className="h-6 w-6" />
          {t.store}
        </button>
      </header>

      <div className="mt-4 flex items-center gap-4">
        <Hero character={user.character} items={user.items} level={level} mood="happy" className="h-32 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-2xl font-bold">{user.username}</p>
          <LevelBar xp={user.xp} language={user.language} />
          {nextLook && (
            <p className="mt-1">
              {t.nextLook} {nextLook}
            </p>
          )}
        </div>
      </div>

      <h1 className="mb-3 mt-6 text-2xl font-bold">{t.chooseRival}</h1>
      <ul className="space-y-4">
        {RIVALS.map(({ id, example }, i) => {
          const locked = i >= user.unlocked;
          return (
            <li key={id}>
              <button
                onClick={() => navigate(`/battle/${id}`)}
                disabled={locked}
                className="btn w-full !justify-start text-left"
              >
                <Rival rival={id} className="h-20 shrink-0" />
                <span className="flex-1">
                  <span className="block text-2xl">{t[id]}</span>
                  <span className="font-normal">{locked ? t.locked : example}</span>
                </span>
                {locked && <Lock className="h-7 w-7 shrink-0" />}
                {user.trophies.includes(id) && (
                  <Trophy className="h-8 w-8 shrink-0 fill-sun" role="img" aria-label={t.beaten} />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default Game;
