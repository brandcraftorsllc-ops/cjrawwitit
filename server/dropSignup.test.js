import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createRateLimit } from './middleware/rateLimit.js';
import { createDropSignupHandler } from './routes/dropSignup.js';

const env = { SMTP_HOST: 'h', SMTP_PORT: '587', SMTP_USER: 'u', SMTP_PASS: 'p', MAIL_FROM: 'a@b.co', MAIL_TO: 'c@d.co' };

async function call(options, body, method = 'POST') {
  const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; } };
  await createDropSignupHandler({ rateLimit: () => true, env, send: async () => {}, ...options })({ method, headers: {}, body }, res);
  return res;
}

test('sends a cleaned signup', async () => {
  let sent;
  const res = await call({ send: async (s) => { sent = s; } }, { email: ' a@b.com\r\n', phone: '<b>737</b>' });
  assert.equal(res.code, 200);
  assert.equal(sent.email, 'a@b.com');
  assert.equal(sent.phone, 'b737/b');
});
test('rejects a bad email, bad body and wrong method', async () => {
  assert.equal((await call({}, { email: 'nope' })).code, 400);
  assert.equal((await call({}, undefined)).code, 400);
  assert.equal((await call({}, {}, 'GET')).code, 405);
});
test('never reports success when email is not configured or fails', async () => {
  assert.equal((await call({ env: {} }, { email: 'a@b.com' })).code, 503);
  assert.equal((await call({ send: async () => { throw new Error('down'); } }, { email: 'a@b.com' })).code, 502);
});
test('honeypot submissions are not sent', async () => {
  let sent = false;
  await call({ send: async () => { sent = true; } }, { email: 'a@b.com', website: 'x' });
  assert.equal(sent, false);
});
test('rate limit blocks, then resets', async () => {
  let time = 0;
  const allow = createRateLimit({ limit: 2, windowMs: 100, now: () => time });
  assert.deepEqual([allow('a'), allow('a'), allow('a'), allow('b')], [true, true, false, true]);
  time = 100;
  assert.equal(allow('a'), true);
  assert.equal((await call({ rateLimit: () => false }, { email: 'a@b.com' })).code, 429);
});
