import { NotFoundError, SubscriptionPausedError } from '../errors.js';
import { nextRenewalDate } from './renewal-date.js';

/** See docs/subscriptions.md. */
export function renewSubscription(store, id) {
  const subscription = store.subscriptions.get(id);
  if (!subscription) throw new NotFoundError('Subscription');
  if (subscription.status === 'paused') throw new SubscriptionPausedError();

  subscription.renewsOn = nextRenewalDate(subscription.renewsOn, subscription.billingDay);
  return subscription;
}
