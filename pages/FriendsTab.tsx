
import React, { useState } from 'react';
import { Users, Copy, Gift, UserPlus } from 'lucide-react';
import { GameState } from '../types';

interface FriendsTabProps {
  gameState: GameState;
  t: any;
}

export const FriendsTab: React.FC<FriendsTabProps> = ({ gameState, t }) => {
  const [copied, setCopied] = useState(false);
  const referralLink = "https://t.me/LazyTokenBot?start=ref_123456";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="px-4 pt-6 pb-48 h-full overflow-y-auto custom-scrollbar flex flex-col relative bg-gradient-to-b from-[#2e1f0a] via-[#1a1a1a] to-black">
       
       {/* Friendly Sloths Background */}
       <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <img src="https://images.unsplash.com/photo-1574352067721-72d5913bd35c?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover" alt="Group Sloth" />
       </div>

       <div className="text-center mb-10 pt-4 z-10 relative">
          <h2 className="text-4xl font-black text-white mb-3 tracking-tight">{t.inviteFriends}</h2>
          <p className="text-gray-400 text-sm font-medium px-4 leading-relaxed">{t.inviteDesc}</p>
       </div>

       <div className="space-y-4 mb-10 z-10 relative">
           <div className="bg-white/5 backdrop-blur-md p-5 rounded-3xl border border-white/10 flex items-center gap-5 hover:border-lazy-gold/30 transition-all">
               <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-lazy-gold/20 to-orange-500/20 flex items-center justify-center text-lazy-gold shrink-0 shadow-lg">
                   <Gift size={32} />
               </div>
               <div>
                   <h3 className="font-black text-white text-base">{t.inviteFriendReward}</h3>
                   <div className="text-lazy-gold font-black text-lg flex items-center gap-1">
                       +5,000 <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest ml-1">$LAZY</span>
                   </div>
               </div>
           </div>
           <div className="bg-white/5 backdrop-blur-md p-5 rounded-3xl border border-white/10 flex items-center gap-5 hover:border-[#0098EA]/30 transition-all">
               <div className="w-16 h-16 rounded-2xl bg-[#0098EA]/10 flex items-center justify-center text-[#0098EA] shrink-0 shadow-lg">
                   <UserPlus size={32} />
               </div>
               <div>
                   <h3 className="font-black text-white text-base">{t.premiumFriendReward}</h3>
                   <div className="text-[#0098EA] font-black text-lg flex items-center gap-1">
                       +25,000 <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest ml-1">$LAZY</span>
                   </div>
               </div>
           </div>
       </div>

       <div className="bg-black/50 backdrop-blur-xl p-6 rounded-3xl border border-white/10 mb-8 z-10 relative shadow-2xl">
           <div className="text-[10px] text-gray-500 mb-3 font-black uppercase tracking-[0.2em]">{t.referralLink}</div>
           <div className="flex gap-3">
               <div className="flex-1 bg-white/5 rounded-2xl px-5 py-4 text-xs text-gray-400 truncate font-mono flex items-center border border-white/5 shadow-inner">
                   {referralLink}
               </div>
               <button onClick={handleCopy} className={`px-6 py-4 rounded-2xl font-black transition-all shadow-lg active:scale-90 ${copied ? 'bg-green-500 text-white' : 'bg-lazy-gold text-black'}`}>
                   {copied ? t.copied : <Copy size={20} />}
               </button>
           </div>
       </div>

       <div className="fixed bottom-24 left-6 right-6 max-w-md mx-auto z-40">
           <button className="w-full bg-gradient-to-r from-lazy-gold via-orange-400 to-yellow-600 text-black font-black text-xl py-5 rounded-3xl flex items-center justify-center gap-4 shadow-[0_10px_30px_rgba(255,215,0,0.3)] hover:brightness-110 active:scale-[0.98] transition-all">
               <Users size={28} /> {t.inviteBtn}
           </button>
       </div>
    </div>
  );
};
