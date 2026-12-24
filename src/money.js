/** Money is an integer in cents: stops a wrong amount before it reaches a customer. */
export function assertCents(amount) {
  if (!Number.isInteger(amount)) throw new Error(`Not a whole number of cents: ${amount}`);
  return amount;
}
