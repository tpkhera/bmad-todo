import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core'
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { useState } from 'react'
import { SortableTaskItem } from './SortableTaskItem'
import { TaskItem } from './TaskItem'
import { LoadingState } from './LoadingState'
import { EmptyState } from './EmptyState'
import type { TaskWithError } from '../types/task'

interface TaskListProps {
  tasks: TaskWithError[]
  isLoading: boolean
  isSearchActive?: boolean
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onRetry?: (id: number) => void
  onReorder: (activeId: number, overId: number) => void
}

export const TaskList = ({
  tasks,
  isLoading,
  isSearchActive,
  onToggle,
  onDelete,
  onRetry,
  onReorder,
}: TaskListProps) => {
  const [activeId, setActiveId] = useState<number | null>(null)

  const pointerSensor = useSensor(PointerSensor, {
    activationConstraint: { distance: 5 },
  })
  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: { delay: 200, tolerance: 5 },
  })
  const keyboardSensor = useSensor(KeyboardSensor, {
    coordinateGetter: sortableKeyboardCoordinates,
  })

  const sensors = useSensors(
    ...(isSearchActive ? [] : [pointerSensor, touchSensor, keyboardSensor]),
  )

  if (isLoading) return <LoadingState />

  if (tasks.length === 0) return <EmptyState message={isSearchActive ? 'No tasks match your search' : undefined} />

  const errorMessage = tasks.find((t) => t.error)?.error
  const activeTask = activeId !== null ? tasks.find((t) => t.id === activeId) : null

  const handleDragStart = ({ active }: DragStartEvent) => {
    setActiveId(active.id as number)
  }

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveId(null)
    if (over && active.id !== over.id) {
      onReorder(active.id as number, over.id as number)
    }
  }

  return (
    <>
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
      </div>
      {errorMessage && (
        <div role="status" aria-live="assertive" aria-atomic="true" className="sr-only">
          {errorMessage}
        </div>
      )}
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <ul
            role="list"
            aria-label="Task list"
            className="divide-y divide-(--color-border)"
          >
            {tasks.map((task) => (
              <SortableTaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
                onRetry={onRetry}
                isDragDisabled={isSearchActive}
              />
            ))}
          </ul>
        </SortableContext>
        <DragOverlay>
          {activeTask && (
            <TaskItem
              task={activeTask}
              onToggle={onToggle}
              onDelete={onDelete}
              isDragging
              isDragDisabled
            />
          )}
        </DragOverlay>
      </DndContext>
    </>
  )
}
