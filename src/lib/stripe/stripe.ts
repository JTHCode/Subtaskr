import Stripe from 'stripe'

export const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2025-08-27.basil',
      typescript: true,
    })
  : null

export const STRIPE_CONFIG = {
  priceIds: {
    // Add your Stripe price IDs here
    monthly: process.env.STRIPE_MONTHLY_PRICE_ID || 'price_monthly',
    yearly: process.env.STRIPE_YEARLY_PRICE_ID || 'price_yearly',
  },
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || '',
}
