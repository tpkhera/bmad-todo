import { useRef } from 'react'
import './index.css'
import { useTasks } from './hooks/useTasks'
import { useTheme } from './hooks/useTheme'
import { TaskInput } from './components/TaskInput'
import { SearchBar } from './components/SearchBar'
import { TaskList } from './components/TaskList'
import { ThemeToggle } from './components/ThemeToggle'

export const App = () => {
  const { filteredTasks, isLoading, searchQuery, setSearchQuery, addTask, toggleTask, deleteTask, reorderTasks } = useTasks()
  const { isDark, toggle: toggleTheme } = useTheme()
  const taskInputRef = useRef<HTMLInputElement>(null)

  const isSearchActive = searchQuery.length > 0

  return (
    <div className="min-h-screen bg-(--color-bg) transition-colors duration-(--transition-normal)">
      <div className="mx-auto max-w-xl px-4 py-8">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-(--color-text-primary)">bmad-todo</h1>
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
        </header>

        <div className="mb-3">
          <TaskInput addTask={addTask} ref={taskInputRef} />
        </div>

        <div className="mb-4">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onClear={() => setSearchQuery('')}
            taskInputRef={taskInputRef}
          />
        </div>

        {isSearchActive && (
          <div aria-live="polite" aria-atomic="true" className="sr-only">
            {filteredTasks.length} {filteredTasks.length === 1 ? 'task matches' : 'tasks match'} your search
          </div>
        )}

        <div className="rounded-lg border border-(--color-border) bg-(--color-surface) overflow-hidden">
          <TaskList
            tasks={filteredTasks}
            isLoading={isLoading}
            isSearchActive={isSearchActive}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onReorder={reorderTasks}
          />
        </div>
      </div>
    </div>
  )
}

