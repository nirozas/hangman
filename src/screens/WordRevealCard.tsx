import { motion } from 'framer-motion';
import { GameRound, CATEGORY_META, DIFFICULTY_META } from '../types';

interface Props {
  round: GameRound;
  groupColor: string;
  onContinue: () => void;
}

export default function WordRevealCard({ round, groupColor, onContinue }: Props) {
  const w = round.wordEntry;
  const catMeta = round.category === 'random'
    ? { label: 'Random', icon: '🎲' }
    : CATEGORY_META[round.category];
  const diffMeta = DIFFICULTY_META[round.difficulty];

  return (
    <motion.div
      className="min-h-dvh px-4 py-6 max-w-lg mx-auto flex flex-col items-center justify-center"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <motion.div
        className="glass rounded-3xl p-6 w-full overflow-hidden"
        initial={{ y: 200, rotateX: 30, opacity: 0 }}
        animate={{ y: 0, rotateX: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* Badges */}
        <div className="flex gap-2 mb-4">
          <span className="text-xs px-3 py-1 rounded-full font-semibold" style={{ background: `${groupColor}22`, color: groupColor }}>
            {catMeta.icon} {catMeta.label}
          </span>
          <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-text-secondary">
            {diffMeta.label}
          </span>
        </div>

        {/* Word */}
        <motion.div
          className="text-center mb-6"
          initial={{ scale: 0.8 }} animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
        >
          <p className="text-xs text-text-muted uppercase tracking-widest mb-2">The answer was</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold" style={{ color: groupColor }}>
            {w.word}
          </h2>
          <div className="text-5xl mt-3">
            {w.illustrationKeyword === w.word.toLowerCase() ? '📖' : '🌟'}
          </div>
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-white/10 my-4" />

        {/* Fun Facts */}
        <div className="space-y-3 mb-4">
          <p className="font-display font-bold text-sm flex items-center gap-2">
            <span>✨</span> Fun Facts
          </p>
          {w.funFacts.map((fact, i) => (
            <motion.div
              key={i}
              className="flex gap-3 items-start"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.15 }}
            >
              <span className="text-xs mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center font-bold" style={{ background: `${groupColor}33`, color: groupColor }}>
                {i + 1}
              </span>
              <p className="text-sm text-text-secondary leading-relaxed">{fact}</p>
            </motion.div>
          ))}
        </div>

        {/* Did you know */}
        <motion.div
          className="glass-light rounded-2xl p-4 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <p className="font-display font-bold text-sm mb-2 flex items-center gap-2">
            <span>📚</span> Did you know?
          </p>
          <p className="text-sm text-text-secondary leading-relaxed">{w.educationalParagraph}</p>
        </motion.div>

        {/* Continue button */}
        <motion.button
          onClick={onContinue}
          className="w-full py-3.5 rounded-2xl font-display font-bold text-white mt-2"
          style={{ background: groupColor }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
          id="btn-to-scoreboard"
          aria-label="Continue to scoreboard"
        >
          See Scoreboard →
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
