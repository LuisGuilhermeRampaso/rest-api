import jwt from 'jsonwebtoken'
import request from 'supertest'
import { describe, expect, it } from 'vitest'
import app from '../src/app'

describe('authentication', () => {
  it('accepts the token returned by the registration', async () => {
    const registered = await request(app)
      .post('/api/v1/auth/register')
      .send({ name: 'Bruno', email: 'bruno@example.com', password: 'secret123' })

    const res = await request(app)
      .get('/api/v1/users/me')
      .set('Authorization', `Bearer ${registered.body.data.token}`)

    expect(res.status).toBe(200)
    expect(res.body.data.email).toBe('bruno@example.com')
  })

  it('rejects a token signed with another secret', async () => {
    const forged = jwt.sign({ userId: 'any', email: 'any@example.com' }, 'dev-secret-change-in-production')

    const res = await request(app).get('/api/v1/users/me').set('Authorization', `Bearer ${forged}`)

    expect(res.status).toBe(401)
  })
})
