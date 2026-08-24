import React from 'react';
import { ArrowRight, Check, Target, Dumbbell, Compass, HeartHandshake } from 'lucide-react';

interface AboutSectionProps {
  onOpenTrialModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenTrialModal }) => {
  const pillars = [
    {
      icon: Target,
      title: "Biomechanical Precision",
      desc: "Every movement is calibrated to your anatomy to maximize tension and eliminate injury risk."
    },
    {
      icon: Dumbbell,
      title: "Progressive Overload",
      desc: "No random circuits. We systematically build capacity through data-backed training cycles."
    },
    {
      icon: Compass,
      title: "Sustainable Nutrition",
      desc: "Realistic dietary frameworks and macro tracking designed for long-term health and energy."
    },
    {
      icon: HeartHandshake,
      title: "Uplifting Accountability",
      desc: "A tight-knit community of motivated people and coaches who know you by name."
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden">
      {/* Background Accent Gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D7FF00] opacity-[0.02] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16">
          <div className="lg:col-span-7">
            <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
              <span>ABOUT FITNESSLIFE</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-[0.92]">
              MORE THAN A GYM. <br />
              <span className="text-gray-400">A BETTER WAY TO TRAIN.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              We founded <strong className="text-white font-semibold">Fitnesslife</strong> because we were tired of overcrowded, impersonal mega-gyms that sell memberships hoping members never show up.
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Our philosophy is rooted in deliberate coaching, structured athletic progression, and a supportive environment where your time and effort translate into tangible physical strength and mental clarity.
            </p>
          </div>
        </div>

        {/* Split Grid: Cinematic Coaching Image & Core Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left: Coaching Photograph with Authentic Atmosphere */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden bg-[#111111] border border-white/10 shadow-2xl group">
              <img
                src="/src/assets/images/trainer_coaching_1787406589798.jpg"
                alt="Fitnesslife personal coach guiding client on barbell form"
                referrerPolicy="no-referrer"
                className="w-full h-[420px] sm:h-[500px] object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-90" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#D7FF00]">
                      COACHING STANDARD
                    </span>
                    <h3 className="font-display text-lg font-black italic text-white uppercase tracking-tight">
                      1-on-1 Form & Movement Scans
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#D7FF00] text-black font-black italic flex items-center justify-center font-display text-sm">
                    100%
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Every new member begins with a complimentary posture and range-of-motion diagnostic before lifting.
                </p>
              </div>
            </div>
          </div>

          {/* Right: The 4 Strategic Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-5 rounded-xl bg-[#111111] border border-white/10 hover:border-[#D7FF00]/40 transition-all duration-300 group hover:-translate-y-1"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-white/10 group-hover:border-[#D7FF00] flex items-center justify-center text-[#D7FF00] mb-3.5 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-base font-black italic text-white uppercase tracking-wide mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Quote & Action */}
            <div className="p-6 rounded-2xl bg-[#111111] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-gray-400 block">Ready to experience the difference?</span>
                <span className="font-display text-lg font-black italic text-white uppercase">Claim your free introductory workout</span>
              </div>
              <button
                onClick={onOpenTrialModal}
                className="bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs uppercase px-6 py-3.5 rounded-full flex items-center gap-2 tracking-widest transition-all shrink-0 cursor-pointer shadow-[0_0_20px_rgba(215,255,0,0.25)]"
              >
                <span>MEET FITNESSLIFE</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
