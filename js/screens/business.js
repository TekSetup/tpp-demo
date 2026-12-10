// TPP Business preview (future stage, fictitious data): hub with roadmap, sample pizzería dashboard,
// supplier catalog and product detail with a simulated quote request. Nothing here earns points.

import { s } from '../strings.js';
import { navigate } from '../router.js';
import { places } from '../../data/places.js';
import { products, categories, catIcon, dashboard } from '../../data/business.js';
import { $, $$, esc, icon, header, chip, toast, openSheet, field, fieldError, stars } from '../ui.js';

const f = { cat: 'all' };
const promoState = [...dashboard.promos];
const qty = new Map();

const banner = () => `<p class="biz-banner" role="note">${icon('info', { size: 18 })}<span><b>${esc(s.biz.preview)}</b> ${esc(s.biz.previewNote)}</span></p>`;
const tile = (p, size = 28) => `<span class="biz-tile biz-tile--${p.cat}" aria-hidden="true">${icon(catIcon[p.cat], { size })}</span>`;
const unit = (p) => s.biz.sup.units[p.unit];

export function render(el) {
  const t = s.biz.hub;
  const pillar = (k, ic, href) => {
    const p = t.pillars[k];
    const body = `<span class="biz-pillar__icon">${icon(ic, { size: 26 })}</span><div><h2 class="h3">${esc(p.title)}</h2><p class="small muted">${esc(p.text)}</p>${href ? `<span class="biz-pillar__cta">${esc(p.cta)}${icon('chevron-right', { size: 16 })}</span>` : `<span class="status status--pending">${esc(p.cta)}</span>`}</div>`;
    return `<li>${href ? `<a class="card biz-pillar" href="${href}">${body}</a>` : `<div class="card biz-pillar">${body}</div>`}</li>`;
  };
  el.innerHTML = `
    ${header({ title: t.title, back: '/home' })}
    <div class="page">
      ${banner()}
      <section class="biz-hero"><p class="eyebrow">${esc(t.eyebrow)}</p><h2 class="h1">${esc(t.headline)}</h2><p class="muted">${esc(t.lead)}</p></section>
      <ul class="list-plain stack">
        ${pillar('pizzeria', 'store', '#/business/pizzeria')}
        ${pillar('suppliers', 'truck', '#/business/suppliers')}
        ${pillar('coin', 'coins', '')}
      </ul>
      <section class="stack"><h2 class="h2">${esc(t.roadmapTitle)}</h2>
        <ol class="biz-roadmap">${t.roadmap.map((r, i) => `<li class="${i === 0 ? 'is-now' : ''}"><span class="biz-roadmap__when">${esc(r.when)}</span><b>${esc(r.title)}</b><span class="small muted">${esc(r.text)}</span></li>`).join('')}</ol>
      </section>
      <section class="stack"><h2 class="h2">${esc(t.networkTitle)}</h2>
        <dl class="biz-network">${t.network.map((n) => `<div><dt>${esc(n.label)}</dt><dd>${esc(n.value)}</dd></div>`).join('')}</dl>
      </section>
    </div>`;
}

export function renderPizzeria(el) {
  const t = s.biz.pz;
  const place = places.find((p) => p.id === dashboard.placeId);
  const max = Math.max(...dashboard.weeks);
  const fmt = (k) => (k.id === 'rating' ? k.value.toLocaleString(s.locale, { minimumFractionDigits: 1 }) : k.value.toLocaleString(s.locale));
  el.innerHTML = `
    ${header({ title: t.title, back: '/business' })}
    <div class="page">
      ${banner()}
      <div><p class="h3">${esc(place.name)}</p><p class="muted small">${esc(place.area)} · ${esc(s.cities[place.city])} · ${esc(t.period)}</p></div>
      <ul class="biz-kpis list-plain">${dashboard.kpis.map((k) => `<li class="card biz-kpi">
        <span class="biz-kpi__label">${icon(k.icon, { size: 16 })}${esc(t.kpi[k.id])}</span>
        <b class="biz-kpi__value">${esc(fmt(k))}</b>
        ${k.delta ? `<span class="biz-kpi__delta">${icon('trending-up', { size: 14 })}${esc(t.vsPrev(k.delta))}</span>` : `<span class="biz-kpi__delta biz-kpi__delta--flat">${esc(t.stable)}</span>`}</li>`).join('')}</ul>
      <section class="card stack"><h2 class="h3">${esc(t.chartTitle)}</h2>
        <ol class="biz-chart" aria-label="${esc(t.chartTitle)}">${dashboard.weeks.map((v, i) => `<li style="--h:${Math.round((v / max) * 100)}%" class="${i === dashboard.weeks.length - 1 ? 'is-last' : ''}"><span class="sr-only">${esc(t.chartLabel(i + 1, v))}</span><span class="biz-chart__bar" aria-hidden="true"></span><span class="biz-chart__x" aria-hidden="true">${esc(t.weekShort(i + 1))}</span></li>`).join('')}</ol>
      </section>
      <section class="stack"><h2 class="h2">${esc(t.reviewsTitle)}</h2>
        <ul class="list-plain stack">${place.reviews.map((r, i) => `<li class="card post"><div class="row row--between"><b>${esc(r.user)}</b>${stars(r.rating)}</div><p class="small">${esc(r.text)}</p>
          <button class="btn btn--secondary btn--sm" type="button" data-reply="${i}">${icon('message', { size: 18 })}${esc(t.reply)}</button></li>`).join('')}</ul>
      </section>
      <section class="stack"><h2 class="h2">${esc(t.promosTitle)}</h2>
        ${t.promos.map((p, i) => `<div class="switch-row card"><b id="pr-${i}-l">${esc(p)}</b><button class="switch" type="button" role="switch" data-promo="${i}" aria-checked="${promoState[i]}" aria-labelledby="pr-${i}-l"><span></span></button></div>`).join('')}
        <button class="btn btn--primary btn--block" type="button" id="newpromo">${icon('plus', { size: 20 })}${esc(t.newPromo)}</button>
      </section>
    </div>`;

  $$('[data-promo]', el).forEach((b) => b.addEventListener('click', () => {
    const i = Number(b.dataset.promo);
    promoState[i] = !promoState[i];
    b.setAttribute('aria-checked', String(promoState[i]));
    toast(promoState[i] ? t.promoOn : t.promoOff, { type: promoState[i] ? 'success' : 'info' });
  }));
  $('#newpromo', el).addEventListener('click', () => toast(t.newPromoToast, { type: 'info' }));
  $$('[data-reply]', el).forEach((b) => b.addEventListener('click', () => {
    const r = place.reviews[Number(b.dataset.reply)];
    openSheet({
      title: `${t.reply} · ${r.user}`,
      html: `<form id="rf" class="stack" novalidate><blockquote class="muted small">${esc(r.text)}</blockquote>
        ${field({ id: 'rtext', label: t.reply, tag: 'textarea', ph: t.replyPh })}
        <button class="btn btn--primary btn--block" type="submit">${esc(t.replySend)}</button></form>`,
      onMount: (sh, close) => $('#rf', sh).addEventListener('submit', (e) => {
        e.preventDefault();
        const input = $('#rtext', sh);
        const ok = input.value.trim().length >= 10;
        fieldError(input, ok ? '' : t.errReply);
        if (!ok) { input.focus(); return; }
        close();
        b.disabled = true;
        b.innerHTML = `${icon('check', { size: 18 })}${esc(t.replied)}`;
        toast(t.repliedToast);
      }),
    });
  }));
}

export function renderSuppliers(el) {
  const t = s.biz.sup;
  el.innerHTML = `
    ${header({ title: t.title, back: '/business' })}
    <div class="page page--tight">
      ${banner()}
      <p class="lead">${esc(t.lead)}</p>
      <div class="chips" role="group" aria-label="${esc(t.catLabel)}">
        ${chip(t.cats.all, { pressed: f.cat === 'all', attrs: 'data-cat="all"' })}
        ${categories.map((c) => chip(t.cats[c], { pressed: f.cat === c, attrs: `data-cat="${c}"` })).join('')}
      </div>
      <p class="muted small" id="count" aria-live="polite"></p>
      <ul class="list-plain stack" id="results"></ul>
      <p class="caption muted center">${esc(t.vatNote)}</p>
    </div>`;
  function paint() {
    const list = products.filter((p) => f.cat === 'all' || p.cat === f.cat);
    $$('[data-cat]', el).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === f.cat)));
    $('#count', el).textContent = t.count(list.length);
    $('#results', el).innerHTML = list.map((p) => `<li><article class="card biz-product">${tile(p)}
      <div class="biz-product__body"><h2 class="h3"><a class="stretched" href="#/business/product/${p.id}">${esc(p.name)}</a></h2>
      <p class="muted small biz-meta"><span>${esc(p.supplier)}</span><span aria-hidden="true">·</span>${icon('globe', { size: 14 })}<span>${esc(t.origins[p.origin])}</span></p>
      <p class="small"><b>${esc(t.per(p.price, unit(p)))}</b> · ${esc(t.moqShort(p.moq))}</p></div></article></li>`).join('');
  }
  $$('[data-cat]', el).forEach((b) => b.addEventListener('click', () => { f.cat = b.dataset.cat; paint(); }));
  paint();
}

export function renderProduct(el, { params }) {
  const p = products.find((x) => x.id === params.id);
  if (!p) { navigate('/business/suppliers', { replace: true }); return; }
  const t = s.biz.sup;
  let n = qty.get(p.id) || p.moq;
  el.innerHTML = `
    ${header({ title: t.cats[p.cat], back: '/business/suppliers' })}
    <div class="page">
      ${banner()}
      <div class="biz-product-hero">${tile(p, 56)}<div><h2 class="h2">${esc(p.name)}</h2><p class="muted small">${esc(t.supplier)}: ${esc(p.supplier)}</p></div></div>
      <p>${esc(p.desc)}</p>
      <dl class="facts">
        <div><dt>${icon('award', { size: 18 })}${esc(t.price)}</dt><dd>${esc(t.per(p.price, unit(p)))}</dd></div>
        <div><dt>${icon('globe', { size: 18 })}${esc(t.origin)}</dt><dd>${esc(t.origins[p.origin])}</dd></div>
        <div><dt>${icon('map-pin', { size: 18 })}${esc(t.warehouse)}</dt><dd>${esc(s.cities[p.warehouse])}</dd></div>
        <div><dt>${icon('package', { size: 18 })}${esc(t.moq)}</dt><dd>${esc(t.moqN(p.moq, unit(p)))}</dd></div>
        <div><dt>${icon('truck', { size: 18 })}${esc(t.leadTime)}</dt><dd>${esc(t.leadN(p.lead))}</dd></div>
      </dl>
      <section><h2 class="h2">${esc(t.specs)}</h2><ul class="perk-list">${p.specs.map((x) => `<li>${icon('check', { size: 16 })}${esc(x)}</li>`).join('')}</ul></section>
      <section class="card stack">
        <div class="row row--between"><span class="label" id="qty-l">${esc(t.qty)}</span>
          <div class="stepper" role="group" aria-labelledby="qty-l">
            <button class="icon-btn" type="button" id="minus" aria-label="${esc(t.less)}">${icon('minus', { size: 20 })}</button>
            <output id="qty" aria-live="polite"></output>
            <button class="icon-btn" type="button" id="plus" aria-label="${esc(t.more)}">${icon('plus', { size: 20 })}</button>
          </div></div>
        <div class="row row--between"><span class="muted">${esc(t.total)}</span><b class="biz-total" id="total"></b></div>
        <button class="btn btn--primary btn--block" type="button" id="quote">${esc(t.quote)}</button>
        <p class="caption muted">${esc(t.vatNote)}</p>
      </section>
    </div>`;
  const step = p.moq >= 100 ? 100 : 1;
  function paint() {
    qty.set(p.id, n);
    $('#qty', el).textContent = n.toLocaleString(s.locale);
    $('#total', el).textContent = t.eur(n * p.price);
    $('#minus', el).disabled = n <= p.moq;
  }
  $('#minus', el).addEventListener('click', () => { n = Math.max(p.moq, n - step); paint(); });
  $('#plus', el).addEventListener('click', () => { n += step; paint(); });
  $('#quote', el).addEventListener('click', () => openSheet({
    title: t.quoteTitle,
    html: `<form id="qf" class="stack" novalidate>
      <p class="small muted">${esc(p.name)} · ${esc(t.moqN(n, unit(p)))} · ${esc(t.eur(n * p.price))}</p>
      ${field({ id: 'qbiz', label: t.business, attrs: 'autocomplete="organization" required aria-required="true"' })}
      ${field({ id: 'qcontact', label: t.contact, attrs: 'autocomplete="email" required aria-required="true"' })}
      ${field({ id: 'qnotes', label: t.notes, tag: 'textarea' })}
      <button class="btn btn--primary btn--block" type="submit">${esc(t.send)}</button></form>`,
    onMount: (sh, close) => $('#qf', sh).addEventListener('submit', (e) => {
      e.preventDefault();
      const biz = $('#qbiz', sh), contact = $('#qcontact', sh);
      const a = biz.value.trim().length >= 2, b = contact.value.trim().length >= 5;
      fieldError(biz, a ? '' : t.errBusiness); fieldError(contact, b ? '' : t.errContact);
      if (!a) { biz.focus(); return; }
      if (!b) { contact.focus(); return; }
      close();
      toast(t.sent(p.supplier));
    }),
  }));
  paint();
}
