import { AnimatePresence } from 'framer-motion';
import { useGameStore } from './hooks/useGameStore';
import HomeScreen from './screens/HomeScreen';
import GroupSetupScreen from './screens/GroupSetupScreen';
import GameConfigScreen from './screens/GameConfigScreen';
import ActiveGameScreen from './screens/ActiveGameScreen';
import WordRevealCard from './screens/WordRevealCard';
import ScoreboardScreen from './screens/ScoreboardScreen';
import TrophyScreen from './screens/TrophyScreen';

export default function App() {
  const store = useGameStore();
  const { session } = store;
  const currentGroup = session.groups[session.currentGroupIndex] || null;

  const renderScreen = () => {
    switch (session.status) {
      case 'home':
        return (
          <HomeScreen
            key="home"
            onPlay={store.startGame}
            onSetup={() => store.setStatus('setup')}
            groupCount={session.groups.length}
            soundEnabled={store.soundEnabled}
            onToggleSound={() => store.setSoundEnabled(!store.soundEnabled)}
          />
        );

      case 'setup':
        return (
          <GroupSetupScreen
            key="setup"
            groups={session.groups}
            onAdd={store.addGroup}
            onUpdate={store.updateGroup}
            onRemove={store.removeGroup}
            onBack={() => store.setStatus('home')}
          />
        );

      case 'config':
        if (!currentGroup) return null;
        return (
          <GameConfigScreen
            key="config"
            group={currentGroup}
            selectedCategory={session.selectedCategory}
            selectedDifficulty={session.selectedDifficulty}
            onSelectCategory={store.setCategory}
            onSelectDifficulty={store.setDifficulty}
            onStart={store.startRound}
            onBack={() => store.setStatus('home')}
          />
        );

      case 'playing':
        if (!session.currentRound || !currentGroup) return null;
        return (
          <ActiveGameScreen
            key="playing"
            round={session.currentRound}
            group={currentGroup}
            onGuess={store.guessLetter}
            onHint={store.useHint}
            onRevealLetter={store.revealLetter}
            onToggleUsedLetters={store.toggleUsedLetterHint}
            onProceed={store.proceedToReveal}
          />
        );

      case 'reveal':
        if (!session.currentRound || !currentGroup) return null;
        return (
          <WordRevealCard
            key="reveal"
            round={session.currentRound}
            groupColor={currentGroup.colorTheme}
            onContinue={store.proceedToScoreboard}
          />
        );

      case 'scoreboard':
        return (
          <ScoreboardScreen
            key="scoreboard"
            groups={session.groups}
            currentGroupIndex={session.currentGroupIndex}
            onNextGroup={store.nextGroup}
            onEndGame={store.endGame}
          />
        );

      case 'ended':
        return (
          <TrophyScreen
            key="ended"
            groups={session.groups}
            onPlayAgain={store.resetGame}
            onHome={() => store.setStatus('home')}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-dvh w-full flex items-center justify-center bg-[#050510] relative overflow-hidden selection:bg-indigo-500/30">
      {/* Dynamic background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-500/10 blur-[140px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-rose-500/10 blur-[140px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="w-full sm:w-[90vw] max-w-lg sm:max-w-2xl h-dvh sm:h-[min(90vh,960px)] flex flex-col relative z-10 sm:glass sm:rounded-[48px] sm:shadow-[0_0_100px_rgba(0,0,0,0.6)] sm:border-white/10 overflow-hidden transition-all duration-500">
        <AnimatePresence mode="wait">
          <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden no-scrollbar">
            {renderScreen()}
          </div>
        </AnimatePresence>
      </div>
    </div>
  );
}
