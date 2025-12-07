import { useEffect } from 'react';
import { Clock, Users, ChefHat } from 'lucide-react';
import { Meal } from '../types';

interface PrintableRecipeProps {
  meal: Meal;
  onClose: () => void;
}

export default function PrintableRecipe({ meal, onClose }: PrintableRecipeProps) {
  useEffect(() => {
    // Trigger print dialog when component mounts
    const timer = setTimeout(() => {
      window.print();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const isLowCholesterol = (meal.nutrition.cholesterol || 0) <= 100;
  const isLowSugar = (meal.nutrition.sugar || 0) <= 10;
  const isLowCalories = meal.nutrition.calories <= 300;
  const isLowCarbs = meal.nutrition.carbs <= 20;

  return (
    <>
      {/* Print-only styles */}
      <style>{`
        @media print {
          @page {
            margin: 0.5in;
            size: letter;
          }
          
          * {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            width: 100%;
            height: auto;
            overflow: visible;
          }
          
          /* Hide everything except printable recipe */
          body > *:not(.printable-recipe-container),
          body > * > *:not(.printable-recipe-container),
          .fixed,
          [class*="fixed"] {
            display: none !important;
            visibility: hidden !important;
          }
          
          .printable-recipe-container {
            display: block !important;
            visibility: visible !important;
            position: static !important;
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            box-shadow: none !important;
            overflow: visible !important;
            page-break-after: auto;
          }
          
          .printable-recipe {
            position: relative !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            page-break-after: avoid;
          }
          
          .no-print {
            display: none !important;
            visibility: hidden !important;
          }
          
          .print-break {
            page-break-inside: avoid;
          }
        }
        
        @media screen {
          .printable-recipe-container {
            max-width: 8.5in;
            margin: 0 auto;
            padding: 2rem;
            background: white;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
        }
      `}</style>

      <div className="printable-recipe-container">
        <div className="printable-recipe">
        {/* Header */}
        <div className="text-center mb-6 print-break">
          <div className="flex items-center justify-center gap-3 mb-2">
            <ChefHat className="text-primary-600" size={40} />
            <h1 className="text-4xl font-bold text-gray-900">{meal.name}</h1>
          </div>
          <p className="text-lg text-gray-600 italic">{meal.description}</p>
          
          {/* Health Badges */}
          <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
            {meal.isEasy && (
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                {meal.ingredients.length} {meal.ingredients.length === 1 ? 'Ingredient' : 'Ingredients'}
              </span>
            )}
            {isLowCholesterol && (
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                Low Cholesterol
              </span>
            )}
            {isLowSugar && (
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                Low Sugar
              </span>
            )}
            {isLowCalories && (
              <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                Low Calories
              </span>
            )}
            {isLowCarbs && (
              <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                Low Carbs
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 print-break">
          {/* Left Column - Ingredients */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-600">
              Ingredients
            </h2>
            <ul className="space-y-2">
              {meal.ingredients.map((ingredient, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-700">
                  <span className="text-primary-600 font-bold mt-1">•</span>
                  <span className="text-base">{ingredient}</span>
                </li>
              ))}
            </ul>

            {/* Nutrition Info */}
            <div className="mt-6 pt-4 border-t border-gray-300">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Nutrition (per serving)</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-600">Calories:</span>
                  <span className="font-semibold ml-2">{meal.nutrition.calories}</span>
                </div>
                <div>
                  <span className="text-gray-600">Protein:</span>
                  <span className="font-semibold ml-2">{meal.nutrition.protein}g</span>
                </div>
                <div>
                  <span className="text-gray-600">Carbs:</span>
                  <span className="font-semibold ml-2">{meal.nutrition.carbs}g</span>
                </div>
                <div>
                  <span className="text-gray-600">Fat:</span>
                  <span className="font-semibold ml-2">{meal.nutrition.fat}g</span>
                </div>
                {meal.nutrition.cholesterol !== undefined && (
                  <div>
                    <span className="text-gray-600">Cholesterol:</span>
                    <span className="font-semibold ml-2">{meal.nutrition.cholesterol}mg</span>
                  </div>
                )}
                {meal.nutrition.sugar !== undefined && (
                  <div>
                    <span className="text-gray-600">Sugar:</span>
                    <span className="font-semibold ml-2">{meal.nutrition.sugar}g</span>
                  </div>
                )}
                {meal.nutrition.fiber !== undefined && (
                  <div>
                    <span className="text-gray-600">Fiber:</span>
                    <span className="font-semibold ml-2">{meal.nutrition.fiber}g</span>
                  </div>
                )}
                {meal.nutrition.sodium !== undefined && (
                  <div>
                    <span className="text-gray-600">Sodium:</span>
                    <span className="font-semibold ml-2">{meal.nutrition.sodium}mg</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Instructions */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-600">
              Instructions
            </h2>
            <ol className="space-y-3">
              {meal.instructions.map((instruction, idx) => (
                <li key={idx} className="flex gap-3 text-gray-700">
                  <span className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </span>
                  <span className="text-base pt-1">{instruction}</span>
                </li>
              ))}
            </ol>

            {/* Time and Servings */}
            <div className="mt-6 pt-4 border-t border-gray-300">
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-primary-600" />
                  <span>
                    <span className="font-semibold">Prep:</span> {meal.prepTime} min
                    {' | '}
                    <span className="font-semibold">Cook:</span> {meal.cookTime} min
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-primary-600" />
                  <span>
                    <span className="font-semibold">Serves:</span> {meal.servings}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Close button (screen only) */}
        <div className="no-print mt-6 text-center">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            Close
          </button>
        </div>
        </div>
      </div>
    </>
  );
}


