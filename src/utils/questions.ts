import type { RivalId, Tier } from './rivals';

export interface Question {
  /** Shown before the answer box, including the equals sign. */
  text: string;
  answer: number;
}

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T,>(options: T[]) => options[randomInt(0, options.length - 1)];

const add = (max: number): Question => {
  const a = randomInt(1, max);
  const b = randomInt(1, max);
  return { text: `${a} + ${b} =`, answer: a + b };
};

const subtract = (max: number): Question => {
  const a = randomInt(2, max);
  const b = randomInt(1, a - 1);
  return { text: `${a} − ${b} =`, answer: a - b };
};

const multiply = (a: number, b: number): Question => ({ text: `${a} × ${b} =`, answer: a * b });

const divide = (divisor: number, answer: number): Question => ({
  text: `${divisor * answer} ÷ ${divisor} =`,
  answer,
});

const makers: Record<Exclude<RivalId, 'king'>, Record<Tier, () => Question>> = {
  slime: { 1: () => add(10), 2: () => add(20), 3: () => add(50) },
  goblin: { 1: () => subtract(20), 2: () => subtract(50), 3: () => subtract(100) },
  ghost: {
    1: () => multiply(pick([2, 5, 10]), randomInt(1, 10)),
    2: () => multiply(pick([2, 3, 4, 5, 10]), randomInt(2, 10)),
    3: () => multiply(pick([2, 3, 4, 5, 10]), randomInt(6, 15)),
  },
  dragon: {
    1: () => multiply(randomInt(2, 10), randomInt(2, 10)),
    2: () => multiply(randomInt(4, 12), randomInt(4, 12)),
    3: () => multiply(randomInt(11, 20), randomInt(3, 9)),
  },
  octopus: {
    1: () => sumOfThree(9),
    2: () => sumOfThree(20),
    3: () => {
      const [a, b] = [randomInt(10, 40), randomInt(10, 40)];
      const c = randomInt(5, a + b - 5);
      return { text: `${a} + ${b} − ${c} =`, answer: a + b - c };
    },
  },
  cyclops: {
    1: () => divide(randomInt(2, 5), randomInt(1, 10)),
    2: () => divide(randomInt(2, 10), randomInt(2, 10)),
    3: () => divide(randomInt(3, 12), randomInt(4, 15)),
  },
  yeti: {
    1: () => missing('+', randomInt(1, 10), randomInt(1, 10)),
    2: () => missing(pick(['+', '−']), randomInt(2, 25), randomInt(2, 25)),
    3: () =>
      Math.random() < 0.5
        ? missing('×', randomInt(2, 10), randomInt(2, 10))
        : missing('−', randomInt(5, 50), randomInt(5, 50)),
  },
  vampire: {
    1: () => multiplyThen('+', 5, 10),
    2: () => multiplyThen(pick(['+', '−']), 9, 20),
    3: () => multiplyThen(pick(['+', '−']), 12, 40),
  },
};

function sumOfThree(max: number): Question {
  const [a, b, c] = [randomInt(1, max), randomInt(1, max), randomInt(1, max)];
  return { text: `${a} + ${b} + ${c} =`, answer: a + b + c };
}

function missing(sign: string, known: number, answer: number): Question {
  if (sign === '+') return { text: `${known} + ? = ${known + answer}`, answer };
  if (sign === '×') return { text: `${known} × ? = ${known * answer}`, answer };
  return { text: `${known + answer} − ? = ${known}`, answer };
}

function multiplyThen(sign: string, maxFactor: number, maxTerm: number): Question {
  const [a, b] = [randomInt(2, maxFactor), randomInt(2, maxFactor)];
  if (sign === '+') {
    const c = randomInt(1, maxTerm);
    return { text: `${a} × ${b} + ${c} =`, answer: a * b + c };
  }
  const c = randomInt(1, Math.min(maxTerm, a * b - 1));
  return { text: `${a} × ${b} − ${c} =`, answer: a * b - c };
}

export const makeQuestion = (rival: RivalId, tier: Tier, previous?: string): Question => {
  // The king borrows questions from everyone else.
  const from = rival === 'king' ? pick(Object.values(makers)) : makers[rival];
  const question = from[tier]();
  return question.text === previous ? makeQuestion(rival, tier, previous) : question;
};
