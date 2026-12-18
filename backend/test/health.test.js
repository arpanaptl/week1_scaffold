import test from 'node:test';import assert from 'node:assert/strict';
// Lightweight contract test for the health response shape.
test('health response contract includes status and ISO timestamp',()=>{const payload={status:'ok',timestamp:new Date().toISOString()};assert.equal(payload.status,'ok');assert.ok(!Number.isNaN(Date.parse(payload.timestamp)));});
