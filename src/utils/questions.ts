import type { Difficulty } from '../contexts/UserContext';

export interface Question {
  text: string;
  answer: number;
}

export const SECONDS: Record<Difficulty, number> = { easy: 20, medium: 15, hard: 15 };

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const add = (max: number): Question => {
  const a = randomInt(1, max);
  const b = randomInt(1, max);
  return { text: `${a} + ${b}`, answer: a + b };
};

const subtract = (max: number): Question => {
  const a = randomInt(2, max);
  const b = randomInt(1, a - 1);
  return { text: `${a} − ${b}`, answer: a - b };
};

const multiply = (): Question => {
  const a = randomInt(2, 10);
  const b = randomInt(2, 10);
  return { text: `${a} × ${b}`, answer: a * b };
};

const makers: Record<Difficulty, (() => Question)[]> = {
  easy: [() => add(10)],
  medium: [() => add(20), () => subtract(20)],
  hard: [() => add(50), () => subtract(50), multiply],
};

export const makeQuestion = (difficulty: Difficulty, previous?: string): Question => {
  const options = makers[difficulty];
  const question = options[randomInt(0, options.length - 1)]();
  return question.text === previous ? makeQuestion(difficulty, previous) : question;
};
