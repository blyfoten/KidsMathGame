import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser, User } from '../contexts/UserContext';
import { ArrowLeft, Check, Coins } from 'lucide-react';
import { playCelebrationSound } from '../utils/audio';
import {
  Character,
  CHARACTERS,
  danceClass,
  hasCharacter,
  Item,
  ITEMS,
  progressOf,
  totalStars,
} from '../utils/catalogue';
import { levelFor } from '../utils/rivals';
import { translations } from '../utils/translations';
import Hero from './Hero';

type Tab = 'gear' | 'pets' | 'dances' | 'heroes' | 'own';
const TABS: Tab[] = ['gear', 'pets', 'dances', 'heroes', 'own'];

const Store: React.FC<{ user: User }> = ({ user }) => {
  const { buyItem, toggleItem, buyCharacter, chooseCharacter } = useUser();
  const navigate = useNavigate();
  const t = translations[user.language];
  const [tab, setTab] = useState<Tab>('gear');
  const { xp, items, worn } = progressOf(user);

  const shown = (Object.keys(ITEMS) as Item[]).filter((id) => {
    const { slot, character } = ITEMS[id];
    if (tab === 'own') return character === user.character;
    if (character) return false;
    return tab === (slot === 'pet' ? 'pets' : slot === 'dance' ? 'dances' : 'gear');
  });

  const buyButton = (price: number, buy: () => void) => (
    <button
      className="btn shrink-0 !bg-sun"
      disabled={price > user.score}
      onClick={() => {
        buy();
        playCelebrationSound();
      }}
    >
      <Coins className="h-5 w-5" aria-hidden="true" />
      {price}
    </button>
  );

  const missing = (price: number) =>
    price > user.score && (
      <p>
        {price - user.score} {t.needMore}
      </p>
    );

  const itemRow = (id: Item) => {
    const { price, power, slot } = ITEMS[id];
    const owned = items.includes(id);
    return (
      <li key={id} className="flex items-center gap-3 rounded-xl border-[3px] border-ink bg-white p-3">
        <Hero character={user.character} items={[id]} className={`h-20 shrink-0 ${danceClass([id])}`} />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-xl font-semibold">{t[id]}</p>
          <p>{power ? t.powers[power] : slot === 'dance' ? t.whenYouWin : t.noPower}</p>
          {!owned && missing(price)}
        </div>
        {owned ? (
          <button
            onClick={() => toggleItem(id)}
            className={`btn shrink-0 ${worn.includes(id) ? '' : '!bg-leaf text-white'}`}
          >
            {worn.includes(id) ? t.takeOff : t.putOn}
          </button>
        ) : (
          buyButton(price, () => buyItem(id))
        )}
      </li>
    );
  };

  const heroRow = (id: Character) => {
    const { price, beat, stars } = CHARACTERS[id];
    const progress = progressOf(user, id);
    const owned = hasCharacter(id, user);
    return (
      <li key={id} className="flex items-center gap-3 rounded-xl border-[3px] border-ink bg-white p-3">
        <Hero
          character={id}
          items={progress.worn}
          level={levelFor(progress.xp)}
          className={`h-20 shrink-0 ${owned || price ? '' : 'opacity-40'}`}
        />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-xl font-semibold">{t[id]}</p>
          {owned && (
            <p>
              {t.level} {levelFor(progress.xp)}
            </p>
          )}
          {!owned && price && missing(price)}
          {!owned && beat && (
            <p>
              {t.beatToUnlock} {t[beat]}
            </p>
          )}
          {!owned && stars && (
            <p>
              {t.starsToUnlock} {totalStars(user.stars)}/{stars}
            </p>
          )}
        </div>
        {id === user.character ? (
          <p className="flex items-center gap-1 text-lg font-semibold text-leaf">
            <Check className="h-6 w-6" strokeWidth={3} />
            {t.chosen}
          </p>
        ) : owned ? (
          <button onClick={() => chooseCharacter(id)} className="btn shrink-0 !bg-leaf text-white">
            {t.choose}
          </button>
        ) : (
          price && buyButton(price, () => buyCharacter(id))
        )}
      </li>
    );
  };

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

      <h1 className="sr-only">{t.store}</h1>
      <Hero
        character={user.character}
        items={worn}
        level={levelFor(xp)}
        mood="happy"
        className={`mx-auto my-3 h-40 ${tab === 'dances' ? danceClass(worn) : ''}`}
      />

      <div className="mb-4 grid grid-cols-2 gap-2">
        {TABS.map((id) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            aria-pressed={tab === id}
            className={`btn !px-2 ${tab === id ? '!bg-sun' : ''} ${id === 'own' ? 'col-span-2' : ''}`}
          >
            {id === 'own' ? `${t.onlyFor} ${t[user.character]}` : t[id]}
          </button>
        ))}
      </div>

      <ul className="space-y-3">
        {tab === 'heroes' ? (Object.keys(CHARACTERS) as Character[]).map(heroRow) : shown.map(itemRow)}
      </ul>
    </main>
  );
};

export default Store;
