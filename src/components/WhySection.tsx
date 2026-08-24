import React from 'react';
import { GYM_CONFIG } from '../data/gymData';
import { ShieldCheck, Dumbbell, LineChart, Users2, ArrowUpRight } from 'lucide-react';

interface WhySectionProps {
  onOpenTrialModal: () => void;
}

export const WhySection: React.FC<WhySectionProps> = ({ onOpenTrialModal }) => {
  const icons = [ShieldCheck, Dumbbell, LineChart, Users2];

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#D7FF00] opacity-[0.02] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
            <span>THE FITNESSLIFE ADVANTAGE</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
            WHY <span className="text-[#D7FF00]">FITNESSLIFE?</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mt-4 leading-relaxed">
            We intentionally engineered every square foot of our gym to eliminate the frustration of ordinary commercial gyms: no crowds, no broken equipment, and no ambiguous training routines.
          </p>
        </div>

        {/* 4 Large Numbered Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {GYM_CONFIG.whyUs.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={item.num}
                id={`why-card-${item.num}`}
                className="group relative p-8 sm:p-10 rounded-2xl bg-[#111111] border border-white/10 hover:border-[#D7FF00]/60 transition-all duration-300 flex flex-col justify-between space-y-6 hover:-translate-y-1 shadow-xl hover:shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
              >
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] border border-white/10 group-hover:border-[#D7FF00] flex items-center justify-center text-[#D7FF00] transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  {/* Oversized Number */}
                  <span className="font-display font-black italic text-4xl sm:text-5xl text-gray-700 group-hover:text-[#D7FF00] transition-colors tracking-tighter">
                    {item.num}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#1a1a1a] border border-white/5 text-[10px] font-mono uppercase tracking-widest text-[#D7FF00]">
                    {item.highlight}
                  </div>
                  
                  <h3 className="font-display text-2xl font-black italic uppercase tracking-tight text-white group-hover:text-[#D7FF00] transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-500 group-hover:text-gray-300">
                  <span className="font-mono">STANDARD 0{idx + 1}</span>
                  <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-[#D7FF00] transition-colors" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#111111] via-[#1a1a1a] to-[#111111] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-[#D7FF00] animate-pulse" />
            <p className="text-sm text-gray-300">
              <strong className="text-white font-semibold">Strict Member Cap:</strong> We limit total memberships to ensure equipment availability at all hours.
            </p>
          </div>
          <button
            onClick={onOpenTrialModal}
            className="bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs uppercase px-6 py-3.5 rounded-full tracking-widest whitespace-nowrap cursor-pointer transition-all shadow-[0_0_20px_rgba(215,255,0,0.25)]"
          >
            CHECK ROSTER AVAILABILITY
          </button>
        </div>

      </div>
    </section>
  );
};
