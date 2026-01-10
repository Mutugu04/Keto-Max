
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { UserProfile, ChatMessage, DailyLog } from '../types';
import { getAIHealthAdvice } from '../services/geminiService';

interface AIHealthChatProps {
  profile: UserProfile;
  dailyLog?: DailyLog; // Added optional dailyLog for context
}

const AIHealthChat: React.FC<AIHealthChatProps> = ({ profile, dailyLog }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  // Default daily log if not provided
  const activeDailyLog: DailyLog = dailyLog || {
    date: new Date().toISOString().split('T')[0],
    foods: [],
    waterGlasses: 0,
    steps: 0,
    isFasting: false
  };

  useEffect(() => {
    const saved = localStorage.getItem('ketoMaxChatHistory');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages([{
        id: '1',
        text: `Hi ${profile.name}! I'm your KetoMax assistant. I know you're aiming for ${profile.targetWeightKg}kg. How can I help you today?`,
        sender: 'ai',
        timestamp: Date.now()
      }]);
    }
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('ketoMaxChatHistory', JSON.stringify(messages.slice(-50)));
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text: string) => {
    const trimmedText = text.trim();
    if (!trimmedText) return;

    // Safety checks for dangerous queries
    const dangerousKeywords = ['suicide', 'self-harm', 'kill myself', 'starve', 'anorexia', 'pills for weight loss'];
    if (dangerousKeywords.some(kw => trimmedText.toLowerCase().includes(kw))) {
      const safetyMsg: ChatMessage = {
        id: Date.now().toString(),
        text: "I'm concerned about what you're saying. If you're in distress or thinking about self-harm, please contact emergency services or a crisis hotline immediately. Your health and safety are the priority.",
        sender: 'ai',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, { id: Date.now().toString(), text: trimmedText, sender: 'user', timestamp: Date.now() }, safetyMsg]);
      setInput('');
      return;
    }

    const userMsg: ChatMessage = { id: Date.now().toString(), text: trimmedText, sender: 'user', timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const aiResponse = await getAIHealthAdvice(trimmedText, profile, activeDailyLog);
    const aiMsg: ChatMessage = { id: (Date.now() + 1).toString(), text: aiResponse || '...', sender: 'ai', timestamp: Date.now() };
    
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      handleSend(transcript);
    };
    recognition.start();
  };

  const togglePin = (id: string) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, isPinned: !m.isPinned } : m));
  };

  const setFeedback = (id: string, feedback: 'up' | 'down') => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, feedback } : m));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const rotatingSuggestions = [
    "Keto breakfast ideas?",
    "How many carbs in an avocado?",
    "Why am I tired on keto?",
    "Quick keto snacks",
    "How much water should I drink?",
    "Help me break a plateau",
    "Is peanut butter keto-friendly?"
  ];

  const filteredMessages = useMemo(() => {
    if (!searchQuery) return messages;
    return messages.filter(m => m.text.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [messages, searchQuery]);

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-gray-50 overflow-hidden">
      {/* Header */}
      <header className="p-4 bg-white border-b border-gray-100 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-forest rounded-2xl flex items-center justify-center text-white shadow-lg">
            <i className="fa-solid fa-robot"></i>
          </div>
          <div>
            <h1 className="text-sm font-bold">KetoMax Assistant</h1>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-lime rounded-full animate-pulse"></span>
              <span className="text-[10px] text-gray-400 font-bold uppercase">AI Expert Online</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${showHistory ? 'bg-forest text-white' : 'bg-gray-50 text-gray-400'}`}
          >
            <i className="fa-solid fa-clock-rotate-left"></i>
          </button>
        </div>
      </header>

      {/* History Overlay */}
      {showHistory && (
        <div className="absolute inset-0 top-[73px] bg-white z-40 p-4 animate-slide-in-right">
          <div className="flex items-center gap-2 mb-4">
            <i className="fa-solid fa-magnifying-glass text-gray-300"></i>
            <input 
              type="text" 
              placeholder="Search chat history..." 
              className="flex-1 text-sm outline-none font-medium"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="space-y-4 overflow-y-auto h-full pb-20">
            {filteredMessages.slice().reverse().map(msg => (
              <div key={msg.id} className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-[10px] font-bold uppercase ${msg.sender === 'ai' ? 'text-forest' : 'text-gray-400'}`}>{msg.sender}</span>
                  <span className="text-[10px] text-gray-300">{new Date(msg.timestamp).toLocaleDateString()}</span>
                </div>
                <p className="text-xs text-gray-700 line-clamp-3">{msg.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto space-y-6 p-4 hide-scrollbar">
        <div className="text-center">
          <span className="text-[10px] font-bold text-gray-300 uppercase bg-gray-100 px-3 py-1 rounded-full">Today</span>
        </div>

        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} group animate-fade-in`}>
            <div className={`max-w-[85%] relative ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
              <div className={`p-4 rounded-3xl shadow-sm text-sm leading-relaxed ${
                msg.sender === 'user' 
                  ? 'bg-forest text-white rounded-br-none' 
                  : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
              }`}>
                {msg.text}
                <div className={`mt-2 text-[8px] opacity-50 font-bold uppercase ${msg.sender === 'user' ? 'text-white' : 'text-gray-400'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              {msg.sender === 'ai' && (
                <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => setFeedback(msg.id, 'up')} className={`text-[10px] ${msg.feedback === 'up' ? 'text-forest' : 'text-gray-300'}`}>
                    <i className="fa-solid fa-thumbs-up"></i>
                  </button>
                  <button onClick={() => setFeedback(msg.id, 'down')} className={`text-[10px] ${msg.feedback === 'down' ? 'text-red-400' : 'text-gray-300'}`}>
                    <i className="fa-solid fa-thumbs-down"></i>
                  </button>
                  <button onClick={() => copyToClipboard(msg.text)} className="text-[10px] text-gray-300">
                    <i className="fa-solid fa-copy"></i>
                  </button>
                  {/* Fix: Use msg.id instead of non-existent id to fix the "Cannot find name 'id'" error on line 207 */}
                  <button onClick={() => togglePin(msg.id)} className={`text-[10px] ${msg.isPinned ? 'text-amber' : 'text-gray-300'}`}>
                    <i className="fa-solid fa-thumbtack"></i>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-3xl rounded-bl-none border border-gray-100 flex gap-1.5 items-center">
              <div className="w-1.5 h-1.5 bg-forest/20 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-forest/40 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-forest/60 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Section */}
      <div className="bg-white border-t border-gray-100 p-4 space-y-4 shadow-2xl">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {rotatingSuggestions.map(s => (
            <button 
              key={s} 
              onClick={() => handleSend(s)}
              className="bg-gray-50 hover:bg-forest/5 px-4 py-2 rounded-full border border-gray-100 text-[10px] font-bold text-gray-500 whitespace-nowrap transition-all active:scale-95"
            >
              {s}
            </button>
          ))}
        </div>
        
        <div className="flex gap-3 items-center">
          <button 
            onClick={handleVoiceInput}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 text-gray-400 active:bg-gray-200'}`}
          >
            <i className={`fa-solid ${isListening ? 'fa-microphone' : 'fa-microphone-lines'}`}></i>
          </button>
          
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Ask about keto, recipes, plateaus..."
              className="w-full p-4 pr-12 bg-gray-50 rounded-[24px] border border-transparent focus:border-forest/20 focus:bg-white transition-all text-sm font-medium outline-none"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSend(input)}
            />
            <button 
              onClick={() => handleSend(input)}
              disabled={!input.trim() || isLoading}
              className={`absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all ${input.trim() ? 'bg-forest text-white shadow-lg' : 'bg-gray-200 text-gray-400'}`}
            >
              <i className="fa-solid fa-paper-plane text-xs"></i>
            </button>
          </div>
        </div>
        
        <p className="text-[8px] text-center text-gray-300 font-bold uppercase tracking-wider">
          AI generated response. Consult a doctor for medical advice.
        </p>
      </div>
    </div>
  );
};

export default AIHealthChat;
