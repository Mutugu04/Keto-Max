
import React, { useState, useMemo } from 'react';
import { MOCK_EXERCISES } from '../constants';

const ExerciseSection: React.FC<{ onAddSteps: (s: number) => void, onOpenCalculator?: () => void }> = ({ onAddSteps, onOpenCalculator }) => {
  const [tab, setTab] = useState<'Desk' | 'Home' | 'Gym' | 'Walking'>('Desk');
  const [subTab, setSubTab] = useState('All');

  const subCategories = useMemo(() => {
    if (tab !== 'Desk') return [];
    const subs = new Set(MOCK_EXERCISES.filter(ex => ex.category === 'Desk' && ex.subCategory).map(ex => ex.subCategory!));
    return ['All', ...Array.from(subs)];
  }, [tab]);

  const filteredExercises = useMemo(() => {
    let base = MOCK_EXERCISES.filter(ex => ex.category === tab);
    if (tab === 'Desk' && subTab !== 'All') {
      base = base.filter(ex => ex.subCategory === subTab);
    }
    return base;
  }, [tab, subTab]);

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Wellness & Workout</h1>
        <button 
          onClick={onOpenCalculator}
          className="w-10 h-10 bg-forest/5 text-forest rounded-xl flex items-center justify-center shadow-sm hover:bg-forest hover:text-white transition-all"
        >
          <i className="fa-solid fa-calculator text-sm"></i>
        </button>
      </div>

      {/* Main Category Tabs */}
      <div className="flex gap-2 bg-gray-100 p-1 rounded-2xl overflow-x-auto hide-scrollbar">
        {['Desk', 'Home', 'Gym', 'Walking'].map((t) => (
          <button 
            key={t}
            onClick={() => { setTab(t as any); setSubTab('All'); }}
            className={`flex-1 py-3 px-4 rounded-xl text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${tab === t ? 'bg-white text-forest shadow-sm' : 'text-gray-400'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Desk-specific Sub-Categories */}
      {tab === 'Desk' && subCategories.length > 0 && (
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {subCategories.map(sub => (
            <button 
              key={sub}
              onClick={() => setSubTab(sub)}
              className={`px-3 py-2 rounded-lg text-[9px] font-bold uppercase border transition-all ${subTab === sub ? 'bg-forest/10 border-forest text-forest' : 'bg-white border-gray-100 text-gray-400'}`}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      {tab === 'Walking' ? (
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-6 animate-fade-in">
          <div className="w-40 h-40 rounded-full bg-forest/5 flex items-center justify-center relative">
            <i className="fa-solid fa-shoe-prints text-5xl text-forest"></i>
            <div className="absolute inset-0 border-[6px] border-lime border-t-transparent rounded-full animate-spin-slow"></div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Walking Tracker</h2>
            <p className="text-sm text-gray-500 max-w-[200px] mx-auto">Track your daily movement automatically or log manually.</p>
          </div>
          <button 
            onClick={() => onAddSteps(500)}
            className="w-full py-5 bg-forest text-white font-bold rounded-3xl shadow-xl active:scale-95 transition-transform"
          >
            Log 500 Steps
          </button>
        </div>
      ) : (
        <div className="space-y-6 animate-fade-in">
          <div className="flex justify-between items-center">
            <h2 className="font-bold text-gray-400 uppercase text-[10px] tracking-widest">{tab} Exercises</h2>
            <span className="text-[10px] font-bold text-gray-300">{filteredExercises.length} found</span>
          </div>
          
          <div className="space-y-6">
            {filteredExercises.map(ex => (
              <div key={ex.id} className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-50 hover:border-forest/20 transition-all group">
                <div className="relative">
                  <img src={ex.videoUrl} alt={ex.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <span className="bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-bold">
                      {ex.duration} min
                    </span>
                    <span className="bg-lime text-forest px-3 py-1 rounded-full text-[10px] font-bold">
                      +{ex.caloriesBurned} cal
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-xl text-gray-800 group-hover:text-forest transition-colors">{ex.title}</h3>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{ex.targetMuscles.join(' • ')}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-lg uppercase border ${ex.difficulty === 'Easy' ? 'border-lime text-lime-600' : 'border-amber text-amber-600'}`}>
                      {ex.difficulty}
                    </span>
                  </div>
                  
                  {/* Detailed Info for Desk Exercises */}
                  {tab === 'Desk' && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-2xl space-y-3">
                       <div className="flex gap-3">
                         <i className="fa-solid fa-info-circle text-forest text-xs mt-0.5"></i>
                         <p className="text-[10px] text-gray-500 leading-relaxed font-medium">Follow the rhythm of your breath. Hold poses gently and avoid overstretching.</p>
                       </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-6">
                    <button className="flex items-center gap-2 text-[10px] font-bold text-gray-400 hover:text-forest transition-colors uppercase">
                      <i className="fa-solid fa-play"></i> Watch Demo
                    </button>
                    <button 
                      onClick={() => onAddSteps(0)} // Placeholder for logging
                      className="w-12 h-12 bg-forest text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all hover:shadow-forest/20"
                    >
                      <i className="fa-solid fa-plus"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'Desk' && (
        <div className="bg-gradient-to-br from-amber/5 to-orange-500/5 border border-amber/10 p-6 rounded-[32px] flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-amber/20 flex items-center justify-center shrink-0">
            <i className="fa-solid fa-lightbulb text-amber text-lg"></i>
          </div>
          <div>
            <h4 className="font-bold text-amber-900 text-sm mb-1">Ergonomic Wellness</h4>
            <p className="text-xs text-amber-800 leading-relaxed opacity-80 italic">"Movement is medicine. These micro-stretches prevent long-term postural issues like Tech Neck and RSI while keeping your metabolism active."</p>
          </div>
        </div>
      )}
      
      <div className="h-20"></div>
    </div>
  );
};

export default ExerciseSection;
