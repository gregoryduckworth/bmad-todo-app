import { useEffect } from 'react';
import { useTodoStore } from './store/todo-store.js';
import { AppHeader } from './components/AppHeader.js';
import { TodoInput } from './components/TodoInput.js';
import { TodoList } from './components/TodoList.js';
import { EmptyState } from './components/EmptyState.js';
import { LoadingSpinner } from './components/LoadingSpinner.js';
import { ErrorMessage } from './components/ErrorMessage.js';
import { Toast } from './components/Toast.js';

export function App() {
  const todos = useTodoStore((s) => s.todos);
  const isLoading = useTodoStore((s) => s.isLoading);
  const error = useTodoStore((s) => s.error);
  const fetchTodos = useTodoStore((s) => s.fetchTodos);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const showEmptyState = !isLoading && !error && todos.length === 0;
  const showTodos = !isLoading && todos.length > 0;

  return (
    <div className="mx-auto max-w-xl px-4 py-8 sm:py-16">
      <AppHeader />
      <main>
        <TodoInput />
        <ErrorMessage />
        {isLoading && <LoadingSpinner />}
        {showEmptyState && <EmptyState />}
        {showTodos && <TodoList />}
      </main>
      <Toast />
    </div>
  );
}
