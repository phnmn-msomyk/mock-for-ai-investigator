#!/usr/bin/env bash
# Sends one failing request to each endpoint of a running service.
set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost:4000}"

post() {
  local user="$1" path="$2" body="${3:-}"
  [ -n "$body" ] || body='{}'
  echo "POST $path"
  curl -sS -X POST "$BASE_URL$path" \
    -H 'content-type: application/json' -H "x-user-id: $user" \
    -d "$body" -w '\n  HTTP %{http_code}\n'
}

post usr_101 /api/payments/charge '{"amount":4900,"cardToken":"tok_insufficient_funds"}'
post usr_103 /api/subscriptions/sub_2/renew
post usr_103 /api/workspaces/ws_2/invoices
