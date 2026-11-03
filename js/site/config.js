/* ==========================================================================
   APOLO — where the store and the chat lines live
   One place to change them. When the correctly spelled domain is bought and
   Shopify serves the checkout from it, change SHOP_URL here and nothing else:
   the cart, the "Buy now" links, the catalogue sync and the line under the
   checkout button all read it. Plain values only, so the browser bundle, the
   build and tools/sync-catalog.mjs can all import this file.
   ========================================================================== */

export const SHOP_URL = 'https://apolostationey.com';
export const SHOP_HOST = SHOP_URL.replace(/^https?:\/\//, '');

/* Viber carries about half of APOLO's orders, so it comes first. The deep link
   opens the Viber app on a phone; without Viber installed nothing opens, which
   is why the phone number stays beside it wherever it is offered. */
export const VIBER_NUMBER = '+959777271999';
export const VIBER_URL = 'viber://chat?number=' + encodeURIComponent(VIBER_NUMBER);
export const MESSENGER_URL = 'https://m.me/apolostio';
