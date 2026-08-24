import React, { useState } from 'react';
import { GYM_CONFIG, PROGRAMS_DATA } from '../data/gymData';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, MessageSquare, Instagram, Facebook, Video } from 'lucide-react';

interface ContactSectionProps {
  initialProgram?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialProgram }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    fitnessGoal: 'Build Muscle & Strength',
    preferredProgram: initialProgram || 'Personal Training',
    contactMethod: 'Phone Call',
    preferredTime: 'Morning (6 AM - 10 AM)',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.replace(/\D/g, '').length < 7) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden border-t border-white/10">
      {/* Background glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#D7FF00] opacity-[0.02] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
            START YOUR <br />
            <span className="text-[#D7FF00]">FITNESS JOURNEY</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mt-4">
            Fill out the consultation form below, or reach out directly to schedule a walk-through and complimentary movement diagnostic.
          </p>
        </div>

        {/* Grid: Form (Left 7 cols) & Studio Info (Right 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Form Container */}
          <div className="lg:col-span-7 bg-[#111111] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
            {submitted ? (
              <div className="text-center py-12 space-y-6 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-[#D7FF00]/10 border-2 border-[#D7FF00] text-[#D7FF00] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-3xl font-black italic uppercase text-white">
                    CONSULTATION REQUEST RECEIVED!
                  </h3>
                  <p className="text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. A senior Fitnesslife coach will contact you via <strong className="text-[#D7FF00]">{formData.contactMethod}</strong> within 2 hours to confirm your preferred session.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#1a1a1a] border border-white/10 text-xs text-gray-400 max-w-md mx-auto text-left space-y-1 font-mono">
                  <p><span className="text-gray-500">PROGRAM:</span> {formData.preferredProgram}</p>
                  <p><span className="text-gray-500">GOAL:</span> {formData.fitnessGoal}</p>
                  <p><span className="text-gray-500">SLOT:</span> {formData.preferredTime}</p>
                </div>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      phone: '',
                      email: '',
                      fitnessGoal: 'Build Muscle & Strength',
                      preferredProgram: 'Personal Training',
                      contactMethod: 'Phone Call',
                      preferredTime: 'Morning (6 AM - 10 AM)',
                      message: ''
                    });
                  }}
                  className="bg-[#1a1a1a] hover:bg-white hover:text-black text-gray-200 border border-white/10 text-xs font-display font-black uppercase tracking-widest px-8 py-3.5 rounded-full cursor-pointer transition-all"
                >
                  SUBMIT ANOTHER INQUIRY
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-white/10 pb-4 flex items-center justify-between">
                  <h3 className="font-display text-xl font-black italic uppercase text-white">
                    FREE CONSULTATION & TRIAL INQUIRY
                  </h3>
                  <span className="text-[10px] font-mono uppercase text-[#D7FF00] bg-[#D7FF00]/10 px-2.5 py-0.5 rounded-full border border-[#D7FF00]/30 font-bold">
                    NO OBLIGATION
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                      Full Name <span className="text-[#D7FF00]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alexander Cole"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                        errors.fullName ? 'border-rose-500' : 'border-white/10 focus:border-[#D7FF00]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                      Phone Number <span className="text-[#D7FF00]">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                        errors.phone ? 'border-rose-500' : 'border-white/10 focus:border-[#D7FF00]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                      Email Address <span className="text-[#D7FF00]">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="alexander@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                        errors.email ? 'border-rose-500' : 'border-white/10 focus:border-[#D7FF00]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Fitness Goal */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                      Primary Fitness Goal
                    </label>
                    <select
                      value={formData.fitnessGoal}
                      onChange={(e) => setFormData({ ...formData, fitnessGoal: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-white/10 focus:border-[#D7FF00] text-sm text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Build Muscle & Strength">Build Muscle & Strength</option>
                      <option value="Weight Loss & Fat Reduction">Weight Loss & Fat Reduction</option>
                      <option value="Functional Performance & Mobility">Functional Performance & Mobility</option>
                      <option value="Beginner Foundation & Form">Beginner Foundation & Form</option>
                      <option value="Women's Strength & Conditioning">Women's Strength & Conditioning</option>
                      <option value="Athletic Speed & Sports Conditioning">Athletic Speed & Sports Conditioning</option>
                    </select>
                  </div>

                  {/* Preferred Program */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                      Preferred Program
                    </label>
                    <select
                      value={formData.preferredProgram}
                      onChange={(e) => setFormData({ ...formData, preferredProgram: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-white/10 focus:border-[#D7FF00] text-sm text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      {PROGRAMS_DATA.map((p) => (
                        <option key={p.id} value={p.name}>{p.name}</option>
                      ))}
                      <option value="Undecided / Open to Recommendation">Undecided / Need Coach Advice</option>
                    </select>
                  </div>

                  {/* Preferred Contact Method */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                      Preferred Contact Method
                    </label>
                    <select
                      value={formData.contactMethod}
                      onChange={(e) => setFormData({ ...formData, contactMethod: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-white/10 focus:border-[#D7FF00] text-sm text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Phone Call">Phone Call</option>
                      <option value="WhatsApp / SMS">WhatsApp / SMS</option>
                      <option value="Email">Email</option>
                    </select>
                  </div>

                  {/* Preferred Time */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                      Best Time to Reach / Visit
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-white/10 focus:border-[#D7FF00] text-sm text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Morning (6:00 AM - 10:00 AM)">Morning (6:00 AM - 10:00 AM)</option>
                      <option value="Midday (11:00 AM - 2:00 PM)">Midday (11:00 AM - 2:00 PM)</option>
                      <option value="Evening (5:00 PM - 8:30 PM)">Evening (5:00 PM - 8:30 PM)</option>
                      <option value="Weekend Morning">Weekend Morning</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                      Questions or Medical / Injury History (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about any previous injuries, lifting experience, or specific questions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-white/10 focus:border-[#D7FF00] text-sm text-white placeholder-gray-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(215,255,0,0.3)] hover:shadow-[0_0_35px_rgba(255,255,255,0.4)] transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      PROCESSING...
                    </span>
                  ) : (
                    <>
                      <span>REQUEST A FREE CONSULTATION</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Studio Contact & Location Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact Card */}
            <div className="p-8 rounded-3xl bg-[#111111] border border-white/10 shadow-xl space-y-6">
              <h3 className="font-display text-2xl font-black italic uppercase text-white tracking-tight">
                STUDIO INFORMATION
              </h3>

              <div className="space-y-4 text-sm">
                
                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#D7FF00] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block">Direct Studio Line:</span>
                    <a href={`tel:${GYM_CONFIG.contact.phone}`} className="text-white font-bold hover:text-[#D7FF00] transition-colors">
                      {GYM_CONFIG.contact.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#D7FF00] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block">Member Support & Inquiries:</span>
                    <a href={`mailto:${GYM_CONFIG.contact.email}`} className="text-white font-bold hover:text-[#D7FF00] transition-colors">
                      {GYM_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#D7FF00] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block">Physical Location:</span>
                    <p className="text-white font-medium">
                      {GYM_CONFIG.contact.address} <br />
                      {GYM_CONFIG.contact.cityStateZip}
                    </p>
                    <span className="text-[11px] text-[#D7FF00] mt-0.5 block font-mono">
                      {GYM_CONFIG.contact.landmark}
                    </span>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#D7FF00] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block">Operating Hours:</span>
                    <p className="text-gray-200 text-xs mt-1">
                      {GYM_CONFIG.contact.hours.weekdays} <br />
                      {GYM_CONFIG.contact.hours.saturday} <br />
                      {GYM_CONFIG.contact.hours.sunday}
                    </p>
                  </div>
                </div>

              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-white/10">
                <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-3">FOLLOW FITNESSLIFE</span>
                <div className="flex items-center gap-3">
                  <a
                    href={GYM_CONFIG.contact.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-white/10 hover:border-[#D7FF00] hover:text-[#D7FF00] text-gray-300 flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={GYM_CONFIG.contact.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-white/10 hover:border-[#D7FF00] hover:text-[#D7FF00] text-gray-300 flex items-center justify-center transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href={GYM_CONFIG.contact.socials.tiktok}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-white/10 hover:border-[#D7FF00] hover:text-[#D7FF00] text-gray-300 flex items-center justify-center transition-colors font-bold text-xs font-mono"
                  >
                    TT
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
