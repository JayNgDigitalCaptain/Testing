import { useState } from 'react'

interface Todo {
  id: string
  text: string
  completed: boolean
}

type FilterType = 'all' | 'active' | 'completed'

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [filter, setFilter] = useState<FilterType>('all')

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    }
    setTodos((prev) => [...prev, newTodo])
  }

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const remainingCount = todos.filter((todo) => !todo.completed).length

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">My Todos</h2>

        {/* Placeholder: AddTodo component will be integrated here */}
        <div className="mb-4 p-3 border-2 border-dashed border-gray-300 rounded-lg text-center text-gray-500">
          <p className="text-sm">📝 AddTodo component placeholder</p>
          <button
            onClick={() => addTodo(`Todo ${todos.length + 1}`)}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
          >
            + Add Sample Todo
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-1 mb-4 bg-gray-100 rounded-lg p-1">
          {(['all', 'active', 'completed'] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors capitalize ${
                filter === f
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <ul className="space-y-2 mb-4">
          {filteredTodos.length === 0 ? (
            <li className="text-center text-gray-400 py-8">
              {filter === 'all' ? 'No todos yet. Add one!' : `No ${filter} todos`}
            </li>
          ) : (
            filteredTodos.map((todo) => (
              // Placeholder: TodoItem component will be integrated here
              <li
                key={todo.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 text-blue-500 rounded focus:ring-blue-400"
                />
                <span
                  className={`flex-1 ${
                    todo.completed ? 'line-through text-gray-400' : 'text-gray-700'
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-400 hover:text-red-600 transition-colors"
                >
                  ✕
                </button>
                <span className="text-xs text-gray-400">
                  {/* TodoItem placeholder */}
                </span>
              </li>
            ))
          )}
        </ul>

        {/* Remaining Count */}
        <div className="text-sm text-gray-500 border-t pt-3">
          <span className="font-medium">{remainingCount}</span> item{remainingCount !== 1 ? 's' : ''} remaining
        </div>
      </div>
    </div>
  )
}
