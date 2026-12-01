// Idempotent edits to the original (hand-maintained) pages: schema, home page sections, contact form.
import { ICON } from './site.mjs';
import { enquiryForm } from './enquiry.mjs';

const EXTRA_KNOWS = ['Tax litigation support', 'Income Tax Appellate Tribunal appeals', 'GST Appellate Tribunal appeals', 'GST show cause notice replies', 'Faceless assessment', 'MCA annual filings'];

export function patchSchema(html) {
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (m, json) => {
    let d; try { d = JSON.parse(json); } catch { return m; }
    const nodes = d['@graph'] || [d];
    for (const n of nodes) {
      if (String(n['@id']).endsWith('/#org')) {
        n.alternateName = ['WealthBridge', 'Wealth Bridge Tax & Business Consultants'];
        n.logo = { '@type': 'ImageObject', url: 'https://thewealthbridge.in/assets/brand/wealthbridge-logo.png', width: 400, height: 258 };
        n.knowsAbout = [...new Set([...(n.knowsAbout || []), ...EXTRA_KNOWS])];
      }
      if (String(n['@id']).endsWith('/#founder')) n.url = 'https://thewealthbridge.in/about/dineshbabu-sundaramoorthy/';
    }
    return `<script type="application/ld+json">\n${JSON.stringify(d, null, 1).replace(/</g, '\\u003c')}\n</script>`;
  });
}

const PATHS = [['Income tax notice', 'it-notice'], ['GST notice', 'gst-notice'], ['Income tax appeal', 'it-appeal'], ['GST appeal', 'gst-appeal'], ['Tribunal matter (ITAT / GSTAT)', 'tribunal'], ['High Court tax matter', 'high-court']];

export const NOTICE_SECTION = `<section class="section notice-sec" id="notice" aria-labelledby="notice-h">
 <div class="wrap notice-grid">
  <div>
   <p class="notice-kicker">${ICON.alert}Notices, appeals &amp; disputes</p>
   <h2 id="notice-h">Received an income tax or GST notice?</h2>
   <p class="sec-intro">Get professional assistance in understanding tax notices, assessment proceedings, appeals and tax disputes.</p>
   <p>Every notice carries a deadline, and the reply you file becomes the record for any later appeal. We check the time limit and jurisdiction first, reconcile the figures, and file a documented reply. If the matter goes further, we prepare it for the CIT(A), the Appellate Authority, the ITAT or the GST Appellate Tribunal, and support your advocate in the High Court.</p>
   <div class="btn-row"><a class="btn" href="#enquiry" data-track="cta">Send the notice details</a><a class="btn btn-ghost" href="/tax-litigation/">Our tax litigation practice</a></div>
  </div>
  <ul class="notice-paths" aria-label="Choose your matter">${PATHS.map(([t, k]) => `<li><a href="/contact/?service=${k}#enquiry" data-track="pathway">${t}</a></li>`).join('')}</ul>
 </div>
</section>
`;

export function patchHome(html) {
  let s = html;
  // Notice section directly after the trust strip (once).
  if (!s.includes('id="notice"')) s = s.replace(/(<section class="trust"[\s\S]*?<\/section>\n)/, `$1\n${NOTICE_SECTION}`);
  // Old WhatsApp-only consult section -> the full enquiry form.
  s = s.replace(/<section class="section consult" id="consult"[\s\S]*?<\/section>\n/, () => enquiryForm({ heading: 'Book a consultation' }) + '\n');
  s = s.replace(/<section class="section enquiry-sec" id="enquiry"[\s\S]*?<\/section>/, () => enquiryForm({ heading: 'Book a consultation' }));
  s = s.replace(/href="#consult"/g, 'href="#enquiry"');
  // H1 kicker carries the search terms (income tax, GST, the two cities); the display line stays as designed.
  s = s.replace(/<span class="h1-kicker">Tax &amp; (?:b|B)usiness (?:consultants|Consulting) · Vellore and Chennai · Since 2013<\/span>/, '<span class="h1-kicker">Income Tax &amp; GST Consultants in Vellore and Chennai · Since 2013</span>');
  return s;
}

export function patchContact(html) {
  if (html.includes('enquiry-sec')) return html.replace(/<section class="section enquiry-sec" id="enquiry"[\s\S]*?<\/section>/, () => enquiryForm({ heading: 'Send us an enquiry' }));
  return html.replace(/<section class="section"><div class="wrap two-col two-col-wide">\n <div>\n  <form id="enquiry"[\s\S]*?<\/form>\n <\/div>\n (<div class="offices-stack">[\s\S]*?)<\/div><\/section>\n<\/main>/, (m, offices) =>
    `${enquiryForm({ heading: 'Send us an enquiry' })}\n<section class="section section-tint" aria-labelledby="offices-h"><div class="wrap"><h2 class="sec-h" id="offices-h">Our offices</h2>${offices.replace('<div class="offices-stack">', '<div class="offices-stack offices-grid">')}</div></section>\n</main>`);
}

// Titles and descriptions for the original pages, kept within what Google displays.
export const META = {
  '/': ['Income Tax & GST Consultant, Vellore & Chennai | Wealth Bridge', 'Income tax & GST returns, notice replies and appeals, MSME support, subsidies and project reports. Offices in Vellore (Katpadi) and Chennai since 2013.'],
  '/compliance-calendar/': ['Compliance Calendar FY 2026-27 | Wealth Bridge', 'GST, TDS, income tax and MCA due dates for FY 2026-27 in one calendar, with filters and PDF and Excel downloads.'],
  '/contact/': [null, 'Contact Wealth Bridge in Katpadi, Vellore and Vadapalani, Chennai. Call +91 86677 53901, WhatsApp us, or send an enquiry about a notice, appeal or return.'],
  '/services/': ['Tax, GST & Business Services | Wealth Bridge', 'All Wealth Bridge services: income tax, GST, tax litigation support, business consulting, MCA compliance, subsidies, project reports and MSME support.'],
  '/privacy-policy/': [null, 'How Wealth Bridge collects, uses and protects personal information shared through this website, enquiries, phone and WhatsApp, and your rights.'],
  '/terms/': [null, 'Terms governing use of the Wealth Bridge website, its tax calculators, compliance calendar and published articles, which are general information.'],
};
export function patchMeta(html, path) {
  const m = META[path]; if (!m) return html;
  const [t, d] = m; const e = (x) => x.replace(/&/g, '&amp;');
  let s = html;
  if (t) s = s.replace(/<title>[^<]*<\/title>/, `<title>${e(t)}</title>`).replace(/(property="og:title" content=")[^"]*/, `$1${e(t)}`).replace(/(name="twitter:title" content=")[^"]*/, `$1${e(t)}`);
  if (d) s = s.replace(/(name="description" content=")[^"]*/, `$1${e(d)}`).replace(/(property="og:description" content=")[^"]*/, `$1${e(d)}`).replace(/(name="twitter:description" content=")[^"]*/, `$1${e(d)}`);
  return s;
}

export function patchPrivacy(html) {
  return html.replace('Last updated: September 2026', 'Last updated: November 2026')
    .replace('<h2>Cookies and third parties</h2><p>This website uses essential cookies and embedded maps. Links to other websites are provided for convenience; we are not responsible for their privacy practices.</p>',
      '<h2>Website enquiry form</h2><p>When you send the enquiry form, the details you enter (name, mobile number, optional email, the service, department and year, and your description) are emailed to our office mailbox so that we can respond. The website does not keep a copy on its server. If the form cannot be sent, you may choose to send the same details to us on WhatsApp, which is then subject to WhatsApp’s own terms. Please do not include passwords, OTPs or documents in the form.</p>'
      + '<h2>Cookies and analytics</h2><p>This website uses only what it needs to work, such as remembering your cookie choice in your browser. If we enable Google Analytics or Google Tag Manager, they load only after you click “Accept analytics”, and are used to understand which pages help visitors and how many enquiries the site produces. You can decline, and you can change your choice by clearing this site’s data in your browser. Links to other websites are provided for convenience; we are not responsible for their privacy practices.</p>');
}

const MORE_TOOLS = [
  ['Old vs new tax regime', 'Compare tax under both regimes with your deductions, rebate and cess.', '/tools/old-vs-new-tax-regime/', 'tools-old-vs-new-tax-regime'],
  ['Section 43B(h) payment checker', 'When an MSME supplier must be paid, and the year the expense is allowed.', '/msme/43bh-payment-rule/#checker', 'msme-43bh-payment-rule'],
  ['GST late fee and interest', 'Late fee for GSTR-3B, GSTR-1 and GSTR-9 with caps, and 18% interest.', '/tools/gst-late-fee-interest/', 'tools-gst-late-fee-interest'],
  ['GST appeal pre-deposit', 'Pre-deposit for a section 107 appeal and the GST Appellate Tribunal.', '/tools/gst-appeal-pre-deposit/', 'tools-gst-appeal-pre-deposit'],
];
const ARROW = '<svg class="ic" aria-hidden="true" focusable="false" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';

// Tools page: explicit input types and a Calculate button in each calculator form; hero artwork; picture cards for
// the detailed calculators; a heading for the quick calculators. Every step is idempotent (the build rewrites the file).
export function patchTools(html) {
  let s = html.replace(/<input id="([a-z]+-[a-z]+)" inputmode=/g, '<input id="$1" type="text" inputmode=');
  s = s.replace(/(<form class="tool" id="t-[a-z]+"[^>]*>[\s\S]*?)(<\/form>)/g, (m, body, end) => body.includes('tool-calc') ? m : `${body}<button class="btn btn-sm tool-calc" type="submit">Calculate</button>${end}`);
  if (!s.includes('tools-hero.svg')) {
    s = s.replace('<section class="page-hero">', '<section class="page-hero has-fig">')
      .replace(/(<section class="page-hero has-fig">[\s\S]*?<p class="lead">[\s\S]*?<\/p>)/, '$1<figure class="ph-fig ph-art"><img src="/assets/art/tools-hero.svg" width="1600" height="900" alt="Illustration of a calculator showing an estimated tax figure" decoding="async" fetchpriority="high"></figure>');
  }
  const more = `<section class="section section-tint" id="more-tools" aria-labelledby="more-tools-h"><div class="wrap"><div class="sec-head"><p class="eyebrow">Detailed calculators</p><h2 class="sec-h" id="more-tools-h">Work it out properly</h2><p class="sec-intro">Each one has its own page explaining the rules behind the numbers.</p></div><div class="tool-cards">${MORE_TOOLS.map(([t, d, u, art]) => `<a class="tool-card" href="${u}"><span class="tc-art"><img src="/assets/art/hero/${art}.svg" width="1200" height="800" alt="" loading="lazy" decoding="async"></span><span class="tc-body"><b>${t}</b><span>${d}</span><span class="tc-go">Open calculator ${ARROW}</span></span></a>`).join('')}</div></div></section>\n`;
  s = s.replace(/<section class="section section-tint" id="more-tools"[\s\S]*?<\/section>\n/, '');
  s = s.replace(/<!--qh-->[\s\S]*?<!--\/qh-->/, '');
  s = s.replace(/(<\/section>\n)(<section class="section"><div class="wrap tools">)/, `$1${more}$2`);
  s = s.replace('<section class="section"><div class="wrap tools">', '<section class="section"><!--qh--><div class="wrap"><div class="sec-head"><p class="eyebrow">Quick estimates</p><h2 class="sec-h">Quick calculators</h2><p class="sec-intro">Income tax, GST and loan EMI in seconds. Results are indicative; talk to us before acting on them.</p></div></div><!--/qh--><div class="wrap tools">');
  return s;
}
