import { loadStripe } from '@stripe/stripe-js';

// Stripe publishable key from environment variables
const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

if (!stripePublishableKey) {
  throw new Error('Stripe publishable key is required');
}

export const stripePromise = loadStripe(stripePublishableKey);

export const STRIPE_CONFIG = {
  publishableKey: stripePublishableKey,
  // Note: Secret key should NEVER be exposed in frontend code
  // This is handled by your backend server
};

// Stripe Product IDs from Stripe Dashboard
export const STRIPE_PRODUCT_IDS = {
  starter: {
    monthly: 'prod_TRE5TWzbrquogk',
    annual: 'prod_TRE8AhvlVEk138'
  },
  pro: {
    monthly: 'prod_TREAzJSpKzi9I1',
    annual: 'prod_TREAtnyJw4sg58'
  }
};