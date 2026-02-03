import { createFileRoute } from '@tanstack/react-router'
import { TodoList } from '@/components/TodoList'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">
          ✅ Mini Todo App
        </h1>
        <TodoList />
      </div>
    </div>
  )
}
