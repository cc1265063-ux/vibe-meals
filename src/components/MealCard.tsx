import { useState } from 'react';
import { Clock, Users, ChevronDown, ChevronUp, Heart, Leaf, ShoppingCart, Flame, Wheat, Printer } from 'lucide-react';
import { Meal } from '../types';
import ShareButtons from './ShareButtons';
import PrintableRecipe from './PrintableRecipe';
import MacroTracker from './MacroTracker';

interface MealCardProps {
  meal: Meal;
  availableIngredients: string[];
  onAddToShoppingList: (ingredients: string[]) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (meal: Meal) => void;
}

export default function MealCard({ 
  meal, 
  availableIngredients, 
  onAddToShoppingList,
  isFavorite = false,
  onToggleFavorite
}: MealCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showFullNutrition, setShowFullNutrition] = useState(false);
  const [showPrintView, setShowPrintView] = useState(false);

  const isLowCholesterol = (meal.nutrition.cholesterol || 0) <= 100;
  const isLowSugar = (meal.nutrition.sugar || 0) <= 10;
  const isLowCalories = meal.nutrition.calories <= 300;
  const isLowCarbs = meal.nutrition.carbs <= 20;
  
  // Find missing ingredients
  const lowerAvailable = availableIngredients.map(ing => ing.toLowerCase());
  const missingIngredients = meal.ingredients.filter(ing =>
    !lowerAvailable.some(avail => 
      avail.includes(ing.toLowerCase()) || ing.toLowerCase().includes(avail)
    )
  );
  
  const handleAddToShoppingList = () => {
    onAddToShoppingList(missingIngredients);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
      <div className="p-6">
        <div className="mb-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{meal.name}</h3>
                {onToggleFavorite && (
                  <button
                    onClick={() => onToggleFavorite(meal)}
                    className={`ml-auto transition-colors ${
                      isFavorite
                        ? 'text-red-500 hover:text-red-600'
                        : 'text-gray-400 hover:text-red-500'
                    }`}
                    title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
                  </button>
                )}
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-2">{meal.description}</p>
            </div>
          </div>
          {/* Health Filter Badges - Moved to left, made smaller */}
          <div className="flex flex-wrap gap-1.5">
            {isLowCholesterol && (
              <span className="inline-flex items-center gap-0.5 bg-green-100 text-green-800 px-1.5 py-0.5 rounded-full text-[10px] font-medium">
                <Heart size={10} />
                Low Cholesterol
              </span>
            )}
            {isLowSugar && (
              <span className="inline-flex items-center gap-0.5 bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded-full text-[10px] font-medium">
                <Leaf size={10} />
                Low Sugar
              </span>
            )}
            {isLowCalories && (
              <span className="inline-flex items-center gap-0.5 bg-purple-100 text-purple-800 px-1.5 py-0.5 rounded-full text-[10px] font-medium">
                <Flame size={10} />
                Low Calories
              </span>
            )}
            {isLowCarbs && (
              <span className="inline-flex items-center gap-0.5 bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded-full text-[10px] font-medium">
                <Wheat size={10} />
                Low Carbs
              </span>
            )}
          </div>
        </div>

        {/* Nutrition Info */}
        <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Calories</p>
              <p className="text-lg font-semibold text-gray-800 dark:text-white">{meal.nutrition.calories}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Protein</p>
              <p className="text-lg font-semibold text-gray-800 dark:text-white">{meal.nutrition.protein}g</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Carbs</p>
              <p className="text-lg font-semibold text-gray-800 dark:text-white">{meal.nutrition.carbs}g</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Fat</p>
              <p className="text-lg font-semibold text-gray-800 dark:text-white">{meal.nutrition.fat}g</p>
            </div>
          </div>
          
          {/* Additional Nutrition - Expandable */}
          {showFullNutrition && (
            <div className="space-y-3 pt-3 border-t border-gray-200 dark:border-gray-700">
              {/* Fat Breakdown */}
              {(meal.nutrition.saturatedFat !== undefined || meal.nutrition.transFat !== undefined || 
                meal.nutrition.monounsaturatedFat !== undefined || meal.nutrition.polyunsaturatedFat !== undefined) && (
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Types of Fats:</p>
                  <div className="space-y-1.5">
                    {meal.nutrition.saturatedFat !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Saturated Fat</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.saturatedFat}g</p>
                      </div>
                    )}
                    {((meal.nutrition.monounsaturatedFat !== undefined && meal.nutrition.monounsaturatedFat > 0) || 
                      (meal.nutrition.polyunsaturatedFat !== undefined && meal.nutrition.polyunsaturatedFat > 0)) && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Unsaturated Fat</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">
                          {((meal.nutrition.monounsaturatedFat || 0) + (meal.nutrition.polyunsaturatedFat || 0)).toFixed(1)}g
                        </p>
                      </div>
                    )}
                    {meal.nutrition.monounsaturatedFat !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Monounsaturated Fat</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.monounsaturatedFat}g</p>
                      </div>
                    )}
                    {meal.nutrition.polyunsaturatedFat !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Polyunsaturated Fat</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.polyunsaturatedFat}g</p>
                      </div>
                    )}
                    {meal.nutrition.transFat !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Trans Fat</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.transFat}g</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Other Nutrients */}
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Other Nutrients:</p>
                <div className="space-y-1.5">
                  {meal.nutrition.cholesterol !== undefined && (
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Cholesterol</p>
                      <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.cholesterol}mg</p>
                    </div>
                  )}
                  {meal.nutrition.sugar !== undefined && (
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Sugar</p>
                      <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.sugar}g</p>
                    </div>
                  )}
                  {meal.nutrition.fiber !== undefined && (
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Fiber</p>
                      <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.fiber}g</p>
                    </div>
                  )}
                  {meal.nutrition.sodium !== undefined && (
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Sodium</p>
                      <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.sodium}mg</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Micronutrients */}
              {(meal.nutrition.calcium !== undefined || meal.nutrition.iron !== undefined || 
                meal.nutrition.vitaminC !== undefined || meal.nutrition.vitaminA !== undefined ||
                meal.nutrition.vitaminD !== undefined || meal.nutrition.vitaminE !== undefined ||
                meal.nutrition.vitaminK !== undefined || meal.nutrition.thiamin !== undefined ||
                meal.nutrition.riboflavin !== undefined || meal.nutrition.niacin !== undefined ||
                meal.nutrition.vitaminB6 !== undefined || meal.nutrition.folate !== undefined ||
                meal.nutrition.vitaminB12 !== undefined || meal.nutrition.magnesium !== undefined ||
                meal.nutrition.phosphorus !== undefined || meal.nutrition.potassium !== undefined ||
                meal.nutrition.zinc !== undefined || meal.nutrition.copper !== undefined ||
                meal.nutrition.manganese !== undefined || meal.nutrition.selenium !== undefined) && (
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Micronutrients:</p>
                  <div className="space-y-1.5">
                    {/* Priority Minerals */}
                    {meal.nutrition.iron !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Iron</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.iron}mg</p>
                      </div>
                    )}
                    {meal.nutrition.calcium !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Calcium</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.calcium}mg</p>
                      </div>
                    )}
                    {meal.nutrition.magnesium !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Magnesium</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.magnesium}mg</p>
                      </div>
                    )}
                    {meal.nutrition.potassium !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Potassium</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.potassium}mg</p>
                      </div>
                    )}
                    {/* Vitamins - Priority */}
                    {meal.nutrition.vitaminC !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Vitamin C</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.vitaminC}mg</p>
                      </div>
                    )}
                    {/* B Vitamins */}
                    {meal.nutrition.thiamin !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Thiamin (B1)</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.thiamin}mg</p>
                      </div>
                    )}
                    {meal.nutrition.riboflavin !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Riboflavin (B2)</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.riboflavin}mg</p>
                      </div>
                    )}
                    {meal.nutrition.niacin !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Niacin (B3)</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.niacin}mg</p>
                      </div>
                    )}
                    {meal.nutrition.vitaminB6 !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Vitamin B6</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.vitaminB6}mg</p>
                      </div>
                    )}
                    {meal.nutrition.folate !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Folate (B9)</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.folate}µg</p>
                      </div>
                    )}
                    {meal.nutrition.vitaminB12 !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Vitamin B12</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.vitaminB12}µg</p>
                      </div>
                    )}
                    {/* Other Vitamins */}
                    {meal.nutrition.vitaminA !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Vitamin A</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.vitaminA}IU</p>
                      </div>
                    )}
                    {meal.nutrition.vitaminD !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Vitamin D</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.vitaminD}IU</p>
                      </div>
                    )}
                    {meal.nutrition.vitaminE !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Vitamin E</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.vitaminE}mg</p>
                      </div>
                    )}
                    {meal.nutrition.vitaminK !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Vitamin K</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.vitaminK}µg</p>
                      </div>
                    )}
                    {/* Other Minerals */}
                    {meal.nutrition.phosphorus !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Phosphorus</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.phosphorus}mg</p>
                      </div>
                    )}
                    {meal.nutrition.zinc !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Zinc</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.zinc}mg</p>
                      </div>
                    )}
                    {meal.nutrition.copper !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Copper</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.copper}mg</p>
                      </div>
                    )}
                    {meal.nutrition.manganese !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Manganese</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.manganese}mg</p>
                      </div>
                    )}
                    {meal.nutrition.selenium !== undefined && (
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Selenium</p>
                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{meal.nutrition.selenium}µg</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
          
          <button
            onClick={() => setShowFullNutrition(!showFullNutrition)}
            className="mt-3 text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium"
          >
            {showFullNutrition ? 'Show Less' : 'Show More Nutrients'}
          </button>
        </div>

        {/* Macro Tracking */}
        <MacroTracker
          protein={meal.nutrition.protein}
          carbs={meal.nutrition.carbs}
          fat={meal.nutrition.fat}
          calories={meal.nutrition.calories}
        />

        {/* Time and Servings */}
        <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{meal.prepTime + meal.cookTime} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={16} />
            <span>{meal.servings} servings</span>
          </div>
        </div>

        {/* Ingredients */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Ingredients:</p>
            {missingIngredients.length > 0 && (
              <button
                onClick={handleAddToShoppingList}
                className="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-700 font-medium"
              >
                <ShoppingCart size={14} />
                Add Missing ({missingIngredients.length}) to List
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {meal.ingredients.map((ingredient, idx) => {
              const isAvailable = !missingIngredients.includes(ingredient);
              return (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    isAvailable
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                  title={isAvailable ? 'You have this' : 'Missing ingredient'}
                >
                  {ingredient}
                </span>
              );
            })}
          </div>
        </div>

        {/* Share, Print and Instructions */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
          <ShareButtons meal={meal} />
          <button
            onClick={() => setShowPrintView(true)}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
            title="Print recipe"
          >
            <Printer size={16} />
            <span>Print</span>
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex-1 flex items-center justify-between text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors"
          >
            <span>{isExpanded ? 'Hide' : 'Show'} Instructions</span>
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Step-by-Step Instructions:</p>
            <ol className="space-y-3">
              {meal.instructions.map((instruction, idx) => (
                <li key={idx} className="flex gap-3 text-gray-700 dark:text-gray-300">
                  <span className="flex-shrink-0 w-7 h-7 bg-primary-600 dark:bg-primary-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </span>
                  <span className="text-sm pt-0.5 flex-1">{instruction}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {/* Print View Modal */}
      {showPrintView && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="w-full max-w-4xl">
            <PrintableRecipe meal={meal} onClose={() => setShowPrintView(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

