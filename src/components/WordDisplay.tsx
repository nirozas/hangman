import { motion } from 'framer-motion';

interface Props {
  word: string;
  guessedLetters: string[];
  revealed: boolean;
  groupColor: string;
}

export default function WordDisplay({ word, guessedLetters, revealed, groupColor }: Props) {
  const words = word.toUpperCase().split(' ');
  const longestWordLength = words.reduce((max, w) => Math.max(max, w.length), 0);
  
  // Calculate a scaling factor for long words
  // On mobile (approx 360px content width), 10 letters of 28px + 1.5gap (6px) fits.
  // We start scaling down after 10 characters.
  const scale = longestWordLength > 10 ? Math.max(0.5, 10 / longestWordLength) : 1;

  const letterWidth = `clamp(${24 * scale}px, ${7 * scale}vw, ${52 * scale}px)`;
  const letterHeight = `clamp(${34 * scale}px, ${9 * scale}vw, ${72 * scale}px)`;
  const fontSize = scale < 0.7 ? 'text-sm sm:text-lg' : scale < 0.9 ? 'text-base sm:text-2xl' : 'text-lg sm:text-3xl';

  return (
    <div className="flex flex-wrap justify-center gap-x-4 gap-y-3 px-2" role="status" aria-label="Word to guess">
      {words.map((w, wordIdx) => (
        <div key={wordIdx} className="flex gap-1 sm:gap-2 flex-nowrap">
          {w.split('').map((char, i) => {
            const isLetter = /[A-Z]/.test(char);
            if (!isLetter) {
              return (
                <div key={i} className={`flex items-center justify-center font-display font-bold text-text-secondary ${fontSize}`} style={{ width: `calc(${letterWidth} * 0.6)` }}>
                  {char}
                </div>
              );
            }
            const isRevealed = revealed || guessedLetters.includes(char);
            return (
              <motion.div
                key={i}
                className={`relative flex items-center justify-center rounded-lg font-display font-bold ${fontSize}`}
                style={{
                  width: letterWidth,
                  height: letterHeight,
                  background: isRevealed ? `${groupColor}22` : 'rgba(255,255,255,0.04)',
                  borderBottom: isRevealed ? `3px solid ${groupColor}` : '3px solid rgba(255,255,255,0.2)',
                  color: isRevealed ? '#f0f0ff' : 'transparent',
                }}
                animate={isRevealed ? { rotateY: [90, 0], scale: [0.8, 1.1, 1] } : {}}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                {isRevealed ? char : ''}
              </motion.div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
