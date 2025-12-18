
import React from 'react';
import { Rocket, Globe, Zap, Crown, Cpu, Link as LinkIcon } from 'lucide-react';

interface RoadmapTabProps {
  t: any;
}

export const RoadmapTab: React.FC<RoadmapTabProps> = ({ t }) => {
  const steps = [
    {
      year: '2026',
      quarter: t.q1,
      title: 'Lazy Mainnet Launch',
      desc: 'Migration from TON to independent Lazy blockchain. Cloud mining active.',
      status: 'active',
      icon: <Cpu size={24} />
    },
    {
      year: '2026',
      quarter: t.q2,
      title: 'Ecosystem Apps',
      desc: 'Launch of Lazy App Store. Enable developers to build on the platform.',
      status: 'upcoming',
      icon: <LinkIcon size={24} />
    },
    {
      year: '2026',
      quarter: t.q3,
      title: 'Global Expansion',
      desc: 'Strategic partnerships with tech giants. Launch of Lazy Card for real payments.',
      status: 'upcoming',
      icon: <Globe size={24} />
    },
    {
      year: '2026',
      quarter: t.q4,
      title: 'DAO & Metaverse',
      desc: 'Project governance handed to community via DAO voting. LazyVerse launch.',
      status: 'upcoming',
      icon: <Crown size={24} />
    },
    {
      year: '2027',
      quarter: t.jan,
      title: 'Vision 2027',
      desc: 'Celebration and new strategy for dominating crypto gaming market.',
      status: 'future',
      icon: <Rocket size={24} />
    }
  ];

  return (
    <div className="px-4 pt-6 pb-36 h-full overflow-y-auto custom-scrollbar relative bg-gradient-to-b from-[#0f0a2e] via-[#1a1a1a] to-black">
      
      {/* Astronaut Sloth Cosmic Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.08] pointer-events-none">
          <img src="https://images.unsplash.com/photo-1541014741259-de529411b96a?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover scale-150 rotate-12" alt="Astronaut Sloth" />
      </div>

      <div className="text-center mb-12 z-10 relative">
        <h2 className="text-3xl font-black text-white mb-3 tracking-widest uppercase">{t.roadmapTitle}</h2>
        <p className="text-gray-400 text-sm font-medium px-6">{t.roadmapDesc}</p>
      </div>

      <div className="max-w-md mx-auto relative px-4 z-10">
        {/* Animated Glow Line */}
        <div className="absolute left-[35px] rtl:right-[35px] rtl:left-auto top-6 bottom-6 w-1 bg-gradient-to-b from-lazy-green via-lazy-gold to-transparent opacity-20 shadow-[0_0_15px_rgba(0,255,157,0.3)] rounded-full"></div>

        {steps.map((step, index) => (
          <div key={index} className="relative flex items-start mb-12 group last:mb-0">
            {/* Timeline Node */}
            <div className={`relative z-20 w-16 h-16 rounded-2xl border-[3px] flex items-center justify-center shrink-0 transition-all duration-500 ${step.status === 'active' ? 'bg-black border-lazy-gold text-lazy-gold shadow-[0_0_25px_#FFD700]' : 'bg-[#1a1a1a] border-white/10 text-gray-600'}`}>
                {step.icon}
                {step.status === 'active' && <div className="absolute inset-[-6px] rounded-3xl border border-lazy-gold animate-ping opacity-30"></div>}
            </div>

            {/* Step Card */}
            <div className={`mx-6 flex-1 bg-white/5 backdrop-blur-xl p-6 rounded-3xl border-2 transition-all duration-300 ${step.status === 'active' ? 'border-lazy-gold/40 bg-lazy-gold/5 scale-[1.03] shadow-2xl' : 'border-white/5 hover:border-white/20'}`}>
                <div className="mb-2">
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${step.status === 'active' ? 'bg-lazy-gold/20 text-lazy-gold' : 'bg-white/10 text-gray-500'}`}>
                        {step.year} • {step.quarter}
                    </span>
                </div>
                <h3 className={`font-black text-xl mb-2 ${step.status === 'active' ? 'text-white' : 'text-gray-200'}`}>{step.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed font-medium">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center py-10 opacity-30 z-10 relative">
          <Rocket size={48} className="mx-auto text-lazy-gold animate-bounce" />
      </div>
    </div>
  );
};
