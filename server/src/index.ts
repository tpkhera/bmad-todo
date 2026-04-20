import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import { db } from './db.js'
import { createTasksRouter } from './routes/tasks.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()
const PORT = process.env['PORT'] ?? 3001

app.use(helmet())
app.use(cors({ origin: process.env['CORS_ORIGIN'] || 'http://localhost:5173' }))
app.use(express.json())

app.use('/api', createTasksRouter(db))

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`[server] listening on port ${PORT}`)
})

export { app }
