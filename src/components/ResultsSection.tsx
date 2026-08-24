import React from 'react';
import { RESULTS_DATA } from '../data/gymData';
import { Trophy, TrendingUp, Quote, CheckCircle2 } from 'lucide-react';

interface ResultsSectionProps {
  onOpenTrialModal: () => void;
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({ onOpenTrialModal }) => {
  return (
    <section id="results" className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden border-t border-white/5">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-[#D7FF00] opacity-[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
              <span>MEMBER CASE STUDIES</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
              REAL PEOPLE. <br />
              <span className="text-[#D7FF00]">REAL PROGRESS.</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg mt-3">
              No photoshop gimmicks or crash starvation diets. Just consistent adherence, progressive overload, and expert coaching over real timelines.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-5 py-2.5 rounded-xl bg-[#111111] border border-white/10 text-right">
              <span className="text-xs font-mono text-[#D7FF00] font-bold block">100% VERIFIED CLIENTS</span>
              <span className="text-[10px] uppercase tracking-widest text-gray-400">Structured 12-24 Wk Outcomes</span>
            </div>
          </div>
        </div>

        {/* Results Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {RESULTS_DATA.map((story) => (
            <div
              key={story.id}
              id={`result-story-${story.id}`}
              className="group rounded-2xl bg-[#111111] border border-white/10 hover:border-[#D7FF00]/60 transition-all duration-300 overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 shadow-xl"
            >
              {/* Member Photo */}
              <div className="relative h-64 w-full overflow-hidden bg-[#1a1a1a]">
                <img
                  src={story.image}
                  alt={story.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />

                {/* Timeline Tag */}
                <div className="absolute top-4 left-4 z-10 bg-black/85 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-mono text-[#D7FF00] font-bold uppercase">
                  {story.timeline} PROTOCOL
                </div>

                {/* Metric Banner Overlay */}
                <div className="absolute bottom-3 left-3 right-3 z-10 bg-black/90 backdrop-blur-md px-3 py-2 rounded-xl border border-[#D7FF00]/30 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#D7FF00] shrink-0" />
                  <span className="text-xs font-bold text-white font-mono">{story.resultMetric}</span>
                </div>
              </div>

              {/* Story Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-display text-xl font-black italic uppercase text-white group-hover:text-[#D7FF00] transition-colors">
                      {story.name}, {story.age}
                    </h3>
                    <p className="text-xs text-gray-400 font-medium">
                      {story.occupation} • <span className="text-gray-300">{story.program}</span>
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#1a1a1a] border border-white/5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#D7FF00] block mb-1">
                      Primary Goal:
                    </span>
                    <p className="text-xs text-gray-200">
                      {story.goal}
                    </p>
                  </div>

                  <div className="pt-2">
                    <p className="text-xs text-gray-300 italic leading-relaxed flex gap-2">
                      <Quote className="w-4 h-4 text-[#D7FF00] shrink-0 mt-0.5" />
                      <span>"{story.quote}"</span>
                    </p>
                  </div>
                </div>

                {/* Verification Badge */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400">
                  <span className="flex items-center gap-1 text-[#D7FF00] font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified InBody Data
                  </span>
                  <span className="font-mono text-gray-500">ID: #FL-RES{story.id.slice(-1)}</span>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* CTA Strip */}
        <div className="mt-14 text-center">
          <button
            onClick={onOpenTrialModal}
            className="inline-flex items-center gap-2 bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs uppercase tracking-widest px-8 sm:px-10 py-4 rounded-full shadow-[0_0_25px_rgba(215,255,0,0.3)] hover:shadow-[0_0_35px_rgba(255,255,255,0.5)] transition-all cursor-pointer"
          >
            <Trophy className="w-4 h-4" />
            <span>WRITE YOUR OWN SUCCESS STORY — BOOK A TRIAL</span>
          </button>
        </div>

      </div>
    </section>
  );
};
