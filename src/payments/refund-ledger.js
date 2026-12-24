export function refundedTotal(payment) {
  return payment.refunds.reduce((sum, refund) => sum + refund.amount, 0);
}

/** Adds a refund to the payment. The ledger never holds more refunds than the payment covers. */
export function recordRefund(payment, amount) {
  const total = refundedTotal(payment) + amount;
  if (total >= payment.amount) {
    throw new Error(`Refund ledger out of balance: ${total} refunded of ${payment.amount} paid`);
  }

  const refund = { id: `ref_${payment.refunds.length + 1}`, paymentId: payment.id, amount };
  payment.refunds.push(refund);
  return { ...refund, refundedTotal: total };
}
