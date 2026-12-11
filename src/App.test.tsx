import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders library header', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /mitt bibliotek/i })).toBeInTheDocument();
});

test('har sideoverskrift og merket søkefelt', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /knausgårds bøker/i })).toBeInTheDocument();
  expect(screen.getByLabelText('Søk på bok')).toBeInTheDocument();
});

test('bok kan legges til, åpnes og slettes med tastatur', async () => {
  const user = userEvent.setup();
  render(<App />);

  const add = screen.getByRole('button', { name: 'Legg Ute av verden til i biblioteket' });
  add.focus();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('status')).toHaveTextContent('Ute av verden er lagt til i biblioteket');
  expect(screen.getByRole('button', { name: /mitt bibliotek, 1 bok/i })).toHaveAttribute('aria-expanded', 'false');

  screen.getByRole('button', { name: /mitt bibliotek/i }).focus();
  await user.keyboard('{Enter}');
  const dialog = screen.getByRole('dialog', { name: 'Mitt bibliotek' });
  expect(within(dialog).getByRole('button', { name: 'Lukk biblioteket' })).toHaveFocus();

  await user.click(within(dialog).getByRole('button', { name: 'Slett Ute av verden fra biblioteket' }));
  expect(screen.getByRole('status')).toHaveTextContent('Du har 0 bøker i biblioteket');
});

test('søk viser riktig antall treff med en gang', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText('Søk på bok'), 'om h');
  expect(screen.getAllByRole('listitem')).toHaveLength(1);
  expect(screen.getByRole('status')).toHaveTextContent('1 bok funnet');
});

test('samme bok legges bare til én gang', async () => {
  const user = userEvent.setup();
  render(<App />);
  const add = screen.getByRole('button', { name: 'Legg Ute av verden til i biblioteket' });
  await user.click(add);
  await user.click(add);
  expect(screen.getByRole('status')).toHaveTextContent('Ute av verden er allerede i biblioteket.');
  expect(screen.getByRole('button', { name: /mitt bibliotek, 1 bok/i })).toBeInTheDocument();
});
