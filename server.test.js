const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const server = require('./server');

let baseURL;

before(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  baseURL = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('Application is running', async () => {
  const res = await fetch(baseURL + '/');
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.service, 'shipcheck');
});

test('Health check is successful', async () => {
  const res = await fetch(baseURL + '/health');
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok' });
});

test('Invalid endpoint returns 404', async () => {
  const res = await fetch(baseURL + '/missing');
  assert.equal(res.status, 404);
});