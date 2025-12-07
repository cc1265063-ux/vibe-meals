import { ChefHat, Globe, Drumstick, UtensilsCrossed, Sun, Cookie } from 'lucide-react';

interface MealFiltersProps {
  ingredientCount: number | null;
  onIngredientCountChange: (count: number | null) => void;
  selectedMeat: string | null;
  onMeatSelect: (meat: string | null) => void;
  selectedCountry: string | null;
  onCountrySelect: (country: string | null) => void;
  selectedMealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | null;
  onMealTypeSelect: (mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | null) => void;
  onGenerateRandomMealWithMeat: (meat: string) => void;
  onGenerateRandomMealByCountry: (country: string) => void;
  onFilterChange: () => void; // Callback to trigger meal generation when any filter changes
}

const meats = ['chicken breast', 'ground beef', 'salmon', 'turkey', 'pork', 'shrimp'];
const countries = ['Italian', 'Mexican', 'Asian', 'American', 'Mediterranean', 'Indian', 'Thai', 'Japanese', 'French', 'Greek'];

export default function MealFilters({
  ingredientCount,
  onIngredientCountChange,
  selectedMeat,
  onMeatSelect,
  selectedCountry,
  onCountrySelect,
  selectedMealType,
  onMealTypeSelect,
  onGenerateRandomMealWithMeat,
  onGenerateRandomMealByCountry,
  onFilterChange,
}: MealFiltersProps) {

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Meal Filters</h2>

      {/* Meal Type Selection */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
          <UtensilsCrossed size={20} className="text-primary-600 dark:text-primary-400" />
          <span>Meal Type</span>
        </h3>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => {
              const newType = selectedMealType === 'breakfast' ? null : 'breakfast';
              onMealTypeSelect(newType);
              // Automatically set to unlimited when meal type is selected
              if (newType) {
                onIngredientCountChange(null);
              }
              onFilterChange();
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedMealType === 'breakfast'
                ? 'bg-orange-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <Sun size={18} />
            <span>Breakfast</span>
          </button>
          <button
            onClick={() => {
              const newType = selectedMealType === 'lunch' ? null : 'lunch';
              onMealTypeSelect(newType);
              // Automatically set to unlimited when meal type is selected
              if (newType) {
                onIngredientCountChange(null);
              }
              onFilterChange();
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedMealType === 'lunch'
                ? 'bg-yellow-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <UtensilsCrossed size={18} />
            <span>Lunch</span>
          </button>
          <button
            onClick={() => {
              const newType = selectedMealType === 'dinner' ? null : 'dinner';
              onMealTypeSelect(newType);
              // Automatically set to unlimited when meal type is selected
              if (newType) {
                onIngredientCountChange(null);
              }
              onFilterChange();
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedMealType === 'dinner'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <ChefHat size={18} />
            <span>Dinner</span>
          </button>
          <button
            onClick={() => {
              const newType = selectedMealType === 'snack' ? null : 'snack';
              onMealTypeSelect(newType);
              // Automatically set to unlimited when meal type is selected
              if (newType) {
                onIngredientCountChange(null);
              }
              onFilterChange();
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedMealType === 'snack'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <Cookie size={18} />
            <span>Snack</span>
          </button>
        </div>
      </div>

      {/* Ingredient Count Filter */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
          <ChefHat size={20} className="text-primary-600 dark:text-primary-400" />
          <span>Ingredient Count</span>
        </h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => {
              const newCount = ingredientCount === 5 ? null : 5;
              onIngredientCountChange(newCount);
              // Automatically generate meals when ingredient count is selected
              if (newCount !== null) {
                onFilterChange();
              }
            }}
            disabled={selectedCountry !== null}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedCountry !== null
                ? 'bg-gray-200 dark:bg-gray-600 text-gray-400 dark:text-gray-500 cursor-not-allowed opacity-50'
                : ingredientCount === 5
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
            title={selectedCountry !== null ? 'Unlimited ingredients required when country is selected' : '5 Ingredients or Less'}
          >
            5 Ingredients or Less
          </button>
          <button
            onClick={() => {
              onIngredientCountChange(null); // Set to null for unlimited (no ingredient count filter)
              // Automatically generate meals when unlimited is selected
              onFilterChange();
            }}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              ingredientCount === null
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            Unlimited
          </button>
        </div>
      </div>

      {/* Meat Selection */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
          <Drumstick size={20} className="text-primary-600 dark:text-primary-400" />
          <span>Meat Selection</span>
        </h3>
        <div className="flex flex-wrap gap-3">
          {meats.map((meat) => (
            <div key={meat} className="flex gap-2">
              <button
                onClick={() => {
                  const newMeat = selectedMeat === meat ? null : meat;
                  onMeatSelect(newMeat);
                  if (newMeat) {
                    onGenerateRandomMealWithMeat(newMeat);
                  } else {
                    // If deselecting, trigger filter change to regenerate with other criteria
                    onFilterChange();
                  }
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                  selectedMeat === meat
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {meat}
              </button>
            </div>
          ))}
        </div>
        {selectedMeat && (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Showing random meals with {selectedMeat}
          </p>
        )}
      </div>

      {/* Country/Cuisine Selection */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
          <Globe size={20} className="text-primary-600 dark:text-primary-400" />
          <span>Country/Cuisine</span>
        </h3>
        <div className="flex flex-wrap gap-3">
          {countries.map((country) => (
              <button
                key={country}
                onClick={() => {
                  const newCountry = selectedCountry === country ? null : country;
                  onCountrySelect(newCountry);
                  if (newCountry) {
                    onGenerateRandomMealByCountry(newCountry);
                  } else {
                    // If deselecting, trigger filter change to regenerate with other criteria
                    onFilterChange();
                  }
                }}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCountry === country
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {country}
            </button>
          ))}
        </div>
        {selectedCountry && (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Showing {selectedCountry} cuisine meals
          </p>
        )}
      </div>

      {/* Clear All Filters */}
      {(ingredientCount !== null || selectedMeat || selectedCountry || selectedMealType) && (
        <button
          onClick={() => {
            onIngredientCountChange(null);
            onMeatSelect(null);
            onCountrySelect(null);
            onMealTypeSelect(null);
            onFilterChange(); // Regenerate meals after clearing filters
          }}
          className="w-full px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );
}

