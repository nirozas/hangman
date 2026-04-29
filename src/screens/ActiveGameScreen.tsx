import { useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { GameRound, FamilyGroup, DIFFICULTY_META, CATEGORY_META } from '../types';
import HangmanSVG from '../components/HangmanSVG';
import Keyboard from '../components/Keyboard';
import WordDisplay from '../components/WordDisplay';
import ConfettiEffect from '../components/ConfettiEffect';

interface Props {
  round: GameRound;
  group: FamilyGroup;
  onGuess: (letter: string) => void;
  onHint: () => void;
  onRevealLetter: () => void;
  onToggleUsedLetters: () => void;
  onProceed: () => void;
}

export default function ActiveGameScreen({ round, group, onGuess, onHint, onRevealLetter, onToggleUsedLetters, onProceed }: Props) {
  const baseMax = DIFFICULTY_META[round.difficulty].maxWrong;
  const maxWrong = round.usedLetterHintActivated ? baseMax - 5 : baseMax;
  const wordLetters = round.wordEntry.word.toUpperCase().replace(/[^A-Z]/g, '');
  const correctLetters = round.guessedLetters.filter(l => wordLetters.includes(l));
  const isOver = round.status !== 'active';
  const won = round.status === 'won';
  const lost = round.status === 'lost';
  const catMeta = round.category === 'random' ? { label: 'Random', icon: '🎲' } : CATEGORY_META[round.category];
  const hints = round.wordEntry.hints;

  // Keyboard listener
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (isOver) return;
    const k = e.key.toUpperCase();
    if (/^[A-Z]$/.test(k)) onGuess(k);
  }, [isOver, onGuess]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <motion.div
      className="flex-1 px-4 py-4 flex flex-col justify-between"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <ConfettiEffect active={won} />

      {/* Top bar */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-xl sm:text-2xl">{group.icon}</span>
          <p className="font-display font-bold text-sm sm:text-lg truncate" style={{ color: group.colorTheme }}>{group.name}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-white/5 whitespace-nowrap">{catMeta.icon} {catMeta.label}</span>
          <span className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg font-semibold whitespace-nowrap" style={{ background: `${group.colorTheme}22`, color: group.colorTheme }}>
            {round.wrongGuesses.length}/{maxWrong} ❌
          </span>
        </div>
      </div>

      {/* Hangman */}
      <div className="flex-shrink-0 my-2">
        <HangmanSVG 
          wrongCount={round.wrongGuesses.length} 
          maxWrong={maxWrong} 
          won={won} 
          lost={lost} 
          difficulty={round.difficulty}
        />
      </div>

      {/* Word display */}
      <div className="my-4">
        <WordDisplay
          word={round.wordEntry.word}
          guessedLetters={round.guessedLetters}
          revealed={lost}
          groupColor={group.colorTheme}
        />
      </div>

      {/* Hints area */}
      {!isOver && (
        <div className="flex gap-2 sm:gap-3 justify-center mb-4 flex-wrap">
          <motion.button
            onClick={onHint}
            disabled={round.hintsUsed >= 2}
            className="px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold glass hover:bg-white/10 disabled:opacity-30"
            whileTap={{ scale: 0.95 }}
            aria-label={`Use hint (${round.hintsUsed}/2 used, -25 pts)`}
          >
            💡 Hint ({2 - round.hintsUsed}) <span className="text-text-muted">-25pts</span>
          </motion.button>
          <motion.button
            onClick={onRevealLetter}
            disabled={round.lettersRevealed >= 1}
            className="px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold glass hover:bg-white/10 disabled:opacity-30"
            whileTap={{ scale: 0.95 }}
            aria-label={`Reveal a letter (${round.lettersRevealed}/1 used, -30 pts)`}
          >
            🔤 Reveal ({1 - round.lettersRevealed}) <span className="text-text-muted">-30pts</span>
          </motion.button>
          <motion.button
            onClick={onToggleUsedLetters}
            className="px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold glass hover:bg-white/10"
            style={{ background: round.usedLetterHintActivated ? `${group.colorTheme}22` : undefined }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Show used letters (${round.usedLetterHintActivated ? 'on' : 'off'}, -50 pts, -5 lives)`}
          >
            📋 Used {round.usedLetterHintActivated ? '✓' : ''} <span className="text-text-muted">-50pts -5❤️</span>
          </motion.button>
        </div>
      )}

      {/* Hint text display */}
      {round.hintsUsed > 0 && (
        <motion.div
          className="text-center mb-3 space-y-1"
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        >
          {hints.slice(0, round.hintsUsed).map((h, i) => (
            <p key={i} className="text-xs text-text-secondary italic glass-light rounded-lg py-1.5 px-3 inline-block mx-1">
              💡 {h}
            </p>
          ))}
        </motion.div>
      )}

      {/* Used letters display */}
      {round.usedLetterHintActivated && round.wrongGuesses.length > 0 && !isOver && (
        <motion.div
          className="text-center mb-2"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        >
          <p className="text-xs text-text-muted mb-1">Wrong letters:</p>
          <div className="flex gap-1 justify-center flex-wrap">
            {round.wrongGuesses.map(l => (
              <span key={l} className="text-xs px-2 py-0.5 rounded bg-rose-500/15 text-rose-400 font-mono">{l}</span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Keyboard or result */}
      {isOver ? (
        <motion.div
          className="flex-1 flex flex-col items-center justify-center gap-4 py-6"
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        >
          <motion.div
            className="text-6xl"
            animate={won ? { scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] } : { opacity: [1, 0.5, 1] }}
            transition={{ duration: 1, repeat: won ? 2 : 0 }}
          >
            {won ? '🎉' : '😔'}
          </motion.div>
          <h2 className="font-display text-2xl font-bold">
            {won ? 'Amazing!' : 'Better luck next time!'}
          </h2>
          {won && (
            <motion.p
              className="font-display text-3xl font-bold"
              style={{ color: group.colorTheme }}
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              +{round.pointsEarned} pts
            </motion.p>
          )}
          <button
            onClick={onProceed}
            className="mt-4 px-8 py-3 rounded-2xl font-display font-bold text-white"
            style={{ background: group.colorTheme }}
            id="btn-proceed-reveal"
            aria-label="Continue to word reveal"
          >
            Continue →
          </button>
        </motion.div>
      ) : (
        <div className="mt-auto pb-4">
          <Keyboard
            onGuess={onGuess}
            guessedLetters={round.guessedLetters}
            wrongGuesses={round.wrongGuesses}
            correctLetters={correctLetters}
            disabled={isOver}
            groupColor={group.colorTheme}
            showWrong={round.usedLetterHintActivated}
          />
        </div>
      )}
    </motion.div>
  );
}
