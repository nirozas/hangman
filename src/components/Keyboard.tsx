import { motion } from 'framer-motion';

interface Props {
  onGuess: (letter: string) => void;
  guessedLetters: string[];
  wrongGuesses: string[];
  correctLetters: string[];
  disabled: boolean;
  groupColor: string;
  showWrong: boolean;
}

const rows = [
  'QWERTYUIOP'.split(''),
  'ASDFGHJKL'.split(''),
  'ZXCVBNM'.split(''),
];

export default function Keyboard({ onGuess, guessedLetters, wrongGuesses, correctLetters, disabled, groupColor, showWrong }: Props) {
  return (
    <div className="flex flex-col gap-1.5 items-center w-full max-w-lg mx-auto" role="group" aria-label="Letter keyboard">
      {rows.map((row, ri) => (
        <div key={ri} className="flex gap-1 sm:gap-1.5 justify-center w-full">
          {row.map(letter => {
            const isGuessed = guessedLetters.includes(letter);
            const isWrong = wrongGuesses.includes(letter);
            const isCorrect = correctLetters.includes(letter);
            const displayAsWrong = isWrong && showWrong;

            return (
              <motion.button
                key={letter}
                onClick={() => onGuess(letter)}
                disabled={disabled || isCorrect}
                aria-label={`Letter ${letter}${isCorrect ? ' correct' : isWrong ? ' wrong' : ''}`}
                className="relative flex items-center justify-center rounded-lg font-display font-semibold text-sm sm:text-lg transition-colors"
                style={{
                  width: 'clamp(28px, 8.5vw, 64px)',
                  height: 'clamp(36px, 10vw, 72px)',
                  minWidth: '28px',
                  background: isCorrect ? groupColor
                    : displayAsWrong ? 'rgba(244,63,94,0.15)'
                    : 'rgba(255,255,255,0.07)',
                  color: isCorrect ? '#fff'
                    : displayAsWrong ? '#f43f5e'
                    : '#e0e0ff',
                  opacity: displayAsWrong ? 0.4 : 1,
                  border: `1px solid ${isCorrect ? groupColor : displayAsWrong ? 'rgba(244,63,94,0.3)' : 'rgba(255,255,255,0.1)'}`,
                }}
                whileTap={!isGuessed && !disabled ? { scale: 0.9 } : undefined}
                whileHover={!isGuessed && !disabled ? { scale: 1.08, background: 'rgba(255,255,255,0.13)' } : undefined}
                animate={displayAsWrong ? { x: [0, -3, 3, -2, 2, 0] } : isCorrect ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                {letter}
              </motion.button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
