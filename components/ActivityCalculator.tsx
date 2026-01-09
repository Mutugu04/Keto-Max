
import React, { useState, useMemo } from 'react';
import { UserProfile, UserCategory, Aggressiveness, Gender } from '../types';
import { calculateDailySteps, getSafetyWarnings, getPersonalizedRecommendations, getBaselineForCategory } from '../services/calculatorService';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ActivityCalculatorProps {
  profile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
}

const ActivityCalculator: React.FC<ActivityCalculatorProps> = ({ profile, onUpdateProfile }) => {
  const [localProfile, setLocalProfile] = useState<UserProfile>({
    ...profile,
    userCategory: profile.userCategory || UserCategory.SEDENTARY_DESK,
    aggressiveness: profile.aggressiveness || Aggressiveness.MODERATE
  });

  const results = useMemo(() => calculateDailySteps(localProfile), [localProfile]);
  const warnings = useMemo(() => getSafetyWarnings(localProfile), [localProfile]);
  const tips = useMemo(() => getPersonalizedRecommendations(localProfile.userCategory || UserCategory.SEDENTARY_DESK), [localProfile.userCategory]);

  const projectionData = useMemo(() => {
    const data = [];
    const weeks = Math.min(results.weeksToGoal + 4, 24);
    for (let i = 0; i <= weeks; i++) {
      const weight = Math.max(localProfile.targetWeightKg, localProfile.weightKg - (i * (localProfile.aggressiveness || 0.5)));
      data.push({
        week: `W${i}`,
        weight: parseFloat(weight.toFixed(1)),
        isMilestone: (localProfile.weightKg - weight) % 5 < (localProfile.aggressiveness || 0.5) && i > 0
      });
    }
    return data;
  }, [localProfile, results.weeksToGoal]);

  const handleSave = () => {
    onUpdateProfile(localProfile);
  };

  return (
    <div className="p-4 space-y-6 bg-gray-50 min-h-screen pb-24">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Step & Goal Calculator</h1>
        <button 
          onClick={handleSave}
          className="bg-forest text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md active:scale-95"
        >
          SAVE GOALS
        </button>
      </header>

      {/* Inputs Section */}
      <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 space-y-6">
        <div className="space-y-4">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Weight Settings</label>
          <div className="space-y-1">
            <div className="flex justify-between text-sm font-bold">
              <span>Current Weight</span>
              <span className="text-forest">{localProfile.weightKg} kg</span>
            </div>
            <input 
              type="range" min="40" max="200" step="0.5"
              value={localProfile.weightKg}
              onChange={(e) => setLocalProfile({...localProfile, weightKg: parseFloat(e.target.value)})}
              className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-forest"
            />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-sm font-bold">
              <span>Target Weight</span>
              <span className="text-amber">{localProfile.targetWeightKg} kg</span>
            </div>
            <input 
              type="range" min="40" max="200" step="0.5"
              value={localProfile.targetWeightKg}
              onChange={(e) => setLocalProfile({...localProfile, targetWeightKg: parseFloat(e.target.value)})}
              className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-amber"
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Aggressiveness</label>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'Mild', val: Aggressiveness.CONSERVATIVE },
              { label: 'Mod', val: Aggressiveness.MODERATE },
              { label: 'Agg', val: Aggressiveness.AGGRESSIVE },
              { label: 'Max', val: Aggressiveness.MAXIMUM },
            ].map(lvl => (
              <button 
                key={lvl.label}
                onClick={() => setLocalProfile({...localProfile, aggressiveness: lvl.val})}
                className={`py-2 rounded-xl text-[10px] font-bold border transition-all ${
                  localProfile.aggressiveness === lvl.val 
                    ? 'bg-forest text-white border-forest shadow-md' 
                    : 'bg-white text-gray-400 border-gray-100'
                }`}
              >
                {lvl.label}<br/>{lvl.val}kg/wk
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Category Selector</label>
          <select 
            value={localProfile.userCategory}
            onChange={(e) => setLocalProfile({...localProfile, userCategory: e.target.value as UserCategory})}
            className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-forest"
          >
            {Object.values(UserCategory).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <p className="text-[10px] text-gray-400 italic">Baseline: {getBaselineForCategory(localProfile.userCategory || UserCategory.SEDENTARY_DESK)} natural steps.</p>
        </div>
      </div>

      {/* Warnings */}
      {warnings.length > 0 && (
        <div className="bg-red-50 border border-red-100 p-5 rounded-3xl space-y-2">
          <div className="flex items-center gap-2 text-red-600 font-bold text-xs uppercase">
            <i className="fa-solid fa-triangle-exclamation"></i> Health Safety Alerts
          </div>
          <ul className="list-disc list-inside space-y-1">
            {warnings.map((w, i) => (
              <li key={i} className="text-xs text-red-700 leading-relaxed">{w}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Results Widgets */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-forest p-5 rounded-3xl text-white shadow-lg space-y-1">
          <p className="text-[10px] font-bold uppercase opacity-70">Daily Step Target</p>
          <p className="text-2xl font-bold">{results.totalDailyTarget.toLocaleString()}</p>
          <p className="text-[10px] opacity-70">~{results.distanceKm} km/day</p>
        </div>
        <div className="bg-lime p-5 rounded-3xl text-forest shadow-lg space-y-1">
          <p className="text-[10px] font-bold uppercase opacity-70">Weekly Target</p>
          <p className="text-2xl font-bold">{results.weeklyTarget.toLocaleString()}</p>
          <p className="text-[10px] opacity-70">Steps per week</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
          <p className="text-[10px] font-bold text-gray-400 uppercase">Burn Estimate</p>
          <p className="text-xl font-bold text-gray-800">{results.estimatedCaloriesFromSteps} kCal</p>
          <p className="text-[10px] text-gray-400">From activity only</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
          <p className="text-[10px] font-bold text-gray-400 uppercase">Projection</p>
          <p className="text-xl font-bold text-amber-600">{results.weeksToGoal} Weeks</p>
          <p className="text-[10px] text-gray-400">Until goal reached</p>
        </div>
      </div>

      {/* Projection Chart */}
      <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100">
        <h3 className="text-sm font-bold text-gray-800 mb-4">Weight Loss Timeline</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={projectionData}>
              <defs>
                <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1E5631" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#1E5631" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#999'}} />
              <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                itemStyle={{ color: '#1E5631', fontWeight: 'bold' }}
              />
              <Area 
                type="monotone" 
                dataKey="weight" 
                stroke="#1E5631" 
                fillOpacity={1} 
                fill="url(#colorWeight)" 
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
           {projectionData.filter(d => d.isMilestone).map((m, i) => (
             <div key={i} className="flex items-center gap-1 bg-amber/10 text-amber-700 px-2 py-1 rounded-lg text-[10px] font-bold">
               <i className="fa-solid fa-award"></i> {m.week}: -{(i+1)*5}kg
             </div>
           ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <i className="fa-solid fa-lightbulb text-lime"></i> Personalized Recommendations
        </h3>
        <div className="space-y-3">
          {tips.map((tip, i) => (
            <div key={i} className="flex gap-4 items-center group">
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-forest group-hover:bg-forest group-hover:text-white transition-colors">
                <i className="fa-solid fa-check text-[10px]"></i>
              </div>
              <p className="text-sm text-gray-600 font-medium">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="h-20"></div>
    </div>
  );
};

export default ActivityCalculator;
