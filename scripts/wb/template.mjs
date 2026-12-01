// Page template for generated pages (service hubs, landing pages, Insights).
import { readFileSync } from 'node:fs';
import { SITE, ICON, PHONE, PHONE_DISPLAY, LANDLINE, LANDLINE_DISPLAY, EMAIL, esc, waLink, header, footer } from './site.mjs';
import { enquiryForm } from './enquiry.mjs';
import { HERO_ART, artSlug } from '../../content/hero-art.mjs';

const IMAGES = JSON.parse(readFileSync(new URL('./images.json', import.meta.url)));

// "illus/gst-return-filing" or "photo/notices-wide" -> responsive <img>
export function img(base, alt, { sizes = '(min-width: 980px) 42vw, 100vw', eager = false, cls = '' } = {}) {
  const set = Object.entries(IMAGES).filter(([p]) => p.startsWith(`/assets/img/${base}-`)).sort((a, b) => a[1][0] - b[1][0]);
  if (!set.length) throw new Error(`No image for ${base}`);
  const [largest, [w, h]] = set[set.length - 1];
  const srcset = set.map(([p, [pw]]) => `${p} ${pw}w`).join(', ');
  const load = eager ? ' fetchpriority="high"' : ' loading="lazy"';
  return `<img${cls ? ` class="${cls}"` : ''} src="${set[0][0]}" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" decoding="async"${load}>`;
}
export const preloadFor = (base) => {
  const set = Object.entries(IMAGES).filter(([p]) => p.startsWith(`/assets/img/${base}-`)).sort((a, b) => a[1][0] - b[1][0]);
  return `<link rel="preload" as="image" imagesrcset="${set.map(([p, [w]]) => `${p} ${w}w`).join(', ')}" imagesizes="(min-width: 980px) 42vw, 100vw" fetchpriority="high">`;
};

let ORG_CACHE;
const ORG_LOAD = () => ORG_CACHE || (ORG_CACHE = (() => {
  const s = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
  const m = s.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  const graph = JSON.parse(m[1])['@graph'];
  return graph.filter((n) => ['#org', '#office-vellore', '#office-chennai', '#founder', '#website'].some((k) => String(n['@id']).endsWith(k)));
})());

const STRIPES = '<svg class="stripes" viewBox="0 0 620 460" aria-hidden="true" focusable="false">' + Array.from({ length: 10 }, (_, i) =>
  `<polygon points="${20 + 34 * i},${60 + 38 * i} ${600 - 6 * i},${-56 + 46 * i} ${586 - 6 * i},${-34 + 46 * i} ${34 + 34 * i},${82 + 38 * i}" fill-opacity="${(0.45 + i * 0.055).toFixed(2)}"/>`).join('') + '</svg>';

export function ctaBand(h = 'Have a notice, a deadline or a new project?', p = 'Tell us what you have received or what you are planning. We respond within one working day.') {
  return `<section class="cta-band on-dark">${STRIPES}<div class="wrap cta-row">\n <div><h2>${esc(h)}</h2><p>${esc(p)}</p></div>\n`
    + ` <div class="btn-row"><a class="btn" href="/contact/#enquiry" data-track="cta">Send an enquiry</a><a class="btn btn-ghost" href="tel:${PHONE}" data-track="phone">${ICON.phone}Call ${PHONE_DISPLAY.replace('+91 ', '')}</a></div>\n</div></section>`;
}

function sideBox(p) {
  const rel = (p.related || []).map(([t, u]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('');
  return `<aside class="svc-side" aria-label="Contact and related services">\n  <div class="side-box side-primary"><h2>${L(p).talk}</h2><p>${L(p).talkP}</p>\n`
    + `   <ul class="side-contact"><li><a href="tel:${PHONE}" data-track="phone">${PHONE_DISPLAY}</a></li><li><a href="tel:${LANDLINE}" data-track="phone">${LANDLINE_DISPLAY}</a></li><li><a href="mailto:${EMAIL}" data-track="email">${EMAIL}</a></li></ul>\n`
    + `   <a class="btn btn-wa" href="${esc(waLink(p.waTopic || p.h1))}" target="_blank" rel="noopener" data-track="whatsapp">${ICON.wa}${L(p).wa}</a>\n`
    + `   <a class="btn btn-ghost side-enq" href="/contact/?service=${encodeURIComponent(p.service?.key || '')}#enquiry" data-track="cta">${L(p).enquire}</a></div>\n`
    + (rel ? `  <div class="side-box"><h2>${L(p).related}</h2><ul class="rel">${rel}</ul></div>\n` : '') + ' </aside>';
}

function schema(p) {
  const url = SITE + p.path;
  const crumbs = [['Home', '/'], ...(p.crumbs || []), [p.crumbLabel || p.h1, p.path]];
  const g = [...ORG_LOAD(),
    { '@type': p.profile ? 'ProfilePage' : (p.collection ? 'CollectionPage' : 'WebPage'), '@id': `${url}#webpage`, url, name: p.title, description: p.description, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': p.profile ? `${SITE}/#founder` : `${SITE}/#org` }, ...(p.profile ? { mainEntity: { '@id': `${SITE}/#founder` } } : {}), inLanguage: p.lang || 'en-IN', breadcrumb: { '@id': `${url}#breadcrumb` }, ...(p.service && !p.article ? { lastReviewed: p.reviewed || REVIEWED.date } : {}), ...(p.image && !HERO_ART[p.path] ? { primaryImageOfPage: { '@type': 'ImageObject', url: SITE + imgLargestPath(p.image) } } : {}) },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) },
  ];
  if (p.service) g.push({ '@type': 'Service', '@id': `${url}#service`, name: p.service.name, serviceType: p.service.type || p.service.name, description: p.description, provider: { '@id': `${SITE}/#org` }, areaServed: [{ '@type': 'State', name: 'Tamil Nadu' }, { '@type': 'City', name: 'Vellore' }, { '@type': 'City', name: 'Chennai' }], url });
  if (p.faq?.length) g.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
  if (p.article) g.push({ '@type': 'Article', '@id': `${url}#article`, headline: p.h1, description: p.description, datePublished: p.article.published, dateModified: p.article.modified || p.article.published, author: { '@type': 'Organization', name: 'Wealth Bridge editorial team', url: SITE + '/about/' }, publisher: { '@id': `${SITE}/#org` }, mainEntityOfPage: { '@id': `${url}#webpage` }, articleSection: p.article.category, inLanguage: 'en-IN', ...(p.image ? { image: SITE + imgLargestPath(p.image) } : {}) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g }, null, 1).replace(/</g, '\\u003c');
}
function imgLargestPath(base) { const set = Object.entries(IMAGES).filter(([p]) => p.startsWith(`/assets/img/${base}-`)).sort((a, b) => b[1][0] - a[1][0]); return set[0][0]; }


export function head(p) {
  const url = SITE + p.path; const t = esc(p.title); const d = esc(p.description);
  const ogImg = p.ogImage || `${SITE}/assets/img/og-image.png`;
  return `<!doctype html>\n<html lang="${p.lang || 'en-IN'}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>${t}</title>\n<meta name="description" content="${d}">\n<link rel="canonical" href="${url}">\n`
    + `<meta name="robots" content="${p.noindex ? 'noindex' : 'index, follow, max-snippet:-1, max-image-preview:large'}">\n<meta name="author" content="Wealth Bridge Tax &amp; Business Consultants">\n<meta name="geo.region" content="IN-TN">\n<meta name="geo.placename" content="Vellore; Chennai">\n`
    + `<meta property="og:type" content="${p.article ? 'article' : 'website'}">\n<meta property="og:locale" content="en_IN">\n<meta property="og:site_name" content="Wealth Bridge">\n<meta property="og:title" content="${t}">\n<meta property="og:description" content="${d}">\n<meta property="og:url" content="${url}">\n<meta property="og:image" content="${ogImg}">\n<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">\n`
    + (p.article ? `<meta property="article:published_time" content="${p.article.published}">\n<meta property="article:section" content="${esc(p.article.category)}">\n` : '')
    + `<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:site" content="@thewealthbridg">\n<meta name="twitter:title" content="${t}">\n<meta name="twitter:description" content="${d}">\n<meta name="twitter:image" content="${ogImg}">\n<meta name="theme-color" content="#04275B">\n<meta name="color-scheme" content="light">\n`
    + `<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">\n`
    + `<link rel="preload" href="/assets/fonts/jost-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>\n<script src="/site-config.js"></script>\n<script type="module" src="/src/main.js"></script>\n`
    + (p.scripts || []).map((s) => `<script type="module" src="${s}"></script>\n`).join('')
    + (p.alternates || []).map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${SITE}${href}">\n`).join('')
    + (p.image && !HERO_ART[p.path] ? preloadFor(p.image) + '\n' : '')
    + `<script>document.documentElement.classList.add('js')</script>\n<script>(function(d){if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('wb-motion');setTimeout(function(){d.classList.add('wb-ready')},2500)}})(document.documentElement)</script>\n`
    + `<script type="application/ld+json">\n${schema(p)}\n</script>\n</head>`;
}

export function pageHero(p) {
  const crumbs = [['Home', '/'], ...(p.crumbs || [])].map(([n, u]) => `<li><a href="${u}">${esc(n)}</a></li>`).join('') + `<li><span aria-current="page">${esc(p.crumbLabel || p.h1)}</span></li>`;
  const art = HERO_ART[p.path];
  const fig = p.artFig ? `<figure class="ph-fig ph-art"><img src="${p.artFig.src}" width="1200" height="800" alt="${esc(p.artFig.alt)}" fetchpriority="high" decoding="async"></figure>` : art ? `<figure class="ph-fig ph-art"><img src="/assets/art/hero/${artSlug(p.path)}.svg" width="1200" height="800" alt="Illustration: ${esc(art.code)}, ${esc(art.steps.join(', '))}" fetchpriority="high" decoding="async"></figure>`
    : p.image ? `<figure class="ph-fig">${img(p.image, p.imageAlt, { eager: true })}</figure>` : '';
  const meta = p.article ? `<p class="meta">${esc(p.article.category)}${p.article.mins ? ` · ${p.article.mins} min read` : ''} · Published <time datetime="${p.article.published}">${fmtDate(p.article.published)}</time>${p.article.modified && p.article.modified !== p.article.published ? ` · Updated <time datetime="${p.article.modified}">${fmtDate(p.article.modified)}</time>` : ''}</p>` : '';
  const sealHtml = p.article ? seal(p.article.modified || p.article.published) : (p.service ? seal(p.reviewed || REVIEWED.date, p) : '');
  const btns = p.heroButtons === false ? '' : `<div class="btn-row"><a class="btn" href="/contact/?service=${encodeURIComponent(p.service?.key || '')}#enquiry" data-track="cta">${esc(p.ctaLabel || 'Send an enquiry')}</a><a class="btn btn-ghost" href="${esc(waLink(p.waTopic || p.h1))}" target="_blank" rel="noopener" data-track="whatsapp">${ICON.wa}WhatsApp</a></div>`;
  return `<section class="page-hero${fig ? ' has-fig' : ''}">${STRIPES}\n <div class="wrap"><div class="ph-copy"><nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs}</ol></nav>${p.altLang ? `<a class="lang-switch" href="${p.altLang[1]}" lang="${p.altLang[2]}" hreflang="${p.altLang[2]}">${esc(p.altLang[0])}</a>` : ''}`
    + `${p.eyebrow ? `<p class="eyebrow">${esc(p.eyebrow)}</p>` : ''}<h1>${esc(p.h1)}</h1><p class="lead">${p.lead}</p>${meta}${sealHtml}${btns}</div>${fig}</div>\n</section>`;
}
export const fmtDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function faqBlock(faq, p) {
  if (!faq?.length) return '';
  return `<section class="faq" id="faq"><h2>${L(p).faqH}</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</section>`;
}

// ---------------------------------------------------------------- labels by language (en default, ta drafts)
const LABELS = {
  en: { onPage: 'On this page', questions: 'Questions', faqH: 'Questions clients ask', talk: 'Talk to us', talkP: 'Share the notice, order or requirement. We respond within one working day.', wa: 'WhatsApp us', enquire: 'Send an enquiry', related: 'Related', reviewed: 'Reviewed by', updated: 'Updated', role: 'Principal Advisor', name: 'Dineshbabu Sundaramoorthy',
    disclaimer: 'This page explains the law and procedure in general terms as at November 2026. Time limits and deposits depend on the facts and on notifications issued after this date. Speak to us before acting on a notice or order.' },
  ta: { onPage: 'இந்தப் பக்கத்தில்', questions: 'கேள்விகள்', faqH: 'வாடிக்கையாளர்கள் கேட்கும் கேள்விகள்', talk: 'எங்களைத் தொடர்பு கொள்ளுங்கள்', talkP: 'நோட்டீஸ், உத்தரவு அல்லது உங்கள் தேவையை அனுப்புங்கள். ஒரு வேலை நாளுக்குள் பதில் அளிக்கிறோம்.', wa: 'WhatsApp செய்யுங்கள்', enquire: 'விவரம் அனுப்புங்கள்', related: 'தொடர்புடையவை', reviewed: 'சரிபார்த்தவர்', updated: 'புதுப்பிக்கப்பட்டது', role: 'முதன்மை ஆலோசகர்', name: 'S. தினேஷ்பாபு',
    disclaimer: 'இந்தப் பக்கம் நவம்பர் 2026 நிலவரப்படி சட்டம் மற்றும் நடைமுறையைப் பொதுவாக விளக்குகிறது. கால வரம்புகளும் முன்வைப்புத் தொகைகளும் உங்கள் விவரங்களையும் பின்னர் வெளியாகும் அறிவிப்புகளையும் பொறுத்தவை. நோட்டீஸ் அல்லது உத்தரவின் மீது நடவடிக்கை எடுக்கும் முன் எங்களிடம் பேசுங்கள்.' },
};
const L = (p) => LABELS[(p && String(p.lang).startsWith('ta')) ? 'ta' : 'en'];

// ---------------------------------------------------------------- design system v2 components

// "Reviewed by" seal: who checked the page and when. Change REVIEWED.date whenever the legal content is re-verified
// (see content/LEGAL-FACTS.md); a page can override it with its own `reviewed: 'YYYY-MM-DD'`.
export const REVIEWED = { name: 'Dineshbabu Sundaramoorthy', role: 'Principal Advisor', date: '2026-11-30' };
const SEAL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1.1 3 1.1 3-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1-2.8-1.6 1.1-3-1.1-3 2.8-1.6.9-3.1 3.2.3z" fill="currentColor"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8" fill="none" stroke="#04275B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export function seal(date = REVIEWED.date, p) {
  const l = L(p);
  const shown = p && String(p.lang).startsWith('ta') ? date.split('-').reverse().join('.') : fmtDate(date);
  return `<p class="seal">${SEAL_ICON}<span>${l.updated} <time datetime="${date}">${shown}</time></span></p>`;
}

// Form-code badges: the codes people type into a search box when a notice arrives.
const CODES = {
  gst: [
    ['ASMT-10', 'Scrutiny of returns', '/gst-notice-reply/#asmt-10'],
    ['DRC-01A', 'Pre-notice intimation', '/gst-notice-reply/#drc'],
    ['SCN 73 / 74 / 74A', 'Show cause notice', '/gst-notice-reply/#drc'],
    ['REG-03 / REG-17', 'Registration query or cancellation', '/gst-notice-reply/#reg'],
    ['ADT-01', 'Departmental audit', '/gst-notice-reply/#audit'],
    ['DRC-07', 'Demand order', '/tax-litigation/#recovery'],
    ['APL-01', 'First appeal', '/gst-appeals/'],
    ['APL-05', 'GST Appellate Tribunal', '/gst-tribunal-appeals/'],
  ],
  it: [
    ['143(1)(a)', 'Proposed adjustment', '/income-tax-notice-reply/#types'],
    ['143(2)', 'Scrutiny selection', '/income-tax-notice-reply/#types'],
    ['142(1)', 'Enquiry before assessment', '/income-tax-notice-reply/#types'],
    ['144B', 'Faceless assessment', '/income-tax-notice-reply/#faceless'],
    ['148A', 'Reassessment show cause', '/insights/reassessment-notice-time-limits/'],
    ['156 / 245', 'Demand and refund set-off', '/income-tax-notice-reply/#types'],
    ['220(6)', 'Stay of demand', '/insights/stay-of-income-tax-demand/'],
    ['Form 35 / 36', 'CIT(A) and ITAT appeals', '/income-tax-appeals/'],
  ],
};
function codeBadges(kind) {
  const list = kind === 'both' ? [...CODES.it.slice(0, 4), ...CODES.gst.slice(0, 4)] : CODES[kind];
  return `<div class="codes-block"><p class="codes-h">Which notice did you receive?</p><ul class="codes">${list.map(([c, t, u]) => `<li><a href="${u}"><b>${esc(c)}</b><span>${esc(t)}</span></a></li>`).join('')}</ul></div>`;
}

// Case timeline: the stages of a dispute with the time limit at each one (figures as stated in content/hubs.mjs).
const TIMELINES = {
  it: ['How an income tax matter moves', [
    ['Notice', '143(1), 143(2), 142(1) or 148A', 'Reply by the date in the notice'],
    ['Reply', 'Documented reply on the e-filing portal', 'Before the due date'],
    ['Order', 'Assessment, often faceless under 144B', 'Demand notice under section 156'],
    ['First appeal', 'CIT(A) / JCIT(A), Form 35', '30 days'],
    ['Tribunal', 'ITAT, Form 36', '2 months from end of the month'],
    ['High Court', 'Appeal under section 260A', '120 days'],
  ]],
  gst: ['How a GST matter moves', [
    ['Notice', 'ASMT-10, DRC-01A or show cause notice', 'Reply within the period stated'],
    ['Reply & hearing', 'Written reply, personal hearing under 75(4)', 'Evidence goes on record here'],
    ['Order', 'Adjudication order with DRC-07', 'Recovery can follow'],
    ['First appeal', 'Section 107, APL-01', '3 months · 10% pre-deposit'],
    ['Tribunal', 'GSTAT, section 112, APL-05', '3 months · further 10%'],
    ['High Court', 'Section 117 appeal or writ', '180 days for an appeal'],
  ]],
};
function timeline(kind) {
  const [h, steps] = TIMELINES[kind];
  return `<div class="tl-block"><h2 class="tl-h">${esc(h)}</h2><ol class="tl">${steps.map(([s, d, t], i) => `<li><span class="tl-n">${String(i + 1).padStart(2, '0')}</span><b>${esc(s)}</b><span class="tl-d">${esc(d)}</span><span class="tl-t">${esc(t)}</span></li>`).join('')}</ol></div>`;
}

// Which generated pages carry the notice band (badges + timeline), keyed by path.
const JOURNEY = {
  '/income-tax/': 'it', '/income-tax-notice-reply/': 'it', '/income-tax-appeals/': 'it', '/income-tax-tribunal/': 'it', '/income-tax-high-court-appeals/': 'it',
  '/gst-services/': 'gst', '/gst-notice-reply/': 'gst', '/gst-appeals/': 'gst', '/gst-tribunal-appeals/': 'gst', '/gst-high-court-appeals/': 'gst', '/gst-consultant-vellore/': 'gst',
  '/tax-litigation/': 'both',
};
export function journeyBand(kind) {
  if (!kind) return '';
  const tls = kind === 'both' ? timeline('it') + timeline('gst') : timeline(kind);
  return `<section class="journey" aria-label="Notices and time limits"><div class="wrap">${codeBadges(kind)}${tls}</div></section>\n`;
}

// Standard service / landing page: hero, contents, main sections, FAQ, side box, enquiry, CTA band.
export function servicePage(p) {
  const toc = p.sections.filter((s) => s.h2).map((s) => `<li><a href="#${s.id}">${esc(s.toc || s.h2)}</a></li>`).join('') + (p.faq?.length ? `<li><a href="#faq">${L(p).questions}</a></li>` : '');
  const main = p.sections.map((s) => `<section id="${s.id}"${s.cls ? ` class="${s.cls}"` : ''}>${s.h2 ? `<h2>${esc(s.h2)}</h2>` : ''}${s.html}</section>`).join('\n');
  const body = `${pageHero(p)}\n${journeyBand(JOURNEY[p.path])}${p.beforeGrid || ''}<div class="wrap svc-grid">\n <nav class="toc" aria-label="${L(p).onPage}"><p>${L(p).onPage}</p><ul>${toc}</ul></nav>\n <div class="svc-main">${main}\n${faqBlock(p.faq, p)}${p.disclaimer === false ? '' : `<p class="legal-note">${L(p).disclaimer}</p>`}</div>\n ${sideBox(p)}\n</div>\n${p.afterGrid || ''}${p.enquiry === false ? '' : enquiryForm({ service: p.service?.key, heading: p.enquiryHeading })}\n${ctaBand()}`;
  return wrapPage(p, body);
}

export const DISCLAIMER = '<p class="legal-note">This page explains the law and procedure in general terms as at November 2026. Time limits and deposits depend on the facts and on notifications issued after this date. Speak to us before acting on a notice or order.</p>';

export function wrapPage(p, body) {
  return `${head(p)}\n<body class="${p.bodyClass || 'page-generated'}">\n<a class="skip" href="#main">Skip to content</a>\n${header(p.path)}\n\n<main id="main">\n${body}\n</main>\n\n${footer()}\n${actionBar(p)}\n</body>\n</html>\n`;
}

export function actionBar(p = {}) {
  const wa = esc(waLink(p.waTopic || ''));
  return `<div class="action-bar"><a class="btn btn-ghost" href="tel:${PHONE}" data-track="phone">${ICON.phone}Call</a><a class="btn ab-book" href="/contact/#enquiry" data-track="cta">Book</a><a class="btn btn-wa" href="${wa}" target="_blank" rel="noopener" data-track="whatsapp">${ICON.wa}WhatsApp</a></div>\n`
    + `<a class="wa-float" href="${wa}" target="_blank" rel="noopener" aria-label="WhatsApp us" data-track="whatsapp">${ICON.wa}<span>WhatsApp us</span></a>`;
}
