/** Tax by country of the workspace. */
const TAXES = {
  DE: { name: 'MwSt.', rate: 19 },
  FR: { name: 'TVA', rate: 20 },
  PL: { name: 'VAT', rate: 23 },
};

export function taxFor(country, amount) {
  const tax = TAXES[country];
  return { name: tax.name, amount: Math.round((amount * tax.rate) / 100) };
}
