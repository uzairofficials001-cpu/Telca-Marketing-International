/**
 * Shared runtime capability detector for optional Express backend routes (/api/*).
 * On static hosts like Netlify, SPA fallback serves text/html for GET /api/* and 404 for POST /api/*.
 * Probing a lightweight GET endpoint ONCE prevents noisy 404 POST console errors and redundant fetches.
 */

let backendCheckPromise: Promise<boolean> | null = null;
let backendKnownStatus: boolean | null = null;
let cachedPublicDataPromise: Promise<any | null> | null = null;
let cachedSocialsPromise: Promise<any[] | null> | null = null;

function isLikelyStaticHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  return host.endsWith('.netlify.app') || host.endsWith('.vercel.app') || host.endsWith('.pages.dev') || host.endsWith('.github.io');
}

export function getKnownBackendStatus(): boolean | null {
  if (isLikelyStaticHost()) return false;
  return backendKnownStatus;
}

export async function hasExpressBackend(): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  if (isLikelyStaticHost()) {
    backendKnownStatus = false;
    return false;
  }
  if (backendKnownStatus !== null) return backendKnownStatus;
  if (backendCheckPromise) return backendCheckPromise;

  backendCheckPromise = (async () => {
    try {
      const res = await fetch('/api/whatsapp/config', { method: 'GET' });
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      backendKnownStatus = res.ok && ct.includes('application/json');
    } catch {
      backendKnownStatus = false;
    }
    return Boolean(backendKnownStatus);
  })();

  return backendCheckPromise;
}

export async function fetchPublicDataOnce(): Promise<any | null> {
  if (!(await hasExpressBackend())) return null;
  if (cachedPublicDataPromise) return cachedPublicDataPromise;

  cachedPublicDataPromise = (async () => {
    try {
      const res = await fetch('/api/public/data');
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      if (res.ok && ct.includes('application/json')) {
        return await res.json();
      }
    } catch {
      // ignore offline
    }
    return null;
  })();

  return cachedPublicDataPromise;
}

export async function fetchSocialsOnce(): Promise<any[] | null> {
  if (!(await hasExpressBackend())) return null;
  if (cachedSocialsPromise) return cachedSocialsPromise;

  cachedSocialsPromise = (async () => {
    try {
      const res = await fetch('/api/socials');
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      if (res.ok && ct.includes('application/json')) {
        const data = await res.json();
        return Array.isArray(data) ? data : null;
      }
    } catch {
      // ignore offline
    }
    return null;
  })();

  return cachedSocialsPromise;
}
