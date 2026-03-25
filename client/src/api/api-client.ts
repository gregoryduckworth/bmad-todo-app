import type { ApiError, ApiErrorResponse } from '../types/todo.js';

const BASE_URL = '/api';

class ApiClientError extends Error {
  constructor(
    public readonly apiError: ApiError,
    public readonly status: number,
  ) {
    super(apiError.message);
    this.name = 'ApiClientError';
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let apiError: ApiError;
    try {
      const body = (await response.json()) as ApiErrorResponse;
      apiError = body.error;
    } catch {
      apiError = {
        code: 'NETWORK_ERROR',
        message: 'An unexpected error occurred',
      };
    }
    throw new ApiClientError(apiError, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export type { ApiClientError };

export const apiClient = {
  getTodos: () => request<import('../types/todo.js').Todo[]>('/todos'),

  createTodo: (title: string) =>
    request<import('../types/todo.js').Todo>('/todos', {
      method: 'POST',
      body: JSON.stringify({ title }),
    }),

  updateTodo: (id: string, data: { title?: string; completed?: boolean }) =>
    request<import('../types/todo.js').Todo>(`/todos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  deleteTodo: (id: string) =>
    request<void>(`/todos/${id}`, {
      method: 'DELETE',
    }),
};
