import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createApp } from '../src/app.js';
import { issueInvoice } from '../src/invoices/invoices.service.js';
import { findTier } from '../src/invoices/volume-discount.js';
import { createStore } from '../src/store.js';

let server;
let baseUrl;

before(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => server.close());

async function post(path, body = {}) {
  const res = await fetch(baseUrl + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
}

test('charges an approved card', async () => {
  const res = await post('/api/payments/charge', { amount: 4900, cardToken: 'tok_ok' });
  assert.equal(res.status, 201);
  assert.equal(res.body.status, 'paid');
});

test('answers 402 when the bank declines the card', async () => {
  const res = await post('/api/payments/charge', { amount: 4900, cardToken: 'tok_insufficient_funds' });
  assert.equal(res.status, 402);
  assert.equal(res.body.code, 'card_declined');
});

test('refunds a part of a payment', async () => {
  const { body: payment } = await post('/api/payments/charge', { amount: 4900, cardToken: 'tok_ok' });
  const res = await post(`/api/payments/${payment.id}/refunds`, { amount: 1500 });
  assert.equal(res.status, 201);
  assert.equal(res.body.refundedTotal, 1500);
});

test('answers 422 when the refund is higher than the payment', async () => {
  const { body: payment } = await post('/api/payments/charge', { amount: 4900, cardToken: 'tok_ok' });
  const res = await post(`/api/payments/${payment.id}/refunds`, { amount: 5000 });
  assert.equal(res.status, 422);
  assert.equal(res.body.code, 'refund_too_high');
});

test('renews a subscription on its billing day', async () => {
  const res = await post('/api/subscriptions/sub_1/renew');
  assert.equal(res.status, 200);
  assert.equal(res.body.renewsOn, '2027-02-15');
});

test('issues an invoice to the billing owner', async () => {
  const res = await post('/api/workspaces/ws_1/invoices');
  assert.equal(res.status, 201);
  assert.deepEqual(res.body.billedTo, { name: 'Olena', email: 'olena@example.com' });
  assert.equal(res.body.amount, 1200);
  assert.deepEqual(res.body.tax, { name: 'VAT', amount: 276 });
});

test('gives a volume discount to a large workspace', () => {
  const store = createStore();
  const memberIds = Array.from({ length: 12 }, (_, i) => `usr_${200 + i}`);
  for (const id of memberIds) store.users.set(id, { id, name: id, email: `${id}@example.com`, active: true });
  store.workspaces.set('ws_3', { id: 'ws_3', name: 'Fabrikam', country: 'DE', billingOwnerId: 'usr_200', memberIds, seatPrice: 1200 });
  assert.equal(issueInvoice(store, 'ws_3').amount, 12960);
});

test('refunds a payment in full', async () => {
  const { body: payment } = await post('/api/payments/charge', { amount: 4900, cardToken: 'tok_ok' });
  const res = await post(`/api/payments/${payment.id}/refunds`, { amount: 4900 });
  assert.equal(res.status, 201);
  assert.equal(res.body.refundedTotal, 4900);
});

test('gives the volume discount from 10 members', () => {
  assert.equal(findTier(9).percent, 0);
  assert.equal(findTier(10).percent, 10);
  assert.equal(findTier(50).percent, 20);
});

test('does not renew a paused subscription', async () => {
  const paused = await post('/api/subscriptions/sub_1/pause');
  assert.equal(paused.body.status, 'paused');
  assert.equal(paused.body.renewsOn, null);

  const renewal = await post('/api/subscriptions/sub_1/renew');
  assert.equal(renewal.status, 409);
  assert.equal(renewal.body.code, 'subscription_paused');

  const resumed = await post('/api/subscriptions/sub_1/resume');
  assert.equal(resumed.body.status, 'active');
});

test('takes a service credit off the next invoice, once', () => {
  const store = createStore();
  issueInvoice(store, 'ws_1');
  store.workspaces.get('ws_1').creditPercent = 25;
  assert.equal(issueInvoice(store, 'ws_1').amount, 900);
  assert.equal(issueInvoice(store, 'ws_1').amount, 1200);
});

test('adds a late fee for overdue invoices', () => {
  const store = createStore();
  store.workspaces.get('ws_1').overdueAmount = 1230;
  assert.equal(issueInvoice(store, 'ws_1').amount, 1219);
});
