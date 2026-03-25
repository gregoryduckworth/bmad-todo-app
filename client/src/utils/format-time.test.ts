import { describe, it, expect, vi, afterEach } from 'vitest';
import { formatRelativeTime } from './format-time';

describe('formatRelativeTime', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns "just now" for times less than a minute ago', () => {
    const now = new Date();
    const thirtySecsAgo = new Date(now.getTime() - 30 * 1000).toISOString();
    expect(formatRelativeTime(thirtySecsAgo)).toBe('just now');
  });

  it('returns relative minutes for times less than an hour ago', () => {
    const now = new Date();
    const fiveMinAgo = new Date(now.getTime() - 5 * 60 * 1000).toISOString();
    const result = formatRelativeTime(fiveMinAgo);
    expect(result).toMatch(/5 minutes ago/);
  });

  it('returns relative hours for times less than a day ago', () => {
    const now = new Date();
    const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString();
    const result = formatRelativeTime(twoHoursAgo);
    expect(result).toMatch(/2 hours ago/);
  });

  it('returns relative days for times less than a week ago', () => {
    const now = new Date();
    const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString();
    const result = formatRelativeTime(threeDaysAgo);
    expect(result).toMatch(/3 days ago/);
  });

  it('returns formatted date for times more than a week ago', () => {
    const oldDate = new Date('2025-01-15T12:00:00Z').toISOString();
    const result = formatRelativeTime(oldDate);
    expect(result).toMatch(/Jan/);
  });
});
