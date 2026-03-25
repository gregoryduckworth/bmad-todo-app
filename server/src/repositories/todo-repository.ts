import { pool } from '../config/database.js';
import type { Todo, TodoRow, CreateTodoInput, UpdateTodoInput } from '../types/todo.js';

function toDto(row: TodoRow): Todo {
  return {
    id: row.id,
    title: row.title,
    completed: row.completed,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
  };
}

export const todoRepository = {
  async findAll(): Promise<Todo[]> {
    const result = await pool.query<TodoRow>(
      'SELECT id, title, completed, created_at, updated_at FROM todos ORDER BY created_at DESC',
    );
    return result.rows.map(toDto);
  },

  async findById(id: string): Promise<Todo | null> {
    const result = await pool.query<TodoRow>(
      'SELECT id, title, completed, created_at, updated_at FROM todos WHERE id = $1',
      [id],
    );
    return result.rows[0] ? toDto(result.rows[0]) : null;
  },

  async create(input: CreateTodoInput): Promise<Todo> {
    const result = await pool.query<TodoRow>(
      `INSERT INTO todos (title) VALUES ($1)
       RETURNING id, title, completed, created_at, updated_at`,
      [input.title],
    );
    return toDto(result.rows[0]);
  },

  async update(id: string, input: UpdateTodoInput): Promise<Todo | null> {
    const fields: string[] = [];
    const values: unknown[] = [];
    let paramIndex = 1;

    if (input.title !== undefined) {
      fields.push(`title = $${paramIndex++}`);
      values.push(input.title);
    }
    if (input.completed !== undefined) {
      fields.push(`completed = $${paramIndex++}`);
      values.push(input.completed);
    }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const result = await pool.query<TodoRow>(
      `UPDATE todos SET ${fields.join(', ')} WHERE id = $${paramIndex}
       RETURNING id, title, completed, created_at, updated_at`,
      values,
    );
    return result.rows[0] ? toDto(result.rows[0]) : null;
  },

  async delete(id: string): Promise<boolean> {
    const result = await pool.query('DELETE FROM todos WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  },
};
