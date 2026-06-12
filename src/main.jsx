import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { CurrencyProvider } from './contexts/CurrencyContext.jsx';
import { ExpenseProvider } from './contexts/ExpenseContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CurrencyProvider>
        <ExpenseProvider>
          <App />
        </ExpenseProvider>
      </CurrencyProvider>
    </AuthProvider>
  </StrictMode>,
);
