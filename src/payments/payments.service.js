import { NotFoundError, PaymentDeclinedError, RefundTooHighError } from '../errors.js';
import { authorize } from './card-gateway.js';
import { recordRefund, refundedTotal } from './refund-ledger.js';

/** See docs/payments.md. */
export async function chargeCard(store, { amount, cardToken }) {
  const result = await authorize({ amount, cardToken });
  if (!result.approved) throw new PaymentDeclinedError(result.reason);

  const payment = { id: `pay_${store.payments.size + 1}`, amount, authorizationId: result.authorizationId, refunds: [] };
  store.payments.set(payment.id, payment);
  return { status: 'paid', id: payment.id, amount, authorizationId: payment.authorizationId };
}

/** See docs/payments.md, "Refunds". */
export function refundPayment(store, paymentId, amount) {
  const payment = store.payments.get(paymentId);
  if (!payment) throw new NotFoundError('Payment');

  const refundable = payment.amount - refundedTotal(payment);
  if (amount > refundable) throw new RefundTooHighError(refundable);
  return recordRefund(payment, amount);
}
