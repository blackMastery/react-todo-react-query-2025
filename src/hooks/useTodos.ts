import { 
  useQuery, 
  useMutation, 
  useQueryClient,
  useInfiniteQuery,
  useSuspenseQuery
} from '@tanstack/react-query'
import { todoApi } from '../services/todoApi'
import type { Todo, TodoFilters, CreateTodoInput, UpdateTodoInput } from '../types/todo'

// Query keys
export const todoKeys = {
  all: ['todos'] as const,
  lists: () => [...todoKeys.all, 'list'] as const,
  list: (filters?: TodoFilters) => [...todoKeys.lists(), filters] as const,
  details: () => [...todoKeys.all, 'detail'] as const,
  detail: (id: string) => [...todoKeys.details(), id] as const,
}

// Hook to get all todos with optional filtering
export const useTodos = (filters?: TodoFilters) => {
  return useQuery({
    queryKey: todoKeys.list(filters),
    queryFn: () => todoApi.getTodos(filters),
    staleTime: 1000 * 60 * 2, // 2 minutes
  })
}

// Hook to get a single todo
export const useTodo = (id: string) => {
  return useQuery({
    queryKey: todoKeys.detail(id),
    queryFn: () => todoApi.getTodo(id),
    enabled: !!id, // Only run query if id exists
  })
}

// Hook to get a single todo with suspense (for suspense boundaries)
export const useTodoSuspense = (id: string): Todo | null => {
  return useSuspenseQuery({
    queryKey: todoKeys.detail(id),
    queryFn: () => todoApi.getTodo(id),
  }).data
}

// Hook for infinite scrolling todos (example of infinite queries)
export const useInfiniteTodos = (filters?: TodoFilters, pageSize = 10) => {
  return useInfiniteQuery({
    queryKey: [...todoKeys.lists(), 'infinite', filters],
    queryFn: ({ pageParam = 0 }) => {
      // Simulate pagination
      return todoApi.getTodos(filters).then(todos => {
        const start = pageParam * pageSize
        const end = start + pageSize
        return {
          todos: todos.slice(start, end),
          nextPage: end < todos.length ? pageParam + 1 : undefined,
          hasMore: end < todos.length,
        }
      })
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  })
}

// Hook to create a new todo
export const useCreateTodo = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (input: CreateTodoInput) => todoApi.createTodo(input),
    onSuccess: (newTodo) => {
      // Optimistically update the cache
      queryClient.setQueryData(todoKeys.lists(), (old: any) => {
        if (!old) return [newTodo]
        return [newTodo, ...old]
      })
      
      // Invalidate and refetch to ensure consistency
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() })
    },
    onError: (error) => {
      console.error('Failed to create todo:', error)
    },
  })
}

// Hook to update a todo
export const useUpdateTodo = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (input: UpdateTodoInput) => todoApi.updateTodo(input),
    onMutate: async (updatedTodo) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: todoKeys.detail(updatedTodo.id) })
      await queryClient.cancelQueries({ queryKey: todoKeys.lists() })
      
      // Snapshot the previous value
      const previousTodo = queryClient.getQueryData(todoKeys.detail(updatedTodo.id))
      
      // Optimistically update to the new value
      queryClient.setQueryData(todoKeys.detail(updatedTodo.id), (old: any) => ({
        ...old,
        ...updatedTodo,
        updatedAt: new Date(),
      }))
      
      // Optimistically update lists
      queryClient.setQueryData(todoKeys.lists(), (old: any) => {
        if (!old) return old
        return old.map((todo: any) => 
          todo.id === updatedTodo.id 
            ? { ...todo, ...updatedTodo, updatedAt: new Date() }
            : todo
        )
      })
      
      // Return a context object with the snapshotted value
      return { previousTodo }
    },
    onError: (_err, updatedTodo, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousTodo) {
        queryClient.setQueryData(todoKeys.detail(updatedTodo.id), context.previousTodo)
      }
    },
    onSettled: (_data, _error, variables) => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: todoKeys.detail(variables.id) })
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() })
    },
  })
}

// Hook to delete a todo
export const useDeleteTodo = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (id: string) => todoApi.deleteTodo(id),
    onMutate: async (id) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: todoKeys.lists() })
      
      // Snapshot the previous value
      const previousTodos = queryClient.getQueryData(todoKeys.lists())
      
      // Optimistically remove the todo
      queryClient.setQueryData(todoKeys.lists(), (old: any) => {
        if (!old) return old
        return old.filter((todo: any) => todo.id !== id)
      })
      
      // Remove the individual todo query
      queryClient.removeQueries({ queryKey: todoKeys.detail(id) })
      
      return { previousTodos }
    },
    onError: (_err, _id, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousTodos) {
        queryClient.setQueryData(todoKeys.lists(), context.previousTodos)
      }
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() })
    },
  })
}

// Hook to toggle todo completion
export const useToggleTodo = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (id: string) => todoApi.toggleTodo(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.detail(id) })
      await queryClient.cancelQueries({ queryKey: todoKeys.lists() })
      
      const previousTodo = queryClient.getQueryData(todoKeys.detail(id))
      
      // Optimistically toggle the completion status
      queryClient.setQueryData(todoKeys.detail(id), (old: any) => {
        if (!old) return old
        return { ...old, completed: !old.completed, updatedAt: new Date() }
      })
      
      queryClient.setQueryData(todoKeys.lists(), (old: any) => {
        if (!old) return old
        return old.map((todo: any) => 
          todo.id === id 
            ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
            : todo
        )
      })
      
      return { previousTodo }
    },
    onError: (_err, id, context) => {
      if (context?.previousTodo) {
        queryClient.setQueryData(todoKeys.detail(id), context.previousTodo)
      }
    },
    onSettled: (_data, _error, id) => {
      queryClient.invalidateQueries({ queryKey: todoKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() })
    },
  })
}

// Hook for bulk operations
export const useDeleteCompletedTodos = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: () => todoApi.deleteCompletedTodos(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() })
    },
  })
}

export const useMarkAllAsCompleted = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: () => todoApi.markAllAsCompleted(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() })
    },
  })
}

export const useMarkAllAsIncomplete = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: () => todoApi.markAllAsIncomplete(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() })
    },
  })
}
