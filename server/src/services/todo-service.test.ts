import { describe, it, expect, vi, beforeEach } from 'vitest';
import { todoService } from './todo-service.js';
import { todoRepository } from '../repositories/todo-repository.js';
import { AppError } from '../types/error.js';

vi.mock('../repositories/todo-repository.js', () => ({
  todoRepository: {
    findAll: vi.fn(),
    findById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}));

const mockRepo = vi.mocked(todoRepository);

const testTodo = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  title: 'Test todo',
  completed: false,
  createdAt: '2026-03-24T10:00:00.000Z',
  updatedAt: '2026-03-24T10:00:00.000Z',
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe('TodoService', () => {
  describe('getAll', () => {
    it('returns all todos from repository', async () => {
      mockRepo.findAll.mockResolvedValue([testTodo]);
      const result = await todoService.getAll();
      expect(result).toEqual([testTodo]);
      expect(mockRepo.findAll).toHaveBeenCalledOnce();
    });

    it('returns empty array when no todos exist', async () => {
      mockRepo.findAll.mockResolvedValue([]);
      const result = await todoService.getAll();
      expect(result).toEqual([]);
    });
  });

  describe('getById', () => {
    it('returns todo when found', async () => {
      mockRepo.findById.mockResolvedValue(testTodo);
      const result = await todoService.getById(testTodo.id);
      expect(result).toEqual(testTodo);
    });

    it('throws NOT_FOUND when todo does not exist', async () => {
      mockRepo.findById.mockResolvedValue(null);
      await expect(todoService.getById('nonexistent')).rejects.toThrow(AppError);
      await expect(todoService.getById('nonexistent')).rejects.toMatchObject({
        code: 'NOT_FOUND',
        statusCode: 404,
      });
    });
  });

  describe('create', () => {
    it('creates a todo and returns it', async () => {
      mockRepo.create.mockResolvedValue(testTodo);
      const result = await todoService.create({ title: 'Test todo' });
      expect(result).toEqual(testTodo);
      expect(mockRepo.create).toHaveBeenCalledWith({ title: 'Test todo' });
    });
  });

  describe('update', () => {
    it('updates and returns the todo when found', async () => {
      const updated = { ...testTodo, completed: true };
      mockRepo.update.mockResolvedValue(updated);
      const result = await todoService.update(testTodo.id, { completed: true });
      expect(result).toEqual(updated);
    });

    it('throws NOT_FOUND when updating non-existent todo', async () => {
      mockRepo.update.mockResolvedValue(null);
      await expect(
        todoService.update('nonexistent', { completed: true }),
      ).rejects.toThrow(AppError);
    });
  });

  describe('delete', () => {
    it('deletes the todo when found', async () => {
      mockRepo.delete.mockResolvedValue(true);
      await expect(todoService.delete(testTodo.id)).resolves.toBeUndefined();
    });

    it('throws NOT_FOUND when deleting non-existent todo', async () => {
      mockRepo.delete.mockResolvedValue(false);
      await expect(todoService.delete('nonexistent')).rejects.toThrow(AppError);
    });
  });
});
