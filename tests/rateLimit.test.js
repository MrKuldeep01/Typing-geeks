import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import test from 'node:test'
import { createHandler } from '../server/apiPlugin.js'
import { clientIp, createRateLimiter } from '../server/rateLimit.js'

function fakeRequest(body, headers = {}) {
  const req = Readable.from([JSON.stringify(body)])
  return Object.assign(req, { method: 'POST', headers, socket: { remoteAddress: '10.0.0.1' } })
}

function fakeResponse() {
  const headers = {}
  return {
    headers,
    setHeader: (name, value) => (headers[name] = value),
    end(payload) {
      this.body = JSON.parse(payload)
    },
  }
}

const body = { topic: 'Chess', wordCount: 50, difficulty: 'normal' }

test('allows `limit` calls per ip per window, then blocks; other ips unaffected', (t) => {
  t.mock.timers.enable({ apis: ['Date', 'setInterval'], now: 1_000_000 })
  const limit = createRateLimiter({ limit: 3, windowMs: 60_000 })
  for (let i = 0; i < 3; i++) assert.equal(limit('a').success, true)
  const blocked = limit('a')
  assert.equal(blocked.success, false)
  assert.equal(blocked.reset, 1_060_000)
  assert.equal(limit('b').success, true)
  t.mock.timers.tick(60_001)
  assert.equal(limit('a').success, true)
})

test('client ip prefers first x-forwarded-for entry', () => {
  assert.equal(clientIp({ headers: { 'x-forwarded-for': '1.2.3.4, 5.6.7.8' }, socket: {} }), '1.2.3.4')
  assert.equal(clientIp({ headers: {}, socket: { remoteAddress: '9.9.9.9' } }), '9.9.9.9')
})

test('11th call from the same ip gets 429 with retry-after', async () => {
  const handler = createHandler({ model: 'm' }, createRateLimiter({ limit: 10 }))
  const call = async () => {
    const res = fakeResponse()
    await handler(fakeRequest(body), res)
    return res
  }
  // First 10 pass the limiter (then fail at the AI step only because no key is set).
  for (let i = 0; i < 10; i++) assert.equal((await call()).statusCode, 500)
  const res = await call()
  assert.equal(res.statusCode, 429)
  assert.ok(Number(res.headers['retry-after']) > 0)
})
