import { Router } from 'express';
import type { Request, Response, NextFunction } from 'express';
import { todoService } from '../services/todo-service.js';
import { validate } from '../middleware/validate.js';
import { createTodoSchema, updateTodoSchema } from '../validation/todo-schemas.js';

const router = Router();

function paramId(req: Request): string {
  const id = req.params.id;
  return Array.isArray(id) ? id[0] : id;
}

router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const todos = await todoService.getAll();
    res.json(todos);
  } catch (err) {
    next(err);
  }
});

router.post('/', validate(createTodoSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const todo = await todoService.create(req.body);
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', validate(updateTodoSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const todo = await todoService.update(paramId(req), req.body);
    res.json(todo);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await todoService.delete(paramId(req));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
