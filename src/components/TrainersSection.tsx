import React from 'react';
import { Award, Calendar, ArrowRight, Quote } from 'lucide-react';
import { TRAINERS_DATA, Trainer } from '../data/gymData';

interface TrainersSectionProps {
  onBookTrainer: (trainer: Trainer) => void;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({ onBookTrainer }) => {
  return (
    <section id="trainers" className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
              <span>FACILITY FACULTY</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
              MEET YOUR <br className="hidden sm:block" />
              <span className="text-[#D7FF00]">COACHES</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg mt-3">
              Experienced, accredited professionals who care deeply about your biomechanics, longevity, and progress.
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <div className="px-5 py-2.5 rounded-xl bg-[#111111] border border-white/10 text-center">
              <span className="text-xs font-mono text-[#D7FF00] font-bold block">100% CSCS / NASM</span>
              <span className="text-[10px] uppercase tracking-widest text-gray-400">Accredited Staff</span>
            </div>
          </div>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRAINERS_DATA.map((trainer) => (
            <div
              key={trainer.id}
              id={`trainer-card-${trainer.id}`}
              className="group rounded-2xl bg-[#111111] border border-white/10 hover:border-[#D7FF00]/60 transition-all duration-300 overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 shadow-xl"
            >
              {/* Trainer Portrait */}
              <div className="relative h-72 w-full overflow-hidden bg-[#1a1a1a]">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 contrast-110 group-hover:scale-105 transition-all duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />

                {/* Experience Badge */}
                <div className="absolute top-3.5 left-3.5 bg-black/85 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-mono text-[#D7FF00] font-bold">
                  {trainer.experience}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div>
                    <h3 className="font-display text-xl font-black italic uppercase text-white tracking-tight group-hover:text-[#D7FF00] transition-colors">
                      {trainer.name}
                    </h3>
                    <p className="text-xs font-bold text-[#D7FF00] uppercase tracking-widest">
                      {trainer.role}
                    </p>
                  </div>

                  <p className="text-xs text-gray-300 font-medium">
                    Specialty: <span className="text-gray-400 font-normal">{trainer.specialization}</span>
                  </p>

                  <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed pt-1">
                    {trainer.bio}
                  </p>

                  {/* Certifications Badges */}
                  <div className="pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {trainer.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="text-[9px] uppercase tracking-widest font-mono px-2 py-0.5 rounded bg-[#1a1a1a] border border-white/5 text-gray-300"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  {trainer.quote && (
                    <div className="pt-2 border-t border-white/10">
                      <p className="text-[11px] italic text-gray-400 leading-snug flex gap-1.5 items-start">
                        <Quote className="w-3 h-3 text-[#D7FF00] shrink-0 mt-0.5" />
                        <span>"{trainer.quote}"</span>
                      </p>
                    </div>
                  )}
                </div>

                {/* Consultation Trigger */}
                <button
                  onClick={() => onBookTrainer(trainer)}
                  className="w-full mt-3 bg-[#1a1a1a] group-hover:bg-[#D7FF00] text-white group-hover:text-black font-display font-black text-xs uppercase tracking-widest py-3 rounded-full border border-white/10 group-hover:border-[#D7FF00] flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>CONSULT WITH {trainer.name.split(' ')[0]}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
