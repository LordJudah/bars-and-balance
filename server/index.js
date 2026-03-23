'use strict';

const express = require('express');
const cors = require('cors');
const path = require('path');
const admin = require('firebase-admin');

// ─── Firebase Admin ───────────────────────────────────────────────────────────
let db = null;
let firebaseReady = false;

try {
  if (!admin.apps.length) {
    const projectId = process.env.FIREBASE_PROJECT_ID;
    const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
    const privateKey = (process.env.FIREBASE_ADMIN_PRIVATE_KEY || '').replace(/\\n/g, '\n');

    if (!projectId || !clientEmail || !privateKey) {
      throw new Error('Missing Firebase Admin credentials (FIREBASE_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY)');
    }

    admin.initializeApp({
      credential: admin.credential.cert({
        type: 'service_account',
        project_id: projectId,
        client_email: clientEmail,
        private_key: privateKey,
      }),
    });
  }
  db = admin.firestore();
  firebaseReady = true;
  console.log('Firebase Admin initialized successfully');
} catch (err) {
  console.error('Firebase Admin init failed:', err.message);
  console.warn('API routes requiring Firebase will return 503 until credentials are set');
}

// ─── Stripe ───────────────────────────────────────────────────────────────────
let stripe = null;
try {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error('Missing STRIPE_SECRET_KEY');
  stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
  console.log('Stripe initialized successfully');
} catch (err) {
  console.error('Stripe init failed:', err.message);
}

// ─── Dependency check middleware ──────────────────────────────────────────────
function requireServices(req, res, next) {
  if (!firebaseReady || !stripe) {
    return res.status(503).json({
      error: 'Service not configured. Please ensure all environment secrets are set and restart the server.',
    });
  }
  next();
}

const app = express();

// ─── Stripe Webhook — must register BEFORE express.json() ────────────────────
app.post(
  '/webhooks/stripe',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    if (!stripe || !firebaseReady) {
      return res.status(503).send('Service not configured');
    }
    const sig = req.headers['stripe-signature'];
    let event;
    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.error('Webhook signature error:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    try {
      switch (event.type) {
        case 'checkout.session.completed': {
          const session = event.data.object;
          const uid = session.metadata?.uid;
          if (uid) {
            await db.collection('users').doc(uid).update({
              subscription: 'active',
              stripeSubscriptionId: session.subscription,
              stripeCustomerId: session.customer,
            });
          }
          break;
        }

        case 'customer.subscription.updated': {
          const sub = event.data.object;
          const uid = sub.metadata?.uid;
          if (uid && sub.status === 'active') {
            await db.collection('users').doc(uid).update({ subscription: 'active' });
          }
          break;
        }

        case 'customer.subscription.deleted': {
          const sub = event.data.object;
          const uid = sub.metadata?.uid;
          if (uid) {
            await db.collection('users').doc(uid).update({ subscription: 'cancelled' });
          }
          break;
        }

        case 'invoice.payment_failed': {
          const invoice = event.data.object;
          if (invoice.subscription) {
            const sub = await stripe.subscriptions.retrieve(invoice.subscription);
            const uid = sub.metadata?.uid;
            if (uid) {
              await db.collection('users').doc(uid).update({ subscription: 'expired' });
            }
          }
          break;
        }

        case 'invoice.paid': {
          const invoice = event.data.object;
          if (invoice.subscription) {
            const sub = await stripe.subscriptions.retrieve(invoice.subscription);
            const uid = sub.metadata?.uid;
            if (uid) {
              await db.collection('users').doc(uid).update({ subscription: 'active' });
            }
          }
          break;
        }
      }
    } catch (err) {
      console.error('Webhook handler error:', err);
    }

    res.json({ received: true });
  }
);

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// ─── Firebase client config endpoint ─────────────────────────────────────────
app.get('/firebase-init.js', (req, res) => {
  res.setHeader('Content-Type', 'application/javascript');
  res.setHeader('Cache-Control', 'no-store');
  const config = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID,
  };
  res.send(`window.FIREBASE_CONFIG = ${JSON.stringify(config)};`);
});

// ─── Auth helper ──────────────────────────────────────────────────────────────
async function verifyToken(token) {
  return admin.auth().verifyIdToken(token);
}

// ─── Create Stripe checkout session ──────────────────────────────────────────
app.post('/api/create-checkout-session', requireServices, async (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const decoded = await verifyToken(token);
    const { uid, email } = decoded;

    const userRef = db.collection('users').doc(uid);
    const userDoc = await userRef.get();
    let customerId = userDoc.data()?.stripeCustomerId;

    if (!customerId) {
      const customer = await stripe.customers.create({ email, metadata: { uid } });
      customerId = customer.id;
      await userRef.update({ stripeCustomerId: customerId });
    }

    const origin = req.headers.origin || `https://${req.headers.host}`;

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [{ price: process.env.STRIPE_PRICE_ID, quantity: 1 }],
      mode: 'subscription',
      subscription_data: {
        trial_period_days: 7,
        metadata: { uid },
      },
      metadata: { uid },
      success_url: `${origin}/?subscribed=1`,
      cancel_url: `${origin}/`,
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error('Checkout error:', err);
    res.status(400).json({ error: err.message });
  }
});

// ─── Create Stripe billing portal session ────────────────────────────────────
app.post('/api/create-portal-session', requireServices, async (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const decoded = await verifyToken(token);
    const { uid } = decoded;

    const userDoc = await db.collection('users').doc(uid).get();
    const customerId = userDoc.data()?.stripeCustomerId;

    if (!customerId) {
      return res.status(400).json({ error: 'No billing account found. Subscribe first.' });
    }

    const origin = req.headers.origin || `https://${req.headers.host}`;

    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${origin}/`,
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error('Portal error:', err);
    res.status(400).json({ error: err.message });
  }
});

// ─── Static files ─────────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, '..')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Bars & Balance server running on port ${PORT}`);
});
