const MINUTE = 60;
const HOUR = 3600;
const DAY = 86400;
const WEEK = 604800;

export function formatRelativeTime(isoDate: string): string {
  const date = new Date(isoDate);
  const now = new Date();
  const diffSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffSeconds < MINUTE) return 'just now';

  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

  if (diffSeconds < HOUR) {
    return rtf.format(-Math.floor(diffSeconds / MINUTE), 'minute');
  }
  if (diffSeconds < DAY) {
    return rtf.format(-Math.floor(diffSeconds / HOUR), 'hour');
  }
  if (diffSeconds < WEEK) {
    return rtf.format(-Math.floor(diffSeconds / DAY), 'day');
  }

  return date.toLocaleDateString('en', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}
