import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser, User } from '../contexts/UserContext';
import { ArrowLeft, Check, Coins, Delete, Heart, Mic, MicOff } from 'lucide-react';
import Confetti from 'react-confetti';
import {
  playCorrectSound,
  playIncorrectSound,
  playTimerSound,
  playCelebrationSound,
} from '../utils/audio';
import { makeQuestion } from '../utils/questions';
import {
  coinsForWin,
  HEARTS,
  levelFor,
  RivalId,
  RIVALS,
  stageFor,
  strikeSeconds,
  XP_PER_ANSWER,
} from '../utils/rivals';
import { parseSpokenNumber, SpeechRecognitionApi } from '../utils/speech';
import { translations } from '../utils/translations';
import Hero from './Hero';
import LevelBar from './LevelBar';
import Rival from './Rival';

interface BattleProps {
  user: User;
  rival: RivalId;
}

interface Result {
  hit: boolean;
  blocked?: boolean;
  message: string;
}

const Hearts = ({ left, max = HEARTS, label }: { left: number; max?: number; label: string }) => (
  <p className="flex justify-center gap-0.5" role="img" aria-label={`${left} ${label}`}>
    {Array.from({ length: max }, (_, i) => (
      <Heart key={i} className={`h-5 w-5 ${i < left ? 'fill-pencil' : 'fill-white opacity-30'}`} />
    ))}
  </p>
);

const Fight: React.FC<BattleProps & { onAgain: () => void }> = ({ user, rival, onAgain }) => {
  const { recordAnswer, winBattle } = useUser();
  const navigate = useNavigate();
  const t = translations[user.language];
  const level = levelFor(user.xp);
  const heroMax = HEARTS + (user.items.includes('hat') ? 1 : 0);

  const [question, setQuestion] = useState(() => makeQuestion(rival));
  const [answer, setAnswer] = useState('');
  const [totalSeconds, setTotalSeconds] = useState(() => strikeSeconds(user.pace[rival], user.items.length));
  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [wrong, setWrong] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [heroHearts, setHeroHearts] = useState(heroMax);
  const [capeReady, setCapeReady] = useState(user.items.includes('cape'));
  const [rivalHearts, setRivalHearts] = useState(HEARTS);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [unlockedBefore] = useState(user.unlocked);
  const [stageBefore] = useState(stageFor(level));
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const askedAt = useRef(performance.now());

  const doubleHit = timeLeft * 2 > totalSeconds;
  const over = heroHearts === 0 || rivalHearts === 0;
  const won = rivalHearts === 0;
  const newRival = won && user.unlocked > unlockedBefore ? RIVALS[user.unlocked - 1].id : null;

  const submit = (value: number) => {
    if (result) return;
    if (value !== question.answer) {
      setWrong(true);
      setAnswer('');
      setStreak(0);
      playIncorrectSound();
      return;
    }
    const wandHit = user.items.includes('wand') && rivalHearts === HEARTS;
    const heartsLeft = Math.max(0, rivalHearts - (doubleHit ? 2 : 1) - (wandHit ? 1 : 0));
    const best = Math.max(bestStreak, streak + 1);
    const levelUp = levelFor(user.xp + XP_PER_ANSWER) > level;
    recordAnswer(rival, (performance.now() - askedAt.current) / 1000, true);
    setRivalHearts(heartsLeft);
    setStreak(streak + 1);
    setBestStreak(best);
    setResult({
      hit: true,
      message: `${wandHit ? t.wandHit : doubleHit ? t.hitDouble : t.hit}${levelUp ? ` ${t.levelUp}` : ''}`,
    });
    if (heartsLeft === 0) {
      winBattle(rival, coinsForWin(best));
      recognitionRef.current?.abort();
    }
    (heartsLeft === 0 || levelUp ? playCelebrationSound : playCorrectSound)();
  };

  const strike = () => {
    recordAnswer(rival, totalSeconds, false);
    setStreak(0);
    if (capeReady) {
      setCapeReady(false);
      setResult({ hit: false, blocked: true, message: `${t.blocked} ${question.answer}` });
      playTimerSound();
      return;
    }
    setHeroHearts(heroHearts - 1);
    setResult({ hit: false, message: `${t.struck} ${question.answer}` });
    if (heroHearts === 1) recognitionRef.current?.abort();
    playIncorrectSound();
  };

  // Speech results and the timer fire later, so they need the latest versions.
  const latest = useRef({ submit, strike });
  useEffect(() => {
    latest.current = { submit, strike };
  });

  useEffect(() => {
    if (result) return;
    const timer = setTimeout(() => {
      const next = timeLeft - 1;
      setTimeLeft(next);
      if (next === 0) {
        latest.current.strike();
      } else if (next <= 3) {
        playTimerSound();
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, result]);

  const nextSeconds = strikeSeconds(user.pace[rival], user.items.length);
  useEffect(() => {
    if (!result || over) return;
    const timer = setTimeout(() => {
      setQuestion((q) => makeQuestion(rival, q.text));
      setAnswer('');
      setWrong(false);
      setTotalSeconds(nextSeconds);
      setTimeLeft(nextSeconds);
      setResult(null);
      askedAt.current = performance.now();
    }, result.hit ? 1300 : 3000);
    return () => clearTimeout(timer);
  }, [result, over, rival, nextSeconds]);

  useEffect(() => () => recognitionRef.current?.abort(), []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.abort();
      return;
    }
    const recognition = new SpeechRecognitionApi!();
    recognition.lang = user.language === 'sv' ? 'sv-SE' : 'en-US';
    recognition.continuous = true;
    recognition.onresult = (event) => {
      const { transcript } = event.results[event.results.length - 1][0];
      const number = parseSpokenNumber(transcript, user.language);
      if (number !== null) {
        setAnswer(String(number));
        latest.current.submit(number);
      }
    };
    recognition.onend = () => setIsListening(false);
    recognition.start();
    recognitionRef.current = recognition;
    setIsListening(true);
  };

  const type = (digits: string) => {
    if (!result) setAnswer(digits.replace(/\D/g, '').slice(0, 3));
  };

  // Keep focus in the answer box so a keyboard and the on-screen keys can be mixed.
  const keepFocus = (e: React.PointerEvent) => e.preventDefault();

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-4 py-4">
      {won && <Confetti recycle={false} numberOfPieces={200} className="!fixed" />}

      <header className="flex items-center justify-between gap-2">
        <button onClick={() => navigate('/game')} className="btn" aria-label={t.leaveBattle}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        {SpeechRecognitionApi && !over && (
          <button
            type="button"
            onPointerDown={keepFocus}
            onClick={toggleListening}
            aria-pressed={isListening}
            className={`btn ${isListening ? '!bg-pencil text-white' : ''}`}
          >
            {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
            {isListening ? t.listening : t.speak}
          </button>
        )}
        <p className="whitespace-nowrap text-xl font-bold">
          {t.level} {level}
        </p>
      </header>

      <div className="mt-2 grid grid-cols-2 text-center">
        <div>
          <Hero
            character={user.character}
            items={capeReady ? user.items : user.items.filter((item) => item !== 'cape')}
            level={level}
            mood={!result || result.blocked ? 'neutral' : result.hit ? 'happy' : 'sad'}
            className={`mx-auto h-20 ${result && !result.hit && !result.blocked ? 'motion-safe:animate-shake' : ''}`}
          />
          <p className="truncate font-semibold">{user.username}</p>
          <Hearts left={heroHearts} max={heroMax} label={t.hearts} />
        </div>
        <div>
          <Rival
            rival={rival}
            mood={!result || result.blocked ? 'neutral' : result.hit ? 'sad' : 'happy'}
            className={`mx-auto h-20 ${result?.hit ? 'motion-safe:animate-shake' : ''}`}
          />
          <p className="font-semibold">{t[rival]}</p>
          <Hearts left={rivalHearts} label={t.hearts} />
        </div>
      </div>

      {over ? (
        <section className="mt-6 space-y-4 text-center">
          <h1 role="status" className="text-4xl font-bold">
            {won ? t.won : t.lost}
          </h1>
          {won && (
            <p className="flex items-center justify-center gap-2 text-2xl font-bold">
              <Coins className="h-7 w-7 fill-sun" aria-hidden="true" />+{coinsForWin(bestStreak)}
              <span className="sr-only">{t.coins}</span>
            </p>
          )}
          <p className="text-lg font-semibold">
            {t.bestStreak}: {bestStreak}
          </p>
          <LevelBar xp={user.xp} language={user.language} />
          {stageFor(level) > stageBefore && (
            <p className="text-xl font-bold text-leaf">{t.evolved}</p>
          )}
          {newRival && (
            <p className="text-xl font-bold text-leaf">
              {t.unlockedNow} {t[newRival]}
            </p>
          )}
          <button onClick={onAgain} className="btn w-full !bg-leaf py-3 text-2xl text-white">
            {t.fightAgain}
          </button>
          <button onClick={() => navigate('/game')} className="btn w-full">
            {t.rivals}
          </button>
        </section>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (answer) submit(parseInt(answer, 10));
          }}
          className="mt-2 flex flex-1 flex-col"
        >
          <p
            role="status"
            className={`h-8 text-center text-xl font-bold ${
              result?.hit || result?.blocked ? 'text-leaf' : result || wrong ? 'text-pencil' : ''
            }`}
          >
            {result?.message ?? (wrong ? t.wrong : t.battleStart)}
          </p>

          <div className="mt-1 flex items-center justify-center gap-3 whitespace-nowrap text-5xl font-bold">
            <label htmlFor="answer">
              {question.text} =<span className="sr-only"> {t.answer}</span>
            </label>
            <input
              id="answer"
              value={answer}
              onChange={(e) => type(e.target.value)}
              inputMode="none"
              autoComplete="off"
              autoFocus
              className="w-28 rounded-xl border-[3px] border-ink bg-white p-1 text-center"
            />
          </div>

          {/* One square per second until the rival strikes. Yellow squares still give a double hit. */}
          <div className="mt-4 flex gap-1" role="img" aria-label={`${timeLeft} ${t.timeLeft}`}>
            {Array.from({ length: totalSeconds }, (_, i) => (
              <span
                key={i}
                className={`h-4 flex-1 rounded-sm border-2 border-ink ${
                  i >= timeLeft
                    ? 'bg-white opacity-30'
                    : timeLeft <= 3 && !doubleHit
                      ? 'bg-pencil'
                      : (i + 1) * 2 > totalSeconds
                        ? 'bg-sun'
                        : 'bg-sky'
                }`}
              />
            ))}
          </div>
          <p className={`mb-3 text-right font-semibold ${doubleHit ? '' : 'invisible'}`}>
            ×2 {t.doubleHit}
          </p>

          <div className="grid grid-cols-3 gap-3">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                type="button"
                onPointerDown={keepFocus}
                onClick={() => type(answer + digit)}
                className="btn h-14 text-3xl"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onPointerDown={keepFocus}
              onClick={() => type(answer.slice(0, -1))}
              className="btn h-14 !bg-sky"
              aria-label={t.erase}
            >
              <Delete className="h-8 w-8" />
            </button>
            <button
              type="button"
              onPointerDown={keepFocus}
              onClick={() => type(answer + '0')}
              className="btn h-14 text-3xl"
            >
              0
            </button>
            <button
              type="submit"
              onPointerDown={keepFocus}
              className="btn h-14 !bg-leaf text-white"
              aria-label={t.submit}
            >
              <Check className="h-9 w-9" strokeWidth={3.5} />
            </button>
          </div>
        </form>
      )}
    </main>
  );
};

// A new key gives every battle a fresh start.
const Battle: React.FC<BattleProps> = (props) => {
  const [round, setRound] = useState(0);
  return <Fight key={round} {...props} onAgain={() => setRound(round + 1)} />;
};

export default Battle;
