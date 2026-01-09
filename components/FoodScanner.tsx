
import React, { useState, useRef, useEffect } from 'react';
import { scanMealFromImage } from '../services/geminiService';
import { FoodItem } from '../types';

interface FoodScannerProps {
  onAddFoods: (foods: FoodItem[]) => void;
  onClose: () => void;
}

const FoodScanner: React.FC<FoodScannerProps> = ({ onAddFoods, onClose }) => {
  const [mode, setMode] = useState<'PHOTO' | 'BARCODE'>('PHOTO');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState<any[]>([]);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access error:", err);
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const handleCapture = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const context = canvasRef.current.getContext('2d');
    if (!context) return;
    
    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    context.drawImage(videoRef.current, 0, 0);
    const base64 = canvasRef.current.toDataURL('image/jpeg').split(',')[1];
    
    setCapturedImage(canvasRef.current.toDataURL('image/jpeg'));
    setIsScanning(true);
    
    const response = await scanMealFromImage(base64);
    if (response && response.detected_items) {
      setScanResults(response.detected_items);
    }
    setIsScanning(false);
  };

  const toggleDiaryAdd = () => {
    const foods: FoodItem[] = scanResults.map((item, i) => ({
      id: `scanned-${Date.now()}-${i}`,
      name: item.name,
      calories: item.calories,
      fat: item.fat,
      protein: item.protein,
      carbs: item.net_carbs,
      netCarbs: item.net_carbs,
      servingSize: item.portion,
      category: 'Lunch'
    }));
    onAddFoods(foods);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col text-white">
      <header className="p-4 flex justify-between items-center bg-black/50 absolute top-0 left-0 right-0 z-10">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
          <i className="fa-solid fa-xmark"></i>
        </button>
        <div className="flex bg-white/10 rounded-full p-1">
          <button 
            onClick={() => setMode('PHOTO')}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase ${mode === 'PHOTO' ? 'bg-forest text-white' : 'text-white/60'}`}
          >
            Photo
          </button>
          <button 
            onClick={() => setMode('BARCODE')}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase ${mode === 'BARCODE' ? 'bg-forest text-white' : 'text-white/60'}`}
          >
            Barcode
          </button>
        </div>
        <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
          <i className="fa-solid fa-bolt"></i>
        </button>
      </header>

      {!capturedImage ? (
        <div className="flex-1 relative">
          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {mode === 'PHOTO' ? (
              <div className="w-64 h-64 border-2 border-dashed border-white/50 rounded-[40px] flex items-end justify-center pb-4">
                <span className="text-[10px] font-bold bg-black/40 px-3 py-1 rounded-full">Center your meal</span>
              </div>
            ) : (
              <div className="w-72 h-40 border-2 border-lime rounded-2xl relative overflow-hidden">
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-lime animate-scan-line"></div>
              </div>
            )}
          </div>

          <div className="absolute bottom-12 left-0 right-0 flex justify-center items-center gap-8">
            <button className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
              <i className="fa-solid fa-image"></i>
            </button>
            <button 
              onClick={handleCapture}
              className="w-20 h-20 rounded-full border-4 border-white/30 flex items-center justify-center bg-white active:scale-90 transition-transform"
            >
              <div className="w-16 h-16 rounded-full bg-white border-2 border-black/10"></div>
            </button>
            <button onClick={() => {}} className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
              <i className="fa-solid fa-keyboard"></i>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto bg-gray-50 text-gray-800 p-6 pt-20 animate-fade-in pb-24">
          <div className="relative h-48 rounded-[32px] overflow-hidden mb-6 shadow-xl">
            <img src={capturedImage} alt="Capture" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
              <span className="text-white text-xs font-bold uppercase">Image Analysis Results</span>
            </div>
            <button 
              onClick={() => { setCapturedImage(null); setScanResults([]); }}
              className="absolute top-4 right-4 w-8 h-8 bg-black/40 text-white rounded-full flex items-center justify-center"
            >
              <i className="fa-solid fa-rotate-left"></i>
            </button>
          </div>

          {isScanning ? (
            <div className="space-y-4 text-center py-12">
              <div className="w-16 h-16 border-4 border-forest border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="font-bold text-forest animate-pulse">Analyzing your meal...</p>
              <p className="text-xs text-gray-400">Gemini Vision identifying nutrients</p>
            </div>
          ) : (
            <div className="space-y-6">
              {scanResults.map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-[28px] shadow-sm border border-gray-100 animate-slide-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">{item.portion}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          item.keto_status === 'friendly' ? 'bg-forest/10 text-forest' : 
                          item.keto_status === 'moderate' ? 'bg-amber/10 text-amber' : 'bg-red-50 text-red-500'
                        }`}>
                          {item.keto_status}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-gray-400">{(item.confidence * 100).toFixed(0)}% Conf</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 mb-4">
                    <div className="bg-gray-50 p-2 rounded-xl text-center">
                      <p className="text-[8px] font-bold text-gray-400 uppercase">Cal</p>
                      <p className="text-xs font-bold">{item.calories}</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded-xl text-center">
                      <p className="text-[8px] font-bold text-gray-400 uppercase">Fat</p>
                      <p className="text-xs font-bold">{item.fat}g</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded-xl text-center">
                      <p className="text-[8px] font-bold text-gray-400 uppercase">Prot</p>
                      <p className="text-xs font-bold">{item.protein}g</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded-xl text-center">
                      <p className="text-[8px] font-bold text-gray-400 uppercase">Carb</p>
                      <p className="text-xs font-bold text-forest">{item.net_carbs}g</p>
                    </div>
                  </div>

                  {item.alternative_suggestion && (
                    <p className="text-[10px] text-amber-700 bg-amber/10 p-2 rounded-lg italic">
                      <i className="fa-solid fa-lightbulb mr-1"></i> {item.alternative_suggestion}
                    </p>
                  )}
                </div>
              ))}
              
              <button 
                onClick={toggleDiaryAdd}
                className="w-full py-5 bg-forest text-white font-bold rounded-3xl shadow-xl active:scale-95 transition-all mt-4"
              >
                ADD ALL TO DIARY
              </button>
            </div>
          )}
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
      
      <style>{`
        @keyframes scan-line {
          0% { top: 0; }
          100% { top: 100%; }
        }
        .animate-scan-line {
          animation: scan-line 2s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default FoodScanner;
