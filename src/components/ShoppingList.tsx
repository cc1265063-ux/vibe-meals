import { ShoppingCart, X, Check } from 'lucide-react';

interface ShoppingListProps {
  items: string[];
  onRemoveItem: (item: string) => void;
  onToggleItem: (item: string) => void;
  checkedItems: Set<string>;
}

export default function ShoppingList({
  items,
  onRemoveItem,
  onToggleItem,
  checkedItems,
}: ShoppingListProps) {
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <ShoppingCart className="text-primary-600" size={24} />
          <h2 className="text-2xl font-bold text-gray-800">Shopping List</h2>
        </div>
        <p className="text-gray-500 italic">Your shopping list is empty</p>
        <p className="text-sm text-gray-400 mt-2">
          Add meals to generate a shopping list of missing ingredients
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-3 mb-4">
        <ShoppingCart className="text-primary-600" size={24} />
        <h2 className="text-2xl font-bold text-gray-800">Shopping List</h2>
        <span className="ml-auto text-sm text-gray-600">
          {checkedItems.size} / {items.length} items
        </span>
      </div>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {items.map((item) => {
          const isChecked = checkedItems.has(item);
          return (
            <div
              key={item}
              className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                isChecked
                  ? 'bg-green-50 border-green-200'
                  : 'bg-gray-50 border-gray-200 hover:border-primary-300'
              }`}
            >
              <button
                onClick={() => onToggleItem(item)}
                className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                  isChecked
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'border-gray-300 hover:border-primary-500'
                }`}
              >
                {isChecked && <Check size={16} />}
              </button>
              <span
                className={`flex-1 ${
                  isChecked ? 'line-through text-gray-500' : 'text-gray-800'
                }`}
              >
                {item}
              </span>
              <button
                onClick={() => onRemoveItem(item)}
                className="flex-shrink-0 text-gray-400 hover:text-red-500 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          );
        })}
      </div>
      
      {checkedItems.size > 0 && (
        <button
          onClick={() => {
            Array.from(checkedItems).forEach(item => onRemoveItem(item));
          }}
          className="mt-4 w-full px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium text-sm"
        >
          Clear Checked Items
        </button>
      )}
    </div>
  );
}


