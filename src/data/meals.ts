import { Meal } from '../types';

// Meal database - comprehensive list of meals
export const mealDatabase: Meal[] = [
  // 3-ingredient meals
  {
    id: '1',
    name: 'Simple Grilled Chicken',
    description: 'Tender grilled chicken breast with minimal ingredients',
    ingredients: ['chicken breast', 'olive oil', 'salt'],
    instructions: [
      'Preheat grill to medium-high heat',
      'Brush chicken with olive oil and season with salt',
      'Grill for 6-7 minutes per side until cooked through'
    ],
    prepTime: 5,
    cookTime: 15,
    servings: 2,
    nutrition: { calories: 250, protein: 35, carbs: 0, fat: 10, cholesterol: 85, sodium: 400 },
    tags: ['protein', 'quick', 'grilled'],
    isEasy: true,
    cuisine: 'American',
    mealType: 'dinner'
  },
  {
    id: '2',
    name: 'Salmon & Rice',
    description: 'Simple baked salmon served with rice',
    ingredients: ['salmon', 'rice', 'butter'],
    instructions: [
      'Preheat oven to 400°F',
      'Cook rice according to package directions',
      'Place salmon on baking sheet, dot with butter, bake 12-15 minutes'
    ],
    prepTime: 5,
    cookTime: 20,
    servings: 2,
    nutrition: { calories: 420, protein: 28, carbs: 35, fat: 18, cholesterol: 70, sodium: 200 },
    tags: ['protein', 'seafood', 'healthy'],
    isEasy: true,
    cuisine: 'American'
  },
  {
    id: '3',
    name: 'Pasta with Butter',
    description: 'Classic simple pasta dish',
    ingredients: ['pasta', 'butter', 'salt'],
    instructions: [
      'Cook pasta according to package directions',
      'Drain and return to pot',
      'Add butter and salt, toss until melted'
    ],
    prepTime: 2,
    cookTime: 12,
    servings: 2,
    nutrition: { calories: 380, protein: 12, carbs: 55, fat: 14, cholesterol: 35, sodium: 300 },
    tags: ['carbs', 'quick', 'simple'],
    isEasy: true,
    cuisine: 'Italian'
  },
  // 4-ingredient meals
  {
    id: '4',
    name: 'Chicken & Vegetables',
    description: 'Stir-fried chicken with mixed vegetables',
    ingredients: ['chicken breast', 'bell peppers', 'onions', 'olive oil'],
    instructions: [
      'Cut chicken into strips',
      'Heat oil in pan, cook chicken until done',
      'Add vegetables and cook until tender'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    nutrition: { calories: 320, protein: 32, carbs: 12, fat: 14, cholesterol: 85, sodium: 150 },
    tags: ['protein', 'vegetables', 'stir-fry'],
    isEasy: true,
    cuisine: 'Asian'
  },
  {
    id: '5',
    name: 'Beef & Rice Bowl',
    description: 'Ground beef over rice',
    ingredients: ['ground beef', 'rice', 'onions', 'salt'],
    instructions: [
      'Cook rice according to package directions',
      'Brown ground beef with onions',
      'Season with salt, serve over rice'
    ],
    prepTime: 5,
    cookTime: 20,
    servings: 2,
    nutrition: { calories: 450, protein: 28, carbs: 40, fat: 18, cholesterol: 75, sodium: 400 },
    tags: ['protein', 'comfort', 'filling'],
    isEasy: true,
    cuisine: 'American'
  },
  // 5-ingredient meals
  {
    id: '6',
    name: 'Chicken Pasta',
    description: 'Creamy chicken pasta dish',
    ingredients: ['chicken breast', 'pasta', 'cream', 'garlic', 'butter'],
    instructions: [
      'Cook pasta according to package directions',
      'Cook chicken in butter with garlic',
      'Add cream, simmer, then toss with pasta'
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    nutrition: { calories: 520, protein: 32, carbs: 48, fat: 22, cholesterol: 95, sodium: 250 },
    tags: ['protein', 'pasta', 'creamy'],
    isEasy: true,
    cuisine: 'Italian'
  },
  {
    id: '7',
    name: 'Salmon Teriyaki',
    description: 'Japanese-style glazed salmon',
    ingredients: ['salmon', 'soy sauce', 'rice', 'garlic', 'butter'],
    instructions: [
      'Marinate salmon in soy sauce and garlic',
      'Cook rice according to package directions',
      'Pan-fry salmon, serve over rice'
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    nutrition: { calories: 480, protein: 30, carbs: 38, fat: 22, cholesterol: 70, sodium: 1200 },
    tags: ['protein', 'seafood', 'asian'],
    isEasy: true,
    cuisine: 'Japanese'
  },
  {
    id: '8',
    name: 'Beef Tacos',
    description: 'Simple ground beef tacos',
    ingredients: ['ground beef', 'tortillas', 'cheese', 'tomatoes', 'onions'],
    instructions: [
      'Brown ground beef',
      'Warm tortillas',
      'Assemble tacos with beef, cheese, tomatoes, and onions'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    nutrition: { calories: 380, protein: 22, carbs: 28, fat: 20, cholesterol: 65, sodium: 450 },
    tags: ['protein', 'mexican', 'quick'],
    isEasy: true,
    cuisine: 'Mexican'
  },
  {
    id: '9',
    name: 'Chicken Stir Fry',
    description: 'Quick Asian-style chicken stir fry',
    ingredients: ['chicken breast', 'broccoli', 'soy sauce', 'garlic', 'olive oil'],
    instructions: [
      'Cut chicken into pieces',
      'Heat oil, cook chicken until done',
      'Add broccoli and soy sauce, stir-fry until tender'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    nutrition: { calories: 290, protein: 35, carbs: 8, fat: 12, cholesterol: 85, sodium: 1100 },
    tags: ['protein', 'vegetables', 'asian', 'healthy'],
    isEasy: true,
    cuisine: 'Asian'
  },
  {
    id: '10',
    name: 'Mediterranean Salad',
    description: 'Fresh Mediterranean-style salad',
    ingredients: ['lettuce', 'tomatoes', 'cucumber', 'olive oil', 'cheese'],
    instructions: [
      'Chop lettuce, tomatoes, and cucumber',
      'Mix vegetables in a bowl',
      'Drizzle with olive oil and top with cheese'
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    nutrition: { calories: 180, protein: 8, carbs: 10, fat: 14, cholesterol: 20, sodium: 200 },
    tags: ['vegetables', 'salad', 'healthy', 'fresh'],
    isEasy: true,
    cuisine: 'Mediterranean'
  },
  // Additional meals for variety
  {
    id: '11',
    name: 'Spaghetti Carbonara',
    description: 'Classic Italian pasta dish',
    ingredients: ['pasta', 'eggs', 'cheese', 'bacon', 'pepper'],
    instructions: [
      'Cook pasta according to package directions',
      'Cook bacon until crispy',
      'Mix eggs and cheese, toss with hot pasta and bacon',
      'Season with pepper'
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    nutrition: { calories: 520, protein: 22, carbs: 55, fat: 22, cholesterol: 120, sodium: 600 },
    tags: ['pasta', 'italian', 'comfort'],
    cuisine: 'Italian'
  },
  {
    id: '12',
    name: 'Chicken Curry',
    description: 'Simple chicken curry',
    ingredients: ['chicken breast', 'curry powder', 'onions', 'coconut milk', 'rice'],
    instructions: [
      'Cook rice according to package directions',
      'Cook chicken with onions',
      'Add curry powder and coconut milk, simmer 15 minutes',
      'Serve over rice'
    ],
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    nutrition: { calories: 420, protein: 28, carbs: 38, fat: 18, cholesterol: 70, sodium: 300 },
    tags: ['protein', 'curry', 'spicy'],
    cuisine: 'Indian'
  },
  {
    id: '13',
    name: 'Greek Salad',
    description: 'Traditional Greek salad',
    ingredients: ['lettuce', 'tomatoes', 'cucumber', 'olive oil', 'feta cheese'],
    instructions: [
      'Chop vegetables',
      'Mix in bowl',
      'Drizzle with olive oil and crumble feta on top'
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    nutrition: { calories: 220, protein: 10, carbs: 12, fat: 16, cholesterol: 35, sodium: 450 },
    tags: ['salad', 'greek', 'fresh'],
    cuisine: 'Greek'
  },
  {
    id: '14',
    name: 'Beef Stir Fry',
    description: 'Quick beef and vegetable stir fry',
    ingredients: ['ground beef', 'broccoli', 'soy sauce', 'garlic', 'rice'],
    instructions: [
      'Cook rice according to package directions',
      'Brown ground beef with garlic',
      'Add broccoli and soy sauce, stir-fry until tender',
      'Serve over rice'
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    nutrition: { calories: 450, protein: 30, carbs: 42, fat: 18, cholesterol: 75, sodium: 1200 },
    tags: ['protein', 'stir-fry', 'asian'],
    cuisine: 'Asian'
  },
  {
    id: '15',
    name: 'Turkey Sandwich',
    description: 'Simple turkey sandwich',
    ingredients: ['turkey', 'bread', 'lettuce', 'tomatoes', 'mayonnaise'],
    instructions: [
      'Slice bread',
      'Layer turkey, lettuce, and tomatoes',
      'Spread mayonnaise and assemble'
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    nutrition: { calories: 320, protein: 22, carbs: 32, fat: 12, cholesterol: 45, sodium: 800 },
    tags: ['sandwich', 'quick', 'lunch'],
    isEasy: true,
    cuisine: 'American'
  },
  {
    id: '16',
    name: 'Shrimp Scampi',
    description: 'Garlic butter shrimp pasta',
    ingredients: ['shrimp', 'pasta', 'garlic', 'butter', 'lemon'],
    instructions: [
      'Cook pasta according to package directions',
      'Cook shrimp with garlic and butter',
      'Toss with pasta and lemon juice'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    nutrition: { calories: 480, protein: 32, carbs: 48, fat: 18, cholesterol: 180, sodium: 400 },
    tags: ['seafood', 'pasta', 'italian'],
    cuisine: 'Italian'
  },
  {
    id: '17',
    name: 'Pork Chops',
    description: 'Simple pan-fried pork chops',
    ingredients: ['pork', 'potatoes', 'butter', 'salt', 'pepper'],
    instructions: [
      'Season pork chops with salt and pepper',
      'Pan-fry pork chops until cooked through',
      'Boil potatoes, mash with butter'
    ],
    prepTime: 10,
    cookTime: 25,
    servings: 2,
    nutrition: { calories: 520, protein: 38, carbs: 28, fat: 28, cholesterol: 95, sodium: 500 },
    tags: ['protein', 'comfort', 'filling'],
    isEasy: true,
    cuisine: 'American'
  },
  {
    id: '18',
    name: 'Vegetable Stir Fry',
    description: 'Mixed vegetable stir fry',
    ingredients: ['broccoli', 'bell peppers', 'carrots', 'soy sauce', 'garlic'],
    instructions: [
      'Cut vegetables into pieces',
      'Heat oil, add garlic',
      'Stir-fry vegetables, add soy sauce'
    ],
    prepTime: 10,
    cookTime: 10,
    servings: 2,
    nutrition: { calories: 120, protein: 4, carbs: 18, fat: 4, cholesterol: 0, sodium: 900 },
    tags: ['vegetables', 'vegan', 'healthy'],
    isEasy: true,
    cuisine: 'Asian'
  },
  {
    id: '19',
    name: 'Chicken Quesadilla',
    description: 'Cheesy chicken quesadilla',
    ingredients: ['chicken breast', 'tortillas', 'cheese', 'onions', 'butter'],
    instructions: [
      'Cook and shred chicken',
      'Place chicken, cheese, and onions on tortilla',
      'Fold and pan-fry until golden'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    nutrition: { calories: 420, protein: 32, carbs: 32, fat: 18, cholesterol: 85, sodium: 650 },
    tags: ['protein', 'mexican', 'cheesy'],
    isEasy: true,
    cuisine: 'Mexican'
  },
  {
    id: '20',
    name: 'Thai Curry',
    description: 'Coconut curry with vegetables',
    ingredients: ['chicken breast', 'coconut milk', 'curry paste', 'rice', 'bell peppers'],
    instructions: [
      'Cook rice according to package directions',
      'Cook chicken with curry paste',
      'Add coconut milk and vegetables, simmer',
      'Serve over rice'
    ],
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    nutrition: { calories: 450, protein: 28, carbs: 42, fat: 20, cholesterol: 70, sodium: 400 },
    tags: ['curry', 'spicy', 'thai'],
    cuisine: 'Thai'
  },
  // Additional diverse recipes from around the world
  {
    id: '21',
    name: 'Margherita Pizza',
    description: 'Classic Italian pizza with tomatoes, mozzarella, and basil',
    ingredients: ['pizza dough', 'tomatoes', 'cheese', 'basil', 'olive oil'],
    instructions: [
      'Preheat oven to 475°F',
      'Roll out pizza dough',
      'Spread crushed tomatoes, top with cheese',
      'Bake 10-12 minutes until golden',
      'Top with fresh basil and drizzle olive oil'
    ],
    prepTime: 15,
    cookTime: 12,
    servings: 4,
    nutrition: { calories: 280, protein: 12, carbs: 38, fat: 10, cholesterol: 20, sodium: 450, fiber: 2 },
    tags: ['pizza', 'italian', 'vegetarian'],
    isEasy: true,
    cuisine: 'Italian'
  },
  {
    id: '22',
    name: 'Chicken Tikka Masala',
    description: 'Creamy Indian curry with spiced chicken',
    ingredients: ['chicken breast', 'tomatoes', 'cream', 'curry powder', 'garlic', 'onions', 'rice'],
    instructions: [
      'Marinate chicken in curry powder and garlic',
      'Cook rice according to package directions',
      'Cook chicken until done, set aside',
      'Sauté onions, add tomatoes and curry powder',
      'Add cream and chicken, simmer 10 minutes',
      'Serve over rice'
    ],
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    nutrition: { calories: 420, protein: 32, carbs: 38, fat: 18, cholesterol: 85, sodium: 500, fiber: 2 },
    tags: ['curry', 'indian', 'spicy'],
    cuisine: 'Indian'
  },
  {
    id: '23',
    name: 'Sushi Rolls',
    description: 'Japanese rice rolls with fish and vegetables',
    ingredients: ['rice', 'salmon', 'cucumber', 'nori', 'soy sauce', 'wasabi'],
    instructions: [
      'Cook and season rice with rice vinegar',
      'Place nori on bamboo mat',
      'Spread rice, add salmon and cucumber',
      'Roll tightly, slice into pieces',
      'Serve with soy sauce and wasabi'
    ],
    prepTime: 30,
    cookTime: 20,
    servings: 4,
    nutrition: { calories: 320, protein: 18, carbs: 42, fat: 8, cholesterol: 35, sodium: 800, fiber: 1 },
    tags: ['sushi', 'japanese', 'seafood'],
    cuisine: 'Japanese'
  },
  {
    id: '24',
    name: 'Pad Thai',
    description: 'Classic Thai stir-fried noodles',
    ingredients: ['rice noodles', 'shrimp', 'eggs', 'bean sprouts', 'peanuts', 'lime', 'soy sauce'],
    instructions: [
      'Soak rice noodles in warm water',
      'Cook shrimp until pink, set aside',
      'Scramble eggs in pan',
      'Add noodles, soy sauce, and shrimp',
      'Toss with bean sprouts and peanuts',
      'Serve with lime wedges'
    ],
    prepTime: 15,
    cookTime: 15,
    servings: 3,
    nutrition: { calories: 480, protein: 28, carbs: 58, fat: 16, cholesterol: 180, sodium: 1200, fiber: 3 },
    tags: ['noodles', 'thai', 'stir-fry'],
    cuisine: 'Thai'
  },
  {
    id: '25',
    name: 'Beef Bourguignon',
    description: 'French braised beef stew with red wine',
    ingredients: ['beef', 'red wine', 'onions', 'carrots', 'mushrooms', 'garlic', 'butter', 'potatoes'],
    instructions: [
      'Brown beef in butter, set aside',
      'Sauté onions, carrots, and garlic',
      'Add wine and beef, bring to boil',
      'Reduce heat, simmer 2 hours',
      'Add mushrooms, cook 30 more minutes',
      'Serve with boiled potatoes'
    ],
    prepTime: 20,
    cookTime: 150,
    servings: 6,
    nutrition: { calories: 520, protein: 38, carbs: 28, fat: 22, cholesterol: 95, sodium: 450, fiber: 3 },
    tags: ['stew', 'french', 'comfort'],
    cuisine: 'French'
  },
  {
    id: '26',
    name: 'Greek Moussaka',
    description: 'Layered eggplant and meat casserole',
    ingredients: ['eggplant', 'ground beef', 'tomatoes', 'onions', 'cheese', 'milk', 'butter', 'flour'],
    instructions: [
      'Slice and salt eggplant, let sit 30 minutes',
      'Brown ground beef with onions',
      'Add tomatoes, simmer 20 minutes',
      'Layer eggplant and meat in baking dish',
      'Make béchamel with butter, flour, and milk',
      'Top with cheese, bake 45 minutes at 375°F'
    ],
    prepTime: 30,
    cookTime: 90,
    servings: 6,
    nutrition: { calories: 420, protein: 24, carbs: 22, fat: 26, cholesterol: 75, sodium: 550, fiber: 4 },
    tags: ['casserole', 'greek', 'comfort'],
    cuisine: 'Greek'
  },
  {
    id: '27',
    name: 'Chicken Fajitas',
    description: 'Mexican spiced chicken with peppers and onions',
    ingredients: ['chicken breast', 'bell peppers', 'onions', 'tortillas', 'lime', 'cumin', 'chili powder'],
    instructions: [
      'Slice chicken into strips, season with cumin and chili powder',
      'Heat pan, cook chicken until done',
      'Add peppers and onions, cook until tender',
      'Warm tortillas',
      'Serve with lime wedges'
    ],
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    nutrition: { calories: 380, protein: 32, carbs: 32, fat: 14, cholesterol: 75, sodium: 450, fiber: 3 },
    tags: ['mexican', 'spicy', 'quick'],
    isEasy: true,
    cuisine: 'Mexican'
  },
  {
    id: '28',
    name: 'Ramen Noodles',
    description: 'Japanese noodle soup with eggs and vegetables',
    ingredients: ['ramen noodles', 'eggs', 'broccoli', 'soy sauce', 'garlic', 'chicken broth', 'green onions'],
    instructions: [
      'Boil eggs for 7 minutes, peel and halve',
      'Cook ramen noodles according to package',
      'Heat broth with soy sauce and garlic',
      'Add broccoli, cook until tender',
      'Serve noodles in broth with eggs and green onions'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    nutrition: { calories: 420, protein: 18, carbs: 52, fat: 14, cholesterol: 185, sodium: 1400, fiber: 3 },
    tags: ['soup', 'japanese', 'comfort'],
    cuisine: 'Japanese'
  },
  {
    id: '29',
    name: 'Chicken Caesar Salad',
    description: 'Classic salad with grilled chicken and Caesar dressing',
    ingredients: ['chicken breast', 'lettuce', 'croutons', 'parmesan cheese', 'caesar dressing', 'lemon'],
    instructions: [
      'Grill chicken until cooked through, slice',
      'Wash and chop lettuce',
      'Toss lettuce with dressing',
      'Top with chicken, croutons, and parmesan',
      'Serve with lemon wedges'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    nutrition: { calories: 380, protein: 35, carbs: 18, fat: 20, cholesterol: 85, sodium: 650, fiber: 2 },
    tags: ['salad', 'healthy', 'quick'],
    isEasy: true,
    cuisine: 'American'
  },
  {
    id: '30',
    name: 'Beef Tacos',
    description: 'Traditional Mexican tacos with ground beef',
    ingredients: ['ground beef', 'tortillas', 'lettuce', 'tomatoes', 'cheese', 'onions', 'sour cream'],
    instructions: [
      'Brown ground beef, season with salt and pepper',
      'Warm tortillas',
      'Chop vegetables',
      'Assemble tacos with beef, vegetables, and cheese',
      'Top with sour cream'
    ],
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    nutrition: { calories: 420, protein: 24, carbs: 32, fat: 22, cholesterol: 65, sodium: 550, fiber: 3 },
    tags: ['tacos', 'mexican', 'quick'],
    isEasy: true,
    cuisine: 'Mexican'
  },
  {
    id: '31',
    name: 'Pasta Carbonara',
    description: 'Creamy Italian pasta with bacon and eggs',
    ingredients: ['pasta', 'bacon', 'eggs', 'parmesan cheese', 'black pepper', 'garlic'],
    instructions: [
      'Cook pasta according to package directions',
      'Cook bacon until crispy, set aside',
      'Whisk eggs with parmesan',
      'Toss hot pasta with egg mixture',
      'Add bacon and black pepper, serve immediately'
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    nutrition: { calories: 520, protein: 22, carbs: 55, fat: 22, cholesterol: 120, sodium: 600, fiber: 2 },
    tags: ['pasta', 'italian', 'comfort'],
    cuisine: 'Italian'
  },
  {
    id: '32',
    name: 'Chicken Teriyaki',
    description: 'Japanese glazed chicken with rice',
    ingredients: ['chicken breast', 'soy sauce', 'rice', 'sugar', 'garlic', 'ginger', 'green onions'],
    instructions: [
      'Cook rice according to package directions',
      'Mix soy sauce, sugar, garlic, and ginger for teriyaki sauce',
      'Cook chicken until done',
      'Add teriyaki sauce, simmer until glazed',
      'Serve over rice with green onions'
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 3,
    nutrition: { calories: 420, protein: 32, carbs: 42, fat: 12, cholesterol: 75, sodium: 1100, fiber: 1 },
    tags: ['chicken', 'japanese', 'glazed'],
    cuisine: 'Japanese'
  },
  {
    id: '33',
    name: 'Vegetable Stir Fry',
    description: 'Colorful mixed vegetables in Asian sauce',
    ingredients: ['broccoli', 'carrots', 'bell peppers', 'soy sauce', 'garlic', 'ginger', 'sesame oil'],
    instructions: [
      'Cut all vegetables into bite-sized pieces',
      'Heat sesame oil in wok',
      'Add garlic and ginger, stir-fry 30 seconds',
      'Add vegetables, stir-fry 5 minutes',
      'Add soy sauce, cook 2 more minutes'
    ],
    prepTime: 15,
    cookTime: 10,
    servings: 3,
    nutrition: { calories: 120, protein: 4, carbs: 18, fat: 4, cholesterol: 0, sodium: 900, fiber: 4 },
    tags: ['vegetables', 'vegan', 'healthy'],
    isEasy: true,
    cuisine: 'Asian'
  },
  {
    id: '34',
    name: 'Beef Stroganoff',
    description: 'Russian beef in creamy mushroom sauce',
    ingredients: ['beef', 'mushrooms', 'onions', 'sour cream', 'butter', 'flour', 'beef broth', 'pasta'],
    instructions: [
      'Cook pasta according to package directions',
      'Slice beef into strips, brown in butter',
      'Sauté mushrooms and onions',
      'Add flour, then broth, simmer until thick',
      'Stir in sour cream, serve over pasta'
    ],
    prepTime: 15,
    cookTime: 30,
    servings: 4,
    nutrition: { calories: 480, protein: 32, carbs: 38, fat: 24, cholesterol: 95, sodium: 450, fiber: 2 },
    tags: ['beef', 'russian', 'creamy'],
    cuisine: 'Russian'
  },
  {
    id: '35',
    name: 'Chicken Curry',
    description: 'Spicy Indian chicken curry',
    ingredients: ['chicken breast', 'curry powder', 'onions', 'coconut milk', 'rice', 'garlic', 'ginger'],
    instructions: [
      'Cook rice according to package directions',
      'Cook chicken with onions, garlic, and ginger',
      'Add curry powder, cook 2 minutes',
      'Add coconut milk, simmer 15 minutes',
      'Serve over rice'
    ],
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    nutrition: { calories: 420, protein: 28, carbs: 38, fat: 18, cholesterol: 70, sodium: 300, fiber: 2 },
    tags: ['curry', 'indian', 'spicy'],
    cuisine: 'Indian'
  },
  {
    id: '36',
    name: 'Fish Tacos',
    description: 'Crispy fish tacos with cabbage slaw',
    ingredients: ['white fish', 'tortillas', 'cabbage', 'lime', 'mayonnaise', 'cilantro', 'flour'],
    instructions: [
      'Coat fish in flour, pan-fry until crispy',
      'Mix cabbage, mayonnaise, lime, and cilantro for slaw',
      'Warm tortillas',
      'Assemble tacos with fish and slaw'
    ],
    prepTime: 15,
    cookTime: 15,
    servings: 3,
    nutrition: { calories: 380, protein: 24, carbs: 32, fat: 18, cholesterol: 45, sodium: 450, fiber: 2 },
    tags: ['tacos', 'seafood', 'mexican'],
    cuisine: 'Mexican'
  },
  {
    id: '37',
    name: 'Chicken Parmesan',
    description: 'Breaded chicken with marinara and mozzarella',
    ingredients: ['chicken breast', 'breadcrumbs', 'eggs', 'marinara sauce', 'mozzarella cheese', 'pasta', 'parmesan'],
    instructions: [
      'Cook pasta according to package directions',
      'Dip chicken in eggs, then breadcrumbs',
      'Pan-fry chicken until golden',
      'Top with marinara and mozzarella',
      'Bake 15 minutes at 375°F',
      'Serve over pasta with parmesan'
    ],
    prepTime: 20,
    cookTime: 35,
    servings: 4,
    nutrition: { calories: 580, protein: 42, carbs: 48, fat: 24, cholesterol: 125, sodium: 850, fiber: 3 },
    tags: ['chicken', 'italian', 'comfort'],
    cuisine: 'Italian'
  },
  {
    id: '38',
    name: 'Beef Bulgogi',
    description: 'Korean marinated beef with rice',
    ingredients: ['beef', 'soy sauce', 'rice', 'sugar', 'garlic', 'ginger', 'sesame oil', 'green onions'],
    instructions: [
      'Cook rice according to package directions',
      'Marinate beef in soy sauce, sugar, garlic, and ginger',
      'Cook beef in sesame oil until done',
      'Serve over rice with green onions'
    ],
    prepTime: 20,
    cookTime: 15,
    servings: 3,
    nutrition: { calories: 450, protein: 32, carbs: 42, fat: 16, cholesterol: 75, sodium: 1100, fiber: 1 },
    tags: ['beef', 'korean', 'marinated'],
    cuisine: 'Korean'
  },
  {
    id: '39',
    name: 'Chicken Shawarma',
    description: 'Middle Eastern spiced chicken wrap',
    ingredients: ['chicken breast', 'pita bread', 'yogurt', 'lemon', 'garlic', 'cumin', 'paprika', 'tomatoes'],
    instructions: [
      'Marinate chicken in yogurt, lemon, garlic, cumin, and paprika',
      'Cook chicken until done, slice',
      'Warm pita bread',
      'Assemble wrap with chicken, tomatoes, and yogurt sauce'
    ],
    prepTime: 20,
    cookTime: 20,
    servings: 3,
    nutrition: { calories: 420, protein: 35, carbs: 38, fat: 14, cholesterol: 85, sodium: 550, fiber: 2 },
    tags: ['chicken', 'middle eastern', 'wrap'],
    cuisine: 'Middle Eastern'
  },
  {
    id: '40',
    name: 'Pork Chops with Apples',
    description: 'Pan-seared pork with caramelized apples',
    ingredients: ['pork chops', 'apples', 'butter', 'onions', 'thyme', 'salt', 'pepper'],
    instructions: [
      'Season pork chops with salt and pepper',
      'Pan-sear pork chops until done, set aside',
      'Sauté apples and onions in butter',
      'Add thyme, cook until apples are tender',
      'Serve pork with apple mixture'
    ],
    prepTime: 10,
    cookTime: 25,
    servings: 2,
    nutrition: { calories: 480, protein: 38, carbs: 22, fat: 26, cholesterol: 95, sodium: 500, fiber: 3 },
    tags: ['pork', 'comfort', 'sweet'],
    cuisine: 'American'
  },
  {
    id: '41',
    name: 'Vegetable Lasagna',
    description: 'Layered pasta with vegetables and cheese',
    ingredients: ['lasagna noodles', 'zucchini', 'spinach', 'tomatoes', 'ricotta cheese', 'mozzarella', 'marinara sauce'],
    instructions: [
      'Cook lasagna noodles according to package',
      'Sauté zucchini and spinach',
      'Layer noodles, vegetables, ricotta, and marinara',
      'Top with mozzarella, bake 45 minutes at 375°F'
    ],
    prepTime: 30,
    cookTime: 60,
    servings: 6,
    nutrition: { calories: 380, protein: 18, carbs: 42, fat: 16, cholesterol: 35, sodium: 650, fiber: 4 },
    tags: ['pasta', 'vegetarian', 'comfort'],
    cuisine: 'Italian'
  },
  {
    id: '42',
    name: 'Chicken Satay',
    description: 'Thai grilled chicken skewers with peanut sauce',
    ingredients: ['chicken breast', 'peanut butter', 'soy sauce', 'lime', 'garlic', 'ginger', 'coconut milk'],
    instructions: [
      'Cut chicken into strips, thread on skewers',
      'Mix peanut butter, soy sauce, lime, garlic, ginger, and coconut milk for sauce',
      'Grill chicken until cooked through',
      'Serve with peanut sauce'
    ],
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    nutrition: { calories: 320, protein: 32, carbs: 12, fat: 16, cholesterol: 75, sodium: 800, fiber: 2 },
    tags: ['chicken', 'thai', 'grilled'],
    cuisine: 'Thai'
  },
  {
    id: '43',
    name: 'Beef Enchiladas',
    description: 'Mexican rolled tortillas with beef and cheese',
    ingredients: ['ground beef', 'tortillas', 'enchilada sauce', 'cheese', 'onions', 'garlic', 'cumin'],
    instructions: [
      'Brown ground beef with onions, garlic, and cumin',
      'Fill tortillas with beef and cheese, roll',
      'Place in baking dish, top with sauce and cheese',
      'Bake 25 minutes at 375°F'
    ],
    prepTime: 20,
    cookTime: 35,
    servings: 4,
    nutrition: { calories: 480, protein: 28, carbs: 38, fat: 24, cholesterol: 75, sodium: 850, fiber: 3 },
    tags: ['mexican', 'comfort', 'cheesy'],
    cuisine: 'Mexican'
  },
  {
    id: '44',
    name: 'Chicken Fried Rice',
    description: 'Classic Asian fried rice with chicken and vegetables',
    ingredients: ['rice', 'chicken breast', 'eggs', 'soy sauce', 'green onions', 'peas', 'carrots', 'garlic'],
    instructions: [
      'Cook rice and let cool',
      'Cook chicken until done, set aside',
      'Scramble eggs, set aside',
      'Stir-fry vegetables, add rice and chicken',
      'Add eggs, soy sauce, and green onions'
    ],
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    nutrition: { calories: 420, protein: 28, carbs: 48, fat: 12, cholesterol: 120, sodium: 1100, fiber: 2 },
    tags: ['rice', 'asian', 'stir-fry'],
    cuisine: 'Asian'
  },
  {
    id: '45',
    name: 'Lamb Gyros',
    description: 'Greek spiced lamb in pita with tzatziki',
    ingredients: ['lamb', 'pita bread', 'yogurt', 'cucumber', 'tomatoes', 'onions', 'oregano', 'lemon'],
    instructions: [
      'Season lamb with oregano, cook until done',
      'Mix yogurt, cucumber, and lemon for tzatziki',
      'Warm pita bread',
      'Assemble gyros with lamb, vegetables, and tzatziki'
    ],
    prepTime: 15,
    cookTime: 20,
    servings: 3,
    nutrition: { calories: 480, protein: 32, carbs: 38, fat: 22, cholesterol: 85, sodium: 550, fiber: 2 },
    tags: ['lamb', 'greek', 'wrap'],
    cuisine: 'Greek'
  },
  {
    id: '46',
    name: 'Chicken Noodle Soup',
    description: 'Comforting chicken soup with vegetables',
    ingredients: ['chicken breast', 'chicken broth', 'noodles', 'carrots', 'celery', 'onions', 'garlic', 'thyme'],
    instructions: [
      'Cook chicken in broth until done, shred',
      'Sauté vegetables until tender',
      'Add broth, bring to boil',
      'Add noodles, cook until tender',
      'Add chicken and thyme, season to taste'
    ],
    prepTime: 15,
    cookTime: 30,
    servings: 4,
    nutrition: { calories: 280, protein: 24, carbs: 32, fat: 6, cholesterol: 55, sodium: 1200, fiber: 2 },
    tags: ['soup', 'comfort', 'healthy'],
    cuisine: 'American'
  },
  {
    id: '47',
    name: 'Beef Tacos Al Pastor',
    description: 'Mexican-style marinated beef tacos',
    ingredients: ['beef', 'tortillas', 'pineapple', 'onions', 'cilantro', 'lime', 'chili powder', 'cumin'],
    instructions: [
      'Marinate beef in chili powder, cumin, and lime',
      'Cook beef until done',
      'Warm tortillas',
      'Assemble with beef, pineapple, onions, and cilantro'
    ],
    prepTime: 20,
    cookTime: 20,
    servings: 4,
    nutrition: { calories: 420, protein: 28, carbs: 35, fat: 18, cholesterol: 75, sodium: 450, fiber: 2 },
    tags: ['tacos', 'mexican', 'spicy'],
    cuisine: 'Mexican'
  },
  {
    id: '48',
    name: 'Chicken Korma',
    description: 'Mild Indian curry with cream and nuts',
    ingredients: ['chicken breast', 'onions', 'cream', 'almonds', 'curry powder', 'garlic', 'ginger', 'rice'],
    instructions: [
      'Cook rice according to package directions',
      'Cook chicken with onions, garlic, and ginger',
      'Add curry powder and ground almonds',
      'Add cream, simmer 15 minutes',
      'Serve over rice'
    ],
    prepTime: 15,
    cookTime: 30,
    servings: 4,
    nutrition: { calories: 480, protein: 32, carbs: 38, fat: 22, cholesterol: 85, sodium: 400, fiber: 2 },
    tags: ['curry', 'indian', 'mild'],
    cuisine: 'Indian'
  },
  {
    id: '49',
    name: 'Salmon Teriyaki Bowl',
    description: 'Japanese-style salmon with rice and vegetables',
    ingredients: ['salmon', 'rice', 'broccoli', 'carrots', 'soy sauce', 'sugar', 'ginger', 'sesame seeds'],
    instructions: [
      'Cook rice according to package directions',
      'Steam broccoli and carrots',
      'Mix soy sauce, sugar, and ginger for teriyaki',
      'Cook salmon, glaze with teriyaki',
      'Serve over rice with vegetables and sesame seeds'
    ],
    prepTime: 15,
    cookTime: 25,
    servings: 2,
    nutrition: { calories: 520, protein: 35, carbs: 48, fat: 20, cholesterol: 70, sodium: 1100, fiber: 3 },
    tags: ['salmon', 'japanese', 'healthy'],
    cuisine: 'Japanese'
  },
  {
    id: '50',
    name: 'Chicken Piccata',
    description: 'Italian lemon and caper chicken',
    ingredients: ['chicken breast', 'lemon', 'capers', 'butter', 'white wine', 'flour', 'pasta', 'parsley'],
    instructions: [
      'Cook pasta according to package directions',
      'Coat chicken in flour, pan-fry until golden',
      'Add wine, lemon, and capers',
      'Add butter, simmer until sauce thickens',
      'Serve over pasta with parsley'
    ],
    prepTime: 15,
    cookTime: 25,
    servings: 3,
    nutrition: { calories: 420, protein: 32, carbs: 38, fat: 16, cholesterol: 85, sodium: 550, fiber: 2 },
    tags: ['chicken', 'italian', 'lemony'],
    cuisine: 'Italian'
  },
  // Additional recipes from various cuisines
  // Indian recipes
  {
    id: '51',
    name: 'Butter Chicken',
    description: 'Creamy Indian curry with tender chicken',
    ingredients: ['chicken breast', 'butter', 'tomatoes', 'cream', 'garlic', 'ginger', 'garam masala', 'rice'],
    instructions: [
      'Marinate chicken in yogurt and spices',
      'Cook rice according to package directions',
      'Cook chicken until done, set aside',
      'Sauté garlic and ginger in butter',
      'Add tomatoes, garam masala, and cream',
      'Add chicken, simmer 15 minutes',
      'Serve over rice'
    ],
    prepTime: 20,
    cookTime: 35,
    servings: 4,
    nutrition: { calories: 480, protein: 32, carbs: 38, fat: 22, cholesterol: 95, sodium: 450, fiber: 2 },
    tags: ['curry', 'indian', 'creamy'],
    cuisine: 'Indian'
  },
  {
    id: '52',
    name: 'Chana Masala',
    description: 'Spiced chickpea curry',
    ingredients: ['chickpeas', 'tomatoes', 'onions', 'garlic', 'ginger', 'curry powder', 'cumin', 'rice'],
    instructions: [
      'Cook rice according to package directions',
      'Sauté onions, garlic, and ginger',
      'Add curry powder and cumin',
      'Add tomatoes and chickpeas, simmer 20 minutes',
      'Serve over rice'
    ],
    prepTime: 10,
    cookTime: 30,
    servings: 4,
    nutrition: { calories: 320, protein: 14, carbs: 52, fat: 8, cholesterol: 0, sodium: 400, fiber: 12 },
    tags: ['vegetarian', 'indian', 'spicy'],
    cuisine: 'Indian'
  },
  {
    id: '53',
    name: 'Lamb Vindaloo',
    description: 'Spicy Indian lamb curry',
    ingredients: ['lamb', 'potatoes', 'onions', 'garlic', 'vinegar', 'curry powder', 'chili powder', 'rice'],
    instructions: [
      'Marinate lamb in vinegar and spices',
      'Cook rice according to package directions',
      'Cook lamb until tender',
      'Add potatoes and onions, simmer 30 minutes',
      'Serve over rice'
    ],
    prepTime: 30,
    cookTime: 90,
    servings: 4,
    nutrition: { calories: 520, protein: 38, carbs: 42, fat: 22, cholesterol: 95, sodium: 500, fiber: 3 },
    tags: ['lamb', 'indian', 'spicy'],
    cuisine: 'Indian'
  },
  // Mexican recipes
  {
    id: '54',
    name: 'Chiles Rellenos',
    description: 'Stuffed poblano peppers with cheese',
    ingredients: ['poblano peppers', 'cheese', 'eggs', 'flour', 'tomatoes', 'onions', 'garlic', 'oil'],
    instructions: [
      'Roast peppers until skin blisters',
      'Stuff with cheese',
      'Dip in flour, then beaten eggs',
      'Fry until golden',
      'Serve with tomato sauce'
    ],
    prepTime: 30,
    cookTime: 25,
    servings: 4,
    nutrition: { calories: 380, protein: 18, carbs: 28, fat: 22, cholesterol: 120, sodium: 550, fiber: 4 },
    tags: ['vegetarian', 'mexican', 'spicy'],
    cuisine: 'Mexican'
  },
  {
    id: '55',
    name: 'Carnitas',
    description: 'Slow-cooked Mexican pork',
    ingredients: ['pork', 'oranges', 'onions', 'garlic', 'cumin', 'oregano', 'tortillas', 'cilantro'],
    instructions: [
      'Season pork with cumin and oregano',
      'Cook with oranges, onions, and garlic',
      'Slow cook until tender and crispy',
      'Shred and serve in tortillas with cilantro'
    ],
    prepTime: 15,
    cookTime: 180,
    servings: 6,
    nutrition: { calories: 420, protein: 32, carbs: 28, fat: 22, cholesterol: 85, sodium: 450, fiber: 2 },
    tags: ['pork', 'mexican', 'slow-cooked'],
    cuisine: 'Mexican'
  },
  {
    id: '56',
    name: 'Mole Poblano',
    description: 'Complex Mexican sauce with chicken',
    ingredients: ['chicken breast', 'chocolate', 'chili peppers', 'almonds', 'raisins', 'onions', 'garlic', 'cinnamon', 'rice'],
    instructions: [
      'Cook rice according to package directions',
      'Roast and blend chili peppers',
      'Cook chicken until done',
      'Make mole sauce with chocolate, almonds, and spices',
      'Simmer chicken in mole sauce',
      'Serve over rice'
    ],
    prepTime: 45,
    cookTime: 60,
    servings: 6,
    nutrition: { calories: 480, protein: 32, carbs: 38, fat: 24, cholesterol: 75, sodium: 500, fiber: 4 },
    tags: ['chicken', 'mexican', 'complex'],
    cuisine: 'Mexican'
  },
  // Asian recipes
  {
    id: '57',
    name: 'Kung Pao Chicken',
    description: 'Spicy Sichuan chicken with peanuts',
    ingredients: ['chicken breast', 'peanuts', 'bell peppers', 'soy sauce', 'rice vinegar', 'garlic', 'ginger', 'rice'],
    instructions: [
      'Cook rice according to package directions',
      'Cut chicken into cubes',
      'Stir-fry chicken until done',
      'Add peppers, peanuts, and sauce',
      'Serve over rice'
    ],
    prepTime: 15,
    cookTime: 15,
    servings: 3,
    nutrition: { calories: 420, protein: 32, carbs: 38, fat: 16, cholesterol: 75, sodium: 1100, fiber: 3 },
    tags: ['chicken', 'asian', 'spicy'],
    cuisine: 'Asian'
  },
  {
    id: '58',
    name: 'Beef and Broccoli',
    description: 'Classic Chinese stir-fry',
    ingredients: ['beef', 'broccoli', 'soy sauce', 'garlic', 'ginger', 'cornstarch', 'rice', 'sesame oil'],
    instructions: [
      'Cook rice according to package directions',
      'Slice beef, marinate in soy sauce and cornstarch',
      'Stir-fry beef until done',
      'Add broccoli, garlic, and ginger',
      'Add sauce, serve over rice'
    ],
    prepTime: 15,
    cookTime: 20,
    servings: 3,
    nutrition: { calories: 450, protein: 35, carbs: 38, fat: 18, cholesterol: 75, sodium: 1200, fiber: 3 },
    tags: ['beef', 'asian', 'stir-fry'],
    cuisine: 'Asian'
  },
  {
    id: '59',
    name: 'Mapo Tofu',
    description: 'Spicy Sichuan tofu dish',
    ingredients: ['tofu', 'ground pork', 'soy sauce', 'chili bean paste', 'garlic', 'ginger', 'green onions', 'rice'],
    instructions: [
      'Cook rice according to package directions',
      'Brown ground pork',
      'Add chili bean paste, garlic, and ginger',
      'Add tofu and soy sauce, simmer',
      'Serve over rice with green onions'
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 3,
    nutrition: { calories: 320, protein: 22, carbs: 28, fat: 14, cholesterol: 35, sodium: 1100, fiber: 2 },
    tags: ['tofu', 'asian', 'spicy'],
    cuisine: 'Asian'
  },
  // Italian recipes
  {
    id: '60',
    name: 'Osso Buco',
    description: 'Braised veal shanks with vegetables',
    ingredients: ['veal shanks', 'carrots', 'celery', 'onions', 'white wine', 'tomatoes', 'garlic', 'parsley', 'risotto'],
    instructions: [
      'Season and brown veal shanks',
      'Sauté vegetables',
      'Add wine, tomatoes, and stock',
      'Braise 2 hours until tender',
      'Serve with risotto and gremolata'
    ],
    prepTime: 20,
    cookTime: 150,
    servings: 4,
    nutrition: { calories: 520, protein: 42, carbs: 28, fat: 24, cholesterol: 125, sodium: 550, fiber: 3 },
    tags: ['veal', 'italian', 'braised'],
    cuisine: 'Italian'
  },
  {
    id: '61',
    name: 'Risotto alla Milanese',
    description: 'Creamy saffron risotto',
    ingredients: ['arborio rice', 'chicken broth', 'saffron', 'onions', 'white wine', 'parmesan cheese', 'butter'],
    instructions: [
      'Heat broth and saffron',
      'Sauté onions in butter',
      'Add rice, toast 2 minutes',
      'Add wine, then broth gradually',
      'Stir constantly until creamy',
      'Finish with parmesan and butter'
    ],
    prepTime: 10,
    cookTime: 30,
    servings: 4,
    nutrition: { calories: 380, protein: 12, carbs: 48, fat: 16, cholesterol: 40, sodium: 800, fiber: 2 },
    tags: ['rice', 'italian', 'creamy'],
    cuisine: 'Italian'
  },
  {
    id: '62',
    name: 'Eggplant Parmesan',
    description: 'Breaded eggplant with marinara and cheese',
    ingredients: ['eggplant', 'breadcrumbs', 'eggs', 'marinara sauce', 'mozzarella cheese', 'parmesan', 'basil'],
    instructions: [
      'Slice and salt eggplant',
      'Dip in eggs, then breadcrumbs',
      'Fry until golden',
      'Layer with sauce and cheese',
      'Bake 30 minutes at 375°F',
      'Top with basil'
    ],
    prepTime: 30,
    cookTime: 45,
    servings: 4,
    nutrition: { calories: 380, protein: 18, carbs: 32, fat: 22, cholesterol: 85, sodium: 850, fiber: 6 },
    tags: ['vegetarian', 'italian', 'comfort'],
    cuisine: 'Italian'
  },
  // Thai recipes
  {
    id: '63',
    name: 'Tom Yum Soup',
    description: 'Hot and sour Thai soup',
    ingredients: ['shrimp', 'lemongrass', 'lime leaves', 'galangal', 'chili peppers', 'mushrooms', 'lime juice', 'fish sauce'],
    instructions: [
      'Bring broth to boil with lemongrass, lime leaves, and galangal',
      'Add mushrooms and chili peppers',
      'Add shrimp, cook until done',
      'Season with lime juice and fish sauce'
    ],
    prepTime: 15,
    cookTime: 20,
    servings: 3,
    nutrition: { calories: 180, protein: 24, carbs: 8, fat: 6, cholesterol: 180, sodium: 1400, fiber: 1 },
    tags: ['soup', 'thai', 'spicy'],
    cuisine: 'Thai'
  },
  {
    id: '64',
    name: 'Green Curry',
    description: 'Thai green curry with chicken and vegetables',
    ingredients: ['chicken breast', 'green curry paste', 'coconut milk', 'eggplant', 'basil', 'fish sauce', 'rice'],
    instructions: [
      'Cook rice according to package directions',
      'Cook curry paste in coconut milk',
      'Add chicken and eggplant',
      'Simmer until cooked',
      'Season with fish sauce, top with basil',
      'Serve over rice'
    ],
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    nutrition: { calories: 420, protein: 28, carbs: 38, fat: 20, cholesterol: 70, sodium: 800, fiber: 3 },
    tags: ['curry', 'thai', 'spicy'],
    cuisine: 'Thai'
  },
  {
    id: '65',
    name: 'Pad See Ew',
    description: 'Thai wide noodles with soy sauce',
    ingredients: ['wide rice noodles', 'chicken breast', 'chinese broccoli', 'soy sauce', 'eggs', 'garlic', 'sugar'],
    instructions: [
      'Soak noodles in warm water',
      'Cut chicken into strips',
      'Stir-fry chicken and garlic',
      'Add noodles and vegetables',
      'Add eggs and sauce, toss together'
    ],
    prepTime: 15,
    cookTime: 15,
    servings: 3,
    nutrition: { calories: 480, protein: 28, carbs: 58, fat: 14, cholesterol: 120, sodium: 1200, fiber: 2 },
    tags: ['noodles', 'thai', 'stir-fry'],
    cuisine: 'Thai'
  },
  // Japanese recipes
  {
    id: '66',
    name: 'Tonkatsu',
    description: 'Japanese breaded pork cutlet',
    ingredients: ['pork chops', 'breadcrumbs', 'eggs', 'flour', 'cabbage', 'tonkatsu sauce', 'rice'],
    instructions: [
      'Cook rice according to package directions',
      'Pound pork chops thin',
      'Dip in flour, eggs, then breadcrumbs',
      'Fry until golden and cooked',
      'Serve with rice, cabbage, and sauce'
    ],
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    nutrition: { calories: 580, protein: 38, carbs: 48, fat: 28, cholesterol: 125, sodium: 650, fiber: 2 },
    tags: ['pork', 'japanese', 'fried'],
    cuisine: 'Japanese'
  },
  {
    id: '67',
    name: 'Chicken Katsu',
    description: 'Breaded chicken cutlet Japanese style',
    ingredients: ['chicken breast', 'breadcrumbs', 'eggs', 'flour', 'cabbage', 'katsu sauce', 'rice'],
    instructions: [
      'Cook rice according to package directions',
      'Pound chicken thin',
      'Dip in flour, eggs, then breadcrumbs',
      'Fry until golden',
      'Serve with rice, cabbage, and sauce'
    ],
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    nutrition: { calories: 520, protein: 35, carbs: 48, fat: 20, cholesterol: 125, sodium: 600, fiber: 2 },
    tags: ['chicken', 'japanese', 'fried'],
    cuisine: 'Japanese'
  },
  {
    id: '68',
    name: 'Miso Soup',
    description: 'Traditional Japanese soup',
    ingredients: ['miso paste', 'tofu', 'seaweed', 'green onions', 'dashi stock'],
    instructions: [
      'Heat dashi stock',
      'Add miso paste, whisk until dissolved',
      'Add tofu and seaweed',
      'Garnish with green onions'
    ],
    prepTime: 5,
    cookTime: 10,
    servings: 2,
    nutrition: { calories: 80, protein: 6, carbs: 8, fat: 2, cholesterol: 0, sodium: 1200, fiber: 1 },
    tags: ['soup', 'japanese', 'healthy'],
    cuisine: 'Japanese'
  },
  // French recipes
  {
    id: '69',
    name: 'Coq au Vin',
    description: 'French chicken braised in wine',
    ingredients: ['chicken', 'red wine', 'mushrooms', 'onions', 'bacon', 'carrots', 'garlic', 'thyme'],
    instructions: [
      'Brown chicken and set aside',
      'Cook bacon, then vegetables',
      'Add wine and chicken',
      'Braise 1 hour until tender',
      'Serve with crusty bread'
    ],
    prepTime: 20,
    cookTime: 90,
    servings: 4,
    nutrition: { calories: 480, protein: 38, carbs: 18, fat: 22, cholesterol: 95, sodium: 550, fiber: 2 },
    tags: ['chicken', 'french', 'braised'],
    cuisine: 'French'
  },
  {
    id: '70',
    name: 'Ratatouille',
    description: 'Provençal vegetable stew',
    ingredients: ['eggplant', 'zucchini', 'tomatoes', 'bell peppers', 'onions', 'garlic', 'herbs', 'olive oil'],
    instructions: [
      'Slice all vegetables',
      'Sauté onions and garlic',
      'Add vegetables in layers',
      'Simmer with herbs 30 minutes',
      'Serve warm or cold'
    ],
    prepTime: 20,
    cookTime: 40,
    servings: 4,
    nutrition: { calories: 180, protein: 4, carbs: 22, fat: 10, cholesterol: 0, sodium: 200, fiber: 6 },
    tags: ['vegetarian', 'french', 'healthy'],
    cuisine: 'French'
  },
  {
    id: '71',
    name: 'Bouillabaisse',
    description: 'Provençal fish stew',
    ingredients: ['white fish', 'shrimp', 'mussels', 'tomatoes', 'onions', 'garlic', 'saffron', 'white wine', 'fennel'],
    instructions: [
      'Sauté onions, garlic, and fennel',
      'Add tomatoes and wine',
      'Add fish stock and saffron',
      'Add fish and seafood',
      'Simmer until cooked',
      'Serve with crusty bread'
    ],
    prepTime: 30,
    cookTime: 40,
    servings: 4,
    nutrition: { calories: 320, protein: 35, carbs: 18, fat: 10, cholesterol: 120, sodium: 800, fiber: 2 },
    tags: ['seafood', 'french', 'stew'],
    cuisine: 'French'
  },
  // Greek recipes
  {
    id: '72',
    name: 'Moussaka',
    description: 'Layered eggplant and meat casserole',
    ingredients: ['eggplant', 'ground beef', 'tomatoes', 'onions', 'cheese', 'milk', 'butter', 'flour', 'cinnamon'],
    instructions: [
      'Slice and salt eggplant',
      'Brown ground beef with onions and cinnamon',
      'Layer eggplant and meat',
      'Make béchamel sauce',
      'Top with cheese, bake 45 minutes'
    ],
    prepTime: 30,
    cookTime: 90,
    servings: 6,
    nutrition: { calories: 420, protein: 24, carbs: 22, fat: 26, cholesterol: 75, sodium: 550, fiber: 4 },
    tags: ['casserole', 'greek', 'comfort'],
    cuisine: 'Greek'
  },
  {
    id: '73',
    name: 'Souvlaki',
    description: 'Greek grilled meat skewers',
    ingredients: ['pork', 'olive oil', 'lemon', 'oregano', 'garlic', 'pita bread', 'tomatoes', 'onions', 'tzatziki'],
    instructions: [
      'Marinate pork in olive oil, lemon, oregano, and garlic',
      'Thread on skewers',
      'Grill until cooked',
      'Serve in pita with vegetables and tzatziki'
    ],
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    nutrition: { calories: 420, protein: 32, carbs: 32, fat: 18, cholesterol: 75, sodium: 500, fiber: 2 },
    tags: ['pork', 'greek', 'grilled'],
    cuisine: 'Greek'
  },
  {
    id: '74',
    name: 'Spanakopita',
    description: 'Greek spinach and feta pie',
    ingredients: ['phyllo dough', 'spinach', 'feta cheese', 'onions', 'eggs', 'dill', 'butter'],
    instructions: [
      'Sauté onions and spinach',
      'Mix with feta, eggs, and dill',
      'Layer phyllo with butter',
      'Add filling, top with more phyllo',
      'Bake 45 minutes at 375°F'
    ],
    prepTime: 30,
    cookTime: 45,
    servings: 6,
    nutrition: { calories: 320, protein: 14, carbs: 28, fat: 18, cholesterol: 65, sodium: 650, fiber: 3 },
    tags: ['vegetarian', 'greek', 'pastry'],
    cuisine: 'Greek'
  },
  // American recipes
  {
    id: '75',
    name: 'BBQ Ribs',
    description: 'Slow-cooked barbecue ribs',
    ingredients: ['pork ribs', 'barbecue sauce', 'brown sugar', 'paprika', 'garlic powder', 'onion powder', 'salt', 'pepper'],
    instructions: [
      'Season ribs with spices',
      'Slow cook 3-4 hours',
      'Brush with barbecue sauce',
      'Grill or broil until glazed',
      'Serve with extra sauce'
    ],
    prepTime: 15,
    cookTime: 240,
    servings: 4,
    nutrition: { calories: 580, protein: 42, carbs: 28, fat: 32, cholesterol: 125, sodium: 850, fiber: 1 },
    tags: ['pork', 'american', 'bbq'],
    cuisine: 'American'
  },
  {
    id: '76',
    name: 'Mac and Cheese',
    description: 'Creamy baked macaroni and cheese',
    ingredients: ['macaroni', 'cheddar cheese', 'milk', 'butter', 'flour', 'breadcrumbs', 'paprika'],
    instructions: [
      'Cook macaroni according to package',
      'Make cheese sauce with butter, flour, milk, and cheese',
      'Mix with macaroni',
      'Top with breadcrumbs and paprika',
      'Bake 25 minutes at 375°F'
    ],
    prepTime: 15,
    cookTime: 40,
    servings: 6,
    nutrition: { calories: 480, protein: 22, carbs: 42, fat: 24, cholesterol: 65, sodium: 650, fiber: 2 },
    tags: ['pasta', 'american', 'comfort'],
    cuisine: 'American'
  },
  {
    id: '77',
    name: 'Chicken Pot Pie',
    description: 'Classic American comfort food',
    ingredients: ['chicken breast', 'pie crust', 'carrots', 'peas', 'potatoes', 'onions', 'chicken broth', 'cream'],
    instructions: [
      'Cook and shred chicken',
      'Sauté vegetables',
      'Make gravy with broth and cream',
      'Fill pie crust with filling',
      'Top with crust, bake 45 minutes'
    ],
    prepTime: 30,
    cookTime: 60,
    servings: 6,
    nutrition: { calories: 420, protein: 24, carbs: 32, fat: 22, cholesterol: 75, sodium: 650, fiber: 3 },
    tags: ['chicken', 'american', 'comfort'],
    cuisine: 'American'
  },
  // Mediterranean recipes
  {
    id: '78',
    name: 'Shakshuka',
    description: 'Middle Eastern eggs in tomato sauce',
    ingredients: ['eggs', 'tomatoes', 'bell peppers', 'onions', 'garlic', 'cumin', 'paprika', 'feta cheese'],
    instructions: [
      'Sauté onions, peppers, and garlic',
      'Add tomatoes and spices',
      'Simmer until thick',
      'Make wells, crack eggs into sauce',
      'Cook until eggs are set',
      'Top with feta'
    ],
    prepTime: 10,
    cookTime: 25,
    servings: 3,
    nutrition: { calories: 280, protein: 18, carbs: 18, fat: 16, cholesterol: 370, sodium: 550, fiber: 3 },
    tags: ['eggs', 'mediterranean', 'breakfast'],
    cuisine: 'Mediterranean'
  },
  {
    id: '79',
    name: 'Falafel',
    description: 'Crispy chickpea fritters',
    ingredients: ['chickpeas', 'onions', 'garlic', 'cilantro', 'cumin', 'coriander', 'flour', 'pita bread'],
    instructions: [
      'Soak and grind chickpeas',
      'Mix with onions, garlic, herbs, and spices',
      'Form into patties',
      'Fry until golden',
      'Serve in pita with vegetables'
    ],
    prepTime: 30,
    cookTime: 20,
    servings: 4,
    nutrition: { calories: 320, protein: 14, carbs: 38, fat: 12, cholesterol: 0, sodium: 450, fiber: 8 },
    tags: ['vegetarian', 'mediterranean', 'fried'],
    cuisine: 'Mediterranean'
  },
  {
    id: '80',
    name: 'Hummus',
    description: 'Creamy chickpea dip',
    ingredients: ['chickpeas', 'tahini', 'lemon juice', 'garlic', 'olive oil', 'cumin', 'pita bread'],
    instructions: [
      'Blend chickpeas until smooth',
      'Add tahini, lemon, and garlic',
      'Drizzle with olive oil',
      'Season with cumin',
      'Serve with pita bread'
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 4,
    nutrition: { calories: 220, protein: 8, carbs: 22, fat: 12, cholesterol: 0, sodium: 300, fiber: 6 },
    tags: ['vegetarian', 'mediterranean', 'dip'],
    cuisine: 'Mediterranean',
    mealType: 'snack'
  },
  // Breakfast Recipes
  {
    id: '81',
    name: 'Scrambled Eggs',
    description: 'Classic fluffy scrambled eggs',
    ingredients: ['eggs', 'butter', 'salt', 'pepper'],
    instructions: [
      'Crack eggs into bowl',
      'Whisk until combined',
      'Heat butter in pan',
      'Pour eggs and scramble',
      'Season with salt and pepper'
    ],
    prepTime: 2,
    cookTime: 5,
    servings: 2,
    nutrition: { calories: 180, protein: 12, carbs: 1, fat: 14, cholesterol: 372, sodium: 400, vitaminA: 540, vitaminB12: 0.9 },
    tags: ['breakfast', 'protein', 'quick'],
    isEasy: true,
    mealType: 'breakfast'
  },
  {
    id: '82',
    name: 'Avocado Toast',
    description: 'Simple and healthy avocado toast',
    ingredients: ['bread', 'avocado', 'salt', 'lemon juice'],
    instructions: [
      'Toast bread',
      'Mash avocado',
      'Spread on toast',
      'Add salt and lemon juice'
    ],
    prepTime: 5,
    cookTime: 3,
    servings: 1,
    nutrition: { calories: 280, protein: 6, carbs: 28, fat: 18, fiber: 10, vitaminC: 10, potassium: 485 },
    tags: ['breakfast', 'vegetarian', 'healthy'],
    isEasy: true,
    mealType: 'breakfast'
  },
  {
    id: '83',
    name: 'Oatmeal',
    description: 'Warm and comforting oatmeal',
    ingredients: ['oats', 'milk', 'honey', 'banana'],
    instructions: [
      'Cook oats in milk',
      'Stir until creamy',
      'Top with honey and banana'
    ],
    prepTime: 2,
    cookTime: 5,
    servings: 1,
    nutrition: { calories: 320, protein: 12, carbs: 55, fat: 8, fiber: 6, calcium: 300, iron: 2.1 },
    tags: ['breakfast', 'healthy', 'fiber'],
    isEasy: true,
    mealType: 'breakfast'
  },
  {
    id: '84',
    name: 'French Toast',
    description: 'Classic French toast with maple syrup',
    ingredients: ['bread', 'eggs', 'milk', 'cinnamon', 'butter', 'maple syrup'],
    instructions: [
      'Whisk eggs, milk, and cinnamon',
      'Dip bread in mixture',
      'Cook in buttered pan',
      'Serve with maple syrup'
    ],
    prepTime: 5,
    cookTime: 10,
    servings: 2,
    nutrition: { calories: 380, protein: 14, carbs: 42, fat: 16, cholesterol: 186, sodium: 450 },
    tags: ['breakfast', 'sweet'],
    mealType: 'breakfast'
  },
  {
    id: '85',
    name: 'Pancakes',
    description: 'Fluffy homemade pancakes',
    ingredients: ['flour', 'milk', 'eggs', 'baking powder', 'sugar', 'butter'],
    instructions: [
      'Mix dry ingredients',
      'Whisk wet ingredients',
      'Combine until smooth',
      'Cook on griddle',
      'Flip when bubbles form'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    nutrition: { calories: 220, protein: 6, carbs: 32, fat: 8, cholesterol: 47, sodium: 300 },
    tags: ['breakfast', 'sweet'],
    mealType: 'breakfast'
  },
  {
    id: '86',
    name: 'Breakfast Burrito',
    description: 'Hearty breakfast burrito with eggs and sausage',
    ingredients: ['tortilla', 'eggs', 'sausage', 'cheese', 'salsa'],
    instructions: [
      'Cook sausage and eggs',
      'Warm tortilla',
      'Add eggs, sausage, cheese',
      'Top with salsa',
      'Roll tightly'
    ],
    prepTime: 5,
    cookTime: 10,
    servings: 1,
    nutrition: { calories: 450, protein: 22, carbs: 32, fat: 24, cholesterol: 280, sodium: 850, calcium: 200 },
    tags: ['breakfast', 'protein', 'mexican'],
    mealType: 'breakfast',
    cuisine: 'Mexican'
  },
  {
    id: '87',
    name: 'Yogurt Parfait',
    description: 'Layered yogurt with granola and berries',
    ingredients: ['yogurt', 'granola', 'berries', 'honey'],
    instructions: [
      'Layer yogurt in glass',
      'Add granola',
      'Top with berries',
      'Drizzle with honey'
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    nutrition: { calories: 280, protein: 12, carbs: 45, fat: 8, fiber: 5, calcium: 300, vitaminC: 60 },
    tags: ['breakfast', 'healthy', 'quick'],
    isEasy: true,
    mealType: 'breakfast'
  },
  {
    id: '88',
    name: 'Breakfast Smoothie',
    description: 'Nutritious fruit and protein smoothie',
    ingredients: ['banana', 'berries', 'yogurt', 'honey', 'milk'],
    instructions: [
      'Add all ingredients to blender',
      'Blend until smooth',
      'Serve immediately'
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    nutrition: { calories: 250, protein: 10, carbs: 48, fat: 4, fiber: 6, vitaminC: 80, calcium: 250 },
    tags: ['breakfast', 'healthy', 'quick'],
    isEasy: true,
    mealType: 'breakfast'
  },
  {
    id: '89',
    name: 'Bagel with Cream Cheese',
    description: 'Classic bagel with cream cheese',
    ingredients: ['bagel', 'cream cheese', 'salt'],
    instructions: [
      'Toast bagel',
      'Spread cream cheese',
      'Add salt to taste'
    ],
    prepTime: 2,
    cookTime: 3,
    servings: 1,
    nutrition: { calories: 320, protein: 12, carbs: 48, fat: 10, cholesterol: 30, sodium: 500, calcium: 100 },
    tags: ['breakfast', 'quick', 'simple'],
    isEasy: true,
    mealType: 'breakfast'
  },
  {
    id: '90',
    name: 'Breakfast Sandwich',
    description: 'Egg and cheese breakfast sandwich',
    ingredients: ['english muffin', 'eggs', 'cheese', 'butter'],
    instructions: [
      'Toast english muffin',
      'Fry egg',
      'Add cheese',
      'Assemble sandwich'
    ],
    prepTime: 3,
    cookTime: 5,
    servings: 1,
    nutrition: { calories: 380, protein: 18, carbs: 28, fat: 22, cholesterol: 240, sodium: 600, calcium: 250 },
    tags: ['breakfast', 'quick'],
    isEasy: true,
    mealType: 'breakfast'
  },
  // Lunch Recipes
  {
    id: '91',
    name: 'Caesar Salad',
    description: 'Classic Caesar salad with croutons',
    ingredients: ['romaine lettuce', 'caesar dressing', 'parmesan cheese', 'croutons', 'lemon'],
    instructions: [
      'Wash and chop lettuce',
      'Toss with dressing',
      'Add parmesan and croutons',
      'Squeeze lemon over top'
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    nutrition: { calories: 280, protein: 8, carbs: 18, fat: 20, cholesterol: 15, sodium: 600, fiber: 4, vitaminA: 4500, vitaminC: 20 },
    tags: ['lunch', 'salad', 'vegetarian'],
    mealType: 'lunch'
  },
  {
    id: '92',
    name: 'Turkey Sandwich',
    description: 'Classic turkey sandwich',
    ingredients: ['bread', 'turkey', 'lettuce', 'tomato', 'mayo'],
    instructions: [
      'Spread mayo on bread',
      'Layer turkey',
      'Add lettuce and tomato',
      'Close sandwich'
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    nutrition: { calories: 320, protein: 22, carbs: 32, fat: 12, cholesterol: 45, sodium: 850, fiber: 3 },
    tags: ['lunch', 'protein', 'quick'],
    mealType: 'lunch'
  },
  {
    id: '93',
    name: 'Chicken Wrap',
    description: 'Grilled chicken wrap with vegetables',
    ingredients: ['tortilla', 'chicken', 'lettuce', 'tomato', 'ranch dressing'],
    instructions: [
      'Cook chicken',
      'Warm tortilla',
      'Add chicken and vegetables',
      'Drizzle with ranch',
      'Roll tightly'
    ],
    prepTime: 5,
    cookTime: 10,
    servings: 1,
    nutrition: { calories: 380, protein: 28, carbs: 30, fat: 16, cholesterol: 75, sodium: 750 },
    tags: ['lunch', 'protein'],
    mealType: 'lunch'
  },
  {
    id: '94',
    name: 'Quinoa Bowl',
    description: 'Healthy quinoa bowl with vegetables',
    ingredients: ['quinoa', 'chickpeas', 'cucumber', 'tomato', 'olive oil', 'lemon'],
    instructions: [
      'Cook quinoa',
      'Mix with chickpeas',
      'Add chopped vegetables',
      'Drizzle with olive oil and lemon'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    nutrition: { calories: 320, protein: 12, carbs: 48, fat: 10, fiber: 8, iron: 3.2, magnesium: 120 },
    tags: ['lunch', 'vegetarian', 'healthy'],
    mealType: 'lunch'
  },
  {
    id: '95',
    name: 'Tuna Salad',
    description: 'Classic tuna salad sandwich',
    ingredients: ['tuna', 'mayo', 'celery', 'onion', 'bread'],
    instructions: [
      'Drain tuna',
      'Mix with mayo',
      'Add celery and onion',
      'Serve on bread'
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    nutrition: { calories: 280, protein: 20, carbs: 24, fat: 12, cholesterol: 30, sodium: 600, vitaminB12: 2.5 },
    tags: ['lunch', 'protein', 'quick'],
    mealType: 'lunch'
  },
  {
    id: '96',
    name: 'Greek Salad',
    description: 'Fresh Greek salad with feta',
    ingredients: ['tomatoes', 'cucumber', 'red onion', 'feta cheese', 'olives', 'olive oil', 'oregano'],
    instructions: [
      'Chop vegetables',
      'Add feta and olives',
      'Drizzle with olive oil',
      'Season with oregano'
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    nutrition: { calories: 240, protein: 8, carbs: 12, fat: 18, cholesterol: 25, sodium: 500, vitaminC: 30, calcium: 200 },
    tags: ['lunch', 'vegetarian', 'mediterranean'],
    mealType: 'lunch',
    cuisine: 'Greek'
  },
  {
    id: '97',
    name: 'BLT Sandwich',
    description: 'Classic bacon, lettuce, and tomato sandwich',
    ingredients: ['bread', 'bacon', 'lettuce', 'tomato', 'mayo'],
    instructions: [
      'Cook bacon',
      'Toast bread',
      'Spread mayo',
      'Layer bacon, lettuce, tomato'
    ],
    prepTime: 5,
    cookTime: 10,
    servings: 1,
    nutrition: { calories: 420, protein: 16, carbs: 32, fat: 24, cholesterol: 40, sodium: 900 },
    tags: ['lunch', 'quick'],
    mealType: 'lunch'
  },
  {
    id: '98',
    name: 'Soup and Salad',
    description: 'Tomato soup with side salad',
    ingredients: ['tomato soup', 'lettuce', 'tomato', 'cucumber', 'dressing'],
    instructions: [
      'Heat soup',
      'Prepare salad',
      'Add dressing to salad',
      'Serve together'
    ],
    prepTime: 5,
    cookTime: 5,
    servings: 1,
    nutrition: { calories: 220, protein: 6, carbs: 28, fat: 10, sodium: 800, fiber: 4, vitaminC: 25 },
    tags: ['lunch', 'vegetarian', 'quick'],
    mealType: 'lunch'
  },
  {
    id: '99',
    name: 'Chicken Salad',
    description: 'Creamy chicken salad',
    ingredients: ['chicken', 'mayo', 'celery', 'grapes', 'almonds', 'bread'],
    instructions: [
      'Cook and shred chicken',
      'Mix with mayo',
      'Add celery, grapes, almonds',
      'Serve on bread'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    nutrition: { calories: 380, protein: 24, carbs: 28, fat: 18, cholesterol: 65, sodium: 650 },
    tags: ['lunch', 'protein'],
    mealType: 'lunch'
  },
  {
    id: '100',
    name: 'Veggie Wrap',
    description: 'Fresh vegetable wrap',
    ingredients: ['tortilla', 'hummus', 'lettuce', 'tomato', 'cucumber', 'carrots'],
    instructions: [
      'Spread hummus on tortilla',
      'Add vegetables',
      'Roll tightly',
      'Cut in half'
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    nutrition: { calories: 280, protein: 10, carbs: 38, fat: 10, fiber: 8, vitaminA: 5000, vitaminC: 35 },
    tags: ['lunch', 'vegetarian', 'healthy'],
    mealType: 'lunch'
  },
  // Snack Recipes
  {
    id: '101',
    name: 'Trail Mix',
    description: 'Healthy trail mix with nuts and dried fruit',
    ingredients: ['almonds', 'raisins', 'chocolate chips', 'pretzels'],
    instructions: [
      'Mix all ingredients',
      'Store in container',
      'Enjoy as snack'
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 4,
    nutrition: { calories: 180, protein: 5, carbs: 20, fat: 10, fiber: 3, magnesium: 80 },
    tags: ['snack', 'healthy', 'quick'],
    isEasy: true,
    mealType: 'snack'
  },
  {
    id: '102',
    name: 'Apple Slices with Peanut Butter',
    description: 'Simple and satisfying snack',
    ingredients: ['apple', 'peanut butter'],
    instructions: [
      'Slice apple',
      'Serve with peanut butter for dipping'
    ],
    prepTime: 3,
    cookTime: 0,
    servings: 1,
    nutrition: { calories: 220, protein: 6, carbs: 28, fat: 11, fiber: 5, vitaminC: 8 },
    tags: ['snack', 'healthy', 'quick'],
    isEasy: true,
    mealType: 'snack'
  },
  {
    id: '103',
    name: 'Cheese and Crackers',
    description: 'Classic cheese and crackers',
    ingredients: ['crackers', 'cheese', 'grapes'],
    instructions: [
      'Arrange crackers',
      'Add cheese slices',
      'Serve with grapes'
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 2,
    nutrition: { calories: 200, protein: 8, carbs: 20, fat: 10, cholesterol: 25, sodium: 300, calcium: 150 },
    tags: ['snack', 'quick'],
    isEasy: true,
    mealType: 'snack'
  },
  {
    id: '104',
    name: 'Yogurt with Berries',
    description: 'Simple yogurt snack',
    ingredients: ['yogurt', 'berries', 'honey'],
    instructions: [
      'Scoop yogurt',
      'Top with berries',
      'Drizzle with honey'
    ],
    prepTime: 3,
    cookTime: 0,
    servings: 1,
    nutrition: { calories: 150, protein: 8, carbs: 25, fat: 3, fiber: 2, calcium: 200, vitaminC: 40 },
    tags: ['snack', 'healthy', 'quick'],
    isEasy: true,
    mealType: 'snack'
  },
  {
    id: '105',
    name: 'Veggie Sticks with Dip',
    description: 'Fresh vegetables with ranch dip',
    ingredients: ['carrots', 'celery', 'cucumber', 'ranch dressing'],
    instructions: [
      'Cut vegetables into sticks',
      'Serve with ranch for dipping'
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 2,
    nutrition: { calories: 80, protein: 2, carbs: 8, fat: 5, fiber: 3, vitaminA: 10000, vitaminC: 15 },
    tags: ['snack', 'healthy', 'vegetarian'],
    isEasy: true,
    mealType: 'snack'
  },
  {
    id: '106',
    name: 'Granola Bar',
    description: 'Homemade granola bars',
    ingredients: ['oats', 'honey', 'peanut butter', 'chocolate chips'],
    instructions: [
      'Mix oats, honey, peanut butter',
      'Press into pan',
      'Top with chocolate chips',
      'Refrigerate until firm'
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 8,
    nutrition: { calories: 180, protein: 5, carbs: 24, fat: 8, fiber: 3, magnesium: 60 },
    tags: ['snack', 'healthy'],
    mealType: 'snack'
  },
  {
    id: '107',
    name: 'Popcorn',
    description: 'Simple air-popped popcorn',
    ingredients: ['popcorn kernels', 'butter', 'salt'],
    instructions: [
      'Pop kernels',
      'Melt butter',
      'Drizzle over popcorn',
      'Add salt'
    ],
    prepTime: 2,
    cookTime: 5,
    servings: 2,
    nutrition: { calories: 120, protein: 3, carbs: 18, fat: 5, fiber: 3 },
    tags: ['snack', 'quick'],
    isEasy: true,
    mealType: 'snack'
  },
  {
    id: '108',
    name: 'Smoothie Bowl',
    description: 'Thick smoothie bowl with toppings',
    ingredients: ['frozen berries', 'banana', 'yogurt', 'granola', 'honey'],
    instructions: [
      'Blend frozen fruit and yogurt',
      'Pour into bowl',
      'Top with granola',
      'Drizzle with honey'
    ],
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    nutrition: { calories: 280, protein: 10, carbs: 52, fat: 6, fiber: 6, vitaminC: 60, calcium: 200 },
    tags: ['snack', 'healthy'],
    mealType: 'snack'
  },
  {
    id: '109',
    name: 'Rice Cakes with Avocado',
    description: 'Light snack with avocado',
    ingredients: ['rice cakes', 'avocado', 'salt', 'pepper'],
    instructions: [
      'Mash avocado',
      'Spread on rice cakes',
      'Season with salt and pepper'
    ],
    prepTime: 3,
    cookTime: 0,
    servings: 2,
    nutrition: { calories: 140, protein: 3, carbs: 18, fat: 7, fiber: 5, potassium: 300 },
    tags: ['snack', 'healthy', 'quick'],
    isEasy: true,
    mealType: 'snack'
  },
  {
    id: '110',
    name: 'Energy Balls',
    description: 'No-bake energy balls',
    ingredients: ['dates', 'almonds', 'cocoa powder', 'coconut'],
    instructions: [
      'Blend dates and almonds',
      'Add cocoa powder',
      'Form into balls',
      'Roll in coconut'
    ],
    prepTime: 15,
    cookTime: 0,
    servings: 12,
    nutrition: { calories: 120, protein: 3, carbs: 16, fat: 6, fiber: 3, magnesium: 50 },
    tags: ['snack', 'healthy', 'vegetarian'],
    mealType: 'snack'
  }
];

// Generate meals based on available ingredients
export const generateMeals = (
  availableIngredients: string[],
  healthFilters: { lowCholesterol: boolean; lowSugar: boolean; lowCalories: boolean; lowCarbs: boolean },
  isPremium: boolean = false,
  ingredientCount: number | null = null,
  selectedMeat: string | null = null,
  selectedCountry: string | null = null,
  selectedMealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | null = null
): Meal[] => {
  const lowerAvailable = availableIngredients.map(ing => ing.toLowerCase());
  
  let matchingMeals = mealDatabase.filter(meal => {
    // Filter by ingredient count if specified
    // When ingredientCount is 5, show meals with 5 ingredients or less
    // Apply ingredient count even when country is selected (both filters should work together)
    if (ingredientCount !== null) {
      if (ingredientCount === 5 && meal.ingredients.length > 5) {
        return false;
      } else if (ingredientCount !== 5 && meal.ingredients.length !== ingredientCount) {
        return false;
      }
    }
    
    // Filter by meat if specified
    if (selectedMeat) {
      const hasMeat = meal.ingredients.some(ing => 
        ing.toLowerCase().includes(selectedMeat.toLowerCase()) || 
        selectedMeat.toLowerCase().includes(ing.toLowerCase())
      );
      if (!hasMeat) return false;
    }
    
    // Filter by country/cuisine if specified
    if (selectedCountry && meal.cuisine?.toLowerCase() !== selectedCountry.toLowerCase()) {
      return false;
    }
    
    // Filter by meal type if specified
    if (selectedMealType && meal.mealType !== selectedMealType) {
      return false;
    }
    
    // Check if meal uses available ingredients (at least 3 matching)
    const matchingCount = meal.ingredients.filter(ing => 
      lowerAvailable.some(avail => 
        ing.toLowerCase().includes(avail) || avail.includes(ing.toLowerCase())
      )
    ).length;
    
    if (matchingCount < 3 && !selectedMeat && !selectedCountry) {
      return false;
    }
    
    // Apply health filters
    if (healthFilters.lowCholesterol && (meal.nutrition.cholesterol || 0) > 100) {
      return false;
    }
    
    if (healthFilters.lowSugar && (meal.nutrition.sugar || 0) > 10) {
      return false;
    }
    
    if (healthFilters.lowCalories && meal.nutrition.calories > 300) {
      return false;
    }
    
    if (healthFilters.lowCarbs && meal.nutrition.carbs > 20) {
      return false;
    }
    
    return true;
  });
  
  // Shuffle for randomness
  matchingMeals.sort(() => Math.random() - 0.5);
  
  // Free users get 3 meals, premium users get 10 meals
  const freeUserLimit = 3;
  const premiumUserLimit = 10;
  const targetLimit = isPremium ? premiumUserLimit : freeUserLimit;
  
  // If we don't have enough meals, fall back to less strict filtering
  if (matchingMeals.length < targetLimit) {
    // If both meat and country are selected, prioritize country (ensure country matches)
    if (selectedMeat && selectedCountry) {
      // First try: country + meat (strict), ignore health filters
      let fallbackMeals = mealDatabase.filter(meal => {
        // Country filter is mandatory when both are selected
        if (meal.cuisine?.toLowerCase() !== selectedCountry.toLowerCase()) {
          return false;
        }
        // Meat filter
        const hasMeat = meal.ingredients.some(ing => 
          ing.toLowerCase().includes(selectedMeat.toLowerCase()) || 
          selectedMeat.toLowerCase().includes(ing.toLowerCase())
        );
        if (!hasMeat) return false;
        // Ingredient count ignored when country is selected
        return true;
      });
      
      // If still not enough, try country only (prioritize country over meat)
      if (fallbackMeals.length < targetLimit) {
        fallbackMeals = mealDatabase.filter(meal => {
          // Country filter is mandatory
          if (meal.cuisine?.toLowerCase() !== selectedCountry.toLowerCase()) {
            return false;
          }
          // Ingredient count ignored when country is selected
          return true;
        });
      }
      
      // If still not enough, just country filter
      if (fallbackMeals.length < targetLimit) {
        fallbackMeals = mealDatabase.filter(meal => 
          meal.cuisine?.toLowerCase() === selectedCountry.toLowerCase()
        );
      }
      
      if (fallbackMeals.length >= targetLimit) {
        fallbackMeals.sort(() => Math.random() - 0.5);
        return fallbackMeals.slice(0, targetLimit);
      }
    }
    
    // Try without ingredient matching requirement
    let fallbackMeals = mealDatabase.filter(meal => {
      // When ingredientCount is 5, show meals with 5 ingredients or less
      if (ingredientCount !== null && !selectedCountry) {
        if (ingredientCount === 5 && meal.ingredients.length > 5) {
          return false;
        } else if (ingredientCount !== 5 && meal.ingredients.length !== ingredientCount) {
          return false;
        }
      }
      if (selectedMeat) {
        const hasMeat = meal.ingredients.some(ing => 
          ing.toLowerCase().includes(selectedMeat.toLowerCase()) || 
          selectedMeat.toLowerCase().includes(ing.toLowerCase())
        );
        if (!hasMeat) return false;
      }
      if (selectedCountry && meal.cuisine?.toLowerCase() !== selectedCountry.toLowerCase()) {
        return false;
      }
      if (healthFilters.lowCholesterol && (meal.nutrition.cholesterol || 0) > 100) {
        return false;
      }
      if (healthFilters.lowSugar && (meal.nutrition.sugar || 0) > 10) {
        return false;
      }
      if (healthFilters.lowCalories && meal.nutrition.calories > 300) {
        return false;
      }
      if (healthFilters.lowCarbs && meal.nutrition.carbs > 20) {
        return false;
      }
      return true;
    });
    
    // If still not enough, try with only meat/country filters (ignore health filters)
    if (fallbackMeals.length < targetLimit && (selectedMeat || selectedCountry)) {
      fallbackMeals = mealDatabase.filter(meal => {
        // When ingredientCount is 5, show meals with 5 ingredients or less
        if (ingredientCount !== null && !selectedCountry) {
          if (ingredientCount === 5 && meal.ingredients.length > 5) {
            return false;
          } else if (ingredientCount !== 5 && meal.ingredients.length !== ingredientCount) {
            return false;
          }
        }
        if (selectedMeat) {
          const hasMeat = meal.ingredients.some(ing => 
            ing.toLowerCase().includes(selectedMeat.toLowerCase()) || 
            selectedMeat.toLowerCase().includes(ing.toLowerCase())
          );
          if (!hasMeat) return false;
        }
        if (selectedCountry && meal.cuisine?.toLowerCase() !== selectedCountry.toLowerCase()) {
          return false;
        }
        return true;
      });
    }
    
    // If still not enough, prioritize country if selected
    if (fallbackMeals.length < targetLimit && selectedCountry) {
      fallbackMeals = mealDatabase.filter(meal => 
        meal.cuisine?.toLowerCase() === selectedCountry.toLowerCase()
      );
    }
    
    // If still not enough, just use ingredient count filter if specified
    if (fallbackMeals.length < targetLimit && ingredientCount !== null) {
      // When ingredientCount is 5, show meals with 5 ingredients or less
      if (ingredientCount === 5) {
        fallbackMeals = mealDatabase.filter(meal => meal.ingredients.length <= 5);
      } else {
        fallbackMeals = mealDatabase.filter(meal => meal.ingredients.length === ingredientCount);
      }
    }
    
    // Last resort: return random meals from database
    if (fallbackMeals.length < targetLimit) {
      fallbackMeals = [...mealDatabase];
    }
    
    fallbackMeals.sort(() => Math.random() - 0.5);
    return fallbackMeals.slice(0, targetLimit);
  }
  
  return matchingMeals.slice(0, targetLimit);
};

// Generate random simple meals (5 ingredients or less)
export const generateRandomSimpleMeals = (
  _count: number = 3,
  healthFilters: { lowCholesterol: boolean; lowSugar: boolean; lowCalories: boolean; lowCarbs: boolean } = { 
    lowCholesterol: false, 
    lowSugar: false, 
    lowCalories: false, 
    lowCarbs: false 
  },
  isPremium: boolean = false
): Meal[] => {
  let simpleMeals = mealDatabase.filter(meal => meal.isEasy === true);
  
  // Apply health filters
  simpleMeals = simpleMeals.filter(meal => {
    if (healthFilters.lowCholesterol && (meal.nutrition.cholesterol || 0) > 100) {
      return false;
    }
    if (healthFilters.lowSugar && (meal.nutrition.sugar || 0) > 10) {
      return false;
    }
    if (healthFilters.lowCalories && meal.nutrition.calories > 300) {
      return false;
    }
    if (healthFilters.lowCarbs && meal.nutrition.carbs > 20) {
      return false;
    }
    return true;
  });
  
  // Shuffle and return
  const shuffled = [...simpleMeals].sort(() => Math.random() - 0.5);
  const limit = isPremium ? 10 : 3;
  
  // Ensure minimum of 3 meals (or 10 for premium)
  if (shuffled.length < limit) {
    // Fall back to all simple meals without health filters
    let fallbackMeals = mealDatabase.filter(meal => meal.isEasy === true);
    if (fallbackMeals.length < limit) {
      // Last resort: return any meals from database
      fallbackMeals = [...mealDatabase];
    }
    fallbackMeals.sort(() => Math.random() - 0.5);
    return fallbackMeals.slice(0, limit);
  }
  
  return shuffled.slice(0, limit);
};

// Generate random meals with specific meat
export const generateRandomMealWithMeat = (
  meat: string,
  healthFilters: { lowCholesterol: boolean; lowSugar: boolean; lowCalories: boolean; lowCarbs: boolean } = { 
    lowCholesterol: false, 
    lowSugar: false, 
    lowCalories: false, 
    lowCarbs: false 
  },
  isPremium: boolean = false
): Meal[] => {
  const meatLower = meat.toLowerCase();
  let meatMeals = mealDatabase.filter(meal => 
    meal.ingredients.some(ing => 
      ing.toLowerCase().includes(meatLower) || meatLower.includes(ing.toLowerCase())
    )
  );
  
  // Apply health filters
  meatMeals = meatMeals.filter(meal => {
    if (healthFilters.lowCholesterol && (meal.nutrition.cholesterol || 0) > 100) {
      return false;
    }
    if (healthFilters.lowSugar && (meal.nutrition.sugar || 0) > 10) {
      return false;
    }
    if (healthFilters.lowCalories && meal.nutrition.calories > 300) {
      return false;
    }
    if (healthFilters.lowCarbs && meal.nutrition.carbs > 20) {
      return false;
    }
    return true;
  });
  
  // Shuffle and return
  const shuffled = [...meatMeals].sort(() => Math.random() - 0.5);
  const limit = isPremium ? 10 : 3;
  
  // Ensure minimum of 3 meals (or 10 for premium)
  if (shuffled.length < limit) {
    // Fall back to all meals with this meat, ignoring health filters
    let fallbackMeals = mealDatabase.filter(meal => 
      meal.ingredients.some(ing => 
        ing.toLowerCase().includes(meatLower) || meatLower.includes(ing.toLowerCase())
      )
    );
    if (fallbackMeals.length < limit) {
      // Last resort: return any meals from database
      fallbackMeals = [...mealDatabase];
    }
    fallbackMeals.sort(() => Math.random() - 0.5);
    return fallbackMeals.slice(0, limit);
  }
  
  return shuffled.slice(0, limit);
};

// Generate random meals by country/cuisine
export const generateRandomMealByCountry = (
  country: string,
  healthFilters: { lowCholesterol: boolean; lowSugar: boolean; lowCalories: boolean; lowCarbs: boolean } = { 
    lowCholesterol: false, 
    lowSugar: false, 
    lowCalories: false, 
    lowCarbs: false 
  },
  isPremium: boolean = false
): Meal[] => {
  const countryLower = country.toLowerCase();
  let countryMeals = mealDatabase.filter(meal => 
    meal.cuisine?.toLowerCase() === countryLower
  );
  
  // Apply health filters
  countryMeals = countryMeals.filter(meal => {
    if (healthFilters.lowCholesterol && (meal.nutrition.cholesterol || 0) > 100) {
      return false;
    }
    if (healthFilters.lowSugar && (meal.nutrition.sugar || 0) > 10) {
      return false;
    }
    if (healthFilters.lowCalories && meal.nutrition.calories > 300) {
      return false;
    }
    if (healthFilters.lowCarbs && meal.nutrition.carbs > 20) {
      return false;
    }
    return true;
  });
  
  // Shuffle and return
  const shuffled = [...countryMeals].sort(() => Math.random() - 0.5);
  const limit = isPremium ? 10 : 3;
  
  // Ensure minimum of 3 meals (or 10 for premium)
  if (shuffled.length < limit) {
    // Fall back to all meals from this country, ignoring health filters
    let fallbackMeals = mealDatabase.filter(meal => 
      meal.cuisine?.toLowerCase() === countryLower
    );
    if (fallbackMeals.length < limit) {
      // Last resort: return any meals from database
      fallbackMeals = [...mealDatabase];
    }
    fallbackMeals.sort(() => Math.random() - 0.5);
    return fallbackMeals.slice(0, limit);
  }
  
  return shuffled.slice(0, limit);
};

// Generate meals based on filters only (no ingredient requirement)
export const generateMealsByFilters = (
  healthFilters: { lowCholesterol: boolean; lowSugar: boolean; lowCalories: boolean; lowCarbs: boolean },
  isPremium: boolean = false,
  ingredientCount: number | null = null,
  selectedMeat: string | null = null,
  selectedCountry: string | null = null,
  selectedMealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | null = null
): Meal[] => {
  let filteredMeals = mealDatabase.filter(meal => {
    // Filter by ingredient count if specified
    // When ingredientCount is 5, show meals with 5 ingredients or less
    // Apply ingredient count even when country is selected (both filters should work together)
    if (ingredientCount !== null) {
      if (ingredientCount === 5 && meal.ingredients.length > 5) {
        return false;
      } else if (ingredientCount !== 5 && meal.ingredients.length !== ingredientCount) {
        return false;
      }
    }
    
    // Filter by meat if specified
    if (selectedMeat) {
      const hasMeat = meal.ingredients.some(ing => 
        ing.toLowerCase().includes(selectedMeat.toLowerCase()) || 
        selectedMeat.toLowerCase().includes(ing.toLowerCase())
      );
      if (!hasMeat) return false;
    }
    
    // Filter by country/cuisine if specified
    if (selectedCountry && meal.cuisine?.toLowerCase() !== selectedCountry.toLowerCase()) {
      return false;
    }
    
    // Filter by meal type if specified
    if (selectedMealType && meal.mealType !== selectedMealType) {
      return false;
    }
    
    // Apply health filters
    if (healthFilters.lowCholesterol && (meal.nutrition.cholesterol || 0) > 100) {
      return false;
    }
    
    if (healthFilters.lowSugar && (meal.nutrition.sugar || 0) > 10) {
      return false;
    }
    
    if (healthFilters.lowCalories && meal.nutrition.calories > 300) {
      return false;
    }
    
    if (healthFilters.lowCarbs && meal.nutrition.carbs > 20) {
      return false;
    }
    
    return true;
  });
  
  // Shuffle for randomness
  filteredMeals.sort(() => Math.random() - 0.5);
  
  // Free users get 3 meals, premium users get 10 meals
  const freeUserLimit = 3;
  const premiumUserLimit = 10;
  const targetLimit = isPremium ? premiumUserLimit : freeUserLimit;
  
  // Ensure minimum of 3 meals (or 10 for premium)
  if (filteredMeals.length < targetLimit) {
    // If both meat and country are selected, prioritize country (ensure country matches)
    if (selectedMeat && selectedCountry) {
      // First try: country + meat (strict), ignore health filters
      let fallbackMeals = mealDatabase.filter(meal => {
        // Country filter is mandatory when both are selected
        if (meal.cuisine?.toLowerCase() !== selectedCountry.toLowerCase()) {
          return false;
        }
        // Meat filter
        const hasMeat = meal.ingredients.some(ing => 
          ing.toLowerCase().includes(selectedMeat.toLowerCase()) || 
          selectedMeat.toLowerCase().includes(ing.toLowerCase())
        );
        if (!hasMeat) return false;
        // Ingredient count ignored when country is selected
        return true;
      });
      
      // If still not enough, try country only (prioritize country over meat)
      if (fallbackMeals.length < targetLimit) {
        fallbackMeals = mealDatabase.filter(meal => {
          // Country filter is mandatory
          if (meal.cuisine?.toLowerCase() !== selectedCountry.toLowerCase()) {
            return false;
          }
          // Ingredient count ignored when country is selected
          return true;
        });
      }
      
      // If still not enough, just country filter
      if (fallbackMeals.length < targetLimit) {
        fallbackMeals = mealDatabase.filter(meal => 
          meal.cuisine?.toLowerCase() === selectedCountry.toLowerCase()
        );
      }
      
      if (fallbackMeals.length >= targetLimit) {
        fallbackMeals.sort(() => Math.random() - 0.5);
        return fallbackMeals.slice(0, targetLimit);
      }
    }
    
    // Try without health filters, but keep ingredient count and country filters
    let fallbackMeals = mealDatabase.filter(meal => {
      // When ingredientCount is 5, show meals with 5 ingredients or less
      if (ingredientCount !== null) {
        if (ingredientCount === 5 && meal.ingredients.length > 5) {
          return false;
        } else if (ingredientCount !== 5 && meal.ingredients.length !== ingredientCount) {
          return false;
        }
      }
      if (selectedMeat) {
        const hasMeat = meal.ingredients.some(ing => 
          ing.toLowerCase().includes(selectedMeat.toLowerCase()) || 
          selectedMeat.toLowerCase().includes(ing.toLowerCase())
        );
        if (!hasMeat) return false;
      }
      if (selectedCountry && meal.cuisine?.toLowerCase() !== selectedCountry.toLowerCase()) {
        return false;
      }
      return true;
    });
    
    // If still not enough and both ingredientCount (5) and country are selected, 
    // try country only (this means recipes from that country require more than 5 ingredients)
    if (fallbackMeals.length < targetLimit && selectedCountry && ingredientCount === 5) {
      const countryOnlyMeals = mealDatabase.filter(meal => 
        meal.cuisine?.toLowerCase() === selectedCountry.toLowerCase()
      );
      // If country-only has enough meals, it means we had to drop ingredient count
      if (countryOnlyMeals.length >= targetLimit) {
        fallbackMeals = countryOnlyMeals;
      }
    } else if (fallbackMeals.length < targetLimit && selectedCountry) {
      // If country is selected but not ingredient count, just use country
      fallbackMeals = mealDatabase.filter(meal => 
        meal.cuisine?.toLowerCase() === selectedCountry.toLowerCase()
      );
    }
    
    // If still not enough, try with only ingredient count filter
    if (fallbackMeals.length < targetLimit && ingredientCount !== null) {
      // When ingredientCount is 5, show meals with 5 ingredients or less
      if (ingredientCount === 5) {
        fallbackMeals = mealDatabase.filter(meal => meal.ingredients.length <= 5);
      } else {
        fallbackMeals = mealDatabase.filter(meal => meal.ingredients.length === ingredientCount);
      }
    }
    
    // Last resort: return random meals from database
    if (fallbackMeals.length < targetLimit) {
      fallbackMeals = [...mealDatabase];
    }
    
    fallbackMeals.sort(() => Math.random() - 0.5);
    return fallbackMeals.slice(0, targetLimit);
  }
  
  return filteredMeals.slice(0, targetLimit);
};
