import { describe, it, expect, vi } from 'vitest';
import { validate } from './validate.js';
import { createTodoSchema } from '../validation/todo-schemas.js';
import type { Request, Response, NextFunction } from 'express';

function createMocks(body: unknown) {
  const req = { body } as Request;
  const res = {} as Response;
  const next = vi.fn() as NextFunction;
  return { req, res, next };
}

describe('validate middleware', () => {
  const middleware = validate(createTodoSchema);

  it('passes valid input to next()', () => {
    const { req, res, next } = createMocks({ title: 'Buy groceries' });
    middleware(req, res, next);
    expect(next).toHaveBeenCalledWith();
    expect(req.body).toEqual({ title: 'Buy groceries' });
  });

  it('trims whitespace from title', () => {
    const { req, res, next } = createMocks({ title: '  Buy groceries  ' });
    middleware(req, res, next);
    expect(req.body.title).toBe('Buy groceries');
  });

  it('calls next with AppError on empty title', () => {
    const { req, res, next } = createMocks({ title: '' });
    middleware(req, res, next);
    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ code: 'VALIDATION_ERROR', statusCode: 400 }),
    );
  });

  it('calls next with AppError on missing title', () => {
    const { req, res, next } = createMocks({});
    middleware(req, res, next);
    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ code: 'VALIDATION_ERROR' }),
    );
  });
});
