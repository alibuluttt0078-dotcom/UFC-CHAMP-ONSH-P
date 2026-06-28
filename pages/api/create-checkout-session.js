// pages/api/create-checkout-session.js

import Stripe from 'stripe'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' })

  const { priceId, product } = req.body

  // NOTE: This is a stub. To enable real checkout, set STRIPE_SECRET_KEY in env.
  const secret = process.env.STRIPE_SECRET_KEY
  if (!secret) return res.status(200).json({ message: 'Stripe not configured. Set STRIPE_SECRET_KEY in env.' })

  const stripe = new Stripe(secret, { apiVersion: '2022-11-15' })

  try {
    // If you have pre-created Price IDs in Stripe, use them. Otherwise create a Checkout Session with line items directly.
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'try',
            product_data: { name: product.name },
            unit_amount: product.price
          },
          quantity: 1
        }
      ],
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/?success=1`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/shop/${product.slug}`
    })

    res.status(200).json({ url: session.url })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Stripe hata: ' + err.message })
  }
}
