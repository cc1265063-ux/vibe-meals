import { Activity } from 'lucide-react';

interface MacroTrackerProps {
  protein: number;
  carbs: number;
  fat: number;
  calories: number;
}

export default function MacroTracker({ protein, carbs, fat, calories }: MacroTrackerProps) {
  // Calculate calories from macros (4 cal/g for protein and carbs, 9 cal/g for fat)
  const proteinCalories = protein * 4;
  const carbsCalories = carbs * 4;
  const fatCalories = fat * 9;
  const totalMacroCalories = proteinCalories + carbsCalories + fatCalories;
  
  // Calculate percentages
  const proteinPercent = totalMacroCalories > 0 ? (proteinCalories / totalMacroCalories) * 100 : 0;
  const carbsPercent = totalMacroCalories > 0 ? (carbsCalories / totalMacroCalories) * 100 : 0;
  const fatPercent = totalMacroCalories > 0 ? (fatCalories / totalMacroCalories) * 100 : 0;

  // Calculate percentage of daily values (rough estimates)
  // Typical daily values: 2000 cal, 50g protein, 300g carbs, 65g fat
  const proteinDailyPercent = (protein / 50) * 100;
  const carbsDailyPercent = (carbs / 300) * 100;
  const fatDailyPercent = (fat / 65) * 100;

  return (
    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-2 mb-3">
        <Activity className="text-primary-600 dark:text-primary-400" size={18} />
        <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Macro Breakdown</h3>
      </div>
      
      {/* Macro Bars */}
      <div className="space-y-3">
        {/* Protein */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Protein</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-gray-600 dark:text-gray-400">{protein}g</span>
              <span className="text-gray-500 dark:text-gray-500">
                {proteinPercent.toFixed(0)}% of macros
              </span>
            </div>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div
              className="bg-blue-500 h-2.5 rounded-full transition-all"
              style={{ width: `${Math.min(proteinDailyPercent, 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Carbs */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Carbs</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-gray-600 dark:text-gray-400">{carbs}g</span>
              <span className="text-gray-500 dark:text-gray-500">
                {carbsPercent.toFixed(0)}% of macros
              </span>
            </div>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div
              className="bg-green-500 h-2.5 rounded-full transition-all"
              style={{ width: `${Math.min(carbsDailyPercent, 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Fat */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Fat</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-gray-600 dark:text-gray-400">{fat}g</span>
              <span className="text-gray-500 dark:text-gray-500">
                {fatPercent.toFixed(0)}% of macros
              </span>
            </div>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div
              className="bg-orange-500 h-2.5 rounded-full transition-all"
              style={{ width: `${Math.min(fatDailyPercent, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Macro Distribution Pie Chart (Visual) */}
      <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-2">
          <span>Macro Distribution</span>
          <span>{calories} cal total</span>
        </div>
        <div className="flex items-center gap-1 h-3 rounded-full overflow-hidden">
          <div
            className="bg-blue-500 h-full"
            style={{ width: `${proteinPercent}%` }}
            title={`Protein: ${proteinPercent.toFixed(1)}%`}
          ></div>
          <div
            className="bg-green-500 h-full"
            style={{ width: `${carbsPercent}%` }}
            title={`Carbs: ${carbsPercent.toFixed(1)}%`}
          ></div>
          <div
            className="bg-orange-500 h-full"
            style={{ width: `${fatPercent}%` }}
            title={`Fat: ${fatPercent.toFixed(1)}%`}
          ></div>
        </div>
        <div className="flex items-center justify-center gap-4 mt-2 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-gray-600 dark:text-gray-400">Protein</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-gray-600 dark:text-gray-400">Carbs</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-orange-500"></div>
            <span className="text-gray-600 dark:text-gray-400">Fat</span>
          </div>
        </div>
      </div>
    </div>
  );
}





