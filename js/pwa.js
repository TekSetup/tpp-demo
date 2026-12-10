// Installable and offline (PWA): registers the service worker (sw.js) and keeps the browser's
// install prompt (Chrome, Android) so Profile can offer an "Install" button. iOS has no prompt:
// Profile shows the "Add to Home Screen" steps instead.

let deferred = null;
const listeners = [];

export const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const canPrompt = () => !!deferred;
export const onInstallChange = (fn) => listeners.push(fn);

export async function promptInstall() {
  if (!deferred) return false;
  deferred.prompt();
  const { outcome } = await deferred.userChoice;
  deferred = null;
  listeners.forEach((fn) => fn());
  return outcome === 'accepted';
}

export function initPwa() {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; listeners.forEach((fn) => fn()); });
  window.addEventListener('appinstalled', () => { deferred = null; listeners.forEach((fn) => fn()); });
  // Skipped on localhost so edits are never served from the cache; add ?sw to the URL to test it locally.
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (!('serviceWorker' in navigator)) return;
  if (!local || new URLSearchParams(location.search).has('sw')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  } else {
    // A worker left over from an earlier ?sw test would keep serving stale files: remove it and its caches.
    navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister()));
    if (window.caches) caches.keys().then((keys) => keys.filter((k) => k.startsWith('tpp-mockup-')).forEach((k) => caches.delete(k)));
  }
}
