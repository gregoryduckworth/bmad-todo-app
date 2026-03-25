import { useState, useRef } from 'react';
import { useTodoStore } from '../store/todo-store.js';

const MAX_LENGTH = 255;

export function TodoInput() {
  const [title, setTitle] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const addTodo = useTodoStore((s) => s.addTodo);

  const trimmed = title.trim();
  const remaining = MAX_LENGTH - title.length;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!trimmed) return;
    await addTodo(trimmed);
    setTitle('');
    inputRef.current?.focus();
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <label htmlFor="todo-input" className="sr-only">
            New todo
          </label>
          <input
            ref={inputRef}
            id="todo-input"
            autoFocus
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={MAX_LENGTH}
            placeholder="What needs to be done?"
            autoComplete="off"
            className="w-full rounded-lg border border-border bg-surface-raised px-4 py-3
              text-text-primary placeholder:text-text-muted
              focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30
              transition-colors"
          />
          {title.length > 200 && (
            <span
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-text-muted"
              aria-live="polite"
            >
              {remaining}
            </span>
          )}
        </div>
        <button
          type="submit"
          disabled={!trimmed}
          className="rounded-lg bg-accent px-5 py-3 font-medium text-white
            hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent/50
            disabled:cursor-not-allowed disabled:opacity-40
            transition-colors"
        >
          Add
        </button>
      </div>
    </form>
  );
}
