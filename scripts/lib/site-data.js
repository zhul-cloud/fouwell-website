/* Shared data-loading + slug/URL helpers used by every prerender script under scripts/.
 * Single source of truth so build-product-pages.js and build-hub-pages.js can't drift
 * out of sync with each other (they previously duplicated this logic — see git history).
 *
 * The slug/URL logic here MUST stay in lockstep with the equivalent functions in
 * js/main.js (productSlug/_slugPiece, injectProductSchema's category breadcrumb).
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..', '..');

/* Load data.js / videos.js (written as browser globals, not CommonJS modules) by
   sandbox-evaluating them rather than touching those files. Top-level `const`/`let`
   create lexical bindings, not properties on the vm context object — rewrite to `var`
   (only at statement start) so they attach to the sandbox and are readable afterwards. */
function loadGlobals(...files) {
  const sandbox = {};
  vm.createContext(sandbox);
  for (const f of files) {
    let code = fs.readFileSync(path.join(ROOT, f), 'utf8');
    code = code.replace(/^(const|let)\b/gm, 'var');
    vm.runInContext(code, sandbox, { filename: f });
  }
  return sandbox;
}

function slugPiece(s) {
  return String(s == null ? '' : s)
    .toLowerCase()
    .replace(/[\s_./]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
/* Slug computed from brand + series + model. */
function computedSlug(p) {
  return [slugPiece(p.brand), slugPiece(p.series), slugPiece(p.model)].filter(Boolean).join('-');
}
/* A product's URL slug. ERP locks each product's slug when it takes the site over, so a
   later change of brand / series / model never moves a page: a stored `slug` wins. */
function productSlug(p) {
  return typeof p.slug === 'string' && p.slug ? p.slug : computedSlug(p);
}
function productUrl(p) { return '/products/' + productSlug(p) + '/'; }

/* Category slugs ARE the CATEGORIES keys (controllers/hmi/servo/drives/sensors/spares) —
   already URL-safe, so no separate slugify step. Category hub lives at /products/<key>/,
   nested under /products/ same as the video's Core->Category directory-depth model. */
function categorySlug(catKey) { return catKey; }
function categoryUrl(catKey) { return '/products/' + categorySlug(catKey) + '/'; }

/* ERP brand name → the site's brand name (BRAND_ALIASES in js/data.js), so a brand ERP
   calls by its full name keeps its brand page URL and BRANDS entry. Same as js/main.js. */
let brandAliases = null;
function siteBrand(name) {
  if (!brandAliases) brandAliases = loadGlobals('js/data.js').BRAND_ALIASES || {};
  return Object.prototype.hasOwnProperty.call(brandAliases, name) ? brandAliases[name] : name;
}
function brandOf(brands, name) { const n = siteBrand(name); return brands.find(b => b.name === n); }
function brandSlug(name) { return slugPiece(siteBrand(name)); }
function brandUrl(name) { return '/brands/' + brandSlug(name) + '/'; }

const STATUS_AVAIL = {
  instock: 'https://schema.org/InStock',
  legacy: 'https://schema.org/LimitedAvailability',
  discont: 'https://schema.org/Discontinued'
};

/* p.photo / p.linkedin are file names under a fixed assets folder, except for products
   published by ERP, whose media live in object storage and arrive as full https:// URLs
   (see erp/README.md). Keep in lockstep with assetUrl() in js/main.js. */
function assetUrl(prefix, name) {
  return /^https?:\/\//.test(name) ? name : prefix + name;
}

function escHtml(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

module.exports = {
  ROOT, loadGlobals, slugPiece, computedSlug, productSlug, productUrl,
  categorySlug, categoryUrl, siteBrand, brandOf, brandSlug, brandUrl,
  STATUS_AVAIL, escHtml, assetUrl
};
