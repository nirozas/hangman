import { motion } from 'framer-motion';
import { Category, Difficulty, CATEGORY_META, DIFFICULTY_META, FamilyGroup } from '../types';

interface Props {
  group: FamilyGroup;
  selectedCategory: Category | null;
  selectedDifficulty: Difficulty | null;
  onSelectCategory: (c: Category) => void;
  onSelectDifficulty: (d: Difficulty) => void;
  onStart: () => void;
  onBack: () => void;
}

const allCategories: (Category)[] = [
  'animals','geography','science','movies','sports','food','history','music','mythology','space','nature','famous_people','inventions','random'
];

const difficultyEmojis: Record<Difficulty, string> = { easy: '😊', medium: '🤔', hard: '🔥' };

export default function GameConfigScreen({ group, selectedCategory, selectedDifficulty, onSelectCategory, onSelectDifficulty, onStart, onBack }: Props) {
  const canStart = selectedCategory && selectedDifficulty;

  return (
    <motion.div
      className="flex-1 px-4 py-6 flex flex-col"
      initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={onBack} className="w-10 h-10 rounded-xl glass flex items-center justify-center text-lg" aria-label="Go back">←</button>
        <div className="flex items-center gap-2 flex-1">
          <span className="text-2xl">{group.icon}</span>
          <div>
            <p className="font-display font-bold text-sm" style={{ color: group.colorTheme }}>{group.name}'s Turn</p>
            <p className="text-xs text-text-secondary">Choose category & difficulty</p>
          </div>
        </div>
      </div>

      {/* Category selection */}
      <h3 className="font-display font-bold text-lg mb-3">📚 Category</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 mb-8">
        {allCategories.map(cat => {
          const isRandom = cat === 'random';
          const meta = isRandom ? { label: 'Random', icon: '🎲', description: 'Surprise me!' } : CATEGORY_META[cat];
          const isSelected = selectedCategory === cat;
          return (
            <motion.button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className="relative rounded-xl p-3 text-left transition-all"
              style={{
                background: isSelected ? `${group.colorTheme}22` : 'rgba(255,255,255,0.04)',
                border: `2px solid ${isSelected ? group.colorTheme : 'rgba(255,255,255,0.06)'}`,
                boxShadow: isSelected ? `0 0 20px ${group.colorTheme}33` : 'none',
              }}
              whileTap={{ scale: 0.96 }}
              animate={isSelected ? { scale: [1, 1.03, 1] } : {}}
              aria-label={`Category: ${meta.label}`}
              aria-pressed={isSelected}
            >
              <span className="text-lg">{meta.icon}</span>
              <p className="font-display font-semibold text-sm mt-1">{meta.label}</p>
              <p className="text-[10px] text-text-muted leading-tight">{meta.description}</p>
            </motion.button>
          );
        })}
      </div>

      {/* Difficulty selection */}
      <h3 className="font-display font-bold text-lg mb-3">⚡ Difficulty</h3>
      <div className="flex flex-col gap-2 mb-8">
        {(['easy', 'medium', 'hard'] as Difficulty[]).map(diff => {
          const meta = DIFFICULTY_META[diff];
          const isSelected = selectedDifficulty === diff;
          return (
            <motion.button
              key={diff}
              onClick={() => onSelectDifficulty(diff)}
              className="rounded-xl p-4 text-left transition-all flex items-center gap-4"
              style={{
                background: isSelected ? `${group.colorTheme}22` : 'rgba(255,255,255,0.04)',
                border: `2px solid ${isSelected ? group.colorTheme : 'rgba(255,255,255,0.06)'}`,
                boxShadow: isSelected ? `0 0 20px ${group.colorTheme}33` : 'none',
              }}
              whileTap={{ scale: 0.97 }}
              animate={isSelected ? { scale: [1, 1.02, 1] } : {}}
              aria-label={`Difficulty: ${meta.label}`}
              aria-pressed={isSelected}
            >
              <span className="text-3xl">{difficultyEmojis[diff]}</span>
              <div className="flex-1">
                <p className="font-display font-bold">{meta.label}</p>
                <p className="text-xs text-text-secondary">{meta.description}</p>
              </div>
              <div className="text-right">
                <p className="font-display font-bold text-sm" style={{ color: group.colorTheme }}>{meta.basePoints} pts</p>
                <p className="text-[10px] text-text-muted">Max {meta.maxWrong} wrong</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Start button */}
      <motion.button
        onClick={onStart}
        disabled={!canStart}
        className="w-full py-4 rounded-2xl font-display font-bold text-lg text-white transition-all shadow-lg disabled:opacity-30 disabled:cursor-not-allowed"
        style={{
          background: canStart ? `linear-gradient(135deg, ${group.colorTheme}, ${group.colorTheme}cc)` : 'rgba(255,255,255,0.1)',
          boxShadow: canStart ? `0 8px 30px ${group.colorTheme}44` : 'none',
        }}
        whileTap={canStart ? { scale: 0.97 } : undefined}
        id="btn-start-round"
        aria-label="Start round"
      >
        {canStart ? '🎮  Start Round' : 'Select category & difficulty'}
      </motion.button>
    </motion.div>
  );
}
