import Database from 'better-sqlite3'
import type { Database as DatabaseType } from 'better-sqlite3'
import { resolve } from 'node:path'

const dbPath = resolve(process.env['DB_PATH'] ?? 'data/bmad-todo.db')

const db: DatabaseType = new Database(dbPath)

db.pragma('journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL CHECK(length(text) <= 255 AND length(text) > 0),
    completed INTEGER NOT NULL DEFAULT 0,
    position REAL NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`)

export { db }
