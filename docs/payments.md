# Card payments

`POST /api/payments/charge` charges a customer's card once.

## Rules

1. The issuing bank decides whether a charge is approved. We never override or retry its decision.
2. A declined card is a normal outcome of a payment, not a failure of the service. Typical reasons are insufficient funds and an expired card.
3. When the bank declines a card, the service raises `PaymentDeclinedError` and answers `402` with the code `card_declined`. No money is taken.
4. The customer sees that the card was declined and can try again with another card.
5. Declines are reported to Sentry together with other payment errors.
6. We wait two seconds for the card processor. Without an answer nobody knows whether money was taken, so the service answers `503` with the code `payment_unconfirmed`, and the customer is asked not to pay again until support has checked the payment.

## Refunds

`POST /api/payments/:id/refunds` returns money to the card that was charged.

1. A payment can be refunded in full, or in several parts.
2. All refunds of a payment together never exceed the amount paid.
3. A request for more than what is left to refund answers `422` with the code `refund_too_high`.
