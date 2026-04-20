import { vi, describe, it, expect, beforeEach } from 'vitest'
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  reorderTasks,
  ApiError,
} from './tasks'
import type { Task } from '../types/task'

const mockTask: Task = {
  id: 1,
  text: 'Buy milk',
  completed: false,
  position: 1,
  created_at: '2026-04-20 10:00:00',
  updated_at: '2026-04-20 10:00:00',
}

const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

const okResponse = (data: unknown) => ({
  ok: true,
  json: async () => ({ data }),
})

const errorResponse = (status: number, error: string) => ({
  ok: false,
  status,
  json: async () => ({ error }),
})

beforeEach(() => mockFetch.mockReset())

describe('getTasks', () => {
  it('returns Task[] on success', async () => {
    mockFetch.mockResolvedValueOnce(okResponse([mockTask]))
    const tasks = await getTasks()
    expect(tasks).toHaveLength(1)
    expect(tasks[0].text).toBe('Buy milk')
    expect(mockFetch).toHaveBeenCalledWith('/api/tasks', expect.objectContaining({}))
  })

  it('throws ApiError on failure', async () => {
    mockFetch.mockResolvedValueOnce(errorResponse(500, 'Internal server error'))
    let err: unknown
    try { await getTasks() } catch (e) { err = e }
    expect(err).toBeInstanceOf(ApiError)
    expect((err as ApiError).message).toBe('Internal server error')
  })
})

describe('createTask', () => {
  it('posts text and returns created Task', async () => {
    mockFetch.mockResolvedValueOnce(okResponse(mockTask))
    const task = await createTask('Buy milk')
    expect(task.text).toBe('Buy milk')
    expect(mockFetch).toHaveBeenCalledWith(
      '/api/tasks',
      expect.objectContaining({ method: 'POST', body: JSON.stringify({ text: 'Buy milk' }) }),
    )
  })

  it('throws ApiError with server message on 400', async () => {
    mockFetch.mockResolvedValueOnce(errorResponse(400, 'Task text is required'))
    await expect(createTask('')).rejects.toThrow('Task text is required')
  })
})

describe('updateTask', () => {
  it('sends PATCH with patch body and returns updated Task', async () => {
    const updated = { ...mockTask, completed: true }
    mockFetch.mockResolvedValueOnce(okResponse(updated))
    const task = await updateTask(1, { completed: true })
    expect(task.completed).toBe(true)
    expect(mockFetch).toHaveBeenCalledWith(
      '/api/tasks/1',
      expect.objectContaining({ method: 'PATCH', body: JSON.stringify({ completed: true }) }),
    )
  })

  it('throws ApiError on 404', async () => {
    mockFetch.mockResolvedValueOnce(errorResponse(404, 'Task not found'))
    await expect(updateTask(999, { completed: true })).rejects.toThrow('Task not found')
  })
})

describe('deleteTask', () => {
  it('sends DELETE and returns { id }', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ id: 1 }))
    const result = await deleteTask(1)
    expect(result).toEqual({ id: 1 })
    expect(mockFetch).toHaveBeenCalledWith(
      '/api/tasks/1',
      expect.objectContaining({ method: 'DELETE' }),
    )
  })
})

describe('reorderTasks', () => {
  it('sends PATCH /reorder and returns Task[]', async () => {
    const reordered = [mockTask]
    mockFetch.mockResolvedValueOnce(okResponse(reordered))
    const tasks = await reorderTasks([{ id: 1, position: 2.0 }])
    expect(tasks).toHaveLength(1)
    expect(mockFetch).toHaveBeenCalledWith(
      '/api/tasks/reorder',
      expect.objectContaining({
        method: 'PATCH',
        body: JSON.stringify({ tasks: [{ id: 1, position: 2.0 }] }),
      }),
    )
  })
})

describe('ApiError', () => {
  it('has correct name, message, and status', () => {
    const err = new ApiError('Not found', 404)
    expect(err.name).toBe('ApiError')
    expect(err.message).toBe('Not found')
    expect(err.status).toBe(404)
    expect(err).toBeInstanceOf(Error)
  })

  it('falls back to HTTP status message when no error body', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 503,
      json: async () => { throw new Error('no body') },
    })
    await expect(getTasks()).rejects.toThrow('HTTP 503')
  })
})
