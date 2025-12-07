# Stripe Checkout Integration Guide

This app includes a frontend implementation for Stripe Checkout subscriptions. To make it fully functional, you'll need to set up a backend API.

## Backend Setup Required

The frontend is ready, but you need to create backend endpoints to:
1. Create Stripe Checkout sessions
2. Handle Stripe webhooks
3. Manage subscription status

## Required Backend Endpoints

### 1. Create Checkout Session (`POST /api/create-checkout-session`)

```javascript
// Example using Node.js/Express with Clerk authentication
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { clerkClient } = require('@clerk/clerk-sdk-node');

app.post('/api/create-checkout-session', async (req, res) => {
  try {
    // Verify Clerk session token
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    // Verify token with Clerk (you'll need to implement this)
    // const clerkUser = await verifyClerkToken(token);
    
    const { userId, userEmail, priceId } = req.body;
    
    const session = await stripe.checkout.sessions.create({
      customer_email: userEmail,
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId || process.env.STRIPE_PRICE_ID, // Your Stripe Price ID (monthly: $4.99/month or yearly: $49.99/year)
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.FRONTEND_URL}?session_id={CHECKOUT_SESSION_ID}&success=true`,
      cancel_url: `${process.env.FRONTEND_URL}?canceled=true`,
      metadata: {
        userId: userId,
      },
      allow_promotion_codes: true,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});
```

### 2. Create Customer Portal Session (`POST /api/create-portal-session`)

```javascript
app.post('/api/create-portal-session', async (req, res) => {
  const { customerId } = req.body;
  
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.FRONTEND_URL}/settings`,
  });

  res.json({ url: session.url });
});
```

### 3. Webhook Handler (`POST /api/webhooks/stripe`)

```javascript
const express = require('express');
const app = express();

app.post('/api/webhooks/stripe', express.raw({type: 'application/json'}), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      const subscription = await stripe.subscriptions.retrieve(session.subscription);
      const trialEnd = subscription.trial_end ? new Date(subscription.trial_end * 1000) : null;
      const isInTrial = trialEnd && new Date(trialEnd) > new Date();
      
      // Update user subscription status in your database
      await updateUserSubscription(session.metadata.userId, {
        isPremium: true,
        subscriptionId: session.subscription,
        customerId: session.customer,
        trialEnd: trialEnd,
        isInTrial: isInTrial,
        currentPeriodEnd: new Date(subscription.current_period_end * 1000),
      });
      break;
    
    case 'customer.subscription.updated':
      const updatedSubscription = event.data.object;
      const updatedTrialEnd = updatedSubscription.trial_end 
        ? new Date(updatedSubscription.trial_end * 1000) 
        : null;
      const updatedIsInTrial = updatedTrialEnd && new Date(updatedTrialEnd) > new Date();
      
      // Update subscription status including trial information
      await updateSubscriptionStatus({
        ...updatedSubscription,
        trialEnd: updatedTrialEnd,
        isInTrial: updatedIsInTrial,
      });
      break;
    
    case 'customer.subscription.deleted':
      const deletedSubscription = event.data.object;
      // Update subscription status to inactive
      await updateSubscriptionStatus(deletedSubscription, { isPremium: false });
      break;
    
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({received: true});
});
```

## Stripe Dashboard Setup

1. **Create a Product and Price:**
   - Go to Stripe Dashboard → Products
   - Create a new product: "Meal Planner Premium"
   - Add a recurring price: $4.99/month
   - Copy the Price ID (starts with `price_`)

2. **Set up Webhooks:**
   - Go to Stripe Dashboard → Developers → Webhooks
   - Add endpoint: `https://yourdomain.com/api/webhooks/stripe`
   - Select events:
     - `checkout.session.completed`
     - `customer.subscription.updated`
     - `customer.subscription.deleted`
   - Copy the webhook signing secret

3. **Environment Variables:**
   ```
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   STRIPE_PRICE_ID=price_1234567890
   ```

## Frontend Updates Needed

Update `src/components/SubscriptionButton.tsx` to call your backend:

```typescript
const response = await fetch('/api/create-checkout-session', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ userId: user.id })
});
const { url } = await response.json();
window.location.href = url;
```

## Testing

Use Stripe test cards:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Any future expiry date and any CVC

## Current Implementation

The current frontend includes:
- ✅ Subscription UI components
- ✅ Premium feature gating
- ✅ Subscription status display
- ✅ Upgrade prompts
- ⚠️ Demo mode (uses localStorage instead of real Stripe)

To make it production-ready, implement the backend endpoints above.

