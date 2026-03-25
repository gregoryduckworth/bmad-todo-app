import { describe, it, expect } from 'vitest';
import { createTestTodo } from './test-utils';

describe('createTestTodo', () => {
  it('returns a todo with default values', () => {
    const todo = createTestTodo();
    expect(todo.id).toBeTruthy();
    expect(todo.title).toBe('Test todo');
    expect(todo.completed).toBe(false);
    expect(todo.createdAt).toBeTruthy();
    expect(todo.updatedAt).toBeTruthy();
  });

  it('accepts overrides', () => {
    const todo = createTestTodo({ title: 'Custom', completed: true });
    expect(todo.title).toBe('Custom');
    expect(todo.completed).toBe(true);
  });
});
