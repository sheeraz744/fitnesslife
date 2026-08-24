import React, { useState } from 'react';
import { Maximize2, Sparkles, X, CheckCircle2 } from 'lucide-react';
import { FACILITIES_DATA, FacilityItem } from '../data/gymData';

export const FacilitiesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedFacility, setSelectedFacility] = useState<FacilityItem | null>(null);

  const categories = ['All', 'Strength', 'Functional', 'Cardio', 'Studio', 'Recovery'];

  const filteredFacilities = activeCategory === 'All'
    ? FACILITIES_DATA
    : FACILITIES_DATA.filter(f => f.category === activeCategory);

  return (
    <section id="facilities" className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
              <span>FACILITY & EQUIPMENT</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
              WORLD-CLASS <br className="hidden sm:block" />
              <span className="text-[#D7FF00]">TRAINING GROUND</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg mt-3">
              Over 12,000 sq ft of competition-grade barbells, calibrated steel, pneumatic resistance, sprint turf, and thermal recovery suites.
            </p>
          </div>

          {/* Amenities Badge */}
          <div className="flex items-center gap-2">
            <div className="px-5 py-2.5 rounded-xl bg-[#111111] border border-white/10 text-right">
              <span className="text-xs font-mono text-[#D7FF00] font-bold block">ELEIKO & ROGUE CERTIFIED</span>
              <span className="text-[10px] uppercase tracking-widest text-gray-400">Competition Standard</span>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-[#D7FF00] text-black shadow-[0_0_20px_rgba(215,255,0,0.35)]'
                  : 'bg-[#111111] text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetrical Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredFacilities.map((item, idx) => {
            // Assign varied spans for high-end editorial feel
            const colSpan = idx === 0 ? 'md:col-span-8' : idx === 1 ? 'md:col-span-4' : idx === 2 ? 'md:col-span-4' : idx === 3 ? 'md:col-span-4' : 'md:col-span-4';
            const heightClass = idx === 0 ? 'h-80 sm:h-96' : 'h-72 sm:h-80';

            return (
              <div
                key={item.id}
                id={`facility-card-${item.id}`}
                onClick={() => setSelectedFacility(item)}
                className={`group relative rounded-2xl overflow-hidden bg-[#111111] border border-white/10 hover:border-[#D7FF00]/60 transition-all duration-500 cursor-pointer shadow-xl ${colSpan} ${heightClass}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center filter brightness-90 group-hover:brightness-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/30 to-transparent" />

                {/* Top Category Badge */}
                <div className="absolute top-4 left-4 z-10 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-mono font-bold uppercase tracking-wider text-[#D7FF00]">
                  {item.category}
                </div>

                {/* Hover Expand Icon */}
                <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/80 border border-white/10 flex items-center justify-center text-gray-300 group-hover:text-[#D7FF00] group-hover:scale-110 transition-all">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-4 left-4 right-4 z-10 space-y-1">
                  <h3 className="font-display text-xl sm:text-2xl font-black italic uppercase text-white tracking-tight group-hover:text-[#D7FF00] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-300 line-clamp-1">
                    {item.description}
                  </p>
                  <p className="text-[10px] font-mono text-[#D7FF00] pt-1">
                    {item.specs}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox / Facility Inspection Modal */}
      {selectedFacility && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedFacility(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#111111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedFacility(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/80 border border-white/10 text-white hover:text-[#D7FF00] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-80 sm:h-96 w-full">
              <img
                src={selectedFacility.image}
                alt={selectedFacility.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-[#D7FF00] font-bold">
                  {selectedFacility.category} ZONE SPECIFICATION
                </span>
                <span className="text-xs text-gray-400">FITNESSLIFE METRO STUDIO</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-black italic uppercase text-white">
                {selectedFacility.title}
              </h3>

              <p className="text-sm text-gray-300 leading-relaxed">
                {selectedFacility.description}
              </p>

              <div className="p-4 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D7FF00] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase text-white block">Equipment Roster & Hardware:</span>
                  <span className="text-xs text-gray-400">{selectedFacility.specs}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
