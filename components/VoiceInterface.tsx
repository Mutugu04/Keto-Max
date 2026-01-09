
import React, { useState, useEffect } from 'react';
import { processVoiceCommand } from '../services/geminiService';
import { UserProfile, FoodItem } from '../types';

interface VoiceInterfaceProps {
  profile: UserProfile;
  onAddFoods: (foods: FoodItem[]) => void;
  onLogSteps: (steps: number) => void;
  onClose: () => void;
}

const VoiceInterface: React.FC<VoiceInterfaceProps> = ({ profile, onAddFoods, onLogSteps, onClose }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [status, setStatus] = useState('Hold to record command');

  const startRecording = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Speech recognition not supported.");
      return;
    }
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    
    recognition.onstart = () => {
      setIsRecording(true);
      setStatus("Listening...");
    };

    recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
      handleVoiceCommand(result);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
  };

  const handleVoiceCommand = async (text: string) => {
    setIsProcessing(true);
    setStatus("Analyzing command...");
    
    const result = await processVoiceCommand(text, profile);
    
    if (result && result.action !== 'UNKNOWN') {
      setStatus(result.confirmationMessage);
      
      if (result.action === 'ADD_FOOD' && result.data?.foods) {
        const foodItems: FoodItem[] = result.data.foods.map((f: any, i: number) => ({
          id: `voice-${Date.now()}-${i}`,
          name: f.name,
          calories: 100, // Placeholder
          fat: 5,
          protein: 5,
          carbs: 5,
          netCarbs: 5,
          servingSize: f.quantity || '1 portion',
          category: f.category || 'Breakfast'
        }));
        onAddFoods(foodItems);
      } else if (result.action === 'LOG_STEPS' && result.data?.steps) {
        onLogSteps(result.data.steps);
      }
      
      // Voice feedback simulation (using standard TTS)
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(result.confirmationMessage);
        window.speechSynthesis.speak(utterance);
      }

      setTimeout(() => onClose(), 3000);
    } else {
      setStatus("Sorry, I didn't catch that. Try 'Add 2 eggs to breakfast'");
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-forest/95 z-[100] flex flex-col items-center justify-center text-white p-8">
      <button onClick={onClose} className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
        <i className="fa-solid fa-xmark"></i>
      </button>

      <div className="text-center space-y-8 max-w-xs">
        <h2 className="text-2xl font-bold">KetoMax Voice</h2>
        
        <div className="h-24 flex items-center justify-center gap-1">
          {isRecording ? (
            [...Array(8)].map((_, i) => (
              <div 
                key={i} 
                className="w-1.5 bg-lime rounded-full animate-waveform"
                style={{ animationDelay: `${i * 0.1}s`, height: '20px' }}
              ></div>
            ))
          ) : (
            <i className="fa-solid fa-microphone-lines text-5xl text-white/20"></i>
          )}
        </div>

        <div className="space-y-2">
          <p className={`text-sm font-bold uppercase tracking-widest ${isProcessing ? 'text-lime' : 'text-white/60'}`}>
            {status}
          </p>
          {transcript && (
            <p className="text-lg italic font-medium">"{transcript}"</p>
          )}
        </div>

        <button 
          onMouseDown={startRecording}
          onMouseUp={() => setIsRecording(false)}
          onTouchStart={startRecording}
          onTouchEnd={() => setIsRecording(false)}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
            isRecording ? 'bg-red-500 scale-110 shadow-[0_0_40px_rgba(239,68,68,0.5)]' : 'bg-white text-forest shadow-xl'
          }`}
        >
          <i className={`fa-solid ${isProcessing ? 'fa-spinner fa-spin' : 'fa-microphone'} text-3xl`}></i>
        </button>

        <div className="pt-8">
          <p className="text-[10px] text-white/40 font-bold uppercase mb-4">Try saying</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["Log 2000 steps", "Add 2 boiled eggs", "How many carbs in a cup of rice?"].map(t => (
              <span key={t} className="text-[9px] bg-white/10 px-3 py-1.5 rounded-full font-bold">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes waveform {
          0%, 100% { height: 10px; }
          50% { height: 60px; }
        }
        .animate-waveform {
          animation: waveform 0.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default VoiceInterface;
