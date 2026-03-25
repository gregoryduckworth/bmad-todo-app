import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AppHeader } from './AppHeader';

describe('AppHeader', () => {
  it('renders the app title', () => {
    render(<AppHeader />);
    expect(screen.getByText('Todo')).toBeInTheDocument();
  });

  it('renders the subtitle', () => {
    render(<AppHeader />);
    expect(screen.getByText('Stay focused. Get it done.')).toBeInTheDocument();
  });
});
