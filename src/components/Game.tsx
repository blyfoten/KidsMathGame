import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser, User } from '../contexts/UserContext';
import { Check, Coins, Delete, Mic, MicOff, ShoppingBag, Users } from 'lucide-react';
import Confetti from 'react-confetti';
import {
  playCorrectSound,
  playIncorrectSound,
  playTimerSound,
  playCelebrationSound,
} from '../utils/audio';
import { makeQuestion, SECONDS } from '../utils/questions';
import { parseSpokenNumber, SpeechRecognitionApi } from '../utils/speech';
import { translations } from '../utils/translations';
import Hero from './Hero';

interface Result {
  correct: boolean;
  message: string;
  fast?: boolean;
}

const Game: React.FC<{ user: User }> = ({ user }) => {
  const { addCoins } = useUser();
  const navigate = useNavigate();
  const t = translations[user.language];
  const totalSeconds = SECONDS[user.difficulty];

  const [question, setQuestion] = useState(() => makeQuestion(user.difficulty));
  const [answer, setAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [result, setResult] = useState<Result | null>(null);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const submit = (value: number) => {
    if (result) return;
    if (value === question.answer) {
      const speed = timeLeft / totalSeconds;
      const praise = speed >= 0.8 ? 3 : speed >= 0.6 ? 2 : speed >= 0.4 ? 1 : 0;
      const earned = 10 + Math.round(speed * 10);
      addCoins(earned);
      setResult({ correct: true, fast: praise >= 2, message: `${t.praise[praise]} +${earned}` });
      (praise >= 2 ? playCelebrationSound : playCorrectSound)();
    } else {
      setResult({ correct: false, message: `${t.wrong} ${question.answer}` });
      playIncorrectSound();
    }
  };

  // Speech results arrive long after start(), so they need the latest submit.
  const submitRef = useRef(submit);
  useEffect(() => {
    submitRef.current = submit;
  });

  useEffect(() => {
    if (result) return;
    const timer = setTimeout(() => {
      const next = timeLeft - 1;
      setTimeLeft(next);
      if (next === 0) {
        setResult({ correct: false, message: `${t.timeUp} ${question.answer}` });
        playIncorrectSound();
      } else if (next <= 3) {
        playTimerSound();
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, result, question, t]);

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => {
      setQuestion((q) => makeQuestion(user.difficulty, q.text));
      setAnswer('');
      setTimeLeft(totalSeconds);
      setResult(null);
    }, result.correct ? 1800 : 3500);
    return () => clearTimeout(timer);
  }, [result, user.difficulty, totalSeconds]);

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
        submitRef.current(number);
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
      {result?.fast && <Confetti recycle={false} numberOfPieces={150} className="!fixed" />}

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

      <div className="mt-3 flex items-end gap-3">
        <div className="w-24 shrink-0 text-center">
          <Hero
            character={user.character}
            items={user.items}
            mood={!result ? 'neutral' : result.correct ? 'happy' : 'sad'}
            className="mx-auto h-28"
          />
          <p className="truncate font-semibold">{user.username}</p>
        </div>
        <p
          role="status"
          className={`mb-8 min-h-[4.5rem] flex-1 content-center text-2xl font-bold leading-tight ${
            result?.correct ? 'text-leaf' : 'text-pencil'
          }`}
        >
          {result?.message}
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (answer) submit(parseInt(answer, 10));
        }}
        className="mt-2 flex flex-1 flex-col"
      >
        <div className="flex items-center justify-center gap-3 whitespace-nowrap text-5xl font-bold">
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

        {/* One square per second, emptied as time passes */}
        <div className="my-5 flex gap-1" role="img" aria-label={`${timeLeft} ${t.timeLeft}`}>
          {Array.from({ length: totalSeconds }, (_, i) => (
            <span
              key={i}
              className={`h-4 flex-1 rounded-sm border-2 border-ink ${
                i >= timeLeft ? 'bg-white opacity-30' : timeLeft <= 3 ? 'bg-pencil' : 'bg-sun'
              }`}
            />
          ))}
        </div>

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

        {SpeechRecognitionApi && (
          <button
            type="button"
            onPointerDown={keepFocus}
            onClick={toggleListening}
            aria-pressed={isListening}
            className={`btn mt-4 w-full ${isListening ? '!bg-pencil text-white' : ''}`}
          >
            {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
            {isListening ? t.listening : t.speak}
          </button>
        )}
      </form>
    </main>
  );
};

export default Game;
