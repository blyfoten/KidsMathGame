import type { Language } from '../contexts/UserContext';

export const SpeechRecognitionApi =
  window.SpeechRecognition ?? window.webkitSpeechRecognition;

// Recognisers often return small numbers as words, or as a word that sounds the same.
const WORDS: Record<Language, string[][]> = {
  en: [['zero'], ['one', 'won'], ['two', 'to', 'too'], ['three'], ['four', 'for'], ['five'], ['six'], ['seven'], ['eight', 'ate'], ['nine'], ['ten'], ['eleven'], ['twelve']],
  sv: [['noll'], ['ett', 'en'], ['två'], ['tre'], ['fyra'], ['fem'], ['sex'], ['sju'], ['åtta'], ['nio'], ['tio'], ['elva'], ['tolv']],
};

export const parseSpokenNumber = (transcript: string, language: Language): number | null => {
  const digits = transcript.match(/\d+/);
  if (digits) return parseInt(digits[0], 10);
  const spoken = transcript.toLowerCase().split(/[^a-zåäö]+/);
  const index = WORDS[language].findIndex((words) => words.some((w) => spoken.includes(w)));
  return index === -1 ? null : index;
};
