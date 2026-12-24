/** Discount in percent by number of active members. */
const TIERS = [
  { from: 0, to: 9, percent: 0 },
  { from: 10, to: 49, percent: 10 },
  { from: 50, to: Infinity, percent: 20 },
];

export function findTier(seats) {
  return TIERS.find((tier) => seats >= tier.from && seats <= tier.to);
}
