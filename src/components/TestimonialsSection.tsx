import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/gymData';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  return (
    <section className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden border-b border-white/10">
      {/* Subtle Glow */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-[#D7FF00] opacity-[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
              <span>MEMBER VOICES</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
              WHAT OUR <br className="hidden sm:block" />
              <span className="text-[#D7FF00]">MEMBERS SAY</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg mt-4">
              Hear directly from everyday professionals and lifters who transformed their health and strength at Fitnesslife.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full bg-[#111111] hover:bg-white hover:text-black border border-white/10 text-gray-300 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full bg-[#111111] hover:bg-white hover:text-black border border-white/10 text-gray-300 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Grid (Desktop) and Slider (Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              id={`testimonial-card-${item.id}`}
              className="p-6 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D7FF00]/50 transition-all duration-300 flex flex-col justify-between space-y-6 hover:-translate-y-1 shadow-xl"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-1 text-[#D7FF00]">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D7FF00]" />
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed italic font-medium">
                  "{item.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-3.5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-[#D7FF00]/40"
                />
                <div>
                  <h3 className="font-display text-sm font-black italic uppercase text-white tracking-wide">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
                    <span className="text-[#D7FF00] font-bold">{item.goal}</span>
                    <span>•</span>
                    <span className="font-mono">{item.memberSince}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Verified Banner */}
        <div className="mt-12 flex items-center justify-center gap-3 text-xs text-gray-400">
          <ShieldCheck className="w-4 h-4 text-[#D7FF00]" />
          <span>Independent 4.9/5 aggregate rating verified via Google Reviews and studio check-ins.</span>
        </div>

      </div>
    </section>
  );
};
