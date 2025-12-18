
import React, { useState, useEffect, useRef } from 'react';
import { Zap, Volume2, VolumeX } from 'lucide-react';
import { GameState } from '../types';

interface GameTabProps {
  gameState: GameState;
  handleTap: () => void;
  toggleMute: () => void;
  goToAdmin: () => void;
  goToShop: () => void;
}

interface FloatingText {
  id: number;
  x: number;
  y: number;
  value: string;
}

export const GameTab: React.FC<GameTabProps> = ({ 
  gameState, 
  handleTap, 
  toggleMute
}) => {
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const clickerRef = useRef<HTMLDivElement>(null);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (floatingTexts.length > 0) setFloatingTexts((prev) => prev.slice(1));
    }, 600);
    return () => clearTimeout(timeout);
  }, [floatingTexts]);

  const onUserTap = (e: React.MouseEvent | React.TouchEvent) => {
    if (gameState.energy <= 0) return;
    
    // Prevent default to stop scrolling/zooming on mobile
    if (e.cancelable) e.preventDefault();

    handleTap();
    setIsPressed(true);

    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }
    
    // 3D Tilt Effect
    if (clickerRef.current) {
        const rect = clickerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const rotateX = ((clientY - centerY) / (rect.height / 2)) * -20;
        const rotateY = ((clientX - centerX) / (rect.width / 2)) * 20;
        clickerRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(0.94)`;
        setTimeout(() => {
            if (clickerRef.current) {
                clickerRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
                setIsPressed(false);
            }
        }, 100);
    }
    
    setFloatingTexts((prev) => [...prev, { id: Date.now(), x: clientX, y: clientY, value: '+1' }]);
  };

  const energyPercentage = (gameState.energy / gameState.maxEnergy) * 100;

  return (
    <div className="flex flex-col h-full relative overflow-hidden bg-lazy-dark select-none touch-none">
      
      {/* High-Performance Visual Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[150%] h-[60%] bg-lazy-green/5 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,157,0.08),transparent_70%)]"></div>
          {/* Scanline Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_4px,3px_100%] pointer-events-none opacity-20"></div>
      </div>

      {/* Top Controls - Mute Only */}
      <div className="flex justify-end p-5 z-30">
          <button 
            onClick={toggleMute}
            className="bg-white/5 p-3 rounded-2xl border border-white/10 backdrop-blur-md active:scale-90 transition-transform shadow-lg"
          >
            {gameState.isMuted ? <VolumeX size={22} className="text-red-400" /> : <Volume2 size={22} className="text-lazy-green" />}
          </button>
      </div>

      {/* Token Header - High Contrast */}
      <div className="w-full text-center z-20 pt-2 mb-4">
        <h1 className="font-display text-7xl font-black text-white tracking-tighter italic drop-shadow-[0_0_15px_rgba(0,255,157,0.3)]">
          LAZY
        </h1>
        
        <div className="flex flex-col items-center mt-6">
          <div className="flex items-center gap-3 px-8 py-3 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl">
            <div className="w-8 h-8 rounded-full border-2 border-lazy-gold overflow-hidden animate-spin-slow">
                <img src={gameState.config.logoUrl} className="w-full h-full object-cover" alt="icon" />
            </div>
            <span className="text-4xl font-black text-white font-display">
              {gameState.balance.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-3 opacity-50">
             <div className="w-2 h-2 rounded-full bg-lazy-green animate-pulse"></div>
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-lazy-green">Mining Active</span>
          </div>
        </div>
      </div>

      {/* THE CLICKER - Perfectly Centered and Large */}
      <div className="flex-1 flex flex-col items-center justify-center z-20 px-6 -mt-10">
        <div 
          className="relative w-72 h-72 sm:w-85 sm:h-85 md:w-96 md:h-96 cursor-pointer will-change-transform flex items-center justify-center group"
          onTouchStart={onUserTap}
          onMouseDown={onUserTap}
          ref={clickerRef}
          style={{ transition: 'transform 0.1s cubic-bezier(0.175, 0.885, 0.32, 1.275)', transformStyle: 'preserve-3d' }}
        >
            {/* Glow Aura */}
            <div className={`absolute inset-[-30px] rounded-full bg-lazy-green/10 blur-[80px] transition-opacity duration-500 ${isPressed ? 'opacity-100' : 'opacity-40 group-hover:opacity-60'}`}></div>
            
            {/* Outer Ring */}
            <div className="absolute inset-[-10px] rounded-full border-4 border-lazy-gold/20 animate-pulse"></div>

            {/* Main Character Disc */}
            <div className={`relative w-full h-full rounded-full border-[10px] border-lazy-gold bg-lazy-dark shadow-[0_0_80px_rgba(255,215,0,0.2)] flex items-center justify-center overflow-hidden transition-all duration-75 ${isPressed ? 'scale-95 brightness-110' : 'scale-100'}`}>
                
                {/* Visual Glass Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/10 z-10"></div>
                
                {/* The Character Image */}
                <img 
                  src={gameState.config.logoUrl} 
                  alt="Token Logo" 
                  className={`w-full h-full object-cover pointer-events-none transition-transform duration-500 ${isPressed ? 'scale-110' : 'scale-105'}`} 
                />

                {/* Shimmering Glint */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer"></div>
            </div>
        </div>
      </div>

      {/* Tap Indicators (+1) */}
      {floatingTexts.map((text) => (
        <div 
          key={text.id} 
          className="absolute pointer-events-none text-5xl font-black text-white animate-float-up z-50 drop-shadow-[0_2px_8px_rgba(0,0,0,1)]" 
          style={{ left: text.x - 20, top: text.y - 20 }}
        >
          {text.value}
        </div>
      ))}

      {/* Energy System - Optimized for Visibility */}
      <div className="w-full max-w-sm mx-auto px-10 mb-28 z-30">
        <div className="flex justify-between items-end mb-4 font-black">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-lazy-gold/10 rounded-xl border border-lazy-gold/30 flex items-center justify-center">
                  <Zap size={22} className="text-lazy-gold fill-lazy-gold" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl text-white leading-none">{Math.floor(gameState.energy)}</span>
                  <span className="text-gray-500 text-[9px] uppercase tracking-widest">Energy Capacity</span>
                </div>
            </div>
            <div className="text-right">
              <span className="text-lazy-green text-[10px] uppercase font-black tracking-widest block mb-1">Power</span>
              <span className="text-white/60 text-xs font-mono">{Math.floor(energyPercentage)}%</span>
            </div>
        </div>
        
        {/* Modern Energy Progress Bar */}
        <div className="w-full h-5 bg-white/5 rounded-full overflow-hidden border border-white/10 shadow-inner relative">
          <div 
            className="h-full bg-gradient-to-r from-lazy-green via-cyan-400 to-lazy-gold transition-all duration-300 ease-out" 
            style={{ width: `${energyPercentage}%` }}
          >
            <div className="absolute inset-0 bg-white/20 blur-sm animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
