import type { Todo } from '../types/todo.js';

export function createTestTodo(overrides?: Partial<Todo>): Todo {
  return {
    id: crypto.randomUUID(),
    title: 'Test todo',
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  };
}
