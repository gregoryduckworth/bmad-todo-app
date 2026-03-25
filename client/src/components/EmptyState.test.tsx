import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('renders empty state message', () => {
    render(<EmptyState />);
    expect(screen.getByText('No todos yet')).toBeInTheDocument();
  });

  it('provides guidance to add a todo', () => {
    render(<EmptyState />);
    expect(screen.getByText('Add one above to get started.')).toBeInTheDocument();
  });
});
