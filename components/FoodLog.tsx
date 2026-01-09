
import React, { useState, useRef, useMemo } from 'react';
import { DailyLog, FoodItem, UserProfile } from '../types';
import { scanMealFromImage } from '../services/geminiService';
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
      f.name.toLowerCase().includes(lower) || 
      f.localNames?.yoruba?.toLowerCase().includes(lower) ||
      f.localNames?.igbo?.toLowerCase().includes(lower) ||
      f.localNames?.hausa?.toLowerCase().includes(lower)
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
    <div className="p-4 space-y-6">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-forest transition-colors">
          <i className="fa-solid fa-arrow-left text-lg"></i>
        </button>
        <h1 className="text-xl font-bold text-gray-800">Nutrition & Activity</h1>
      </header>

      {/* Main Search and Scan Block */}
      <div className="space-y-3">
        <div className="relative group">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-forest"></i>
          <input 
            type="text" 
            placeholder="Search database..."
            className="w-full p-4 pl-12 bg-white rounded-2xl border border-gray-100 shadow-sm outline-none focus:ring-2 focus:ring-forest transition-all"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {/* Search Results Dropdown */}
          {searchResults.length > 0 && (
            <div className="absolute top-16 left-0 right-0 z-50 bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-hidden mt-1">
              {searchResults.map(f => (
                <button 
                  key={f.id}
                  onClick={() => handleAddFood(f)}
                  className="w-full p-4 flex justify-between items-center hover:bg-gray-50 border-b border-gray-50 last:border-0"
                >
                  <div className="text-left">
                    <div className="font-bold text-sm text-gray-800">{f.name}</div>
                    <div className="text-[10px] text-gray-400">{f.servingSize} • {f.calories} kCal</div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-forest">{f.netCarbs}g Net</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => setActiveScanner('PHOTO')}
            className="flex items-center justify-center gap-3 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-forest/30 transition-all group active:scale-95"
          >
            <div className="w-8 h-8 rounded-xl bg-forest/10 text-forest flex items-center justify-center group-hover:bg-forest group-hover:text-white transition-colors">
              <i className="fa-solid fa-camera-viewfinder"></i>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-700">AI Scan</span>
          </button>
          
          <button 
            onClick={() => setActiveScanner('VOICE')}
            className="flex items-center justify-center gap-3 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-forest/30 transition-all group active:scale-95"
          >
            <div className="w-8 h-8 rounded-xl bg-amber/10 text-amber flex items-center justify-center group-hover:bg-amber group-hover:text-white transition-colors">
              <i className="fa-solid fa-microphone"></i>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-700">Voice</span>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-bold text-gray-800 flex justify-between items-center">
          Today's Consumption
          <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-md">{dailyLog.foods.length} items logged</span>
        </h2>
        
        {dailyLog.foods.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-[32px] border border-dashed border-gray-200">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-plate-wheat text-3xl text-gray-100"></i>
            </div>
            <p className="text-sm font-bold text-gray-300">Nothing logged yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {dailyLog.foods.map((food, idx) => (
              <div key={idx} className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-2xl flex items-center justify-center text-forest">
                    <i className="fa-solid fa-bowl-food text-sm"></i>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-800">{food.name}</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">{food.servingSize} • {food.calories} kCal</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-bold text-forest">{food.netCarbs}g</div>
                    <div className="text-[10px] text-gray-400 uppercase font-bold">Net Carbs</div>
                  </div>
                  <button 
                    onClick={() => setDailyLog(prev => ({...prev, foods: prev.foods.filter((_, i) => i !== idx)}))}
                    className="w-8 h-8 flex items-center justify-center text-gray-300 hover:text-red-400 transition-colors"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Frequent Foods - Quick Log */}
      <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center justify-between">
          <span><i className="fa-solid fa-clock-rotate-left text-amber mr-2"></i> Quick Log</span>
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Recent & Faves</span>
        </h3>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
           {[
             { name: 'Cauli-Rice', carbs: 3 },
             { name: 'Egusi Soup', carbs: 8 },
             { name: 'Suya', carbs: 1 },
             { name: 'Boiled Egg', carbs: 0.5 }
           ].map((f, i) => (
             <button key={i} className="flex-shrink-0 bg-gray-50 border border-gray-100 p-4 rounded-3xl text-center min-w-[100px] active:scale-95 transition-all">
               <div className="text-xs font-bold text-gray-700 mb-1">{f.name}</div>
               <div className="text-[10px] font-bold text-forest">{f.carbs}g Net</div>
             </button>
           ))}
        </div>
      </div>

      <div className="h-20"></div>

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
