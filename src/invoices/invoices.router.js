import { Router } from 'express';
import { issueInvoice } from './invoices.service.js';

export function invoicesRouter(store) {
  const router = Router();

  router.post('/:id/invoices', (req, res) => {
    res.status(201).json(issueInvoice(store, req.params.id));
  });

  return router;
}
