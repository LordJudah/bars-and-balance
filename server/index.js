'use strict';

const express = require('express');
const cors = require('cors');
const path = require('path');
const admin = require('firebase-admin');

// ─── Daily Elevation: Day / Month acronym data (server-side copy) ─────────────
// Kept in sync with js/acronyms.js for use in push notification payloads.
const DAILY_ACRONYMS = {
  Sunday:    { abbreviated: 'S.U.N.D.A.Y',     expanded: 'Sanctify, Unwind, Nurture Dreams Always Yearning' },
  Monday:    { abbreviated: 'M.O.N.D.A.Y',     expanded: 'Make Original Noise, Dominate All Year' },
  Tuesday:   { abbreviated: 'T.U.E.S.D.A.Y',   expanded: 'Train Until Excellence Sets Dreams Above Yesterday' },
  Wednesday: { abbreviated: 'W.E.D.N.E.S.D.A.Y', expanded: 'We Elevate Daily, Never Escape, Stay Dedicated Always Yearning' },
  Thursday:  { abbreviated: 'T.H.U.R.S.D.A.Y', expanded: 'Think Higher, Uplift, Rise Strong, Dominate All Year' },
  Friday:    { abbreviated: 'F.R.I.D.A.Y',     expanded: 'Focus, Rise Intentionally, Deliver All Your Energy' },
  Saturday:  { abbreviated: 'S.A.T.U.R.D.A.Y', expanded: 'Stay Authentic, Teach, Uplift, Represent, Dominate Always Yearlong' },
};

const MONTHLY_ACRONYMS = [
  { abbreviated: 'J.A.N.U.A.R.Y', expanded: 'Just Advance, Never Underestimate, Always Rise Yearly' },
  { abbreviated: 'F.E.B.R.U.A.R.Y', expanded: 'Focus, Elevate, Build, Rise Up And Reinvent You' },
  { abbreviated: 'M.A.R.C.H', expanded: 'Move Accordingly, Remain Consistent, Hustle' },
  { abbreviated: 'A.P.R.I.L', expanded: 'Always Progress, Reinvent, Improve, Level-up' },
  { abbreviated: 'M.A.Y', expanded: 'Maintain, Advance, Yearn' },
  { abbreviated: 'J.U.N.E', expanded: 'Journey Up, Never Ease' },
  { abbreviated: 'J.U.L.Y', expanded: 'Just Unapologetically Live You' },
  { abbreviated: 'A.U.G.U.S.T', expanded: 'Always Uplift, Give, Unite, Stay True' },
  { abbreviated: 'S.E.P.T.E.M.B.E.R', expanded: 'Stay Elevated, Push Through, Every Month Builds Endless Rewards' },
  { abbreviated: 'O.C.T.O.B.E.R', expanded: 'Own Creativity, Take Over, Build, Elevate, Rise' },
  { abbreviated: 'N.O.V.E.M.B.E.R', expanded: 'Never Overlook Victory, Elevate, Master, Build, Express, Rise' },
  { abbreviated: 'D.E.C.E.M.B.E.R', expanded: 'Dedicate, Elevate, Create, Express, Master, Build, End Right' },
];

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
  // Also expose the VAPID public key for FCM token registration
  const vapidKey = process.env.FIREBASE_VAPID_KEY || '';
  res.send(
    `window.FIREBASE_CONFIG = ${JSON.stringify(config)};\n` +
    `window.FIREBASE_VAPID_KEY = ${JSON.stringify(vapidKey)};`
  );
});

// ─── Auth helper ──────────────────────────────────────────────────────────────
async function verifyToken(token) {
  return admin.auth().verifyIdToken(token);
}

// ─── Daily Elevation: Save FCM Token ─────────────────────────────────────────
// Stores the user's FCM device token in Firestore so the server can send
// scheduled morning affirmation push notifications.
app.post('/api/save-fcm-token', requireServices, async (req, res) => {
  const { token, fcmToken } = req.body;
  if (!token || !fcmToken) return res.status(400).json({ error: 'Missing token or fcmToken' });

  try {
    const decoded = await verifyToken(token);
    const { uid } = decoded;

    const userRef = db.collection('users').doc(uid);
    // Use arrayUnion to avoid duplicate tokens and support multiple devices
    await userRef.update({
      fcmTokens: admin.firestore.FieldValue.arrayUnion(fcmToken),
    });

    console.log(`FCM token saved for uid ${uid}`);
    res.json({ success: true });
  } catch (err) {
    console.error('Save FCM token error:', err);
    res.status(400).json({ error: err.message });
  }
});

// ─── Daily Elevation: Send Notifications (manual trigger + scheduled) ─────────
// Helper: builds and sends the daily affirmation to all registered FCM tokens.
async function sendDailyElevationNotifications() {
  if (!firebaseReady) {
    console.warn('Firebase not ready — skipping daily elevation notifications.');
    return { sent: 0, failed: 0 };
  }

  const now = new Date();
  const dayName = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][now.getDay()];
  const monthIndex = now.getMonth();

  const dayData = DAILY_ACRONYMS[dayName];
  const monthData = MONTHLY_ACRONYMS[monthIndex];

  const title = `Daily Elevation — ${dayData.abbreviated}`;
  const body  = `${dayData.expanded} | This month: ${monthData.abbreviated} — ${monthData.expanded}`;

  // Fetch all users who have FCM tokens
  let sent = 0;
  let failed = 0;

  try {
    const snapshot = await db.collection('users')
      .where('fcmTokens', '!=', null)
      .get();

    const allTokens = [];
    snapshot.forEach((doc) => {
      const tokens = doc.data().fcmTokens;
      if (Array.isArray(tokens)) allTokens.push(...tokens);
    });

    if (allTokens.length === 0) {
      console.info('No FCM tokens registered — no notifications sent.');
      return { sent: 0, failed: 0 };
    }

    // FCM supports up to 500 tokens per multicast message
    const CHUNK_SIZE = 500;
    for (let i = 0; i < allTokens.length; i += CHUNK_SIZE) {
      const chunk = allTokens.slice(i, i + CHUNK_SIZE);
      const message = {
        notification: { title, body },
        data: { url: '/#daily-elevation' },
        tokens: chunk,
      };

      const response = await admin.messaging().sendEachForMulticast(message);
      sent   += response.successCount;
      failed += response.failureCount;

      // Log and clean up invalid tokens
      response.responses.forEach((resp, idx) => {
        if (!resp.success) {
          const errorCode = resp.error?.code;
          console.warn(`FCM send failed for token [${i + idx}]: ${errorCode}`);
          // Optionally remove invalid tokens here in a production build
        }
      });
    }

    console.info(`Daily Elevation notifications: ${sent} sent, ${failed} failed.`);
  } catch (err) {
    console.error('Error sending daily elevation notifications:', err);
  }

  return { sent, failed };
}

// Manual trigger endpoint (useful for testing and admin use)
app.post('/api/trigger-daily-elevation', requireServices, async (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    await verifyToken(token); // Must be a valid authenticated user
    const result = await sendDailyElevationNotifications();
    res.json({ success: true, ...result });
  } catch (err) {
    console.error('Trigger daily elevation error:', err);
    res.status(400).json({ error: err.message });
  }
});

// ─── Daily Elevation: Scheduled Morning Notification (8 AM server time) ───────
// Uses a lightweight setInterval check instead of a cron dependency.
// For production, replace with a Firebase Cloud Scheduled Function or node-cron.
(function scheduleDailyElevation() {
  let lastSentDate = null;

  setInterval(async () => {
    const now = new Date();
    const dateKey = now.toDateString();
    // Fire once per day at or after 08:00 server time
    if (now.getHours() >= 8 && lastSentDate !== dateKey) {
      lastSentDate = dateKey;
      console.info(`[Daily Elevation] Sending morning notifications for ${dateKey}`);
      await sendDailyElevationNotifications();
    }
  }, 60 * 1000); // Check every minute
}());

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
