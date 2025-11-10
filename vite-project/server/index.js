import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import todoRouter from './routes/todoRouter.js'
import userRouter from './routes/userRouter.js'


dotenv.config()

const app = express()
const port = process.env.PORT || 3001

app.use('/user', userRouter)
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

// Use router
app.use('/', todoRouter)

app.use((err, req, res, next) => {
  const statusCode = err.status || 500
  res.status(statusCode).json({
    error: {
      message: err.message,
      status: statusCode
    }
  })
})

app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`)
})
