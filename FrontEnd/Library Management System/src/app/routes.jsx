import { createBrowserRouter } from 'react-router';
import Layout from './pages/Layout';
import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import Members from './pages/Members';
import Borrowing from './pages/Borrowing';
import Transactions from './pages/Transactions';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'books', Component: Books },
      { path: 'members', Component: Members },
      { path: 'borrowing', Component: Borrowing },
      { path: 'transactions', Component: Transactions },
    ],
  },
]);
