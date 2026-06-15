# Fitness Studio SaaS

## What you received
The online site is a demo (local data). This code is the complete app, ready to become real by connecting your own services.

## Requirements
Node.js 18+, accounts for Supabase, Stripe, SendGrid, Intercom.

## Installation
Server: `cd server && npm install`
Client: `cd client && npm install --legacy-peer-deps`

## Configuration (.env)
See `.env.example` for required variables.

## Database
Run the SQL schema provided in Supabase SQL editor to create tables for members, bookings, etc.

## Run locally
Backend: `cd server && node index.js`
Frontend: `cd client && npm run build && node serve.cjs`

## Go live
Deploy frontend to Vercel, backend to Render/Railway. Set env vars on both.