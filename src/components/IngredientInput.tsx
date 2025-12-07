import { useState } from 'react';
import { Search, Plus, X, Camera } from 'lucide-react';
import { searchIngredients } from '../data/ingredients';
import VoiceInput from './VoiceInput';

interface IngredientInputProps {
  ingredients: string[];
  onAddIngredient: (ingredient: string) => void;
  onRemoveIngredient: (ingredient: string) => void;
  onVoiceCommand?: (command: string) => void;
}

export default function IngredientInput({
  ingredients,
  onAddIngredient,
  onRemoveIngredient,
  onVoiceCommand,
}: IngredientInputProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [showManualInput, setShowManualInput] = useState(false);
  const [manualInput, setManualInput] = useState('');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = searchIngredients(query);
      setSearchResults(results.map(ing => ing.name));
    } else {
      setSearchResults([]);
    }
  };

  const handleAddFromSearch = (ingredient: string) => {
    if (!ingredients.includes(ingredient.toLowerCase())) {
      onAddIngredient(ingredient.toLowerCase());
    }
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleManualAdd = () => {
    if (manualInput.trim() && !ingredients.includes(manualInput.toLowerCase())) {
      onAddIngredient(manualInput.toLowerCase());
      setManualInput('');
      setShowManualInput(false);
    }
  };

  const handleScan = () => {
    // Simulate scanning - in a real app, this would use camera/image recognition
    alert('Camera scanning feature would be implemented here. For now, please use the search or manual input.');
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Your Ingredients</h2>
      
      {/* Current Ingredients */}
      <div className="flex flex-wrap gap-2 mb-6">
        {ingredients.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 italic">No ingredients added yet</p>
        ) : (
          ingredients.map((ingredient) => (
            <span
              key={ingredient}
              className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 px-4 py-2 rounded-full text-sm font-medium"
            >
              {ingredient}
              <button
                onClick={() => onRemoveIngredient(ingredient)}
                className="hover:bg-primary-200 dark:hover:bg-primary-800 rounded-full p-1 transition-colors"
              >
                <X size={16} />
              </button>
            </span>
          ))
        )}
      </div>

      {/* Add Ingredients Section */}
      <div className="space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search for ingredients..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          
          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="absolute z-10 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {searchResults.map((result) => (
                <button
                  key={result}
                  onClick={() => handleAddFromSearch(result)}
                  className="w-full text-left px-4 py-2 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors text-gray-800 dark:text-gray-200"
                >
                  {result}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <div className="flex gap-3">
            <button
              onClick={handleScan}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              <Camera size={20} />
              Scan Ingredients
            </button>
            
            {!showManualInput ? (
              <button
                onClick={() => setShowManualInput(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
              >
                <Plus size={20} />
                Add Manually
              </button>
            ) : (
              <div className="flex gap-2 flex-1">
                <input
                  type="text"
                  value={manualInput}
                  onChange={(e) => setManualInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleManualAdd()}
                  placeholder="Enter ingredient name..."
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
                <button
                  onClick={handleManualAdd}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setShowManualInput(false);
                    setManualInput('');
                  }}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
          
          {/* Voice Input */}
          <VoiceInput
            onTranscript={(text) => {
              // Try to find matching ingredient from database
              const matchingIngredient = searchIngredients(text);
              if (matchingIngredient.length > 0) {
                onAddIngredient(matchingIngredient[0].name);
              } else {
                // If no match found, add the spoken text as-is
                onAddIngredient(text);
              }
            }}
            onCommand={onVoiceCommand}
          />
        </div>

        {/* Quick Add Popular Ingredients */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Quick add popular ingredients:</p>
          <div className="flex flex-wrap gap-2">
            {['chicken breast', 'rice', 'eggs', 'tomatoes', 'onions', 'garlic'].map((ing) => (
              <button
                key={ing}
                onClick={() => {
                  if (!ingredients.includes(ing)) {
                    onAddIngredient(ing);
                  }
                }}
                disabled={ingredients.includes(ing)}
                className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {ing}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


