const test = require('node:test');
const assert = require('node:assert/strict');

test('health payload shape', () => {
  const payload = { status: 'ok', service: 'newshub-api' };
  assert.equal(payload.status, 'ok');
  assert.equal(payload.service, 'newshub-api');
});
