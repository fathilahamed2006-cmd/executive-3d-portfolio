import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ErrorBoundary
      fallback={
        <div style={{ padding: 32, color: '#F5F3EE', fontFamily: 'sans-serif' }}>
          <h1>Something went wrong</h1>
          <p>Please reload the page. You can also reach Fathil Ahamed at fathilahamed2006@gmail.com.</p>
        </div>
      }
    >
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
