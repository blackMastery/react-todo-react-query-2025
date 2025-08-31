import { Suspense } from 'react'
import { useTodoSuspense } from '../hooks/useTodos'

interface TodoDetailProps {
  todoId: string
}

const TodoDetailContent = ({ todoId }: { todoId: string }) => {
  const todo = useTodoSuspense(todoId)

  if (!todo) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Todo Details</h2>
        <p className="text-gray-600">Todo not found</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Todo Details</h2>
      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <strong className="text-gray-700">Title:</strong>
          <span className="text-gray-900 font-medium">{todo.title}</span>
        </div>
        
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <strong className="text-gray-700">Status:</strong>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            todo.completed 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {todo.completed ? 'Completed' : 'Active'}
          </span>
        </div>
        
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <strong className="text-gray-700">Created:</strong>
          <span className="text-gray-900">{todo.createdAt.toLocaleDateString()}</span>
        </div>
        
        <div className="flex justify-between items-center py-2">
          <strong className="text-gray-700">Last Updated:</strong>
          <span className="text-gray-900">{todo.updatedAt.toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  )
}

const TodoDetailSkeleton = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Todo Details</h2>
      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <strong className="text-gray-700">Title:</strong>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
        </div>
        
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <strong className="text-gray-700">Status:</strong>
          <div className="h-6 bg-gray-200 rounded-full animate-pulse w-20"></div>
        </div>
        
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <strong className="text-gray-700">Created:</strong>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
        </div>
        
        <div className="flex justify-between items-center py-2">
          <strong className="text-gray-700">Last Updated:</strong>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
        </div>
      </div>
    </div>
  )
}

export const TodoDetail = ({ todoId }: TodoDetailProps) => {
  return (
    <Suspense fallback={<TodoDetailSkeleton />}>
      <TodoDetailContent todoId={todoId} />
    </Suspense>
  )
}
