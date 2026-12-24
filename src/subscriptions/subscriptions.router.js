import { Router } from 'express';
import { pauseSubscription, resumeSubscription } from './pause.js';
import { renewSubscription } from './subscriptions.service.js';

export function subscriptionsRouter(store) {
  const router = Router();

  router.post('/:id/renew', (req, res) => {
    res.json(renewSubscription(store, req.params.id));
  });

  router.post('/:id/pause', (req, res) => {
    res.json(pauseSubscription(store, req.params.id));
  });

  router.post('/:id/resume', (req, res) => {
    res.json(resumeSubscription(store, req.params.id));
  });

  return router;
}
