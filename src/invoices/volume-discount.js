/** Discount in percent by number of active members. */
const TIERS = [
  { from: 1, to: 9, percent: 0 },
  { from: 11, to: 49, percent: 10 },
  { from: 50, to: Infinity, percent: 20 },
];

export function findTier(seats) {
  return TIERS.find((tier) => seats >= tier.from && seats <= tier.to);
}
