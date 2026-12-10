// Countries for the phone prefix at signup: ISO code and dialing code. Names come from the browser in
// the app's language (Intl.DisplayNames), so they need no translation. Spain first, then by name.

export const countries = [
  ['ES', '34'], ['PT', '351'], ['IT', '39'], ['FR', '33'], ['DE', '49'], ['GB', '44'], ['IE', '353'],
  ['NL', '31'], ['BE', '32'], ['CH', '41'], ['RO', '40'], ['UA', '380'], ['MA', '212'],
  ['US', '1'], ['CA', '1'], ['MX', '52'], ['CU', '53'], ['CO', '57'], ['VE', '58'], ['EC', '593'],
  ['PE', '51'], ['BO', '591'], ['CL', '56'], ['AR', '54'], ['UY', '598'], ['PY', '595'], ['BR', '55'],
  ['CN', '86'],
].map(([code, dial]) => ({ code, dial }));

// Country to preselect: the browser's region (es-CO → CO), else the app language's usual country.
export function defaultCountry(lang) {
  const region = (navigator.language || '').split('-')[1];
  if (region && countries.some((c) => c.code === region.toUpperCase())) return region.toUpperCase();
  return { es: 'ES', it: 'IT', fr: 'FR', en: 'GB', zh: 'CN' }[lang] || 'ES';
}

// Flag emoji from the ISO code (regional indicator letters).
export const flagEmoji = (code) => String.fromCodePoint(...[...code].map((ch) => 0x1f1a5 + ch.charCodeAt(0)));
