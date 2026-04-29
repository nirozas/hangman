import { WordEntry, Category, Difficulty } from '../types';
import { animalWords } from './words-animals';
import { geographyWords } from './words-geography';
import { scienceWords } from './words-science';
import { moviesWords } from './words-movies';
import { sportsWords } from './words-sports';
import { foodWords } from './words-food';
import { historyWords } from './words-history';
import { musicWords } from './words-music';
import { mythologyWords } from './words-mythology';
import { spaceWords } from './words-space';
import { natureWords } from './words-nature';
import { famousPeopleWords } from './words-famous-people';
import { inventionsWords } from './words-inventions';
import { phrasesWords } from './words-phrases';

const allWords: WordEntry[] = [
  ...animalWords,
  ...geographyWords,
  ...scienceWords,
  ...moviesWords,
  ...sportsWords,
  ...foodWords,
  ...historyWords,
  ...musicWords,
  ...mythologyWords,
  ...spaceWords,
  ...natureWords,
  ...famousPeopleWords,
  ...inventionsWords,
  ...phrasesWords,
];

export function getWordsByCategory(category: Exclude<Category, 'random'>, difficulty: Difficulty): WordEntry[] {
  return allWords.filter(w => w.category === category && w.difficulty === difficulty);
}

export function getRandomWord(difficulty: Difficulty): WordEntry {
  const words = allWords.filter(w => w.difficulty === difficulty);
  return words[Math.floor(Math.random() * words.length)];
}

export function getWord(category: Category, difficulty: Difficulty, usedWordIds: string[]): WordEntry | null {
  let pool: WordEntry[];
  if (category === 'random') {
    pool = allWords.filter(w => w.difficulty === difficulty);
  } else {
    pool = allWords.filter(w => w.category === category && w.difficulty === difficulty);
  }
  const available = pool.filter(w => !usedWordIds.includes(w.id));
  if (available.length === 0) return pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : null;
  return available[Math.floor(Math.random() * available.length)];
}

export { allWords };
