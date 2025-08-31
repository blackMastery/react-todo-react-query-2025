import { useState } from 'react'
import { useCreateTodo } from '../hooks/useTodos'

export const TodoForm = () => {
  const [title, setTitle] = useState('')
  const createTodo = useCreateTodo()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (title.trim()) {
      createTodo.mutate(
        { title: title.trim() },
        {
          onSuccess: () => {
            setTitle('')
          },
          onError: (error) => {
            console.error('Failed to create todo:', error)
            // You could show a toast notification here
          }
        }
      )
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          disabled={createTodo.isPending}
          className="input flex-1"
          autoFocus
        />
        
        <button
          type="submit"
          disabled={!title.trim() || createTodo.isPending}
          className="btn btn-primary whitespace-nowrap"
        >
          {createTodo.isPending ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Adding...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Todo
            </>
          )}
        </button>
      </div>

      {createTodo.error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 animate-fade-in">
          <div className="flex items-center text-red-700">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium">
              Failed to create todo: {createTodo.error.message}
            </span>
          </div>
        </div>
      )}
    </form>
  )
}
