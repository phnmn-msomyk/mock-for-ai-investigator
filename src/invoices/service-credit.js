/** Credit for downtime, taken off the next invoice: a share of the previous one. */
export function serviceCredit(store, workspace) {
  const previous = store.invoices.findLast((invoice) => invoice.workspaceId === workspace.id);
  if (!previous || !workspace.creditPercent) return 0;
  return (previous.amount * workspace.creditPercent) / 100;
}
