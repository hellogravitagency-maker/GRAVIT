import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { reloadOnceForChunkError } from './lib/lazyWithRetry';

// Robust ResizeObserver monkey-patch to prevent "ResizeObserver loop completed with undelivered notifications."
// This defers the callback to the next animation frame, completely bypassing the synchronous layout loop limit.
if (typeof window !== 'undefined') {
  const OriginalResizeObserver = window.ResizeObserver;
  window.ResizeObserver = class ResizeObserver extends OriginalResizeObserver {
    constructor(callback: ResizeObserverCallback) {
      super((entries, observer) => {
        window.requestAnimationFrame(() => {
          callback(entries, observer);
        });
      });
    }
  };

  // Recover cleanly from stale HTML chunk hashes without calling event.preventDefault(),
  // which would otherwise make Vite resolve React.lazy imports to undefined.
  window.addEventListener('vite:preloadError', () => {
    reloadOnceForChunkError();
  });
}

import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
