import React from 'react';
import { Dumbbell, ArrowUp, Phone, Mail, MapPin, Clock, Instagram, Facebook, ArrowRight } from 'lucide-react';
import { GYM_CONFIG, PROGRAMS_DATA } from '../data/gymData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10 text-gray-400 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Newsletter & Brand Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10 items-start">
          
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <a href="#home" className="flex items-center gap-3 group inline-flex">
              <div className="w-11 h-11 rounded-full bg-[#D7FF00] flex items-center justify-center text-black font-black italic shadow-[0_0_15px_rgba(215,255,0,0.3)]">
                FL
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black italic text-2xl tracking-tighter text-white uppercase">
                  FITNESS<span className="text-[#D7FF00]">LIFE</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-gray-500 font-mono -mt-1 font-bold">
                  ATHLETIC TRAINING
                </span>
              </div>
            </a>

            <p className="text-sm text-gray-400 max-w-md leading-relaxed">
              Fitnesslife is a premier athletic facility engineered around progressive strength conditioning, certified biomechanical coaching, and measurable human performance.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={GYM_CONFIG.contact.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Fitnesslife Instagram"
                className="w-10 h-10 rounded-full bg-[#111111] border border-white/10 hover:border-[#D7FF00] hover:text-[#D7FF00] text-gray-400 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={GYM_CONFIG.contact.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Fitnesslife Facebook"
                className="w-10 h-10 rounded-full bg-[#111111] border border-white/10 hover:border-[#D7FF00] hover:text-[#D7FF00] text-gray-400 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={GYM_CONFIG.contact.socials.tiktok}
                target="_blank"
                rel="noreferrer"
                aria-label="Fitnesslife TikTok"
                className="w-10 h-10 rounded-full bg-[#111111] border border-white/10 hover:border-[#D7FF00] hover:text-[#D7FF00] text-gray-400 flex items-center justify-center transition-colors text-xs font-mono font-bold"
              >
                TT
              </a>
            </div>
          </div>

          {/* Quick Newsletter Signup (7 cols) */}
          <div className="lg:col-span-7 bg-[#111111] p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#D7FF00]">
                  WEEKLY STRENGTH PROTOCOL
                </span>
                <h3 className="font-display text-xl font-black italic uppercase text-white">
                  Get Free Training & Nutrition Guides
                </h3>
              </div>
              <span className="text-[11px] font-mono text-gray-500">NO SPAM. UNSUBSCRIBE ANYTIME.</span>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for subscribing to the Fitnesslife Strength Protocol!');
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                className="flex-1 px-4 py-3 rounded-full bg-[#1a1a1a] border border-white/10 focus:border-[#D7FF00] text-sm text-white placeholder-gray-500 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs uppercase tracking-widest px-7 py-3 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-all shrink-0 shadow-md shadow-[#D7FF00]/15"
              >
                <span>JOIN PROTOCOL</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Links Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-white/10 text-xs">
          
          {/* Column 1: Company */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-black italic uppercase text-white tracking-wider">
              COMPANY
            </h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-[#D7FF00] transition-colors">About Fitnesslife</a></li>
              <li><a href="#trainers" className="hover:text-[#D7FF00] transition-colors">Expert Coaches</a></li>
              <li><a href="#facilities" className="hover:text-[#D7FF00] transition-colors">Training Facilities</a></li>
              <li><a href="#results" className="hover:text-[#D7FF00] transition-colors">Success Stories</a></li>
              <li><a href="#why-us" className="hover:text-[#D7FF00] transition-colors">Why Fitnesslife</a></li>
            </ul>
          </div>

          {/* Column 2: Programs */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-black italic uppercase text-white tracking-wider">
              PROGRAMS
            </h4>
            <ul className="space-y-2">
              {PROGRAMS_DATA.map((p) => (
                <li key={p.id}>
                  <a href="#programs" className="hover:text-[#D7FF00] transition-colors truncate block">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Memberships & Hours */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-black italic uppercase text-white tracking-wider">
              MEMBERSHIP
            </h4>
            <ul className="space-y-2">
              <li><a href="#memberships" className="hover:text-[#D7FF00] transition-colors">Starter Access</a></li>
              <li><a href="#memberships" className="hover:text-[#D7FF00] transition-colors">Pro Athlete Tier</a></li>
              <li><a href="#memberships" className="hover:text-[#D7FF00] transition-colors">Elite 1-on-1 Coaching</a></li>
              <li><a href="#contact" className="hover:text-[#D7FF00] transition-colors">Corporate Memberships</a></li>
              <li><a href="#contact" className="hover:text-[#D7FF00] transition-colors">Guest Pass Inquiries</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-black italic uppercase text-white tracking-wider">
              STUDIO LOCATION
            </h4>
            <div className="space-y-2 text-gray-400">
              <p className="text-white font-medium">{GYM_CONFIG.contact.address}</p>
              <p>{GYM_CONFIG.contact.cityStateZip}</p>
              <p className="text-[#D7FF00] font-mono font-bold">{GYM_CONFIG.contact.phone}</p>
              <p>{GYM_CONFIG.contact.hours.weekdays.split(':')[0]}: 5:30 AM - 11 PM</p>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-400">
          <p>© {new Date().getFullYear()} Fitnesslife Athletic Centers. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <a href="#home" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#home" className="hover:text-gray-300 transition-colors">Terms of Membership</a>
            <a href="#home" className="hover:text-gray-300 transition-colors">Facility Rules</a>
            
            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-full bg-[#111111] border border-white/10 hover:border-[#D7FF00] text-gray-400 hover:text-[#D7FF00] flex items-center justify-center transition-colors cursor-pointer ml-2"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
