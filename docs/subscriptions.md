# Monthly subscriptions

`POST /api/subscriptions/:id/renew` moves a subscription to its next monthly renewal date.

## Rules

1. The billing day is the day of the month on which the customer first subscribed. Customers can subscribe on any day.
2. A subscription renews on its billing day.
3. Every active subscription renews exactly once in every calendar month. No month is skipped, and no month has two renewals.
4. The billing day never changes during the life of a subscription.
5. Access to the product continues without a break from one renewal to the next.

## Pausing

`POST /api/subscriptions/:id/pause` and `POST /api/subscriptions/:id/resume`.

1. A customer can pause a subscription at any time. A paused subscription has no renewal date and is not charged.
2. A renewal of a paused subscription answers `409` with the code `subscription_paused`.
3. A resumed subscription renews next on the first billing day after the day it was resumed.
