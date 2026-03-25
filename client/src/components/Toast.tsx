import { useState, useEffect, useCallback } from 'react';
import { useTodoStore } from '../store/todo-store.js';

const TOAST_DURATION = 5000;

export function Toast() {
  const error = useTodoStore((s) => s.error);
  const clearError = useTodoStore((s) => s.clearError);
  const isLoading = useTodoStore((s) => s.isLoading);
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');

  const dismiss = useCallback(() => {
    setVisible(false);
    clearError();
  }, [clearError]);

  useEffect(() => {
    if (error && !isLoading) {
      setMessage(error.message);
      setVisible(true);
      const timer = setTimeout(dismiss, TOAST_DURATION);
      return () => clearTimeout(timer);
    }
  }, [error, isLoading, dismiss]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2"
    >
      <div className="flex items-center gap-3 rounded-lg border border-danger/20
        bg-surface-raised px-4 py-3 shadow-lg">
        <svg
          className="h-4 w-4 shrink-0 text-danger"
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
        <p className="text-sm text-text-primary">{message}</p>
        <button
          onClick={dismiss}
          aria-label="Dismiss notification"
          className="ml-2 rounded p-1 text-text-muted hover:text-text-primary
            focus:outline-none focus:ring-2 focus:ring-accent/50
            transition-colors"
        >
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
