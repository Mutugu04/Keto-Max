
import React, { useState, useRef, useMemo } from 'react';
import { DailyLog, FoodItem, UserProfile } from '../types';
import { ALL_FOODS } from '../constants';
import FoodScanner from './FoodScanner';
import VoiceInterface from './VoiceInterface';

interface FoodLogProps {
  dailyLog: DailyLog;
  setDailyLog: React.Dispatch<React.SetStateAction<DailyLog>>;
  onBack: () => void;
  profile: UserProfile;
}

const FoodLog: React.FC<FoodLogProps> = ({ dailyLog, setDailyLog, onBack, profile }) => {
  const [search, setSearch] = useState('');
  const [activeScanner, setActiveScanner] = useState<'PHOTO' | 'VOICE' | null>(null);
  
  const searchResults = useMemo(() => {
    if (!search.trim()) return [];
    const lower = search.toLowerCase();
    return ALL_FOODS.filter(f => 
      f.name.toLowerCase().includes(lower)
    ).slice(0, 5);
  }, [search]);

  const handleAddFoods = (foods: FoodItem[]) => {
    setDailyLog(prev => ({...prev, foods: [...prev.foods, ...foods]}));
    setSearch('');
  };

  const handleAddFood = (food: FoodItem) => {
    setDailyLog(prev => ({...prev, foods: [...prev.foods, {...food, id: Date.now().toString()}]}));
    setSearch('');
  };

  const handleLogSteps = (steps: number) => {
    setDailyLog(prev => ({ ...prev, steps: prev.steps + steps }));
  };

  return (
    <div className="p-6 space-y-8 animate-fade-in pb-32">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-gray-400">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Nutrition & Activity</h1>
      </header>

      {/* Main Search and Scan Block */}
      <div className="space-y-4">
        <div className="relative group">
          <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-forest transition-colors"></i>
          <input 
            type="text" 
            placeholder="Search food database..."
            className="w-full p-5 pl-14 bg-white rounded-3xl border border-gray-100 shadow-sm outline-none focus:ring-4 focus:ring-forest/5 transition-all font-medium"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {/* Search Results Dropdown */}
          {searchResults.length > 0 && (
            <div className="absolute top-20 left-0 right-0 z-50 bg-white border border-gray-100 rounded-[32px] shadow-2xl overflow-hidden mt-1 p-2">
              {searchResults.map(f => (
                <button 
                  key={f.id}
                  onClick={() => handleAddFood(f)}
                  className="w-full p-4 flex justify-between items-center hover:bg-forest/5 rounded-2xl transition-colors"
                >
                  <div className="text-left">
                    <div className="font-bold text-sm text-gray-800">{f.name}</div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase">{f.servingSize} • {f.calories} kCal</div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-forest">{f.netCarbs}g Net</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setActiveScanner('PHOTO')}
            className="flex flex-col items-center justify-center gap-3 p-6 bg-white border border-gray-100 rounded-[32px] shadow-sm hover:shadow-lg transition-all group active:scale-95"
          >
            <div className="w-12 h-12 rounded-2xl bg-forest/5 text-forest flex items-center justify-center group-hover:bg-forest group-hover:text-white transition-all">
              <i className="fa-solid fa-camera-viewfinder text-xl"></i>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">AI Vision Scan</span>
          </button>
          
          <button 
            onClick={() => setActiveScanner('VOICE')}
            className="flex flex-col items-center justify-center gap-3 p-6 bg-white border border-gray-100 rounded-[32px] shadow-sm hover:shadow-lg transition-all group active:scale-95"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber/5 text-amber flex items-center justify-center group-hover:bg-amber group-hover:text-white transition-all">
              <i className="fa-solid fa-microphone text-xl"></i>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Voice Log</span>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2 flex justify-between items-center">
          Today's Consumption
          <span className="bg-gray-100 px-2 py-1 rounded-md">{dailyLog.foods.length} items</span>
        </h2>
        
        {dailyLog.foods.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-gray-200">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fa-solid fa-plate-wheat text-4xl text-gray-200"></i>
            </div>
            <p className="text-sm font-bold text-gray-400">Start logging your keto day</p>
          </div>
        ) : (
          <div className="space-y-4">
            {dailyLog.foods.map((food, idx) => (
              <div key={idx} className="bg-white p-5 rounded-[32px] shadow-sm border border-gray-50 flex justify-between items-center group transition-all hover:shadow-md animate-slide-in-up" style={{ animationDelay: `${idx * 0.05}s` }}>
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-forest shadow-inner">
                    <i className="fa-solid fa-bowl-food"></i>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-800">{food.name}</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">{food.servingSize} • {food.calories} kCal</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="text-right">
                    <div className="text-sm font-bold text-forest">{food.netCarbs}g</div>
                    <div className="text-[10px] text-gray-300 uppercase font-bold tracking-tighter">Net Carbs</div>
                  </div>
                  <button 
                    onClick={() => setDailyLog(prev => ({...prev, foods: prev.foods.filter((_, i) => i !== idx)}))}
                    className="w-10 h-10 flex items-center justify-center text-gray-200 hover:text-red-400 transition-colors"
                  >
                    <i className="fa-solid fa-circle-xmark"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Log Redesign */}
      <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
        <h3 className="text-sm font-bold text-gray-800 mb-6 flex items-center justify-between">
          <span><i className="fa-solid fa-fire-flame-curved text-amber mr-2"></i> Frequent Foods</span>
          <span className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">Instant log</span>
        </h3>
        <div className="grid grid-cols-2 gap-3">
           {[
             { name: 'Avocado', carbs: 2, icon: '🥑' },
             { name: 'Boiled Egg', carbs: 0.6, icon: '🥚' },
             { name: 'Macadamias', carbs: 5, icon: '🥜' },
             { name: 'Cheddar', carbs: 1.3, icon: '🧀' }
           ].map((f, i) => (
             <button key={i} className="flex flex-col items-center bg-gray-50 border border-transparent hover:border-forest/20 p-5 rounded-3xl transition-all active:scale-95 group">
               <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">{f.icon}</span>
               <div className="text-[11px] font-bold text-gray-700 mb-1">{f.name}</div>
               <div className="text-[10px] font-bold text-forest">{f.carbs}g Net</div>
             </button>
           ))}
        </div>
      </div>

      <div className="h-24"></div>

      {activeScanner === 'PHOTO' && (
        <FoodScanner 
          onAddFoods={handleAddFoods} 
          onClose={() => setActiveScanner(null)} 
        />
      )}

      {activeScanner === 'VOICE' && (
        <VoiceInterface 
          profile={profile}
          onAddFoods={handleAddFoods}
          onLogSteps={handleLogSteps}
          onClose={() => setActiveScanner(null)}
        />
      )}
    </div>
  );
};

export default FoodLog;
