import React, { useState } from 'react';
import { Calculator, ArrowRight, Activity, Target, Flame, Sparkles } from 'lucide-react';

interface BmiCalculatorProps {
  onOpenTrialWithProgram: (programName: string) => void;
}

export const BmiCalculator: React.FC<BmiCalculatorProps> = ({ onOpenTrialWithProgram }) => {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('imperial');
  const [height, setHeight] = useState<number>(68); // 5 ft 8 in (inches) or cm (172)
  const [weight, setWeight] = useState<number>(170); // lbs or kg
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [goal, setGoal] = useState<'build-muscle' | 'lose-fat' | 'functional-health' | 'shred-tone'>('build-muscle');
  const [activity, setActivity] = useState<'sedentary' | 'moderate' | 'active'>('moderate');

  // Calculation
  const calculateMetrics = () => {
    let bmi = 0;
    let weightKg = weight;
    let heightM = height / 100;

    if (unit === 'imperial') {
      // weight in lbs, height in inches
      bmi = (weight / (height * height)) * 703;
      weightKg = weight * 0.453592;
      heightM = height * 0.0254;
    } else {
      bmi = weight / (heightM * heightM);
    }

    // BMR estimate using Mifflin-St Jeor
    let bmr = (10 * weightKg) + (6.25 * (heightM * 100)) - (5 * 30);
    bmr = gender === 'male' ? bmr + 5 : bmr - 161;

    // Activity multiplier
    const actMultiplier = activity === 'sedentary' ? 1.2 : activity === 'moderate' ? 1.45 : 1.7;
    let tdee = Math.round(bmr * actMultiplier);

    // Goal adjust
    let targetCalories = tdee;
    let recommendedTrack = "Strength & Muscle";

    if (goal === 'build-muscle') {
      targetCalories = tdee + 350;
      recommendedTrack = "Strength & Muscle";
    } else if (goal === 'lose-fat') {
      targetCalories = Math.max(1400, tdee - 450);
      recommendedTrack = "Weight Loss & Conditioning";
    } else if (goal === 'shred-tone') {
      targetCalories = tdee - 200;
      recommendedTrack = "Women's Strength & Tone";
    } else {
      targetCalories = tdee;
      recommendedTrack = "Functional Fitness";
    }

    let bmiCategory = "Normal Range";
    let bmiColor = "text-emerald-400";
    if (bmi < 18.5) {
      bmiCategory = "Underweight";
      bmiColor = "text-amber-400";
    } else if (bmi >= 25 && bmi < 30) {
      bmiCategory = "Overweight (High Muscle/Mass)";
      bmiColor = "text-yellow-400";
    } else if (bmi >= 30) {
      bmiCategory = "Obese Range";
      bmiColor = "text-rose-400";
    }

    return {
      bmi: bmi.toFixed(1),
      bmiCategory,
      bmiColor,
      targetCalories,
      recommendedTrack
    };
  };

  const metrics = calculateMetrics();

  return (
    <section className="py-20 lg:py-28 bg-[#080808] relative overflow-hidden border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Input Form */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="text-[#D7FF00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#D7FF00]"></span>
                <span>INTERACTIVE ASSESSMENT</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
                FITNESS & CALORIC <br />
                <span className="text-[#D7FF00]">GOAL CALCULATOR</span>
              </h2>
              <p className="text-gray-400 text-sm sm:text-base mt-4 leading-relaxed">
                Input your biometric parameters to estimate your baseline metabolic energy and find the ideal training program suited to your physiology.
              </p>
            </div>

            {/* Units Toggle */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 uppercase font-mono">Units:</span>
              <div className="inline-flex rounded-full bg-[#111111] p-1 border border-white/10">
                <button
                  onClick={() => {
                    setUnit('imperial');
                    setHeight(68);
                    setWeight(170);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer ${
                    unit === 'imperial' ? 'bg-[#D7FF00] text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  US (in / lbs)
                </button>
                <button
                  onClick={() => {
                    setUnit('metric');
                    setHeight(175);
                    setWeight(75);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer ${
                    unit === 'metric' ? 'bg-[#D7FF00] text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Metric (cm / kg)
                </button>
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Height */}
              <div className="p-5 rounded-2xl bg-[#111111] border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                    Height ({unit === 'imperial' ? 'Inches' : 'cm'})
                  </label>
                  <span className="font-mono text-sm font-black text-[#D7FF00]">
                    {height} {unit === 'imperial' ? `in (${Math.floor(height / 12)}'${height % 12}")` : 'cm'}
                  </span>
                </div>
                <input
                  type="range"
                  min={unit === 'imperial' ? 55 : 140}
                  max={unit === 'imperial' ? 84 : 215}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-[#D7FF00] bg-zinc-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              {/* Weight */}
              <div className="p-5 rounded-2xl bg-[#111111] border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase text-gray-300 tracking-wider">
                    Weight ({unit === 'imperial' ? 'lbs' : 'kg'})
                  </label>
                  <span className="font-mono text-sm font-black text-[#D7FF00]">
                    {weight} {unit === 'imperial' ? 'lbs' : 'kg'}
                  </span>
                </div>
                <input
                  type="range"
                  min={unit === 'imperial' ? 90 : 40}
                  max={unit === 'imperial' ? 320 : 150}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full accent-[#D7FF00] bg-zinc-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              {/* Goal Selector */}
              <div className="sm:col-span-2 p-5 rounded-2xl bg-[#111111] border border-white/10">
                <label className="text-xs font-bold uppercase text-gray-300 block mb-3 tracking-wider">
                  Primary Fitness Objective
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'build-muscle', label: 'Hypertrophy & Strength' },
                    { id: 'lose-fat', label: 'Fat Loss & Cardio' },
                    { id: 'shred-tone', label: 'Tone & Athletic' },
                    { id: 'functional-health', label: 'Mobility & Health' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setGoal(item.id as any)}
                      className={`p-3 rounded-xl text-xs font-bold text-center border transition-all cursor-pointer ${
                        goal === item.id
                          ? 'bg-[#D7FF00] text-black border-[#D7FF00]'
                          : 'bg-[#1a1a1a] text-gray-300 border-white/10 hover:border-white/20'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Right: Results Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl p-6 sm:p-8 bg-[#111111] border border-white/10 shadow-2xl relative overflow-hidden space-y-6">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-gray-400">YOUR BIOMETRIC ESTIMATE</span>
                <span className="text-xs font-black text-[#D7FF00] bg-[#D7FF00]/10 px-2.5 py-0.5 rounded-full border border-[#D7FF00]/30 font-mono">
                  REAL-TIME CALC
                </span>
              </div>

              {/* Metric Highlights */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#1a1a1a] border border-white/10">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">
                    Body Mass Index
                  </span>
                  <span className="font-display font-black italic text-4xl text-white">
                    {metrics.bmi}
                  </span>
                  <p className={`text-xs font-semibold mt-1 ${metrics.bmiColor}`}>
                    {metrics.bmiCategory}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#1a1a1a] border border-white/10">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">
                    Target Daily Calories
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-black italic text-4xl text-[#D7FF00]">
                      {metrics.targetCalories}
                    </span>
                    <span className="text-[10px] text-gray-400 uppercase">kcal</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Based on your objective
                  </p>
                </div>
              </div>

              {/* Recommended Program */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#18181a] to-[#111111] border border-[#D7FF00]/40 space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D7FF00]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#D7FF00]">
                    RECOMMENDED PROGRAM TRACK:
                  </span>
                </div>
                <h3 className="font-display text-2xl font-black italic uppercase text-white">
                  {metrics.recommendedTrack}
                </h3>
                <p className="text-xs text-gray-400">
                  Engineered to deliver optimal progressive stimulus for your current biometric markers.
                </p>
              </div>

              {/* Action */}
              <button
                onClick={() => onOpenTrialWithProgram(metrics.recommendedTrack)}
                className="w-full py-4 rounded-full bg-[#D7FF00] hover:bg-white text-black font-display font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(215,255,0,0.25)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all cursor-pointer"
              >
                <span>BOOK TRIAL FOR THIS TRACK</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
