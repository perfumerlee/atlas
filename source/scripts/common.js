const offsets = {
  ac: 0,
  ad: 1,
  ae: 2,
  af: 3,
  ag: 4,
  ai: 5,
  al: 6,
  am: 7,
  ao: 8,
  ar: 9,
  as: 10,
  at: 11,
  au: 12,
  aw: 13,
  ax: 14,
  az: 15,
  ba: 16,
  bb: 17,
  bd: 18,
  be: 19,
  bf: 20,
  bg: 21,
  bh: 22,
  bi: 23,
  bj: 24,
  bl: 25,
  bm: 26,
  bn: 27,
  bo: 28,
  bq: 29,
  br: 30,
  bs: 31,
  bt: 32,
  bw: 33,
  by: 34,
  bz: 35,
  ca: 36,
  cc: 37,
  cd: 38,
  cf: 39,
  cg: 40,
  ch: 41,
  ci: 42,
  ck: 43,
  cl: 44,
  cm: 45,
  cn: 46,
  co: 47,
  cr: 48,
  cu: 49,
  cv: 50,
  cw: 51,
  cx: 52,
  cy: 53,
  cz: 54,
  de: 55,
  dj: 56,
  dk: 57,
  dm: 58,
  do: 59,
  dz: 60,
  ec: 61,
  ee: 62,
  eg: 63,
  eh: 64,
  er: 65,
  es: 66,
  et: 67,
  fi: 68,
  fj: 69,
  fk: 70,
  fm: 71,
  fo: 72,
  fr: 73,
  ga: 74,
  gb: 75,
  gd: 76,
  ge: 77,
  gf: 78,
  gg: 79,
  gh: 80,
  gi: 81,
  gl: 82,
  gm: 83,
  gn: 84,
  gp: 85,
  gq: 86,
  gr: 87,
  gt: 88,
  gu: 89,
  gw: 90,
  gy: 91,
  hk: 92,
  hn: 93,
  hr: 94,
  ht: 95,
  hu: 96,
  id: 97,
  ie: 98,
  il: 99,
  im: 100,
  in: 101,
  io: 102,
  iq: 103,
  ir: 104,
  is: 105,
  it: 106,
  je: 107,
  jm: 108,
  jo: 109,
  jp: 110,
  ke: 111,
  kg: 112,
  kh: 113,
  ki: 114,
  km: 115,
  kn: 116,
  kp: 117,
  kr: 118,
  kw: 119,
  ky: 120,
  kz: 121,
  la: 122,
  lb: 123,
  lc: 124,
  li: 125,
  lk: 126,
  lr: 127,
  ls: 128,
  lt: 129,
  lu: 130,
  lv: 131,
  ly: 132,
  ma: 133,
  mc: 134,
  md: 135,
  me: 136,
  mf: 137,
  mg: 138,
  mh: 139,
  mk: 140,
  ml: 141,
  mm: 142,
  mn: 143,
  mo: 144,
  mp: 145,
  mq: 146,
  mr: 147,
  ms: 148,
  mt: 149,
  mu: 150,
  mv: 151,
  mw: 152,
  mx: 153,
  my: 154,
  mz: 155,
  na: 156,
  nc: 157,
  ne: 158,
  nf: 159,
  ng: 160,
  ni: 161,
  nl: 162,
  no: 163,
  np: 164,
  nr: 165,
  nu: 166,
  nz: 167,
  om: 168,
  pa: 169,
  pe: 170,
  pf: 171,
  pg: 172,
  ph: 173,
  pk: 174,
  pl: 175,
  pm: 176,
  pr: 177,
  ps: 178,
  pt: 179,
  pw: 180,
  py: 181,
  qa: 182,
  re: 183,
  ro: 184,
  rs: 185,
  ru: 186,
  rw: 187,
  sa: 188,
  sb: 189,
  sc: 190,
  sd: 191,
  se: 192,
  sg: 193,
  sh: 194,
  si: 195,
  sj: 196,
  sk: 197,
  sl: 198,
  sm: 199,
  sn: 200,
  so: 201,
  sr: 202,
  ss: 203,
  st: 204,
  sv: 205,
  sx: 206,
  sy: 207,
  sz: 208,
  tc: 209,
  td: 210,
  tg: 211,
  th: 212,
  tj: 213,
  tk: 214,
  tl: 215,
  tm: 216,
  tn: 217,
  to: 218,
  tr: 219,
  tt: 220,
  tv: 221,
  tw: 222,
  tz: 223,
  ua: 224,
  ug: 225,
  us: 226,
  uy: 227,
  uz: 228,
  va: 229,
  vc: 230,
  ve: 231,
  vg: 232,
  vi: 233,
  vn: 234,
  vu: 235,
  wf: 236,
  ws: 237,
  xk: 238,
  ye: 239,
  yt: 240,
  za: 241,
  zm: 242,
  zw: 243,
};
const icons = {
  search: '<circle cx="10" cy="10" r="6.8"/><path d="m15 15 5.5 5.5"/>',
  refresh: '<path d="M20 4v6h-6M4 20v-6h6M4.7 9A8 8 0 0 1 20 10M4 14a8 8 0 0 0 15.3 1"/>',

  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.4"/>',
  world:
    '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.4" ry="9.5"/><path d="M3 12h18"/>',
  external: '<path d="M6 18 18 6M6 6h12v12"/>',
  heart: '<path d="M12 20.7 3.8 12.5C-1.7 6.5 6.4.1 11 5.1l1 1.1 1-1.1c4.6-5 12.7 1.4 7.2 7.4Z"/>',
  play: '<path fill="currentColor" d="M7 4l13 8-13 8Z"/>',
  stop: '<rect x="5.5" y="5.5" width="13" height="13" rx="1.3" fill="currentColor"/>',
  prev: '<path d="M5 5v14"/><path fill="currentColor" d="m18 5-10 7 10 7Z"/>',
  next: '<path d="M19 5v14"/><path fill="currentColor" d="m6 5 10 7-10 7Z"/>',
  volume: '<path d="M3 9h4l5-4v14l-5-4H3Zm13-.5q3 3.5 0 7M19 5.5q6 6.5 0 13"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m-5 0 5-5"/>',
  moon: '<path d="M20.7 14.6A9.2 9.2 0 0 1 9.4 3.3a9 9 0 1 0 11.3 11.3Z"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
};
function icon(k, size = 21) {
  return (
    '<svg width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' +
    icons[k] +
    '</svg>'
  );
}

function paintIcons(root) {
  root.querySelectorAll('[data-icon]').forEach((e) => {
    const k = e.dataset.icon;
    e.innerHTML = icon(k, { external: 14, world: 16, heart: 24, moon: 19 }[k]);
  });
}
const HOUR = 3600000,
  INTERVAL = 6 * HOUR,
  COOLDOWN = 30 * 60000,
  WAIT = 10000,
  STABLE = 30000,
  MAX_MOVES = 3;
const array = (v) => (Array.isArray(v) ? v : []);
const clean = (v, n = 110) =>
  typeof v === 'string'
    ? v
        .replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, ' ')
        .trim()
        .slice(0, n)
    : '';
const fold = (v) =>
  v
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/\s+/g, ' ');
const number = (n) => n.toLocaleString('ko-KR');
const isOffline = () => navigator.onLine === false;
function read(k) {
  try {
    return JSON.parse(localStorage.getItem(k)) || {};
  } catch {
    return {};
  }
}
function store(k, o) {
  try {
    localStorage.setItem(k, JSON.stringify(o));
    return true;
  } catch {
    return false;
  }
}
function title(el, t) {
  el.title = t;
  el.setAttribute('aria-label', t);
}
function elem(tag, cls, value) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (value !== undefined) el.textContent = value;
  return el;
}
const labeler = (lang) => {
  try {
    return new Intl.DisplayNames([lang], { type: 'region' });
  } catch {
    return null;
  }
};
const korean = labeler('ko'),
  english = labeler('en'),
  names = new Map();
function country(iso) {
  if (!iso) return '국가 미상';
  if (!names.has(iso)) names.set(iso, korean?.of(iso.toUpperCase()) || iso.toUpperCase());
  return names.get(iso);
}
function flag(s) {
  const code = s.iso;
  if (!Object.hasOwn(offsets, code)) return elem('span', 'num', code ? code.toUpperCase() : '–');
  const f = elem('span', 'nation');
  f.style.setProperty('--offset', offsets[code]);
  f.setAttribute('aria-hidden', 'true');
  return f;
}
function publicURL(value) {
  if (typeof value !== 'string' || value.length > 1600) return '';
  try {
    const u = new URL(value),
      host = u.hostname.toLowerCase().replace(/\.$/, '');
    if (
      u.protocol !== 'https:' ||
      u.username ||
      u.password ||
      !host.includes('.') ||
      host.includes(':') ||
      /\.(?:local|lan|internal|home|test|invalid|localhost|arpa)$/.test(host)
    )
      return '';
    if (
      /^(?:0|10|127|169\.254|192\.168|172\.(?:1[6-9]|2\d|3[01])|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])|22[4-9]|23\d|24\d|25\d)\./.test(
        host,
      )
    )
      return '';
    return u.href;
  } catch {
    return '';
  }
}
const probe = document.createElement('audio'),
  hasHls = !!(
    probe.canPlayType('application/vnd.apple.mpegurl') || probe.canPlayType('application/x-mpegURL')
  );
const hash = (str) => Array.from(str).reduce((a, b) => (a * 31 + b.codePointAt(0)) >>> 0, 0);
const validIso = (v) => (typeof v === 'string' && /^[a-z]{2}$/i.test(v) ? v.toLowerCase() : '');
const aliasKey = (s) =>
  s.iso +
  ':' +
  fold(s.name)
    .replace(/\b(?:[0-9]{2,3}\s*k(?:bps)?|mp3|aac\+?|stereo|hd)\b/g, '')
    .replace(/[^a-z0-9\u00c0-\uffff]/g, '');
/* Flag sprite from intl-tel-input v25.3.0, https://github.com/jackocnr/intl-tel-input
The MIT License (MIT)

Copyright (c) 2014-2016 Jack O'Connor

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
