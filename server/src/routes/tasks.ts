import { Router } from 'express'
import type { Database } from 'better-sqlite3'
import { toTask } from '../types/task.js'
import type { TaskRow } from '../types/task.js'
import { validateTask } from '../middleware/validate.js'

export const createTasksRouter = (db: Database) => {
  const router = Router()

  // GET /api/tasks — list all, ordered by position ASC
  router.get('/tasks', (_req, res) => {
    const rows = db.prepare('SELECT * FROM tasks ORDER BY position ASC').all() as TaskRow[]
    res.json({ data: rows.map(toTask) })
  })

  // POST /api/tasks — create a new task
  router.post('/tasks', validateTask, (req, res) => {
    const { text } = req.body as { text: unknown }
    const maxRow = db
      .prepare('SELECT MAX(position) as max_pos FROM tasks')
      .get() as { max_pos: number | null }
    const position = (maxRow.max_pos ?? 0) + 1

    const result = db
      .prepare('INSERT INTO tasks (text, position) VALUES (?, ?)')
      .run(text as string, position)

    const created = db
      .prepare('SELECT * FROM tasks WHERE id = ?')
      .get(result.lastInsertRowid) as TaskRow

    res.status(201).json({ data: toTask(created) })
  })

  // PATCH /api/tasks/reorder — batch update positions (must be before /:id)
  router.patch('/tasks/reorder', (req, res) => {
    const body = req.body as { tasks?: unknown }
    if (!Array.isArray(body.tasks)) {
      res.status(400).json({ error: 'tasks must be an array' })
      return
    }
    const tasks = body.tasks as Array<{ id: number; position: number }>
    for (const item of tasks) {
      if (
        typeof item !== 'object' || item === null ||
        !Number.isFinite(Number(item.id)) ||
        typeof item.position !== 'number' || !Number.isFinite(item.position)
      ) {
        res.status(400).json({ error: 'Each task must have a numeric id and finite position' })
        return
      }
    }

    const updatePos = db.prepare('UPDATE tasks SET position = ? WHERE id = ?')
    const reorderAll = db.transaction(
      (items: Array<{ id: number; position: number }>) => {
        for (const t of items) {
          updatePos.run(t.position, t.id)
        }
      },
    )
    reorderAll(tasks)

    const rows = db.prepare('SELECT * FROM tasks ORDER BY position ASC').all() as TaskRow[]
    res.json({ data: rows.map(toTask) })
  })

  // PATCH /api/tasks/:id — update text, completed, or position
  router.patch('/tasks/:id', (req, res) => {
    const id = Number(req.params['id'])
    if (!Number.isFinite(id)) {
      res.status(400).json({ error: 'Invalid task ID' })
      return
    }
    const body = req.body as Record<string, unknown>

    if (body['text'] !== undefined) {
      if (typeof body['text'] !== 'string') {
        res.status(400).json({ error: 'Task text is required' })
        return
      }
      const sanitizedText = (body['text'] as string).replace(/<[^>]*>?/gm, '').trim()
      if (!sanitizedText) {
        res.status(400).json({ error: 'Task text is required' })
        return
      }
      if (sanitizedText.length > 255) {
        res.status(400).json({ error: 'Task text must not exceed 255 characters' })
        return
      }
      body['text'] = sanitizedText
    }
    if (
      body['position'] !== undefined &&
      (typeof body['position'] !== 'number' || !Number.isFinite(body['position'] as number))
    ) {
      res.status(400).json({ error: 'position must be a finite number' })
      return
    }

    const sets: string[] = []
    const values: unknown[] = []

    if (body['text'] !== undefined) {
      sets.push('text = ?')
      values.push(body['text'])  // already sanitized above
    }
    if (body['completed'] !== undefined) {
      sets.push('completed = ?')
      values.push(body['completed'] ? 1 : 0)
    }
    if (body['position'] !== undefined) {
      sets.push('position = ?')
      values.push(body['position'])
    }

    sets.push("updated_at = datetime('now')")
    values.push(id)

    db.prepare(`UPDATE tasks SET ${sets.join(', ')} WHERE id = ?`).run(...values)

    const updated = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as TaskRow | undefined
    if (!updated) {
      res.status(404).json({ error: 'Task not found' })
      return
    }
    res.json({ data: toTask(updated) })
  })

  // DELETE /api/tasks/:id
  router.delete('/tasks/:id', (req, res) => {
    const id = Number(req.params['id'])
    if (!Number.isFinite(id)) {
      res.status(400).json({ error: 'Invalid task ID' })
      return
    }
    const result = db.prepare('DELETE FROM tasks WHERE id = ?').run(id)
    if (result.changes === 0) {
      res.status(404).json({ error: 'Task not found' })
      return
    }
    res.json({ data: { id } })
  })

  return router
}
