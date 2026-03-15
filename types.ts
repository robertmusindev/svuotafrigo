
export interface Recipe {
  title: string;
  description: string;
  time_minutes: number;
  difficulty: "Facile" | "Media" | "Difficile";
  calories_estimate: number;
  used_ingredients: string[];
  missing_optional_ingredients: string[];
  steps: string[];
  tips: string[];
  diet_tags: string[];
}

export interface RecipeResponse {
  recipes: Recipe[];
}

export interface UserPreferences {
  count: number;
  timeMax: number;
  servings: number;
  difficulty: 'any' | 'facile' | 'media' | 'difficile';
  dietary: {
    vegetarian: boolean;
    vegan: boolean;
    glutenFree: boolean;
    highProtein: boolean;
    lowCarb: boolean;
  };
}

export interface UsageStats {
  date: string;
  count: number;
  isPremium: boolean;
}

export interface FilterState {
  vegetarian: boolean;
  vegan: boolean;
  glutenFree: boolean;
  highProtein: boolean;
  lowCarb: boolean;
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantity?: string;
  completed: boolean;
}
