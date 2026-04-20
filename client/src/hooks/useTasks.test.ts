import { renderHook, act, waitFor } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import { useTasks } from './useTasks'
import * as api from '../api/tasks'
import type { Task } from '../types/task'

vi.mock('../api/tasks')

const mockTask: Task = {
  id: 1,
  text: 'Buy milk',
  completed: false,
  position: 1,
  created_at: '2026-04-20T10:00:00Z',
  updated_at: '2026-04-20T10:00:00Z',
}

const mockApi = vi.mocked(api)

beforeEach(() => {
  vi.resetAllMocks()
  mockApi.getTasks.mockResolvedValue([])
})

describe('initial load', () => {
  it('sets isLoading true then false after fetch', async () => {
    mockApi.getTasks.mockResolvedValue([mockTask])
    const { result } = renderHook(() => useTasks())
    expect(result.current.isLoading).toBe(true)
    await waitFor(() => expect(result.current.isLoading).toBe(false))
    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0].text).toBe('Buy milk')
  })
})

describe('addTask', () => {
  it('adds optimistic task immediately then replaces with server task on success', async () => {
    const confirmed = { ...mockTask, id: 42 }
    mockApi.createTask.mockResolvedValue(confirmed)
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.addTask('Buy milk') })

    // Optimistic task added immediately
    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0].text).toBe('Buy milk')
    expect(result.current.tasks[0]._optimisticId).toBeDefined()

    // Server confirms — optimistic replaced
    await waitFor(() => expect(result.current.tasks[0].id).toBe(42))
    expect(result.current.tasks[0]._optimisticId).toBeUndefined()
  })

  it('sets error on optimistic task when API fails', async () => {
    mockApi.createTask.mockRejectedValue(new Error('Network error'))
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.addTask('Buy milk') })

    await waitFor(() => expect(result.current.tasks[0].error).toBeTruthy())
    expect(result.current.tasks[0].text).toBe('Buy milk')
  })
})

describe('toggleTask', () => {
  it('flips completed immediately', async () => {
    mockApi.getTasks.mockResolvedValue([mockTask])
    mockApi.updateTask.mockResolvedValue({ ...mockTask, completed: true })
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.toggleTask(1) })

    expect(result.current.tasks[0].completed).toBe(true)
  })

  it('reverts completed and sets error on failure', async () => {
    mockApi.getTasks.mockResolvedValue([mockTask])
    mockApi.updateTask.mockRejectedValue(new Error('Network error'))
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.toggleTask(1) })
    // Optimistically flipped
    expect(result.current.tasks[0].completed).toBe(true)

    // API fails — reverts
    await waitFor(() => expect(result.current.tasks[0].error).toBeTruthy())
    expect(result.current.tasks[0].completed).toBe(false)
  })
})

describe('deleteTask', () => {
  it('removes task immediately', async () => {
    mockApi.getTasks.mockResolvedValue([mockTask])
    mockApi.deleteTask.mockResolvedValue({ id: 1 })
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.deleteTask(1) })

    expect(result.current.tasks).toHaveLength(0)
  })

  it('restores task with error on API failure', async () => {
    mockApi.getTasks.mockResolvedValue([mockTask])
    mockApi.deleteTask.mockRejectedValue(new Error('Network error'))
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.deleteTask(1) })
    expect(result.current.tasks).toHaveLength(0)

    await waitFor(() => expect(result.current.tasks).toHaveLength(1))
    expect(result.current.tasks[0].error).toBeTruthy()
  })
})

describe('reorderTasks', () => {  const task2: Task = { ...mockTask, id: 2, text: 'Walk dog', position: 2 }
  const task3: Task = { ...mockTask, id: 3, text: 'Read book', position: 3 }

  it('reorders tasks optimistically when dragging item 1 to position 2', async () => {
    mockApi.getTasks.mockResolvedValue([mockTask, task2, task3])
    mockApi.reorderTasks.mockResolvedValue([task2, { ...mockTask, position: 1.5 }, task3])
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.reorderTasks(1, 2) })

    // Optimistic: task1 moved after task2
    expect(result.current.tasks[0].id).toBe(2)
    expect(result.current.tasks[1].id).toBe(1)
  })

  it('calls apiReorderTasks with fractional position for moved item', async () => {
    mockApi.getTasks.mockResolvedValue([mockTask, task2, task3])
    mockApi.reorderTasks.mockResolvedValue([task2, { ...mockTask, position: 1.5 }, task3])
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.reorderTasks(1, 2) })

    await waitFor(() => expect(mockApi.reorderTasks).toHaveBeenCalled())
    const callArg = mockApi.reorderTasks.mock.calls[0][0] as { id: number; position: number }[]
    expect(callArg[0].id).toBe(1)
    // fractional: (pos1 + pos3) / 2 = (1 + 3) / 2 = 2 — no, after move:
    // reordered = [task2, task1, task3], task1 is at index 1
    // prev = task2.position = 2, next = task3.position = 3 → (2+3)/2 = 2.5
    expect(callArg[0].position).toBe(2.5)
  })

  it('reverts to original order on API failure', async () => {
    mockApi.getTasks.mockResolvedValue([mockTask, task2])
    mockApi.reorderTasks.mockRejectedValue(new Error('Network error'))
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.reorderTasks(1, 2) })

    // Optimistically reordered
    expect(result.current.tasks[0].id).toBe(2)

    // After failure, reverts
    await waitFor(() => expect(result.current.tasks[0].id).toBe(1))
  })

  it('does nothing when activeId equals overId', async () => {
    mockApi.getTasks.mockResolvedValue([mockTask, task2])
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.reorderTasks(1, 1) })

    expect(mockApi.reorderTasks).not.toHaveBeenCalled()
    expect(result.current.tasks[0].id).toBe(1)
  })
})

describe('search/filter', () => {
  it('exposes searchQuery and setSearchQuery', async () => {
    mockApi.getTasks.mockResolvedValue([mockTask])
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    expect(result.current.searchQuery).toBe('')
    act(() => { result.current.setSearchQuery('milk') })
    expect(result.current.searchQuery).toBe('milk')
  })

  it('filteredTasks returns all tasks when query is empty', async () => {
    const task2 = { ...mockTask, id: 2, text: 'buy eggs' }
    mockApi.getTasks.mockResolvedValue([mockTask, task2])
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    expect(result.current.filteredTasks).toHaveLength(2)
  })

  it('filteredTasks filters case-insensitively by text', async () => {
    const task2 = { ...mockTask, id: 2, text: 'buy eggs' }
    mockApi.getTasks.mockResolvedValue([mockTask, task2])
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.setSearchQuery('EGGS') })
    expect(result.current.filteredTasks).toHaveLength(1)
    expect(result.current.filteredTasks[0].text).toBe('buy eggs')
  })

  it('filteredTasks returns empty array when no tasks match', async () => {
    mockApi.getTasks.mockResolvedValue([mockTask])
    const { result } = renderHook(() => useTasks())
    await waitFor(() => expect(result.current.isLoading).toBe(false))

    act(() => { result.current.setSearchQuery('xyz-not-exist') })
    expect(result.current.filteredTasks).toHaveLength(0)
  })
})
