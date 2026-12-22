import axios from 'axios'
import { API_ROOT, getGoals, updateGoal } from './lib'
import { user } from '../data/user'

jest.mock('axios')

afterEach(() => {
  jest.resetAllMocks()
})

test('sends the complete goal with its icon and reads it back from the mocked API', async () => {
  const original = { id: 'goal-1', name: 'Holiday', targetAmount: 1000, icon: null }
  const updated = { ...original, icon: '🏖️' }
  let stored = original

  axios.put.mockImplementation(async (_url, goal) => {
    stored = { ...goal }
    return { status: 204 }
  })
  axios.get.mockImplementation(async () => ({ data: [{ ...stored }] }))

  expect(await updateGoal(updated.id, updated)).toBe(true)
  expect(axios.put).toHaveBeenCalledWith(`${API_ROOT}/api/Goal/goal-1`, updated)
  expect(await getGoals()).toEqual([updated])
  expect(axios.get).toHaveBeenCalledWith(`${API_ROOT}/api/Goal/User/${user.id}`)
})

test('reports a failed goal update', async () => {
  axios.put.mockRejectedValue(new Error('Request failed'))
  expect(await updateGoal('goal-1', { id: 'goal-1', icon: '🏖️' })).toBe(false)
})
