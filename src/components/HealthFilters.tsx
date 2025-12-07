import { HealthFilter } from '../types';

interface HealthFiltersProps {
  filters: HealthFilter;
  onFilterChange: (filters: HealthFilter) => void;
}

export default function HealthFilters({ filters, onFilterChange }: HealthFiltersProps) {
  const handleToggle = (key: keyof HealthFilter) => {
    onFilterChange({
      ...filters,
      [key]: !filters[key],
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Health Preferences</h2>
      <div className="space-y-4">
        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={filters.lowCholesterol}
            onChange={() => handleToggle('lowCholesterol')}
            className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          <div className="flex-1">
            <span className="text-lg font-medium text-gray-800 group-hover:text-primary-600 transition-colors">
              Low Cholesterol
            </span>
            <p className="text-sm text-gray-600">Meals with less than 100mg cholesterol per serving</p>
          </div>
        </label>

        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={filters.lowSugar}
            onChange={() => handleToggle('lowSugar')}
            className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          <div className="flex-1">
            <span className="text-lg font-medium text-gray-800 group-hover:text-primary-600 transition-colors">
              Low Sugar
            </span>
            <p className="text-sm text-gray-600">Meals with less than 10g sugar per serving</p>
          </div>
        </label>

        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={filters.lowCalories}
            onChange={() => handleToggle('lowCalories')}
            className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          <div className="flex-1">
            <span className="text-lg font-medium text-gray-800 group-hover:text-primary-600 transition-colors">
              Low Calories
            </span>
            <p className="text-sm text-gray-600">Meals with less than 300 calories per serving</p>
          </div>
        </label>

        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={filters.lowCarbs}
            onChange={() => handleToggle('lowCarbs')}
            className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          <div className="flex-1">
            <span className="text-lg font-medium text-gray-800 group-hover:text-primary-600 transition-colors">
              Low Carbs
            </span>
            <p className="text-sm text-gray-600">Meals with less than 20g carbs per serving</p>
          </div>
        </label>
      </div>
    </div>
  );
}


