import React, { useState, useEffect, useCallback } from 'react';
import { GameTab } from './pages/GameTab';
import { TasksTab } from './pages/TasksTab';
import { ShopTab } from './pages/ShopTab';
import { AdminTab } from './pages/AdminTab';
import { FriendsTab } from './pages/FriendsTab';
import { RoadmapTab } from './pages/RoadmapTab';
import { PuzzlesTab } from './pages/PuzzlesTab';
import { Navigation } from './components/Navigation';
import { INITIAL_CONFIG, INITIAL_TASKS, INITIAL_PUZZLE, TRANSLATIONS } from './constants';
import { GameState, TabView, Task } from './types';
import { playSuccessSound, toggleBackgroundMusic, playClickSound } from './utils/audio';

const API_URL = '/api.php'; // Ensure api.php is available at project root or proxied during dev
const USER_ID = "user_" + (localStorage.getItem('user_id') || Math.random().toString(36).substr(2, 9));
if(!localStorage.getItem('user_id')) localStorage.setItem('user_id', USER_ID.replace('user_', ''));

const App = () => {
  const [currentTab, setCurrentTab] = useState<TabView>('game');
  const [gameState, setGameState] = useState<GameState>({
        balance: 1000,
        energy: 1000,
        maxEnergy: 1000,
        energyRechargeRate: 1.5,
        tasks: INITIAL_TASKS,
        config: INITIAL_CONFIG,
        referralCount: 0,
        language: 'en',
        isMuted: false,
        currentPuzzle: INITIAL_PUZZLE,
        puzzlesSolved: 0
  });

  const t = TRANSLATIONS.en;

  // Helper to safely parse JSON responses
  const safeParseJson = async (res: Response) => {
    try {
      const text = await res.text();
      if (!text) return null;
      return JSON.parse(text);
    } catch (e) {
      console.warn('Failed to parse JSON response', e);
      return null;
    }
  };

  // Sync with Server on Load (graceful)
  useEffect(() => {
    const fetchData = async () => {
        try {
            const res = await fetch(`${API_URL}?action=sync`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_id: USER_ID, username: "Player" })
            });
            if (!res.ok) {
                console.warn('Sync request not ok', res.status);
                return;
            }
            const data = await safeParseJson(res);
            if (!data) return;
            if(data.status === 'synced') {
                setGameState(prev => ({
                    ...prev,
                    balance: parseInt(data.balance) || prev.balance,
                    energy: parseInt(data.energy) || prev.energy,
                    tasks: prev.tasks.map(t => ({
                        ...t,
                        isCompleted: Array.isArray(data.completed_tasks) && data.completed_tasks.includes(t.id)
                    }))
                }));
            }
        } catch(e) { console.error("Server sync error", e); }
    };
    fetchData();
  }, []);

  // Periodic Sync (Every 15 seconds) - best-effort, ignore errors
  useEffect(() => {
    const syncTimer = setInterval(async () => {
        try {
            await fetch(`${API_URL}?action=sync`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    user_id: USER_ID, 
                    balance: gameState.balance, 
                    energy: gameState.energy 
                })
            });
        } catch(e) { console.warn('Periodic sync failed', e); }
    }, 15000);
    return () => clearInterval(syncTimer);
  }, [gameState.balance, gameState.energy]);

  useEffect(() => {
    toggleBackgroundMusic(gameState.isMuted);
  }, [gameState.isMuted]);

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
    setGameState(prev => {
      if (prev.energy <= 0) return prev;
      playClickSound(prev.isMuted);
      if (navigator.vibrate) navigator.vibrate(10);
      return ({ ...prev, balance: prev.balance + 1, energy: prev.energy - 1 });
    });
  }, []);

  const completeTask = (taskId: string) => {
    setGameState(prev => {
      const taskIndex = prev.tasks.findIndex(t => t.id === taskId);
      if (taskIndex === -1 || prev.tasks[taskIndex].isCompleted) return prev;
      const newTasks = [...prev.tasks];
      newTasks[taskIndex] = { ...newTasks[taskIndex], isCompleted: true };
      playSuccessSound(prev.isMuted);
      return { ...prev, tasks: newTasks, balance: prev.balance + (newTasks[taskIndex].reward || 0) };
    });
  };

  return (
    <div className="app-root h-screen w-screen bg-black text-white">
      <Navigation currentTab={currentTab} onChange={setCurrentTab} />
      <div className="content p-4">
        {currentTab === 'game' && <GameTab gameState={gameState} onTap={handleTap} />}
        {currentTab === 'tasks' && <TasksTab tasks={gameState.tasks} onComplete={completeTask} />}
        {currentTab === 'shop' && <ShopTab />}
        {currentTab === 'admin' && <AdminTab />}
        {currentTab === 'friends' && <FriendsTab />}
        {currentTab === 'roadmap' && <RoadmapTab />}
        {currentTab === 'puzzles' && <PuzzlesTab />}
      </div>
    </div>
  );
};

export default App;
