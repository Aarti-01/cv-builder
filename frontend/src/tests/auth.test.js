import { render, screen, fireEvent } from '@testing-library/react';
import Login from '../features/auth/Login';
import axios from 'axios';
jest.mock('axios');

test('logs in user and redirects to dashboard', async () => {
  axios.post.mockResolvedValue({ data: { token: 'tok' }});
  render(<Login />);
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'a@b.com' }});
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'pass' }});
  fireEvent.click(screen.getByRole('button', { name: /login/i }));
  expect(await screen.findByText(/redirecting/i)).toBeInTheDocument();
});