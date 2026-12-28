import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser, Item, User } from '../contexts/UserContext';
import { ArrowLeft, Check, Coins } from 'lucide-react';
import { playCelebrationSound } from '../utils/audio';
import { levelFor } from '../utils/rivals';
import { translations } from '../utils/translations';
import Hero from './Hero';

const ITEMS: { id: Item; price: number }[] = [
  { id: 'hat', price: 50 },
  { id: 'wand', price: 100 },
  { id: 'cape', price: 150 },
];

const Store: React.FC<{ user: User }> = ({ user }) => {
  const { buyItem } = useUser();
  const navigate = useNavigate();
  const t = translations[user.language];

  return (
    <main className="mx-auto max-w-md px-4 py-4">
      <header className="flex items-center justify-between">
        <button onClick={() => navigate('/game')} className="btn">
          <ArrowLeft className="h-6 w-6" />
          {t.back}
        </button>
        <p className="flex items-center gap-2 text-2xl font-bold">
          <Coins className="h-7 w-7 fill-sun" aria-hidden="true" />
          {user.score}
          <span className="sr-only">{t.coins}</span>
        </p>
      </header>

      <h1 className="mt-6 text-center text-4xl font-bold">{t.store}</h1>
      <Hero
        character={user.character}
        items={user.items}
        level={levelFor(user.xp)}
        mood="happy"
        className="mx-auto my-4 h-52"
      />

      <ul className="space-y-3">
        {ITEMS.map(({ id, price }) => {
          const missing = price - user.score;
          return (
            <li
              key={id}
              className="flex items-center justify-between gap-3 rounded-xl border-[3px] border-ink bg-white p-3"
            >
              <div>
                <p className="text-xl font-semibold">{t[id]}</p>
                <p>{t[`${id}Power`]}</p>
                {!user.items.includes(id) && missing > 0 && (
                  <p>{missing} {t.needMore}</p>
                )}
              </div>
              {user.items.includes(id) ? (
                <p className="flex items-center gap-1 text-lg font-semibold text-leaf">
                  <Check className="h-6 w-6" strokeWidth={3} />
                  {t.owned}
                </p>
              ) : (
                <button
                  className="btn !bg-sun"
                  disabled={missing > 0}
                  onClick={() => {
                    buyItem(id, price);
                    playCelebrationSound();
                  }}
                >
                  <Coins className="h-5 w-5" aria-hidden="true" />
                  {price}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default Store;
