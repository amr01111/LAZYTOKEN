
import React from 'react';
import { CheckCircle, ExternalLink, Gift, ClipboardCheck } from 'lucide-react';
import { GameState } from '../types';

interface TasksTabProps {
  gameState: GameState;
  completeTask: (taskId: string) => void;
  t: any;
}

export const TasksTab: React.FC<TasksTabProps> = ({ gameState, completeTask, t }) => {
  const handleTaskClick = (task: any) => {
    if (task.isCompleted) return;
    window.open(task.url, '_blank');
    setTimeout(() => completeTask(task.id), 2000);
  };

  return (
    <div className="px-4 pt-6 pb-36 h-full overflow-y-auto custom-scrollbar relative bg-gradient-to-b from-[#06241a] via-[#1a1a1a] to-black">
      
      {/* Background Focused Sloth */}
      <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1568526381923-caf3fd520382?q=80&w=2069&auto=format&fit=crop" className="w-full h-full object-cover" alt="Task Sloth" />
      </div>

      <div className="text-center mb-10 z-10 relative">
        <div className="w-24 h-24 bg-lazy-green/20 rounded-3xl flex items-center justify-center mx-auto mb-6 border-2 border-lazy-green/50 shadow-[0_0_30px_rgba(0,255,157,0.2)]">
            <ClipboardCheck size={48} className="text-lazy-green" />
        </div>
        <h2 className="text-3xl font-black mb-2 text-white tracking-wide">{t.airdropTasks}</h2>
        <p className="text-gray-400 text-sm font-medium">{t.completeTasksDesc}</p>
      </div>

      <div className="space-y-5 max-w-md mx-auto z-10 relative">
        {gameState.tasks.map((task) => (
          <div 
            key={task.id} 
            className={`bg-white/5 backdrop-blur-md rounded-3xl p-5 border-2 transition-all ${task.isCompleted ? 'border-lazy-green/20 opacity-60' : 'border-white/5 hover:border-lazy-gold/50 cursor-pointer active:scale-[0.98]'}`}
            onClick={() => handleTaskClick(task)}
          >
            <div className="flex justify-between items-center">
              <div className="flex-1 text-right rtl:text-right ltr:text-left">
                <h3 className="font-black text-white text-lg mb-1">{task.title}</h3>
                <div className="flex items-center gap-1.5 justify-end rtl:justify-end ltr:justify-start">
                    <div className="w-2 h-2 rounded-full bg-lazy-gold animate-pulse"></div>
                    <span className="text-lazy-gold font-mono font-black text-lg">+{task.reward.toLocaleString()}</span>
                </div>
              </div>
              <div className="ml-4 rtl:mr-4 rtl:ml-0">
                {task.isCompleted ? (
                    <div className="bg-lazy-green/20 p-2 rounded-2xl">
                        <CheckCircle className="text-lazy-green" size={32} />
                    </div>
                ) : (
                    <div className="bg-white/10 p-3 rounded-2xl group-hover:bg-lazy-gold group-hover:text-black transition-colors">
                        <ExternalLink size={24} className="text-white group-hover:text-black" />
                    </div>
                )}
              </div>
            </div>
            {!task.isCompleted && <div className="mt-3 text-[10px] text-gray-500 font-black uppercase tracking-tighter text-right rtl:text-left ltr:text-right opacity-60">{t.tapToVerify}</div>}
          </div>
        ))}
        {gameState.tasks.length === 0 && (
            <div className="text-center py-20 text-gray-600 bg-white/5 rounded-3xl border-2 border-dashed border-white/5">
                <p className="font-bold">{t.noTasks}</p>
            </div>
        )}
      </div>
    </div>
  );
};
