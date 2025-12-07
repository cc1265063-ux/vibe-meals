export interface Ingredient {
  id: string;
  name: string;
  category: string;
}

export interface Meal {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    saturatedFat?: number;
    transFat?: number;
    monounsaturatedFat?: number;
    polyunsaturatedFat?: number;
    cholesterol?: number;
    sugar?: number;
    fiber?: number;
    sodium?: number;
    calcium?: number;
    iron?: number;
    vitaminC?: number;
    vitaminA?: number;
    vitaminD?: number;
    vitaminE?: number;
    vitaminK?: number;
    thiamin?: number; // B1
    riboflavin?: number; // B2
    niacin?: number; // B3
    vitaminB6?: number;
    folate?: number; // B9
    vitaminB12?: number;
    magnesium?: number;
    phosphorus?: number;
    potassium?: number;
    zinc?: number;
    copper?: number;
    manganese?: number;
    selenium?: number;
  };
  tags: string[];
  isEasy?: boolean; // 5 ingredients or less
  cuisine?: string; // Country/cuisine type (e.g., 'italian', 'mexican', 'asian', 'american')
  mealType?: 'breakfast' | 'lunch' | 'dinner' | 'snack'; // Type of meal
}

export interface HealthFilter {
  lowCholesterol: boolean;
  lowSugar: boolean;
  lowCalories: boolean;
  lowCarbs: boolean;
}

export interface SubscriptionStatus {
  isPremium: boolean;
  subscriptionId?: string;
  currentPeriodEnd?: Date;
  cancelAtPeriodEnd?: boolean;
  trialEnd?: Date;
  isInTrial?: boolean;
  trialDaysRemaining?: number;
}

export interface MealPlanEntry {
  date: string; // YYYY-MM-DD format
  mealId: string;
  meal: Meal;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface FavoriteMeal {
  mealId: string;
  meal: Meal;
  addedAt: string; // ISO date string
}
