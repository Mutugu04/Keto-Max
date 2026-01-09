
import React from 'react';
import { UserProfile, DailyLog } from '../types';
import CircularProgress from './CircularProgress';

interface DashboardProps {
  profile: UserProfile;
  dailyLog: DailyLog;
  setDailyLog: React.Dispatch<React.SetStateAction<DailyLog>>;
  onNavigate: (screen: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ profile, dailyLog, setDailyLog, onNavigate }) => {
  const consumed = dailyLog.foods.reduce((acc, f) => ({
    calories: acc.calories + f.calories,
    fat: acc.fat + f.fat,
    protein: acc.protein + f.protein,
    carbs: acc.carbs + f.netCarbs,
  }), { calories: 0, fat: 0, protein: 0, carbs: 0 });

  const netCarbsRemaining = profile.macros.carbs - consumed.carbs;
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="p-6 space-y-8 animate-fade-in">
      {/* Header - Personalized & Engaging */}
      <header className="flex justify-between items-center">
        <div>
          <span className="text-[10px] font-bold text-forest uppercase tracking-[0.2em] mb-1 block">Your Keto Journey</span>
          <h1 className="text-3xl font-bold text-gray-900 leading-tight">
            {greeting()}, <br/>
            <span className="text-forest">{profile.name.split(' ')[0]}</span>
          </h1>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => onNavigate('CHAT')} 
            className="w-14 h-14 bg-white/80 backdrop-blur-xl border border-white rounded-[22px] shadow-sm flex items-center justify-center text-forest transition-transform hover:scale-105 active:scale-95"
          >
            <i className="fa-solid fa-sparkles text-xl"></i>
          </button>
        </div>
      </header>

      {/* Main Macro Card - Glassmorphism & Vibrant Gradients */}
      <div className="relative overflow-hidden bg-gradient-to-br from-forest to-emerald-900 rounded-[40px] p-8 text-white shadow-[0_25px_50px_-12px_rgba(30,86,49,0.3)]">
        <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-lime/20 rounded-full blur-[40px]"></div>
        
        <div className="relative z-10 flex justify-between items-center mb-8">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Net Carbs Left</h2>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold">{netCarbsRemaining}</span>
              <span className="text-lg font-medium opacity-70">grams</span>
            </div>
          </div>
          <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center">
            <i className="fa-solid fa-fire-flame-curved text-2xl text-lime"></i>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
          <div className="text-center">
            <div className="text-[10px] font-bold uppercase opacity-60 mb-1">Calories</div>
            <div className="font-bold text-sm">{consumed.calories}/{profile.calorieTarget}</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] font-bold uppercase opacity-60 mb-1">Fat</div>
            <div className="font-bold text-sm">{consumed.fat}g</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] font-bold uppercase opacity-60 mb-1">Protein</div>
            <div className="font-bold text-sm">{consumed.protein}g</div>
          </div>
        </div>
      </div>

      {/* Health Rings & Activity Row */}
      <div className="grid grid-cols-2 gap-5">
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 flex flex-col items-center group transition-all hover:shadow-lg">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Water</h3>
          <div className="flex flex-wrap justify-center gap-1.5 mb-4">
            {[...Array(8)].map((_, i) => (
              <button 
                key={i} 
                onClick={() => setDailyLog(prev => ({...prev, waterGlasses: Math.min(8, i + 1 === prev.waterGlasses ? i : i + 1)}))}
                className={`w-6 h-8 rounded-lg transition-all duration-500 ${i < dailyLog.waterGlasses ? 'bg-gradient-to-t from-blue-600 to-blue-400 shadow-[0_4px_10px_rgba(59,130,246,0.3)]' : 'bg-blue-50'}`}
              >
                <i className={`fa-solid fa-droplet text-[10px] ${i < dailyLog.waterGlasses ? 'text-white' : 'text-blue-200'}`}></i>
              </button>
            ))}
          </div>
          <p className="text-sm font-bold text-gray-700">{dailyLog.waterGlasses}/8 cups</p>
        </div>

        <div 
          onClick={() => onNavigate('FASTING')}
          className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 flex flex-col items-center group cursor-pointer transition-all hover:shadow-lg"
        >
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Fasting</h3>
          <div className="relative w-16 h-16 mb-4">
             <svg className="w-full h-full transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="#F1F5F9" strokeWidth="6" fill="none" />
                <circle cx="32" cy="32" r="28" stroke="#A4DE02" strokeWidth="6" fill="none" strokeDasharray="176" strokeDashoffset="44" strokeLinecap="round" />
             </svg>
             <div className="absolute inset-0 flex items-center justify-center">
                <i className="fa-solid fa-bolt text-lime text-lg"></i>
             </div>
          </div>
          <p className="text-sm font-bold text-gray-700">12:30 left</p>
        </div>
      </div>

      {/* Step Progress - Engaging Visuals */}
      <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-gray-800">Daily Steps</h3>
          <span className="text-[10px] font-bold text-forest bg-forest/5 px-2 py-1 rounded-lg">GOAL: {profile.dailyStepTarget}</span>
        </div>
        <div className="relative h-4 w-full bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-forest to-lime transition-all duration-1000"
            style={{ width: `${Math.min((dailyLog.steps / profile.dailyStepTarget) * 100, 100)}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
          <span>{dailyLog.steps.toLocaleString()} steps</span>
          <span className="text-gray-900">{(profile.dailyStepTarget - dailyLog.steps).toLocaleString()} to go</span>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => onNavigate('PROGRESS')}
          className="p-5 bg-amber/5 border border-amber/10 rounded-[32px] text-left group hover:bg-amber/10 transition-all"
        >
          <div className="w-10 h-10 bg-amber rounded-2xl flex items-center justify-center text-white mb-3 shadow-lg shadow-amber/20">
            <i className="fa-solid fa-chart-line"></i>
          </div>
          <h4 className="text-sm font-bold text-gray-800">Progress</h4>
          <p className="text-[10px] text-gray-500">Weight & Trend</p>
        </button>

        <button 
          onClick={() => onNavigate('RECIPES')}
          className="p-5 bg-forest/5 border border-forest/10 rounded-[32px] text-left group hover:bg-forest/10 transition-all"
        >
          <div className="w-10 h-10 bg-forest rounded-2xl flex items-center justify-center text-white mb-3 shadow-lg shadow-forest/20">
            <i className="fa-solid fa-plate-wheat"></i>
          </div>
          <h4 className="text-sm font-bold text-gray-800">Recipes</h4>
          <p className="text-[10px] text-gray-500">Keto Friendly</p>
        </button>
      </div>

      <div className="h-24"></div>
    </div>
  );
};

export default Dashboard;
