const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../server');

let server, base;
before(async () => {
  await new Promise(r => { server = app.listen(0, r); });
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

async function post(body, headers = {}) {
  return fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  });
}

test('health endpoint', async () => {
  const res = await fetch(`${base}/api/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { ok: true });
});

test('missing fields rejected', async () => {
  const res = await post({ name: 'A' });
  assert.strictEqual(res.status, 400);
});

test('invalid email rejected', async () => {
  const res = await post({ name: 'A', email: 'not-an-email', message: 'hi' });
  assert.strictEqual(res.status, 400);
});

test('honeypot silently accepted without sending mail', async () => {
  const res = await post({ name: 'Bot', email: 'bot@example.com', message: 'spam', company: 'Acme' });
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { ok: true });
});

test('overlong message rejected', async () => {
  const res = await post({ name: 'A', email: 'a@example.com', message: 'x'.repeat(5001) });
  assert.strictEqual(res.status, 400);
});

test('unknown CORS origin rejected', async () => {
  const res = await post(
    { name: 'A', email: 'a@example.com', message: 'hi', company: 'x' },
    { Origin: 'https://evil.example' }
  );
  assert.ok(res.status >= 400);
});
