import TodoList from './components/TodoList'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold text-center mb-8">Mini Todo List</h1>
      <TodoList />
    </div>
  )
}
