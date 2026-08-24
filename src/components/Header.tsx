import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Dumbbell, Phone, Clock } from 'lucide-react';
import { GYM_CONFIG } from '../data/gymData';

interface HeaderProps {
  onOpenTrialModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenTrialModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Simple active section detection
      const sections = ['home', 'about', 'programs', 'trainers', 'why-us', 'facilities', 'results', 'memberships', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Programs', href: '#programs', id: 'programs' },
    { label: 'Trainers', href: '#trainers', id: 'trainers' },
    { label: 'Why Us', href: '#why-us', id: 'why-us' },
    { label: 'Facilities', href: '#facilities', id: 'facilities' },
    { label: 'Results', href: '#results', id: 'results' },
    { label: 'Memberships', href: '#memberships', id: 'memberships' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080808]/90 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl shadow-black/80'
            : 'bg-gradient-to-b from-[#080808]/95 via-[#080808]/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            id="header-brand-logo"
            className="flex items-center gap-2.5 group"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="w-10 h-10 rounded-lg bg-[#111111] border border-white/10 group-hover:border-[#D7FF00] flex items-center justify-center transition-all duration-300 shadow-md group-hover:shadow-[0_0_20px_rgba(215,255,0,0.25)]">
              <Dumbbell className="w-5 h-5 text-[#D7FF00] transition-transform duration-300 group-hover:rotate-45" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black italic text-2xl tracking-tighter text-white flex items-center gap-1">
                FITNESS<span className="text-[#D7FF00]">LIFE</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-gray-400 font-bold -mt-1">
                ATHLETIC TRAINING
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-[#111111]/90 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  id={`nav-link-${link.id}`}
                  className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-200 relative ${
                    isActive
                      ? 'text-black bg-[#D7FF00] shadow-[0_0_15px_rgba(215,255,0,0.4)]'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${GYM_CONFIG.contact.phone}`}
              id="header-phone-link"
              className="text-xs font-semibold text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors tracking-wide"
            >
              <Phone className="w-3.5 h-3.5 text-[#D7FF00]" />
              <span className="hidden xl:inline">{GYM_CONFIG.contact.phone}</span>
            </a>
            <button
              id="header-trial-cta-btn"
              onClick={onOpenTrialModal}
              className="bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs tracking-widest uppercase px-6 py-2.5 rounded-full transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 shadow-[0_0_25px_rgba(215,255,0,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] cursor-pointer"
            >
              <span>BOOK A FREE TRIAL</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={onOpenTrialModal}
              id="mobile-quick-trial-btn"
              className="bg-[#D7FF00] text-black font-display font-black text-xs uppercase px-3.5 py-2 rounded-full tracking-wider"
            >
              FREE TRIAL
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-white bg-[#111111] border border-white/10 rounded-lg"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 z-40 bg-[#080808]/98 backdrop-blur-xl lg:hidden pt-24 px-6 pb-10 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200"
        >
          <div className="space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#D7FF00] mb-4 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-[#D7FF00]"></span>
              NAVIGATION
            </p>
            <div className="grid grid-cols-1 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  id={`mobile-link-${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#111111] border border-white/10 text-white hover:text-[#D7FF00] hover:border-[#D7FF00]/40 text-lg font-display font-black italic uppercase tracking-tight transition-all"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-gray-500" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrialModal();
              }}
              id="mobile-drawer-trial-cta"
              className="w-full bg-[#D7FF00] hover:bg-white text-black font-display font-black text-sm tracking-widest uppercase py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#D7FF00]/25"
            >
              <span>CLAIM FREE 1-DAY PASS</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-2 gap-3 text-xs text-gray-400">
              <div className="flex items-center gap-2 bg-[#111111] p-2.5 rounded-lg border border-white/10">
                <Clock className="w-4 h-4 text-[#D7FF00] shrink-0" />
                <span>5:30 AM – 11:00 PM</span>
              </div>
              <a
                href={`tel:${GYM_CONFIG.contact.phone}`}
                className="flex items-center gap-2 bg-[#111111] p-2.5 rounded-lg border border-white/10 text-gray-300"
              >
                <Phone className="w-4 h-4 text-[#D7FF00] shrink-0" />
                <span className="truncate">Call Studio</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
