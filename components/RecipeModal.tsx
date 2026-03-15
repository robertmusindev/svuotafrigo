
import React, { useEffect, useState } from 'react';
import { X, Flame, Timer, Award, Lightbulb, ShoppingBasket, Check, ShoppingCart, Heart, ArrowRight } from 'lucide-react';
import { Recipe } from '../types';
import { getIngredientMetadata } from '../constants';

interface Props {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (recipe: Recipe) => void;
  isSaved: boolean;
  onAddToShoppingList: (ingredients: string[]) => void;
  onStartCooking: () => void; // New prop to transition to cook mode from details
}

const RecipeModal: React.FC<Props> = ({ recipe, isOpen, onClose, onSave, isSaved, onAddToShoppingList, onStartCooking }) => {
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (isOpen) setAddedToCart(false);
  }, [isOpen, recipe]);

  if (!isOpen || !recipe) return null;

  // Filter out pantry staples from "Missing Ingredients" suggestions
  const missingIngredients = (recipe.missing_optional_ingredients || []).filter(ing => {
    const lower = ing.toLowerCase().trim();
    if (lower.includes('acqua') && !['cocco', 'tonica', 'fiori', 'rose'].some(k => lower.includes(k))) return false;
    if (lower.includes('ghiaccio')) return false;
    if (lower.startsWith('sale') || lower.startsWith('pepe')) return false;
    if (lower === 'zucchero' || lower === 'zucchero semolato') return false;
    if (lower.includes('olio') && (lower.includes('oliva') || lower.includes('evo') || lower.includes('semi') || lower.length < 10)) return false;
    return true;
  });

  const handleAddMissing = () => {
    if (missingIngredients.length > 0) {
      onAddToShoppingList(missingIngredients);
      setAddedToCart(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-0 md:p-4 transition-all duration-300">
      {/* Backdrop with blur */}
      <div 
        className="absolute inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md transition-opacity duration-300" 
        onClick={onClose} 
      />
      
      {/* Bottom Sheet on Mobile / Modal on Desktop */}
      <div 
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-t-[2.5rem] md:rounded-[2rem] shadow-2xl overflow-hidden h-[85vh] md:h-auto md:max-h-[90vh] flex flex-col animate-slide-up ring-1 ring-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header - Compact */}
        <div className="relative shrink-0 overflow-hidden group bg-slate-50 dark:bg-slate-800 border-b border-gray-100 dark:border-white/5">
            {/* Top Controls */}
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2.5 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-500 dark:text-white rounded-full transition-all btn-interactive z-50 shadow-sm"
            >
                <X className="w-5 h-5" />
            </button>

            {/* Mobile Pull Indicator */}
            <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mt-3 md:hidden"></div>

            <div className="pt-6 pb-6 px-6 md:px-8 relative z-10">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3 pr-12">
                    {recipe.diet_tags.map((tag, i) => (
                        <span key={i} className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-[10px] md:text-xs font-bold rounded-full uppercase tracking-wider">
                            {tag}
                        </span>
                    ))}
                </div>

                <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white leading-tight mb-2">
                    {recipe.title}
                </h2>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="flex flex-col items-center justify-center p-3 bg-white dark:bg-black/20 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
                        <Timer className="w-5 h-5 text-blue-500 mb-1" />
                        <span className="font-bold text-gray-900 dark:text-white text-sm">{recipe.time_minutes} min</span>
                        <span className="text-[10px] text-gray-400 uppercase">Tempo</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 bg-white dark:bg-black/20 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
                        <Flame className="w-5 h-5 text-orange-500 mb-1" />
                        <span className="font-bold text-gray-900 dark:text-white text-sm">{recipe.calories_estimate}</span>
                        <span className="text-[10px] text-gray-400 uppercase">Kcal</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 bg-white dark:bg-black/20 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
                        <Award className="w-5 h-5 text-purple-500 mb-1" />
                        <span className="font-bold text-gray-900 dark:text-white text-sm">{recipe.difficulty}</span>
                        <span className="text-[10px] text-gray-400 uppercase">Livello</span>
                    </div>
                </div>

                {/* Recipe Description */}
                <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed italic border-l-4 border-emerald-500/30 pl-4 py-1">
                    "{recipe.description}"
                </p>
            </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-[#F8FAFC] dark:bg-slate-950 custom-scrollbar p-6">
             {/* Chef Tip */}
             {recipe.tips && recipe.tips.length > 0 && (
                <div className="mb-6 bg-blue-50 dark:bg-blue-900/10 p-4 rounded-2xl border border-blue-100 dark:border-blue-800 flex gap-3 items-start">
                    <Lightbulb className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <div>
                        <h4 className="font-bold text-blue-900 dark:text-blue-300 text-xs uppercase tracking-wide mb-1">Nota dello Chef</h4>
                        <p className="text-blue-800 dark:text-blue-100 text-sm font-medium">{recipe.tips[0]}</p>
                    </div>
                </div>
            )}

            {/* Ingredients List */}
            <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <span className="text-xl">🧺</span> Lista Ingredienti
                    </h3>
                    <span className="text-xs font-bold bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded-md text-gray-500">
                        {recipe.used_ingredients.length} items
                    </span>
                </div>
                
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 divide-y divide-gray-50 dark:divide-slate-800">
                    {recipe.used_ingredients.map((ing, i) => {
                        const { image, emoji } = getIngredientMetadata(ing);
                        return (
                            <div key={i} className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-gray-50 dark:bg-slate-800 flex items-center justify-center text-lg border border-gray-100 dark:border-slate-700">
                                    {image ? <img src={image} className="w-full h-full object-cover rounded-full" /> : emoji}
                                </div>
                                <span className="font-medium text-gray-700 dark:text-gray-200 text-sm">{ing}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Missing Ingredients Box */}
            {missingIngredients.length > 0 && (
                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-2xl p-4">
                     <div className="flex items-center gap-2 mb-3 text-amber-800 dark:text-amber-400">
                        <ShoppingBasket className="w-4 h-4" />
                        <span className="text-xs font-black uppercase tracking-wide">Ti manca qualcosa?</span>
                     </div>
                     <div className="flex flex-wrap gap-2 mb-4">
                        {missingIngredients.map((ing, i) => (
                            <span key={i} className="px-2 py-1 bg-white/60 dark:bg-black/20 rounded-md text-xs font-bold text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800/50">
                                {ing}
                            </span>
                        ))}
                     </div>
                     <button 
                        onClick={handleAddMissing}
                        disabled={addedToCart}
                        className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors btn-interactive
                            ${addedToCart ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white hover:bg-amber-600'}
                        `}
                    >
                        {addedToCart ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                        {addedToCart ? 'Aggiunti!' : 'Aggiungi alla lista'}
                    </button>
                </div>
            )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 flex items-center gap-3 shrink-0">
            <button 
                onClick={() => onSave(recipe)}
                className={`p-3.5 rounded-xl font-bold transition-all btn-interactive border ${isSaved ? 'bg-rose-50 border-rose-100 text-rose-500' : 'bg-gray-50 border-gray-100 text-gray-400 hover:text-rose-500'}`}
            >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} /> 
            </button>

            <button 
                onClick={() => {
                    onClose(); // Close details
                    setTimeout(onStartCooking, 100); // Small delay to allow modal to close smoothly before full screen expansion
                }}
                className="flex-1 flex items-center justify-center px-6 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 btn-interactive group"
            >
                Inizia a Cucinare
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;
