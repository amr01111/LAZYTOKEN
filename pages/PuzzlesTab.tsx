
import React, { useState } from 'react';
import { Lightbulb, Send, BrainCircuit, Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import { GameState } from '../types';

interface PuzzlesTabProps {
  gameState: GameState;
  solvePuzzle: (answer: string) => Promise<boolean>;
  t: any;
}

export const PuzzlesTab: React.FC<PuzzlesTabProps> = ({ gameState, solvePuzzle, t }) => {
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState<'idle' | 'wrong' | 'loading'>('idle');
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim() || status === 'loading') return;

    setStatus('loading');
    const success = await solvePuzzle(answer);
    
    if (success) {
      setAnswer('');
      setStatus('idle');
      setShowHint(false);
    } else {
      setStatus('wrong');
      setTimeout(() => setStatus('idle'), 2000);
    }
  };

  if (!gameState.currentPuzzle) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-4">
        <Loader2 className="animate-spin text-lazy-gold" size={48} />
        <p className="font-bold">{t.loadingPuzzle}</p>
      </div>
    );
  }

  return (
    <div className="px-4 pt-6 pb-48 h-full overflow-y-auto custom-scrollbar relative bg-gradient-to-b from-[#0f172a] via-[#1a1a1a] to-black">
      
      {/* Mystical Background Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1614728263952-84ea206f99b6?q=80&w=2066&auto=format&fit=crop" className="w-full h-full object-cover blur-md" alt="Galaxy" />
      </div>

      <div className="text-center mb-8 z-10 relative pt-4">
        <div className="w-20 h-20 bg-lazy-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-lazy-gold/30 shadow-[0_0_20px_rgba(255,215,0,0.1)]">
            <BrainCircuit size={40} className="text-lazy-gold animate-pulse" />
        </div>
        <h2 className="text-3xl font-black text-white mb-2">{t.solveRiddle}</h2>
        <div className="flex items-center justify-center gap-2 mb-4">
            <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                {t.solvedCount}: {gameState.puzzlesSolved}
            </span>
        </div>
      </div>

      <div className="max-w-md mx-auto z-10 relative">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 mb-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-lazy-gold group-hover:shadow-[0_0_15px_#FFD700] transition-all"></div>
            
            <p className="text-xl font-medium text-gray-200 leading-relaxed text-center mb-8 italic">
                "{gameState.currentPuzzle.question}"
            </p>

            <div className="flex justify-between items-center bg-black/40 p-4 rounded-2xl border border-white/5 mb-8">
                <div className="flex items-center gap-2">
                    <Sparkles className="text-lazy-gold" size={16} />
                    <span className="text-xs font-black text-gray-400 uppercase">{t.puzzleReward}</span>
                </div>
                <div className="text-lazy-gold font-mono font-black text-xl">
                    +{gameState.currentPuzzle.reward.toLocaleString()}
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                    <input 
                        type="text" 
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder={t.answerPlaceholder}
                        disabled={status === 'loading'}
                        className={`w-full bg-black/50 border-2 rounded-2xl py-4 px-6 text-white text-center outline-none transition-all ${status === 'wrong' ? 'border-red-500 animate-shake' : 'border-white/10 focus:border-lazy-gold'}`}
                    />
                    {status === 'wrong' && (
                        <div className="absolute -bottom-6 left-0 right-0 text-center text-red-500 text-[10px] font-bold uppercase">
                            {t.wrongAnswer}
                        </div>
                    )}
                </div>

                <button 
                    type="submit"
                    disabled={status === 'loading' || !answer.trim()}
                    className="w-full bg-gradient-to-r from-lazy-gold to-orange-500 text-black font-black py-4 rounded-2xl flex items-center justify-center gap-3 shadow-xl hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 disabled:grayscale"
                >
                    {status === 'loading' ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                    {t.checkAnswer}
                </button>
            </form>

            {gameState.currentPuzzle.hint && (
                <div className="mt-8 text-center">
                    {!showHint ? (
                        <button 
                            onClick={() => setShowHint(true)}
                            className="text-[10px] text-gray-500 hover:text-lazy-gold transition-colors font-bold uppercase tracking-widest border-b border-dashed border-gray-700"
                        >
                            Reveal Hint
                        </button>
                    ) : (
                        <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-xs text-gray-400">
                             <span className="text-lazy-gold font-bold">Hint:</span> {gameState.currentPuzzle.hint}
                        </div>
                    )}
                </div>
            )}
        </div>

        <div className="flex items-center gap-2 text-gray-600 justify-center">
            <AlertCircle size={14} />
            <span className="text-[10px] font-medium uppercase tracking-tighter">New riddles are generated every time you solve one</span>
        </div>
      </div>
    </div>
  );
};
