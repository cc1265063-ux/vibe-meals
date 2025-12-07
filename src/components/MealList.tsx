import { Meal } from '../types';
import MealCard from './MealCard';
import { Shuffle, RefreshCw, Lock } from 'lucide-react';

interface MealListProps {
  meals: Meal[];
  availableIngredients: string[];
  onAddToShoppingList: (ingredients: string[]) => void;
  onGenerateRandomMeals?: () => void;
  showRandomButton?: boolean;
  favoriteMealIds?: Set<string>;
  onToggleFavorite?: (meal: Meal) => void;
  isPremium?: boolean;
  ingredients?: string[];
  insufficientRecipesMessage?: string;
  onRefreshMeals?: () => void;
  refreshCount?: number;
  randomMealsCount?: number;
}

export default function MealList({ 
  meals, 
  availableIngredients, 
  onAddToShoppingList,
  onGenerateRandomMeals,
  showRandomButton = true,
  favoriteMealIds,
  onToggleFavorite,
  isPremium = false,
  ingredients = [],
  insufficientRecipesMessage,
  onRefreshMeals,
  refreshCount,
  randomMealsCount
}: MealListProps) {
  const isRefreshLimitReached = !isPremium && refreshCount !== undefined && refreshCount >= 2;
  const isRandomMealsLimitReached = !isPremium && randomMealsCount !== undefined && randomMealsCount >= 2;
  if (meals.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-12 text-center">
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-2">No meals found</p>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          {ingredients.length < 3 
            ? `Add at least ${3 - ingredients.length} more ingredient${3 - ingredients.length === 1 ? '' : 's'} to generate meals (minimum 3 ingredients)`
            : 'Try adding more ingredients or adjusting your health filters'
          }
        </p>
        {showRandomButton && onGenerateRandomMeals && (
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={onGenerateRandomMeals}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-colors font-medium ${
                isRandomMealsLimitReached
                  ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                  : 'bg-primary-600 text-white hover:bg-primary-700'
              }`}
              title={isRandomMealsLimitReached ? 'Random meals limit reached. Upgrade to Premium for unlimited random meals.' : 'Generate random simple meals'}
            >
              {isRandomMealsLimitReached ? <Lock size={20} /> : <Shuffle size={20} />}
              <span>Generate Random Simple Meals</span>
            </button>
            {!isPremium && randomMealsCount !== undefined && (
              <span className="text-xs text-gray-500 dark:text-gray-400">
                ({randomMealsCount}/2)
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Suggested Meals ({meals.length})
        </h2>
        <div className="flex items-center gap-2">
          {onRefreshMeals && (
            <div className="flex items-center gap-2">
              <button
                onClick={onRefreshMeals}
                disabled={isRefreshLimitReached}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium ${
                  isRefreshLimitReached
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
                title={isRefreshLimitReached ? 'Refresh limit reached. Upgrade to Premium for unlimited refreshes.' : 'Refresh recipes with current criteria'}
              >
                {isRefreshLimitReached ? <Lock size={18} /> : <RefreshCw size={18} />}
                <span className="hidden sm:inline">Refresh</span>
              </button>
              {!isPremium && refreshCount !== undefined && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  ({refreshCount}/2)
                </span>
              )}
            </div>
          )}
          {showRandomButton && onGenerateRandomMeals && (
            <div className="flex items-center gap-2">
              <button
                onClick={onGenerateRandomMeals}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium ${
                  isRandomMealsLimitReached
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
                title={isRandomMealsLimitReached ? 'Random meals limit reached. Upgrade to Premium for unlimited random meals.' : 'Generate random simple meals'}
              >
                {isRandomMealsLimitReached ? <Lock size={18} /> : <Shuffle size={18} />}
                <span className="hidden sm:inline">Random Simple Meals</span>
                <span className="sm:hidden">Random</span>
              </button>
              {!isPremium && randomMealsCount !== undefined && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  ({randomMealsCount}/2)
                </span>
              )}
            </div>
          )}
        </div>
      </div>
      {insufficientRecipesMessage && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 dark:border-yellow-600 p-4 rounded">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            {insufficientRecipesMessage}
          </p>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {meals.map((meal) => (
          <MealCard
            key={meal.id}
            meal={meal}
            availableIngredients={availableIngredients}
            onAddToShoppingList={onAddToShoppingList}
            isFavorite={favoriteMealIds?.has(meal.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

