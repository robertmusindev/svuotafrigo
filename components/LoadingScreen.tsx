
import React, { useState, useEffect } from 'react';

const STEPS = [
  {
    id: 'prep',
    label: 'Preparazione',
    text: 'Sminuzzando gli ingredienti...',
    color: 'text-emerald-500'
  },
  {
    id: 'cook',
    label: 'Cottura',
    text: 'Amalgamando i sapori...',
    color: 'text-amber-500'
  },
  {
    id: 'serve',
    label: 'Finitura',
    text: 'Impiattando le creazioni...',
    color: 'text-indigo-500'
  }
];

interface Props {
  isExiting?: boolean;
}

const LoadingScreen: React.FC<Props> = ({ isExiting }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Cycle through steps faster to ensure all animations are seen (0.8s per step approx)
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % STEPS.length);
    }, 800); 
    return () => clearInterval(interval);
  }, []);

  const current = STEPS[step];

  return (
    <div 
      className={`
        fixed inset-0 z-50 flex flex-col items-center justify-center 
        bg-white/90 dark:bg-dark-bg/95 
        backdrop-blur-2xl transition-all duration-700 ease-in-out
        ${isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'}
      `}
    >
      
      {/* Dynamic SVG Scene */}
      <div className="relative w-72 h-72 mb-8 flex items-center justify-center transform transition-transform duration-500">
        <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
          
          <defs>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" className={current.color} />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" className={current.color} />
            </radialGradient>

            <linearGradient id="clocheGradientLoading" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>

          {/* Background Glow */}
          <circle cx="100" cy="100" r="70" fill="url(#glow)" className={`transition-colors duration-500 ${current.color} opacity-40 blur-2xl animate-pulse`} />

          {/* SCENE 1: PREP (Chopping) */}
          {step === 0 && (
            <g className="animate-fade-in-up">
               {/* Board */}
               <rect x="50" y="140" width="100" height="10" rx="4" fill="#cbd5e1" />
               
               {/* Ingredients */}
               <circle cx="80" cy="135" r="8" fill="#4ade80" />
               <circle cx="95" cy="135" r="8" fill="#fb923c" />
               <circle cx="110" cy="135" r="8" fill="#f87171" />
               
               {/* Knife Animation - Adjusted for better visual impact */}
               <g className="animate-chop" style={{ transformOrigin: '140px 130px', animationDuration: '0.3s' }}>
                  <path d="M 140,130 L 60,130 Q 50,130 50,120 L 50,110 L 140,110 Z" fill="#94a3b8" /> 
                  <path d="M 140,105 L 140,135 L 170,135 Q 175,135 175,120 Q 175,105 170,105 Z" fill="#334155" /> 
               </g>
               
               {/* Flying bits particles - Increased number */}
               <g className="animate-toss" style={{ animationDuration: '0.6s' }}>
                  <circle cx="85" cy="115" r="3" fill="#4ade80" opacity="0.9" />
                  <circle cx="95" cy="110" r="4" fill="#fb923c" opacity="0.9" />
                  <circle cx="105" cy="115" r="3" fill="#f87171" opacity="0.9" />
               </g>
            </g>
          )}

          {/* SCENE 2: COOK (Pan Toss) */}
          {step === 1 && (
             <g className="animate-fade-in-up">
                {/* Flame - Taller */}
                <g transform="translate(100, 160)" className="animate-flame" style={{ transformOrigin: 'bottom center' }}>
                   <path d="M -12,0 Q 0,-25 12,0 Q 6,-6 0,-30 Q -6,-6 -12,0" fill="#f97316" />
                </g>
                
                {/* Pan Group */}
                <g className="animate-pan" style={{ transformOrigin: '100px 140px', animationDuration: '1.5s' }}>
                   {/* Pan Body */}
                   <path d="M 50,110 L 150,110 L 140,140 Q 135,150 100,150 Q 65,150 60,140 Z" fill="#334155" />
                   {/* Handle */}
                   <path d="M 150,115 L 190,110 L 190,120 L 148,125 Z" fill="#1e293b" />
                   
                   {/* Food Tossing */}
                   <g className="animate-toss" style={{ animationDuration: '1.5s' }}>
                      <circle cx="90" cy="100" r="6" fill="#fbbf24" />
                      <circle cx="110" cy="90" r="7" fill="#ef4444" />
                      <circle cx="100" cy="105" r="5" fill="#4ade80" />
                      <circle cx="80" cy="95" r="4" fill="#cbd5e1" />
                   </g>
                </g>
             </g>
          )}

          {/* SCENE 3: SERVE (Cloche) */}
          {step === 2 && (
             <g className="animate-fade-in-up">
               {/* PLATE */}
               <ellipse cx="100" cy="150" rx="70" ry="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />

               {/* GLOW */}
               <ellipse 
                 cx="100" 
                 cy="140" 
                 rx="40" 
                 ry="15" 
                 fill="#fbbf24" 
                 opacity="0.6"
                 className="animate-glow" 
                 style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
               />

               {/* STEAM - Smoother */}
               <g className="animate-steam" style={{ transformOrigin: 'center', transformBox: 'fill-box', animationDuration: '3s' }}>
                 <path d="M 85,130 Q 95,120 85,110" stroke="#cbd5e1" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
                 <path d="M 100,135 Q 110,115 100,100" stroke="#cbd5e1" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
                 <path d="M 115,130 Q 125,120 115,110" stroke="#cbd5e1" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
               </g>

               {/* CLOCHE */}
               <g className="animate-cloche" style={{ transformOrigin: 'bottom center', transformBox: 'fill-box' }}>
                 <path d="M 30,150 Q 30,60 100,60 Q 170,60 170,150 Z" fill="url(#clocheGradientLoading)" stroke="#64748b" strokeWidth="1" />
                 <path d="M 25,150 L 175,150 L 175,155 Q 175,160 170,160 L 30,160 Q 25,160 25,155 Z" fill="#64748b" />
                 <circle cx="100" cy="58" r="8" fill="#475569" />
                 <path d="M 60,130 Q 50,100 70,80" fill="none" stroke="white" strokeWidth="3" opacity="0.4" strokeLinecap="round" />
               </g>
             </g>
          )}

        </svg>
      </div>

      {/* Dynamic Text */}
      <div className="text-center h-20 transition-all duration-300 px-4">
         <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2 animate-pulse">
            Fase {step + 1}/3
         </p>
         <h3 className={`text-3xl font-black tracking-tight transition-colors duration-300 ${current.color}`}>
            {current.text}
         </h3>
      </div>
      
      {/* Progress Bar */}
      <div className="w-64 h-2 bg-gray-100 dark:bg-gray-800 rounded-full mt-8 overflow-hidden border border-gray-200/50 dark:border-white/10">
        <div 
            className={`h-full transition-all duration-500 ease-out ${step === 0 ? 'bg-emerald-500 w-1/3' : step === 1 ? 'bg-amber-500 w-2/3' : 'bg-indigo-500 w-full'}`}
        ></div>
      </div>

    </div>
  );
};

export default LoadingScreen;
