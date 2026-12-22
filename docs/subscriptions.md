# Monthly subscriptions

`POST /api/subscriptions/:id/renew` moves a subscription to its next monthly renewal date.

## Rules

1. The billing day is the day of the month on which the customer first subscribed. Customers can subscribe on any day.
2. A subscription renews on its billing day.
3. Every active subscription renews exactly once in every calendar month. No month is skipped, and no month has two renewals.
4. The billing day never changes during the life of a subscription.
5. Access to the product continues without a break from one renewal to the next.
