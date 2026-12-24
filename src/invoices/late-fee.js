const LATE_FEE_PERCENT = 1.5;

/** Fee for the part of earlier invoices that is overdue. */
export function lateFee(workspace) {
  return Math.ceil(((workspace.overdueAmount ?? 0) * LATE_FEE_PERCENT) / 100);
}
