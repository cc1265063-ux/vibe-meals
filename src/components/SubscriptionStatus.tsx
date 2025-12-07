import { Crown, CheckCircle2, Calendar, Clock } from 'lucide-react';
import { SubscriptionStatus } from '../types';

interface SubscriptionStatusProps {
  subscription: SubscriptionStatus;
  onManageSubscription: () => void;
}

export default function SubscriptionStatusComponent({
  subscription,
  onManageSubscription,
}: SubscriptionStatusProps) {
  if (!subscription.isPremium) {
    return null;
  }

  const formatDate = (date?: Date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const isInTrial = subscription.isInTrial || (subscription.trialEnd && new Date(subscription.trialEnd) > new Date());

  return (
    <div className={`rounded-lg p-4 border-2 ${
      isInTrial 
        ? 'bg-gradient-to-r from-blue-50 to-blue-100 border-blue-300' 
        : 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-300'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className={`rounded-full p-2 ${
            isInTrial ? 'bg-blue-400' : 'bg-yellow-400'
          }`}>
            <Crown className={isInTrial ? 'text-blue-900' : 'text-yellow-900'} size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold text-gray-800">
                {isInTrial ? 'Premium Trial' : 'Premium Member'}
              </h3>
              <CheckCircle2 className="text-green-600" size={20} />
            </div>
            {isInTrial && subscription.trialDaysRemaining !== undefined && (
              <div className="flex items-center gap-2 text-sm text-blue-700 font-medium mb-1">
                <Clock size={16} />
                <span>
                  {subscription.trialDaysRemaining} day{subscription.trialDaysRemaining !== 1 ? 's' : ''} left in trial
                </span>
              </div>
            )}
            {isInTrial && subscription.trialEnd && (
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                <Calendar size={16} />
                <span>
                  Trial ends {formatDate(subscription.trialEnd)}
                </span>
              </div>
            )}
            {!isInTrial && subscription.currentPeriodEnd && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar size={16} />
                <span>
                  Renews on {formatDate(subscription.currentPeriodEnd)}
                </span>
              </div>
            )}
            {subscription.cancelAtPeriodEnd && (
              <p className="text-sm text-orange-600 mt-1">
                Subscription will cancel at period end
              </p>
            )}
          </div>
        </div>
        <button
          onClick={onManageSubscription}
          className="px-4 py-2 text-sm bg-white border border-yellow-300 text-yellow-700 rounded-lg hover:bg-yellow-50 transition-colors font-medium"
        >
          Manage
        </button>
      </div>
    </div>
  );
}

