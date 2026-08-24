import React from 'react';
import { ArrowRight, Layers, BarChart3, Activity, ShieldAlert, Sparkles } from 'lucide-react';

interface FeaturedProgramProps {
  onOpenTrialModal: () => void;
}

export const FeaturedProgram: React.FC<FeaturedProgramProps> = ({ onOpenTrialModal }) => {
  const methodologies = [
    {
      icon: BarChart3,
      name: "Progressive Overload",
      desc: "Structured incremental stimulus ensures continuous hypertrophy and strength gains without hitting sudden plateaus."
    },
    {
      icon: Layers,
      name: "Biomechanical Technique",
      desc: "Lifting mechanics adjusted to your limb proportions, maximizing joint safety and muscle recruitment."
    },
    {
      icon: Activity,
      name: "Heart-Rate Zone Recovery",
      desc: "Active recovery protocols and metabolic intervals that elevate VO2 max and accelerate muscle repair."
    },
    {
      icon: Sparkles,
      name: "Individualized Adaptation",
      desc: "Weekly fatigue and lifestyle audits so your program flexes when work or life schedules become intense."
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden border-y border-white/5">
      {/* Background Atmosphere */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#D7FF00] opacity-[0.02] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Large Immersive Athletic Image */}
          <div className="lg:col-span-6 relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden bg-[#111111] border border-white/10 shadow-2xl group">
              <img
                src="/src/assets/images/gym_facilities_1787406609041.jpg"
                alt="Fitnesslife high performance gym facilities and barbell platform"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] sm:h-[540px] object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent" />

              {/* Floating Methodology Chip */}
              <div className="absolute top-6 left-6 bg-black/85 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D7FF00]" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  THE FITNESSLIFE METHOD
                </span>
              </div>

              {/* Floating Bottom Milestone */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-black/85 backdrop-blur-md border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Scientific Periodization
                  </span>
                  <span className="text-xs font-mono font-bold text-[#D7FF00]">
                    12-Week Cycles
                  </span>
                </div>
                <div className="w-full bg-[#1a1a1a] rounded-full h-2 overflow-hidden border border-white/5">
                  <div className="bg-[#D7FF00] h-full rounded-full w-[85%]" />
                </div>
                <p className="text-[11px] text-gray-400 mt-2.5">
                  Phase 1: Structural Balance → Phase 2: Hypertrophy & Power → Phase 3: Peak Performance
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Methodology Breakdown */}
          <div className="lg:col-span-6 space-y-8 order-1 lg:order-2">
            
            <div className="space-y-3">
              <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
                <span>FLAGSHIP PHILOSOPHY</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-[0.92]">
                TRAIN WITH <br />
                <span className="text-[#D7FF00]">PURPOSE.</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed pt-2">
                Random workouts yield random results. At Fitnesslife, every single rep, set, and recovery interval is intentionally programmed to deliver measurable strength adaptations and long-term joint health.
              </p>
            </div>

            {/* 4 Methodology Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {methodologies.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="p-4 rounded-xl bg-[#111111] border border-white/10 hover:border-[#D7FF00]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-4 h-4 text-[#D7FF00]" />
                      <h3 className="font-display text-sm font-black italic text-white uppercase tracking-tight">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <button
                onClick={onOpenTrialModal}
                className="bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs sm:text-sm tracking-widest uppercase px-8 sm:px-10 py-4 rounded-full transition-all duration-300 shadow-[0_0_25px_rgba(215,255,0,0.3)] hover:shadow-[0_0_35px_rgba(255,255,255,0.5)] transform hover:-translate-y-0.5 flex items-center gap-3 cursor-pointer"
              >
                <span>START YOUR JOURNEY</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
