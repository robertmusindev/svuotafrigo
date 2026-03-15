
import React, { useState, KeyboardEvent, useRef, useEffect } from 'react';
import { Plus, X, Search, Sparkles, RotateCcw } from 'lucide-react';
import { SUGGESTED_INGREDIENTS, QUICK_IDEAS } from '../constants';
import SmartIngredientIcon from './SmartIngredientIcon';

interface Props {
  ingredients: string[];
  setIngredients: (ings: string[]) => void;
  onGenerate: (overrideIngredients?: string[]) => void;
  isLoading: boolean;
}

const IngredientInput: React.FC<Props> = ({ ingredients, setIngredients, onGenerate, isLoading }) => {
  const [inputValue, setInputValue] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) && !inputRef.current?.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const addIngredient = (val: string) => {
    const trimmed = val.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients([...ingredients, trimmed]);
    }
    setInputValue('');
    setShowDropdown(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addIngredient(inputValue);
    }
  };

  const removeIngredient = (ing: string) => {
    setIngredients(ingredients.filter(i => i !== ing));
  };

  const handleQuickIdea = (ideaIngredients: string[]) => {
      setIngredients(ideaIngredients);
      // Trigger generation immediately with these ingredients
      onGenerate(ideaIngredients);
  };

  const filteredSuggestions = SUGGESTED_INGREDIENTS.filter(item => 
    item.name.toLowerCase().includes(inputValue.toLowerCase()) && 
    !ingredients.includes(item.name)
  ).slice(0, 5);

  return (
    <div className="w-full space-y-6 relative z-50">
      
      {/* Label */}
      <label className="block text-lg font-bold text-gray-800 dark:text-dark-text mb-2 pl-1 transition-colors">
        🥦 Ingredienti che hai a casa
      </label>

      {/* Search Bar Container */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
          <Search className="h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors duration-300" />
        </div>
        
        <input
          ref={inputRef}
          type="text"
          className="block w-full pl-12 pr-16 py-4 bg-white dark:bg-dark-input border border-gray-100 dark:border-white/10 rounded-[1.5rem] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] text-gray-900 dark:text-dark-text placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-primary-500/10 dark:focus:ring-primary-500/20 focus:border-primary-500 dark:focus:border-primary-500 transition-all duration-300 text-lg hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.08)]"
          placeholder="Es: uova, zucchine, tonno, pane..."
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          autoComplete="off"
        />
        
        <button
          onClick={() => addIngredient(inputValue)}
          className={`absolute inset-y-2 right-2 p-2.5 rounded-2xl btn-interactive ${inputValue.trim() ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' : 'bg-gray-50 dark:bg-dark-module text-gray-300 dark:text-gray-500 cursor-not-allowed pointer-events-none'}`}
          disabled={!inputValue.trim() || isLoading}
        >
          <Plus className="h-5 w-5" />
        </button>

        {/* Predictive Dropdown */}
        {showDropdown && inputValue.length > 0 && (
          <div 
            ref={dropdownRef}
            className="absolute top-full left-0 right-0 mt-3 bg-white/95 dark:bg-dark-module/95 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl shadow-2xl shadow-indigo-500/10 dark:shadow-black/50 overflow-hidden animate-slide-down z-50 ring-1 ring-black/5"
          >
            {filteredSuggestions.length > 0 ? (
              <div className="py-2">
                {filteredSuggestions.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => addIngredient(item.name)}
                    className="w-full px-4 py-3 flex items-center gap-4 hover:bg-primary-50/50 dark:hover:bg-dark-input transition-colors duration-200 group text-left btn-interactive"
                  >
                    <div className="ring-2 ring-white dark:ring-dark-input rounded-full">
                       <SmartIngredientIcon name={item.name} className="w-10 h-10" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 dark:text-dark-text group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors truncate">{item.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{item.desc}</p>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-white dark:bg-dark-bg border border-gray-100 dark:border-dark-input flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                      <Plus className="w-3 h-3 text-primary-600 dark:text-primary-400" />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-sm text-gray-400">
                Premi invio per aggiungere "{inputValue}"
              </div>
            )}
          </div>
        )}
      </div>

      {/* Chips Area */}
      {ingredients.length > 0 && (
        <div className="flex flex-wrap gap-2 animate-slide-up items-center">
          {ingredients.map((ing) => (
            <span
              key={ing}
              className="group inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-white dark:bg-dark-module border border-gray-200 dark:border-white/10 text-gray-800 dark:text-dark-text shadow-sm hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700 hover:text-primary-700 dark:hover:text-primary-400 select-none animate-scale-in btn-interactive transition-colors"
            >
              {ing}
              <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    removeIngredient(ing);
                }}
                className="ml-2 w-5 h-5 rounded-full flex items-center justify-center text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-500 transition-colors focus:outline-none"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}

          {/* Reset Button */}
          <button
            onClick={() => setIngredients([])}
            className="group inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-900/40 text-rose-600 dark:text-rose-400 shadow-sm hover:shadow-md hover:bg-rose-100 dark:hover:bg-rose-900/30 hover:border-rose-200 select-none animate-scale-in ml-1 btn-interactive transition-colors"
          >
             <RotateCcw className="w-3.5 h-3.5 mr-2 group-hover:-rotate-180 transition-transform duration-500" />
             Reset
          </button>
        </div>
      )}

      {/* Quick Ideas Section - Grid Layout */}
      {ingredients.length === 0 && !inputValue && (
        <div className="pt-2 animate-slide-up" style={{animationDelay: '0.1s'}}>
          <div className="flex items-center gap-2 mb-3 pl-1">
             <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
             <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Idee lampo ✨</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_IDEAS.map((idea, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickIdea(idea.ingredients)}
                className={`
                  px-4 py-3.5 rounded-2xl bg-white dark:bg-dark-module border border-gray-100 dark:border-white/10 text-sm font-bold text-gray-600 dark:text-dark-text
                  shadow-sm hover:shadow-md hover:border-primary-200 dark:hover:border-primary-700 hover:text-primary-600 dark:hover:text-primary-400
                  hover:-translate-y-0.5 transition-all duration-300 btn-interactive text-left truncate
                  ${idx === QUICK_IDEAS.length - 1 && QUICK_IDEAS.length % 2 !== 0 ? 'col-span-2' : ''}
                `}
              >
                {idea.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default IngredientInput;
