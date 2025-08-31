import type { Todo } from '../types/todo'

const demoTodos: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    title: 'Learn React Query basics',
    completed: true
  },
  {
    title: 'Implement optimistic updates',
    completed: true
  },
  {
    title: 'Add infinite scrolling',
    completed: false
  },
  {
    title: 'Create error boundaries',
    completed: false
  },
  {
    title: 'Set up query caching',
    completed: false
  },
  {
    title: 'Implement search functionality',
    completed: true
  },
  {
    title: 'Add bulk operations',
    completed: false
  },
  {
    title: 'Test mutation rollbacks',
    completed: false
  },
  {
    title: 'Optimize query performance',
    completed: false
  },
  {
    title: 'Add suspense boundaries',
    completed: false
  },
  {
    title: 'Implement real-time updates',
    completed: false
  },
  {
    title: 'Create responsive design',
    completed: true
  },
  {
    title: 'Add accessibility features',
    completed: false
  },
  {
    title: 'Write comprehensive tests',
    completed: false
  },
  {
    title: 'Deploy to production',
    completed: false
  }
]

export const seedDemoData = () => {
  const STORAGE_KEY = 'todos'
  const existingTodos = localStorage.getItem(STORAGE_KEY)
  
  if (!existingTodos) {
    const todos: Todo[] = demoTodos.map(todo => ({
      ...todo,
      id: crypto.randomUUID(),
      createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random date within last week
      updatedAt: new Date()
    }))
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    console.log('Demo data seeded successfully!')
    return todos
  }
  
  return null
}

export const clearAllData = () => {
  localStorage.removeItem('todos')
  console.log('All data cleared!')
  window.location.reload()
}
