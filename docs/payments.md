# Card payments

`POST /api/payments/charge` charges a customer's card once.

## Rules

1. The issuing bank decides whether a charge is approved. We never override or retry its decision.
2. A declined card is a normal outcome of a payment, not a failure of the service. Typical reasons are insufficient funds and an expired card.
3. When the bank declines a card, the service raises `PaymentDeclinedError` and answers `402` with the code `card_declined`. No money is taken.
4. The customer sees that the card was declined and can try again with another card.
5. Declines are reported to Sentry together with other payment errors.
