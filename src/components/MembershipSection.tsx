import React, { useState } from 'react';
import { MEMBERSHIPS_DATA, MembershipPlan } from '../data/gymData';
import { Check, Zap, Sparkles, Shield, ArrowRight } from 'lucide-react';

interface MembershipSectionProps {
  onSelectPlan: (plan: MembershipPlan, billingCycle: string) => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly' | 'annual'>('annual');

  return (
    <section id="memberships" className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden">
      {/* Background Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#D7FF00] opacity-[0.02] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
            <span>MEMBERSHIP TIERS</span>
            <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
            FIND YOUR <span className="text-[#D7FF00]">FIT</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mt-4">
            Transparent, contract-free membership tiers designed to support everyone from independent lifters to those seeking dedicated 1-on-1 coaching.
          </p>

          {/* Billing Cycle Switcher */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-full bg-[#111111] border border-white/10 shadow-inner">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              MONTHLY
            </button>
            <button
              onClick={() => setBillingCycle('quarterly')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer ${
                billingCycle === 'quarterly'
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              3 MONTHS <span className="text-[10px] text-[#D7FF00] font-mono ml-1">-10%</span>
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-[#D7FF00] text-black shadow-[0_0_20px_rgba(215,255,0,0.35)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <span>ANNUAL</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-black ${
                billingCycle === 'annual' ? 'bg-black text-[#D7FF00]' : 'bg-[#D7FF00]/20 text-[#D7FF00]'
              }`}>
                SAVE 25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIPS_DATA.map((plan) => {
            const price = billingCycle === 'annual' 
              ? plan.priceAnnual 
              : billingCycle === 'quarterly' 
              ? plan.priceQuarterly 
              : plan.priceMonthly;

            return (
              <div
                key={plan.id}
                id={`pricing-card-${plan.id}`}
                className={`relative rounded-3xl p-8 sm:p-10 transition-all duration-300 flex flex-col justify-between ${
                  plan.popular
                    ? 'bg-gradient-to-b from-[#18181a] to-[#111111] border-2 border-[#D7FF00] shadow-[0_0_40px_rgba(215,255,0,0.15)] lg:-translate-y-2'
                    : 'bg-[#111111] border border-white/10 hover:border-white/20 shadow-xl'
                }`}
              >
                {/* Popular Pill */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D7FF00] text-black font-display font-black italic text-xs uppercase px-5 py-1.5 rounded-full tracking-widest shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 fill-black" />
                    <span>MOST POPULAR CHOICE</span>
                  </div>
                )}

                <div>
                  {/* Plan Tag & Title */}
                  <div className="mb-6">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-gray-400 block mb-1">
                      {plan.tag}
                    </span>
                    <h3 className="font-display text-3xl font-black italic uppercase text-white tracking-tight">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed min-h-[36px]">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="py-5 border-y border-white/10 mb-6 flex items-baseline gap-2">
                    <span className="font-display font-black text-2xl text-gray-400">$</span>
                    <span className="font-display font-black italic text-5xl sm:text-6xl text-white tracking-tighter">
                      {price}
                    </span>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">/ month</span>
                      <span className="text-[10px] text-gray-500 font-mono">
                        {billingCycle === 'annual' ? 'Billed Annually' : billingCycle === 'quarterly' ? 'Billed Quarterly' : 'Billed Monthly'}
                      </span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#D7FF00]">
                      What's Included:
                    </p>
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2.5 text-xs text-gray-300">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          plan.popular ? 'bg-[#D7FF00] text-black' : 'bg-[#1a1a1a] border border-white/10 text-[#D7FF00]'
                        }`}>
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Plan Action CTA */}
                <div>
                  <button
                    onClick={() => onSelectPlan(plan, billingCycle)}
                    className={`w-full py-4 rounded-full font-display font-black text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                      plan.popular
                        ? 'bg-[#D7FF00] hover:bg-white text-black shadow-[0_0_20px_rgba(215,255,0,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]'
                        : 'bg-[#1a1a1a] hover:bg-white hover:text-black text-white border border-white/10'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-[10px] text-gray-500 text-center mt-3 font-mono">
                    Includes 14-day money-back guarantee • No long contracts
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* Guarantee Seal */}
        <div className="mt-12 text-center flex items-center justify-center gap-2 text-xs text-gray-400">
          <Shield className="w-4 h-4 text-[#D7FF00]" />
          <span>All memberships include a 14-day zero-risk trial period and seamless pauses.</span>
        </div>

      </div>
    </section>
  );
};
