import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';
import { ErrorBoundary } from './components/error-boundary/error-boundary.tsx';
import { ReactQueryProvider } from '@/providers/react-query-provider';
import { AntDProvider } from '@/providers/antd-provider';
import AppProvider from '@/contexts/app-provider';

import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@/i18n';
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <ReactQueryProvider>
        <AppProvider>
          <AntDProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </AntDProvider>
        </AppProvider>
      </ReactQueryProvider>
    </ErrorBoundary>
    <Toaster position="top-right" richColors closeButton />
  </StrictMode>,
);
