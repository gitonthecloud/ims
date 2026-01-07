import { render, screen, queryByAttribute, fireEvent, waitFor } from '@testing-library/react';
import Products, { API_URL } from './products';


const getById = queryByAttribute.bind(null, 'id');

test('products API call can be invoked', async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve([{
          id: 122,
          name: 'iphone',
          quantity: 32,
          price: 33000 }]),
      ok: true,
      status: 200
    })
  );

  // jest.mock(API_URL, () => ({
  //   fetchData: jest.fn(() => Promise.resolve([{
  //     id: 122,
  //     name: 'iphone',
  //     quantity: 32,
  //     price: 33000 }]))
  // }));

  render(<Products />);
  const nm = await screen.findByText(/iphone/i);
  expect(nm).toBeInTheDocument();
  const qty = await screen.findByText(/32/i);
  expect(qty).toBeInTheDocument();
  const price = await screen.findByText(/33000/i);
  expect(price).toBeInTheDocument();

  // Cleanup mock
  global.fetch.mockRestore(); // same as jest.clearAllMocks(); ??

});

test('add product API call can be invoked', async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(),
      ok: true,
      status: 200
    })
  );

  render(<Products />);
  const addButton = screen.getByRole('button', { name: /Add Item/ });
  expect(addButton).toBeInTheDocument();
  fireEvent.click(addButton);

  await waitFor( () => {
    // Expect no changes
  });

  // Cleanup mock
  global.fetch.mockRestore();

});

test('delete product API call can be invoked', async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve([{
          id: 122,
          name: 'iphone',
          quantity: 32,
          price: 33000 }]),
      ok: true,
      status: 200
    })
  );

  render(<Products />);
  await waitFor( () => {
    const deleteButton = screen.getByRole('button', { name: /Delete/ });
    expect(deleteButton).toBeInTheDocument();
    fireEvent.click(deleteButton);
  });

  // Cleanup mock
  global.fetch.mockRestore();

});