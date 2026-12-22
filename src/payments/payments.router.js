import { Router } from 'express';
import { ValidationError } from '../errors.js';
import { chargeCard } from './payments.service.js';

export function paymentsRouter() {
  const router = Router();

  router.post('/charge', async (req, res) => {
    const { amount, cardToken } = req.body ?? {};
    if (!Number.isInteger(amount) || amount <= 0) throw new ValidationError('amount must be a positive integer (cents)');
    if (typeof cardToken !== 'string') throw new ValidationError('cardToken is required');

    res.status(201).json(await chargeCard({ amount, cardToken }));
  });

  return router;
}
