// Generates the service hubs, landing pages and Insights, then applies the shared header, footer and
// head conventions to every page, and rebuilds the sitemap. Run: npm run pages (also runs before build).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { SITE, esc, header, footer, ICON } from './wb/site.mjs';
import { servicePage, wrapPage, pageHero, ctaBand, actionBar } from './wb/template.mjs';
import { enquiryForm, ENQ_RE } from './wb/enquiry.mjs';
import { officesSection } from './wb/offices.mjs';
import { msmeJourney } from './wb/msme-journey.mjs';
import { patchSchema, patchHome, patchContact, patchMeta, patchPrivacy, patchTools } from './wb/patch-existing.mjs';
import { hubs } from '../content/hubs.mjs';
import { landings } from '../content/landings.mjs';
import { services } from '../content/services.mjs';
import { msme } from '../content/msme.mjs';
import { tools } from '../content/tools.mjs';
import { people } from '../content/people.mjs';
import { tamil } from '../content/tamil.mjs';
import { articles, CATEGORIES } from '../content/insights.mjs';

const ROOT = process.cwd();
const write = (path, html) => { const f = join(ROOT, path, 'index.html'); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html); };
const generated = new Set();

// 0. Patch the original pages first: shared header/footer, head conventions, schema, home and contact
const SKIP = new Set(['node_modules', 'dist', 'public', 'src', 'scripts', 'content', 'extracted-content']);
const pages = (dir) => readdirSync(dir).flatMap((n) => { const p = join(dir, n); if (statSync(p).isDirectory()) return SKIP.has(n) ? [] : pages(p); return n.endsWith('.html') ? [p] : []; });
const all = pages(ROOT);
const GEN = new Set([...hubs, ...landings, ...services, ...msme, ...tools, ...people, ...tamil].map((p) => p.path).concat('/insights/', articles.map((a) => `/insights/${a.slug}/`)));
let touched = 0;
for (const f of all) {
  const rel = relative(ROOT, f).split(sep).join('/');
  const path = rel === 'index.html' ? '/' : rel === '404.html' ? '/404.html' : '/' + rel.replace(/index\.html$/, '');
  if (GEN.has(path)) continue;
  const o = readFileSync(f, 'utf8');
  let s = o.replace(/\r+\n/g, '\n'); // Git on Windows checks out CRLF; the patterns below expect LF
  s = patchSchema(s);
  if (path === '/') s = patchHome(s);
  if (path === '/contact/') {
    s = patchContact(s);
    // Contact: our own artwork in the hero, then the shared "Two offices, one team" block (replaced on every build).
    s = s.replace(/<figure class="ph-fig">[\s\S]*?<\/figure>/, '<figure class="ph-fig ph-art"><img src="/assets/art/contact-hero.svg" width="1600" height="900" alt="Illustration: our Vellore and Chennai offices joined by a bridge, with phone and WhatsApp" decoding="async" fetchpriority="high"></figure>');
    s = s.replace(/\n?<section class="section offices-sec"[\s\S]*?<\/section>/, '');
    s = s.replace(/(<section class="page-hero[\s\S]*?<\/section>)/, (m) => `${m}\n${officesSection()}`);
  }
  if (path === '/privacy-policy/') s = patchPrivacy(s);
  if (path === '/tools/') s = patchTools(s);
  s = patchMeta(s, path);
  s = s.replace(/<div class="topbar">[\s\S]*?<\/div><\/div>\n/g, '');
  s = s.replace(/<header class="site-head">[\s\S]*?<\/header>/, () => header(path));
  s = s.replace(/<footer class="site-foot">[\s\S]*?<\/footer>/, () => footer());
  // Hand-written pages share the generated enquiry section, keeping their own heading and preselected service.
  s = s.replace(ENQ_RE, (sec) => {
    const heading = ((sec.match(/<h2 class="sec-h" id="enquiry-h">([^<]*)<\/h2>/) || [])[1] || '').replace(/&amp;/g, '&');
    const service = (sec.match(/<option value="([^"]+)" selected>/) || [])[1] || '';
    return enquiryForm({ heading: heading || undefined, service });
  });
  s = s.replace(/<div class="action-bar">[\s\S]*?<\/div>\n<a class="wa-float"[\s\S]*?<\/a>/, () => actionBar());
  s = s.replace(/<link rel="preload" href="\/assets\/fonts\/manrope-latin\.woff2"[^>]*>/, '<link rel="preload" href="/assets/fonts/jost-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>');
  if (!s.includes('/site-config.js')) s = s.replace('<script type="module" src="/src/main.js"></script>', '<script src="/site-config.js"></script>\n<script type="module" src="/src/main.js"></script>');
  s = s.replace(/<meta name="theme-color" content="[^"]*">/, '<meta name="theme-color" content="#04275B">');
  if (s !== o) { writeFileSync(f, s); touched++; }
}

// 1. Service hubs and landing pages
// Tamil drafts link to the matching English page (English pages do not link back until the drafts are approved).
const TA_EN = { '/ta/': '/', '/ta/income-tax/': '/income-tax/', '/ta/gst/': '/gst-services/', '/ta/tax-notice/': '/tax-litigation/', '/ta/msme/': '/msme/', '/ta/vellore/': '/tax-consultant-vellore/', '/ta/chennai/': '/tax-consultant-chennai/' };
const OFFICE_PAGES = { '/tax-consultant-vellore/': 'vellore', '/tax-consultant-chennai/': 'chennai' };
for (const p of [...hubs, ...landings, ...services, ...msme, ...tools, ...people, ...tamil]) { if (OFFICE_PAGES[p.path]) p.beforeGrid = officesSection(OFFICE_PAGES[p.path]); if (p.path.startsWith('/msme/')) p.beforeGrid = msmeJourney(p.path); if (TA_EN[p.path]) p.altLang = ['Read in English', TA_EN[p.path], 'en']; write(p.path, servicePage(p)); generated.add(p.path); }

// 2. Insights articles
const fmt = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const catSlug = (c) => c.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '');
const readMins = (a) => Math.max(2, Math.round(a.body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));
const card = (a, feature = false) => `<li class="ins-card cat-${catSlug(a.category)}${feature ? ' ins-feature' : ''}" data-cat="${esc(a.category)}" data-text="${esc((a.h1 + ' ' + a.description).toLowerCase())}"><a href="/insights/${a.slug}/">`
  + `<span class="ins-thumb"><img src="/assets/art/ins-${catSlug(a.category)}.svg" width="1200" height="800" alt="" loading="lazy" decoding="async"></span>`
  + `<span class="ins-body"><span class="ins-cat">${esc(a.category)}</span><strong>${esc(a.h1)}</strong><span class="ins-desc">${esc(a.description)}</span>`
  + `<span class="ins-meta"><time datetime="${a.published}">${fmt(a.published)}</time><span>${readMins(a)} min read</span><span class="ins-go">Read ${ICON.arrow}</span></span></span></a></li>`;
for (const a of articles) {
  const path = `/insights/${a.slug}/`;
  const related = articles.filter((b) => b !== a).sort((x, y) => (y.category === a.category) - (x.category === a.category)).slice(0, 3);
  const p = { path, title: a.title, description: a.description, h1: a.h1, lead: a.lead, crumbs: [['Insights', '/insights/']],
    article: { published: a.published, modified: a.modified, category: a.category, mins: readMins(a) }, heroButtons: false, waTopic: a.h1,
    artFig: { src: `/assets/art/ins-${catSlug(a.category)}.svg`, alt: `${a.category} insight` } };
  const used = new Set();
  const heads = [];
  const bodyHtml = a.body.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, t) => { let id = t.replace(/<[^>]+>/g, '').toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'section'; while (used.has(id)) id += '-2'; used.add(id); heads.push([id, t.replace(/<[^>]+>/g, '')]); return `<h2 id="${id}">${t}</h2>`; });
  const url = encodeURIComponent(`${SITE}${path}`); const txt = encodeURIComponent(`${a.h1} ${SITE}${path}`);
  const toc = heads.length > 2 ? `<nav class="side-box art-toc" aria-label="In this article"><p class="art-toc-h">In this article</p><ol>${heads.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav>` : '';
  const share = `<div class="side-box art-share"><p class="art-toc-h">Share this article</p><div class="art-share-row"><a href="https://wa.me/?text=${txt}" target="_blank" rel="noopener" data-track="share">${ICON.wa}WhatsApp</a><a href="https://www.linkedin.com/sharing/share-offsite/?url=${url}" target="_blank" rel="noopener" data-track="share">LinkedIn</a><a href="mailto:?subject=${encodeURIComponent(a.h1)}&amp;body=${url}" data-track="share">Email</a></div></div>`;
  const body = `${pageHero(p)}\n<div class="wrap article-wrap">\n<article class="prose">${bodyHtml}\n<aside class="refs" aria-label="Legal references"><h2>References</h2><ul>${a.refs.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></aside>\n`
    + `<div class="byline"><img src="/assets/brand/emblem-96.webp" width="68" height="48" alt="" loading="lazy"><p><strong>Prepared by the <a href="/about/">Wealth Bridge team</a>.</strong> Published ${fmt(a.published)}. This article is general information on the law as at its date and is not advice on any particular case.</p></div>\n</article>\n`
    + `<aside class="article-side"><div class="art-side-stick">${toc}<div class="side-box side-primary"><h2>Need help with this?</h2><p>Send us the notice or order and we will tell you the deadline and the next step.</p><a class="btn" href="/contact/#enquiry" data-track="cta">Send an enquiry</a></div>${share}</div></aside>\n</div>\n`
    + `<section class="section section-tint related-ins"><div class="wrap"><h2 class="sec-h">Related insights</h2><ul class="ins-grid">${related.map((r) => card(r)).join('')}</ul></div></section>\n${ctaBand()}`;
  write(path, wrapPage(p, body)); generated.add(path);
}

// 3. Insights index with categories and search
{
  const p = { path: '/insights/', title: 'Tax & Business Insights: Income Tax, GST, MCA | Wealth Bridge', description: 'Practical, reviewed articles on income tax notices and appeals, GST scrutiny and appeals, the Income-tax Act, 2025, and MCA compliance, from Wealth Bridge.',
    h1: 'Tax & Business Insights', eyebrow: 'Insights', lead: 'Short, accurate notes on the law and procedure behind the notices and deadlines our clients face. Each article lists its legal references and is reviewed before publication.', heroButtons: false, collection: true };
  const count = (c) => (c === 'All' ? articles.length : articles.filter((a) => a.category === c).length);
  const filters = ['All', ...CATEGORIES].map((c, i) => `<button type="button" class="chip" data-filter="${c === 'All' ? '' : esc(c)}" aria-pressed="${i === 0}">${esc(c)} <span class="chip-n">${count(c)}</span></button>`).join('');
  const body = `${pageHero(p)}\n<section class="section insights-index"><div class="wrap">\n<div class="ins-tools"><label class="ins-search"><span class="sr-only">Search insights</span><input type="search" placeholder="Search articles, for example ASMT-10 or Tribunal" data-ins-search></label><div class="chips" role="group" aria-label="Filter by category">${filters}</div></div>\n`
    + `<ul class="ins-grid" data-ins-list>${[...articles].sort((a, b) => b.published.localeCompare(a.published)).map((a, i) => card(a, i === 0)).join('')}</ul>\n<p class="ins-empty" data-ins-empty hidden>No articles match. Try another word, or <a href="/contact/">ask us directly</a>.</p>\n</div></section>\n${ctaBand()}`;
  write('/insights/', wrapPage(p, body)); generated.add('/insights/');
}

// 5. Sitemap (public/ is copied to dist/ by Vite)
const final = pages(ROOT);
const today = new Date().toISOString().slice(0, 10);
const urls = final.map((f) => relative(ROOT, f).split(sep).join('/')).filter((r) => r !== '404.html')
  .map((r) => ({ r, html: readFileSync(join(ROOT, r), 'utf8') }))
  .filter(({ html }) => !/<meta name="robots" content="noindex/.test(html))
  .map(({ r }) => (r === 'index.html' ? '/' : '/' + r.replace(/index\.html$/, '')))
  .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));
// lastmod changes only when a page's main content changes, so search engines can trust it.
// content/lastmod.json keeps a hash of each page's <main> and the date it last changed.
const LASTMOD_FILE = join(ROOT, 'content/lastmod.json');
let lastmod = {}; try { lastmod = JSON.parse(readFileSync(LASTMOD_FILE, 'utf8')); } catch { /* first run */ }
const mainHash = (u) => {
  const html = readFileSync(join(ROOT, u === '/' ? 'index.html' : u.slice(1) + 'index.html'), 'utf8');
  const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0].replace(/\s+/g, ' ');
  return createHash('sha1').update(main).digest('hex').slice(0, 16);
};
const nextLastmod = {};
for (const u of urls) { const h = mainHash(u); const prev = lastmod[u]; nextLastmod[u] = prev && prev.hash === h ? prev : { hash: h, date: today }; }
writeFileSync(LASTMOD_FILE, JSON.stringify(nextLastmod, null, 1) + '\n');
writeFileSync(join(ROOT, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${nextLastmod[u].date}</lastmod></url>`).join('\n')}\n</urlset>\n`);

console.log(`generated ${generated.size} pages, updated ${touched} pages, sitemap ${urls.length} URLs`);
