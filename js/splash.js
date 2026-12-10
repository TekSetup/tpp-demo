// Brand splash: when someone who already entered (user or guest) opens the app, show the logo and
// the tagline for a moment before the screen they left. New visitors get the full welcome instead.
// Once per launch (sessionStorage); a tap skips it.

import { s } from './strings.js';
import { get } from './state.js';
import { esc, logo } from './ui.js';

const KEY = 'tpp-splash-shown';

export function showSplash() {
  const st = get();
  if (!(st.user || st.guest)) return;
  try { if (sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, '1'); } catch { /* ignore */ }
  const el = document.createElement('div');
  el.className = 'splash';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="splash__logo">${logo(200)}</div>
    <p class="welcome__title">${s.welcome.title.map((t) => `<span>${esc(t).replace(/pizza/gi, (w) => `<b class="welcome__pizza">${w}</b>`)}</span>`).join(' ')}</p>`;
  document.getElementById('frame').appendChild(el);
  const close = () => { el.classList.add('is-out'); setTimeout(() => el.remove(), 400); };
  el.addEventListener('click', close);
  setTimeout(close, 1800);
}
