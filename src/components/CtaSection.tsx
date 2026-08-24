import React from 'react';
import { ArrowRight, PhoneCall, Sparkles, CheckCircle2 } from 'lucide-react';
import { GYM_CONFIG } from '../data/gymData';

interface CtaSectionProps {
  onOpenTrialModal: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenTrialModal }) => {
  return (
    <section className="relative py-24 sm:py-32 bg-[#080808] overflow-hidden">
      {/* Background Cinematic Athlete Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_athlete_1787406573383.jpg"
          alt="Fitnesslife athlete ready for workout"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter brightness-25 contrast-125 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-[#080808]" />
        <div className="absolute inset-0 bg-radial-gradient opacity-80" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111111]/90 border border-[#D7FF00]/40 backdrop-blur-md shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-[#D7FF00]" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D7FF00]">
            TAKE THE FIRST STEP TODAY
          </span>
        </div>

        {/* Headline */}
        <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black italic uppercase tracking-tighter text-white leading-[0.92]">
          READY TO GET <br />
          <span className="text-[#D7FF00] drop-shadow-[0_0_35px_rgba(215,255,0,0.35)]">
            STRONGER?
          </span>
        </h2>

        {/* Persuasive copy */}
        <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Stop waiting for the perfect time. Start building the version of yourself you've been working toward with guided coaching, zero intimidation, and proven methods.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            id="final-cta-trial-btn"
            onClick={onOpenTrialModal}
            className="w-full sm:w-auto bg-[#D7FF00] hover:bg-white text-black font-display font-black text-sm tracking-widest uppercase px-9 py-4 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(215,255,0,0.35)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] transform hover:-translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer"
          >
            <span>BOOK A FREE TRIAL</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <a
            href="#contact"
            id="final-cta-contact-btn"
            className="w-full sm:w-auto bg-[#111111]/90 hover:bg-white hover:text-black text-gray-200 border border-white/10 hover:border-white/20 font-display font-black text-sm tracking-widest uppercase px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-md"
          >
            <PhoneCall className="w-4 h-4 text-[#D7FF00]" />
            <span>CONTACT FITNESSLIFE</span>
          </a>
        </div>

        {/* Guarantee checkmarks */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-y-2 gap-x-8 text-xs text-gray-400 font-mono">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#D7FF00]" />
            <span>100% Free 1-Day Guest Pass</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#D7FF00]" />
            <span>No Credit Card or Commitment</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#D7FF00]" />
            <span>Optional Free Movement Screening</span>
          </div>
        </div>

      </div>
    </section>
  );
};
