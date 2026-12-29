import assert from 'node:assert/strict'
import { once } from 'node:events'
import type { Server } from 'node:http'
import { after, before, test } from 'node:test'

let server: Server | undefined
let baseUrl = ''

before(async () => {
  process.env.ACCESS_TOKEN_SECRET = 'test-only-access-secret'
  process.env.REFRESH_TOKEN_SECRET = 'test-only-refresh-secret'

  const { default: app } = await import('../src/app.js')
  const listeningServer = app.listen(0)
  server = listeningServer
  await once(listeningServer, 'listening')

  const address = listeningServer.address()
  if (!address || typeof address === 'string') {
    throw new Error('Test server did not bind to a TCP address')
  }
  baseUrl = `http://127.0.0.1:${address.port}`
})

after(async () => {
  if (!server) return

  await new Promise<void>((resolve, reject) => {
    server?.close((error) => (error ? reject(error) : resolve()))
  })
})

const postJson = (path: string, body: unknown) =>
  fetch(`${baseUrl}${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })

test('registration API returns field errors for invalid input', async () => {
  const response = await postJson('/api/auth/register', {
    name: 'A',
    email: 'not-an-email',
    password: 'short',
  })
  const result = (await response.json()) as {
    success: boolean
    message: string
    errors: Array<{ field: string }>
  }

  assert.equal(response.status, 400)
  assert.equal(result.success, false)
  assert.equal(result.message, 'Validation failed')
  assert.deepEqual(
    result.errors.map((error) => error.field),
    ['name', 'email', 'password'],
  )
})

test('login API rejects invalid credentials input before database access', async () => {
  const response = await postJson('/api/auth/login', {
    email: 'not-an-email',
    password: 'short',
  })
  const result = (await response.json()) as {
    success: boolean
    message: string
    errors: unknown[]
  }

  assert.equal(response.status, 400)
  assert.equal(result.success, false)
  assert.equal(result.message, 'Validation failed')
  assert.ok(result.errors.length > 0)
})
