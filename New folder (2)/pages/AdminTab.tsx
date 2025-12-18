
import React, { useState } from 'react';
import { GameState, Task } from '../types';
import { Plus, Trash2, Layout, Lock, Settings, Rocket, PlusCircle } from 'lucide-react';

interface AdminTabProps {
  gameState: GameState;
  updateConfig: (key: string, value: string) => void;
  addTask: (task: Omit<Task, 'id' | 'isCompleted'>) => void;
  removeTask: (id: string) => void;
  t: any;
}

export const AdminTab: React.FC<AdminTabProps> = ({ gameState, updateConfig, addTask, removeTask, t }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeSection, setActiveSection] = useState<'general' | 'tasks'>('general');
  
  // Local state for new task form
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskReward, setNewTaskReward] = useState('1000');
  const [newTaskUrl, setNewTaskUrl] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') setIsAuthenticated(true);
    else alert("Incorrect PIN");
  };

  const handleAddTask = () => {
      if (!newTaskTitle || !newTaskUrl) return;
      addTask({
          title: newTaskTitle,
          reward: parseInt(newTaskReward),
          url: newTaskUrl
      });
      setNewTaskTitle('');
      setNewTaskUrl('');
      alert("Task Added Successfully!");
  };

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6 bg-lazy-dark">
        <div className="bg-lazy-card p-10 rounded-[2.5rem] border border-white/10 w-full max-w-sm text-center shadow-2xl">
            <div className="w-20 h-20 bg-lazy-gold/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-lazy-gold/20">
                <Lock className="text-lazy-gold" size={40} />
            </div>
            <h2 className="text-2xl font-black text-white mb-2">{t.adminZone}</h2>
            <p className="text-gray-500 text-sm mb-8">{t.adminDesc}</p>
            <form onSubmit={handleLogin} className="space-y-4">
                <input 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    placeholder={t.password} 
                    className="w-full bg-black/50 border border-white/10 rounded-2xl py-4 px-6 text-white text-center outline-none focus:border-lazy-gold transition-all font-mono text-xl" 
                />
                <button type="submit" className="w-full bg-lazy-gold text-black font-black py-4 rounded-2xl shadow-xl shadow-lazy-gold/10 active:scale-95 transition-all">
                    {t.login}
                </button>
            </form>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 pt-8 pb-40 h-full overflow-y-auto custom-scrollbar bg-lazy-dark">
      <div className="flex items-center justify-between mb-8">
        <div>
            <h2 className="text-3xl font-black text-white">{t.admin}</h2>
            <p className="text-lazy-green text-[10px] font-black uppercase tracking-widest mt-1">Authorized Access</p>
        </div>
        <button onClick={() => setIsAuthenticated(false)} className="text-red-400 text-xs font-bold px-4 py-2 bg-red-400/10 rounded-xl border border-red-400/20">Logout</button>
      </div>

      <div className="flex gap-3 mb-8 bg-black/40 p-1.5 rounded-2xl border border-white/5">
        <button onClick={() => setActiveSection('general')} className={`flex-1 py-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${activeSection === 'general' ? 'bg-lazy-gold text-black shadow-lg' : 'text-gray-500'}`}>
            <Settings size={16} /> {t.appData}
        </button>
        <button onClick={() => setActiveSection('tasks')} className={`flex-1 py-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${activeSection === 'tasks' ? 'bg-lazy-gold text-black shadow-lg' : 'text-gray-500'}`}>
            <PlusCircle size={16} /> {t.tasks}
        </button>
      </div>

      {activeSection === 'general' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <div className="bg-lazy-card p-6 rounded-3xl border border-white/10 shadow-xl">
                  <h3 className="font-black text-white text-lg mb-6 flex items-center gap-3">
                      <Layout size={20} className="text-lazy-gold" /> Global Settings
                  </h3>
                  <div className="space-y-5">
                      <div>
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block">Application Title</label>
                          <input type="text" value={gameState.config.appName} onChange={(e) => updateConfig('appName', e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white focus:border-lazy-gold outline-none" />
                      </div>
                      <div>
                          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block">Token Symbol (e.g. $LAZY)</label>
                          <input type="text" value={gameState.config.coinName} onChange={(e) => updateConfig('coinName', e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white focus:border-lazy-gold outline-none" />
                      </div>
                  </div>
              </div>
          </div>
      )}

      {activeSection === 'tasks' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="bg-lazy-card p-6 rounded-3xl border border-white/10 shadow-xl">
                  <h3 className="font-black text-white text-lg mb-6 flex items-center gap-3">
                      <PlusCircle size={20} className="text-lazy-gold" /> {t.addNewTask}
                  </h3>
                  <div className="space-y-4">
                      <input type="text" value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} placeholder="Task Title (e.g. Follow us)" className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-lazy-gold" />
                      <input type="number" value={newTaskReward} onChange={(e) => setNewTaskReward(e.target.value)} placeholder="Reward Amount" className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-lazy-gold" />
                      <input type="text" value={newTaskUrl} onChange={(e) => setNewTaskUrl(e.target.value)} placeholder="URL (https://...)" className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-lazy-gold" />
                      <button onClick={handleAddTask} className="w-full bg-lazy-green text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all">
                          <Plus size={20} /> Create Task
                      </button>
                  </div>
              </div>

              <div className="space-y-3">
                  <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest px-2">Active Tasks ({gameState.tasks.length})</h3>
                  {gameState.tasks.map(task => (
                      <div key={task.id} className="bg-white/5 border border-white/5 p-4 rounded-2xl flex items-center justify-between">
                          <div className="flex-1">
                              <p className="font-black text-white text-sm">{task.title}</p>
                              <p className="text-lazy-gold text-[10px] font-bold">+{task.reward.toLocaleString()} {gameState.config.coinName}</p>
                          </div>
                          <button onClick={() => removeTask(task.id)} className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all">
                              <Trash2 size={18} />
                          </button>
                      </div>
                  ))}
              </div>
          </div>
      )}
    </div>
  );
};
