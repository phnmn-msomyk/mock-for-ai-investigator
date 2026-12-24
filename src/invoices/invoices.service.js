import { NotFoundError } from '../errors.js';
import { taxFor } from './tax.js';
import { findTier } from './volume-discount.js';

function findActiveUser(store, id) {
  const user = store.users.get(id);
  return user?.active ? user : undefined;
}

/** See docs/invoices.md. */
export function issueInvoice(store, workspaceId) {
  const workspace = store.workspaces.get(workspaceId);
  if (!workspace) throw new NotFoundError('Workspace');

  const owner = findActiveUser(store, workspace.billingOwnerId);
  const seats = workspace.memberIds.filter((id) => findActiveUser(store, id)).length;
  const { percent } = findTier(seats);
  const amount = Math.round((seats * workspace.seatPrice * (100 - percent)) / 100);
  const invoice = {
    id: `inv_${store.invoices.length + 1}`,
    workspaceId,
    billedTo: { name: owner.name, email: owner.email },
    amount,
    tax: taxFor(workspace.country, amount),
  };
  store.invoices.push(invoice);
  return invoice;
}
