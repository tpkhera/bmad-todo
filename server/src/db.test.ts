import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import Database from 'better-sqlite3'
import type { Database as DatabaseType } from 'better-sqlite3'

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

describe('database schema', () => {
  let db: DatabaseType

  beforeAll(() => {
    db = new Database(':memory:')
    db.pragma('journal_mode = WAL')
    db.exec(SCHEMA)
  })

  afterAll(() => {
    db.close()
  })

  it('creates the tasks table', () => {
    const row = db
      .prepare(`SELECT name FROM sqlite_master WHERE type='table' AND name='tasks'`)
      .get() as { name: string } | undefined
    expect(row?.name).toBe('tasks')
  })

  it('has all required columns', () => {
    const columns = db.prepare(`PRAGMA table_info(tasks)`).all() as Array<{
      name: string
      type: string
      notnull: number
      dflt_value: string | null
      pk: number
    }>
    const colNames = columns.map((c) => c.name)
    expect(colNames).toContain('id')
    expect(colNames).toContain('text')
    expect(colNames).toContain('completed')
    expect(colNames).toContain('position')
    expect(colNames).toContain('created_at')
    expect(colNames).toContain('updated_at')
  })

  it('id is primary key with autoincrement', () => {
    const columns = db.prepare(`PRAGMA table_info(tasks)`).all() as Array<{
      name: string
      pk: number
    }>
    const idCol = columns.find((c) => c.name === 'id')
    expect(idCol?.pk).toBe(1)
  })

  it('completed defaults to 0', () => {
    const columns = db.prepare(`PRAGMA table_info(tasks)`).all() as Array<{
      name: string
      dflt_value: string | null
    }>
    const completedCol = columns.find((c) => c.name === 'completed')
    expect(completedCol?.dflt_value).toBe('0')
  })

  it('is idempotent — running schema twice does not throw', () => {
    expect(() => db.exec(SCHEMA)).not.toThrow()
  })

  it('enforces text NOT NULL', () => {
    expect(() =>
      db.prepare(`INSERT INTO tasks (text, position) VALUES (NULL, 1.0)`).run()
    ).toThrow()
  })

  it('enforces text length > 0', () => {
    expect(() =>
      db.prepare(`INSERT INTO tasks (text, position) VALUES ('', 1.0)`).run()
    ).toThrow()
  })

  it('enforces text length <= 255', () => {
    const longText = 'a'.repeat(256)
    expect(() =>
      db.prepare(`INSERT INTO tasks (text, position) VALUES (?, 1.0)`).run(longText)
    ).toThrow()
  })

  it('inserts a valid task successfully', () => {
    const result = db
      .prepare(`INSERT INTO tasks (text, position) VALUES (?, ?)`)
      .run('Buy milk', 1.0)
    expect(result.lastInsertRowid).toBeGreaterThan(0)
  })
})
