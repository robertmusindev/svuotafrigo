
import React from 'react';
import { ChefHat, ArrowRight } from 'lucide-react';
import { Recipe } from '../types';
import { getIngredientMetadata } from '../constants';

interface Props {
  recipe: Recipe;
  onShowDetails: () => void;
  onStartCooking: () => void;
  isSaved?: boolean;
}

const IngredientPill: React.FC<{ name: string; type?: 'used' | 'missing' }> = ({ name, type = 'used' }) => {
    const { emoji } = getIngredientMetadata(name);
    const isMissing = type === 'missing';
    
    return (
        <span className={`text-xs px-2.5 py-1 rounded-lg border flex items-center gap-1.5 transition-colors max-w-full
            ${isMissing 
                ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 border-amber-100 dark:border-amber-900/50' 
                : 'bg-gray-50 dark:bg-slate-700 text-gray-700 dark:text-slate-200 border-gray-100 dark:border-slate-600 group-hover:border-primary-100 dark:group-hover:border-primary-800'
            }
        `}>
            <span className="text-sm shrink-0 leading-none">{emoji}</span>
            <span className="truncate">{name}</span>
        </span>
    );
};

const RecipeCard: React.FC<Props> = ({ recipe, onShowDetails, onStartCooking, isSaved }) => {
  const difficultyConfig = {
    "Facile": { color: "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300", emoji: "🏅" },
    "Media": { color: "bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300", emoji: "🥈" },
    "Difficile": { color: "bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-300", emoji: "🌶️" }
  };

  const diff = difficultyConfig[recipe.difficulty] || difficultyConfig["Media"];
  const displayTitle = recipe.title;

  return (
    <div 
      className="group relative bg-white dark:bg-slate-800 rounded-[2rem] border border-gray-100 dark:border-slate-700 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-black/20 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300 flex flex-col h-full btn-interactive cursor-default"
      onClick={onShowDetails}
    >
      <div className="p-6 flex-1 flex flex-col relative z-10 cursor-pointer">
        
        {/* Title & Save */}
        <div className="flex justify-between items-start mb-4 gap-3">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-snug group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
            {displayTitle}
            </h3>
        </div>

        {/* Info Pills */}
        <div className="flex flex-wrap gap-2 mb-6 text-xs font-bold tracking-wide">
            <span className={`px-3 py-1.5 rounded-full flex items-center gap-1 ${diff.color}`}>
                {diff.emoji} {recipe.difficulty}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 flex items-center gap-1">
                ⏱ {recipe.time_minutes} min
            </span>
            <span className="px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 flex items-center gap-1">
                🔥 {recipe.calories_estimate} kcal
            </span>
        </div>

        {/* Ingredients Sections */}
        <div className="space-y-4 flex-1">
           {/* Used Ingredients */}
           <div>
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">✅ Usati</p>
             <div className="flex flex-wrap gap-1.5">
               {recipe.used_ingredients.slice(0, 5).map((ing, idx) => (
                 <IngredientPill key={idx} name={ing} type="used" />
               ))}
               {recipe.used_ingredients.length > 5 && (
                  <span className="text-xs text-gray-400 px-2 py-1 font-medium">+{recipe.used_ingredients.length - 5}</span>
               )}
             </div>
           </div>
           
           {/* Missing Ingredients */}
           {recipe.missing_optional_ingredients && recipe.missing_optional_ingredients.length > 0 && (
             <div>
                <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-2">➕ Opzionali</p>
                <div className="flex flex-wrap gap-1.5">
                    {recipe.missing_optional_ingredients.map((ing, idx) => (
                       <IngredientPill key={idx} name={ing} type="missing" />
                    ))}
                </div>
             </div>
           )}
        </div>
      </div>
      
      {/* Action Footer */}
      <div className="px-5 py-5 bg-gray-50/50 dark:bg-slate-800/80 border-t border-gray-100 dark:border-slate-700 grid grid-cols-2 gap-3 mt-auto backdrop-blur-sm rounded-b-[2rem]">
        <button 
            onClick={(e) => {
                e.stopPropagation();
                onShowDetails();
            }}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-sm font-bold text-gray-600 dark:text-slate-200 shadow-sm hover:shadow-md hover:border-emerald-200 dark:hover:border-emerald-700 hover:text-emerald-700 dark:hover:text-emerald-400 hover:-translate-y-0.5 transition-all duration-300 btn-interactive group/btn"
        >
            <ChefHat className="w-4 h-4 transition-transform duration-300 group-hover/btn:rotate-12" /> 
            <span>Dettagli</span>
        </button>
        
        <button 
            onClick={(e) => {
                e.stopPropagation();
                onStartCooking();
            }}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-teal-600 text-white text-sm font-bold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all duration-300 btn-interactive group/cook relative overflow-hidden"
        >
            {/* Shine effect overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/cook:animate-[shimmer_1s_infinite] pointer-events-none" />
            
            <span className="relative flex items-center gap-1.5 z-10">
                👨‍🍳 Cucina
                <ArrowRight className="w-3.5 h-3.5 opacity-70 group-hover/cook:translate-x-0.5 transition-transform" />
            </span>
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;
