import { s } from '../strings.js';
import { navigate } from '../router.js';
import { flow } from '../state.js';
import { $, $$, esc, icon, header, field, fieldError } from '../ui.js';
import { countries, defaultCountry, flagEmoji } from '../../data/countries.js';

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
// National number without the country prefix (picked apart, in the country list): 6 to 13 digits.
const digits = (v) => v.replace(/[\s\-().]/g, '');
const isPhone = (v) => /^\d{6,13}$/.test(digits(v));

// Someone who types +57 or 0057 at the start: pick that country and keep the rest as the number.
function splitPrefix(v) {
  const m = /^(?:\+|00)(\d{1,3})/.exec(digits(v));
  if (!m) return null;
  const c = [...countries].sort((a, b) => b.dial.length - a.dial.length).find((x) => m[0].replace(/^(\+|00)/, '').startsWith(x.dial));
  return c ? { code: c.code, rest: digits(v).replace(/^(\+|00)/, '').slice(c.dial.length) } : null;
}

export function render(el) {
  let type = flow.type || 'email';
  let country = flow.country || defaultCountry(s.lang);
  const names = (() => { try { return new Intl.DisplayNames([s.lang], { type: 'region' }); } catch { return null; } })();
  const name = (code) => (names && names.of(code)) || code;
  const dial = () => countries.find((c) => c.code === country).dial;
  el.innerHTML = `
    ${header({ title: s.signup.title, back: '/welcome' })}
    <form class="page" id="form" novalidate>
      <p class="caption muted">${esc(s.signup.step)}</p>
      <p class="lead">${esc(s.signup.lead)}</p>
      <div class="segmented" role="group" aria-label="${esc(s.signup.method)}">
        <button type="button" data-type="email">${icon('mail', { size: 18 })}${esc(s.signup.email)}</button>
        <button type="button" data-type="phone">${icon('phone', { size: 18 })}${esc(s.signup.phone)}</button>
      </div>
      <div id="slot"></div>
      <button class="btn btn--primary btn--block" type="submit">${esc(s.signup.cta)}</button>
      <p class="caption muted center">${esc(s.signup.terms)}</p>
    </form>`;

  const slot = $('#slot', el);
  const form = $('#form', el);

  function paint() {
    const email = type === 'email';
    $$('[data-type]', el).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === type)));
    const sorted = [countries[0], ...countries.slice(1).sort((x, y) => name(x.code).localeCompare(name(y.code), s.lang))];
    const countryField = email ? '' : `<div class="field"><label class="label" for="country">${esc(s.signup.countryLabel)}</label>
      <select class="input" id="country" autocomplete="tel-country-code">${sorted.map((c) => `<option value="${c.code}" ${c.code === country ? 'selected' : ''}>${flagEmoji(c.code)} ${esc(name(c.code))} (+${c.dial})</option>`).join('')}</select></div>`;
    slot.innerHTML = countryField + field({
      id: 'contact', label: email ? s.signup.emailLabel : s.signup.phoneLabel, type: email ? 'email' : 'tel',
      ph: email ? s.signup.emailPh : s.signup.phonePh, help: s.signup.helper,
      attrs: `autocomplete="${email ? 'email' : 'tel-national'}" inputmode="${email ? 'email' : 'tel'}" required aria-required="true"`,
      value: flow.type === type ? (email ? flow.contact : flow.national || '') : '',
    });
    if (!email) {
      const input = $('#contact', el), sel = $('#country', el);
      // The prefix sits in front of the number, as part of the same control.
      input.insertAdjacentHTML('beforebegin', `<div class="input-prefix"><span class="input-prefix__code" id="dial" aria-hidden="true">+${dial()}</span></div>`);
      $('.input-prefix', el).appendChild(input);
      sel.addEventListener('change', () => { country = sel.value; $('#dial', el).textContent = `+${dial()}`; });
      input.addEventListener('input', () => {
        const hit = splitPrefix(input.value);
        if (hit) { country = hit.code; sel.value = hit.code; $('#dial', el).textContent = `+${dial()}`; input.value = hit.rest; }
      });
    }
    const input = $('#contact', el);
    input.addEventListener('blur', () => { if (input.value) check(); });
    input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') check(); });
  }
  function check() {
    const input = $('#contact', el);
    const ok = type === 'email' ? isEmail(input.value) : isPhone(input.value);
    fieldError(input, ok ? '' : (type === 'email' ? s.signup.errEmail : s.signup.errPhone));
    return ok;
  }

  $$('[data-type]', el).forEach((b) => b.addEventListener('click', () => { type = b.dataset.type; paint(); $('#contact', el).focus(); }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!check()) { $('#contact', el).focus(); return; }
    flow.type = type;
    if (type === 'phone') {
      flow.country = country;
      flow.national = digits($('#contact', el).value);
      flow.contact = `+${dial()} ${flow.national}`;
    } else {
      flow.contact = $('#contact', el).value.trim();
    }
    navigate('/verify');
  });
  paint();
}
