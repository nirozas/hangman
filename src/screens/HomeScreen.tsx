import { motion } from 'framer-motion';

interface Props {
  onPlay: () => void;
  onSetup: () => void;
  groupCount: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export default function HomeScreen({ onPlay, onSetup, groupCount, soundEnabled, onToggleSound }: Props) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-4 py-8 gap-8 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Sound Toggle */}
      <div className="absolute top-6 right-6 z-10">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onToggleSound}
          className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-xl hover:bg-white/10 transition-all"
          aria-label={soundEnabled ? "Mute sound" : "Unmute sound"}
        >
          {soundEnabled ? '🔊' : '🔈'}
        </motion.button>
      </div>

      {/* Floating mascot */}
      <motion.div
        className="text-7xl sm:text-8xl animate-float"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        🎯
      </motion.div>

      {/* Title */}
      <motion.div className="text-center" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
        <h1 className="font-display text-4xl sm:text-6xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Family Hangman
        </h1>
        <p className="mt-3 text-text-secondary text-base sm:text-lg font-medium">
          Guess. Learn. Play Together.
        </p>
      </motion.div>

      {/* Buttons */}
      <motion.div className="flex flex-col gap-3 w-full max-w-xs" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
        <button
          id="btn-start-game"
          onClick={onPlay}
          disabled={groupCount === 0}
          className="w-full py-4 rounded-2xl font-display font-bold text-lg text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/30 disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Start game"
        >
          {groupCount === 0 ? 'Add Groups First' : `▶  Start Game (${groupCount} group${groupCount !== 1 ? 's' : ''})`}
        </button>

        <button
          id="btn-setup-groups"
          onClick={onSetup}
          className="w-full py-4 rounded-2xl font-display font-semibold text-base glass hover:bg-white/10 transition-all"
          aria-label="Set up family groups"
        >
          👨‍👩‍👧‍👦  Set Up Groups
        </button>
      </motion.div>

      {/* Decorative bg circles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-600/5 rounded-full blur-3xl" />
      </div>
    </motion.div>
  );
}
