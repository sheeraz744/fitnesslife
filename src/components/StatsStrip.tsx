import React from 'react';
import { GYM_CONFIG } from '../data/gymData';
import { Award, Users, Trophy, Star } from 'lucide-react';

export const StatsStrip: React.FC = () => {
  const icons = [Award, Users, Trophy, Star];

  return (
    <section id="stats" className="relative z-20 bg-[#111111] border-y border-white/5 py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/5">
          {GYM_CONFIG.stats.map((stat, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={stat.label}
                id={`stat-box-${idx}`}
                className={`flex flex-col items-center text-center px-4 ${
                  idx > 0 ? 'pt-6 sm:pt-0' : ''
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#D7FF00]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-display font-black italic text-4xl sm:text-5xl lg:text-6xl text-white tracking-tighter">
                    {stat.value}
                  </span>
                </div>
                <h3 className="text-xs sm:text-sm font-black italic uppercase tracking-wider text-white">
                  {stat.label}
                </h3>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1 max-w-[200px]">
                  {stat.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
