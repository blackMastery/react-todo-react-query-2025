import { useState } from 'react'
import type { TodoFilters as TodoFiltersType } from '../types/todo'

interface TodoFiltersProps {
  filters: TodoFiltersType
  onFiltersChange: (filters: TodoFiltersType) => void
  totalTodos: number
  completedTodos: number
  activeTodos: number
}

export const TodoFilters = ({ 
  filters, 
  onFiltersChange, 
  totalTodos, 
  completedTodos, 
  activeTodos 
}: TodoFiltersProps) => {
  const [searchTerm, setSearchTerm] = useState(filters.search || '')

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
    onFiltersChange({
      ...filters,
      search: value || undefined
    })
  }

  const handleFilterChange = (completed?: boolean) => {
    onFiltersChange({
      ...filters,
      completed: completed
    })
  }

  const clearCompleted = () => {
    // This will be handled by the parent component
    onFiltersChange({
      ...filters,
      completed: false
    })
  }

  return (
    <div className="bg-gray-50 rounded-lg p-6 space-y-4">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search todos..."
              className="input pl-10"
            />
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => handleFilterChange(undefined)}
            className={`px-4 py-2 rounded-lg border transition-all duration-200 font-medium ${
              filters.completed === undefined 
                ? 'bg-primary-500 text-white border-primary-500 shadow-md' 
                : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300 hover:bg-gray-50'
            }`}
          >
            All ({totalTodos})
          </button>
          
          <button
            onClick={() => handleFilterChange(false)}
            className={`px-4 py-2 rounded-lg border transition-all duration-200 font-medium ${
              filters.completed === false 
                ? 'bg-primary-500 text-white border-primary-500 shadow-md' 
                : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300 hover:bg-gray-50'
            }`}
          >
            Active ({activeTodos})
          </button>
          
          <button
            onClick={() => handleFilterChange(true)}
            className={`px-4 py-2 rounded-lg border transition-all duration-200 font-medium ${
              filters.completed === true 
                ? 'bg-primary-500 text-white border-primary-500 shadow-md' 
                : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300 hover:bg-gray-50'
            }`}
          >
            Completed ({completedTodos})
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <div className="flex gap-2 flex-wrap">
          <span className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-gray-700">
            Total: {totalTodos}
          </span>
          <span className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-gray-700">
            Active: {activeTodos}
          </span>
          <span className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-gray-700">
            Completed: {completedTodos}
          </span>
        </div>
        
        {completedTodos > 0 && (
          <button
            onClick={clearCompleted}
            className="btn btn-secondary text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear completed
          </button>
        )}
      </div>
    </div>
  )
}
