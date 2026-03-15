
import React, { useState, useEffect, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle, Timer, Play, Pause, RotateCcw, Info, PartyPopper, Utensils, Star } from 'lucide-react';
import { Recipe } from '../types';
import { CULINARY_GLOSSARY } from '../constants';

interface Props {
  recipe: Recipe;
  onClose: () => void;
}

const CookModeOverlay: React.FC<Props> = ({ recipe, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [isExiting, setIsExiting] = useState(false);
  const [selectedTerm, setSelectedTerm] = useState<{term: string, desc: string} | null>(null);
  const [isCelebrating, setIsCelebrating] = useState(false);
  
  // Timer State
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [initialTime, setInitialTime] = useState<number | null>(null);

  const totalSteps = recipe.steps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  // Coriandoli generati solo quando serve
  const confettiParticles = useMemo(() => {
    if (!isCelebrating) return [];
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
      color: ['#10b981', '#fbbf24', '#f87171', '#3b82f6', '#8b5cf6'][Math.floor(Math.random() * 5)],
      size: `${Math.random() * 8 + 6}px`,
      rotate: `${Math.random() * 360}deg`,
    }));
  }, [isCelebrating]);

  const detectedTimeSeconds = useMemo(() => {
    const stepText = recipe.steps[currentStep].toLowerCase();
    const match = stepText.match(/(\d+)\s*(min|minuti)/);
    if (match && match[1]) {
      return parseInt(match[1]) * 60;
    }
    return null;
  }, [currentStep, recipe.steps]);

  useEffect(() => {
    if (detectedTimeSeconds) {
      setInitialTime(detectedTimeSeconds);
      setTimeLeft(detectedTimeSeconds);
      setIsTimerRunning(false);
    } else {
      setInitialTime(null);
      setTimeLeft(null);
      setIsTimerRunning(false);
    }
    setSelectedTerm(null);
  }, [detectedTimeSeconds, currentStep]);

  useEffect(() => {
    let interval: any;
    if (isTimerRunning && timeLeft !== null && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => (prev !== null ? prev - 1 : null));
      }, 1000);
    } else if (timeLeft === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  const changeStep = (newStep: number, newDirection: 'forward' | 'backward') => {
    setDirection(newDirection);
    setIsExiting(true);
    
    setTimeout(() => {
        setCurrentStep(newStep);
        setIsExiting(false);
    }, 350);
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      changeStep(currentStep + 1, 'forward');
    } else {
      // Trigger Celebrazione invece di chiudere subito
      setIsCelebrating(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      changeStep(currentStep - 1, 'backward');
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsTimerRunning(!isTimerRunning);
  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimeLeft(initialTime);
  };

  const renderStepText = (text: string) => {
    const termsPattern = new RegExp(`\\b(${Object.keys(CULINARY_GLOSSARY).join('|')})\\b`, 'gi');
    let lastIndex = 0;
    const elements: React.ReactNode[] = [];

    while (true) {
      const match = termsPattern.exec(text);
      if (!match) break;
      
      if (match.index > lastIndex) {
        elements.push(text.substring(lastIndex, match.index));
      }

      const term = match[0];
      const definition = CULINARY_GLOSSARY[term.toLowerCase()];

      elements.push(
        <button
          key={match.index}
          onClick={() => setSelectedTerm({ term: term, desc: definition })}
          className="inline-flex items-center mx-1 px-1.5 py-0.5 -mb-1 rounded-md bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-200 hover:text-white border-b-2 border-emerald-500/50 hover:border-emerald-400 transition-all cursor-pointer font-bold relative group"
        >
           {term}
           <Info className="w-3 h-3 ml-1 opacity-50" />
        </button>
      );

      lastIndex = termsPattern.lastIndex;
    }

    if (lastIndex < text.length) {
      elements.push(text.substring(lastIndex));
    }

    return elements.length > 0 ? elements : text;
  };

  const getAnimationClass = () => {
    if (isExiting) {
        return direction === 'forward' ? 'animate-slide-out-left' : 'animate-slide-out-right';
    }
    return direction === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left';
  };

  if (isCelebrating) {
    return (
      <div className="fixed inset-0 z-[110] bg-slate-900 flex flex-col items-center justify-center p-6 text-center overflow-hidden animate-pop-in">
        {/* Confetti Particles */}
        {confettiParticles.map((p) => (
          <div
            key={p.id}
            className="confetti animate-confetti-fall"
            style={{
              left: p.left,
              backgroundColor: p.color,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              transform: `rotate(${p.rotate})`,
              borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            }}
          />
        ))}

        {/* Victory Content */}
        <div className="relative z-10 max-w-sm space-y-8">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-emerald-500 blur-3xl opacity-30 animate-pulse rounded-full"></div>
            <div className="relative bg-gradient-to-br from-emerald-400 to-teal-500 p-8 rounded-full shadow-2xl shadow-emerald-500/40 animate-bounceIn">
              <Utensils size={64} className="text-white" strokeWidth={1.5} />
            </div>
            <div className="absolute -top-4 -right-4 bg-amber-400 p-3 rounded-full shadow-lg animate-bounce" style={{ animationDelay: '0.2s' }}>
                <Star className="w-6 h-6 text-white fill-current" />
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
              Ottimo Lavoro!
            </h2>
            <p className="text-xl text-emerald-300 font-bold uppercase tracking-[0.2em] animate-pulse">
              Buon Appetito 👨‍🍳
            </p>
          </div>

          <p className="text-slate-400 text-lg">
            Hai completato con successo <b>{recipe.title}</b>. Sei pronto per gustarla!
          </p>

          <button 
            onClick={onClose}
            className="w-full py-5 rounded-2xl bg-white text-slate-900 font-black text-xl shadow-xl hover:bg-slate-100 transform hover:-translate-y-1 transition-all btn-interactive flex items-center justify-center gap-3"
          >
            <RotateCcw className="w-6 h-6" /> Torna alla Home
          </button>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-4xl opacity-20 animate-bounce" style={{ animationDelay: '0s' }}>🍅</div>
        <div className="absolute top-20 right-10 text-4xl opacity-20 animate-bounce" style={{ animationDelay: '0.5s' }}>🥬</div>
        <div className="absolute bottom-20 left-20 text-4xl opacity-20 animate-bounce" style={{ animationDelay: '1s' }}>🍝</div>
        <div className="absolute bottom-10 right-20 text-4xl opacity-20 animate-bounce" style={{ animationDelay: '1.5s' }}>🍷</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900 text-white flex flex-col animate-expand-green overflow-hidden selection:bg-emerald-500/30 selection:text-white">
      
      {/* 1. Header & Progress */}
      <div className="pt-6 pb-4 px-6 flex justify-between items-center relative z-20">
        <div className="flex flex-col">
            <h2 className="text-emerald-400 text-xs font-black tracking-widest uppercase mb-1">Cucina Immersiva</h2>
            <h1 className="text-white font-bold text-lg leading-none truncate max-w-[200px] sm:max-w-md">{recipe.title}</h1>
        </div>
        
        <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors btn-interactive"
        >
            <X className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-white/10 w-full">
        <div 
            className="h-full bg-emerald-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* 2. Main Content (Step) */}
      <div className="flex-1 relative flex items-center justify-center p-6 overflow-hidden">
        
        <div 
            key={`bg-${currentStep}`} 
            className={`absolute font-black text-[200px] sm:text-[300px] text-white/5 select-none pointer-events-none center-center z-0 scale-150 transform translate-x-10 transition-all duration-300 ${isExiting ? 'opacity-0 scale-110' : 'opacity-100 scale-150'}`}
        >
            {currentStep + 1}
        </div>

        <div 
            className={`relative z-10 w-full max-w-2xl flex flex-col gap-8 ${getAnimationClass()}`}
            style={{ willChange: 'transform, opacity' }} 
        > 
            <div className="inline-flex items-center gap-2 self-start bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-sm font-bold border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Step {currentStep + 1} di {totalSteps}
            </div>

            <p className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight md:leading-snug text-slate-100 drop-shadow-md">
                {renderStepText(recipe.steps[currentStep])}
            </p>

            {initialTime !== null && timeLeft !== null && (
                <div className="mt-4 p-4 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-between shadow-lg max-w-sm animate-pop-in">
                    <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-xl ${isTimerRunning ? 'bg-amber-500 text-white animate-pulse' : 'bg-slate-700 text-slate-400'}`}>
                            <Timer className="w-6 h-6" />
                        </div>
                        <div>
                            <span className="text-3xl font-mono font-bold tracking-wider">{formatTime(timeLeft)}</span>
                            <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Timer integrato</p>
                        </div>
                    </div>
                    
                    <div className="flex gap-2">
                        <button 
                            onClick={toggleTimer}
                            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg btn-interactive ${isTimerRunning ? 'bg-amber-500/20 text-amber-500 hover:bg-amber-500/30' : 'bg-emerald-500 text-white hover:bg-emerald-600'}`}
                        >
                            {isTimerRunning ? <Pause className="fill-current" /> : <Play className="fill-current ml-1" />}
                        </button>
                        <button 
                             onClick={resetTimer}
                             className="w-12 h-12 rounded-full bg-slate-700 text-slate-300 hover:bg-slate-600 flex items-center justify-center btn-interactive"
                        >
                            <RotateCcw className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}
        </div>
        
        {selectedTerm && (
            <div className="absolute bottom-6 left-6 right-6 z-50 animate-pop-in">
                <div className="bg-slate-800/90 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl relative max-w-lg mx-auto">
                    <button 
                        onClick={() => setSelectedTerm(null)}
                        className="absolute top-2 right-2 p-1.5 bg-white/5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white"
                    >
                        <X className="w-4 h-4" />
                    </button>
                    <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                            <Info className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="font-bold text-white text-lg capitalize mb-1 flex items-center gap-2">
                                {selectedTerm.term}
                            </h4>
                            <p className="text-slate-300 text-sm leading-relaxed">
                                {selectedTerm.desc}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        )}
      </div>

      {/* 3. Footer Navigation Controls */}
      <div className="p-6 bg-slate-800/50 backdrop-blur-lg border-t border-white/5 grid grid-cols-2 gap-4 h-32 relative z-30">
         <button 
            onClick={handlePrev}
            disabled={currentStep === 0 || isExiting}
            className="rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-3 text-white font-bold text-lg hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all btn-interactive"
         >
            <ChevronLeft className="w-6 h-6" /> Indietro
         </button>

         <button 
            onClick={handleNext}
            disabled={isExiting}
            className={`rounded-2xl flex items-center justify-center gap-3 font-black text-xl shadow-lg transition-all btn-interactive
                ${currentStep === totalSteps - 1 
                    ? 'bg-emerald-500 text-white hover:bg-emerald-400' 
                    : 'bg-white text-slate-900 hover:bg-slate-100'
                }
            `}
         >
            {currentStep === totalSteps - 1 ? (
                <>Concludi <PartyPopper className="w-6 h-6" /></>
            ) : (
                <>Avanti <ChevronRight className="w-6 h-6" /></>
            )}
         </button>
      </div>
    </div>
  );
};

export default CookModeOverlay;
