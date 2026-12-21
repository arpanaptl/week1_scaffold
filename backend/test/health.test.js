const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

test('GET /api/health returns status ok and ISO timestamp', async () => {
  const server = app.listen(0);
  try {
    const address = server.address();
    const response = await fetch(`http://127.0.0.1:${address.port}/api/health`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(typeof body.timestamp, 'string');
    assert.equal(new Date(body.timestamp).toISOString(), body.timestamp);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
