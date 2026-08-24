import React, { useState } from 'react';
import { ArrowRight, Flame, Clock, Calendar, Check, Sparkles } from 'lucide-react';
import { PROGRAMS_DATA, Program } from '../data/gymData';

interface ProgramsSectionProps {
  onSelectProgram: (program: Program) => void;
  onOpenTrialWithProgram: (programName: string) => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  onSelectProgram,
  onOpenTrialWithProgram
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', '1-on-1 Coaching', 'Hypertrophy & Power', 'Fat Loss & Endurance', 'Mobility & Athleticism', 'Specialized Strength', 'Introductory Program'];

  const filteredPrograms = activeCategory === 'All'
    ? PROGRAMS_DATA
    : PROGRAMS_DATA.filter(p => p.category === activeCategory);

  return (
    <section id="programs" className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#D7FF00] opacity-[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
              <span>TAILORED ROADMAPS</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
              CHOOSE YOUR <br className="hidden sm:block" />
              <span className="text-[#D7FF00]">TRAINING PATH</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg mt-3">
              Structured programs built around your goals, experience, and lifestyle. No cookie-cutter routines.
            </p>
          </div>

          {/* Quick Stats / Filter Indicator */}
          <div className="hidden lg:block text-right">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">PROGRAM SELECTION</span>
            <p className="font-display text-xl text-white font-black italic uppercase">6 SPECIALIZED TRACKS</p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#D7FF00] text-black shadow-[0_0_20px_rgba(215,255,0,0.35)]'
                  : 'bg-[#111111] text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetrical Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredPrograms.map((program, idx) => {
            const isLarge = program.highlight && idx === 0;

            return (
              <div
                key={program.id}
                id={`program-card-${program.id}`}
                className={`group relative rounded-2xl overflow-hidden bg-[#111111] border border-white/10 hover:border-[#D7FF00]/60 transition-all duration-500 flex flex-col justify-between hover:-translate-y-1.5 shadow-xl hover:shadow-[0_10px_30px_rgba(0,0,0,0.9)] ${
                  isLarge ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Image Container */}
                <div className={`relative w-full overflow-hidden bg-[#1a1a1a] ${
                  isLarge ? 'h-64 sm:h-72' : 'h-56 sm:h-60'
                }`}>
                  <img
                    src={program.image}
                    alt={program.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center filter brightness-90 group-hover:brightness-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 z-10 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-black italic uppercase tracking-widest text-[#D7FF00]">
                    {program.category}
                  </div>

                  {/* Intensity Indicator */}
                  <div className="absolute top-4 right-4 z-10 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-300">
                    <Flame className="w-3 h-3 text-[#D7FF00]" />
                    <span>{program.intensity}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-2xl font-black italic uppercase tracking-tight text-white group-hover:text-[#D7FF00] transition-colors">
                      {program.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                      {program.description}
                    </p>

                    {/* Program Quick Specs */}
                    <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] text-gray-400">
                      <div className="flex items-center gap-1.5 bg-[#1a1a1a] p-2 rounded-lg border border-white/5">
                        <Clock className="w-3.5 h-3.5 text-[#D7FF00]" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-[#1a1a1a] p-2 rounded-lg border border-white/5">
                        <Calendar className="w-3.5 h-3.5 text-[#D7FF00]" />
                        <span className="truncate">{program.schedule.split('(')[0]}</span>
                      </div>
                    </div>

                    {/* Key Focus Highlights */}
                    <div className="pt-2">
                      <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-2">
                        Key Pillars:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {program.focus.map((item) => (
                          <span
                            key={item}
                            className="text-[10px] px-2.5 py-0.5 rounded-md bg-[#1a1a1a] text-gray-300 border border-white/5 flex items-center gap-1 font-medium"
                          >
                            <Check className="w-2.5 h-2.5 text-[#D7FF00]" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <button
                      onClick={() => onSelectProgram(program)}
                      className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>VIEW DETAILS</span>
                    </button>

                    <button
                      onClick={() => onOpenTrialWithProgram(program.name)}
                      className="bg-[#1a1a1a] group-hover:bg-[#D7FF00] text-white group-hover:text-black text-xs font-display font-black uppercase tracking-widest px-4 py-2.5 rounded-full border border-white/10 group-hover:border-[#D7FF00] flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
                    >
                      <span>TRY THIS TRACK</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
