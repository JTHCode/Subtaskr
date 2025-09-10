import { NextRequest, NextResponse } from 'next/server'
import { stripe, STRIPE_CONFIG } from '@/lib/stripe/stripe'

export async function POST(req: NextRequest) {
  if (!stripe) {
    return NextResponse.json({ error: 'Stripe not configured' }, { status: 500 })
  }

  const body = await req.text()
  const signature = req.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 })
  }

  let event

  try {
    event = stripe.webhooks.constructEvent(body, signature, STRIPE_CONFIG.webhookSecret)
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object
      // Handle successful checkout
      console.log('Checkout session completed:', session.id)
      break

    case 'customer.subscription.created':
      const subscription = event.data.object
      // Handle new subscription
      console.log('Subscription created:', subscription.id)
      break

    case 'customer.subscription.updated':
      const updatedSubscription = event.data.object
      // Handle subscription update
      console.log('Subscription updated:', updatedSubscription.id)
      break

    case 'customer.subscription.deleted':
      const deletedSubscription = event.data.object
      // Handle subscription cancellation
      console.log('Subscription deleted:', deletedSubscription.id)
      break

    default:
      console.log(`Unhandled event type: ${event.type}`)
  }

  return NextResponse.json({ received: true })
}
