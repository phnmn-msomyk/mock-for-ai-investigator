/** Next renewal date (YYYY-MM-DD) of a monthly subscription. */
export function nextRenewalDate(renewsOn, billingDay) {
  const [year, month] = renewsOn.split('-').map(Number);
  const nextYear = month === 12 ? year + 1 : year;
  const nextMonth = month === 12 ? 1 : month + 1;

  const date = new Date(Date.UTC(nextYear, nextMonth - 1, billingDay));
  if (date.getUTCDate() !== billingDay) {
    throw new RangeError(`Invalid renewal date: ${nextYear}-${nextMonth}-${billingDay}`);
  }
  return date.toISOString().slice(0, 10);
}
