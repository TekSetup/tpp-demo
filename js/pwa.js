// Installable and offline (PWA): registers the service worker (sw.js), keeps the browser's install
// prompt (Chrome, Android) and reports whether every file is saved for offline use.
// Add ?installui=ios|android|inapp to the URL to preview each install banner on any device.

let deferred = null;
let registered = false;
let offline = 'off';           // 'off' (no service worker) | 'preparing' | 'ready'
const installListeners = [];
const offlineListeners = [];

export const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const canPrompt = () => !!deferred;
export const onInstallChange = (fn) => installListeners.push(fn);
export const offlineState = () => offline;
export const onOfflineChange = (fn) => offlineListeners.push(fn);

// Where the visitor is, to pick the shortest install path: 'ios', 'android', 'inapp' (Instagram,
// WhatsApp, Facebook... cannot install) or 'desktop'.
export function platform() {
  const forced = new URLSearchParams(location.search).get('installui');
  if (['ios', 'android', 'inapp', 'desktop'].includes(forced)) return forced;
  const ua = navigator.userAgent;
  if (/FBAN|FBAV|Instagram|WhatsApp|Line\/|MicroMessenger|LinkedInApp|TikTok|Snapchat|Twitter/i.test(ua)) return 'inapp';
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  if (/Android/.test(ua)) return 'android';
  return 'desktop';
}

export async function promptInstall() {
  if (!deferred) return false;
  deferred.prompt();
  const { outcome } = await deferred.userChoice;
  deferred = null;
  installListeners.forEach((fn) => fn());
  return outcome === 'accepted';
}

function setOffline(state) {
  if (state === offline) return;
  offline = state;
  offlineListeners.forEach((fn) => fn(state));
}

// Ask the active worker how many files it has saved; poll until all are there (first visit).
async function watchOffline() {
  const reg = await navigator.serviceWorker.ready;
  for (let i = 0; i < 60; i++) {
    const res = await new Promise((resolve) => {
      const ch = new MessageChannel();
      ch.port1.onmessage = (e) => resolve(e.data);
      reg.active.postMessage({ type: 'offline-status' }, [ch.port2]);
      setTimeout(() => resolve(null), 2000);
    });
    if (res && res.cached >= res.total) { setOffline('ready'); return; }
    setOffline('preparing');
    await new Promise((r) => setTimeout(r, 1000));
  }
}

export function initPwa() {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; installListeners.forEach((fn) => fn()); });
  window.addEventListener('appinstalled', () => { deferred = null; installListeners.forEach((fn) => fn()); });
  if (!('serviceWorker' in navigator)) return;
  // Skipped on localhost so edits are never served from the cache; add ?sw to the URL to test it locally.
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (!local || new URLSearchParams(location.search).has('sw')) {
    registered = true;
    setOffline('preparing');
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(watchOffline).catch(() => setOffline('off')));
  } else {
    // A worker left over from an earlier ?sw test would keep serving stale files: remove it and its caches.
    navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister()));
    if (window.caches) caches.keys().then((keys) => keys.filter((k) => k.startsWith('tpp-mockup-')).forEach((k) => caches.delete(k)));
  }
}

export const swRegistered = () => registered;
