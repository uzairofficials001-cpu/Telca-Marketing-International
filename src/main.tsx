import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const CLIENT_CACHE_VERSION = '2026-telca-v3';

// Automatically clear stale browser caches from prior deployments on version bump
if (typeof window !== 'undefined') {
  try {
    const prevVer = window.localStorage.getItem('telca_asset_cache_ver');
    if (prevVer !== CLIENT_CACHE_VERSION) {
      window.localStorage.setItem('telca_asset_cache_ver', CLIENT_CACHE_VERSION);
      if ('caches' in window) {
        void window.caches.keys().then((keys) => {
          keys.forEach((k) => {
            void window.caches.delete(k);
          });
        });
      }
    }
  } catch {
    // Ignore storage access limitations
  }
}

createRoot(document.getElementById('root')!).render(<App />);

// Register PWA Service Worker strictly after load + idle so it never competes with initial LCP/FCP bandwidth
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  const scheduleSw = () => {
    window.setTimeout(() => {
      import('./utils/pushNotifications.ts')
        .then(async ({ registerAppServiceWorker }) => {
          const reg = await registerAppServiceWorker();
          if (reg && typeof reg.update === 'function') {
            void reg.update().catch(() => {});
          }
        })
        .catch(() => {});
    }, 3500);
  };

  if (document.readyState === 'complete') {
    scheduleSw();
  } else {
    window.addEventListener('load', scheduleSw, { once: true });
  }
}
