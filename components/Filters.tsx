
import React from 'react';
import { UserPreferences } from '../types';
import { Settings2, Clock, Gauge, Utensils, ChevronDown, X, Users, Minus, Plus } from 'lucide-react';

interface Props {
  prefs: UserPreferences;
  setPrefs: React.Dispatch<React.SetStateAction<UserPreferences>>;
}

const Filters: React.FC<Props> = ({ prefs, setPrefs }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const toggleDiet = (key: keyof typeof prefs.dietary) => {
    setPrefs(prev => ({
      ...prev,
      dietary: { ...prev.dietary, [key]: !prev.dietary[key] }
    }));
  };

  const handleServingChange = (delta: number) => {
    setPrefs(prev => ({
      ...prev,
      servings: Math.max(1, Math.min(12, prev.servings + delta))
    }));
  };

  const countOptions = [
    { val: 5, label: 'Veloce', emoji: '⚡️', desc: 'Idee rapide' },
    { val: 10, label: 'Standard', emoji: '👌', desc: 'Molta scelta' },
    { val: 15, label: 'Max', emoji: '👨‍🍳', desc: 'Piena libertà' }
  ];

  // Time slider calculations
  const timeMin = 15;
  const timeMax = 90;
  const timeRange = timeMax - timeMin;
  const currentPercent = ((prefs.timeMax - timeMin) / timeRange) * 100;

  return (
    <div className="w-full relative z-30">
        {/* Toggle Button Container */}
        <div className="flex justify-center mb-8 h-14 items-center">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    group relative flex items-center justify-between p-1.5 rounded-full font-bold text-sm tracking-wide transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] btn-interactive outline-none overflow-hidden
                    ${isOpen 
                        ? 'bg-slate-800 text-slate-200 w-40 shadow-inner dark:bg-black/60 dark:border dark:border-white/10 dark:text-white' 
                        : 'bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 w-64 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-black/40 hover:shadow-[0_15px_30px_-5px_rgba(0,0,0,0.1)] hover:-translate-y-1'
                    }
                `}
            >
                 {/* Icon Container - Left */}
                <div className={`
                    relative z-10 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-500 shrink-0
                    ${isOpen 
                        ? 'bg-slate-700 text-white rotate-180 group-hover:bg-rose-500 group-hover:rotate-90 dark:bg-slate-800' 
                        : 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110'
                    }
                `}>
                    {isOpen ? <X size={20} strokeWidth={2.5} /> : <Settings2 size={20} strokeWidth={2.5} />}
                </div>

                {/* Text Label - Morphs between states with vertical slide */}
                <div className="flex-1 text-center relative z-10 overflow-hidden h-6 flex items-center justify-center">
                     <span className={`absolute transition-all duration-500 transform ${isOpen ? 'translate-y-0 opacity-100 delay-100' : 'translate-y-8 opacity-0'}`}>
                        Chiudi
                     </span>
                     <span className={`absolute transition-all duration-500 transform ${!isOpen ? 'translate-y-0 opacity-100 delay-100' : '-translate-y-8 opacity-0'}`}>
                        Personalizza
                     </span>
                </div>

                {/* Right Element (Chevron or collapsed) */}
                 <div className={`
                    relative z-10 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-500 shrink-0
                    ${isOpen 
                        ? 'w-0 opacity-0 scale-0 margin-0' 
                        : 'scale-100 opacity-100'
                    }
                `}>
                   <ChevronDown className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-y-0.5 transition-all" strokeWidth={3} />
                </div>
            </button>
        </div>

        {/* Animated Expandable Container */}
        <div 
            className={`
                grid transition-[grid-template-rows,opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                ${isOpen ? 'grid-rows-[1fr] opacity-100 translate-y-0' : 'grid-rows-[0fr] opacity-0 -translate-y-4 pointer-events-none'}
            `}
        >
            <div className="overflow-hidden">
                <div className="bg-white/80 dark:bg-[#1E1E1E]/95 backdrop-blur-xl p-6 md:p-8 rounded-[2.5rem] border border-gray-100 dark:border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] dark:shadow-black/50 space-y-8 relative mb-8">
                    
                    {/* Decorative blurred background orb */}
                    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-gradient-to-br from-primary-100/40 to-blue-100/40 dark:from-primary-900/20 dark:to-blue-900/20 rounded-full blur-3xl pointer-events-none opacity-60"></div>

                    {/* 0. Servings Selector */}
                    <div className={`transition-all duration-700 delay-75 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                        <label className="flex items-center text-sm font-bold text-gray-800 dark:text-slate-200 uppercase tracking-wide mb-5">
                            <div className="p-1.5 bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-lg mr-2.5">
                                <Users className="w-4 h-4" />
                            </div>
                            Per Quante Persone?
                        </label>
                        
                        <div className="flex items-center justify-center p-2 bg-gray-50/80 dark:bg-[#2C2C2C] rounded-2xl border border-gray-100 dark:border-white/5">
                           <button 
                             onClick={() => handleServingChange(-1)}
                             disabled={prefs.servings <= 1}
                             className="w-12 h-12 flex items-center justify-center rounded-xl bg-white dark:bg-[#424242] shadow-sm border border-gray-200 dark:border-white/10 text-gray-600 dark:text-white hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-900 transition-all btn-interactive disabled:opacity-50 disabled:cursor-not-allowed"
                           >
                              <Minus className="w-5 h-5" />
                           </button>

                           <div className="flex-1 flex flex-col items-center justify-center px-4">
                              <span className="text-3xl font-black text-gray-900 dark:text-white leading-none">{prefs.servings}</span>
                              <span className="text-[10px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-widest mt-1">Persone</span>
                           </div>

                           <button 
                             onClick={() => handleServingChange(1)}
                             disabled={prefs.servings >= 12}
                             className="w-12 h-12 flex items-center justify-center rounded-xl bg-white dark:bg-[#424242] shadow-sm border border-gray-200 dark:border-white/10 text-gray-600 dark:text-white hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-900 transition-all btn-interactive disabled:opacity-50 disabled:cursor-not-allowed"
                           >
                              <Plus className="w-5 h-5" />
                           </button>
                        </div>
                    </div>

                    <div className="h-px bg-gradient-to-r from-transparent via-gray-100 dark:via-white/10 to-transparent w-full"></div>

                    {/* 1. Time Slider */}
                    <div className={`transition-all duration-700 delay-100 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                         <div className="flex items-center justify-between mb-2">
                            <label className="flex items-center text-sm font-bold text-gray-800 dark:text-slate-200 uppercase tracking-wide">
                                <div className="p-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg mr-2.5">
                                    <Clock className="w-4 h-4" />
                                </div>
                                Tempo Massimo
                            </label>
                            <span className="text-sm font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/50 shadow-sm">
                                {prefs.timeMax} min
                            </span>
                        </div>
                        
                        <div className="relative h-14 flex items-center group select-none">
                            {/* Track Background */}
                            <div className="absolute w-full h-2 bg-gray-100 dark:bg-[#424242] rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-gradient-to-r from-blue-400 to-primary-500 transition-all duration-300 ease-out"
                                    style={{ width: `${currentPercent}%` }}
                                ></div>
                            </div>

                            {/* Native Input */}
                            <input 
                                type="range" min={timeMin} max={timeMax} step="15" 
                                value={prefs.timeMax}
                                onChange={(e) => setPrefs({...prefs, timeMax: parseInt(e.target.value)})}
                                className="absolute w-full h-2 opacity-0 cursor-pointer z-10"
                            />

                            {/* Custom Thumb */}
                            <div 
                                className="w-6 h-6 bg-white dark:bg-white border-2 border-primary-500 rounded-full shadow-md absolute pointer-events-none transition-all duration-300 ease-out flex items-center justify-center z-20"
                                style={{ left: `calc(${currentPercent}% - 12px)` }}
                            >
                                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                            </div>

                            {/* Custom Ticks */}
                            <div className="absolute top-9 w-full h-8 pointer-events-none">
                                {[15, 30, 45, 60, 75, 90].map(val => {
                                    const tickPercent = ((val - timeMin) / timeRange) * 100;
                                    return (
                                        <button 
                                            key={val} 
                                            onClick={() => setPrefs({...prefs, timeMax: val})}
                                            className="absolute top-0 flex flex-col items-center justify-start w-8 -ml-4 group/tick pointer-events-auto cursor-pointer focus:outline-none"
                                            style={{ left: `${tickPercent}%` }}
                                        >
                                            <div className={`w-1 h-2 rounded-full mb-1 transition-colors duration-300 ${prefs.timeMax >= val ? 'bg-primary-300' : 'bg-gray-200 dark:bg-[#424242] group-hover/tick:bg-gray-300 dark:group-hover/tick:bg-[#525252]'}`}></div>
                                            <span className={`text-[10px] font-bold transition-colors duration-300 ${prefs.timeMax === val ? 'text-primary-700 dark:text-primary-400' : 'text-gray-400 dark:text-gray-500 group-hover/tick:text-gray-500'}`}>{val}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-gradient-to-r from-transparent via-gray-100 dark:via-white/10 to-transparent w-full"></div>

                    {/* 2. Quantity Selector */}
                    <div className={`transition-all duration-700 delay-200 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                        <label className="flex items-center text-sm font-bold text-gray-800 dark:text-slate-200 uppercase tracking-wide mb-5">
                            <div className="p-1.5 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg mr-2.5">
                                <Utensils className="w-4 h-4" />
                            </div>
                            Quantità Ricette
                        </label>
                        <div className="grid grid-cols-3 gap-3 md:gap-4">
                            {countOptions.map((opt) => {
                                const isActive = prefs.count === opt.val;
                                return (
                                    <button
                                        key={opt.val}
                                        onClick={() => setPrefs({...prefs, count: opt.val})}
                                        className={`relative flex flex-col items-center justify-center p-4 rounded-[1.25rem] border-2 transition-all duration-300 group overflow-hidden btn-interactive ${
                                            isActive 
                                            ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-900/30 text-primary-900 dark:text-white shadow-[0_8px_20px_-6px_rgba(16,185,129,0.3)] scale-[1.02] z-10' 
                                            : 'border-gray-100 dark:border-[#424242] bg-white dark:bg-[#2C2C2C] text-gray-500 dark:text-slate-400 hover:border-primary-200 dark:hover:border-primary-800 hover:bg-gray-50 dark:hover:bg-[#424242] hover:-translate-y-0.5'
                                        }`}
                                    >
                                        <span className={`text-2xl mb-2 transition-transform duration-500 ${isActive ? 'scale-110 rotate-3' : 'group-hover:scale-110 grayscale'}`}>
                                            {opt.emoji}
                                        </span>
                                        <span className={`text-lg font-black leading-none mb-1 ${isActive ? 'text-primary-700 dark:text-primary-300' : 'text-gray-700 dark:text-slate-400'}`}>
                                            {opt.val}
                                        </span>
                                        <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                                            {opt.label}
                                        </span>
                                        
                                        {/* Active Indicator Check */}
                                        {isActive && (
                                            <div className="absolute top-2 right-2 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center animate-scale-in">
                                                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="h-px bg-gradient-to-r from-transparent via-gray-100 dark:via-white/10 to-transparent w-full"></div>

                    {/* 3. Difficulty */}
                     <div className={`transition-all duration-700 delay-300 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                        <label className="flex items-center text-sm font-bold text-gray-800 dark:text-slate-200 uppercase tracking-wide mb-5">
                            <div className="p-1.5 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg mr-2.5">
                                <Gauge className="w-4 h-4" />
                            </div>
                            Livello Chef
                        </label>
                        <div className="bg-gray-50/80 dark:bg-[#2C2C2C] p-1.5 rounded-2xl flex relative">
                            {/* Animated Background Slider for Difficulty */}
                            <div 
                                className="absolute h-[calc(100%-12px)] top-1.5 bg-white dark:bg-[#424242] rounded-xl shadow-sm border border-gray-100 dark:border-white/10 transition-all duration-300 ease-out"
                                style={{
                                    width: `calc(25% - 6px)`,
                                    left: prefs.difficulty === 'any' ? '4px' 
                                        : prefs.difficulty === 'facile' ? 'calc(25% + 2px)'
                                        : prefs.difficulty === 'media' ? 'calc(50% + 0px)'
                                        : 'calc(75% - 2px)' 
                                }}
                            ></div>

                            {[
                                { val: 'any', label: 'Tutte', emoji: '🎲' },
                                { val: 'facile', label: 'Facile', emoji: '😌' },
                                { val: 'media', label: 'Media', emoji: '👨‍🍳' },
                                { val: 'difficile', label: 'Pro', emoji: '🔥' }
                            ].map((item) => {
                                const isSelected = prefs.difficulty === item.val;
                                return (
                                    <button
                                        key={item.val}
                                        onClick={() => setPrefs({...prefs, difficulty: item.val as any})}
                                        className={`flex-1 relative z-10 py-2.5 rounded-xl text-sm font-bold transition-colors duration-300 flex flex-col sm:flex-row items-center justify-center gap-1.5 btn-interactive ${
                                            isSelected ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200'
                                        }`}
                                    >
                                        <span className="text-base">{item.emoji}</span>
                                        <span>{item.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="h-px bg-gradient-to-r from-transparent via-gray-100 dark:via-white/10 to-transparent w-full"></div>

                    {/* 4. Diet */}
                    <div className={`transition-all duration-700 delay-[400ms] ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                        <label className="flex items-center text-sm font-bold text-gray-800 dark:text-slate-200 uppercase tracking-wide mb-5">
                            <div className="p-1.5 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg mr-2.5">
                                <span className="text-lg leading-none">🥗</span>
                            </div>
                            Dieta & Esigenze
                        </label>
                        <div className="flex flex-wrap gap-2.5">
                            {[
                                { k: 'vegetarian', l: 'Vegetariano', e: '🥬' },
                                { k: 'vegan', l: 'Vegano', e: '🌱' },
                                { k: 'glutenFree', l: 'Senza Glutine', e: '🚫🌾' },
                                { k: 'highProtein', l: 'High Protein', e: '💪' },
                                { k: 'lowCarb', l: 'Low Carb', e: '🥑' },
                            ].map((item) => {
                                const isSelected = prefs.dietary[item.k as keyof typeof prefs.dietary];
                                return (
                                    <button
                                        key={item.k}
                                        onClick={() => toggleDiet(item.k as any)}
                                        className={`pl-3 pr-4 py-2.5 rounded-xl text-sm font-bold border transition-all duration-300 btn-interactive flex items-center gap-2 ${
                                            isSelected 
                                            ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                                            : 'bg-white dark:bg-[#2C2C2C] border-gray-200 dark:border-white/10 text-gray-600 dark:text-slate-300 hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-[#424242] hover:text-emerald-700 dark:hover:text-emerald-400'
                                        }`}
                                    >
                                        <span className={isSelected ? '' : 'grayscale opacity-70'}>{item.e}</span>
                                        {item.l}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Filters;
