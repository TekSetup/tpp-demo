// Fewest-taps install: a banner on phones that shows the shortest path for each platform
// (Android: one button; iPhone: where to tap in Safari; in-app browsers: open in a real browser),
// "ready to use offline" feedback in the installed app, and a QR code next to the desktop frame.

import { s } from './strings.js';
import { $, esc, icon, toast } from './ui.js';
import { platform, isStandalone, canPrompt, promptInstall, onInstallChange, offlineState, onOfflineChange } from './pwa.js';

const DISMISS_KEY = 'tpp-install-dismissed';
const READY_KEY = 'tpp-offline-ready-shown';
const DISMISS_MS = 24 * 60 * 60 * 1000;   // ask again the next day
const DEMO_URL = 'https://tpp-demo.vercel.app/';

const dismissedRecently = () => {
  try { return Date.now() - Number(localStorage.getItem(DISMISS_KEY) || 0) < DISMISS_MS; } catch { return false; }
};

function close(remember) {
  const el = $('#install-banner');
  if (!el) return;
  if (remember) try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch { /* ignore */ }
  el.classList.add('is-out');
  setTimeout(() => el.remove(), 250);
}

function body(kind) {
  const t = s.installer;
  const head = (title, text) => `<div class="install-banner__head"><img src="assets/logo/icon-192.png" alt="" width="48" height="48"><div><b>${esc(title)}</b>${text ? `<p class="small muted">${esc(text)}</p>` : ''}</div>
    <button class="icon-btn" type="button" data-install-close aria-label="${esc(t.close)}">${icon('x', { size: 20 })}</button></div>`;
  if (kind === 'android-prompt') {
    return `${head(t.title, t.text)}<div class="install-banner__actions"><button class="btn btn--ghost" type="button" data-install-close>${esc(t.later)}</button><button class="btn btn--primary" type="button" data-install-go>${icon('arrow-down', { size: 18 })}${esc(t.cta)}</button></div>`;
  }
  if (kind === 'android-manual') {
    return `${head(t.title, t.text)}<p class="install-banner__step">${icon('more-horizontal', { size: 20 })}<span>${esc(t.androidManual)}</span></p>`;
  }
  if (kind === 'ios') {
    const steps = [['share', t.iosSteps[0]], ['plus-square', t.iosSteps[1]], ['check', t.iosSteps[2]]];
    return `${head(t.iosTitle, t.text)}<ol class="install-banner__steps">${steps.map(([ic, txt], i) => `<li><span class="install-banner__num">${i + 1}</span>${icon(ic, { size: 20 })}<span>${esc(txt)}</span></li>`).join('')}</ol>
      <p class="install-banner__hint">${icon('arrow-down', { size: 18, cls: 'install-banner__arrow' })}${esc(t.iosHint)}</p>`;
  }
  return `${head(t.inAppTitle, t.inAppText)}<div class="install-banner__actions"><button class="btn btn--primary btn--block" type="button" data-install-copy>${icon('copy', { size: 18 })}${esc(t.copy)}</button></div>`;
}

function show(kind) {
  if ($('#install-banner')) $('#install-banner').remove();
  const el = document.createElement('aside');
  el.id = 'install-banner';
  el.className = 'install-banner';
  el.setAttribute('aria-label', s.installer.title);
  el.innerHTML = body(kind);
  $('#frame').appendChild(el);
  el.addEventListener('click', async (e) => {
    if (e.target.closest('[data-install-close]')) close(true);
    else if (e.target.closest('[data-install-go]')) { if (await promptInstall()) close(false); }
    else if (e.target.closest('[data-install-copy]')) {
      const url = location.protocol === 'https:' ? location.origin + location.pathname : DEMO_URL;
      try { await navigator.clipboard.writeText(url); } catch { /* clipboard blocked: the toast still says what to do */ }
      toast(s.installer.copied, { type: 'info' });
    }
  });
}

export function initInstall() {
  // Installed app: say when everything is saved, once per version of the demo.
  if (isStandalone()) {
    const report = (state) => {
      if (state === 'preparing') toast(s.installer.preparing, { type: 'info' });
      if (state !== 'ready') return;
      try { if (localStorage.getItem(READY_KEY)) return; localStorage.setItem(READY_KEY, '1'); } catch { /* ignore */ }
      toast(s.installer.ready);
    };
    if (offlineState() !== 'off') report(offlineState());
    onOfflineChange(report);
    return;
  }

  const kind = platform();
  const forced = new URLSearchParams(location.search).has('installui');
  if (kind === 'desktop' || (!forced && dismissedRecently())) return;
  setTimeout(() => {
    if (kind === 'ios' || kind === 'inapp') { show(kind); return; }
    // Android: Chrome may fire its install event a moment after load. If it never does, show the menu path.
    if (canPrompt()) { show('android-prompt'); return; }
    let shown = false;
    onInstallChange(() => { if (!shown && canPrompt()) { shown = true; show('android-prompt'); } });
    setTimeout(() => { if (!shown) { shown = true; show(forced ? 'android-prompt' : 'android-manual'); } }, 2500);
  }, 1200);
}

// Desktop only (CSS hides it on phones): QR code that opens the public demo on a phone.
export function renderQr() {
  const box = $('#device-qr');
  if (!box) return;
  box.innerHTML = `<img src="assets/qr-demo.svg" alt="" width="132" height="132"><p>${esc(s.installer.qr)}</p>`;
}
