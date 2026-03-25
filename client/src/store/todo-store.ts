import { create } from 'zustand';
import type { Todo, ApiError } from '../types/todo.js';
import { apiClient } from '../api/api-client.js';

interface TodoState {
  todos: Todo[];
  isLoading: boolean;
  error: ApiError | null;
  fetchTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useTodoStore = create<TodoState>((set, get) => ({
  todos: [],
  isLoading: false,
  error: null,

  clearError: () => set({ error: null }),

  fetchTodos: async () => {
    set({ isLoading: true, error: null });
    try {
      const todos = await apiClient.getTodos();
      set({ todos, isLoading: false });
    } catch (err) {
      set({
        isLoading: false,
        error: extractApiError(err),
      });
    }
  },

  addTodo: async (title: string) => {
    const tempId = `temp-${Date.now()}`;
    const optimisticTodo: Todo = {
      id: tempId,
      title,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    set((state) => ({
      todos: [optimisticTodo, ...state.todos],
      error: null,
    }));

    try {
      const created = await apiClient.createTodo(title);
      set((state) => ({
        todos: state.todos.map((t) => (t.id === tempId ? created : t)),
      }));
    } catch (err) {
      set((state) => ({
        todos: state.todos.filter((t) => t.id !== tempId),
        error: extractApiError(err),
      }));
    }
  },

  toggleTodo: async (id: string) => {
    const todo = get().todos.find((t) => t.id === id);
    if (!todo) return;

    const previousCompleted = todo.completed;
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      ),
      error: null,
    }));

    try {
      const updated = await apiClient.updateTodo(id, {
        completed: !previousCompleted,
      });
      set((state) => ({
        todos: state.todos.map((t) => (t.id === id ? updated : t)),
      }));
    } catch (err) {
      set((state) => ({
        todos: state.todos.map((t) =>
          t.id === id ? { ...t, completed: previousCompleted } : t,
        ),
        error: extractApiError(err),
      }));
    }
  },

  deleteTodo: async (id: string) => {
    const previousTodos = get().todos;

    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
      error: null,
    }));

    try {
      await apiClient.deleteTodo(id);
    } catch (err) {
      set({
        todos: previousTodos,
        error: extractApiError(err),
      });
    }
  },
}));

function extractApiError(err: unknown): ApiError {
  if (
    err &&
    typeof err === 'object' &&
    'apiError' in err &&
    err.apiError &&
    typeof err.apiError === 'object'
  ) {
    return err.apiError as ApiError;
  }
  return {
    code: 'NETWORK_ERROR',
    message: err instanceof Error ? err.message : 'An unexpected error occurred',
  };
}
