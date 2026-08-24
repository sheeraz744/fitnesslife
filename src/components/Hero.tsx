import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Star, ChevronDown, CheckCircle2 } from 'lucide-react';
import { GYM_CONFIG } from '../data/gymData';

interface HeroProps {
  onOpenTrialModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTrialModal }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center bg-[#080808] overflow-hidden bg-grid-pattern"
    >
      {/* Atmospheric Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D7FF00] opacity-[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#D7FF00] opacity-[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Messaging & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 sm:space-y-8">
            
            {/* Eyebrow with Line */}
            <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
              <span>FITNESS • STRENGTH • PERFORMANCE</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-1">
              <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-[96px] font-black italic uppercase tracking-tighter text-white leading-[0.88]">
                BUILD YOUR <br />
                <span className="text-[#D7FF00] drop-shadow-[0_0_35px_rgba(215,255,0,0.3)]">
                  STRONGEST
                </span> <br />
                SELF.
              </h1>
            </div>

            {/* Persuasive Copy */}
            <p className="text-base sm:text-lg lg:text-xl text-gray-400 font-normal leading-relaxed max-w-2xl">
              At <strong className="text-white font-semibold">Fitnesslife</strong>, we combine accredited strength coaching, structured progressive programming, and state-of-the-art training facilities designed around measurable human progress — not guesswork.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
              <button
                id="hero-primary-trial-cta"
                onClick={onOpenTrialModal}
                className="group relative bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs sm:text-sm tracking-widest uppercase px-8 sm:px-10 py-4 sm:py-4.5 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(215,255,0,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 cursor-pointer"
              >
                <span>BOOK A FREE TRIAL</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href="#programs"
                id="hero-secondary-programs-btn"
                className="bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-white font-display font-bold text-xs sm:text-sm tracking-widest uppercase px-8 sm:px-10 py-4 sm:py-4.5 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>EXPLORE PROGRAMS</span>
              </a>
            </div>

            {/* Trust Indicator Strip */}
            <div className="pt-4 border-t border-white/10 w-full flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D7FF00]" />
                <span className="tracking-wide">1,400+ Local Members</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D7FF00]" />
                <span className="tracking-wide">Certified CSCS Coaches</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#D7FF00]" />
                <span className="tracking-wide">Results-Focused Training</span>
              </div>
            </div>

          </div>

          {/* Right Column: High-Impact Dramatic Athlete Image with Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glow & Frame */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-[#D7FF00]/15 via-transparent to-white/10 blur-xl opacity-70" />
              
              {/* Main Athletic Photo Container */}
              <div className="relative rounded-2xl overflow-hidden bg-[#111111] border border-white/10 shadow-2xl aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5]">
                <img
                  src="/src/assets/images/hero_athlete_1787406573383.jpg"
                  alt="Elite Fitnesslife athlete training with barbell in luxury gym"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center filter contrast-105 brightness-95 scale-100 hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Gradient Shadow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/40 via-transparent to-[#080808]/40" />

                {/* Floating Top Tag */}
                <div className="absolute top-4 left-4 z-20 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D7FF00]" />
                  <span className="text-[10px] font-black italic uppercase tracking-widest text-white">
                    2026 TRAINING ROSTER OPEN
                  </span>
                </div>

                {/* Floating Bottom Card: Rating and Metric */}
                <div className="absolute bottom-4 left-4 right-4 z-20 bg-black/85 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center justify-between shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#D7FF00]/10 border border-[#D7FF00]/30 flex items-center justify-center">
                      <Star className="w-5 h-5 text-[#D7FF00] fill-[#D7FF00]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-display font-black italic text-white text-lg">4.9 / 5.0</span>
                        <span className="text-xs text-[#D7FF00] font-bold">★★★★★</span>
                      </div>
                      <p className="text-[10px] uppercase tracking-wider text-gray-400">520+ Local Member Reviews</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black italic text-white block">METRO CITY</span>
                    <span className="text-[9px] uppercase tracking-widest text-[#D7FF00] font-bold">PREMIUM FACILITY</span>
                  </div>
                </div>

              </div>

              {/* Decorative Corner Grid Coordinates */}
              <div className="hidden sm:block absolute -bottom-4 -right-4 bg-[#111111] border border-white/10 rounded-xl p-3 shadow-lg z-30">
                <p className="text-[10px] font-mono text-gray-400">LAT 34.0522° N</p>
                <p className="text-[10px] font-mono text-[#D7FF00] font-bold">FACILITY ID: FL-01</p>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="hidden md:flex justify-center mt-12">
          <a
            href="#stats"
            aria-label="Scroll to statistics"
            className="text-gray-500 hover:text-[#D7FF00] transition-colors flex flex-col items-center gap-1 group"
          >
            <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 group-hover:text-gray-300">SCROLL</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>

      </div>
    </section>
  );
};
