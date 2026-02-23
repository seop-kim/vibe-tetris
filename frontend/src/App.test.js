import { render, screen } from '@testing-library/react';
import App from './App';

test('renders START GAME button', () => {
  render(<App />);
  const btn = screen.getByText(/START GAME/i);
  expect(btn).toBeInTheDocument();
});
