import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Plus, X, Clock, Users } from 'lucide-react';
import { Meal, MealPlanEntry } from '../types';
import { mealDatabase } from '../data/meals';

interface MealCalendarProps {
  mealPlan: MealPlanEntry[];
  onAddMeal: (entry: MealPlanEntry) => void;
  onRemoveMeal: (date: string, mealType: string) => void;
  availableMeals?: Meal[];
}

export default function MealCalendar({
  mealPlan,
  onAddMeal,
  onRemoveMeal,
  availableMeals = mealDatabase,
}: MealCalendarProps) {
  const [currentWeek, setCurrentWeek] = useState(() => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - dayOfWeek);
    return startOfWeek;
  });

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedMealType, setSelectedMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack' | null>(null);
  const [showMealSelector, setShowMealSelector] = useState(false);

  const getWeekDates = () => {
    const dates: Date[] = [];
    const startDate = new Date(currentWeek);
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };

  const formatDateDisplay = (date: Date): string => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const getMealForDate = (date: string, mealType: string): MealPlanEntry | undefined => {
    return mealPlan.find(entry => entry.date === date && entry.mealType === mealType);
  };

  const handleDateClick = (date: string, mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack') => {
    setSelectedDate(date);
    setSelectedMealType(mealType);
    setShowMealSelector(true);
  };

  const handleMealSelect = (meal: Meal) => {
    if (selectedDate && selectedMealType) {
      onAddMeal({
        date: selectedDate,
        mealId: meal.id,
        meal: meal,
        mealType: selectedMealType,
      });
      setShowMealSelector(false);
      setSelectedDate(null);
      setSelectedMealType(null);
    }
  };

  const handlePreviousWeek = () => {
    const newWeek = new Date(currentWeek);
    newWeek.setDate(currentWeek.getDate() - 7);
    setCurrentWeek(newWeek);
  };

  const handleNextWeek = () => {
    const newWeek = new Date(currentWeek);
    newWeek.setDate(currentWeek.getDate() + 7);
    setCurrentWeek(newWeek);
  };

  const handleToday = () => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - dayOfWeek);
    setCurrentWeek(startOfWeek);
  };

  const weekDates = getWeekDates();
  const mealTypes: Array<'breakfast' | 'lunch' | 'dinner' | 'snack'> = ['breakfast', 'lunch', 'dinner', 'snack'];
  const mealTypeLabels = {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
    snack: 'Snack',
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Calendar className="text-primary-600" size={24} />
          <h2 className="text-2xl font-bold text-gray-800">Weekly Meal Plan</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePreviousWeek}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={handleToday}
            className="px-4 py-2 text-sm bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors font-medium"
          >
            Today
          </button>
          <button
            onClick={handleNextWeek}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-3 text-left text-sm font-semibold text-gray-700 border-b">Day</th>
              {mealTypes.map((type) => (
                <th key={type} className="p-3 text-center text-sm font-semibold text-gray-700 border-b min-w-[200px]">
                  {mealTypeLabels[type]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weekDates.map((date) => {
              const dateStr = formatDate(date);
              const isToday = formatDate(new Date()) === dateStr;
              
              return (
                <tr key={dateStr} className={isToday ? 'bg-primary-50' : ''}>
                  <td className="p-3 border-b">
                    <div className="font-medium text-gray-800">{formatDateDisplay(date)}</div>
                    {isToday && (
                      <span className="text-xs text-primary-600 font-medium">Today</span>
                    )}
                  </td>
                  {mealTypes.map((type) => {
                    const entry = getMealForDate(dateStr, type);
                    return (
                      <td key={type} className="p-3 border-b">
                        {entry ? (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-2">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold text-gray-800 text-sm">{entry.meal.name}</h4>
                              <button
                                onClick={() => onRemoveMeal(dateStr, type)}
                                className="text-red-500 hover:text-red-700 transition-colors"
                              >
                                <X size={16} />
                              </button>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-gray-600">
                              <div className="flex items-center gap-1">
                                <Clock size={12} />
                                <span>{entry.meal.prepTime + entry.meal.cookTime} min</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Users size={12} />
                                <span>{entry.meal.servings} servings</span>
                              </div>
                            </div>
                            <div className="mt-2 text-xs text-gray-500">
                              {entry.meal.nutrition.calories} cal
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleDateClick(dateStr, type)}
                            className="w-full h-20 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors flex items-center justify-center gap-2 text-gray-500 hover:text-primary-600"
                          >
                            <Plus size={20} />
                            <span className="text-sm">Add Meal</span>
                          </button>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Meal Selector Modal */}
      {showMealSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800">
                  Select Meal for {selectedMealType && mealTypeLabels[selectedMealType]}
                </h3>
                <button
                  onClick={() => {
                    setShowMealSelector(false);
                    setSelectedDate(null);
                    setSelectedMealType(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {availableMeals.map((meal) => (
                  <button
                    key={meal.id}
                    onClick={() => handleMealSelect(meal)}
                    className="text-left p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
                  >
                    <h4 className="font-semibold text-gray-800 mb-1">{meal.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{meal.description}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span>{meal.nutrition.calories} cal</span>
                      <span>{meal.prepTime + meal.cookTime} min</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}





