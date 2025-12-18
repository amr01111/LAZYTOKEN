
import React from 'react';
import { Home, ClipboardList, ShoppingCart, Users, Map, Lightbulb } from 'lucide-react';
import { TabView } from '../types';

interface NavigationProps {
  currentTab: TabView;
  setTab: (tab: TabView) => void;
  pendingTasksCount: number;
  t: any;
}

export const Navigation: React.FC<NavigationProps> = ({ currentTab, setTab, pendingTasksCount, t }) => {
  const navItems: { id: TabView; label: string; icon: React.ReactNode }[] = [
    { id: 'game', label: t.game, icon: <Home size={22} /> },
    { id: 'tasks', label: t.tasks, icon: <ClipboardList size={22} /> },
    { id: 'puzzles', label: t.puzzles, icon: <Lightbulb size={22} /> },
    { id: 'roadmap', label: t.roadmap, icon: <Map size={22} /> },
    { id: 'friends', label: t.friends, icon: <Users size={22} /> },
    { id: 'shop', label: t.shop, icon: <ShoppingCart size={22} /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-lazy-dark/80 backdrop-blur-2xl border-t border-white/5 pb-8 pt-4 px-4 z-50">
      <div className="flex justify-between items-center max-w-lg mx-auto gap-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`flex flex-col items-center gap-1.5 transition-all duration-300 relative flex-1 py-1 rounded-2xl ${
              currentTab === item.id 
                ? 'text-lazy-green scale-110' 
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {item.id === 'tasks' && pendingTasksCount > 0 && (
                <span className="absolute -top-1 right-1/4 w-4 h-4 bg-lazy-gold text-black text-[9px] font-black flex items-center justify-center rounded-full border border-black animate-bounce">
                    {pendingTasksCount}
                </span>
            )}
            
            <div className={`${currentTab === item.id ? 'drop-shadow-[0_0_8px_rgba(0,255,157,0.5)]' : ''}`}>
               {item.icon}
            </div>
            <span className="text-[9px] font-black uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
