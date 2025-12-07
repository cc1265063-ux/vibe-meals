// Stripe Checkout API integration
// This file contains helper functions for Stripe Checkout with Clerk

export interface CreateCheckoutSessionParams {
  userId: string;
  userEmail?: string;
  priceId: string;
}

export const createCheckoutSession = async (
  params: CreateCheckoutSessionParams,
  clerkToken: string
): Promise<{ url: string }> => {
  const response = await fetch('/api/create-checkout-session', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${clerkToken}`,
    },
    body: JSON.stringify(params),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Failed to create checkout session' }));
    throw new Error(error.message || 'Failed to create checkout session');
  }

  return response.json();
};

// Note: The actual backend endpoint should:
// 1. Verify the Clerk session token
// 2. Create a Stripe Checkout session with:
//    - customer_email from Clerk user
//    - price_id from environment variable
//    - metadata with userId
//    - success_url and cancel_url
//    - subscription_data with trial_period_days: 7 (if you want to keep the trial)
// 3. Return the checkout session URL





