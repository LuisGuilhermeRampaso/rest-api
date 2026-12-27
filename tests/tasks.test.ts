import request from 'supertest'
import { beforeAll, describe, expect, it } from 'vitest'
import app from '../src/app'

let token: string

beforeAll(async () => {
  const res = await request(app)
    .post('/api/v1/auth/register')
    .send({ name: 'Ana', email: 'ana@example.com', password: 'secret123' })
  token = res.body.data.token
})

function createTask(body: object) {
  return request(app).post('/api/v1/tasks').set('Authorization', `Bearer ${token}`).send(body)
}

function patchTask(id: string, body: object) {
  return request(app).patch(`/api/v1/tasks/${id}`).set('Authorization', `Bearer ${token}`).send(body)
}

describe('POST /tasks', () => {
  it('fills in the defaults for the fields that were not sent', async () => {
    const res = await createTask({ title: 'Pay the bill' })

    expect(res.status).toBe(201)
    expect(res.body.data).toMatchObject({ description: '', status: 'pending', priority: 'medium' })
  })
})

describe('PATCH /tasks/:id', () => {
  it('keeps the fields that were not sent', async () => {
    const created = await createTask({
      title: 'Pay the bill',
      description: 'Due on Friday',
      status: 'done',
      priority: 'high',
    })

    const res = await patchTask(created.body.data.id, { title: 'Pay the electricity bill' })

    expect(res.status).toBe(200)
    expect(res.body.data).toMatchObject({
      title: 'Pay the electricity bill',
      description: 'Due on Friday',
      status: 'done',
      priority: 'high',
    })
  })

  it('still rejects an invalid value', async () => {
    const created = await createTask({ title: 'Pay the bill' })
    const res = await patchTask(created.body.data.id, { status: 'archived' })

    expect(res.status).toBe(400)
  })
})
