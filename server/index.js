require('dotenv').config();
const express = require('express');
const cors = require('cors');
const stripeRoutes = require('./stripe');
const emailRoutes = require('./email');
const supabaseAdmin = require('./supabase');

const app = express();
app.use(cors());

// Stripe webhook requires raw body
app.use('/api/webhook', express.raw({ type: 'application/json' }), stripeRoutes.webhook);

app.use(express.json());

// Routes
app.use('/api/checkout', stripeRoutes.router);
app.use('/api/email', emailRoutes);

// Demo endpoint to check backend status
app.get('/api/status', (req, res) => {
  res.json({ status: 'online', services: { stripe: !!process.env.STRIPE_SECRET_KEY, sendgrid: !!process.env.SENDGRID_API_KEY, supabase: !!process.env.SUPABASE_SERVICE_KEY } });
});

// Fallback for empty data
app.get('/api/members', (req, res) => res.json([]));
app.get('/api/bookings', (req, res) => res.json([]));

app.listen(4000, '0.0.0.0', () => console.log('Backend running on port 4000'));