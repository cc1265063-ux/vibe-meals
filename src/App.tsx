import { useState, useEffect } from 'react';
import { ChefHat, User, Crown, Lock, Calendar as CalendarIcon, Heart, Moon, Sun, Leaf } from 'lucide-react';
import { ClerkProvider, SignedIn, SignedOut, SignInButton, UserButton, useUser, useAuth } from '@clerk/clerk-react';
import IngredientInput from './components/IngredientInput';
import HealthFilters from './components/HealthFilters';
import MealList from './components/MealList';
import ShoppingList from './components/ShoppingList';
import MealCalendar from './components/MealCalendar';
import FavoriteMeals from './components/FavoriteMeals';
import SubscriptionStatus from './components/SubscriptionStatus';
import PremiumFeatures from './components/PremiumFeatures';
import { HealthFilter, Meal, SubscriptionStatus as SubStatus, MealPlanEntry, FavoriteMeal } from './types';
import { generateMeals, generateRandomSimpleMeals, generateRandomMealWithMeat, generateRandomMealByCountry, generateMealsByFilters } from './data/meals';
import MealFilters from './components/MealFilters';

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || 'pk_test_your_key_here';

function AppContent() {
  const { user } = useUser();
  const { getToken } = useAuth();
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [healthFilters, setHealthFilters] = useState<HealthFilter>({
    lowCholesterol: false,
    lowSugar: false,
    lowCalories: false,
    lowCarbs: false,
  });
  const [ingredientCount, setIngredientCount] = useState<number | null>(null);
  const [hasInteractedWithIngredientFilter, setHasInteractedWithIngredientFilter] = useState(false);
  const [selectedMeat, setSelectedMeat] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedMealType, setSelectedMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack' | null>(null);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [insufficientRecipesMessage, setInsufficientRecipesMessage] = useState<string | undefined>(undefined);
  const [shoppingList, setShoppingList] = useState<string[]>([]);
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [showCalendar, setShowCalendar] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [subscription, setSubscription] = useState<SubStatus>({
    isPremium: false,
  });
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showRefreshLimitModal, setShowRefreshLimitModal] = useState(false);
  const [showRandomMealsLimitModal, setShowRandomMealsLimitModal] = useState(false);
  const [showFilterLimitModal, setShowFilterLimitModal] = useState(false);
  const [isLoadingSubscription, setIsLoadingSubscription] = useState(false);
  const [mealPlan, setMealPlan] = useState<MealPlanEntry[]>([]);
  const [favoriteMeals, setFavoriteMeals] = useState<FavoriteMeal[]>([]);

  // Utility function to get current week identifier (YYYY-MM-DD format of Monday)
  const getCurrentWeek = (): string => {
    const now = new Date();
    // Get the start of the week (Monday)
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
    const monday = new Date(now);
    monday.setDate(diff);
    monday.setHours(0, 0, 0, 0);
    
    // Return as YYYY-MM-DD format (Monday of the week)
    return monday.toISOString().split('T')[0];
  };

  // Get refresh count for current week
  const getRefreshCount = (): number => {
    const currentWeek = getCurrentWeek();
    const stored = localStorage.getItem('refreshCount');
    if (!stored) return 0;
    
    try {
      const data = JSON.parse(stored);
      if (data.week === currentWeek) {
        return data.count || 0;
      }
      return 0; // New week, reset count
    } catch {
      return 0;
    }
  };

  // Increment refresh count for current week
  const incrementRefreshCount = (): void => {
    const currentWeek = getCurrentWeek();
    const count = getRefreshCount();
    localStorage.setItem('refreshCount', JSON.stringify({
      week: currentWeek,
      count: count + 1
    }));
  };

  // Get random meals count for current week
  const getRandomMealsCount = (): number => {
    const currentWeek = getCurrentWeek();
    const stored = localStorage.getItem('randomMealsCount');
    if (!stored) return 0;
    
    try {
      const data = JSON.parse(stored);
      if (data.week === currentWeek) {
        return data.count || 0;
      }
      return 0; // New week, reset count
    } catch {
      return 0;
    }
  };

  // Increment random meals count for current week
  const incrementRandomMealsCount = (): void => {
    const currentWeek = getCurrentWeek();
    const count = getRandomMealsCount();
    localStorage.setItem('randomMealsCount', JSON.stringify({
      week: currentWeek,
      count: count + 1
    }));
  };

  // Get filter clicks count for current week
  const getFilterClicksCount = (): number => {
    const currentWeek = getCurrentWeek();
    const stored = localStorage.getItem('filterClicksCount');
    if (!stored) return 0;
    
    try {
      const data = JSON.parse(stored);
      if (data.week === currentWeek) {
        return data.count || 0;
      }
      return 0; // New week, reset count
    } catch {
      return 0;
    }
  };

  // Increment filter clicks count for current week
  const incrementFilterClicksCount = (): void => {
    const currentWeek = getCurrentWeek();
    const count = getFilterClicksCount();
    localStorage.setItem('filterClicksCount', JSON.stringify({
      week: currentWeek,
      count: count + 1
    }));
  };

  // Check if user is in trial period (first 7 days)
  const isInTrialPeriod = (userId: string): boolean => {
    const trialStartKey = `trialStart_${userId}`;
    const trialStart = localStorage.getItem(trialStartKey);
    
    if (!trialStart) {
      // First time user, set trial start date
      const startDate = new Date().toISOString();
      localStorage.setItem(trialStartKey, startDate);
      return true;
    }
    
    try {
      const startDate = new Date(trialStart);
      const now = new Date();
      const daysDiff = Math.floor((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
      return daysDiff < 7;
    } catch {
      return false;
    }
  };

  // Get effective premium status (premium OR in trial)
  const getEffectivePremiumStatus = (): boolean => {
    if (subscription.isPremium) return true;
    if (user) {
      return isInTrialPeriod(user.id);
    }
    return false;
  };

  // Get trial days remaining
  const getTrialDaysRemaining = (userId: string): number => {
    const trialStartKey = `trialStart_${userId}`;
    const trialStart = localStorage.getItem(trialStartKey);
    
    if (!trialStart) {
      return 7; // New user, full trial
    }
    
    try {
      const startDate = new Date(trialStart);
      const now = new Date();
      const daysDiff = Math.floor((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
      const daysRemaining = 7 - daysDiff;
      return daysRemaining > 0 ? daysRemaining : 0;
    } catch {
      return 0;
    }
  };

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Load subscription status and check for Stripe success
  useEffect(() => {
    if (user) {
      // Check for Stripe checkout success or cancellation
      const urlParams = new URLSearchParams(window.location.search);
      const sessionId = urlParams.get('session_id');
      const success = urlParams.get('success');
      const canceled = urlParams.get('canceled');
      
      if (success === 'true' && sessionId) {
        // Success: Fetch updated subscription status
        fetchSubscriptionStatus(user.id);
        
        // Clean up URL
        window.history.replaceState({}, '', window.location.pathname);
      } else if (canceled === 'true') {
        // Cancellation: Clean up URL
        window.history.replaceState({}, '', window.location.pathname);
      } else {
        // Load from localStorage (for demo) or fetch from backend
        const savedSubscription = localStorage.getItem(`subscription_${user.id}`);
        if (savedSubscription) {
          try {
            const sub = JSON.parse(savedSubscription);
            setSubscription({
              ...sub,
              currentPeriodEnd: sub.currentPeriodEnd ? new Date(sub.currentPeriodEnd) : undefined,
            });
          } catch (e) {
            console.error('Error parsing subscription:', e);
          }
        } else {
          // Fetch from backend in production
          fetchSubscriptionStatus(user.id);
        }
      }

      // Load meal plan from localStorage
      const savedMealPlan = localStorage.getItem(`mealPlan_${user.id}`);
      if (savedMealPlan) {
        try {
          const plan = JSON.parse(savedMealPlan);
          setMealPlan(plan);
        } catch (e) {
          console.error('Error parsing meal plan:', e);
        }
      }

      // Load favorite meals from localStorage
      const savedFavorites = localStorage.getItem(`favorites_${user.id}`);
      if (savedFavorites) {
        try {
          const favorites = JSON.parse(savedFavorites);
          setFavoriteMeals(favorites);
        } catch (e) {
          console.error('Error parsing favorites:', e);
        }
      }
    }
  }, [user]);

  const fetchSubscriptionStatus = async (userId: string) => {
    try {
      // In production, fetch from your backend API
      // const token = await user?.getToken();
      // const response = await fetch(`/api/subscription-status?userId=${userId}`, {
      //   headers: { 'Authorization': `Bearer ${token}` }
      // });
      // const data = await response.json();
      // setSubscription(data);
      
      // For demo, check localStorage
      const saved = localStorage.getItem(`subscription_${userId}`);
      if (saved) {
        const sub = JSON.parse(saved);
        setSubscription({
          ...sub,
          currentPeriodEnd: sub.currentPeriodEnd ? new Date(sub.currentPeriodEnd) : undefined,
        });
      }
    } catch (error) {
      console.error('Error fetching subscription status:', error);
    }
  };

  useEffect(() => {
    // Generate meals if:
    // 1. User has at least 3 ingredients, OR
    // 2. User has selected a meat (bypasses ingredient requirement), OR
    // 3. User has selected a country (bypasses ingredient requirement), OR
    // 4. User has selected an ingredient count filter (including "Unlimited" which is null)
    const minIngredients = 3;
    // Check if user has interacted with filters (including clicking "Unlimited")
    const hasFilters = selectedMeat || selectedCountry || hasInteractedWithIngredientFilter;
    const shouldGenerate = ingredients.length >= minIngredients || hasFilters;
    
    const effectivePremium = getEffectivePremiumStatus();
    
    // Check if this is a filter change (not just initial ingredient-based generation)
    // Only count when user actively changes filters (meat, country, meal type, or ingredient count)
    const isFilterChange = (selectedMeat !== null || selectedCountry !== null || selectedMealType !== null || hasInteractedWithIngredientFilter) && 
                          (selectedMeat || selectedCountry || selectedMealType || ingredientCount !== null);
    
    // Check filter click limit for free users (not in trial) when filters are changed
    if (isFilterChange && !effectivePremium && user) {
      const filterClicks = getFilterClicksCount();
      if (filterClicks >= 2) {
        setShowFilterLimitModal(true);
        return; // Don't generate meals if limit reached
      }
      // Increment filter clicks count only when limit not reached
      incrementFilterClicksCount();
    }
    
    if (shouldGenerate) {
      // If filters are selected but no ingredients, generate based on filters only
      if (hasFilters && ingredients.length < minIngredients) {
        const generatedMeals = generateMealsByFilters(
          healthFilters,
          effectivePremium,
          ingredientCount,
          selectedMeat,
          selectedCountry,
          selectedMealType
        );
        setMeals(generatedMeals);
        
        // Check if we need to show a message about insufficient recipes
        // Show message if any meals have more than 5 ingredients when country is selected
        if (selectedCountry && generatedMeals.length > 0) {
          const hasMoreThan5 = generatedMeals.some(meal => meal.ingredients.length > 5);
          if (hasMoreThan5) {
            setInsufficientRecipesMessage(
              `Recipes from other countries may require more than 5 ingredients.`
            );
          } else {
            setInsufficientRecipesMessage(undefined);
          }
        } else {
          setInsufficientRecipesMessage(undefined);
        }
      } else {
        // Use regular meal generation with ingredients
        const generatedMeals = generateMeals(
          selectedMeat ? [selectedMeat, ...ingredients] : ingredients, // Include selected meat in ingredients list
          healthFilters, 
          effectivePremium,
          ingredientCount,
          selectedMeat,
          selectedCountry,
          selectedMealType
        );
        setMeals(generatedMeals);
        
        // Check if we need to show a message about insufficient recipes
        // Show message if any meals have more than 5 ingredients when country is selected
        if (selectedCountry && generatedMeals.length > 0) {
          const hasMoreThan5 = generatedMeals.some(meal => meal.ingredients.length > 5);
          if (hasMoreThan5) {
            setInsufficientRecipesMessage(
              `Recipes from other countries may require more than 5 ingredients.`
            );
          } else {
            setInsufficientRecipesMessage(undefined);
          }
        } else {
          setInsufficientRecipesMessage(undefined);
        }
      }
    } else {
      setMeals([]);
      setInsufficientRecipesMessage(undefined);
    }
  }, [ingredients, healthFilters, subscription.isPremium, ingredientCount, selectedMeat, selectedCountry, selectedMealType, hasInteractedWithIngredientFilter, user]);

  // Function to refresh meals with current criteria
  const handleRefreshMeals = () => {
    const effectivePremium = getEffectivePremiumStatus();
    // Check refresh limit for free users (not in trial)
    if (!effectivePremium) {
      const refreshCount = getRefreshCount();
      if (refreshCount >= 2) {
        setShowRefreshLimitModal(true);
        return;
      }
    }

    const minIngredients = 3;
    const hasFilters = selectedMeat || selectedCountry || hasInteractedWithIngredientFilter;
    const shouldGenerate = ingredients.length >= minIngredients || hasFilters;
    
    if (shouldGenerate) {
      // Increment refresh count for free users (not in trial)
      if (!effectivePremium) {
        incrementRefreshCount();
      }

      if (hasFilters && ingredients.length < minIngredients) {
        const generatedMeals = generateMealsByFilters(
          healthFilters,
          subscription.isPremium,
          ingredientCount,
          selectedMeat,
          selectedCountry
        );
        setMeals(generatedMeals);
        
        // Check for insufficient recipes message
        if (ingredientCount === 5 && selectedCountry && generatedMeals.length > 0) {
          const hasMoreThan5 = generatedMeals.some(meal => meal.ingredients.length > 5);
          if (hasMoreThan5) {
            setInsufficientRecipesMessage(
              `Recipes from other countries may require more than 5 ingredients.`
            );
          } else {
            setInsufficientRecipesMessage(undefined);
          }
        } else {
          setInsufficientRecipesMessage(undefined);
        }
      } else {
        const generatedMeals = generateMeals(
          selectedMeat ? [selectedMeat, ...ingredients] : ingredients,
          healthFilters, 
          getEffectivePremiumStatus(),
          ingredientCount,
          selectedMeat,
          selectedCountry
        );
        setMeals(generatedMeals);
        
        // Check for insufficient recipes message
        if (ingredientCount === 5 && selectedCountry && generatedMeals.length > 0) {
          const hasMoreThan5 = generatedMeals.some(meal => meal.ingredients.length > 5);
          if (hasMoreThan5) {
            setInsufficientRecipesMessage(
              `Recipes from other countries may require more than 5 ingredients.`
            );
          } else {
            setInsufficientRecipesMessage(undefined);
          }
        } else {
          setInsufficientRecipesMessage(undefined);
        }
      }
    }
  };

  const handleAddIngredient = (ingredient: string) => {
    setIngredients([...ingredients, ingredient.toLowerCase()]);
  };

  const handleRemoveIngredient = (ingredient: string) => {
    setIngredients(ingredients.filter(ing => ing !== ingredient));
  };

  const handleAddToShoppingList = (newItems: string[]) => {
    const uniqueItems = [...new Set([...shoppingList, ...newItems])];
    setShoppingList(uniqueItems);
  };

  const handleRemoveFromShoppingList = (item: string) => {
    setShoppingList(shoppingList.filter(i => i !== item));
    setCheckedItems(prev => {
      const next = new Set(prev);
      next.delete(item);
      return next;
    });
  };

  const handleToggleShoppingItem = (item: string) => {
    setCheckedItems(prev => {
      const next = new Set(prev);
      if (next.has(item)) {
        next.delete(item);
      } else {
        next.add(item);
      }
      return next;
    });
  };

  const handleSubscribe = async (billingCycle: 'monthly' | 'yearly' = 'monthly') => {
    if (!user) {
      alert('Please sign in to subscribe');
      return;
    }

    setIsLoadingSubscription(true);
    
    try {
      // Determine price ID based on billing cycle
      const priceId = billingCycle === 'yearly' 
        ? (import.meta.env.VITE_STRIPE_PRICE_ID_YEARLY || 'price_premium_yearly')
        : (import.meta.env.VITE_STRIPE_PRICE_ID || 'price_1SbVRfB3jiESnUqLwMHywHAu');
      
      // Store billing cycle in localStorage to check on success page
      localStorage.setItem(`pendingBillingCycle_${user.id}`, billingCycle);
      
      // Call Netlify function to create Stripe Checkout session
      const response = await fetch('/.netlify/functions/create-checkout-session', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          userId: user.id,
          priceId: priceId,
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to create checkout session' }));
        throw new Error(errorData.error || 'Failed to create checkout session');
      }

      const data = await response.json();
      
      if (data.url) {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (error) {
      console.error('Error creating checkout session:', error);
      alert(`Failed to start checkout: ${error instanceof Error ? error.message : 'Please try again.'}`);
      setIsLoadingSubscription(false);
    }
  };

  const handleManageSubscription = async () => {
    if (!user) return;
    
    try {
      const token = await getToken();
      const response = await fetch('/api/create-portal-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId: user.id,
        }),
      });

      if (response.ok) {
        const { url } = await response.json();
        window.location.href = url;
      } else {
        throw new Error('Failed to create portal session');
      }
    } catch (error) {
      console.error('Error creating portal session:', error);
      alert('In production, this would redirect to Stripe Customer Portal to manage your subscription. Cancel anytime from your account settings.');
    }
  };

  const handleGenerateRandomMeals = () => {
    const effectivePremium = getEffectivePremiumStatus();
    // Check random meals limit for free users (not in trial)
    if (!effectivePremium) {
      const randomMealsCount = getRandomMealsCount();
      if (randomMealsCount >= 2) {
        setShowRandomMealsLimitModal(true);
        return;
      }
    }

    // Increment random meals count for free users (not in trial)
    if (!effectivePremium) {
      incrementRandomMealsCount();
    }

    const randomMeals = generateRandomSimpleMeals(10, healthFilters, getEffectivePremiumStatus());
    setMeals(randomMeals);
  };

  const handleGenerateMealWithMeat = (meat: string) => {
    // Generate meals immediately when meat is selected, no ingredient requirement
    const meatMeals = generateRandomMealWithMeat(meat, healthFilters, getEffectivePremiumStatus());
    setMeals(meatMeals);
    // Add the meat to ingredients if not already there (for display purposes)
    if (!ingredients.some(ing => ing.toLowerCase().includes(meat.toLowerCase()))) {
      setIngredients([...ingredients, meat]);
    }
  };

  const handleGenerateMealByCountry = (country: string) => {
    // Generate meals immediately when country is selected, no ingredient requirement
    const countryMeals = generateRandomMealByCountry(country, healthFilters, getEffectivePremiumStatus());
    setMeals(countryMeals);
  };

  const handleVoiceCommand = (command: string) => {
    if (command === 'generate-meal') {
      handleGenerateRandomMeals();
    }
  };

  const handleAddMealToPlan = (entry: MealPlanEntry) => {
    const updatedPlan = mealPlan.filter(
      (e: MealPlanEntry) => !(e.date === entry.date && e.mealType === entry.mealType)
    );
    updatedPlan.push(entry);
    setMealPlan(updatedPlan);
    if (user) {
      localStorage.setItem(`mealPlan_${user.id}`, JSON.stringify(updatedPlan));
    }
  };

  const handleRemoveMealFromPlan = (date: string, mealType: string) => {
    const updatedPlan = mealPlan.filter(
      (e: MealPlanEntry) => !(e.date === date && e.mealType === mealType)
    );
    setMealPlan(updatedPlan);
    if (user) {
      localStorage.setItem(`mealPlan_${user.id}`, JSON.stringify(updatedPlan));
    }
  };

  const handleToggleFavorite = (meal: Meal) => {
    const isFavorite = favoriteMeals.some((fav: FavoriteMeal) => fav.mealId === meal.id);
    
    if (isFavorite) {
      // Remove from favorites
      const updatedFavorites = favoriteMeals.filter((fav: FavoriteMeal) => fav.mealId !== meal.id);
      setFavoriteMeals(updatedFavorites);
      if (user) {
        localStorage.setItem(`favorites_${user.id}`, JSON.stringify(updatedFavorites));
      }
    } else {
      // Add to favorites
      const newFavorite: FavoriteMeal = {
        mealId: meal.id,
        meal: meal,
        addedAt: new Date().toISOString(),
      };
      const updatedFavorites = [...favoriteMeals, newFavorite];
      setFavoriteMeals(updatedFavorites);
      if (user) {
        localStorage.setItem(`favorites_${user.id}`, JSON.stringify(updatedFavorites));
      }
    }
  };

  const handleRemoveFavorite = (mealId: string) => {
    const updatedFavorites = favoriteMeals.filter((fav: FavoriteMeal) => fav.mealId !== mealId);
    setFavoriteMeals(updatedFavorites);
    if (user) {
      localStorage.setItem(`favorites_${user.id}`, JSON.stringify(updatedFavorites));
    }
  };

  const favoriteMealIds = new Set<string>(favoriteMeals.map((fav: FavoriteMeal) => fav.mealId));

  // Check for success/cancel pages
  const urlParams = new URLSearchParams(window.location.search);
  const success = urlParams.get('success');
  const canceled = urlParams.get('canceled');
  const sessionId = urlParams.get('session_id');

  // Show success page
  if (success === 'true' && sessionId) {
    // Check if yearly plan was selected
    const pendingBillingCycle = user ? localStorage.getItem(`pendingBillingCycle_${user.id}`) : null;
    const isYearly = pendingBillingCycle === 'yearly';
    
    // Clean up the pending billing cycle
    if (user) {
      localStorage.removeItem(`pendingBillingCycle_${user.id}`);
    }
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
              <Crown className="text-green-600 dark:text-green-400" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Welcome to Premium!</h1>
            {isYearly && (
              <div className="mb-3 inline-block bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 px-3 py-1 rounded-full text-sm font-semibold">
                Yearly plan active
              </div>
            )}
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Your subscription is now active. Enjoy all premium features!
            </p>
            <button
              onClick={() => {
                window.history.replaceState({}, '', '/');
                window.location.reload();
              }}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Continue to App
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show cancel page
  if (canceled === 'true') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 dark:bg-yellow-900/30 rounded-full mb-4">
              <Lock className="text-yellow-600 dark:text-yellow-400" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Checkout Canceled</h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Your checkout was canceled. No charges were made. You can try again anytime.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => {
                  window.history.replaceState({}, '', '/');
                  window.location.reload();
                }}
                className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
              >
                Go Back
              </button>
              <button
                onClick={() => {
                  window.history.replaceState({}, '', '/');
                  setShowPremiumModal(true);
                }}
                className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-colors font-medium"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3">
                <ChefHat className="text-primary-600 dark:text-primary-400" size={32} />
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Meal Planner</h1>
              </div>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Scan your ingredients and discover delicious meals tailored to your preferences
              </p>
              <div className="mt-2 flex items-center gap-2 text-sm">
                <Leaf className="text-green-600 dark:text-green-400" size={16} />
                <span className="text-green-700 dark:text-green-400 font-medium">
                  1% of all sales go to environmental causes
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? (
                  <Sun className="text-yellow-500" size={20} />
                ) : (
                  <Moon className="text-gray-600 dark:text-gray-300" size={20} />
                )}
              </button>
              <SignedIn>
                <div className="flex items-center gap-2">
                  {!subscription.isPremium && (
                    <button
                      onClick={() => setShowPremiumModal(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-colors font-medium text-sm shadow-md hover:shadow-lg"
                    >
                      <Crown size={16} />
                      <span>Go Premium</span>
                    </button>
                  )}
                  {user && (
                    <span className="text-sm text-gray-600 dark:text-gray-300 hidden sm:block">
                      {user.firstName || user.emailAddresses[0]?.emailAddress}
                    </span>
                  )}
                  <UserButton afterSignOutUrl="/" />
                </div>
              </SignedIn>
              <SignedOut>
                <SignInButton mode="modal">
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 dark:bg-primary-500 text-white rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors font-medium">
                    <User size={18} />
                    Sign In
                  </button>
                </SignInButton>
              </SignedOut>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Trial Days Remaining Banner */}
        {user && !subscription.isPremium && isInTrialPeriod(user.id) && (
          <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-2 border-blue-300 dark:border-blue-700 rounded-lg p-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <Crown className="text-blue-600 dark:text-blue-400" size={24} />
                <div>
                  <p className="font-semibold text-gray-800 dark:text-white">
                    Free Premium Trial: {getTrialDaysRemaining(user.id)} {getTrialDaysRemaining(user.id) === 1 ? 'day' : 'days'} remaining
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Enjoy full premium features during your trial period
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowPremiumModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-colors font-medium text-sm shadow-md hover:shadow-lg"
              >
                <Crown size={16} />
                <span>Go Premium</span>
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column - Ingredients & Filters */}
          <div className="lg:col-span-1 space-y-6">
            <SignedIn>
              <SubscriptionStatus
                subscription={subscription}
                onManageSubscription={handleManageSubscription}
              />
            </SignedIn>
            <IngredientInput
              ingredients={ingredients}
              onAddIngredient={handleAddIngredient}
              onRemoveIngredient={handleRemoveIngredient}
              onVoiceCommand={handleVoiceCommand}
            />
            <HealthFilters
              filters={healthFilters}
              onFilterChange={setHealthFilters}
            />

            <MealFilters
              ingredientCount={ingredientCount}
              onIngredientCountChange={(count) => {
                setIngredientCount(count);
                setHasInteractedWithIngredientFilter(true);
              }}
              selectedMeat={selectedMeat}
              onMeatSelect={setSelectedMeat}
              selectedCountry={selectedCountry}
              onCountrySelect={(country) => {
                setSelectedCountry(country);
                // Automatically switch to unlimited ingredients when a country is selected
                if (country) {
                  setIngredientCount(null);
                  setHasInteractedWithIngredientFilter(true);
                }
              }}
              selectedMealType={selectedMealType}
              onMealTypeSelect={setSelectedMealType}
              onGenerateRandomMealWithMeat={handleGenerateMealWithMeat}
              onGenerateRandomMealByCountry={handleGenerateMealByCountry}
              onFilterChange={() => {
                // This will trigger the useEffect to regenerate meals
                // The useEffect already watches ingredientCount, selectedMeat, selectedCountry, and selectedMealType
              }}
            />
            <ShoppingList
              items={shoppingList}
              onRemoveItem={handleRemoveFromShoppingList}
              onToggleItem={handleToggleShoppingItem}
              checkedItems={checkedItems}
            />
            {!getEffectivePremiumStatus() && (
              <PremiumFeatures onSubscribe={() => setShowPremiumModal(true)} />
            )}
          </div>

          {/* Right Column - Meals */}
          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowCalendar(!showCalendar)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium ${
                    showCalendar
                      ? 'bg-primary-600 dark:bg-primary-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <CalendarIcon size={18} />
                  <span>{showCalendar ? 'Hide' : 'Show'} Meal Calendar</span>
                </button>
                <button
                  onClick={() => setShowFavorites(!showFavorites)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium ${
                    showFavorites
                      ? 'bg-red-600 dark:bg-red-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <Heart size={18} fill={showFavorites ? 'currentColor' : 'none'} />
                  <span>{showFavorites ? 'Hide' : 'Show'} Favorites</span>
                  {favoriteMeals.length > 0 && (
                    <span className="ml-1 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                      {favoriteMeals.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {showFavorites && (
              <div className="mb-6">
                <FavoriteMeals
                  favorites={favoriteMeals}
                  onRemoveFavorite={handleRemoveFavorite}
                  onAddToShoppingList={handleAddToShoppingList}
                  availableIngredients={ingredients}
                />
              </div>
            )}

            {showCalendar && (
              <div className="mb-6">
                <MealCalendar
                  mealPlan={mealPlan}
                  onAddMeal={handleAddMealToPlan}
                  onRemoveMeal={handleRemoveMealFromPlan}
                  availableMeals={meals.length > 0 ? meals : undefined}
                />
              </div>
            )}

            {!getEffectivePremiumStatus() && meals.length >= 3 && (
              <div className="mb-6 bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-2 border-yellow-300 dark:border-yellow-700 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Lock className="text-yellow-600 dark:text-yellow-400" size={24} />
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">Free users see up to 3 meal suggestions</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Upgrade to Premium for 10 meal suggestions!</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPremiumModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-colors font-medium"
                >
                  <Crown size={18} />
                  <span>Go Premium</span>
                </button>
              </div>
            )}
            <MealList
              meals={meals}
              availableIngredients={ingredients}
              onAddToShoppingList={handleAddToShoppingList}
              onGenerateRandomMeals={handleGenerateRandomMeals}
              showRandomButton={true}
              favoriteMealIds={favoriteMealIds}
              onToggleFavorite={handleToggleFavorite}
              isPremium={getEffectivePremiumStatus()}
              ingredients={ingredients}
              insufficientRecipesMessage={insufficientRecipesMessage}
              onRefreshMeals={handleRefreshMeals}
              refreshCount={!getEffectivePremiumStatus() ? getRefreshCount() : undefined}
              randomMealsCount={!getEffectivePremiumStatus() ? getRandomMealsCount() : undefined}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 dark:text-gray-400 text-sm">
            © 2024 Meal Planner - Create healthy meals from your ingredients
          </p>
        </div>
      </footer>

      {/* Premium Modal */}
      {showPremiumModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Upgrade to Premium</h2>
                <button
                  onClick={() => setShowPremiumModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-2xl"
                >
                  ×
                </button>
              </div>
              <PremiumFeatures onSubscribe={handleSubscribe} isLoading={isLoadingSubscription} />
              <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-4">
                By subscribing, you agree to our Terms of Service and Privacy Policy.
                Subscription will be charged to your payment method.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Refresh Limit Modal */}
      {showRefreshLimitModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Lock className="text-yellow-600 dark:text-yellow-400" size={28} />
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Refresh Limit Reached</h2>
                </div>
                <button
                  onClick={() => setShowRefreshLimitModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-2xl"
                >
                  ×
                </button>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                You've used your 2 weekly refreshes. Upgrade to Premium for unlimited refreshes and unlock more features!
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowRefreshLimitModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
                >
                  Maybe Later
                </button>
                <button
                  onClick={() => {
                    setShowRefreshLimitModal(false);
                    setShowPremiumModal(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-colors font-medium"
                >
                  <Crown size={18} />
                  Go Premium
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Random Meals Limit Modal */}
      {showRandomMealsLimitModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Lock className="text-yellow-600 dark:text-yellow-400" size={28} />
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Random Meals Limit Reached</h2>
                </div>
                <button
                  onClick={() => setShowRandomMealsLimitModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-2xl"
                >
                  ×
                </button>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                You've used your 2 weekly random meal generations. Upgrade to Premium for unlimited random meals and unlock more features!
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowRandomMealsLimitModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
                >
                  Maybe Later
                </button>
                <button
                  onClick={() => {
                    setShowRandomMealsLimitModal(false);
                    setShowPremiumModal(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-colors font-medium"
                >
                  <Crown size={18} />
                  Go Premium
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter Limit Modal */}
      {showFilterLimitModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Lock className="text-yellow-600 dark:text-yellow-400" size={28} />
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Filter Limit Reached</h2>
                </div>
                <button
                  onClick={() => setShowFilterLimitModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-2xl"
                >
                  ×
                </button>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                You've used your 2 weekly filter changes (ingredient count, country, meat). Upgrade to Premium for unlimited filter changes and unlock more features!
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowFilterLimitModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
                >
                  Maybe Later
                </button>
                <button
                  onClick={() => {
                    setShowFilterLimitModal(false);
                    setShowPremiumModal(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-colors font-medium"
                >
                  <Crown size={18} />
                  Go Premium
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <ClerkProvider publishableKey={clerkPubKey}>
      <AppContent />
    </ClerkProvider>
  );
}

export default App;

