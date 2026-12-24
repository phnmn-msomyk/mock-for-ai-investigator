import { NotFoundError } from '../errors.js';

function findSubscription(store, id) {
  const subscription = store.subscriptions.get(id);
  if (!subscription) throw new NotFoundError('Subscription');
  return subscription;
}

/** See docs/subscriptions.md, "Pausing". */
export function pauseSubscription(store, id) {
  const subscription = findSubscription(store, id);
  subscription.status = 'paused';
  subscription.renewsOn = null;
  return subscription;
}

/** See docs/subscriptions.md, "Pausing". */
export function resumeSubscription(store, id) {
  const subscription = findSubscription(store, id);
  subscription.status = 'active';
  return subscription;
}
