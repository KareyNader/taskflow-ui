import { useState, useEffect, useCallback } from 'react'
import { fetchTasks, createTask, updateTask, deleteTask } from '../api/tasks'

const STATUSES = ['todo', 'in-progress', 'done']

export function useTasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchTasks()
      setTasks(data)
    } catch (err) {
      setError(err.message || 'Failed to load tasks')
      // Fall back to local sample data during development
      setTasks(getSampleTasks())
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  const addTask = useCallback(async (title, description = '') => {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      description,
      status: 'todo',
      priority: 'medium',
      createdAt: new Date().toISOString(),
    }

    // Optimistic update
    setTasks((prev) => [...prev, newTask])

    try {
      await createTask(newTask)
    } catch {
      // Keep local state if API is unavailable
    }

    return newTask
  }, [])

  const removeTask = useCallback(async (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))

    try {
      await deleteTask(id)
    } catch {
      // Silently fail — task already removed from UI
    }
  }, [])

  const moveTask = useCallback(async (id, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    )

    try {
      await updateTask(id, { status: newStatus })
    } catch {
      // Keep local state
    }
  }, [])

  const editTask = useCallback(async (id, updates) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    )

    try {
      await updateTask(id, updates)
    } catch {
      // Keep local state
    }
  }, [])

  const tasksByStatus = STATUSES.reduce((acc, status) => {
    acc[status] = tasks.filter((t) => t.status === status)
    return acc
  }, {})

  return {
    tasks,
    tasksByStatus,
    loading,
    error,
    addTask,
    removeTask,
    moveTask,
    editTask,
    reload: loadTasks,
  }
}

function getSampleTasks() {
  return [
    {
      id: '1',
      title: 'Set up CI/CD pipeline',
      description: 'Configure GitHub Actions for automated testing and deployment',
      status: 'todo',
      priority: 'high',
      createdAt: '2024-10-28T09:00:00Z',
    },
    {
      id: '2',
      title: 'Design landing page',
      description: 'Create mockups in Figma for the new marketing site',
      status: 'in-progress',
      priority: 'medium',
      createdAt: '2024-10-27T14:30:00Z',
    },
    {
      id: '3',
      title: 'Fix auth token refresh',
      description: 'Tokens expire silently — need to handle 401 and retry',
      status: 'in-progress',
      priority: 'high',
      createdAt: '2024-10-29T11:15:00Z',
    },
    {
      id: '4',
      title: 'Write API documentation',
      description: 'Document all REST endpoints with request/response examples',
      status: 'done',
      priority: 'low',
      createdAt: '2024-10-25T16:45:00Z',
    },
    {
      id: '5',
      title: 'Add dark mode support',
      description: '',
      status: 'todo',
      priority: 'low',
      createdAt: '2024-10-30T08:20:00Z',
    },
  ]
}
