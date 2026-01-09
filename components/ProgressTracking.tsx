
import React from 'react';
import { UserProfile } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ProgressTracking: React.FC<{ profile: UserProfile }> = ({ profile }) => {
  const data = [
    { name: 'Mon', weight: profile.weightKg },
    { name: 'Tue', weight: profile.weightKg - 0.2 },
    { name: 'Wed', weight: profile.weightKg - 0.5 },
    { name: 'Thu', weight: profile.weightKg - 0.4 },
    { name: 'Fri', weight: profile.weightKg - 0.8 },
    { name: 'Sat', weight: profile.weightKg - 1.1 },
    { name: 'Sun', weight: profile.weightKg - 1.3 },
  ];

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Weight Progress</h1>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-end mb-6">
          <div>
            <div className="text-xs font-bold text-gray-400 uppercase mb-1">Current Weight</div>
            <div className="text-3xl font-bold text-forest">{profile.weightKg - 1.3} kg</div>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-gray-400 uppercase mb-1">Goal Left</div>
            <div className="text-lg font-bold text-amber">{(profile.weightKg - 1.3 - profile.targetWeightKg).toFixed(1)} kg</div>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#999'}} />
              <YAxis hide domain={['dataMin - 2', 'dataMax + 2']} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                itemStyle={{ color: '#1E5631', fontWeight: 'bold' }}
              />
              <Line 
                type="monotone" 
                dataKey="weight" 
                stroke="#1E5631" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#1E5631', strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase mb-2">Weeks Left</h3>
          <p className="text-2xl font-bold text-gray-800">{profile.weeksToGoal}</p>
          <p className="text-[10px] text-gray-400">At 0.7kg / week</p>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase mb-2">Weight Loss</h3>
          <p className="text-2xl font-bold text-forest">1.3 kg</p>
          <p className="text-[10px] text-gray-400">This week</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold mb-4">Body Measurements</h3>
        <div className="space-y-4">
          {[
            { label: 'Waist', current: '82 cm', change: '-2 cm' },
            { label: 'Hips', current: '98 cm', change: '-1 cm' },
            { label: 'Chest', current: '95 cm', change: '0 cm' }
          ].map((m, i) => (
            <div key={i} className="flex justify-between items-center pb-3 border-b border-gray-50 last:border-0 last:pb-0">
              <span className="text-sm font-bold text-gray-600">{m.label}</span>
              <div className="flex gap-4">
                <span className="text-sm font-bold">{m.current}</span>
                <span className="text-xs font-bold text-lime-600 bg-lime/10 px-2 py-0.5 rounded">{m.change}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressTracking;
