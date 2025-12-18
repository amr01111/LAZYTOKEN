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

const API_URL = '/api.php'; // تأكد من رفع ملف api.php في نفس المجلد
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

  // Sync with Server on Load
  useEffect(() => {
    const fetchData = async () => {
        try {
            const res = await fetch(`${API_URL}?action=sync`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_id: USER_ID, username: "Player" })
            });
            const data = await res.json();
            if(data.status === 'synced') {
                setGameState(prev => ({
                    ...prev,
                    balance: parseInt(data.balance),
                    energy: parseInt(data.energy),
                    tasks: prev.tasks.map(t => ({
                        ...t,
                        isCompleted: data.completed_tasks.includes(t.id)
                    }))
                }));
            }
        } catch(e) { console.error("Server sync error", e); }
    };
    fetchData();
  }, []);

  // Periodic Sync (Every 15 seconds)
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
        } catch(e) {}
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

  const completeTask = async (taskId: string) => {
    const task = gameState.tasks.find(t => t.id === taskId);
    if (!task || task.isCompleted) return;

    try {
        await fetch(`${API_URL}?action=complete_task`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: USER_ID, task_id: taskId, reward: task.reward })
        });
        
        setGameState(prev => ({
            ...prev,
            balance: prev.balance + task.reward,
            tasks: prev.tasks.map(t => t.id === taskId ? { ...t, isCompleted: true } : t)
        }));
        playSuccessSound(gameState.isMuted);
    } catch(e) { alert("Error completing task"); }
  };

  const pendingTasksCount = gameState.tasks.filter(t => !t.isCompleted).length;

  return (
    <div className="bg-black h-[100dvh] text-white font-sans overflow-hidden flex flex-col antialiased">
      <main className="flex-1 overflow-hidden relative">
        {currentTab === 'game' && (
            <GameTab 
                gameState={gameState} 
                handleTap={handleTap} 
                toggleMute={() => setGameState(p => ({...p, isMuted: !p.isMuted}))}
                goToAdmin={() => setCurrentTab('admin')}
                goToShop={() => setCurrentTab('shop')}
            />
        )}
        {currentTab === 'tasks' && <TasksTab gameState={gameState} completeTask={completeTask} t={t} />}
        {currentTab === 'puzzles' && <PuzzlesTab gameState={gameState} solvePuzzle={async () => true} t={t} />}
        {currentTab === 'roadmap' && <RoadmapTab t={t} />}
        {currentTab === 'friends' && <FriendsTab gameState={gameState} t={t} />}
        {currentTab === 'shop' && <ShopTab gameState={gameState} buyPack={()=>{}} buyNFT={() => {}} t={t} />}
        {currentTab === 'admin' && (
            <AdminTab 
                gameState={gameState} 
                updateConfig={()=>{}} 
                addTask={()=>{}} 
                removeTask={()=>{}} 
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