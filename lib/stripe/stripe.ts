import Stripe from 'stripe'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set')
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
})

export const STRIPE_CONFIG = {
  priceIds: {
    // Add your Stripe price IDs here
    monthly: process.env.STRIPE_MONTHLY_PRICE_ID || 'price_monthly',
    yearly: process.env.STRIPE_YEARLY_PRICE_ID || 'price_yearly',
  },
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || '',
}
