import { PaymentDeclinedError } from '../errors.js';
import { authorize } from './card-gateway.js';

/** See docs/payments.md. */
export async function chargeCard({ amount, cardToken }) {
  const result = await authorize({ amount, cardToken });
  if (!result.approved) throw new PaymentDeclinedError(result.reason);
  return { status: 'paid', amount, authorizationId: result.authorizationId };
}
