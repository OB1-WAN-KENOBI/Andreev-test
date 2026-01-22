import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App.tsx';
import { ThemeProvider } from './contexts/ThemeContext';
import { ActionLogProvider } from './hooks/useActionLog';

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <ThemeProvider>
        <ActionLogProvider>
          <App />
        </ActionLogProvider>
      </ThemeProvider>
    </StrictMode>
  );
}
