
import React from 'react';
import { UserProfile, Goal, ActivityLevel, FastingProtocol, Aggressiveness } from '../types';

interface SettingsProps {
  profile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onBack: () => void;
}

const Settings: React.FC<SettingsProps> = ({ profile, onUpdateProfile, onBack }) => {
  const updateField = (field: keyof UserProfile, value: any) => {
    onUpdateProfile({ ...profile, [field]: value });
  };

  const updateMacro = (field: keyof typeof profile.macros, value: number) => {
    onUpdateProfile({
      ...profile,
      macros: { ...profile.macros, [field]: value }
    });
  };

  return (
    <div className="p-6 space-y-8 animate-fade-in pb-32">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-gray-400">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      </header>

      {/* Account Section */}
      <section className="space-y-4">
        <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Account & Identity</h2>
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-forest to-emerald-800 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
              {profile.name.charAt(0)}
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Your Name</p>
              <input 
                type="text" 
                className="text-lg font-bold text-gray-800 bg-transparent outline-none w-full"
                value={profile.name}
                onChange={(e) => updateField('name', e.target.value)}
              />
            </div>
          </div>
          <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-location-dot text-gray-400"></i>
              <span className="text-sm font-medium text-gray-600">Location</span>
            </div>
            <input 
              type="text"
              className="text-sm font-bold text-forest text-right outline-none bg-transparent"
              value={profile.location}
              onChange={(e) => updateField('location', e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Keto Strategy Section */}
      <section className="space-y-4">
        <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Health Strategy</h2>
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 space-y-6">
          <SettingItem 
            icon="fa-bullseye" 
            label="Current Goal" 
            value={profile.goal}
            options={Object.values(Goal)}
            onChange={(v) => updateField('goal', v)}
          />
          <SettingItem 
            icon="fa-bolt" 
            label="Aggressiveness" 
            value={profile.aggressiveness || 0.5}
            options={[0.25, 0.5, 0.75, 1.0]}
            onChange={(v) => updateField('aggressiveness', parseFloat(v))}
          />
          <SettingItem 
            icon="fa-clock" 
            label="Fasting Protocol" 
            value={profile.fastingPreference}
            options={Object.values(FastingProtocol)}
            onChange={(v) => updateField('fastingPreference', v)}
          />
        </div>
      </section>

      {/* Macro Configuration */}
      <section className="space-y-4">
        <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Macros & Targets</h2>
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 space-y-6">
          <div className="space-y-4">
            <MacroSlider label="Net Carb Limit" value={profile.macros.carbs} suffix="g" onChange={(v) => updateMacro('carbs', v)} max={50} />
            <MacroSlider label="Daily Calories" value={profile.calorieTarget} suffix="kCal" onChange={(v) => updateField('calorieTarget', v)} max={4000} min={1000} />
            <MacroSlider label="Step Target" value={profile.dailyStepTarget} suffix="" onChange={(v) => updateField('dailyStepTarget', v)} max={20000} step={500} />
          </div>
        </div>
      </section>

      {/* App Preferences */}
      <section className="space-y-4">
        <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">App Preferences</h2>
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 space-y-4">
          <ToggleItem icon="fa-weight-scale" label="Use Metric Units" active={profile.useMetric !== false} onToggle={() => updateField('useMetric', !profile.useMetric)} />
          <ToggleItem icon="fa-bell" label="Push Notifications" active={profile.notificationsEnabled !== false} onToggle={() => updateField('notificationsEnabled', !profile.notificationsEnabled)} />
          <ToggleItem icon="fa-moon" label="Dark Mode (Beta)" active={profile.darkMode === true} onToggle={() => updateField('darkMode', !profile.darkMode)} />
        </div>
      </section>

      {/* Support & Legal */}
      <section className="space-y-4">
        <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-2">Support</h2>
        <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100">
          <SupportLink icon="fa-circle-question" label="Help Center" />
          <SupportLink icon="fa-message-heart" label="Give Feedback" />
          <SupportLink icon="fa-file-shield" label="Privacy Policy" />
          <button className="w-full p-6 text-red-500 font-bold text-sm bg-red-50/50 hover:bg-red-50 transition-colors text-left flex items-center justify-between">
            <span>Reset All Progress</span>
            <i className="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </section>

      <div className="text-center py-4">
        <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">KetoMax AI v2.4.0</p>
      </div>
    </div>
  );
};

const SettingItem: React.FC<{ icon: string, label: string, value: any, options: any[], onChange: (v: any) => void }> = ({ icon, label, value, options, onChange }) => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
          <i className={`fa-solid ${icon} text-xs`}></i>
        </div>
        <span className="text-sm font-medium text-gray-600">{label}</span>
      </div>
      <select 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="text-sm font-bold text-forest bg-transparent outline-none appearance-none cursor-pointer"
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </div>
  </div>
);

const MacroSlider: React.FC<{ label: string, value: number, suffix: string, onChange: (v: number) => void, max: number, min?: number, step?: number }> = ({ label, value, suffix, onChange, max, min = 0, step = 1 }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center">
      <span className="text-sm font-medium text-gray-600">{label}</span>
      <span className="text-sm font-bold text-forest">{value}{suffix}</span>
    </div>
    <input 
      type="range" min={min} max={max} step={step}
      value={value}
      onChange={(e) => onChange(parseInt(e.target.value))}
      className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-forest"
    />
  </div>
);

const ToggleItem: React.FC<{ icon: string, label: string, active: boolean, onToggle: () => void }> = ({ icon, label, active, onToggle }) => (
  <div className="flex items-center justify-between py-2">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
        <i className={`fa-solid ${icon} text-xs`}></i>
      </div>
      <span className="text-sm font-medium text-gray-600">{label}</span>
    </div>
    <button 
      onClick={onToggle}
      className={`w-12 h-6 rounded-full transition-all relative ${active ? 'bg-forest' : 'bg-gray-200'}`}
    >
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${active ? 'left-7' : 'left-1'}`}></div>
    </button>
  </div>
);

const SupportLink: React.FC<{ icon: string, label: string }> = ({ icon, label }) => (
  <button className="w-full p-6 flex justify-between items-center hover:bg-gray-50 border-b border-gray-50 last:border-0 transition-colors">
    <div className="flex items-center gap-4">
      <i className={`fa-solid ${icon} text-gray-300`}></i>
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </div>
    <i className="fa-solid fa-chevron-right text-[10px] text-gray-300"></i>
  </button>
);

export default Settings;
