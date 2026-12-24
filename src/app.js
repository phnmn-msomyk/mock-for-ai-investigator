import * as Sentry from '@sentry/node';
import express from 'express';
import { PaymentDeclinedError } from './errors.js';
import { invoicesRouter } from './invoices/invoices.router.js';
import { paymentsRouter } from './payments/payments.router.js';
import { createStore } from './store.js';
import { subscriptionsRouter } from './subscriptions/subscriptions.router.js';

export function createApp(store = createStore()) {
  const app = express();
  app.use(express.json());

  // The gateway authenticates the caller and passes an opaque user id.
  app.use((req, _res, next) => {
    const userId = req.get('x-user-id');
    if (userId) Sentry.setUser({ id: userId });
    next();
  });

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/api/payments', paymentsRouter(store));
  app.use('/api/subscriptions', subscriptionsRouter(store));
  app.use('/api/workspaces', invoicesRouter(store));

  // Sentry's Express integration only reports 5xx errors.
  app.use((err, _req, _res, next) => {
    if (err instanceof PaymentDeclinedError) Sentry.captureException(err);
    next(err);
  });

  app.use((err, _req, res, _next) => {
    const status = err.status ?? 500;
    res.status(status).json({
      code: err.code ?? 'internal_error',
      message: status < 500 ? err.message : 'Something went wrong',
    });
  });

  return app;
}
