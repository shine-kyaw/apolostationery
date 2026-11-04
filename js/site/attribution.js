/* ==========================================================================
   APOLO — which campaign sent this order
   A link like  https://…/shop?src=facebook&camp=thadingyut  is remembered for
   30 days. Every link into the store's cart (Checkout, Buy now) then carries it,
   and Shopify keeps it on the order: "ref" shows as the referral code in the
   order's conversion summary, "src" and "camp" as cart attributes in its notes.
   So the orders themselves say which channel sold.

   A visitor who arrives with no tagged link but from Facebook, Instagram or
   TikTok is counted under that name, unless a tagged link already set one.
   Values are cut down to letters, digits, "-" and "_" before they are stored.
   ========================================================================== */

import { SHOP_URL } from './config.js';

const KEY = 'apolo.src.v1';
const DAYS = 30;
const SITES = [
  [/(^|\.)(facebook|fb)\.com$|^fb\.me$/, 'facebook'],
  [/(^|\.)instagram\.com$/, 'instagram'],
  [/(^|\.)tiktok\.com$/, 'tiktok'],
  [/(^|\.)google\./, 'google']
];

const clean = v => String(v || '').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);

export function readSource() {
  try {
    const o = JSON.parse(localStorage.getItem(KEY));
    if (o && o.src && Date.now() - o.t < DAYS * 864e5) return o;
  } catch { /* private mode or damaged value: no source */ }
  return null;
}

function remember(src, camp) {
  try { localStorage.setItem(KEY, JSON.stringify({ src, camp, t: Date.now() })); } catch { /* private mode */ }
}

export function trackSource() {
  const q = new URLSearchParams(location.search);
  const src = clean(q.get('src') || q.get('utm_source'));
  if (src) remember(src, clean(q.get('camp') || q.get('utm_campaign')));
  else if (!readSource() && document.referrer) {
    try {
      const host = new URL(document.referrer).hostname;
      const hit = SITES.find(([re]) => re.test(host));
      if (hit) remember(hit[1], '');
    } catch { /* an unreadable referrer is no source */ }
  }

  /* whichever button made the link, it is tagged as it is used */
  const tag = e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || !a.href.startsWith(SHOP_URL + '/cart/')) return;
    const s = readSource();
    if (!s) return;
    const u = new URL(a.href);
    u.searchParams.set('ref', s.src);
    u.searchParams.set('attributes[src]', s.src);
    if (s.camp) u.searchParams.set('attributes[camp]', s.camp);
    a.href = u.href;
  };
  for (const ev of ['click', 'auxclick', 'contextmenu']) document.addEventListener(ev, tag, true);
}
