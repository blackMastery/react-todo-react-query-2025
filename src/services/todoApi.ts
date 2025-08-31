import type { Todo, CreateTodoInput, UpdateTodoInput, TodoFilters } from '../types/todo'

// Simulate a database with localStorage
const STORAGE_KEY = 'todos'

// Helper to get todos from localStorage
const getTodosFromStorage = (): Todo[] => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return []
  
  const todos = JSON.parse(stored)
  return todos.map((todo: any) => ({
    ...todo,
    createdAt: new Date(todo.createdAt),
    updatedAt: new Date(todo.updatedAt)
  }))
}

// Helper to save todos to localStorage
const saveTodosToStorage = (todos: Todo[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// API functions
export const todoApi = {
  // Get all todos with optional filtering
  async getTodos(filters?: TodoFilters): Promise<Todo[]> {
    await delay(500) // Simulate network delay
    
    let todos = getTodosFromStorage()
    
    // Apply filters
    if (filters?.completed !== undefined) {
      todos = todos.filter(todo => todo.completed === filters.completed)
    }
    
    if (filters?.search) {
      const searchLower = filters.search.toLowerCase()
      todos = todos.filter(todo => 
        todo.title.toLowerCase().includes(searchLower)
      )
    }
    
    // Sort by creation date (newest first)
    return todos.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  },

  // Get a single todo by ID
  async getTodo(id: string): Promise<Todo | null> {
    await delay(300)
    
    const todos = getTodosFromStorage()
    const todo = todos.find(t => t.id === id)
    
    if (!todo) {
      throw new Error(`Todo with id ${id} not found`)
    }
    
    return todo
  },

  // Create a new todo
  async createTodo(input: CreateTodoInput): Promise<Todo> {
    await delay(400)
    
    const todos = getTodosFromStorage()
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: input.title,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    
    todos.push(newTodo)
    saveTodosToStorage(todos)
    
    return newTodo
  },

  // Update an existing todo
  async updateTodo(input: UpdateTodoInput): Promise<Todo> {
    await delay(400)
    
    const todos = getTodosFromStorage()
    const todoIndex = todos.findIndex(t => t.id === input.id)
    
    if (todoIndex === -1) {
      throw new Error(`Todo with id ${input.id} not found`)
    }
    
    const updatedTodo: Todo = {
      ...todos[todoIndex],
      ...input,
      updatedAt: new Date()
    }
    
    todos[todoIndex] = updatedTodo
    saveTodosToStorage(todos)
    
    return updatedTodo
  },

  // Delete a todo
  async deleteTodo(id: string): Promise<void> {
    await delay(300)
    
    const todos = getTodosFromStorage()
    const filteredTodos = todos.filter(t => t.id !== id)
    
    if (filteredTodos.length === todos.length) {
      throw new Error(`Todo with id ${id} not found`)
    }
    
    saveTodosToStorage(filteredTodos)
  },

  // Toggle todo completion status
  async toggleTodo(id: string): Promise<Todo> {
    const todo = await this.getTodo(id)
    if (!todo) {
      throw new Error(`Todo with id ${id} not found`)
    }
    
    return this.updateTodo({
      id,
      completed: !todo.completed
    })
  },

  // Bulk operations
  async deleteCompletedTodos(): Promise<void> {
    await delay(500)
    
    const todos = getTodosFromStorage()
    const activeTodos = todos.filter(t => !t.completed)
    saveTodosToStorage(activeTodos)
  },

  async markAllAsCompleted(): Promise<Todo[]> {
    await delay(600)
    
    const todos = getTodosFromStorage()
    const updatedTodos = todos.map(todo => ({
      ...todo,
      completed: true,
      updatedAt: new Date()
    }))
    
    saveTodosToStorage(updatedTodos)
    return updatedTodos
  },

  async markAllAsIncomplete(): Promise<Todo[]> {
    await delay(600)
    
    const todos = getTodosFromStorage()
    const updatedTodos = todos.map(todo => ({
      ...todo,
      completed: false,
      updatedAt: new Date()
    }))
    
    saveTodosToStorage(updatedTodos)
    return updatedTodos
  }
}
