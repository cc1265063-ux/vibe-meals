import { Heart, X, Clock, Users } from 'lucide-react';
import { FavoriteMeal } from '../types';

interface FavoriteMealsProps {
  favorites: FavoriteMeal[];
  onRemoveFavorite: (mealId: string) => void;
  onAddToShoppingList: (ingredients: string[]) => void;
  availableIngredients: string[];
}

export default function FavoriteMeals({
  favorites,
  onRemoveFavorite,
  onAddToShoppingList,
  availableIngredients,
}: FavoriteMealsProps) {
  if (favorites.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <Heart className="text-red-500" size={24} />
          <h2 className="text-2xl font-bold text-gray-800">My Favorite Meals</h2>
        </div>
        <div className="text-center py-8">
          <Heart className="text-gray-300 mx-auto mb-3" size={48} />
          <p className="text-gray-600 mb-2">No favorite meals yet</p>
          <p className="text-sm text-gray-500">
            Click the heart icon on any meal card to save it to your favorites
          </p>
        </div>
      </div>
    );
  }

  const lowerAvailable = availableIngredients.map(ing => ing.toLowerCase());

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-3 mb-4">
        <Heart className="text-red-500" size={24} />
        <h2 className="text-2xl font-bold text-gray-800">My Favorite Meals</h2>
        <span className="ml-auto text-sm text-gray-600">({favorites.length})</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {favorites.map((favorite) => {
          const missingIngredients = favorite.meal.ingredients.filter(ing =>
            !lowerAvailable.some(avail => 
              avail.includes(ing.toLowerCase()) || ing.toLowerCase().includes(avail)
            )
          );

          return (
            <div
              key={favorite.mealId}
              className="border-2 border-gray-200 rounded-lg p-4 hover:border-red-300 transition-colors relative"
            >
              <button
                onClick={() => onRemoveFavorite(favorite.mealId)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Remove from favorites"
              >
                <X size={18} />
              </button>
              
              <div className="pr-6">
                <h3 className="font-semibold text-gray-800 mb-1">{favorite.meal.name}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{favorite.meal.description}</p>
                
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{favorite.meal.prepTime + favorite.meal.cookTime} min</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={14} />
                    <span>{favorite.meal.servings} servings</span>
                  </div>
                  <span>{favorite.meal.nutrition.calories} cal</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {favorite.meal.ingredients.slice(0, 3).map((ingredient, idx) => {
                    const isAvailable = !missingIngredients.includes(ingredient);
                    return (
                      <span
                        key={idx}
                        className={`px-2 py-1 rounded-full text-xs ${
                          isAvailable
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {ingredient}
                      </span>
                    );
                  })}
                  {favorite.meal.ingredients.length > 3 && (
                    <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-600">
                      +{favorite.meal.ingredients.length - 3} more
                    </span>
                  )}
                </div>

                {missingIngredients.length > 0 && (
                  <button
                    onClick={() => onAddToShoppingList(missingIngredients)}
                    className="w-full text-xs px-3 py-2 bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors font-medium"
                  >
                    Add Missing ({missingIngredients.length}) to Shopping List
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}





