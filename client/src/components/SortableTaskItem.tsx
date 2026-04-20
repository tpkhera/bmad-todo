import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { TaskItem } from './TaskItem'
import type { TaskWithError } from '../types/task'

interface SortableTaskItemProps {
  task: TaskWithError
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onRetry?: (id: number) => void
  isDragDisabled?: boolean
}

export const SortableTaskItem = ({
  task,
  onToggle,
  onDelete,
  onRetry,
  isDragDisabled,
}: SortableTaskItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, disabled: isDragDisabled })

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition: isDragging ? undefined : transition,
  }

  return (
    <TaskItem
      ref={setNodeRef}
      task={task}
      onToggle={onToggle}
      onDelete={onDelete}
      onRetry={onRetry}
      dragHandleProps={{ ...attributes, ...listeners }}
      isDragging={isDragging}
      isDragDisabled={isDragDisabled}
      style={style}
    />
  )
}
