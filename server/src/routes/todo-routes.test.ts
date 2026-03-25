import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { errorHandler } from '../middleware/error-handler.js';
import { AppError, ErrorCodes } from '../types/error.js';

vi.mock('../services/todo-service.js', () => ({
  todoService: {
    getAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}));

import todoRoutes from './todo-routes.js';
import { todoService } from '../services/todo-service.js';

const mockService = vi.mocked(todoService);

const sampleTodo = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  title: 'Buy groceries',
  completed: false,
  createdAt: '2026-03-24T10:00:00.000Z',
  updatedAt: '2026-03-24T10:00:00.000Z',
};

function createApp() {
  const app = express();
  app.use(express.json());
  app.use('/api/todos', todoRoutes);
  app.use(errorHandler);
  return app;
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('GET /api/todos', () => {
  it('returns 200 and a list of todos', async () => {
    mockService.getAll.mockResolvedValue([sampleTodo]);
    const res = await request(createApp()).get('/api/todos');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([sampleTodo]);
    expect(mockService.getAll).toHaveBeenCalledOnce();
  });

  it('returns empty array when no todos', async () => {
    mockService.getAll.mockResolvedValue([]);
    const res = await request(createApp()).get('/api/todos');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});

describe('POST /api/todos', () => {
  it('returns 201 and created todo', async () => {
    mockService.create.mockResolvedValue(sampleTodo);
    const res = await request(createApp())
      .post('/api/todos')
      .send({ title: 'Buy groceries' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual(sampleTodo);
    expect(mockService.create).toHaveBeenCalledWith({ title: 'Buy groceries' });
  });

  it('returns 400 for empty title', async () => {
    const res = await request(createApp()).post('/api/todos').send({ title: '' });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe(ErrorCodes.VALIDATION_ERROR);
  });

  it('returns 400 when title is missing', async () => {
    const res = await request(createApp()).post('/api/todos').send({});
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe(ErrorCodes.VALIDATION_ERROR);
  });
});

describe('PATCH /api/todos/:id', () => {
  it('returns 200 and updated todo', async () => {
    const updated = { ...sampleTodo, completed: true };
    mockService.update.mockResolvedValue(updated);
    const res = await request(createApp())
      .patch(`/api/todos/${sampleTodo.id}`)
      .send({ completed: true });
    expect(res.status).toBe(200);
    expect(res.body).toEqual(updated);
    expect(mockService.update).toHaveBeenCalledWith(sampleTodo.id, { completed: true });
  });

  it('returns 404 when todo not found', async () => {
    mockService.update.mockRejectedValue(
      new AppError(ErrorCodes.NOT_FOUND, 'Todo not found', 404),
    );
    const res = await request(createApp())
      .patch(`/api/todos/${sampleTodo.id}`)
      .send({ completed: true });
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe(ErrorCodes.NOT_FOUND);
  });

  it('returns 400 when body has no updatable fields', async () => {
    const res = await request(createApp())
      .patch(`/api/todos/${sampleTodo.id}`)
      .send({});
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe(ErrorCodes.VALIDATION_ERROR);
  });
});

describe('DELETE /api/todos/:id', () => {
  it('returns 204 when deleted', async () => {
    mockService.delete.mockResolvedValue(undefined);
    const res = await request(createApp()).delete(`/api/todos/${sampleTodo.id}`);
    expect(res.status).toBe(204);
    expect(mockService.delete).toHaveBeenCalledWith(sampleTodo.id);
  });

  it('returns 404 when todo not found', async () => {
    mockService.delete.mockRejectedValue(
      new AppError(ErrorCodes.NOT_FOUND, 'Todo not found', 404),
    );
    const res = await request(createApp()).delete(`/api/todos/${sampleTodo.id}`);
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe(ErrorCodes.NOT_FOUND);
  });
});
