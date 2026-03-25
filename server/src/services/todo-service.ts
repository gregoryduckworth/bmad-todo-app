import { todoRepository } from '../repositories/todo-repository.js';
import { AppError, ErrorCodes } from '../types/error.js';
import type { Todo, CreateTodoInput, UpdateTodoInput } from '../types/todo.js';

export const todoService = {
  async getAll(): Promise<Todo[]> {
    return todoRepository.findAll();
  },

  async getById(id: string): Promise<Todo> {
    const todo = await todoRepository.findById(id);
    if (!todo) {
      throw new AppError(ErrorCodes.NOT_FOUND, `Todo with id '${id}' not found`, 404);
    }
    return todo;
  },

  async create(input: CreateTodoInput): Promise<Todo> {
    return todoRepository.create(input);
  },

  async update(id: string, input: UpdateTodoInput): Promise<Todo> {
    const todo = await todoRepository.update(id, input);
    if (!todo) {
      throw new AppError(ErrorCodes.NOT_FOUND, `Todo with id '${id}' not found`, 404);
    }
    return todo;
  },

  async delete(id: string): Promise<void> {
    const deleted = await todoRepository.delete(id);
    if (!deleted) {
      throw new AppError(ErrorCodes.NOT_FOUND, `Todo with id '${id}' not found`, 404);
    }
  },
};
