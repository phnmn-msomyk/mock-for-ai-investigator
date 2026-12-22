# billing-service

Small billing API that reports its errors to Sentry. Business rules are in [docs/](docs), an overview is in [CLAUDE.md](CLAUDE.md).

## Run

Requires Node.js 22 or newer.

```bash
npm install
SENTRY_DSN='https://...' npm start
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `SENTRY_DSN` | none | Sentry project DSN. Without it nothing is sent. |
| `SENTRY_ENVIRONMENT` | `production` | Environment on the events |
| `SENTRY_RELEASE` | `git rev-parse HEAD` | Release on the events, a full commit SHA |
| `PORT` | `4000` | HTTP port |

Commit and push before you send events: the release must be a commit that exists in the remote repository.

## Send errors

With the service running:

```bash
npm run trigger
```

It sends one failing request to each endpoint. The same endpoints also work normally:

```bash
curl -X POST localhost:4000/api/payments/charge -H 'content-type: application/json' -d '{"amount":4900,"cardToken":"tok_ok"}'
curl -X POST localhost:4000/api/subscriptions/sub_1/renew
curl -X POST localhost:4000/api/workspaces/ws_1/invoices
```

## Test

```bash
npm test
```
