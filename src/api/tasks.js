import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function fetchTasks() {
  const { data } = await api.get('/tasks')
  return data
}

export async function fetchTaskById(id) {
  const { data } = await api.get(`/tasks/${id}`)
  return data
}

export async function createTask(task) {
  const { data } = await api.post('/tasks', task)
  return data
}

export async function updateTask(id, updates) {
  const { data } = await api.patch(`/tasks/${id}`, updates)
  return data
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`)
}

export async function reorderTasks(taskIds) {
  const { data } = await api.put('/tasks/reorder', { taskIds })
  return data
}
