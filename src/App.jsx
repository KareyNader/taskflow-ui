import { useState } from 'react'
import TaskList from './components/TaskList'
import { useTasks } from './hooks/useTasks'

function App() {
  const { tasksByStatus, loading, error, addTask, removeTask, moveTask, editTask } = useTasks()
  const [newTitle, setNewTitle] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    addTask(newTitle.trim())
    setNewTitle('')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">TaskFlow</h1>

          <form onSubmit={handleAdd} className="flex gap-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Add a new task..."
              className="px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add
            </button>
          </form>
        </div>
      </header>

      {error && (
        <div className="max-w-7xl mx-auto mt-4 px-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3 text-sm text-yellow-800">
            Using sample data &mdash; API unavailable ({error})
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-6 overflow-x-auto pb-4">
          {['todo', 'in-progress', 'done'].map((status) => (
            <TaskList
              key={status}
              status={status}
              tasks={tasksByStatus[status] || []}
              onMove={moveTask}
              onDelete={removeTask}
              onEdit={editTask}
            />
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
