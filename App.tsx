
import React, { useState, useEffect } from 'react';
import { UserProfile, DailyLog, Goal, ActivityLevel, WorkType, FastingProtocol, Gender } from './types';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import FoodLog from './components/FoodLog';
import RecipeBrowser from './components/RecipeBrowser';
import FastingTracker from './components/FastingTracker';
import ExerciseSection from './components/ExerciseSection';
import AIHealthChat from './components/AIHealthChat';
import ProgressTracking from './components/ProgressTracking';
import ActivityCalculator from './components/ActivityCalculator';
import Settings from './components/Settings';

type Screen = 'DASHBOARD' | 'FOOD_LOG' | 'RECIPES' | 'FASTING' | 'EXERCISE' | 'CHAT' | 'PROGRESS' | 'ACTIVITY' | 'SETTINGS';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [currentScreen, setCurrentScreen] = useState<Screen>('DASHBOARD');
  const [dailyLog, setDailyLog] = useState<DailyLog>({
    date: new Date().toISOString().split('T')[0],
    foods: [],
    waterGlasses: 0,
    steps: 0,
    isFasting: false
  });

  useEffect(() => {
    const saved = localStorage.getItem('ketoMaxProfile');
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  const handleOnboardingComplete = (newProfile: UserProfile) => {
    setProfile(newProfile);
    localStorage.setItem('ketoMaxProfile', JSON.stringify(newProfile));
  };

  const handleUpdateProfile = (updated: UserProfile) => {
    setProfile(updated);
    localStorage.setItem('ketoMaxProfile', JSON.stringify(updated));
  };

  if (!profile) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'DASHBOARD': return <Dashboard profile={profile} dailyLog={dailyLog} setDailyLog={setDailyLog} onNavigate={setCurrentScreen} />;
      case 'FOOD_LOG': return <FoodLog profile={profile} dailyLog={dailyLog} setDailyLog={setDailyLog} onBack={() => setCurrentScreen('DASHBOARD')} />;
      case 'RECIPES': return <RecipeBrowser onBack={() => setCurrentScreen('DASHBOARD')} />;
      case 'FASTING': return <FastingTracker dailyLog={dailyLog} setDailyLog={setDailyLog} fastingProtocol={profile.fastingPreference} />;
      case 'EXERCISE': return <ExerciseSection onAddSteps={(s) => setDailyLog(prev => ({...prev, steps: prev.steps + s}))} onOpenCalculator={() => setCurrentScreen('ACTIVITY')} />;
      case 'CHAT': return <AIHealthChat profile={profile} dailyLog={dailyLog} />;
      case 'PROGRESS': return <ProgressTracking profile={profile} />;
      case 'ACTIVITY': return <ActivityCalculator profile={profile} onUpdateProfile={handleUpdateProfile} />;
      case 'SETTINGS': return <Settings profile={profile} onUpdateProfile={handleUpdateProfile} onBack={() => setCurrentScreen('DASHBOARD')} />;
      default: return <Dashboard profile={profile} dailyLog={dailyLog} setDailyLog={setDailyLog} onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className={`flex flex-col h-screen max-w-md mx-auto bg-[#F4F9F6] overflow-hidden relative border-x border-gray-100 shadow-2xl`}>
      {/* Dynamic Background Accents */}
      <div className="absolute top-[-100px] left-[-100px] w-64 h-64 bg-forest/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-50px] right-[-50px] w-80 h-80 bg-lime/10 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto hide-scrollbar pb-24 relative z-10">
        {renderScreen()}
      </main>

      {/* Navigation Bar - High Engagement Redesign */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[360px] bg-white/80 backdrop-blur-2xl border border-white/50 px-6 py-4 flex justify-between items-center z-[100] rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
        <NavButton icon="fa-house" active={currentScreen === 'DASHBOARD'} onClick={() => setCurrentScreen('DASHBOARD')} />
        <NavButton icon="fa-utensils" active={currentScreen === 'RECIPES'} onClick={() => setCurrentScreen('RECIPES')} />
        <NavButton icon="fa-plus-circle" active={currentScreen === 'FOOD_LOG'} onClick={() => setCurrentScreen('FOOD_LOG')} isPrimary />
        <NavButton icon="fa-person-running" active={currentScreen === 'ACTIVITY' || currentScreen === 'EXERCISE'} onClick={() => setCurrentScreen('ACTIVITY')} />
        <NavButton icon="fa-user-gear" active={currentScreen === 'SETTINGS'} onClick={() => setCurrentScreen('SETTINGS')} />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ icon: string, active: boolean, onClick: () => void, isPrimary?: boolean }> = ({ 
  icon, active, onClick, isPrimary 
}) => (
  <button 
    onClick={onClick}
    className={`flex items-center justify-center transition-all duration-300 ${
      isPrimary 
        ? 'w-14 h-14 bg-gradient-to-br from-forest to-emerald-800 text-white rounded-[22px] shadow-[0_10px_20px_rgba(30,86,49,0.3)] hover:scale-110 active:scale-95' 
        : `w-12 h-12 rounded-2xl ${active ? 'bg-forest/5 text-forest' : 'text-gray-400 hover:text-forest'}`
    }`}
  >
    <i className={`fa-solid ${icon} ${isPrimary ? 'text-xl' : 'text-lg'}`}></i>
  </button>
);

export default App;
