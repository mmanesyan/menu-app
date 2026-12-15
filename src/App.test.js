import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const addDish = async (name) => {
  const card = screen.getByRole('heading', { name }).closest('.menu-item');
  await userEvent.click(within(card).getByRole('button', { name: /add to order/i }));
};

test('renders the restaurant name and every menu category', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Delicious Eats' })).toBeInTheDocument();
  ['Starters', 'Main Course', 'Desserts', 'Drinks'].forEach((category) => {
    expect(screen.getByRole('heading', { level: 2, name: category })).toBeInTheDocument();
  });
});

test('does not show the order button while the order is empty', () => {
  render(<App />);
  expect(screen.queryByRole('button', { name: /view order/i })).not.toBeInTheDocument();
});

test('opens the order when a dish is added and counts items', async () => {
  render(<App />);
  await addDish('Garlic Bread');
  await addDish('Garlic Bread');
  await addDish('Tiramisu');
  expect(screen.getByRole('heading', { name: 'Your Order' })).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'Hide Order' }));
  expect(screen.queryByRole('heading', { name: 'Your Order' })).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'View Order (3 items)' })).toBeInTheDocument();
});

test('shows the order with quantities and lets the guest remove items', async () => {
  render(<App />);
  await addDish('Margherita Pizza');

  const summary = screen.getByRole('heading', { name: 'Your Order' }).closest('.order-summary');
  expect(within(summary).getByText('Margherita Pizza')).toBeInTheDocument();
  expect(within(summary).getByText(/total:/i)).toBeInTheDocument();

  await userEvent.click(within(summary).getAllByRole('button', { name: '-' })[0]);
  expect(screen.queryByRole('heading', { name: 'Your Order' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /view order/i })).not.toBeInTheDocument();
});

test('places an order for a table and confirms it', async () => {
  render(<App />);
  await addDish('Spaghetti Carbonara');
  await userEvent.click(screen.getByRole('button', { name: /checkout/i }));

  await userEvent.type(screen.getByLabelText('Your Name'), 'Ani');
  await userEvent.type(screen.getByLabelText('Table Number'), '7');
  await userEvent.click(screen.getByRole('button', { name: /place order/i }));

  expect(screen.getByText('Order Placed Successfully!')).toBeInTheDocument();
  expect(screen.getByText(/served to table 7/i)).toBeInTheDocument();
});
