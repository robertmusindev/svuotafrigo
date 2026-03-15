
import React, { useState, useRef, useEffect } from 'react';
import { ShoppingItem } from '../types';
import { Trash2, Check, ShoppingCart, Plus, ArrowRight, Search, X } from 'lucide-react';
import { SUGGESTED_INGREDIENTS } from '../constants';
import SmartIngredientIcon from './SmartIngredientIcon';

interface Props {
  items: ShoppingItem[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onClearCompleted: () => void;
  onAddItem: (name: string) => void;
}

const ShoppingList: React.FC<Props> = ({ items, onToggle, onDelete, onClearCompleted, onAddItem }) => {
  const [newItemName, setNewItemName] = useState('');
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemName.trim()) {
      handleAddItem(newItemName.trim());
    }
  };

  const handleAddItem = (name: string) => {
    onAddItem(name);
    setNewItemName('');
    setShowDropdown(false);
    inputRef.current?.focus();
  };

  const completedCount = items.filter(i => i.completed).length;

  // Clean the input for suggestion matching (remove leading numbers/units)
  // e.g. "2 patate" -> "patate" so we can find suggestions
  const cleanInputForSuggestions = newItemName.replace(/^(\d+(?:[.,]\d+)?\s*[a-zA-Z]*)\s+/i, '').toLowerCase();

  const filteredSuggestions = SUGGESTED_INGREDIENTS.filter(item => 
    item.name.toLowerCase().includes(cleanInputForSuggestions) && 
    !items.some(i => i.name.toLowerCase() === item.name.toLowerCase())
  ).slice(0, 5);

  const quickSuggestions = SUGGESTED_INGREDIENTS.filter(item => 
    !items.some(i => i.name.toLowerCase() === item.name.toLowerCase())
  );

  const handleEmptyStateClick = () => {
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Focus input after a small delay to allow scroll to start visually
    setTimeout(() => {
        inputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="max-w-2xl mx-auto animate-slide-up pb-32">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8 px-2">
        <h2 className="text-3xl font-black text-slate-800 dark:text-white flex items-center tracking-tight">
          <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl mr-4 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-sm">
            <ShoppingCart className="w-6 h-6" strokeWidth={2.5} />
          </div>
          Lista della Spesa
        </h2>
        {completedCount > 0 && (
            <button 
                onClick={onClearCompleted}
                className="text-[10px] font-bold uppercase tracking-wider text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 bg-red-50 dark:bg-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/50 px-4 py-2 rounded-full transition-all btn-interactive flex items-center gap-2"
            >
                <Trash2 className="w-3 h-3" />
                Pulisci ({completedCount})
            </button>
        )}
      </div>

      {/* Main Input Area */}
      <div className="mb-10 relative z-30">
        <form onSubmit={handleSubmit} className="relative group">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-emerald-500 transition-colors duration-300" />
          </div>
          
          <input
            ref={inputRef}
            type="text"
            value={newItemName}
            onChange={(e) => {
                setNewItemName(e.target.value);
                setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            placeholder="Cosa devi comprare? (es: 2 Patate)"
            className="block w-full pl-14 pr-14 py-5 bg-gray-50 dark:bg-slate-800 border-2 border-transparent hover:bg-white dark:hover:bg-slate-700 hover:border-gray-100 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-700 focus:border-emerald-500/20 rounded-[2rem] shadow-sm text-slate-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-0 transition-all duration-300 text-lg font-medium"
            autoComplete="off"
          />
          
          {newItemName.trim() && (
            <button
              type="submit"
              className="absolute right-3 top-3 bottom-3 aspect-square flex items-center justify-center rounded-full bg-slate-900 dark:bg-emerald-500 text-white shadow-lg hover:bg-black dark:hover:bg-emerald-400 transition-all duration-300 btn-interactive"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

          {/* Predictive Dropdown */}
          {showDropdown && newItemName.length > 0 && (
            <div 
                ref={dropdownRef}
                className="absolute top-full left-4 right-4 mt-2 bg-white/80 dark:bg-slate-800/90 backdrop-blur-xl border border-white/40 dark:border-slate-700 rounded-[2rem] shadow-2xl shadow-slate-200/50 dark:shadow-black/50 overflow-hidden animate-slide-down z-50"
            >
                {filteredSuggestions.length > 0 ? (
                <div className="py-2">
                    {filteredSuggestions.map((item, idx) => (
                    <button
                        key={idx}
                        type="button"
                        onClick={() => handleAddItem(item.name)} // Just add name, logic will parse text if entered manually, but clicks are usually just names
                        className="w-full px-6 py-3.5 flex items-center gap-4 hover:bg-emerald-50/50 dark:hover:bg-slate-700/50 transition-colors duration-200 group text-left btn-interactive"
                    >
                        <SmartIngredientIcon name={item.name} className="w-10 h-10 ring-2 ring-white dark:ring-slate-700" />
                        
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-gray-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors truncate">{item.name}</p>
                            <p className="text-xs text-gray-400 truncate font-medium">{item.desc}</p>
                        </div>
                        <Plus className="w-5 h-5 text-gray-300 group-hover:text-emerald-500 transition-colors" />
                    </button>
                    ))}
                </div>
                ) : (
                <div className="p-5 text-center text-sm font-medium text-gray-400">
                    Premi invio per aggiungere "{newItemName}"
                </div>
                )}
            </div>
          )}
        </form>
      </div>

      {/* Quick Add Section (Horizontal Scroll) */}
      {!newItemName && quickSuggestions.length > 0 && (
        <div className="mb-12 animate-fade-in-up">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-5 ml-4">
                Aggiungi Rapido
            </h3>
            
            <div className="flex gap-5 overflow-x-auto pb-6 px-4 -mx-4 no-scrollbar snap-x snap-mandatory">
                {quickSuggestions.map((item) => (
                    <button
                        key={item.name}
                        onClick={() => handleAddItem(item.name)}
                        className="flex flex-col items-center gap-3 min-w-[72px] group snap-center btn-interactive p-1"
                    >
                        <div className="w-16 h-16 rounded-full p-1 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-black/20 group-hover:shadow-[0_8px_20px_rgba(0,0,0,0.1)] group-hover:border-emerald-200 dark:group-hover:border-emerald-700 group-hover:scale-105 transition-all duration-300 relative overflow-hidden">
                            <SmartIngredientIcon name={item.name} className="w-full h-full" />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-full transition-colors flex items-center justify-center pointer-events-none">
                                <Plus className="text-white opacity-0 group-hover:opacity-100 w-6 h-6 drop-shadow-md transform scale-50 group-hover:scale-100 transition-all duration-300" strokeWidth={3} />
                            </div>
                        </div>
                        <span className="text-xs font-bold text-gray-500 dark:text-gray-400 group-hover:text-slate-800 dark:group-hover:text-white transition-colors text-center leading-tight">
                            {item.name}
                        </span>
                    </button>
                ))}
                {/* Spacer for end of scroll */}
                <div className="w-2 shrink-0"></div> 
            </div>
        </div>
      )}

      {/* Shopping List Items */}
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 px-6 text-center animate-scale-in">
            {/* Interactive Empty State Icon - Removed btn-interactive to avoid clipping the glow */}
            <div 
                className="relative mb-8 group cursor-pointer transition-transform duration-300 active:scale-95" 
                onClick={handleEmptyStateClick}
            >
              {/* Glowing Background Blob */}
              <div className="absolute inset-0 bg-emerald-300/30 rounded-full blur-2xl group-hover:bg-emerald-400/40 transition-all duration-500 animate-pulse"></div>
              
              {/* Icon Container */}
              <div className="relative w-36 h-36 bg-gradient-to-br from-white to-emerald-50 dark:from-slate-700 dark:to-slate-800 rounded-full flex items-center justify-center shadow-[0_10px_40px_-10px_rgba(16,185,129,0.2)] border-4 border-white dark:border-slate-700 transform transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                <ShoppingCart className="w-16 h-16 text-emerald-500 group-hover:text-emerald-600 transition-colors duration-300" strokeWidth={1.5} />
                
                {/* Floating Elements Animation */}
                <span className="absolute top-5 right-6 text-2xl animate-bounce" style={{ animationDelay: '0s', animationDuration: '2s' }}>🥦</span>
                <span className="absolute bottom-8 left-5 text-2xl animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '2.5s' }}>🥕</span>
                <span className="absolute -top-3 left-1/2 -ml-3 text-2xl animate-bounce" style={{ animationDelay: '1s', animationDuration: '3s' }}>🍎</span>
              </div>
            </div>

            <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-3 tracking-tight">
              Il carrello è vuoto!
            </h3>
            <p className="text-gray-500 dark:text-gray-400 font-medium max-w-xs leading-relaxed mb-8">
              Non hai ancora aggiunto nulla. Cerca gli ingredienti sopra o lasciati ispirare dalle ricette!
            </p>
            
            {/* Call to action arrow pointing up */}
            <div className="animate-bounce text-emerald-400">
               <ArrowRight className="w-6 h-6 -rotate-90" />
            </div>
        </div>
      ) : (
        <div className="space-y-4 px-1">
          {items.map((item, index) => (
            <div 
              key={item.id}
              style={{ animationDelay: `${index * 0.05}s` }}
              className={`
                group relative flex items-center p-3 pr-5 rounded-[1.5rem] border transition-all duration-300 animate-slide-up select-none btn-interactive
                ${item.completed 
                    ? 'bg-gray-50 dark:bg-slate-900 border-transparent opacity-60' 
                    : 'bg-white dark:bg-slate-800 border-gray-100/80 dark:border-slate-700/80 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.06)] dark:shadow-black/20 hover:border-emerald-100 hover:shadow-[0_8px_30px_-12px_rgba(16,185,129,0.15)] hover:-translate-y-0.5'
                }
              `}
              onClick={() => onToggle(item.id)}
            >
              <button
                className="flex items-center gap-4 flex-1 text-left outline-none group/btn pointer-events-none" // pointer-events-none to let parent div handle click
              >
                {/* Checkbox Circle */}
                <div className={`
                    w-7 h-7 rounded-full border-[2.5px] flex items-center justify-center transition-all duration-300 shrink-0 ml-1
                    ${item.completed 
                        ? 'bg-emerald-500 border-emerald-500 scale-105' 
                        : 'border-gray-200 dark:border-slate-600 bg-transparent group-hover/btn:border-emerald-300'
                    }
                `}>
                    <Check className={`w-4 h-4 text-white transition-transform duration-300 ${item.completed ? 'scale-100' : 'scale-0'}`} strokeWidth={3} />
                </div>

                {/* Image or Icon */}
                <SmartIngredientIcon name={item.name} className="w-10 h-10 ring-1 ring-gray-100 dark:ring-slate-700" />

                {/* Text & Quantity */}
                <div className="flex flex-col justify-center">
                    <span className={`text-lg font-bold tracking-tight transition-all duration-300 ${item.completed ? 'text-gray-400 dark:text-gray-500 line-through decoration-2 decoration-gray-300 dark:decoration-gray-600' : 'text-slate-800 dark:text-white'}`}>
                        {item.name}
                    </span>
                    {/* Quantity Badge */}
                    {item.quantity && (
                        <span className={`text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-md self-start mt-0.5 transition-colors duration-300 ${
                            item.completed 
                            ? 'bg-gray-100 text-gray-400 dark:bg-slate-800 dark:text-gray-600'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                        }`}>
                            {item.quantity}
                        </span>
                    )}
                </div>
              </button>
              
              {/* Delete Action */}
              <button 
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete(item.id);
                }}
                className="w-10 h-10 flex items-center justify-center rounded-full text-gray-300 dark:text-slate-600 hover:bg-rose-50 dark:hover:bg-rose-900/30 hover:text-rose-500 dark:hover:text-rose-400 transition-all btn-interactive opacity-0 group-hover:opacity-100 focus:opacity-100 ml-2"
                aria-label="Rimuovi"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShoppingList;
