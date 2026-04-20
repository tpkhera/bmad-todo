import type { Request, Response, NextFunction } from 'express'

export const validateTask = (req: Request, res: Response, next: NextFunction): void => {
  const rawText = (req.body as { text?: unknown }).text
  if (typeof rawText !== 'string') {
    res.status(400).json({ error: 'Task text is required' })
    return
  }
  // Strip HTML tags including unclosed ones (e.g. <img src=x), then trim
  const sanitized = rawText.replace(/<[^>]*>?/gm, '').trim()
  if (!sanitized) {
    res.status(400).json({ error: 'Task text is required' })
    return
  }
  if (sanitized.length > 255) {
    res.status(400).json({ error: 'Task text must not exceed 255 characters' })
    return
  }
  ;(req.body as { text: string }).text = sanitized
  next()
}
