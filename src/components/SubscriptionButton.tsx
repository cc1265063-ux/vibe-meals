import { Crown, Loader2 } from 'lucide-react';
import { useUser } from '@clerk/clerk-react';

interface SubscriptionButtonProps {
  onSubscribe: (billingCycle: 'monthly' | 'yearly') => void;
  isLoading?: boolean;
  billingCycle?: 'monthly' | 'yearly';
}

export default function SubscriptionButton({ onSubscribe, isLoading, billingCycle = 'monthly' }: SubscriptionButtonProps) {
  const { user } = useUser();

  const handleSubscribe = async () => {
    if (!user) {
      alert('Please sign in to subscribe');
      return;
    }

    try {
      // In production, this would call your backend API to create a Stripe Checkout session
      // For now, we'll simulate the redirect to Stripe Checkout
      
      // Example backend API call (you'll need to implement this):
      // const response = await fetch('/api/create-checkout-session', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ 
      //     userId: user.id, 
      //     priceId: billingCycle === 'yearly' ? 'price_premium_yearly' : 'price_premium_monthly'
      //   })
      // });
      // const { url } = await response.json();
      // window.location.href = url;

      // For demo purposes, we'll call the onSubscribe callback
      // In production, replace this with actual Stripe Checkout redirect
      onSubscribe(billingCycle);
    } catch (error) {
      console.error('Error creating checkout session:', error);
      alert('Failed to start checkout. Please try again.');
    }
  };

  return (
    <button
      onClick={handleSubscribe}
      disabled={isLoading}
      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-all shadow-lg hover:shadow-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <>
          <Loader2 className="animate-spin" size={20} />
          <span>Processing...</span>
        </>
      ) : (
        <>
          <Crown size={20} />
          <span>
            {billingCycle === 'monthly' 
              ? 'Go Premium - $4.99/mo'
              : 'Go Premium - $29.99/year'
            }
          </span>
        </>
      )}
    </button>
  );
}

