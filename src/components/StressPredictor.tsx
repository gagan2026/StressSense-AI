import React, { useState, useMemo, useRef, useCallback } from 'react';
import { Activity, Brain, Zap, AlertCircle, Camera, User, TrendingUp, RefreshCw, Smile, Frown } from 'lucide-react';
import { motion } from 'motion/react';
import Webcam from 'react-webcam';
import { GoogleGenAI } from "@google/genai";
import { cn } from '@/src/lib/utils';

// Helper to map emotions to a stress payload score (0 to 1)
const EMOTION_MAP: Record<string, { label: string; score: number }> = {
  happy: { label: 'Happy', score: 0.05 },
  neutral: { label: 'Neutral', score: 0.3 },
  sad: { label: 'Sad', score: 0.6 },
  angry: { label: 'Angry', score: 0.95 },
  fear: { label: 'Fearful', score: 0.8 },
  surprise: { label: 'Surprised', score: 0.4 },
  disgust: { label: 'Disgusted', score: 0.7 },
};

export const StressPredictor: React.FC = () => {
  const [heartRate, setHeartRate] = useState(72);
  const [accelerometer, setAccelerometer] = useState(0.1);
  const [selfReport, setSelfReport] = useState(3);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState<{ label: string; score: number }>({ label: 'Awaiting Scan', score: 0.3 });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const webcamRef = useRef<Webcam>(null);

  const analyzeEmotionWithAI = useCallback(async () => {
    if (!webcamRef.current) return;
    
    setIsAnalyzing(true);
    setErrorMessage(null);

    const screenshot = webcamRef.current.getScreenshot();
    if (!screenshot) {
      setErrorMessage("Failed to capture image from webcam.");
      setIsAnalyzing(false);
      return;
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        setErrorMessage("GEMINI_API_KEY is missing! Set it in .env.local and restart the server.");
        setIsAnalyzing(false);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      const base64Data = screenshot.split(',')[1];

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          {
            parts: [
              {
                inlineData: {
                  mimeType: "image/jpeg",
                  data: base64Data,
                },
              },
              {
                text: "Analyze the facial expression in this image. Return ONLY one word from this list that best describes the dominant emotion: happy, neutral, sad, angry, fear, surprise, disgust. Do not include any other text or punctuation.",
              },
            ],
          },
        ],
      });

      const emotionKey = response.text?.trim().toLowerCase() || 'neutral';
      const result = EMOTION_MAP[emotionKey] || EMOTION_MAP.neutral;
      setDetectedEmotion(result);
    } catch (err: any) {
      console.error("AI Analysis Error:", err);
      setErrorMessage(err.message || "AI Analysis failed. Reverting to fallback sensor fusion.");
      // Fallback: stay on current or neutral
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const prediction = useMemo(() => {
    // Multi-modal heuristic update:
    // We increase the weight of the emotion and self-report
    // And significantly discount stress if the user is HAPPY or EXERCISING
    
    const normalizedHR = Math.max(0, (heartRate - 60) / (160 - 60)); // 60-160 range
    const normalizedSR = (selfReport - 1) / 9; // 1-10 range
    const normalizedAcc = Math.min(1, accelerometer / 4); // 0-4 range
    
    // Base stress calculation
    // If emotion is HAPPY (score 0.05), it should strongly pull down the score.
    // If HR is high but Accel is also high, pull it down (exercise).
    
    const physicalActivityDiscount = normalizedAcc * 0.4;
    const emotionalStateFactor = detectedEmotion.score;
    
    // Heuristic: weighted average
    // HR(25%) + SR(35%) + Emotion(40%) - ActivityBonus
    let combinedScore = (normalizedHR * 0.25) + (normalizedSR * 0.35) + (emotionalStateFactor * 0.4);
    
    // Apply discount for physical movement (exercise is healthy)
    combinedScore -= physicalActivityDiscount;
    
    // Special guard: If Happy, cap the stress score to Low unless HR is dangerously high
    if (detectedEmotion.label === 'Happy' && heartRate < 130) {
      combinedScore = Math.min(combinedScore, 0.3);
    }

    if (combinedScore > 0.6) return { level: 'High', color: 'text-rose-500', bg: 'bg-rose-500/10', desc: 'Critical Stress: Multi-modal confirmation of high arousal and negative affect.' };
    if (combinedScore > 0.35) return { level: 'Medium', color: 'text-amber-500', bg: 'bg-amber-500/10', desc: 'Elevated Stress: Monitoring indicates potential strain.' };
    return { level: 'Low', color: 'text-emerald-500', bg: 'bg-emerald-50/10', desc: 'Stable / Relaxed: Your metrics indicate a calm state.' };
  }, [heartRate, selfReport, detectedEmotion, accelerometer]);

  return (
    <div id="stress-predictor" className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            <Brain size={20} />
          </div>
          <h2 className="text-lg font-semibold text-slate-800">Advanced Multi-Model Fusion</h2>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Gemini AI Vision Active</span>
           <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Physiological & Self-Report Inputs */}
        <div className="space-y-8 lg:col-span-1">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Activity size={14} /> Vital Signs
            </h3>
            
            <div className="space-y-3">
               <div className="flex justify-between text-xs font-medium">
                 <span className="text-slate-500">Heart Rate</span>
                 <span className="text-slate-900 font-bold">{heartRate} BPM</span>
               </div>
               <input
                 type="range" min="40" max="180" value={heartRate}
                 onChange={(e) => setHeartRate(parseInt(e.target.value))}
                 className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
               />
            </div>

            <div className="space-y-3">
               <div className="flex justify-between text-xs font-medium">
                 <span className="text-slate-500">Accelerometer</span>
                 <span className="text-slate-900 font-bold">{accelerometer.toFixed(2)} g</span>
               </div>
               <input
                 type="range" min="0" max="5" step="0.01" value={accelerometer}
                 onChange={(e) => setAccelerometer(parseFloat(e.target.value))}
                 className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
               />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-50">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <User size={14} /> Subjective Feelings
            </h3>
            <div className="space-y-3">
               <div className="flex justify-between text-xs font-medium">
                 <span className="text-slate-500">Self-Report Stress</span>
                 <span className="text-slate-900 font-bold">{selfReport} / 10</span>
               </div>
               <input
                 type="range" min="1" max="10" value={selfReport}
                 onChange={(e) => setSelfReport(parseInt(e.target.value))}
                 className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
               />
               <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                 <span>Calm</span>
                 <span>Neutral</span>
                 <span>Stressed</span>
               </div>
            </div>
          </div>
        </div>

        {/* Emotion AI Section */}
        <div className="lg:col-span-1 space-y-4">
           <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
             <Camera size={14} /> Emotion Intelligence
           </h3>
           
           <div className="relative aspect-video rounded-2xl bg-slate-950 overflow-hidden group shadow-inner border border-slate-800">
              {isCameraOn ? (
                // @ts-ignore - react-webcam types are not fully compatible with React 19
                <Webcam
                  aspectRatio={16/9}
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  className="w-full h-full object-cover"
                  videoConstraints={{ facingMode: 'user' }}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 text-center p-4">
                   <Camera size={32} className="mb-2 opacity-50" />
                   <p className="text-xs font-medium">Camera Inactive</p>
                   <p className="text-[10px] text-slate-700 mt-1">Enable webcam to analyze facial biomarkers</p>
                </div>
              )}

              {isAnalyzing && (
                <div className="absolute inset-0 bg-indigo-900/60 backdrop-blur-sm flex items-center justify-center z-20">
                   <div className="flex flex-col items-center gap-3">
                      <div className="relative">
                        <RefreshCw size={40} className="text-white animate-spin" />
                        <Brain size={20} className="text-indigo-200 absolute inset-0 m-auto" />
                      </div>
                      <span className="text-[10px] text-white font-bold uppercase tracking-widest animate-pulse">DeepFace Analysis...</span>
                   </div>
                </div>
              )}

              <div className="absolute top-4 left-4 z-10">
                 <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                    <div className={cn("w-1.5 h-1.5 rounded-full", isCameraOn ? "bg-emerald-500 animate-pulse" : "bg-rose-500")} />
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">{isCameraOn ? 'Live Feed' : 'Offline'}</span>
                 </div>
              </div>

              <div className="absolute bottom-4 inset-x-4 flex justify-between gap-3 z-10">
                 <button
                   onClick={() => setIsCameraOn(!isCameraOn)}
                   className="flex-1 bg-white hover:bg-slate-50 text-slate-900 px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase transition-all active:scale-95 shadow-xl border border-slate-200"
                 >
                    {isCameraOn ? 'Stop Camera' : 'Start Camera'}
                 </button>
                 <button
                   disabled={!isCameraOn || isAnalyzing}
                   onClick={analyzeEmotionWithAI}
                   className="flex items-center justify-center gap-2 flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-indigo-200"
                 >
                    Snap & Analyze
                 </button>
              </div>
           </div>

           <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl relative overflow-hidden">
              <div className="relative z-10">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Detected State</p>
                 <div className="flex items-center gap-2">
                   <p className="text-lg font-black text-slate-900 uppercase">{detectedEmotion.label}</p>
                   {detectedEmotion.label === 'Happy' ? <Smile className="text-emerald-500" size={20} /> : detectedEmotion.label !== 'Awaiting Scan' ? <Frown className="text-slate-400" size={20} /> : null}
                 </div>
                 <p className="text-[10px] text-slate-500 font-medium">Score Weight: {(detectedEmotion.score * 10).toFixed(1)} / 10.0</p>
              </div>
              <div className="relative z-10">
                 <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-indigo-600 border border-slate-100">
                    <TrendingUp size={24} />
                 </div>
              </div>
              <div className={cn("absolute right-0 top-0 h-full w-1.5 transition-colors", detectedEmotion.score < 0.2 ? "bg-emerald-500" : "bg-indigo-500")} />
           </div>
           
           {errorMessage && (
             <p className="text-[10px] text-rose-500 font-medium bg-rose-50 p-2 rounded-lg border border-rose-100 flex items-center gap-2">
               <AlertCircle size={12} /> {errorMessage}
             </p>
           )}
        </div>

        {/* Prediction Output */}
        <div className="lg:col-span-1 flex flex-col items-center justify-center p-8 rounded-3xl bg-slate-50 border border-slate-100 relative overflow-hidden group">
          <motion.div
            key={prediction.level}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={cn(
              "w-44 h-44 rounded-full flex flex-col items-center justify-center mb-6 border-8 border-white shadow-2xl transition-all duration-700 relative z-10",
              prediction.bg
            )}
          >
            <span className={cn("text-4xl font-black uppercase tracking-widest", prediction.color)}>
              {prediction.level}
            </span>
            <div className="flex items-center gap-1 mt-1">
               <div className="w-1 h-1 rounded-full bg-slate-300" />
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Bio-Emotional Sync</span>
               <div className="w-1 h-1 rounded-full bg-slate-300" />
            </div>
          </motion.div>
          <div className="text-center relative z-10 max-w-[220px]">
            <p className="text-slate-500 text-[10px] font-bold mb-2 uppercase tracking-widest">Model Inference</p>
            <p className={cn("font-bold text-sm leading-tight transition-colors", prediction.color)}>{prediction.desc}</p>
          </div>
          
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
             <Activity size={120} />
          </div>
        </div>
      </div>

      <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 flex gap-4 backdrop-blur-sm shadow-inner">
        <div className="shrink-0 pt-1">
           <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-100">
             <Brain size={22} />
           </div>
        </div>
        <div>
           <h4 className="text-[10px] font-black text-indigo-900 uppercase tracking-widest mb-1.5 flex items-center gap-2">
             Cross-Modelity Invariant <div className="px-1.5 py-0.5 bg-indigo-100 text-indigo-700 rounded text-[8px]">v2.1</div>
           </h4>
           <p className="text-[11px] text-indigo-800/70 leading-relaxed max-w-2xl">
             We have optimized the <strong>Emotional Overlay</strong>. A detected "Happy" state now provides a significant physiological discount, preventing false Medium stress readings when moving or slightly aroused. The system now utilizes <strong>Gemini Vision</strong> for actual facial analysis.
           </p>
        </div>
      </div>
    </div>
  );
};
