import { useState } from 'react'
import type { Todo } from '../types/todo'
import { useUpdateTodo, useDeleteTodo, useToggleTodo } from '../hooks/useTodos'

interface TodoItemProps {
  todo: Todo
}

export const TodoItem = ({ todo }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)
  
  const updateTodo = useUpdateTodo()
  const deleteTodo = useDeleteTodo()
  const toggleTodo = useToggleTodo()

  const handleToggle = () => {
    toggleTodo.mutate(todo.id)
  }

  const handleDelete = () => {
    deleteTodo.mutate(todo.id)
  }

  const handleEdit = () => {
    setIsEditing(true)
    setEditTitle(todo.title)
  }

  const handleSave = () => {
    if (editTitle.trim()) {
      updateTodo.mutate({
        id: todo.id,
        title: editTitle.trim()
      })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditTitle(todo.title)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  const isLoading = toggleTodo.isPending || updateTodo.isPending || deleteTodo.isPending
  const hasError = toggleTodo.error || updateTodo.error || deleteTodo.error

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isLoading ? 'opacity-75' : ''}`}>
      <div className="flex items-center gap-4 flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          disabled={toggleTodo.isPending}
          className="w-5 h-5 text-primary-500 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2 cursor-pointer"
        />
        
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleSave}
            autoFocus
            className="input flex-1"
          />
        ) : (
          <span 
            className={`flex-1 text-gray-800 transition-all duration-200 ${
              todo.completed ? 'line-through text-gray-500' : ''
            }`}
            onDoubleClick={handleEdit}
          >
            {todo.title}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {!isEditing && (
          <button
            onClick={handleEdit}
            disabled={updateTodo.isPending}
            className="btn btn-edit"
            title="Edit todo"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        )}
        
        <button
          onClick={handleDelete}
          disabled={deleteTodo.isPending}
          className="btn btn-delete"
          title="Delete todo"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      {/* Loading indicator */}
      {isLoading && (
        <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
          <svg className="animate-spin h-4 w-4 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      )}

      {/* Error message */}
      {hasError && (
        <div className="mt-2 bg-red-50 border border-red-200 rounded-lg p-2 animate-fade-in">
          <div className="flex items-center text-red-700 text-sm">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>
              {toggleTodo.error?.message || updateTodo.error?.message || deleteTodo.error?.message}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
