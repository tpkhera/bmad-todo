import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import express from 'express'
import request from 'supertest'
import Database from 'better-sqlite3'
import type { Database as DatabaseType } from 'better-sqlite3'
import { createTasksRouter } from './tasks.js'
import type { Task } from '../types/task.js'

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL CHECK(length(text) <= 255 AND length(text) > 0),
    completed INTEGER NOT NULL DEFAULT 0,
    position REAL NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`

let db: DatabaseType
let app: express.Express

beforeAll(() => {
  db = new Database(':memory:')
  db.pragma('journal_mode = WAL')
  db.exec(SCHEMA)
  app = express()
  app.use(express.json())
  app.use('/api', createTasksRouter(db))
})

afterAll(() => {
  db.close()
})

describe('GET /api/tasks', () => {
  it('returns 200 with empty data array when no tasks', async () => {
    const res = await request(app).get('/api/tasks')
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ data: [] })
  })

  it('returns tasks ordered by position ASC', async () => {
    db.prepare('INSERT INTO tasks (text, position) VALUES (?, ?)').run('Task B', 2.0)
    db.prepare('INSERT INTO tasks (text, position) VALUES (?, ?)').run('Task A', 1.0)
    const res = await request(app).get('/api/tasks')
    expect(res.status).toBe(200)
    const tasks = res.body.data as Task[]
    expect(tasks[0].text).toBe('Task A')
    expect(tasks[1].text).toBe('Task B')
    db.exec('DELETE FROM tasks')
  })
})

describe('POST /api/tasks', () => {
  it('creates a task and returns 201 with task data', async () => {
    const res = await request(app).post('/api/tasks').send({ text: 'Buy milk' })
    expect(res.status).toBe(201)
    const task = res.body.data as Task
    expect(task.text).toBe('Buy milk')
    expect(task.completed).toBe(false)
    expect(task.position).toBe(1)
    expect(task.id).toBeGreaterThan(0)
    expect(task.created_at).toBeTruthy()
    expect(task.updated_at).toBeTruthy()
    db.exec('DELETE FROM tasks')
  })

  it('sets position to max + 1 when tasks exist', async () => {
    db.prepare('INSERT INTO tasks (text, position) VALUES (?, ?)').run('First', 3.0)
    const res = await request(app).post('/api/tasks').send({ text: 'Second' })
    expect(res.status).toBe(201)
    expect((res.body.data as Task).position).toBe(4)
    db.exec('DELETE FROM tasks')
  })
})

describe('PATCH /api/tasks/reorder', () => {
  it('updates positions and returns all tasks ordered by position ASC', async () => {
    const r1 = db.prepare('INSERT INTO tasks (text, position) VALUES (?, ?)').run('Alpha', 1.0)
    const r2 = db.prepare('INSERT INTO tasks (text, position) VALUES (?, ?)').run('Beta', 2.0)
    const id1 = Number(r1.lastInsertRowid)
    const id2 = Number(r2.lastInsertRowid)

    const res = await request(app)
      .patch('/api/tasks/reorder')
      .send({ tasks: [{ id: id1, position: 2.0 }, { id: id2, position: 1.0 }] })

    expect(res.status).toBe(200)
    const tasks = res.body.data as Task[]
    expect(tasks[0].id).toBe(id2)
    expect(tasks[1].id).toBe(id1)
    db.exec('DELETE FROM tasks')
  })
})

describe('PATCH /api/tasks/:id', () => {
  it('updates completed and returns updated task', async () => {
    const r = db.prepare('INSERT INTO tasks (text, position) VALUES (?, ?)').run('Do laundry', 1.0)
    const id = Number(r.lastInsertRowid)

    const res = await request(app)
      .patch(`/api/tasks/${id}`)
      .send({ completed: true })

    expect(res.status).toBe(200)
    const task = res.body.data as Task
    expect(task.completed).toBe(true)
    expect(task.id).toBe(id)
    db.exec('DELETE FROM tasks')
  })

  it('updates text and returns updated task', async () => {
    const r = db.prepare('INSERT INTO tasks (text, position) VALUES (?, ?)').run('Old text', 1.0)
    const id = Number(r.lastInsertRowid)

    const res = await request(app)
      .patch(`/api/tasks/${id}`)
      .send({ text: 'New text' })

    expect(res.status).toBe(200)
    expect((res.body.data as Task).text).toBe('New text')
    db.exec('DELETE FROM tasks')
  })
})

describe('DELETE /api/tasks/:id', () => {
  it('deletes task and returns { id }', async () => {
    const r = db.prepare('INSERT INTO tasks (text, position) VALUES (?, ?)').run('To delete', 1.0)
    const id = Number(r.lastInsertRowid)

    const res = await request(app).delete(`/api/tasks/${id}`)
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ data: { id } })

    const row = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id)
    expect(row).toBeUndefined()
  })
})

describe('POST /api/tasks — validation', () => {
  it('returns 400 when text is empty string', async () => {
    const res = await request(app).post('/api/tasks').send({ text: '' })
    expect(res.status).toBe(400)
    expect(res.body).toEqual({ error: 'Task text is required' })
  })

  it('returns 400 when text is missing', async () => {
    const res = await request(app).post('/api/tasks').send({})
    expect(res.status).toBe(400)
    expect(res.body).toEqual({ error: 'Task text is required' })
  })

  it('returns 400 when text exceeds 255 characters', async () => {
    const res = await request(app).post('/api/tasks').send({ text: 'a'.repeat(256) })
    expect(res.status).toBe(400)
    expect(res.body).toEqual({ error: 'Task text must not exceed 255 characters' })
  })

  it('strips HTML tags from text before storing', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ text: '<b>Buy milk</b>' })
    expect(res.status).toBe(201)
    expect((res.body.data as Task).text).toBe('Buy milk')
    db.exec('DELETE FROM tasks')
  })
})

describe('PATCH /api/tasks/:id — 404', () => {
  it('returns 404 when task does not exist', async () => {
    const res = await request(app).patch('/api/tasks/99999').send({ completed: true })
    expect(res.status).toBe(404)
    expect(res.body).toEqual({ error: 'Task not found' })
  })
})

describe('errorHandler middleware', () => {
  it('returns 500 with safe message on unhandled error', async () => {
    const testApp = express()
    testApp.use(express.json())
    testApp.get('/boom', () => { throw new Error('secret details') })
    const { errorHandler } = await import('../middleware/errorHandler.js')
    testApp.use(errorHandler)
    const res = await request(testApp).get('/boom')
    expect(res.status).toBe(500)
    expect(res.body).toEqual({ error: 'Internal server error' })
    expect(JSON.stringify(res.body)).not.toContain('secret details')
  })
})
