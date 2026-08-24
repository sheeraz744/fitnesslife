import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StatsStrip } from './components/StatsStrip';
import { AboutSection } from './components/AboutSection';
import { ProgramsSection } from './components/ProgramsSection';
import { FeaturedProgram } from './components/FeaturedProgram';
import { TrainersSection } from './components/TrainersSection';
import { WhySection } from './components/WhySection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { ResultsSection } from './components/ResultsSection';
import { MembershipSection } from './components/MembershipSection';
import { BmiCalculator } from './components/BmiCalculator';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CtaSection } from './components/CtaSection';
import { ContactSection } from './components/ContactSection';
import { LocationMapSection } from './components/LocationMapSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { TrialBookingModal } from './components/TrialBookingModal';
import { ProgramDetailModal } from './components/ProgramDetailModal';
import { Program, Trainer, MembershipPlan } from './data/gymData';

export default function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [selectedProgramForTrial, setSelectedProgramForTrial] = useState<string>('Personal Training');
  const [activeDetailProgram, setActiveDetailProgram] = useState<Program | null>(null);

  // Handlers for interactive cross-component flows
  const handleOpenGeneralTrial = () => {
    setSelectedProgramForTrial('Personal Training');
    setTrialModalOpen(true);
  };

  const handleOpenTrialWithProgram = (programName: string) => {
    setSelectedProgramForTrial(programName);
    setTrialModalOpen(true);
  };

  const handleBookTrainer = (trainer: Trainer) => {
    setSelectedProgramForTrial(`1-on-1 with Coach ${trainer.name}`);
    setTrialModalOpen(true);
  };

  const handleSelectPlan = (plan: MembershipPlan, billingCycle: string) => {
    setSelectedProgramForTrial(`${plan.name} Tier (${billingCycle.toUpperCase()})`);
    setTrialModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col selection:bg-[#D7FF00] selection:text-black">
      {/* 1. Sticky Premium Header */}
      <Header onOpenTrialModal={handleOpenGeneralTrial} />

      {/* Main Page Flow strictly structured for highest conversion */}
      <main className="flex-1">
        {/* 2. High-Impact Hero Section */}
        <Hero onOpenTrialModal={handleOpenGeneralTrial} />

        {/* 3. Trust Statistics Strip */}
        <StatsStrip />

        {/* 4. Editorial About Section */}
        <AboutSection onOpenTrialModal={handleOpenGeneralTrial} />

        {/* 5. Programs / Training Paths */}
        <ProgramsSection
          onSelectProgram={(program) => setActiveDetailProgram(program)}
          onOpenTrialWithProgram={handleOpenTrialWithProgram}
        />

        {/* 6. Featured Training Experience ("TRAIN WITH PURPOSE.") */}
        <FeaturedProgram onOpenTrialModal={handleOpenGeneralTrial} />

        {/* 7. Expert Trainers Section */}
        <TrainersSection onBookTrainer={handleBookTrainer} />

        {/* 8. Why Fitnesslife (01-04 Feature Blocks) */}
        <WhySection onOpenTrialModal={handleOpenGeneralTrial} />

        {/* 9. Facilities & Hardware Gallery */}
        <FacilitiesSection />

        {/* 10. Transformation & Results Section */}
        <ResultsSection onOpenTrialModal={handleOpenGeneralTrial} />

        {/* 11. Membership Plans & Pricing */}
        <MembershipSection onSelectPlan={handleSelectPlan} />

        {/* Interactive Utility: Fitness & Calorie Target Calculator */}
        <BmiCalculator onOpenTrialWithProgram={handleOpenTrialWithProgram} />

        {/* 12. Verified Member Testimonials */}
        <TestimonialsSection />

        {/* 13. Strong Final CTA Section */}
        <CtaSection onOpenTrialModal={handleOpenGeneralTrial} />

        {/* 14. Contact & Consultation Lead Form */}
        <ContactSection initialProgram={selectedProgramForTrial} />

        {/* 15. Flagship Studio Location & Map */}
        <LocationMapSection />

        {/* Frequently Asked Questions */}
        <FaqSection onOpenTrialModal={handleOpenGeneralTrial} />
      </main>

      {/* 16. Sophisticated Dark Footer */}
      <Footer />

      {/* Interactive Modals */}
      <TrialBookingModal
        isOpen={trialModalOpen}
        onClose={() => setTrialModalOpen(false)}
        defaultProgram={selectedProgramForTrial}
      />

      <ProgramDetailModal
        program={activeDetailProgram}
        onClose={() => setActiveDetailProgram(null)}
        onBookProgramTrial={handleOpenTrialWithProgram}
      />
    </div>
  );
}
