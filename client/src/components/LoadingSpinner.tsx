export function LoadingSpinner() {
  return (
    <div className="flex justify-center py-16" role="status" aria-busy="true">
      <div className="flex flex-col items-center gap-3">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent"
          aria-hidden="true"
        />
        <span className="text-sm text-text-muted">Loading todos...</span>
      </div>
    </div>
  );
}
