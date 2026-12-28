import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser, Language } from '../contexts/UserContext';
import { Character, CHARACTERS, hasCharacter, progressOf } from '../utils/catalogue';
import { FIRST_RIVALS, levelFor, RIVALS, unlockedUpTo } from '../utils/rivals';
import { translations } from '../utils/translations';
import Hero from './Hero';
import Rival from './Rival';

const LANGUAGES: [Language, string][] = [['sv', 'Svenska'], ['en', 'English']];

const Login: React.FC = () => {
  const { user, findPlayer, login } = useUser();
  const navigate = useNavigate();
  const [username, setUsername] = useState(user?.username ?? '');
  const [language, setLanguage] = useState<Language>(
    user?.language ?? (navigator.language.startsWith('sv') ? 'sv' : 'en')
  );
  const [picked, setPicked] = useState<Character | null>(null);
  const [firstRival, setFirstRival] = useState(FIRST_RIVALS[0]);
  const player = findPlayer(username.trim());
  const characters = (Object.keys(CHARACTERS) as Character[]).filter((c) => hasCharacter(c, player));
  const character =
    picked && characters.includes(picked) ? picked : (player?.character ?? characters[0]);
  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({ username: username.trim(), language, character }, unlockedUpTo(firstRival));
    navigate('/game');
  };

  return (
    <main lang={language} className="mx-auto max-w-md px-4 py-6">
      <h1 className="mb-5 text-center text-5xl font-bold">{t.title}</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <fieldset>
          <legend className="mb-1 text-lg font-semibold">{t.language}</legend>
          <div className="grid grid-cols-2 gap-3">
            {LANGUAGES.map(([value, label]) => (
              <label key={value} className="choice">
                <input
                  type="radio"
                  name="language"
                  className="sr-only"
                  checked={language === value}
                  onChange={() => setLanguage(value)}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block text-lg font-semibold">
          {t.name}
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1 w-full rounded-xl border-[3px] border-ink bg-white p-3 text-xl font-medium"
            maxLength={20}
            pattern=".*\S.*"
            autoComplete="off"
            required
          />
        </label>

        <fieldset>
          <legend className="mb-1 text-lg font-semibold">{t.character}</legend>
          <div className="grid grid-cols-3 gap-3">
            {characters.map((value) => (
              <label key={value} className="choice">
                <input
                  type="radio"
                  name="character"
                  className="sr-only"
                  checked={character === value}
                  onChange={() => setPicked(value)}
                />
                <Hero
                  character={value}
                  items={player ? progressOf(player, value).worn : []}
                  level={player ? levelFor(progressOf(player, value).xp) : 1}
                  mood={character === value ? 'happy' : 'neutral'}
                  className="h-24"
                />
                {t[value]}
              </label>
            ))}
          </div>
        </fieldset>

        {!player && (
          <fieldset>
            <legend className="mb-1 text-lg font-semibold">{t.firstRival}</legend>
            <div className="grid grid-cols-3 gap-3">
              {RIVALS.filter(({ id }) => FIRST_RIVALS.includes(id)).map(({ id, example }) => (
                <label key={id} className="choice">
                  <input
                    type="radio"
                    name="rival"
                    className="sr-only"
                    checked={firstRival === id}
                    onChange={() => setFirstRival(id)}
                  />
                  <Rival rival={id} className="h-16" />
                  {t[id]}
                  <span className="font-normal">{example}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <button type="submit" className="btn w-full !bg-leaf py-3 text-2xl text-white">
          {t.start}
        </button>
      </form>
    </main>
  );
};

export default Login;
