import { useState, useCallback, useEffect } from 'react';
import {
  FamilyGroup, GameSession, GameRound, SessionStatus, WordEntry,
  Category, Difficulty, RoundStatus, DIFFICULTY_META, GROUP_COLORS,
} from '../types';
import { getWord, allWords } from '../data';
import { soundManager } from '../utils/SoundManager';

function generateId() { return Math.random().toString(36).substr(2, 9); }

const LS_KEY = 'family-hangman-groups';

function loadGroups(): FamilyGroup[] {
  try {
    const d = localStorage.getItem(LS_KEY);
    return d ? JSON.parse(d) : [];
  } catch { return []; }
}

function saveGroups(g: FamilyGroup[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(g));
}

const initialSession: GameSession = {
  id: generateId(),
  groups: [],
  rounds: [],
  currentGroupIndex: 0,
  status: 'home',
  currentRound: null,
  selectedCategory: null,
  selectedDifficulty: null,
};

export function useGameStore() {
  const [session, setSession] = useState<GameSession>({ ...initialSession, groups: loadGroups() });
  const [darkMode, setDarkMode] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [usedWordIds, setUsedWordIds] = useState<string[]>([]);
  const [sessionPool, setSessionPool] = useState<WordEntry[]>([]);

  useEffect(() => { saveGroups(session.groups); }, [session.groups]);
  useEffect(() => { soundManager.setEnabled(soundEnabled); }, [soundEnabled]);

  // ── Shuffler ──
  const shuffle = <T>(array: T[]): T[] => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  // ── Group management ──
  const addGroup = useCallback((name: string, icon: string) => {
    setSession(s => {
      if (s.groups.length >= 8) return s;
      const color = GROUP_COLORS[s.groups.length % GROUP_COLORS.length];
      const g: FamilyGroup = { id: generateId(), name, icon, colorTheme: color, totalScore: 0, roundHistory: [] };
      return { ...s, groups: [...s.groups, g] };
    });
  }, []);

  const updateGroup = useCallback((id: string, updates: Partial<Pick<FamilyGroup, 'name' | 'icon'>>) => {
    setSession(s => ({
      ...s,
      groups: s.groups.map(g => g.id === id ? { ...g, ...updates } : g),
    }));
  }, []);

  const removeGroup = useCallback((id: string) => {
    setSession(s => ({ ...s, groups: s.groups.filter(g => g.id !== id) }));
  }, []);

  // ── Navigation ──
  const setStatus = useCallback((status: SessionStatus) => {
    setSession(s => ({ ...s, status }));
  }, []);

  // ── Game config ──
  const setCategory = useCallback((c: Category) => {
    setSession(s => ({ ...s, selectedCategory: c }));
  }, []);

  const setDifficulty = useCallback((d: Difficulty) => {
    setSession(s => ({ ...s, selectedDifficulty: d }));
  }, []);

  // ── Start round ──
  const startRound = useCallback(() => {
    setSession(s => {
      if (!s.selectedCategory || !s.selectedDifficulty) return s;
      
      // Pick from shuffled sessionPool first to honor the "mix all at start" request
      const wordEntry = sessionPool.find(w => 
        (s.selectedCategory === 'random' || w.category === s.selectedCategory) &&
        w.difficulty === s.selectedDifficulty &&
        !usedWordIds.includes(w.id)
      ) || getWord(s.selectedCategory, s.selectedDifficulty, usedWordIds);

      if (!wordEntry) return s;
      
      const round: GameRound = {
        id: generateId(),
        groupId: s.groups[s.currentGroupIndex].id,
        wordEntry,
        guessedLetters: [],
        wrongGuesses: [],
        pointsEarned: 0,
        hintsUsed: 1,
        lettersRevealed: 0,
        usedLetterHintActivated: false,
        status: 'active',
        difficulty: s.selectedDifficulty,
        category: s.selectedCategory,
      };
      setUsedWordIds(prev => [...prev, wordEntry.id]);
      return { ...s, currentRound: round, status: 'playing' };
    });
  }, [sessionPool, usedWordIds]);

  // ── Guess letter ──
  const guessLetter = useCallback((letter: string) => {
    setSession(s => {
      if (!s.currentRound || s.currentRound.status !== 'active') return s;
      const l = letter.toUpperCase();
      const round = { ...s.currentRound };
      const wordLetters = round.wordEntry.word.toUpperCase().replace(/[^A-Z]/g, '');

      // If correct and already guessed, ignore
      if (wordLetters.includes(l) && round.guessedLetters.includes(l)) return s;

      // Add to guessed list if it's the first time (to keep visual state consistent)
      if (!round.guessedLetters.includes(l)) {
        round.guessedLetters = [...round.guessedLetters, l];
      }

      if (!wordLetters.includes(l)) {
        // Penalty applies every time for a wrong letter
        round.wrongGuesses = [...round.wrongGuesses, l];
        soundManager.play('error');
      } else {
        soundManager.play('success');
      }

      // Check win/lose
      const baseMax = DIFFICULTY_META[round.difficulty].maxWrong;
      const currentMax = round.usedLetterHintActivated ? baseMax - 5 : baseMax;
      const uniqueWordLetters = [...new Set(wordLetters.split(''))];
      const allLettersGuessed = uniqueWordLetters.every(wl => round.guessedLetters.includes(wl));

      if (round.wrongGuesses.length >= currentMax) {
        round.status = 'lost';
        round.pointsEarned = 0;
        soundManager.play('lose');
      } else if (allLettersGuessed) {
        round.status = 'won';
        soundManager.play('win');
        let pts = DIFFICULTY_META[round.difficulty].basePoints;
        if (round.usedLetterHintActivated) pts -= 50;
        pts -= round.hintsUsed * 25;
        pts -= round.lettersRevealed * 30;
        // Bonus for fewer wrong guesses
        const wrongRatio = round.wrongGuesses.length / currentMax;
        pts = Math.round(pts * (1 + (1 - wrongRatio) * 0.5));
        round.pointsEarned = Math.max(0, pts);
      }

      return { ...s, currentRound: round };
    });
  }, []);

  // ── Hints ──
  const useHint = useCallback(() => {
    setSession(s => {
      if (!s.currentRound || s.currentRound.hintsUsed >= 2) return s;
      soundManager.play('reveal');
      return {
        ...s,
        currentRound: { ...s.currentRound, hintsUsed: s.currentRound.hintsUsed + 1 },
      };
    });
  }, []);

  const revealLetter = useCallback(() => {
    setSession(s => {
      if (!s.currentRound || s.currentRound.lettersRevealed >= 1 || s.currentRound.status !== 'active') return s;
      const word = s.currentRound.wordEntry.word.toUpperCase();
      const unrevealed = [...new Set(word.replace(/[^A-Z]/g, '').split(''))]
        .filter(l => !s.currentRound!.guessedLetters.includes(l));
      if (unrevealed.length === 0) return s;
      const letter = unrevealed[Math.floor(Math.random() * unrevealed.length)];
      const round = {
        ...s.currentRound,
        lettersRevealed: s.currentRound.lettersRevealed + 1,
        guessedLetters: [...s.currentRound.guessedLetters, letter],
      };

      // Re-check win after reveal
      const wordLetters = word.replace(/[^A-Z]/g, '');
      const uniqueWordLetters = [...new Set(wordLetters.split(''))];
      if (uniqueWordLetters.every(wl => round.guessedLetters.includes(wl))) {
        round.status = 'won' as RoundStatus;
        soundManager.play('win');
        let pts = DIFFICULTY_META[round.difficulty].basePoints;
        if (round.usedLetterHintActivated) pts -= 50;
        pts -= round.hintsUsed * 25;
        pts -= round.lettersRevealed * 30;
        round.pointsEarned = Math.max(0, pts);
      }

      return { ...s, currentRound: round };
    });
  }, []);

  const toggleUsedLetterHint = useCallback(() => {
    setSession(s => {
      if (!s.currentRound || s.currentRound.status !== 'active') return s;
      const round = { ...s.currentRound };
      round.usedLetterHintActivated = !round.usedLetterHintActivated;

      // Penalty check: if activating hint reduces lives below current wrong count, it's a loss
      const baseMax = DIFFICULTY_META[round.difficulty].maxWrong;
      const currentMax = round.usedLetterHintActivated ? baseMax - 5 : baseMax;
      
      if (round.wrongGuesses.length >= currentMax) {
        round.status = 'lost';
        round.pointsEarned = 0;
        soundManager.play('lose');
      }

      return {
        ...s,
        currentRound: round,
      };
    });
  }, []);

  // ── End round / proceed ──
  const proceedToReveal = useCallback(() => {
    setSession(s => ({ ...s, status: 'reveal' }));
  }, []);

  const proceedToScoreboard = useCallback(() => {
    setSession(s => {
      if (!s.currentRound) return s;
      const groupId = s.currentRound.groupId;
      const pts = s.currentRound.pointsEarned;
      const groups = s.groups.map(g =>
        g.id === groupId
          ? {
              ...g,
              totalScore: g.totalScore + pts,
              roundHistory: [...g.roundHistory, {
                roundId: s.currentRound!.id,
                pointsEarned: pts,
                word: s.currentRound!.wordEntry.word,
                status: s.currentRound!.status,
              }],
            }
          : g
      );
      return {
        ...s,
        groups,
        rounds: [...s.rounds, s.currentRound],
        currentRound: null,
        status: 'scoreboard',
      };
    });
  }, []);

  const nextGroup = useCallback(() => {
    setSession(s => ({
      ...s,
      currentGroupIndex: (s.currentGroupIndex + 1) % s.groups.length,
      selectedCategory: null,
      selectedDifficulty: null,
      status: 'config',
    }));
  }, []);

  const endGame = useCallback(() => {
    setSession(s => ({ ...s, status: 'ended' }));
  }, []);

  const resetGame = useCallback(() => {
    const shuffled = shuffle(allWords);
    setSessionPool(shuffled);
    setUsedWordIds([]);
    setSession(s => ({
      ...initialSession,
      id: generateId(),
      groups: s.groups.map(g => ({ ...g, totalScore: 0, roundHistory: [] })),
    }));
  }, []);

  const resetAll = useCallback(() => {
    const shuffled = shuffle(allWords);
    localStorage.removeItem(LS_KEY);
    setSessionPool(shuffled);
    setUsedWordIds([]);
    setSession({ ...initialSession, id: generateId() });
  }, []);

  const startGame = useCallback(() => {
    if (session.groups.length === 0) return;
    const shuffled = shuffle(allWords);
    setSessionPool(shuffled);
    setUsedWordIds([]);
    setSession(s => ({
      ...s,
      status: 'config',
      currentGroupIndex: 0,
      rounds: [],
      groups: s.groups.map(g => ({ ...g, totalScore: 0, roundHistory: [] })),
    }));
  }, [session.groups.length]);

  return {
    session,
    darkMode, setDarkMode,
    soundEnabled, setSoundEnabled,
    addGroup, updateGroup, removeGroup,
    setStatus, setCategory, setDifficulty,
    startRound, startGame,
    guessLetter, useHint, revealLetter, toggleUsedLetterHint,
    proceedToReveal, proceedToScoreboard,
    nextGroup, endGame, resetGame, resetAll,
  };
}
