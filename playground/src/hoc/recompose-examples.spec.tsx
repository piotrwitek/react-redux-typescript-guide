import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

import { RecomposeCounter, RecomposeToggle } from './recompose-examples';

describe('Recompose examples', () => {
  describe('RecomposeCounter', () => {
    it('renders counter with increment and reset behavior', () => {
      render(
        <RecomposeCounter title="Recompose counter" initialCount={3} step={2} />
      );

      expect(screen.getByText('Recompose counter: 3')).toBeInTheDocument();

      const increment = screen.getByRole('button', { name: 'Increment' });
      fireEvent.click(increment);

      expect(screen.getByText('Recompose counter: 5')).toBeInTheDocument();

      const reset = screen.getByRole('button', { name: 'Reset' });
      fireEvent.click(reset);

      expect(screen.getByText('Recompose counter: 3')).toBeInTheDocument();
    });

    it('uses default initialCount of 0', () => {
      render(<RecomposeCounter title="Default counter" />);

      expect(screen.getByText('Default counter: 0')).toBeInTheDocument();
    });
  });

  describe('RecomposeToggle', () => {
    it('toggles open/close state', () => {
      render(<RecomposeToggle label="Show details" initiallyOpen />);

      expect(screen.getByText('Show details')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: 'Close' }));

      expect(
        screen.queryByRole('button', { name: 'Close' })
      ).not.toBeInTheDocument();
    });
  });
});
