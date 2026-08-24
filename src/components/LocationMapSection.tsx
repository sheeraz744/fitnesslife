import React from 'react';
import { GYM_CONFIG } from '../data/gymData';
import { MapPin, Navigation, Car, Train, Clock, Phone, ExternalLink } from 'lucide-react';

export const LocationMapSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#080808] relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-[#111111] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-xl">
            <div className="space-y-4">
              <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
                <span>FLAGSHIP STUDIO</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black italic uppercase tracking-tighter text-white">
                VISIT FITNESSLIFE
              </h2>

              <p className="text-sm text-gray-400 leading-relaxed">
                Conveniently situated in the Metro Athletic District with direct street-level access, private secured locker rooms, and dedicated parking.
              </p>

              <div className="pt-2 space-y-3 text-xs">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#1a1a1a] border border-white/10">
                  <Car className="w-4 h-4 text-[#D7FF00] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white uppercase block tracking-wider">Free Member Parking</span>
                    <span className="text-gray-400">40+ reserved stalls located behind building</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#1a1a1a] border border-white/10">
                  <Train className="w-4 h-4 text-[#D7FF00] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white uppercase block tracking-wider">Public Transit</span>
                    <span className="text-gray-400">2-minute walk from Central Metro Station</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Directions Action */}
            <div className="pt-4 border-t border-white/10">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs uppercase tracking-widest py-4 rounded-full flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#D7FF00]/15"
              >
                <Navigation className="w-4 h-4" />
                <span>GET DIRECTIONS ON GOOGLE MAPS</span>
              </a>
            </div>
          </div>

          {/* Right Styled Map Display */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-[#111111] border border-white/10 relative min-h-[360px] shadow-2xl flex items-center justify-center group">
            {/* Custom Atmospheric Dark Map Background Graphic */}
            <div className="absolute inset-0 bg-[#080808] bg-grid-pattern opacity-60" />
            
            {/* Map Roads & Contours Visualization */}
            <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path d="M-100,100 Q 200,300 800,150" stroke="#D7FF00" strokeWidth="4" fill="none" strokeDasharray="8 6" />
              <path d="M200,-50 L 350,600" stroke="#52525b" strokeWidth="6" fill="none" />
              <path d="M-50,400 L 900,350" stroke="#52525b" strokeWidth="4" fill="none" />
              <circle cx="50%" cy="50%" r="90" fill="none" stroke="#D7FF00" strokeWidth="1" strokeDasharray="4 4" className="animate-spin duration-10000" />
            </svg>

            {/* Centered Map Pin Card */}
            <div className="relative z-10 p-6 sm:p-8 rounded-3xl bg-[#080808]/95 backdrop-blur-md border border-[#D7FF00]/50 shadow-2xl max-w-sm text-center space-y-3 transform group-hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-[#D7FF00] text-black flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(215,255,0,0.4)]">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-black italic uppercase text-white tracking-tight">
                  FITNESSLIFE METRO
                </h3>
                <p className="text-xs text-gray-300 mt-1">
                  742 Evergreen Athletic Blvd, Suite 100
                </p>
                <p className="text-[11px] text-[#D7FF00] font-mono mt-0.5">
                  Open Today: 5:30 AM – 11:00 PM
                </p>
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-black text-gray-300 hover:text-black uppercase tracking-widest bg-[#1a1a1a] hover:bg-white px-5 py-2.5 rounded-full border border-white/10 transition-colors"
              >
                <span>OPEN IN MAPS</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
