export interface Task {
  id: number
  text: string
  completed: boolean
  position: number
  created_at: string
  updated_at: string
}

export interface TaskRow {
  id: number
  text: string
  completed: number
  position: number
  created_at: string
  updated_at: string
}

export const toTask = (row: TaskRow): Task => ({
  ...row,
  completed: row.completed === 1,
})
