import React from 'react';
import { Program } from '../data/gymData';
import { X, Check, Clock, Calendar, Flame, ArrowRight, ShieldCheck, Dumbbell } from 'lucide-react';

interface ProgramDetailModalProps {
  program: Program | null;
  onClose: () => void;
  onBookProgramTrial: (programName: string) => void;
}

export const ProgramDetailModal: React.FC<ProgramDetailModalProps> = ({
  program,
  onClose,
  onBookProgramTrial
}) => {
  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full bg-[#111111] border border-white/10 rounded-3xl overflow-hidden shadow-2xl my-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero Image in Modal */}
        <div className="relative h-64 sm:h-72 w-full bg-[#18181b]">
          <img
            src={program.image}
            alt={program.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/80 border border-white/10 text-white hover:text-[#D7FF00] hover:border-[#D7FF00]/50 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Category Badge */}
          <div className="absolute top-4 left-4 z-10 bg-[#080808]/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-mono font-bold uppercase tracking-widest text-[#D7FF00]">
            {program.category}
          </div>

          <div className="absolute bottom-4 left-6 right-6 z-10">
            <h3 className="font-display text-3xl sm:text-4xl font-black italic uppercase text-white tracking-tighter">
              {program.name}
            </h3>
            <p className="text-xs sm:text-sm text-gray-300">
              {program.tagline}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Quick Metric Badges */}
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-[#1a1a1a] border border-white/10 text-center">
              <Clock className="w-4 h-4 text-[#D7FF00] mx-auto mb-1" />
              <span className="text-[10px] text-gray-500 uppercase block font-mono">Session Length</span>
              <span className="font-bold text-white">{program.duration}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#1a1a1a] border border-white/10 text-center">
              <Flame className="w-4 h-4 text-[#D7FF00] mx-auto mb-1" />
              <span className="text-[10px] text-gray-500 uppercase block font-mono">Intensity Level</span>
              <span className="font-bold text-white">{program.intensity}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#1a1a1a] border border-white/10 text-center">
              <Calendar className="w-4 h-4 text-[#D7FF00] mx-auto mb-1" />
              <span className="text-[10px] text-gray-500 uppercase block font-mono">Frequency</span>
              <span className="font-bold text-white truncate block">{program.schedule.split('(')[0]}</span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Curriculum & Coaching Overview
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">
              {program.description}
            </p>
          </div>

          {/* Focus Points */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Key Developmental Targets:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {program.focus.map((item) => (
                <div key={item} className="flex items-center gap-2 p-3 rounded-xl bg-[#1a1a1a] border border-white/10 text-xs text-gray-200">
                  <Check className="w-3.5 h-3.5 text-[#D7FF00] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Action */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onClose();
                onBookProgramTrial(program.name);
              }}
              className="flex-1 py-4 rounded-full bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-[#D7FF00]/25 cursor-pointer transition-all"
            >
              <span>BOOK FREE 1-DAY TRIAL FOR {program.name.toUpperCase()}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
