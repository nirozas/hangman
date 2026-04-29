import { motion } from 'framer-motion';
import { FamilyGroup } from '../types';

interface Props {
  groups: FamilyGroup[];
  currentGroupIndex: number;
  onNextGroup: () => void;
  onEndGame: () => void;
}

export default function ScoreboardScreen({ groups, currentGroupIndex, onNextGroup, onEndGame }: Props) {
  const sorted = [...groups].sort((a, b) => b.totalScore - a.totalScore);
  const nextGroup = groups[(currentGroupIndex + 1) % groups.length];

  return (
    <motion.div
      className="flex-1 px-4 py-6 flex flex-col justify-center"
      initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
    >
      <h2 className="font-display text-2xl font-bold text-center mb-6">📊 Scoreboard</h2>

      <div className="space-y-3 mb-8">
        {sorted.map((g, i) => {
          const lastRound = g.roundHistory[g.roundHistory.length - 1];
          return (
            <motion.div
              key={g.id}
              layout
              className="glass rounded-2xl p-4 flex items-center gap-4"
              style={{ borderLeft: `4px solid ${g.colorTheme}` }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, type: 'spring', stiffness: 400, damping: 30 }}
            >
              {/* Rank */}
              <div className="w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-sm shrink-0"
                style={{
                  background: i === 0 ? '#f59e0b' : i === 1 ? '#94a3b8' : i === 2 ? '#cd7f32' : 'rgba(255,255,255,0.05)',
                  color: i < 3 ? '#000' : '#a0a0c0',
                }}>
                {i + 1}
              </div>

              {/* Icon + name */}
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className="text-2xl">{g.icon}</span>
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm truncate">{g.name}</p>
                  {lastRound && (
                    <p className="text-[10px] text-text-muted">
                      Last: {lastRound.status === 'won' ? `+${lastRound.pointsEarned}` : '0'} pts
                      ({lastRound.word})
                    </p>
                  )}
                </div>
              </div>

              {/* Score */}
              <motion.div
                className="text-right"
                key={g.totalScore}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-display font-bold text-lg" style={{ color: g.colorTheme }}>{g.totalScore}</p>
                <p className="text-[10px] text-text-muted">points</p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <button
          onClick={onNextGroup}
          className="w-full py-4 rounded-2xl font-display font-bold text-lg text-white transition-all shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${nextGroup.colorTheme}, ${nextGroup.colorTheme}cc)`,
            boxShadow: `0 8px 30px ${nextGroup.colorTheme}44`,
          }}
          id="btn-next-group"
          aria-label={`Next: ${nextGroup.name}'s turn`}
        >
          {nextGroup.icon} Next: {nextGroup.name}'s Turn →
        </button>

        <button
          onClick={onEndGame}
          className="w-full py-3 rounded-2xl font-display font-semibold glass hover:bg-white/10 transition"
          id="btn-end-game"
          aria-label="End game and see results"
        >
          🏆 End Game & See Results
        </button>
      </div>
    </motion.div>
  );
}
