import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import App from './App';
import { AuthContext } from './context/AuthContext';

test('renders the Ready Jobs home page and links to the job listings', () => {
  render(
    <MemoryRouter>
      <AuthContext.Provider value={{ user: null }}>
        <App />
      </AuthContext.Provider>
    </MemoryRouter>,
  );

  expect(screen.getByRole('heading', { name: 'Search Jobs' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Go to Jobs' })).toHaveAttribute('href', '/jobs/');
});
