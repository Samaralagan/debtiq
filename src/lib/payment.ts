// Payment processing utilities for Stripe integration
// Note: In production, these operations should be handled by a secure backend

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'requires_payment_method' | 'requires_confirmation' | 'succeeded' | 'canceled';
  client_secret: string;
}

export interface CreatePaymentIntentRequest {
  amount: number;
  currency: string;
  planName: string;
  customerEmail: string;
  customerName: string;
  productId: string;
  billingCycle: 'monthly' | 'annual';
}

// Simulate creating a payment intent (normally done on backend)
export const createPaymentIntent = async (request: CreatePaymentIntentRequest): Promise<PaymentIntent> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Generate mock payment intent
  const paymentIntent: PaymentIntent = {
    id: `pi_${Math.random().toString(36).substr(2, 9)}`,
    amount: request.amount * 100, // Stripe uses cents
    currency: request.currency,
    status: 'requires_payment_method',
    client_secret: `pi_${Math.random().toString(36).substr(2, 9)}_secret_${Math.random().toString(36).substr(2, 9)}`
  };
  
  console.log('Payment Intent Created:', {
    ...paymentIntent,
    productId: request.productId,
    planName: request.planName,
    billingCycle: request.billingCycle,
    customer: {
      name: request.customerName,
      email: request.customerEmail
    }
  });
  
  return paymentIntent;
};

// Simulate confirming payment (normally done via Stripe)
export const confirmPayment = async (paymentIntentId: string): Promise<{ success: boolean; error?: string }> => {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Simulate success (90% success rate for demo)
  const success = Math.random() > 0.1;
  
  if (success) {
    console.log('Payment confirmed successfully:', paymentIntentId);
    return { success: true };
  } else {
    return { 
      success: false, 
      error: 'Your card was declined. Please try a different payment method.' 
    };
  }
};

// Test card numbers for Stripe sandbox
export const TEST_CARDS = {
  SUCCESS: '4242424242424242',
  DECLINED: '4000000000000002',
  INSUFFICIENT_FUNDS: '4000000000009995',
  EXPIRED: '4000000000000069',
  REQUIRE_AUTHENTICATION: '4000002500003155'
};

export const PLAN_PRICES = {
  starter: {
    monthly: 29,
    annual: 290
  },
  pro: {
    monthly: 99,
    annual: 990
  }
};