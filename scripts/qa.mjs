// Static QA over dist/: links and anchors, metadata, headings, images, structured data, sitemap,
// robots.txt and banned wording. Run after `npm run build`: npm run qa. Exits 1 on any error.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const files = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? files(p) : [p]; });
const html = files(DIST).filter((f) => f.endsWith('.html'));
const errors = []; const warns = [];
const err = (p, m) => errors.push(`${p}: ${m}`); const warn = (p, m) => warns.push(`${p}: ${m}`);
const urlOf = (f) => { const r = relative(DIST, f).split(sep).join('/'); return r === 'index.html' ? '/' : r.endsWith('index.html') ? '/' + r.slice(0, -10) : '/' + r; };
const pages = new Map(html.map((f) => [urlOf(f), readFileSync(f, 'utf8')]));
const ids = new Map([...pages].map(([u, s]) => [u, new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const text = (s) => s.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&');
const BANNED = [/\bchartered accountant/i, /\bICAI\b/, /\bCA firm\b/i, /\bguarantee(d)? (ranking|result|success)/i, /\bLorem\b/i, /\bTODO\b/, /\bplaceholder\b/i];

const titles = new Map();
for (const [u, s] of pages) {
  const noindex = /<meta name="robots" content="noindex/.test(s);
  const title = (s.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (s.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const t = title.replace(/&amp;/g, '&');
  if (!title) err(u, 'missing <title>'); else if (t.length > 65) warn(u, `title ${t.length} chars: ${t}`);
  if (!noindex) { if (titles.has(t)) err(u, `duplicate title with ${titles.get(t)}`); titles.set(t, u); }
  if (!desc) err(u, 'missing meta description'); else if (desc.length > 170 || desc.length < 70) warn(u, `description ${desc.length} chars`);
  const bars = (s.match(/<div class="topbar">/g) || []).length; if (bars !== 1) err(u, `${bars} top bars`);
  const h1 = (s.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) err(u, `${h1} <h1> elements`);
  const canon = (s.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (!noindex && u !== '/404.html' && canon !== `https://thewealthbridge.in${u}`) err(u, `canonical ${canon}`);
  for (const k of ['og:title', 'og:description', 'og:image', 'og:url']) if (!s.includes(`property="${k}"`)) err(u, `missing ${k}`);
  if (!s.includes('name="twitter:card"')) err(u, 'missing twitter:card');
  for (const m of s.matchAll(/<img\b[^>]*>/g)) { if (!/\balt="/.test(m[0])) err(u, `img without alt: ${m[0].slice(0, 80)}`); if (!/\bwidth="/.test(m[0])) warn(u, 'img without width'); }
  // structured data
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const d = JSON.parse(m[1]); const g = d['@graph'] || [d];
      for (const n of g) { if (!n['@type']) err(u, 'JSON-LD node without @type');
        if (n['@type'] === 'Article' && !(n.headline && n.datePublished && n.publisher)) err(u, 'Article missing headline/date/publisher');
        if (n['@type'] === 'BreadcrumbList' && !n.itemListElement?.length) err(u, 'empty BreadcrumbList');
        if (n.aggregateRating || n.review) err(u, 'self-serving rating/review markup'); }
    } catch (e) { err(u, 'invalid JSON-LD: ' + e.message); }
  }
  // links and in-page anchors
  for (const m of s.matchAll(/\shref="([^"]+)"/g)) {
    const h = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|#$)/.test(h)) continue;
    if (h.startsWith('#')) { if (!ids.get(u).has(h.slice(1))) err(u, `missing anchor ${h}`); continue; }
    if (!h.startsWith('/')) { warn(u, `relative link ${h}`); continue; }
    const [pathq, hash] = h.split('#'); const path = pathq.split('?')[0];
    const target = pages.has(path) ? path : null;
    if (!target) { if (!existsSync(join(DIST, path))) err(u, `broken link ${h}`); continue; }
    if (hash && !ids.get(target).has(hash)) err(u, `broken anchor ${h}`);
  }
  for (const re of BANNED) if (re.test(text(s))) err(u, `banned wording ${re}`);
}

// sitemap and robots
const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>https:\/\/thewealthbridge\.in([^<]*)<\/loc>/g)].map((m) => m[1]);
for (const l of locs) if (!pages.has(l)) err('sitemap.xml', `URL not built: ${l}`);
for (const [u, s] of pages) if (!/noindex/.test(s) && u !== '/404.html' && !locs.includes(u)) err('sitemap.xml', `indexable page missing: ${u}`);
const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
if (!/Sitemap:\s*https:\/\/thewealthbridge\.in\/sitemap\.xml/.test(robots)) err('robots.txt', 'no Sitemap line');
if (/Disallow:\s*\/\s*$/m.test(robots)) err('robots.txt', 'blocks the whole site');

// Quarterly legal review reminder: the "Reviewed by" date (REVIEWED in scripts/wb/template.mjs) should be under 100 days old.
{
  const reviewed = (readFileSync(new URL('./wb/template.mjs', import.meta.url), 'utf8').match(/REVIEWED = \{[^}]*date: '(\d{4}-\d{2}-\d{2})'/) || [])[1];
  const age = reviewed ? Math.floor((Date.now() - Date.parse(reviewed + 'T00:00:00Z')) / 86400000) : null;
  if (age === null) warn('template', 'REVIEWED date not found');
  else if (age > 100) warn('template', `legal review is ${age} days old (REVIEWED.date ${reviewed}). Re-check content/LEGAL-FACTS.md, then update the date.`);
}
console.log(`QA: ${pages.size} pages, ${locs.length} sitemap URLs, ${errors.length} errors, ${warns.length} warnings`);
if (warns.length) console.log('Warnings:\n  ' + warns.join('\n  '));
if (errors.length) { console.log('Errors:\n  ' + errors.join('\n  ')); process.exit(1); }
