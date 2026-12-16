import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createApp } from '../app.js'

let server
let baseUrl

before(async () => {
  server = createApp().listen(0, '127.0.0.1')
  await new Promise((resolve, reject) => {
    server.once('listening', resolve)
    server.once('error', reject)
  })
  baseUrl = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()))
  })
})

test('health endpoint reports database configuration and connection state honestly', async () => {
  const response = await fetch(`${baseUrl}/api/health`)
  const body = await response.json()

  assert.ok([200, 503].includes(response.status))
  assert.equal(typeof body.database.configured, 'boolean')
  assert.equal(typeof body.database.state, 'string')
  assert.equal(body.status === 'ok', body.database.configured && body.database.state === 'connected')
})

test('application requests report unavailable when MongoDB is not connected', async () => {
  const response = await fetch(`${baseUrl}/api/applications`)
  const body = await response.json()

  assert.equal(response.status, 503)
  assert.equal(body.error, 'Database is not connected')
})

test('application input validation runs before database access', async () => {
  const response = await fetch(`${baseUrl}/api/applications`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ company: '  ', status: 'Pending' }),
  })
  const body = await response.json()

  assert.equal(response.status, 400)
  assert.equal(body.error, 'Validation failed')
  assert.ok(body.details.some((message) => message.includes('Company')))
  assert.ok(body.details.some((message) => message.includes('Role')))
  assert.ok(body.details.some((message) => message.includes('Status')))
})

test('unknown routes return a JSON 404 response', async () => {
  const response = await fetch(`${baseUrl}/not-a-route`)
  const body = await response.json()

  assert.equal(response.status, 404)
  assert.match(body.error, /Route not found/)
})
