import React, { useState } from 'react';
import { FAQS_DATA } from '../data/gymData';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';

interface FaqSectionProps {
  onOpenTrialModal: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenTrialModal }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
            <span>FREQUENTLY ASKED</span>
            <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
            EVERYTHING YOU <br />
            <span className="text-[#D7FF00]">NEED TO KNOW</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mt-4 max-w-xl mx-auto">
            Clear answers about trials, equipment, contracts, and personal training.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS_DATA.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.q}
                id={`faq-item-${idx}`}
                className={`rounded-3xl border overflow-hidden transition-all duration-300 ${
                  isOpen ? 'bg-[#111111] border-[#D7FF00]/50 shadow-xl' : 'bg-[#111111] border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className={`font-display text-base sm:text-lg font-black italic uppercase tracking-wide transition-colors ${
                    isOpen ? 'text-[#D7FF00]' : 'text-white'
                  }`}>
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-[#D7FF00] text-black border-[#D7FF00]' : 'bg-[#1a1a1a] border-white/10 text-[#D7FF00]'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-sm text-gray-300 leading-relaxed border-t border-white/10 animate-in fade-in duration-200">
                    <p className="pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Help CTA Box */}
        <div className="mt-12 p-8 rounded-3xl bg-[#111111] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left shadow-xl">
          <div>
            <h3 className="font-display text-xl font-black italic uppercase text-white">
              STILL HAVE QUESTIONS?
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              Speak directly with our front desk team or drop in for a quick tour.
            </p>
          </div>
          <button
            onClick={onOpenTrialModal}
            className="bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs uppercase px-8 py-3.5 rounded-full tracking-widest transition-all shrink-0 cursor-pointer shadow-lg shadow-[#D7FF00]/15"
          >
            CLAIM A FREE TRIAL PASS
          </button>
        </div>

      </div>
    </section>
  );
};
