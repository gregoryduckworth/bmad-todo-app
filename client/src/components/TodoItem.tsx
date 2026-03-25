import { useState, useRef, useEffect } from 'react';
import { useTodoStore } from '../store/todo-store.js';
import { formatRelativeTime } from '../utils/format-time.js';
import type { Todo } from '../types/todo.js';

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const toggleTodo = useTodoStore((s) => s.toggleTodo);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const deleteRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (confirmingDelete) {
      cancelRef.current?.focus();
    }
  }, [confirmingDelete]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape' && confirmingDelete) {
      setConfirmingDelete(false);
      deleteRef.current?.focus();
    }
  }

  async function handleConfirmDelete() {
    setConfirmingDelete(false);
    await deleteTodo(todo.id);
  }

  return (
    <li
      data-todo-id={todo.id}
      className={`group flex items-start gap-3 rounded-lg border border-border
        bg-surface-raised p-4 transition-colors
        ${todo.completed ? 'opacity-70' : ''}`}
      onKeyDown={handleKeyDown}
    >
      <label className="relative mt-0.5 flex cursor-pointer items-center">
        <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
            className="peer absolute inset-0 z-10 h-5 w-5 cursor-pointer opacity-0"
            aria-label={`Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`}
          />
          <span
            className="pointer-events-none flex h-5 w-5 items-center justify-center rounded border-2 border-border
              transition-colors
              peer-checked:border-success peer-checked:bg-success
              peer-focus-visible:ring-2 peer-focus-visible:ring-accent/50"
            aria-hidden="true"
          >
            {todo.completed && (
              <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </span>
        </span>
      </label>

      <div className="min-w-0 flex-1">
        <p
          className={`text-sm leading-snug break-words
            ${todo.completed
              ? 'text-text-muted line-through decoration-text-muted/50'
              : 'text-text-primary'
            }`}
        >
          {todo.title}
        </p>
        <time
          dateTime={todo.createdAt}
          title={new Date(todo.createdAt).toLocaleString()}
          className="mt-1 block text-xs text-text-muted"
        >
          {formatRelativeTime(todo.createdAt)}
        </time>
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-1">
        {confirmingDelete ? (
          <div role="alertdialog" aria-label="Confirm delete" className="flex items-center gap-1">
            <button
              ref={cancelRef}
              onClick={() => setConfirmingDelete(false)}
              className="rounded px-2 py-1 text-xs text-text-secondary
                hover:bg-surface hover:text-text-primary
                focus:outline-none focus:ring-2 focus:ring-accent/50
                transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmDelete}
              className="rounded bg-danger px-2 py-1 text-xs font-medium text-white
                hover:bg-danger-hover
                focus:outline-none focus:ring-2 focus:ring-danger/50
                transition-colors"
            >
              Delete
            </button>
          </div>
        ) : (
          <button
            ref={deleteRef}
            onClick={() => setConfirmingDelete(true)}
            aria-label={`Delete "${todo.title}"`}
            className="rounded p-1 text-text-muted opacity-0
              hover:bg-danger/10 hover:text-danger
              focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-danger/50
              group-hover:opacity-100 group-focus-within:opacity-100
              transition-all"
          >
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
              <path d="M5 2h6M2 4h12M3 4l1 10a1 1 0 001 1h6a1 1 0 001-1l1-10M6 7v4M10 7v4"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>
    </li>
  );
}
