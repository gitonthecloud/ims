import { render, screen, queryByAttribute } from '@testing-library/react';
import App from './App';


const getById = queryByAttribute.bind(null, 'id');


test('renders app', () => {
const { container } = render(<App />);
  const element = getById(container, "ims");
  expect(element).toBeInTheDocument();
  const title = screen.getByText(/Inventory Management System/i);
  expect(title).toBeInTheDocument();
});

test('app buttons exist', async () => {
  render(<App />);
  const itButton = screen.getByRole('button', { name: /Inventory Tracking/ });
  expect(itButton).toBeInTheDocument();
  const omButton = screen.getByRole('button', { name: /Order Management/ });
  expect(omButton).toBeInTheDocument();
  const reportButton = screen.getByRole('button', { name: /Reporting/ });
  expect(reportButton).toBeInTheDocument();
  const analyButton = screen.getByRole('button', { name: /Analytics/ });
  expect(analyButton).toBeInTheDocument();
  const dfButton = screen.getByRole('button', { name: /Demand Forecasting/ });
  expect(dfButton).toBeInTheDocument();
  const soButton = screen.getByRole('button', { name: /Stock Optimization/ });
  expect(soButton).toBeInTheDocument();
});

test('app links exist', async () => {
  render(<App />);
  const homeLink = screen.getByRole("link", { name: /Home/ });
  expect(homeLink).toBeInTheDocument();
  const aboutLink = screen.getByRole("link", { name: /About/ });
  expect(aboutLink).toBeInTheDocument();
});