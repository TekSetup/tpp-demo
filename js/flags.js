// Simplified inline SVG flags (zh: stars moved toward the centre so they survive the circle crop) (no emoji: they render differently per device). Cropped to a circle in CSS.
const F = {
  es: '<rect width="60" height="40" fill="#AA151B"/><rect y="10" width="60" height="20" fill="#F1BF00"/>',
  it: '<rect width="60" height="40" fill="#fff"/><rect width="20" height="40" fill="#009246"/><rect x="40" width="20" height="40" fill="#CE2B37"/>',
  fr: '<rect width="60" height="40" fill="#fff"/><rect width="20" height="40" fill="#0055A4"/><rect x="40" width="20" height="40" fill="#EF4135"/>',
  en: '<rect width="60" height="40" fill="#012169"/><path d="M0 0 60 40M60 0 0 40" stroke="#fff" stroke-width="8"/><path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" stroke-width="2.6"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="8"/>',
  zh: '<rect width="60" height="40" fill="#EE1C25"/><polygon points="20.0 9.0 21.3 13.1 25.7 13.1 22.2 15.7 23.5 19.9 20.0 17.3 16.5 19.9 17.8 15.7 14.3 13.1 18.7 13.1" fill="#FFDE00"/><polygon points="28.8 6.2 28.7 7.6 30.0 8.2 28.6 8.5 28.4 9.9 27.7 8.7 26.3 9.0 27.2 7.9 26.5 6.7 27.8 7.3" fill="#FFDE00"/><polygon points="32.4 10.6 31.8 11.9 32.8 12.9 31.3 12.7 30.7 14.0 30.5 12.5 29.0 12.3 30.3 11.7 30.1 10.2 31.1 11.2" fill="#FFDE00"/><polygon points="31.0 15.0 31.4 16.4 32.9 16.4 31.7 17.2 32.2 18.6 31.0 17.8 29.8 18.6 30.3 17.2 29.1 16.4 30.6 16.4" fill="#FFDE00"/><polygon points="28.7 19.1 28.6 20.6 30.0 21.1 28.6 21.5 28.5 22.9 27.7 21.7 26.3 22.1 27.2 21.0 26.4 19.7 27.8 20.3" fill="#FFDE00"/>',
};

export const flag = (code) => `<svg class="flag" viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${F[code] || ''}</svg>`;
