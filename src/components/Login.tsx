import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser, Character, Language } from '../contexts/UserContext';
import { RIVALS } from '../utils/rivals';
import { translations } from '../utils/translations';
import Hero from './Hero';
import Rival from './Rival';

const LANGUAGES: [Language, string][] = [['sv', 'Svenska'], ['en', 'English']];
const CHARACTERS: Character[] = ['wizard', 'knight', 'fairy'];

const Login: React.FC = () => {
  const { user, isKnown, login } = useUser();
  const navigate = useNavigate();
  const [username, setUsername] = useState(user?.username ?? '');
  const [language, setLanguage] = useState<Language>(
    user?.language ?? (navigator.language.startsWith('sv') ? 'sv' : 'en')
  );
  const [character, setCharacter] = useState<Character>(user?.character ?? 'wizard');
  const [unlocked, setUnlocked] = useState(1);
  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({ username: username.trim(), language, character }, unlocked);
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
            {CHARACTERS.map((value) => (
              <label key={value} className="choice">
                <input
                  type="radio"
                  name="character"
                  className="sr-only"
                  checked={character === value}
                  onChange={() => setCharacter(value)}
                />
                <Hero character={value} mood={character === value ? 'happy' : 'neutral'} className="h-24" />
                {t[value]}
              </label>
            ))}
          </div>
        </fieldset>

        {!isKnown(username.trim()) && (
          <fieldset>
            <legend className="mb-1 text-lg font-semibold">{t.firstRival}</legend>
            <div className="grid grid-cols-3 gap-3">
              {RIVALS.map(({ id, example }, i) => (
                <label key={id} className="choice">
                  <input
                    type="radio"
                    name="rival"
                    className="sr-only"
                    checked={unlocked === i + 1}
                    onChange={() => setUnlocked(i + 1)}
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
