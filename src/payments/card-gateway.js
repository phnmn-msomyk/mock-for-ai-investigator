/** Local stand-in for the card processor. The token decides the bank's answer. */
const DECLINES = {
  tok_insufficient_funds: 'insufficient_funds',
  tok_expired: 'expired_card',
};

export async function authorize({ amount, cardToken }) {
  const reason = DECLINES[cardToken];
  if (reason) return { approved: false, reason };
  return { approved: true, authorizationId: `auth_${Date.now()}`, amount };
}
