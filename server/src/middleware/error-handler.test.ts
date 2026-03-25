import { describe, it, expect, vi } from 'vitest';
import { errorHandler } from './error-handler.js';
import { AppError, ErrorCodes } from '../types/error.js';
import type { Request, Response, NextFunction } from 'express';

function createMocks() {
  const req = {} as Request;
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  } as unknown as Response;
  const next = vi.fn() as NextFunction;
  return { req, res, next };
}

describe('errorHandler', () => {
  it('handles AppError with structured response', () => {
    const { req, res, next } = createMocks();
    const err = new AppError(ErrorCodes.NOT_FOUND, 'Todo not found', 404);

    errorHandler(err, req, res, next);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({
      error: { code: 'NOT_FOUND', message: 'Todo not found' },
    });
  });

  it('handles AppError with validation details', () => {
    const { req, res, next } = createMocks();
    const details = [{ field: 'title', message: 'Title is required' }];
    const err = new AppError(ErrorCodes.VALIDATION_ERROR, 'Validation failed', 400, details);

    errorHandler(err, req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details,
      },
    });
  });

  it('handles unknown errors as 500', () => {
    const { req, res, next } = createMocks();
    const err = new Error('Something broke');

    errorHandler(err, req, res, next);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'An unexpected error occurred',
      },
    });
  });
});
