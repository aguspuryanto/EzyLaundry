import express from 'express';
import { createServer as createViteServer } from 'vite';
import cors from 'cors';
import Stripe from 'stripe';
import admin from 'firebase-admin';
import path from 'path';

// Note: Ensure STRIPE_SECRET_KEY and FIREBASE_SERVICE_ACCOUNT are provided via Secrets.
// We'll initialize firebase admin defensively.
let firebaseApp: admin.app.App | null = null;
try {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    firebaseApp = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    console.log("Firebase Admin Initialized.");
  }
} catch (e) {
  console.warn("Could not initialize Firebase Admin SDK. Notifications may not work.");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Route: Create Payment Intent (Stripe)
  app.post('/api/create-payment-intent', async (req, res) => {
    try {
      const { amount, orderId } = req.body;
      const stripeKey = process.env.STRIPE_SECRET_KEY;
      
      if (!stripeKey) {
        // Fallback for simulation if no key is provided
        return res.status(200).json({ 
          clientSecret: 'mock_secret_for_testing_purposes',
          warning: 'No STRIPE_SECRET_KEY found. This is a mocked response.' 
        });
      }

      const stripe = new Stripe(stripeKey, { apiVersion: '2025-02-24.acacia' });
      
      // Amount is usually in IDR (which is a zero-decimal currency in Stripe, so amount is actual IDR value)
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount),
        currency: 'idr',
        metadata: { orderId },
      });
      
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error('Stripe error:', error.message);
      res.status(500).json({ error: error.message });
    }
  });

  // API Route: Send Push Notification (FCM)
  app.post('/api/send-notification', async (req, res) => {
    try {
      const { tokens, title, body, data } = req.body;
      
      if (!firebaseApp) {
         return res.status(200).json({ 
           success: true, 
           warning: "Notifications simulated since FIREBASE_SERVICE_ACCOUNT is absent." 
         });
      }

      if (!tokens || tokens.length === 0) {
        return res.status(400).json({ error: 'No tokens provided' });
      }

      const message = {
        notification: { title, body },
        data: data || {},
        tokens: tokens,
      };

      const response = await admin.messaging().sendEachForMulticast(message);
      res.json({ success: true, response });
    } catch (error: any) {
      console.error('FCM error:', error.message);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
