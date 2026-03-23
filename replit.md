# Bars & Balance

A hip-hop x yoga fusion practice platform by **True He(ART) Academy**.

## Stack

- **Frontend**: Vanilla HTML/CSS/JS served by Express
- **Backend**: Node.js + Express (server/index.js)
- **Auth**: Firebase Authentication (email/password)
- **Database**: Firestore (per-user subscription data)
- **Payments**: Stripe subscriptions ($3/month, 7-day free trial)

## Running the App

```
npm start
```

Server runs on port 5000.

## File Structure

```
/
├── index.html          — Main page (modals, auth buttons, gated sections)
├── styles.css          — All styles including modal/auth/paywall UI
├── app.js              — Activities, practice log, schedule rendering (paywall-gated)
├── firebase-config.js  — Firebase client SDK initialization
├── js/
│   ├── paywall.js      — Modal management, hasPaidAccess(), auth UI state
│   ├── auth.js         — signUp, signIn, signOut, resetPassword, auth form handlers
│   └── stripe.js       — startCheckout(), openBillingPortal()
├── server/
│   └── index.js        — Express server: static files, Stripe webhooks, API routes
├── package.json
└── logo.png
```

## Environment Secrets Required

All secrets must be added in the Replit Secrets panel (lock icon in sidebar):

| Secret | Description |
|--------|-------------|
| `FIREBASE_API_KEY` | Firebase web API key |
| `FIREBASE_AUTH_DOMAIN` | e.g. yourproject.firebaseapp.com |
| `FIREBASE_PROJECT_ID` | Firebase project ID |
| `FIREBASE_STORAGE_BUCKET` | e.g. yourproject.appspot.com |
| `FIREBASE_MESSAGING_SENDER_ID` | From Firebase console |
| `FIREBASE_APP_ID` | Firebase app ID |
| `FIREBASE_ADMIN_CLIENT_EMAIL` | Service account email |
| `FIREBASE_ADMIN_PRIVATE_KEY` | Service account private key (full PEM string) |
| `STRIPE_SECRET_KEY` | Stripe secret key (sk_live_...) |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (pk_live_...) |
| `STRIPE_PRICE_ID` | Stripe price ID for $3/month plan |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook endpoint signing secret |

## Paywall Logic

- **Free users**: See landing page, philosophy, schedule, media
- **Trial users**: Full access for 7 days from `trialStart` timestamp
- **Active subscribers**: Full access to all 15 activities + practice log
- **Expired/cancelled**: Paywall modal on Activities/Practice Log

## Firestore User Schema

```
users/{uid}/
  email: string
  name: string
  subscription: 'trial' | 'active' | 'cancelled' | 'expired'
  trialStart: Timestamp
  createdAt: Timestamp
  stripeCustomerId: string  (added on first checkout)
  stripeSubscriptionId: string  (added when subscription created)
```

## Stripe Webhook Events Handled

- `checkout.session.completed` → set subscription: 'active'
- `customer.subscription.updated` → set subscription: 'active'
- `customer.subscription.deleted` → set subscription: 'cancelled'
- `invoice.payment_failed` → set subscription: 'expired'
- `invoice.paid` → set subscription: 'active'

## Webhook URL for Stripe Dashboard

```
https://your-domain.com/webhooks/stripe
```

## Deployment

Change `.replit` deployment target from `static` to `autoscale` before publishing — the app requires a running Node.js server.
