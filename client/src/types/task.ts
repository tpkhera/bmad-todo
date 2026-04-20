export interface Task {
  id: number
  text: string
  completed: boolean
  position: number
  created_at: string
  updated_at: string
}

export interface TaskWithError extends Task {
  error?: string
  _optimisticId?: string
}
