#!/usr/bin/env node
/* Writes erp/urls.json: every page in sitemap-v2.xml with its language and page type, so ERP
 * can track indexing per link (openspec website-index-tracking, design 1). The publisher reads
 * the file before and after erp/build.sh; the difference is the set of new pages.
 *
 *   node erp/urls.js [--out FILE]      (default erp/urls.json)
 *
 * type: product | brand | category | other. lang: ru for /ru/… pages, en otherwise.
 */
const fs = require('fs');
const path = require('path');
const { ROOT, loadSite } = require('./lib');

function pageType(pathname, categories) {
  const p = pathname.replace(/^\/ru(?=\/)/, '');
  const m = p.match(/^\/products\/([a-z0-9-]+)\/$/);
  if (m) return categories.has(m[1]) ? 'category' : 'product';
  if (/^\/brands\/[a-z0-9-]+\/$/.test(p)) return 'brand';
  return 'other';
}

function listUrls(root = ROOT) {
  const xml = fs.readFileSync(path.join(root, 'sitemap-v2.xml'), 'utf8');
  const categories = new Set(Object.keys(loadSite(root).CATEGORIES || {}));
  return [...xml.matchAll(/<loc>\s*(.*?)\s*<\/loc>/g)].map((m) => {
    const u = new URL(m[1]);
    return { url: m[1], lang: /^\/ru(\/|$)/.test(u.pathname) ? 'ru' : 'en', type: pageType(u.pathname, categories) };
  });
}

if (require.main === module) {
  const i = process.argv.indexOf('--out');
  const out = i > 0 ? path.resolve(process.argv[i + 1]) : path.join(ROOT, 'erp', 'urls.json');
  const urls = listUrls();
  fs.writeFileSync(out, JSON.stringify(urls, null, 1) + '\n');
  console.log(JSON.stringify({ step: 'urls', ok: true, count: urls.length }));
}

module.exports = { listUrls, pageType };
