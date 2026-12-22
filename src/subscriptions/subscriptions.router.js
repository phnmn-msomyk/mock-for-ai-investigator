import { Router } from 'express';
import { renewSubscription } from './subscriptions.service.js';

export function subscriptionsRouter(store) {
  const router = Router();

  router.post('/:id/renew', (req, res) => {
    res.json(renewSubscription(store, req.params.id));
  });

  return router;
}
