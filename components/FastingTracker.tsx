
import React, { useState, useEffect } from 'react';
import { DailyLog, FastingProtocol } from '../types';

interface FastingTrackerProps {
  dailyLog: DailyLog;
  setDailyLog: React.Dispatch<React.SetStateAction<DailyLog>>;
  fastingProtocol: FastingProtocol;
}

const FastingTracker: React.FC<FastingTrackerProps> = ({ dailyLog, setDailyLog, fastingProtocol }) => {
  const [elapsed, setElapsed] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    let interval: any;
    if (dailyLog.isFasting && dailyLog.fastingStartTime) {
      const start = new Date(dailyLog.fastingStartTime).getTime();
      setStartTime(start);
      interval = setInterval(() => {
        setElapsed(Math.floor((Date.now() - start) / 1000));
      }, 1000);
    } else {
      setElapsed(0);
      setStartTime(null);
    }
    return () => clearInterval(interval);
  }, [dailyLog.isFasting, dailyLog.fastingStartTime]);

  const toggleFasting = () => {
    const isNowFasting = !dailyLog.isFasting;
    setDailyLog(prev => ({
      ...prev,
      isFasting: isNowFasting,
      fastingStartTime: isNowFasting ? new Date().toISOString() : prev.fastingStartTime
    }));
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const protocolGoalHours = parseInt(fastingProtocol.split(':')[0]) || 16;
  const progressPercent = Math.min((elapsed / (protocolGoalHours * 3600)) * 100, 100);

  return (
    <div className="p-4 space-y-8">
      <h1 className="text-2xl font-bold">Fasting Tracker</h1>

      <div className="relative w-72 h-72 mx-auto flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="144" cy="144" r="130" stroke="#f3f4f6" strokeWidth="12" fill="none" />
          <circle 
            cx="144" cy="144" r="130" 
            stroke="#A4DE02" strokeWidth="12" fill="none"
            strokeDasharray={130 * 2 * Math.PI}
            strokeDashoffset={130 * 2 * Math.PI * (1 - progressPercent / 100)}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Elapsed Time</span>
          <span className="text-4xl font-bold text-gray-800">{formatTime(elapsed)}</span>
          <span className="text-sm font-bold text-forest mt-2">Goal: {fastingProtocol}</span>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center gap-6">
        <div className="grid grid-cols-2 w-full gap-4">
          <div className="text-center">
            <p className="text-[10px] text-gray-400 font-bold uppercase">Started At</p>
            <p className="font-bold text-gray-700">
              {startTime ? new Date(startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
            </p>
          </div>
          <div className="text-center">
            <p className="text-[10px] text-gray-400 font-bold uppercase">End Goal</p>
            <p className="font-bold text-gray-700">
              {startTime ? new Date(startTime + protocolGoalHours * 3600000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
            </p>
          </div>
        </div>

        <button 
          onClick={toggleFasting}
          className={`w-full py-5 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-all ${
            dailyLog.isFasting ? 'bg-red-500 text-white' : 'bg-forest text-white'
          }`}
        >
          {dailyLog.isFasting ? 'End Fast' : 'Start Fast'}
        </button>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold mb-4">Fasting Benefits</h3>
        <div className="space-y-4">
          {[
            { hour: 12, label: 'Ketosis Begins', desc: 'Body starts burning stored fat.' },
            { hour: 16, label: 'Autophagy Starts', desc: 'Cells start cleaning out waste.' },
            { hour: 24, label: 'Stem Cell Reset', desc: 'Deep cellular regeneration.' }
          ].map((b, i) => (
            <div key={i} className={`flex items-start gap-4 p-3 rounded-xl ${elapsed >= b.hour * 3600 ? 'bg-lime/10' : 'opacity-40'}`}>
              <div className="w-8 h-8 rounded-full bg-forest text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                {b.hour}h
              </div>
              <div>
                <h4 className="font-bold text-sm">{b.label}</h4>
                <p className="text-[10px] text-gray-500">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FastingTracker;
