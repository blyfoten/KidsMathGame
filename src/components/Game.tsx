import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../contexts/UserContext';
import { Coins, Lock, ShoppingBag, Star, Users } from 'lucide-react';
import { progressOf, totalStars } from '../utils/catalogue';
import { EVOLVE_LEVELS, levelFor, RIVALS, TIERS } from '../utils/rivals';
import { translations } from '../utils/translations';
import Hero from './Hero';
import LevelBar from './LevelBar';
import Rival from './Rival';

const Game: React.FC<{ user: User }> = ({ user }) => {
  const navigate = useNavigate();
  const t = translations[user.language];
  const { xp, worn } = progressOf(user);
  const level = levelFor(xp);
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
        <Hero character={user.character} items={worn} level={level} mood="happy" className="h-32 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-2xl font-bold">{user.username}</p>
          <LevelBar xp={xp} language={user.language} />
          {nextLook && (
            <p className="mt-1">
              {t.nextLook} {nextLook}
            </p>
          )}
        </div>
      </div>

      <h1 className="mb-3 mt-6 flex items-center justify-between text-2xl font-bold">
        {t.chooseRival}
        <span className="flex items-center gap-1">
          <Star className="h-6 w-6 fill-sun" aria-hidden="true" />
          {totalStars(user.stars)}/{RIVALS.length * TIERS.length}
        </span>
      </h1>
      <ul className="space-y-4">
        {RIVALS.map(({ id, example }, i) => {
          const locked = i >= user.unlocked;
          const stars = user.stars[id] ?? 0;
          return (
            <li
              key={id}
              className={`flex items-center gap-3 rounded-xl border-[3px] border-ink bg-white p-3 ${
                locked ? 'opacity-50' : ''
              }`}
            >
              <Rival rival={id} className="h-24 shrink-0" />
              <div className="min-w-0 flex-1">
                <h2 className="text-2xl font-semibold leading-tight">{t[id]}</h2>
                <p>{locked ? t.locked : example}</p>
                {!locked && (
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {TIERS.map((tier) => (
                      <button
                        key={tier}
                        onClick={() => navigate(`/battle/${id}/${tier}`)}
                        disabled={tier > stars + 1}
                        aria-label={`${t[id]}, ${t.star} ${tier}`}
                        className="btn h-11 !gap-0 !px-0"
                      >
                        {tier > stars + 1 ? (
                          <Lock className="h-5 w-5" />
                        ) : (
                          TIERS.slice(0, tier).map((n) => (
                            <Star key={n} className={`h-5 w-5 ${tier <= stars ? 'fill-sun' : ''}`} />
                          ))
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {locked && <Lock className="h-7 w-7 shrink-0" />}
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default Game;
