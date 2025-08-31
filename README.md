# 📝 Todo App with TanStack React Query

A comprehensive todo application built with React, TypeScript, and TanStack React Query. This project demonstrates various React Query patterns and best practices for state management, data fetching, and UI interactions.

## 🚀 Features

### Core Todo Functionality
- ✅ Create, read, update, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Search and filter todos
- ✅ Bulk operations (mark all as complete/incomplete, delete completed)
- ✅ Infinite scrolling with pagination
- ✅ Real-time optimistic updates

### React Query Demonstrations
- 🔄 **Queries**: Basic data fetching, infinite queries, suspense queries
- ✏️ **Mutations**: Create, update, delete with optimistic updates
- 🎨 **UI Patterns**: Loading states, error handling, empty states
- ⚡ **Performance**: Query deduplication, background refetching, cache management

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **State Management**: TanStack React Query v5
- **Styling**: CSS3 with modern design patterns
- **Storage**: localStorage (simulated API)

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd todo-app-react-query
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🎯 React Query Features Demonstrated

### 1. Basic Queries (`useQuery`)
```typescript
const { data, isLoading, error } = useTodos(filters)
```
- Data fetching with automatic caching
- Loading and error states
- Stale time configuration
- Background refetching

### 2. Infinite Queries (`useInfiniteQuery`)
```typescript
const { data, fetchNextPage, hasNextPage } = useInfiniteTodos(filters, 5)
```
- Pagination with infinite scrolling
- Automatic page management
- Load more functionality

### 3. Suspense Queries (`useSuspenseQuery`)
```typescript
const todo = useTodoSuspense(todoId)
```
- Suspense boundary integration
- Loading fallbacks
- Error boundaries

### 4. Mutations with Optimistic Updates
```typescript
const updateTodo = useUpdateTodo()
updateTodo.mutate({ id, title: 'New Title' })
```
- Optimistic UI updates
- Error handling and rollback
- Loading states
- Cache invalidation

### 5. Query Keys and Cache Management
```typescript
export const todoKeys = {
  all: ['todos'] as const,
  lists: () => [...todoKeys.all, 'list'] as const,
  list: (filters?: TodoFilters) => [...todoKeys.lists(), filters] as const,
  details: () => [...todoKeys.all, 'detail'] as const,
  detail: (id: string) => [...todoKeys.details(), id] as const,
}
```
- Structured query keys
- Automatic cache invalidation
- Query deduplication

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── TodoForm.tsx    # Add new todos
│   ├── TodoList.tsx    # Display todos with infinite scroll
│   ├── TodoItem.tsx    # Individual todo item
│   ├── TodoFilters.tsx # Search and filter controls
│   └── TodoDetail.tsx  # Todo details with suspense
├── hooks/              # React Query hooks
│   └── useTodos.ts     # All todo-related queries and mutations
├── services/           # API layer
│   └── todoApi.ts      # Mock API with localStorage
├── types/              # TypeScript definitions
│   └── todo.ts         # Todo interfaces
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── App.css             # Styles
```

## 🔧 Key Components

### TodoForm
- Form handling with React Query mutations
- Optimistic updates
- Error handling

### TodoList
- Infinite scrolling implementation
- Bulk operations
- Loading and error states

### TodoItem
- Individual todo management
- Inline editing
- Optimistic updates for toggle/delete

### TodoFilters
- Search functionality
- Filter by completion status
- Real-time filtering

## 🎨 UI/UX Features

- **Modern Design**: Clean, responsive interface with glassmorphism effects
- **Loading States**: Skeleton loaders, spinners, and progress indicators
- **Error Handling**: User-friendly error messages with retry options
- **Empty States**: Helpful messages when no todos exist
- **Responsive**: Mobile-first design that works on all devices
- **Accessibility**: Keyboard navigation and screen reader support

## 🔍 React Query DevTools

The app includes React Query DevTools for debugging and monitoring:
- View all queries and their states
- Inspect cache data
- Monitor query performance
- Debug mutations and their effects

Access the DevTools by clicking the floating button in the bottom-right corner of the app.

## 📚 Learning Resources

This project demonstrates several React Query concepts:

1. **Query Basics**: `useQuery`, `useInfiniteQuery`, `useSuspenseQuery`
2. **Mutations**: `useMutation` with optimistic updates
3. **Cache Management**: Query keys, invalidation, and updates
4. **Error Handling**: Error boundaries and retry logic
5. **Performance**: Stale time, background refetching, and deduplication

## 🚀 Advanced Features

### Optimistic Updates
The app demonstrates optimistic updates for better UX:
- Immediate UI feedback
- Automatic rollback on errors
- Consistent state management

### Infinite Scrolling
- Efficient pagination
- Automatic loading states
- Smooth user experience

### Real-time Filtering
- Debounced search
- Instant filter updates
- Preserved state across navigation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [TanStack React Query](https://tanstack.com/query) for the excellent state management library
- [Vite](https://vitejs.dev/) for the fast build tool
- [React](https://react.dev/) for the amazing UI library

---

Happy coding! 🎉
