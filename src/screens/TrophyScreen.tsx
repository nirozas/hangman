import { motion } from 'framer-motion';
import { FamilyGroup } from '../types';
import ConfettiEffect from '../components/ConfettiEffect';

interface Props {
  groups: FamilyGroup[];
  onPlayAgain: () => void;
  onHome: () => void;
}

export default function TrophyScreen({ groups, onPlayAgain, onHome }: Props) {
  const sorted = [...groups].sort((a, b) => b.totalScore - a.totalScore);
  const podium = sorted.slice(0, 3);
  const rest = sorted.slice(3);
  const trophies = ['🥇', '🥈', '🥉'];
  const podiumHeights = [140, 100, 70];

  return (
    <motion.div
      className="flex-1 px-4 py-8 flex flex-col items-center justify-center"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <ConfettiEffect active={true} />

      <motion.h1
        className="font-display text-3xl font-bold text-center mb-2 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent"
        initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      >
        🏆 Final Results
      </motion.h1>
      <p className="text-text-secondary text-sm mb-8">Great game, everyone!</p>

      {/* Podium */}
      <div className="flex items-end justify-center gap-3 mb-8 w-full max-w-xs">
        {[1, 0, 2].map(pi => {
          const g = podium[pi];
          if (!g) return <div key={pi} className="flex-1" />;
          const height = podiumHeights[pi];
          return (
            <motion.div
              key={g.id}
              className="flex-1 flex flex-col items-center"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + pi * 0.2, type: 'spring', stiffness: 300 }}
            >
              <motion.div
                className="text-3xl mb-1"
                animate={pi === 0 ? { scale: [1, 1.2, 1], rotate: [0, -5, 5, 0] } : {}}
                transition={{ duration: 1.5, repeat: pi === 0 ? Infinity : 0, repeatDelay: 2 }}
              >
                {g.icon}
              </motion.div>
              <p className="font-display font-bold text-xs text-center truncate max-w-full mb-1">{g.name}</p>
              <p className="text-2xl mb-2">{trophies[pi]}</p>
              <div
                className="w-full rounded-t-xl flex flex-col items-center justify-end pb-3"
                style={{
                  height,
                  background: `linear-gradient(180deg, ${g.colorTheme}44, ${g.colorTheme}22)`,
                  borderTop: `3px solid ${g.colorTheme}`,
                }}
              >
                <p className="font-display font-bold text-xl" style={{ color: g.colorTheme }}>{g.totalScore}</p>
                <p className="text-[10px] text-text-muted">points</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Rest of the groups */}
      {rest.length > 0 && (
        <div className="w-full space-y-2 mb-8">
          {rest.map((g, i) => (
            <motion.div
              key={g.id}
              className="glass rounded-xl p-3 flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
            >
              <span className="text-text-muted font-display font-bold text-sm w-6 text-center">{i + 4}</span>
              <span className="text-xl">{g.icon}</span>
              <p className="font-display font-semibold text-sm flex-1 truncate">{g.name}</p>
              <p className="font-display font-bold" style={{ color: g.colorTheme }}>{g.totalScore}</p>
            </motion.div>
          ))}
        </div>
      )}

      {/* Round history for winner */}
      {podium[0] && podium[0].roundHistory.length > 0 && (
        <motion.div
          className="w-full glass rounded-2xl p-4 mb-8"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        >
          <p className="font-display font-bold text-sm mb-3">🏆 {podium[0].name}'s Rounds</p>
          <div className="space-y-1.5">
            {podium[0].roundHistory.map((r, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span>{r.status === 'won' ? '✅' : '❌'}</span>
                <span className="flex-1 truncate text-text-secondary">{r.word}</span>
                <span className="font-semibold" style={{ color: r.status === 'won' ? '#10b981' : '#f43f5e' }}>
                  {r.status === 'won' ? `+${r.pointsEarned}` : '0'}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Actions */}
      <div className="flex flex-col gap-3 w-full mt-auto">
        <button
          onClick={onPlayAgain}
          className="w-full py-4 rounded-2xl font-display font-bold text-lg text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30"
          id="btn-play-again"
          aria-label="Play again"
        >
          🔄 Play Again
        </button>
        <button
          onClick={onHome}
          className="w-full py-3 rounded-2xl font-display font-semibold glass hover:bg-white/10 transition"
          aria-label="Back to home"
        >
          🏠 Back to Home
        </button>
      </div>
    </motion.div>
  );
}
