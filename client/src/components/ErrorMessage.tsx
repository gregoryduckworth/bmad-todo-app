import { useTodoStore } from '../store/todo-store.js';

export function ErrorMessage() {
  const error = useTodoStore((s) => s.error);
  const fetchTodos = useTodoStore((s) => s.fetchTodos);

  if (!error) return null;

  return (
    <div
      role="alert"
      className="mb-4 rounded-lg border border-danger/20 bg-danger/5 p-4"
    >
      <div className="flex items-start gap-3">
        <svg
          className="mt-0.5 h-5 w-5 shrink-0 text-danger"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
        <div className="flex-1">
          <p className="text-sm font-medium text-danger">
            Something went wrong
          </p>
          <p className="mt-1 text-sm text-text-secondary">{error.message}</p>
        </div>
        <button
          onClick={() => fetchTodos()}
          className="rounded-md px-3 py-1 text-sm font-medium text-danger
            hover:bg-danger/10
            focus:outline-none focus:ring-2 focus:ring-danger/50
            transition-colors"
        >
          Retry
        </button>
      </div>
    </div>
  );
}
