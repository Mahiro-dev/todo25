import fs from 'fs'
import path, { dirname } from 'path'
import { fileURLToPath } from 'url'
import { pool } from './db.js'
import { hash } from 'bcrypt'
import jwt from 'jsonwebtoken'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const initializeTestDb = () => {
  const sql = fs.readFileSync(path.resolve(__dirname, '../db.sql'), 'utf8')
  pool.query(sql, (err) => {
    if (err) console.error('Error initializing test database:', err)
    else console.log('Test database initialized successfully')
  })
}

const insertTestUser = (user) => {
  hash(user.password, 10, (err, hashedPassword) => {
    if (err) return console.error('Error hashing password:', err)
    pool.query(
      'INSERT INTO account (email, password) VALUES ($1, $2)',
      [user.email, hashedPassword]
    )
  })
}

const getToken = (email) => {
  return jwt.sign({ email }, process.env.JWT_SECRET)
}

export { initializeTestDb, insertTestUser, getToken }
