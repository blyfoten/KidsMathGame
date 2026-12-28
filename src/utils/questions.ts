import type { RivalId } from './rivals';

export interface Question {
  text: string;
  answer: number;
}

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const makers: Record<RivalId, () => Question> = {
  slime: () => {
    const a = randomInt(1, 10);
    const b = randomInt(1, 10);
    return { text: `${a} + ${b}`, answer: a + b };
  },
  goblin: () => {
    const a = randomInt(2, 20);
    const b = randomInt(1, a - 1);
    return { text: `${a} − ${b}`, answer: a - b };
  },
  dragon: () => {
    const a = randomInt(2, 10);
    const b = randomInt(2, 10);
    return { text: `${a} × ${b}`, answer: a * b };
  },
};

export const makeQuestion = (rival: RivalId, previous?: string): Question => {
  const question = makers[rival]();
  return question.text === previous ? makeQuestion(rival, previous) : question;
};
