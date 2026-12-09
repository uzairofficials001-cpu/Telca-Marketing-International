import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

// Register PWA Service Worker strictly after load + idle so it never competes with initial LCP/FCP bandwidth
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  const scheduleSw = () => {
    window.setTimeout(() => {
      import('./utils/pushNotifications.ts')
        .then(({ registerAppServiceWorker }) => registerAppServiceWorker())
        .catch(() => {});
    }, 3500);
  };

  if (document.readyState === 'complete') {
    scheduleSw();
  } else {
    window.addEventListener('load', scheduleSw, { once: true });
  }
}
