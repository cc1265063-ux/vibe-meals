import { Ingredient } from '../types';

export const ingredientDatabase: Ingredient[] = [
  // Proteins
  { id: '1', name: 'chicken breast', category: 'protein' },
  { id: '2', name: 'ground beef', category: 'protein' },
  { id: '3', name: 'salmon', category: 'protein' },
  { id: '4', name: 'eggs', category: 'protein' },
  { id: '5', name: 'tofu', category: 'protein' },
  { id: '6', name: 'turkey', category: 'protein' },
  { id: '7', name: 'shrimp', category: 'protein' },
  { id: '8', name: 'pork', category: 'protein' },
  
  // Vegetables
  { id: '9', name: 'tomatoes', category: 'vegetable' },
  { id: '10', name: 'onions', category: 'vegetable' },
  { id: '11', name: 'garlic', category: 'vegetable' },
  { id: '12', name: 'bell peppers', category: 'vegetable' },
  { id: '13', name: 'carrots', category: 'vegetable' },
  { id: '14', name: 'broccoli', category: 'vegetable' },
  { id: '15', name: 'spinach', category: 'vegetable' },
  { id: '16', name: 'mushrooms', category: 'vegetable' },
  { id: '17', name: 'zucchini', category: 'vegetable' },
  { id: '18', name: 'potatoes', category: 'vegetable' },
  { id: '19', name: 'lettuce', category: 'vegetable' },
  { id: '20', name: 'cucumber', category: 'vegetable' },
  
  // Grains & Carbs
  { id: '21', name: 'rice', category: 'grain' },
  { id: '22', name: 'pasta', category: 'grain' },
  { id: '23', name: 'bread', category: 'grain' },
  { id: '24', name: 'quinoa', category: 'grain' },
  { id: '25', name: 'oats', category: 'grain' },
  
  // Dairy
  { id: '26', name: 'milk', category: 'dairy' },
  { id: '27', name: 'cheese', category: 'dairy' },
  { id: '28', name: 'butter', category: 'dairy' },
  { id: '29', name: 'yogurt', category: 'dairy' },
  { id: '30', name: 'cream', category: 'dairy' },
  
  // Pantry Staples
  { id: '31', name: 'olive oil', category: 'pantry' },
  { id: '32', name: 'salt', category: 'pantry' },
  { id: '33', name: 'pepper', category: 'pantry' },
  { id: '34', name: 'soy sauce', category: 'pantry' },
  { id: '35', name: 'vinegar', category: 'pantry' },
  { id: '36', name: 'flour', category: 'pantry' },
  { id: '37', name: 'sugar', category: 'pantry' },
  { id: '38', name: 'honey', category: 'pantry' },
  { id: '39', name: 'lemon', category: 'pantry' },
  { id: '40', name: 'lime', category: 'pantry' },
];

export const getIngredientByName = (name: string): Ingredient | undefined => {
  return ingredientDatabase.find(
    ing => ing.name.toLowerCase() === name.toLowerCase()
  );
};

export const searchIngredients = (query: string): Ingredient[] => {
  if (!query.trim()) return [];
  const lowerQuery = query.toLowerCase();
  return ingredientDatabase.filter(ing =>
    ing.name.toLowerCase().includes(lowerQuery)
  );
};


