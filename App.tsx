
import React, { useState, useEffect } from 'react';
import { ChefHat, Heart, RotateCcw, ArrowLeft, ShoppingCart, Sparkles, XCircle, Moon, Sun } from 'lucide-react';

import { Recipe, UserPreferences, UsageStats, ShoppingItem } from './types';
import { generateRecipesAI } from './services/deepseekService';

import IngredientInput from './components/IngredientInput';
import RecipeCard from './components/RecipeCard';
import RecipeCardSkeleton from './components/RecipeCardSkeleton';
import RecipeModal from './components/RecipeModal'; // Now behaves as "Details"
import CookModeOverlay from './components/CookModeOverlay'; // New Component
import Filters from './components/Filters';
import ShoppingList from './components/ShoppingList';
import AnimatedBackground from './components/AnimatedBackground';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  // --- State with Lazy Initialization (Robust Persistence) ---
  
  // 0. Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('svuotaFrigo_theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch { return false; }
  });

  // 1. Ingredients: Load from local storage or empty
  const [ingredients, setIngredients] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('svuotaFrigo_ingredients');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // 2. Saved Recipes (Favorites)
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>(() => {
    try {
      const saved = localStorage.getItem('svuotaFrigo_saved');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // 3. Shopping List
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>(() => {
    try {
      const saved = localStorage.getItem('svuotaFrigo_shopping');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  
  // 4. Generated Recipes (Current Session) - Now Persisted
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    try {
      const saved = localStorage.getItem('svuotaFrigo_current_results');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // 5. View State - Auto-restore 'results' if we have recipes
  const [view, setView] = useState<'home' | 'results' | 'favorites' | 'shopping-list'>(() => {
    // If we have current results saved, default to showing them
    try {
        const savedResults = localStorage.getItem('svuotaFrigo_current_results');
        if (savedResults && JSON.parse(savedResults).length > 0) {
            return 'results';
        }
    } catch {}
    return 'home';
  });
  
  // Loading & Transition States
  const [loading, setLoading] = useState(false);
  const [isExitingLoading, setIsExitingLoading] = useState(false); // New state for smooth exit
  
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // Rotating Adjectives Logic
  const adjectives = ["deliziose", "succose", "creative", "sane", "veloci", "uniche", "gourmet"];
  const [adjIndex, setAdjIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAdjIndex((prev) => (prev + 1) % adjectives.length);
    }, 2500); // Change every 2.5 seconds
    return () => clearInterval(interval);
  }, []);
  
  // MODAL STATES
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null); // For Details
  const [cookModeRecipe, setCookModeRecipe] = useState<Recipe | null>(null); // For Immersive Cook Mode

  const [prefs, setPrefs] = useState<UserPreferences>({
    count: 5,
    timeMax: 45,
    servings: 2,
    difficulty: 'any',
    dietary: {
      vegetarian: false,
      vegan: false,
      glutenFree: false,
      highProtein: false,
      lowCarb: false,
    }
  });

  // --- Persistence Effects ---
  
  // Apply Dark Mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('svuotaFrigo_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('svuotaFrigo_theme', 'light');
    }
  }, [darkMode]);

  // Save Ingredients whenever they change
  useEffect(() => {
    localStorage.setItem('svuotaFrigo_ingredients', JSON.stringify(ingredients));
  }, [ingredients]);

  // Save Favorites whenever they change
  useEffect(() => {
    localStorage.setItem('svuotaFrigo_saved', JSON.stringify(savedRecipes));
  }, [savedRecipes]);

  // Save Shopping List whenever it changes
  useEffect(() => {
    localStorage.setItem('svuotaFrigo_shopping', JSON.stringify(shoppingList));
  }, [shoppingList]);

  // Save Current Generated Recipes
  useEffect(() => {
    localStorage.setItem('svuotaFrigo_current_results', JSON.stringify(recipes));
  }, [recipes]);


  // --- Logic ---

  const handleGenerate = async (overrideIngredients?: string[]) => {
    const ingsToUse = overrideIngredients || ingredients;

    if (ingsToUse.length === 0) {
      alert("Inserisci almeno un ingrediente!");
      return;
    }

    setLoading(true);
    setIsExitingLoading(false); // Reset exit state
    setErrorMsg(null);
    setView('results'); 
    setRecipes([]); 

    // Enforce a minimum loading time to show the nice animation (e.g., 2 seconds)
    const minLoadTimePromise = new Promise(resolve => setTimeout(resolve, 2500));
    
    try {
      // Run API and MinTime in parallel
      const [data] = await Promise.all([
        generateRecipesAI(ingsToUse, prefs),
        minLoadTimePromise
      ]);

      setRecipes(data.recipes);
      
      // Start exit transition
      setLoading(false);
      setIsExitingLoading(true);
      
      // Remove loading component after transition completes (e.g. 800ms fade out)
      setTimeout(() => {
        setIsExitingLoading(false);
      }, 800);

    } catch (error: any) {
      console.error(error);
      setLoading(false); // Stop loading immediately on error
      setErrorMsg("😅 Ops! Non riesco a generare ricette ora. Riprova tra poco.");
    }
  };

  const handleSaveRecipe = (recipe: Recipe) => {
    const exists = savedRecipes.some(r => r.title === recipe.title);
    let newSaved;
    if (exists) {
      newSaved = savedRecipes.filter(r => r.title !== recipe.title);
    } else {
      newSaved = [...savedRecipes, recipe];
    }
    setSavedRecipes(newSaved);
  };

  // --- Shopping List Logic ---

  // Helper to parse "2 patate" or "200g pasta"
  const parseShoppingInput = (input: string) => {
      // Regex detects: Start with number, optional decimals, optional unit, followed by space and name
      // Group 1: Quantity (e.g. "2", "200g", "1.5l")
      // Group 2: Name (e.g. "patate", "pasta")
      const regex = /^(\d+(?:[.,]\d+)?\s*[a-zA-Z]*)\s+(.+)$/;
      const match = input.match(regex);
      if (match) {
          return { quantity: match[1], name: match[2] };
      }
      return { quantity: undefined, name: input };
  };

  const addToShoppingList = (items: string[]) => {
    const newItems = items
      .map((rawInput): ShoppingItem | null => {
          const { quantity, name } = parseShoppingInput(rawInput);
          // Check if this item name is already in the list
          const exists = shoppingList.some(i => i.name.toLowerCase() === name.toLowerCase());
          if (exists) return null;
          
          return {
              id: Date.now().toString() + Math.random().toString().slice(2),
              name: name,
              quantity: quantity,
              completed: false,
          };
      })
      .filter((item): item is ShoppingItem => item !== null);
    
    if (newItems.length > 0) {
      setShoppingList(prev => [...prev, ...newItems]);
    }
  };

  const addSingleShoppingItem = (rawInput: string) => {
    addToShoppingList([rawInput]);
  };

  const toggleShoppingItem = (id: string) => {
    setShoppingList(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteShoppingItem = (id: string) => {
    setShoppingList(prev => prev.filter(item => item.id !== id));
  };

  const clearCompletedShoppingItems = () => {
    setShoppingList(prev => prev.filter(item => !item.completed));
  };

  // --- Render ---

  return (
    <div className="min-h-screen pb-24 relative selection:bg-primary-200 selection:text-primary-900 dark:selection:bg-primary-900 dark:selection:text-primary-100 transition-colors duration-300">
      
      <AnimatedBackground />

      {/* Floating Header - dark-surface */}
      <header className="sticky top-4 z-40 px-4 mb-4">
        <div className="max-w-5xl mx-auto bg-white/60 dark:bg-dark-surface/90 backdrop-blur-xl border border-white/40 dark:border-white/5 shadow-sm rounded-[2rem] px-2 pl-3 py-2 flex items-center justify-center md:justify-between transition-all duration-300 relative">
          
          {/* Logo - Immersive Design */}
          <button 
            className="flex items-center gap-3 group outline-none pl-1 absolute left-2 md:static transition-transform active:scale-95" 
            onClick={() => setView('home')}
          >
             <div className="relative">
               {/* Ambient Glow */}
               <div className="absolute inset-0 bg-primary-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 rounded-full"></div>
               
               {/* Icon Container */}
               <div className="relative bg-gradient-to-br from-primary-500 to-teal-600 p-2.5 rounded-2xl text-white shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/40 transition-all duration-300 transform group-hover:scale-105 group-hover:rotate-3">
                 <ChefHat size={20} strokeWidth={2.5} />
               </div>
             </div>
             
             <div className="hidden md:flex flex-col items-start">
                <h1 className="text-lg font-black tracking-tight text-gray-900 dark:text-dark-text leading-none group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">SvuotaFrigo</h1>
             </div>
          </button>
          
          {/* Actions */}
          <div className="flex gap-2 items-center bg-gray-50/40 dark:bg-black/40 p-1.5 rounded-full border border-gray-100/30 dark:border-white/5 backdrop-blur-sm ml-auto md:ml-0">
            
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 dark:text-gray-300 hover:bg-white dark:hover:bg-dark-module hover:text-amber-500 dark:hover:text-amber-300 transition-all btn-interactive"
              aria-label="Attiva modalità scura"
            >
              {darkMode ? <Sun size={20} strokeWidth={2} /> : <Moon size={20} strokeWidth={2} />}
            </button>

            {/* Divider */}
            <div className="w-px h-6 bg-gray-200/50 dark:bg-white/10 mx-1"></div>

            {/* Shopping List */}
            <button 
              onClick={() => setView('shopping-list')}
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-all relative btn-interactive ${view === 'shopping-list' ? 'bg-white dark:bg-dark-module text-primary-600 dark:text-primary-400 shadow-md' : 'text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-dark-module hover:text-gray-700 dark:hover:text-white hover:shadow-sm'}`}
            >
              <ShoppingCart size={20} strokeWidth={view === 'shopping-list' ? 2.5 : 2} />
              {shoppingList.filter(i => !i.completed).length > 0 && (
                <span className="absolute top-2 right-2 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 border-2 border-white dark:border-dark-module"></span>
                </span>
              )}
            </button>

            {/* Favorites */}
            <button 
              onClick={() => setView('favorites')}
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-all relative btn-interactive ${view === 'favorites' ? 'bg-white dark:bg-dark-module text-red-500 shadow-md' : 'text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-dark-module hover:text-gray-700 dark:hover:text-white hover:shadow-sm'}`}
            >
              <Heart size={20} strokeWidth={view === 'favorites' ? 2.5 : 2} className={view === 'favorites' ? 'fill-current' : ''} />
              {savedRecipes.length > 0 && (
                <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white dark:border-dark-module"></span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8 relative z-10">
        
        {/* VIEW: HOME */}
        {view === 'home' && (
          <div className="max-w-2xl mx-auto animate-slide-up">
            <div className="text-center mb-10 mt-6">
              <div className="inline-flex items-center justify-center p-1.5 mb-5 rounded-full bg-white/60 dark:bg-dark-surface backdrop-blur border border-white/50 dark:border-white/5 shadow-sm animate-bounceIn">
                <span className="px-4 py-1.5 text-xs font-bold tracking-widest text-primary-700 dark:text-primary-300 uppercase">✨ Crea piatti stellati</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-800 dark:text-dark-text mb-6 tracking-tight leading-tight drop-shadow-sm">
                Cucina con <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-dark-accent dark:to-teal-300">quello che hai.</span>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 font-medium max-w-md mx-auto leading-relaxed">
                Inserisci gli ingredienti e lasciati ispirare da ricette
                <span 
                    className="inline-flex justify-center h-[1.5em] overflow-hidden transition-[width] duration-500 ease-out mx-1"
                    style={{ width: `${adjectives[adjIndex].length}ch` }}
                >
                  <span 
                    key={adjIndex} 
                    className="animate-text-fade text-emerald-600 dark:text-emerald-400 font-bold underline decoration-2 decoration-emerald-500/30 underline-offset-4 italic leading-tight whitespace-nowrap"
                  >
                    {adjectives[adjIndex]}
                  </span>
                </span>
                in pochi secondi.
              </p>
            </div>

            {/* Main Card Container - dark-module for the "gray-dark" feel */}
            <div className="bg-white/60 dark:bg-dark-module/95 backdrop-blur-xl p-6 md:p-10 rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] border border-white/60 dark:border-white/5">
               
               <div className="mb-8">
                 <IngredientInput 
                    ingredients={ingredients} 
                    setIngredients={setIngredients} 
                    onGenerate={handleGenerate}
                    isLoading={loading}
                 />
               </div>

               <Filters prefs={prefs} setPrefs={setPrefs} />

               {/* Modern CTA Button with GPU-Accelerated 60fps Flow Animation */}
               <button
                  onClick={() => handleGenerate()}
                  disabled={loading}
                  className="mt-8 w-full py-5 relative overflow-hidden group rounded-[1.5rem] shadow-xl shadow-emerald-500/30 dark:shadow-emerald-900/50 hover:shadow-emerald-500/50 dark:hover:shadow-emerald-900/70 transition-all duration-300 transform hover:-translate-y-1 active:scale-[0.98] cursor-pointer"
               >
                 {/* 1. Base Animated Gradient Flow - GPU Accelerated (transform instead of background-position) */}
                 {/* We make the container double the width and slide it left to right infinitely */}
                 <div className="absolute top-0 left-0 w-[200%] h-full bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 animate-flow" />

                 {/* 2. Shine Overlay (Glass effect) - Subtle light pass */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                 
                 {/* 3. Content */}
                 <span className="relative z-10 flex items-center justify-center gap-3 text-white font-bold text-xl">
                   <span className="bg-white/20 p-2 rounded-full backdrop-blur-sm shadow-inner group-hover:scale-110 transition-transform duration-300">
                      <Sparkles className="w-6 h-6 text-yellow-300 fill-yellow-300/20" />
                   </span>
                   <span className="tracking-wide drop-shadow-md">Trova Ricette</span>
                 </span>
               </button>
            </div>
          </div>
        )}

        {/* VIEW: RESULTS */}
        {view === 'results' && (
          <div className="animate-slide-up">
            <div className="flex items-center justify-between mb-8 sticky top-24 z-30 bg-white/80 dark:bg-dark-surface/90 backdrop-blur-xl py-2 rounded-2xl px-2 shadow-sm border border-white/50 dark:border-white/10">
              <button 
                onClick={() => setView('home')} 
                className="flex items-center px-5 py-2.5 bg-white/50 dark:bg-dark-module rounded-full text-sm font-bold text-gray-600 dark:text-dark-text shadow-sm hover:shadow-md hover:text-gray-900 transition-all btn-interactive border border-gray-100/50 dark:border-white/5"
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> Modifica
              </button>
              
              {!loading && !errorMsg && (
                <button 
                  onClick={() => handleGenerate()} 
                  disabled={loading}
                  className="group relative px-6 py-2.5 rounded-full bg-white dark:bg-dark-module border border-emerald-100 dark:border-white/10 shadow-sm hover:shadow-emerald-500/20 dark:hover:shadow-emerald-900/30 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden active:scale-95 btn-interactive"
                >
                   {/* Hover Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 dark:from-emerald-900/20 dark:via-teal-900/20 dark:to-emerald-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10 flex items-center gap-2.5">
                    <RotateCcw className="w-4 h-4 text-emerald-600 dark:text-emerald-400 transition-transform duration-700 ease-out group-hover:-rotate-180" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                      Rigenera
                    </span>
                  </div>
                </button>
              )}
            </div>

            {/* Loading & Error Handling */}
            {(loading || isExitingLoading) && (
                <LoadingScreen isExiting={isExitingLoading} />
            )}

            {errorMsg && !loading && !isExitingLoading && (
                <div className="text-center py-20 bg-white/40 dark:bg-dark-surface/80 backdrop-blur-md rounded-3xl border border-white/50 dark:border-white/10">
                    <div className="text-6xl mb-6">😅</div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-dark-text mb-4">{errorMsg}</h3>
                    <button 
                        onClick={() => handleGenerate()} 
                        className="px-6 py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors btn-interactive"
                    >
                        Riprova
                    </button>
                </div>
            )}

            {/* Results Grid - Only show when fully loaded and not exiting loading screen */}
            {!loading && !errorMsg && (
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10 transition-opacity duration-700 ${isExitingLoading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                    {recipes.map((r, idx) => (
                        <div key={idx} className="animate-scale-in" style={{animationDelay: `${idx * 0.1 + 0.3}s`}}>
                            <RecipeCard 
                                recipe={r} 
                                onShowDetails={() => setSelectedRecipe(r)}
                                onStartCooking={() => setCookModeRecipe(r)}
                                isSaved={savedRecipes.some(saved => saved.title === r.title)}
                            />
                        </div>
                    ))}
                </div>
            )}
          </div>
        )}

        {/* VIEW: FAVORITES */}
        {view === 'favorites' && (
          <div className="animate-slide-up">
             <h2 className="text-3xl font-bold text-gray-900 dark:text-dark-text mb-8 flex items-center">
               <div className="p-2.5 bg-red-100 dark:bg-red-900/30 rounded-2xl mr-4 rotate-3">
                  <Heart className="w-7 h-7 text-red-500 fill-red-500" /> 
               </div>
               Ricette Salvate
             </h2>
             
             {savedRecipes.length === 0 ? (
               <div className="text-center py-24 bg-white/40 dark:bg-dark-surface/60 rounded-[2.5rem] border border-dashed border-gray-300/50 dark:border-white/10 backdrop-blur-sm">
                 <div className="text-4xl mb-4 grayscale opacity-50">🍲</div>
                 <p className="text-gray-500 dark:text-gray-400 font-bold mb-4">Il tuo ricettario è vuoto.</p>
                 <button onClick={() => setView('home')} className="px-6 py-2 bg-white dark:bg-dark-module border border-gray-200 dark:border-white/10 rounded-full text-sm font-bold text-gray-600 dark:text-dark-text hover:bg-gray-50 dark:hover:bg-dark-input transition-colors btn-interactive">Torna alla ricerca</button>
               </div>
             ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {savedRecipes.map((r, idx) => (
                    <RecipeCard 
                        key={idx} 
                        recipe={r} 
                        onShowDetails={() => setSelectedRecipe(r)}
                        onStartCooking={() => setCookModeRecipe(r)}
                    />
                  ))}
                </div>
             )}
          </div>
        )}

        {/* VIEW: SHOPPING LIST */}
        {view === 'shopping-list' && (
          <div className="animate-slide-up">
            <ShoppingList 
                items={shoppingList}
                onToggle={toggleShoppingItem}
                onDelete={deleteShoppingItem}
                onClearCompleted={clearCompletedShoppingItems}
                onAddItem={addSingleShoppingItem}
            />
          </div>
        )}

      </main>

      {/* Modals */}
      <RecipeModal 
        recipe={selectedRecipe} 
        isOpen={!!selectedRecipe} 
        onClose={() => setSelectedRecipe(null)}
        onSave={handleSaveRecipe}
        isSaved={selectedRecipe ? savedRecipes.some(r => r.title === selectedRecipe.title) : false}
        onAddToShoppingList={addToShoppingList}
        onStartCooking={() => {
            setCookModeRecipe(selectedRecipe);
            setSelectedRecipe(null);
        }}
      />

      {cookModeRecipe && (
        <CookModeOverlay 
            recipe={cookModeRecipe}
            onClose={() => setCookModeRecipe(null)}
        />
      )}
      
    </div>
  );
};

export default App;
