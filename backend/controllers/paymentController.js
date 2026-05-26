// paymentController.js
const asyncHandler = require('express-async-handler');
const Stripe = require('stripe');
const { getRequiredEnv } = require('../config/env');

let stripe;

const getStripe = () => {
  if (!stripe) stripe = Stripe(getRequiredEnv('STRIPE_SECRET_KEY'));
  return stripe;
};

const createPaymentIntent = asyncHandler(async (req, res) => {
  const { amount } = req.body;
  if (!amount || amount <= 0) return res.status(400).json({ success: false, message: 'Invalid amount' });
  const paymentIntent = await getStripe().paymentIntents.create({
    amount: Math.round(amount * 100),
    currency: 'inr',
    metadata: { userId: req.user._id.toString() },
    automatic_payment_methods: { enabled: true },
  });
  res.json({ success: true, clientSecret: paymentIntent.client_secret, paymentIntentId: paymentIntent.id });
});

module.exports = { createPaymentIntent };
