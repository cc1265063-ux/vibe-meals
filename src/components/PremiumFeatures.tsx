import { useState } from 'react';
import { Crown, Sparkles, Infinity, Calendar, Zap } from 'lucide-react';

interface PremiumFeaturesProps {
  onSubscribe: (billingCycle: 'monthly' | 'yearly') => void;
  isLoading?: boolean;
}

export default function PremiumFeatures({ onSubscribe, isLoading = false }: PremiumFeaturesProps) {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');
  
  const features = [
    {
      icon: Infinity,
      title: 'Unlimited Meal Suggestions',
      description: 'Get unlimited meal recommendations, not just 6-8 suggestions',
    },
    {
      icon: Sparkles,
      title: 'Advanced Meal Filters',
      description: 'Filter by cuisine type, dietary restrictions, cooking time, and more',
    },
    {
      icon: Calendar,
      title: 'Meal Planning Calendar',
      description: 'Plan your meals for the week with our interactive calendar',
    },
    {
      icon: Zap,
      title: 'Priority Support',
      description: 'Get priority customer support and feature requests',
    },
    {
      icon: Crown,
      title: 'Ad-Free Experience',
      description: 'Enjoy an ad-free cooking experience',
    },
  ];

  const monthlyPrice = 4.99;
  const yearlyPrice = 29.99;
  const savings = (monthlyPrice * 12) - yearlyPrice;
  const savingsPercentage = Math.round((savings / (monthlyPrice * 12)) * 100);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-2 border-yellow-200 dark:border-yellow-700">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full mb-4">
          <Crown className="text-white" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Unlock Premium Features</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Get the most out of your meal planning experience
        </p>

        {/* Pricing Cards Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Monthly Card */}
          <div
            onClick={() => setSelectedPlan('monthly')}
            className={`relative p-6 rounded-lg border-2 cursor-pointer transition-all ${
              selectedPlan === 'monthly'
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-lg'
                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-primary-300 dark:hover:border-primary-600'
            }`}
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800 dark:text-white mb-1">
                ${monthlyPrice.toFixed(2)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">/ month</div>
              <div className="text-xs text-gray-500 dark:text-gray-500">(billed monthly)</div>
            </div>
            {selectedPlan === 'monthly' && (
              <div className="absolute top-2 right-2 w-3 h-3 bg-primary-500 rounded-full"></div>
            )}
          </div>

          {/* Yearly Card - Highlighted */}
          <div
            onClick={() => setSelectedPlan('yearly')}
            className={`relative p-6 rounded-lg border-2 cursor-pointer transition-all ${
              selectedPlan === 'yearly'
                ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 shadow-lg'
                : 'border-yellow-300 dark:border-yellow-700 bg-yellow-50/50 dark:bg-yellow-900/10 hover:border-yellow-400 dark:hover:border-yellow-600'
            }`}
          >
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                Best value
              </span>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800 dark:text-white mb-1">
                ${yearlyPrice.toFixed(2)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">/ year</div>
              <div className="text-xs text-gray-500 dark:text-gray-500 mb-2">(billed annually)</div>
              <div className="text-sm font-semibold text-green-600 dark:text-green-400">
                Save {savingsPercentage}%
              </div>
            </div>
            {selectedPlan === 'yearly' && (
              <div className="absolute top-2 right-2 w-3 h-3 bg-yellow-500 rounded-full"></div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div key={index} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center">
                <Icon className="text-yellow-600 dark:text-yellow-400" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={() => onSubscribe(selectedPlan)}
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-all shadow-lg hover:shadow-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Crown size={20} />
        <span>
          {selectedPlan === 'monthly' 
            ? `Go Premium - $${monthlyPrice.toFixed(2)}/mo`
            : `Go Premium - $${yearlyPrice.toFixed(2)}/year`
          }
        </span>
      </button>

      <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-4">
        Cancel anytime. No commitment required.
      </p>
    </div>
  );
}

