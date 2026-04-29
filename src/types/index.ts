// ── Data Models ──────────────────────────────────────────

export type Difficulty = 'easy' | 'medium' | 'hard';
export type Category =
  | 'animals'
  | 'geography'
  | 'science'
  | 'movies'
  | 'sports'
  | 'food'
  | 'history'
  | 'music'
  | 'mythology'
  | 'space'
  | 'nature'
  | 'famous_people'
  | 'inventions'
  | 'phrases'
  | 'random';

export type RoundStatus = 'active' | 'won' | 'lost';
export type SessionStatus = 'home' | 'setup' | 'config' | 'playing' | 'reveal' | 'scoreboard' | 'ended';

export interface FamilyGroup {
  id: string;
  name: string;
  icon: string;
  colorTheme: string;
  totalScore: number;
  roundHistory: RoundResult[];
}

export interface RoundResult {
  roundId: string;
  pointsEarned: number;
  word: string;
  status: RoundStatus;
}

export interface WordEntry {
  id: string;
  word: string;
  category: Exclude<Category, 'random'>;
  difficulty: Difficulty;
  hints: string[];
  funFacts: string[];
  educationalParagraph: string;
  illustrationKeyword: string;
}

export interface GameRound {
  id: string;
  groupId: string;
  wordEntry: WordEntry;
  guessedLetters: string[];
  wrongGuesses: string[];
  pointsEarned: number;
  hintsUsed: number;
  lettersRevealed: number;
  usedLetterHintActivated: boolean;
  status: RoundStatus;
  difficulty: Difficulty;
  category: Category;
}

export interface GameSession {
  id: string;
  groups: FamilyGroup[];
  rounds: GameRound[];
  currentGroupIndex: number;
  status: SessionStatus;
  currentRound: GameRound | null;
  selectedCategory: Category | null;
  selectedDifficulty: Difficulty | null;
}

// ── UI Constants ─────────────────────────────────────────

export const GROUP_COLORS = [
  '#6366f1', // indigo
  '#f43f5e', // rose
  '#10b981', // emerald
  '#f59e0b', // amber
  '#8b5cf6', // violet
  '#06b6d4', // cyan
  '#ec4899', // pink
  '#84cc16', // lime
];

export const GROUP_ICONS = [
  '🦁', '🐻', '🦊', '🐼', '🐲', '🦄', '🐬', '🦅',
  '🌟', '⚡', '🔥', '🌈', '🎯', '🎨', '🎸', '🏆',
  '🚀', '💎', '🌸', '🍀', '🦋', '🐙', '🦖', '🐺',
  '🎪', '🎭', '🎠', '🏰', '⛵', '🎃', '🌻', '🍄',
];

export const CATEGORY_META: Record<Exclude<Category, 'random'>, { label: string; icon: string; description: string }> = {
  animals:      { label: 'Animals',        icon: '🐾', description: 'Creatures great and small' },
  geography:    { label: 'Geography',      icon: '🌍', description: 'Places around the world' },
  science:      { label: 'Science',        icon: '🔬', description: 'Discoveries & elements' },
  movies:       { label: 'Movies & TV',    icon: '🎬', description: 'Lights, camera, action!' },
  sports:       { label: 'Sports',         icon: '⚽', description: 'Games people play' },
  food:         { label: 'Food & Cooking', icon: '🍕', description: 'Delicious dishes' },
  history:      { label: 'History',        icon: '📜', description: 'Stories of the past' },
  music:        { label: 'Music',          icon: '🎵', description: 'Rhythms & melodies' },
  mythology:    { label: 'Mythology',      icon: '🏛️', description: 'Legends & myths' },
  space:        { label: 'Space',          icon: '🚀', description: 'The final frontier' },
  nature:       { label: 'Nature',         icon: '🌿', description: 'The natural world' },
  famous_people:{ label: 'Famous People',  icon: '👤', description: 'Who changed the world' },
  inventions:   { label: 'Inventions',     icon: '💡', description: 'Ideas that changed everything' },
  phrases:      { label: 'Phrases & Sayings', icon: '💬', description: 'Common idioms & quotes' },
};

export const DIFFICULTY_META: Record<Difficulty, { label: string; basePoints: number; maxWrong: number; description: string }> = {
  easy:   { label: 'Easy',   basePoints: 100, maxWrong: 20, description: 'Shorter words, common vocabulary' },
  medium: { label: 'Medium', basePoints: 150, maxWrong: 18, description: 'Medium length, some proper nouns' },
  hard:   { label: 'Hard',   basePoints: 300, maxWrong: 17, description: 'Long words & phrases, niche topics' },
};
