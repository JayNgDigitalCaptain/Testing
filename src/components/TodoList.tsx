import { useState } from 'react'
import TodoItem from './TodoItem'
import AddTodo from './AddTodo'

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

        {/* AddTodo Component */}
        <div className="mb-4">
          <AddTodo onAdd={addTodo} />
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
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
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
