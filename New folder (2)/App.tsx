
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameTab } from './pages/GameTab';
import { TasksTab } from './pages/TasksTab';
import { ShopTab } from './pages/ShopTab';
import { AdminTab } from './pages/AdminTab';
import { FriendsTab } from './pages/FriendsTab';
import { RoadmapTab } from './pages/RoadmapTab';
import { PuzzlesTab } from './pages/PuzzlesTab';
import { Navigation } from './components/Navigation';
import { INITIAL_CONFIG, INITIAL_TASKS, INITIAL_PUZZLE, TRANSLATIONS } from './constants';
import { GameState, TabView, Task, NFTItem } from './types';
import { playSuccessSound, toggleBackgroundMusic, playClickSound } from './utils/audio';

const STORAGE_KEY = 'lazyTokenGameState_v1';

const App = () => {
  const [currentTab, setCurrentTab] = useState<TabView>('game');
  
  const [gameState, setGameState] = useState<GameState>(() => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            return {
                ...parsed,
                language: 'en', 
                config: parsed.config || INITIAL_CONFIG,
                tasks: parsed.tasks || INITIAL_TASKS,
                currentPuzzle: parsed.currentPuzzle || INITIAL_PUZZLE,
            };
        }
    } catch (e) { console.error("Storage error:", e); }
    
    return {
        balance: 1000,
        energy: 1000,
        maxEnergy: 1000,
        energyRechargeRate: 1.5, // Faster refill for better UX
        tasks: INITIAL_TASKS,
        config: INITIAL_CONFIG,
        referralCount: 0,
        language: 'en',
        isMuted: false,
        currentPuzzle: INITIAL_PUZZLE,
        puzzlesSolved: 0
    };
  });

  const t = TRANSLATIONS.en;

  // Persistence
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  // Audio Control
  useEffect(() => {
    toggleBackgroundMusic(gameState.isMuted);
  }, [gameState.isMuted]);

  // Energy Recharge Loop
  useEffect(() => {
    const timer = setInterval(() => {
      setGameState(prev => {
        if (prev.energy < prev.maxEnergy) {
          return { ...prev, energy: Math.min(prev.energy + prev.energyRechargeRate, prev.maxEnergy) };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleTap = useCallback(() => {
    if (gameState.energy > 0) {
      setGameState(prev => ({
        ...prev,
        balance: prev.balance + 1,
        energy: prev.energy - 1
      }));
      playClickSound(gameState.isMuted);
      if (navigator.vibrate) navigator.vibrate(10);
    }
  }, [gameState.energy, gameState.isMuted]);

  const completeTask = (taskId: string) => {
    setGameState(prev => {
      const taskIndex = prev.tasks.findIndex(t => t.id === taskId);
      if (taskIndex === -1 || prev.tasks[taskIndex].isCompleted) return prev;
      const newTasks = [...prev.tasks];
      newTasks[taskIndex] = { ...newTasks[taskIndex], isCompleted: true };
      playSuccessSound(gameState.isMuted);
      return { 
        ...prev, 
        balance: prev.balance + prev.tasks[taskIndex].reward, 
        tasks: newTasks 
      };
    });
  };

  const buyPack = (tokenAmount: number) => {
    playSuccessSound(gameState.isMuted);
    setGameState(prev => ({ ...prev, balance: prev.balance + tokenAmount }));
  };

  const updateConfig = (key: string, value: string) => {
      setGameState(prev => ({ ...prev, config: { ...prev.config, [key]: value } }));
  };

  const addTask = (task: Omit<Task, 'id' | 'isCompleted'>) => {
      const newTask: Task = { ...task, id: Date.now().toString(), isCompleted: false };
      setGameState(prev => ({ ...prev, tasks: [...prev.tasks, newTask] }));
  };

  const removeTask = (id: string) => {
      setGameState(prev => ({ ...prev, tasks: prev.tasks.filter(tk => tk.id !== id) }));
  };

  const toggleMute = () => {
    setGameState(prev => ({ ...prev, isMuted: !prev.isMuted }));
  };

  const pendingTasksCount = gameState.tasks.filter(t => !t.isCompleted).length;

  return (
    <div className="bg-black h-[100dvh] text-white font-sans overflow-hidden flex flex-col antialiased">
      <main className="flex-1 overflow-hidden relative">
        {currentTab === 'game' && (
            <GameTab 
                gameState={gameState} 
                handleTap={handleTap} 
                toggleMute={toggleMute}
                goToAdmin={() => setCurrentTab('admin')}
                goToShop={() => setCurrentTab('shop')}
            />
        )}
        {currentTab === 'tasks' && <TasksTab gameState={gameState} completeTask={completeTask} t={t} />}
        {currentTab === 'puzzles' && <PuzzlesTab gameState={gameState} solvePuzzle={async () => true} t={t} />}
        {currentTab === 'roadmap' && <RoadmapTab t={t} />}
        {currentTab === 'friends' && <FriendsTab gameState={gameState} t={t} />}
        {currentTab === 'shop' && <ShopTab gameState={gameState} buyPack={buyPack} buyNFT={() => {}} t={t} />}
        {currentTab === 'admin' && (
            <AdminTab 
                gameState={gameState} 
                updateConfig={updateConfig} 
                addTask={addTask} 
                removeTask={removeTask} 
                t={t} 
            />
        )}
      </main>

      <Navigation 
        currentTab={currentTab} 
        setTab={setCurrentTab} 
        pendingTasksCount={pendingTasksCount}
        t={t}
      />
    </div>
  );
};

export default App;
