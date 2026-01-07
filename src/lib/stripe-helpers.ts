/**
 * Stripe Payment Helpers
 * 
 * Note: For full Stripe integration, you need:
 * 1. A backend server to create Payment Intents
 * 2. Stripe publishable key from your Stripe dashboard
 * 3. Initialize Stripe in your app
 * 
 * Example backend endpoint:
 * POST /api/create-payment-intent
 * Body: { amount: number, currency: string }
 * Returns: { clientSecret: string }
 */

// Stripe publishable key - replace with your actual key
export const STRIPE_PUBLISHABLE_KEY =
  process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY ||
  "pk_test_your_publishable_key_here";

/**
 * Create a payment intent on your backend
 * This should call your backend API which creates a Payment Intent with Stripe
 */
export const createPaymentIntent = async (
  amount: number,
  currency: string = "rub"
): Promise<{ clientSecret: string }> => {
  // TODO: Replace with your actual backend endpoint
  const response = await fetch("YOUR_BACKEND_URL/api/create-payment-intent", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: Math.round(amount * 100), // Convert to cents/kopecks
      currency: currency.toLowerCase(),
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to create payment intent");
  }

  return response.json();
};

/**
 * Confirm payment with Stripe
 * This should be called after the user completes payment in the Payment Sheet
 */
export const confirmPayment = async (
  paymentIntentId: string
): Promise<boolean> => {
  // TODO: Replace with your actual backend endpoint
  const response = await fetch(
    `YOUR_BACKEND_URL/api/confirm-payment/${paymentIntentId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.ok;
};

