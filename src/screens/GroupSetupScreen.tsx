import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FamilyGroup, GROUP_ICONS } from '../types';

interface Props {
  groups: FamilyGroup[];
  onAdd: (name: string, icon: string) => void;
  onUpdate: (id: string, updates: Partial<Pick<FamilyGroup, 'name' | 'icon'>>) => void;
  onRemove: (id: string) => void;
  onBack: () => void;
}

export default function GroupSetupScreen({ groups, onAdd, onUpdate, onRemove, onBack }: Props) {
  const [newName, setNewName] = useState('');
  const [newIcon, setNewIcon] = useState('🦁');
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editIcon, setEditIcon] = useState('');
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [iconPickerTarget, setIconPickerTarget] = useState<'new' | string>('new');

  const handleAdd = () => {
    if (!newName.trim() || groups.length >= 8) return;
    onAdd(newName.trim(), newIcon);
    setNewName('');
    setNewIcon(GROUP_ICONS[(groups.length + 1) % GROUP_ICONS.length]);
  };

  const startEdit = (g: FamilyGroup) => {
    setEditId(g.id); setEditName(g.name); setEditIcon(g.icon);
  };

  const saveEdit = () => {
    if (editId && editName.trim()) {
      onUpdate(editId, { name: editName.trim(), icon: editIcon });
    }
    setEditId(null);
  };

  const openIconPicker = (target: 'new' | string) => {
    setIconPickerTarget(target); setShowIconPicker(true);
  };

  const pickIcon = (icon: string) => {
    if (iconPickerTarget === 'new') setNewIcon(icon);
    else { setEditIcon(icon); }
    setShowIconPicker(false);
  };

  return (
    <motion.div
      className="flex-1 px-4 py-6 flex flex-col"
      initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <button onClick={onBack} className="w-10 h-10 rounded-xl glass flex items-center justify-center text-lg" aria-label="Go back">←</button>
        <h2 className="font-display text-2xl font-bold flex-1">Family Groups</h2>
        <span className="text-text-secondary text-sm">{groups.length}/8</span>
      </div>

      {/* Add new group */}
      <motion.div className="glass rounded-2xl p-4 mb-6" layout>
        <p className="text-sm text-text-secondary mb-3 font-medium">Add a new group</p>
        <div className="flex gap-2 items-center">
          <button
            onClick={() => openIconPicker('new')}
            className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl shrink-0 hover:bg-white/10 transition"
            aria-label="Pick group icon"
          >
            {newIcon}
          </button>
          <input
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="Group name..."
            maxLength={20}
            className="flex-1 bg-white/5 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 ring-indigo-500 placeholder:text-text-muted"
            aria-label="Group name"
          />
          <button
            onClick={handleAdd}
            disabled={!newName.trim() || groups.length >= 8}
            className="px-4 py-3 rounded-xl bg-indigo-500 text-white font-semibold text-sm hover:bg-indigo-400 transition disabled:opacity-40"
            aria-label="Add group"
          >
            Add
          </button>
        </div>
      </motion.div>

      {/* Group list */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {groups.map((g, i) => (
            <motion.div
              key={g.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, x: -100 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="glass rounded-2xl p-4"
              style={{ borderLeft: `4px solid ${g.colorTheme}` }}
            >
              {editId === g.id ? (
                <div className="flex gap-2 items-center">
                  <button
                    onClick={() => openIconPicker(g.id)}
                    className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl shrink-0"
                    aria-label="Change icon"
                  >
                    {editIcon}
                  </button>
                  <input
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && saveEdit()}
                    maxLength={20}
                    className="flex-1 bg-white/5 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 ring-indigo-500"
                    autoFocus
                    aria-label="Edit group name"
                  />
                  <button onClick={saveEdit} className="px-3 py-3 rounded-xl bg-emerald-500 text-white text-sm font-semibold" aria-label="Save">✓</button>
                  <button onClick={() => setEditId(null)} className="px-3 py-3 rounded-xl bg-white/10 text-sm" aria-label="Cancel">✕</button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: `${g.colorTheme}22` }}>
                    {g.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-semibold truncate">{g.name}</p>
                    <p className="text-xs text-text-secondary">Group {i + 1}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button onClick={() => startEdit(g)} className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-sm hover:bg-white/10" aria-label={`Edit ${g.name}`}>✏️</button>
                    <button onClick={() => onRemove(g.id)} className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-sm hover:bg-rose-500/20" aria-label={`Remove ${g.name}`}>🗑️</button>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {groups.length === 0 && (
        <motion.p className="text-center text-text-muted mt-12 text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          No groups yet. Add your first family group above! 👆
        </motion.p>
      )}

      {/* Icon picker modal */}
      <AnimatePresence>
        {showIconPicker && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/60" onClick={() => setShowIconPicker(false)} />
            <motion.div
              className="relative glass rounded-3xl p-6 w-full max-w-sm max-h-[60vh] overflow-y-auto"
              initial={{ y: 100, scale: 0.9 }} animate={{ y: 0, scale: 1 }} exit={{ y: 100, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            >
              <h3 className="font-display font-bold text-lg mb-4">Pick an Icon</h3>
              <div className="grid grid-cols-8 gap-2">
                {GROUP_ICONS.map(icon => (
                  <motion.button
                    key={icon}
                    onClick={() => pickIcon(icon)}
                    className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-xl hover:bg-white/15 transition"
                    whileTap={{ scale: 0.85 }}
                    aria-label={`Select ${icon}`}
                  >
                    {icon}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
