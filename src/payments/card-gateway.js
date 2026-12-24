import { setTimeout as sleep } from 'node:timers/promises';

const ANSWER_WITHIN_MS = 2000;

/** Local stand-in for the card processor. The token decides the bank's answer. */
const DECLINES = {
  tok_insufficient_funds: 'insufficient_funds',
  tok_expired: 'expired_card',
};

async function askProcessor({ amount, cardToken }) {
  if (cardToken === 'tok_slow') await sleep(10 * ANSWER_WITHIN_MS, undefined, { ref: false });
  const reason = DECLINES[cardToken];
  if (reason) return { approved: false, reason };
  return { approved: true, authorizationId: `auth_${Date.now()}`, amount };
}

/** Asks the card processor once and stops waiting after two seconds. */
export async function authorize(charge) {
  const noAnswer = sleep(ANSWER_WITHIN_MS, { approved: false, reason: 'no_answer' });
  return Promise.race([askProcessor(charge), noAnswer]);
}
