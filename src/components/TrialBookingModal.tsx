import React, { useState } from 'react';
import { X, CheckCircle2, QrCode, Calendar, Clock, Sparkles, ArrowRight, ShieldCheck, Dumbbell, User, Phone, Mail } from 'lucide-react';
import { PROGRAMS_DATA, GYM_CONFIG } from '../data/gymData';

interface TrialBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProgram?: string;
}

export const TrialBookingModal: React.FC<TrialBookingModalProps> = ({
  isOpen,
  onClose,
  defaultProgram
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    goal: 'Build Muscle & Strength',
    program: defaultProgram || 'Personal Training',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    timeSlot: '07:00 AM - Morning Prime',
    experienceLevel: 'Intermediate Lifter'
  });

  const [passCode, setPassCode] = useState('FL-PASS-' + Math.floor(1000 + Math.random() * 9000));
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      const newErrors: Record<string, string> = {};
      if (!formData.name.trim()) newErrors.name = 'Please provide your full name';
      if (!formData.phone.trim()) newErrors.phone = 'Please provide a valid phone number';
      if (!formData.email.trim()) newErrors.email = 'Please provide a valid email';

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      setErrors({});
      setPassCode('FL-PASS-' + Math.floor(1000 + Math.random() * 9000));
      setStep(3);
    }
  };

  const handleResetAndClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div
        className="relative max-w-xl w-full bg-[#121215] border border-[#27272a] rounded-3xl overflow-hidden shadow-2xl my-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="p-6 sm:px-8 border-b border-white/10 flex items-center justify-between bg-[#111111]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D7FF00] text-black flex items-center justify-center font-black">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-black italic uppercase text-white tracking-tight">
                FREE 1-DAY VIP PASS
              </h3>
              <p className="text-[11px] text-gray-400 font-mono tracking-wider">
                FITNESSLIFE ATHLETIC STUDIOS
              </p>
            </div>
          </div>

          <button
            onClick={handleResetAndClose}
            className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-white/10 text-gray-400 hover:text-white hover:border-white/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Multi-Step Content */}
        <div className="p-6 sm:p-8 bg-[#0d0d0d]">
          
          {/* Progress Indicator */}
          {step < 3 && (
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center ${
                  step >= 1 ? 'bg-[#D7FF00] text-black' : 'bg-[#1a1a1a] text-gray-500 border border-white/10'
                }`}>1</span>
                <span className="text-xs font-black uppercase text-gray-300 tracking-wider">Goal & Track</span>
              </div>
              <div className="h-0.5 w-12 bg-white/10" />
              <div className="flex items-center gap-2">
                <span className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center ${
                  step >= 2 ? 'bg-[#D7FF00] text-black' : 'bg-[#1a1a1a] text-gray-500 border border-white/10'
                }`}>2</span>
                <span className="text-xs font-black uppercase text-gray-300 tracking-wider">Schedule & Contact</span>
              </div>
            </div>
          )}

          {/* STEP 1: Goal & Program Selection */}
          {step === 1 && (
            <form onSubmit={handleNextStep} className="space-y-5">
              <div>
                <label className="text-xs font-bold uppercase text-gray-300 block mb-2 tracking-wider">
                  Select Your Primary Objective:
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    'Build Muscle & Strength',
                    'Weight Loss & Fat Reduction',
                    'Functional Fitness & Mobility',
                    'Women\'s Strength & Tone',
                    'Beginner Gym Foundations',
                    'Athletic Power & Conditioning'
                  ].map((goalOption) => (
                    <button
                      type="button"
                      key={goalOption}
                      onClick={() => setFormData({ ...formData, goal: goalOption })}
                      className={`p-3.5 rounded-2xl text-xs font-bold text-left border transition-all cursor-pointer ${
                        formData.goal === goalOption
                          ? 'bg-[#D7FF00] text-black border-[#D7FF00] font-black'
                          : 'bg-[#141414] text-gray-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {goalOption}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-gray-300 block mb-2 tracking-wider">
                  Preferred Training Program Track:
                </label>
                <select
                  value={formData.program}
                  onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#141414] border border-white/10 focus:border-[#D7FF00] text-sm text-white focus:outline-none"
                >
                  {PROGRAMS_DATA.map((p) => (
                    <option key={p.id} value={p.name}>{p.name} ({p.category})</option>
                  ))}
                  <option value="Independent Floor Workout">Independent Floor Workout (Self-Guided)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-gray-300 block mb-2 tracking-wider">
                  Your Current Gym Experience:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Total Beginner', 'Intermediate Lifter', 'Advanced Athlete'].map((lvl) => (
                    <button
                      type="button"
                      key={lvl}
                      onClick={() => setFormData({ ...formData, experienceLevel: lvl })}
                      className={`p-3 rounded-xl text-xs font-bold text-center border transition-all cursor-pointer ${
                        formData.experienceLevel === lvl
                          ? 'bg-[#1a1a1a] text-[#D7FF00] border-[#D7FF00]'
                          : 'bg-[#141414] text-gray-400 border-white/10'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#D7FF00]/20 transition-all"
              >
                <span>CONTINUE TO TIME SLOT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* STEP 2: Contact Info & Slot */}
          {step === 2 && (
            <form onSubmit={handleNextStep} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                    Full Name <span className="text-[#D7FF00]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jordan Mitchell"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#141414] border border-white/10 focus:border-[#D7FF00] text-sm text-white focus:outline-none"
                    />
                  </div>
                  {errors.name && <p className="text-[11px] text-rose-400">{errors.name}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                    Phone Number <span className="text-[#D7FF00]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#141414] border border-white/10 focus:border-[#D7FF00] text-sm text-white focus:outline-none"
                    />
                  </div>
                  {errors.phone && <p className="text-[11px] text-rose-400">{errors.phone}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                    Email Address <span className="text-[#D7FF00]">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      placeholder="jordan@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#141414] border border-white/10 focus:border-[#D7FF00] text-sm text-white focus:outline-none"
                    />
                  </div>
                  {errors.email && <p className="text-[11px] text-rose-400">{errors.email}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                    Preferred Visit Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-white/10 focus:border-[#D7FF00] text-sm text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                    Arrival Time Window
                  </label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-white/10 focus:border-[#D7FF00] text-sm text-white focus:outline-none"
                  >
                    <option value="06:00 AM - Early Riser">06:00 AM – Early Riser</option>
                    <option value="08:00 AM - Morning Prime">08:00 AM – Morning Prime</option>
                    <option value="12:00 PM - Midday Lunch">12:00 PM – Midday Lunch</option>
                    <option value="05:30 PM - Evening Prime">05:30 PM – Evening Prime</option>
                    <option value="07:30 PM - Night Session">07:30 PM – Night Session</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3.5 rounded-full bg-[#1a1a1a] text-gray-300 hover:text-white border border-white/10 text-xs font-bold uppercase cursor-pointer"
                >
                  BACK
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-full bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#D7FF00]/25 transition-all"
                >
                  <span>GENERATE DIGITAL VIP PASS</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Generated Digital Guest Pass Card */}
          {step === 3 && (
            <div className="space-y-6 text-center animate-in zoom-in-95 duration-300">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                <CheckCircle2 className="w-4 h-4" />
                <span>PASS CONFIRMED & RESERVED</span>
              </div>

              {/* Digital Pass Ticket Card */}
              <div className="p-6 rounded-3xl bg-[#111111] border-2 border-[#D7FF00] shadow-[0_0_35px_rgba(215,255,0,0.15)] text-left relative overflow-hidden">
                <div className="flex justify-between items-start border-b border-white/10 pb-4 mb-4">
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase">GUEST PASS HOLDER</span>
                    <h4 className="font-display text-2xl font-black italic uppercase text-white">
                      {formData.name}
                    </h4>
                    <span className="text-xs text-[#D7FF00] font-mono font-bold">
                      {formData.program}
                    </span>
                  </div>

                  {/* QR Graphic Mockup */}
                  <div className="w-16 h-16 bg-white p-1 rounded-2xl flex items-center justify-center">
                    <QrCode className="w-14 h-14 text-black" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div>
                    <span className="text-gray-500 block text-[10px]">PASS NUMBER</span>
                    <span className="text-white font-bold">{passCode}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[10px]">SCHEDULED DATE</span>
                    <span className="text-white font-bold">{formData.date}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[10px]">TIME WINDOW</span>
                    <span className="text-gray-300">{formData.timeSlot}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[10px]">STUDIO LOCATION</span>
                    <span className="text-gray-300">Metro Blvd Suite 100</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#141414] border border-white/10 text-xs text-gray-400 text-left space-y-1">
                <p className="font-bold text-white uppercase text-[11px]">What to Bring for Your Session:</p>
                <p>• Clean indoor athletic training shoes</p>
                <p>• Comfortable gym apparel & water bottle (Lockers & towels provided)</p>
                <p>• Show this digital pass or your name at the reception desk</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleResetAndClose}
                  className="w-full py-4 rounded-full bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs uppercase tracking-widest cursor-pointer transition-all shadow-lg"
                >
                  DONE & RETURN TO SITE
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
