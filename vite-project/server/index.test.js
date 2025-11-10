import { expect } from 'chai'
import fetch from 'node-fetch'
import { insertTestUser, getToken } from './helper/test.js'

const testUser = { email: 'test@example.com', password: '1234' }
insertTestUser(testUser)
const token = getToken(testUser.email)

describe('Testing basic database functionality', () => {
  it('should get all tasks', async () => {
    const response = await fetch('http://localhost:3001/')
    expect(response.status).to.equal(200)
    const data = await response.json()
    expect(data).to.be.an('array')
  })

  it('should create a new task', async () => {
    const newTask = { description: 'Test task' }
    const response = await fetch('http://localhost:3001/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify({ task: newTask })
    })
    const data = await response.json()
    expect(response.status).to.equal(201)
    expect(data.description).to.equal(newTask.description)
  })

  it('should delete task', async () => {

    const getResponse = await fetch('http://localhost:3001/')
    const tasks = await getResponse.json()
    const lastId = tasks[tasks.length - 1].id

    const response = await fetch(`http://localhost:3001/delete/${lastId}`, {
      method: 'DELETE',
      headers: { 'Authorization': token }
    })
    const data = await response.json()

    expect([200, 404]).to.include(response.status)
    if (response.status === 200) {
      expect(data).to.include.all.keys('id')
    }
  })

  it('should not create a new task without description', async () => {
    const response = await fetch('http://localhost:3001/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify({ task: {} })
    })
    expect([400, 401]).to.include(response.status)
  })
})
