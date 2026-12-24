import { Router } from 'express';
import { ValidationError } from '../errors.js';
import { chargeCard, refundPayment } from './payments.service.js';

export function paymentsRouter(store) {
  const router = Router();

  router.post('/charge', async (req, res) => {
    const { amount, cardToken } = req.body ?? {};
    if (!Number.isInteger(amount) || amount <= 0) throw new ValidationError('amount must be a positive integer (cents)');
    if (typeof cardToken !== 'string') throw new ValidationError('cardToken is required');

    res.status(201).json(await chargeCard(store, { amount, cardToken }));
  });

  router.post('/:id/refunds', (req, res) => {
    const { amount } = req.body ?? {};
    if (!Number.isInteger(amount) || amount <= 0) throw new ValidationError('amount must be a positive integer (cents)');

    res.status(201).json(refundPayment(store, req.params.id, amount));
  });

  return router;
}
