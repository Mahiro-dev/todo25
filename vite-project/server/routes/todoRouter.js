import { pool } from '../helper/db.js'
import { Router } from 'express'

const router = Router()

// --- GET all tasks (public) ---
router.get('/', (req, res, next) => {
  pool.query('SELECT * FROM task ORDER BY id', (err, result) => {
    if (err) return next(err)
    res.status(200).json(result.rows || [])
  })
})

// --- POST new task (public, no auth) ---
router.post('/create', (req, res, next) => {
  const { task } = req.body

  if (!task || !task.description) {
    const error = new Error('Task is required')
    error.status = 400
    return next(error)
  }

  pool.query(
    'INSERT INTO task (description) VALUES ($1) RETURNING *',
    [task.description],
    (err, result) => {
      if (err) return next(err)
      res.status(201).json(result.rows[0])
    }
  )
})

// --- DELETE task (public, no auth) ---
router.delete('/delete/:id', (req, res, next) => {
  const { id } = req.params

  pool.query('DELETE FROM task WHERE id = $1', [id], (err, result) => {
    if (err) return next(err)
    if (result.rowCount === 0) {
      const error = new Error('Task not found')
      error.status = 404
      return next(error)
    }
    res.status(200).json({ id })
  })
})

export default router
