import { useState, useEffect } from 'react'
import { TodoForm } from './components/TodoForm'
import { TodoList } from './components/TodoList'
import { TodoFilters } from './components/TodoFilters'
import { TodoDetail } from './components/TodoDetail'
import { LogoutButton } from './components/LogoutButton'
import { useTodos } from './hooks/useTodos'
import type { TodoFilters as TodoFiltersType } from './types/todo'
import { seedDemoData, clearAllData } from './utils/demoData'

function App() {
  const [filters, setFilters] = useState<TodoFiltersType>({})
  const [selectedTodoId, setSelectedTodoId] = useState<string | null>(null)
  const [showExamples, setShowExamples] = useState(false)

  // Seed demo data on first load
  useEffect(() => {
    seedDemoData()
  }, [])

  // Get all todos for stats (without filtering)
  const { data: allTodos = [] } = useTodos()
  
  const totalTodos = allTodos.length
  const completedTodos = allTodos.filter(todo => todo.completed).length
  const activeTodos = totalTodos - completedTodos

  const handleLogout = () => {
    // Clear all data and reset the app
    clearAllData()
    setSelectedTodoId(null)
    setFilters({})
    setShowExamples(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="card mx-4 mt-4 p-6 text-center">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
              📝 Todo App with React Query
            </h1>
            <p className="text-gray-600 text-lg">
              A comprehensive example demonstrating TanStack React Query patterns
            </p>
          </div>
          <LogoutButton onLogout={handleLogout} className="ml-4" />
        </div>
        
        <div className="flex justify-center gap-4 flex-wrap">
          <button
            onClick={() => setShowExamples(!showExamples)}
            className="btn btn-primary"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {showExamples ? 'Hide' : 'Show'} React Query Examples
          </button>
          
          <button
            onClick={clearAllData}
            className="btn btn-danger"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear All Data
          </button>
        </div>
      </header>

      {showExamples && (
        <div className="card mx-4 my-4 p-6 animate-slide-up">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
            🎯 React Query Features Demonstrated
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">🔄 Queries</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Basic data fetching with <code className="bg-gray-100 px-1 rounded text-primary-600">useQuery</code></li>
                <li>Infinite queries with <code className="bg-gray-100 px-1 rounded text-primary-600">useInfiniteQuery</code></li>
                <li>Suspense queries with <code className="bg-gray-100 px-1 rounded text-primary-600">useSuspenseQuery</code></li>
                <li>Query filtering and search</li>
                <li>Stale time and cache management</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">✏️ Mutations</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Create, update, delete operations</li>
                <li>Optimistic updates</li>
                <li>Error handling and rollback</li>
                <li>Loading states and disabled states</li>
                <li>Bulk operations</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">🎨 UI Patterns</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Loading states and skeletons</li>
                <li>Error boundaries and retry</li>
                <li>Empty states</li>
                <li>Infinite scrolling</li>
                <li>Real-time updates</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">⚡ Performance</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Query deduplication</li>
                <li>Background refetching</li>
                <li>Cache invalidation</li>
                <li>Optimistic UI updates</li>
                <li>Query prefetching</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 flex gap-6 p-4 max-w-7xl mx-auto w-full">
        <div className="flex-1 card p-6">
          <TodoForm />
          
          <div className="mt-6">
            <TodoFilters
              filters={filters}
              onFiltersChange={setFilters}
              totalTodos={totalTodos}
              completedTodos={completedTodos}
              activeTodos={activeTodos}
            />
          </div>
          
          <div className="mt-6">
            <TodoList filters={filters} />
          </div>
        </div>

        {selectedTodoId && (
          <div className="w-80 card overflow-hidden animate-slide-up">
            <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
              <h3 className="font-semibold text-gray-800">Todo Details</h3>
              <button
                onClick={() => setSelectedTodoId(null)}
                className="btn-close"
              >
                ✕
              </button>
            </div>
            <div className="p-4">
              <TodoDetail todoId={selectedTodoId} />
            </div>
          </div>
        )}
      </main>

      <footer className="card mx-4 mb-4 p-6 text-center text-gray-600">
        <p className="mb-2">
          Built with React + TypeScript + Vite + TanStack React Query + Tailwind CSS
        </p>
        <p className="text-sm">
          Open the React Query DevTools (bottom right) to explore the cache and queries!
        </p>
      </footer>
    </div>
  )
}

export default App
