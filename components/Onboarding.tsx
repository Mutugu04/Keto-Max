
import React, { useState } from 'react';
import { UserProfile, Gender, Goal, ActivityLevel, WorkType, FastingProtocol } from '../types';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: 25,
    gender: Gender.MALE,
    heightCm: 170,
    weightKg: 75,
    targetWeightKg: 70,
    goal: Goal.WEIGHT_LOSS,
    activityLevel: ActivityLevel.SEDENTARY,
    workType: WorkType.OFFICE,
    restrictions: [] as string[],
    location: 'Nigeria',
    fastingPreference: FastingProtocol.P16_8
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const calculateMacros = () => {
    // Mifflin-St Jeor
    let bmr = (10 * formData.weightKg) + (6.25 * formData.heightCm) - (5 * formData.age);
    bmr = formData.gender === Gender.MALE ? bmr + 5 : bmr - 161;
    
    const activityFactors: Record<ActivityLevel, number> = {
      [ActivityLevel.SEDENTARY]: 1.2,
      [ActivityLevel.LIGHTLY_ACTIVE]: 1.375,
      [ActivityLevel.MODERATELY_ACTIVE]: 1.55,
      [ActivityLevel.VERY_ACTIVE]: 1.725,
      [ActivityLevel.ATHLETE]: 1.9,
    };
    
    const tdee = bmr * activityFactors[formData.activityLevel];
    const deficit = formData.goal === Goal.WEIGHT_LOSS ? 500 : (formData.goal === Goal.MUSCLE_GAIN ? -300 : 0);
    const calorieTarget = Math.round(tdee - deficit);

    // Keto Macros: 70% Fat, 25% Protein, 5% Carbs
    const fat = Math.round((calorieTarget * 0.70) / 9);
    const protein = Math.round((calorieTarget * 0.25) / 4);
    const carbs = Math.round((calorieTarget * 0.05) / 4);

    const weightDiff = Math.abs(formData.weightKg - formData.targetWeightKg);
    const weeksToGoal = Math.ceil(weightDiff / 0.7); // 0.7kg/week safe rate

    const finalProfile: UserProfile = {
      ...formData,
      calorieTarget,
      macros: { fat, protein, carbs },
      dailyStepTarget: 8000,
      weeksToGoal
    };
    onComplete(finalProfile);
  };

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-forest">KetoMax AI</h1>
        <div className="text-sm font-medium text-gray-400">Step {step} of 4</div>
      </div>

      <div className="flex-1 space-y-6">
        {step === 1 && (
          <div className="animate-fade-in space-y-4">
            <h2 className="text-xl font-bold">Welcome! What's your name?</h2>
            <input 
              type="text" 
              placeholder="Name" 
              className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-forest outline-none"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Age</label>
                <input 
                  type="number" 
                  className="w-full p-4 border border-gray-200 rounded-xl"
                  value={formData.age}
                  onChange={e => setFormData({...formData, age: Number(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Gender</label>
                <select 
                  className="w-full p-4 border border-gray-200 rounded-xl"
                  value={formData.gender}
                  onChange={e => setFormData({...formData, gender: e.target.value as Gender})}
                >
                  <option value={Gender.MALE}>Male</option>
                  <option value={Gender.FEMALE}>Female</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Physical Stats</h2>
            <div className="space-y-2">
              <label className="text-sm font-medium">Height (cm)</label>
              <input 
                type="number" 
                className="w-full p-4 border border-gray-200 rounded-xl"
                value={formData.heightCm}
                onChange={e => setFormData({...formData, heightCm: Number(e.target.value)})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Weight (kg)</label>
                <input 
                  type="number" 
                  className="w-full p-4 border border-gray-200 rounded-xl"
                  value={formData.weightKg}
                  onChange={e => setFormData({...formData, weightKg: Number(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Target (kg)</label>
                <input 
                  type="number" 
                  className="w-full p-4 border border-gray-200 rounded-xl"
                  value={formData.targetWeightKg}
                  onChange={e => setFormData({...formData, targetWeightKg: Number(e.target.value)})}
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Lifestyle & Goals</h2>
            <div className="space-y-2">
              <label className="text-sm font-medium">Main Goal</label>
              <select 
                className="w-full p-4 border border-gray-200 rounded-xl"
                value={formData.goal}
                onChange={e => setFormData({...formData, goal: e.target.value as Goal})}
              >
                {Object.values(Goal).map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Activity Level</label>
              <select 
                className="w-full p-4 border border-gray-200 rounded-xl"
                value={formData.activityLevel}
                onChange={e => setFormData({...formData, activityLevel: e.target.value as ActivityLevel})}
              >
                {Object.values(ActivityLevel).map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Work Type</label>
              <select 
                className="w-full p-4 border border-gray-200 rounded-xl"
                value={formData.workType}
                onChange={e => setFormData({...formData, workType: e.target.value as WorkType})}
              >
                {Object.values(WorkType).map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Almost there!</h2>
            <div className="space-y-2">
              <label className="text-sm font-medium">Fasting Preference</label>
              <select 
                className="w-full p-4 border border-gray-200 rounded-xl"
                value={formData.fastingPreference}
                onChange={e => setFormData({...formData, fastingPreference: e.target.value as FastingProtocol})}
              >
                {Object.values(FastingProtocol).map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Location</label>
              <input 
                type="text" 
                className="w-full p-4 border border-gray-200 rounded-xl"
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
              />
            </div>
          </div>
        )}
      </div>

      <div className="pt-6 flex gap-4">
        {step > 1 && (
          <button 
            onClick={prevStep}
            className="flex-1 py-4 border border-forest text-forest font-bold rounded-xl active:bg-forest/5"
          >
            Back
          </button>
        )}
        <button 
          onClick={step === 4 ? calculateMacros : nextStep}
          disabled={step === 1 && !formData.name}
          className="flex-[2] py-4 bg-forest text-white font-bold rounded-xl active:scale-95 transition-transform disabled:opacity-50"
        >
          {step === 4 ? 'Get Started' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
