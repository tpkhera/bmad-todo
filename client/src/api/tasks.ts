import type { Task } from '../types/task'

const BASE = import.meta.env['VITE_API_URL'] ?? ''

export class ApiError extends Error {
  readonly status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const apiFetch = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string }
    throw new ApiError(body.error ?? `HTTP ${res.status}`, res.status)
  }
  const body = (await res.json()) as { data: T }
  return body.data
}

export const getTasks = (): Promise<Task[]> => apiFetch<Task[]>('/api/tasks')

export const createTask = (text: string): Promise<Task> =>
  apiFetch<Task>('/api/tasks', {
    method: 'POST',
    body: JSON.stringify({ text }),
  })

export const updateTask = (
  id: number,
  patch: Partial<Pick<Task, 'text' | 'completed' | 'position'>>,
): Promise<Task> =>
  apiFetch<Task>(`/api/tasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  })

export const deleteTask = (id: number): Promise<{ id: number }> =>
  apiFetch<{ id: number }>(`/api/tasks/${id}`, { method: 'DELETE' })

export const reorderTasks = (
  tasks: { id: number; position: number }[],
): Promise<Task[]> =>
  apiFetch<Task[]>('/api/tasks/reorder', {
    method: 'PATCH',
    body: JSON.stringify({ tasks }),
  })
