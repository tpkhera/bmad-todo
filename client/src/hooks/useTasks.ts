import { useState, useEffect } from 'react'
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask as apiDeleteTask,
  reorderTasks as apiReorderTasks,
} from '../api/tasks'
import { calcNewPosition, moveItem } from '../utils/position'
import type { TaskWithError } from '../types/task'

export const useTasks = () => {
  const [tasks, setTasks] = useState<TaskWithError[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    getTasks()
      .then((data) => setTasks(data))
      .finally(() => setIsLoading(false))
  }, [])

  const addTask = (text: string) => {
    const optimisticId =
      typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const optimistic: TaskWithError = {
      id: -1,
      _optimisticId: optimisticId,
      text,
      completed: false,
      position: tasks.length + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    setTasks((prev) => [...prev, optimistic])

    createTask(text)
      .then((confirmed) => {
        setTasks((prev) =>
          prev.map((t) => (t._optimisticId === optimisticId ? { ...confirmed } : t)),
        )
      })
      .catch(() => {
        setTasks((prev) =>
          prev.map((t) =>
            t._optimisticId === optimisticId
              ? { ...t, error: 'Failed to save task. Tap to retry.' }
              : t,
          ),
        )
      })
  }

  const toggleTask = (id: number) => {
    if (id === -1) return  // optimistic task not yet confirmed
    const task = tasks.find((t) => t.id === id)
    if (!task) return
    const nextCompleted = !task.completed
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: nextCompleted, error: undefined } : t)),
    )
    updateTask(id, { completed: nextCompleted }).catch(() => {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...t, completed: task.completed, error: 'Failed to update task.' }
            : t,
        ),
      )
    })
  }

  const deleteTask = (id: number) => {
    if (id === -1) return  // optimistic task not yet confirmed
    const snapshot = tasks.find((t) => t.id === id)
    setTasks((prev) => prev.filter((t) => t.id !== id))
    apiDeleteTask(id).catch(() => {
      if (snapshot) {
        setTasks((prev) => [...prev, { ...snapshot, error: 'Failed to delete task.' }])
      }
    })
  }

  const reorderTasks = (activeId: number, overId: number) => {
    const activeIndex = tasks.findIndex((t) => t.id === activeId)
    const overIndex = tasks.findIndex((t) => t.id === overId)
    if (activeIndex === -1 || overIndex === -1 || activeIndex === overIndex) return

    const reordered = moveItem(tasks, activeIndex, overIndex)
    const newPos = calcNewPosition(
      reordered[overIndex - 1]?.position,
      reordered[overIndex + 1]?.position,
    )
    const reorderedWithPos = reordered.map((t, i) =>
      i === overIndex ? { ...t, position: newPos } : t,
    )

    const snapshot = [...tasks]
    setTasks(reorderedWithPos)

    apiReorderTasks([{ id: activeId, position: newPos }])
      .then((updated) => setTasks(updated))
      .catch(() => setTasks(snapshot))
  }

  return {
    tasks,
    isLoading,
    searchQuery,
    setSearchQuery,
    filteredTasks: searchQuery
      ? tasks.filter((t) => t.text.toLowerCase().includes(searchQuery.toLowerCase()))
      : tasks,
    addTask,
    toggleTask,
    deleteTask,
    reorderTasks,
  }
}
