# billing-service

HTTP service for card payments, monthly subscriptions and workspace invoices. Node.js, Express 5, plain JavaScript (ES modules, no build step). Data is in memory.

## Business rules

The documents in `docs/` are the source of truth for intended behavior. Read the one for the flow you work on:

| Flow | Endpoint | Rules | Code |
| --- | --- | --- | --- |
| Card payment | `POST /api/payments/charge` | [docs/payments.md](docs/payments.md) | `src/payments/` |
| Refund | `POST /api/payments/:id/refunds` | [docs/payments.md](docs/payments.md) | `src/payments/` |
| Subscription renewal | `POST /api/subscriptions/:id/renew` | [docs/subscriptions.md](docs/subscriptions.md) | `src/subscriptions/` |
| Pause, resume | `POST /api/subscriptions/:id/pause`, `/resume` | [docs/subscriptions.md](docs/subscriptions.md) | `src/subscriptions/` |
| Workspace invoice | `POST /api/workspaces/:id/invoices` | [docs/invoices.md](docs/invoices.md) | `src/invoices/` |

If the documents do not answer a product question, do not invent a rule: ask the product owner.

## Conventions

- Routers validate input and set the response. Business logic lives in `*.service.js`.
- Errors a client can act on extend `AppError` (`src/errors.js`) and carry an HTTP status and a stable `code`. Anything else becomes a 500 with a generic message.
- Money is an integer in cents. Dates are `YYYY-MM-DD` in UTC.
- Tests use `node:test`: `npm test`.

## Monitoring

Errors go to Sentry (`src/instrument.js`). The release is the full commit SHA. Users are identified only by their opaque id.
