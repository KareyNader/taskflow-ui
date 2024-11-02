import TaskCard from './TaskCard'

const COLUMN_TITLES = {
  'todo': 'To Do',
  'in-progress': 'In Progress',
  'done': 'Done',
}

const COLUMN_COLORS = {
  'todo': 'border-gray-300',
  'in-progress': 'border-blue-400',
  'done': 'border-green-400',
}

export default function TaskList({ status, tasks, onMove, onDelete, onEdit }) {
  return (
    <div className="flex-1 min-w-[280px]">
      <div className={`border-t-4 ${COLUMN_COLORS[status]} rounded-t-lg`}>
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-t-lg">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            {COLUMN_TITLES[status]}
          </h2>
          <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-medium text-gray-500 bg-gray-200 rounded-full">
            {tasks.length}
          </span>
        </div>
      </div>

      <div className="space-y-3 mt-3 min-h-[120px]">
        {tasks.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-8">
            No tasks yet
          </p>
        )}

        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onMove={onMove}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  )
}
