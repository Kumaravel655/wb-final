// Shared building blocks for every page: contact details, navigation, header and footer.
// Edit here, then run `npm run pages` to apply to all pages.

export const SITE = 'https://thewealthbridge.in';
export const PHONE = '+918667753901';
export const PHONE_DISPLAY = '+91 86677 53901';
export const LANDLINE = '+914162241199';
export const LANDLINE_DISPLAY = '0416 224 1199';
export const EMAIL = 'infowealthbridge@gmail.com';
export const WA = 'https://wa.me/918667753901';
export const HOURS = 'Monday to Saturday, 9:30 am to 6:30 pm';

export const esc = (s) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const waLink = (topic) => `${WA}?text=${encodeURIComponent(`Hello Wealth Bridge, I need help with ${topic || ''}`.trim())}`;

export const ICON = {
  phone: '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M231.88,175.08A56.26,56.26,0,0,1,176,224C96.6,224,32,159.4,32,80A56.26,56.26,0,0,1,80.92,24.12a16,16,0,0,1,16.62,9.52l21.12,47.15,0,.12A16,16,0,0,1,117.39,96c-.18.27-.37.52-.57.77L96,121.45c7.49,15.22,23.41,31,38.83,38.51l24.34-20.71a8.12,8.12,0,0,1,.75-.56,16,16,0,0,1,15.17-1.4l.13.06,47.11,21.11A16,16,0,0,1,231.88,175.08Z"/></svg>',
  wa: '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M152.58,145.23l23,11.48A24,24,0,0,1,152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155ZM232,128A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-40,24a8,8,0,0,0-4.42-7.16l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88A40,40,0,0,0,192,152Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>',
  arrow: '<svg class="ic" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>',
};

// Main navigation: the order is fixed by the brief.
export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about/' },
  { label: 'MSME', href: '/msme/', id: 'msme', feature: ['msme', 'MSME', 'Registration, finance and getting paid on time.', 'Explore MSME support', '/msme/'], items: [
    ['Udyam Registration', '/msme/udyam-registration/', "Free registration, done right"],
    ['MSME Loans & CGTMSE', '/msme/loans-cgtmse/', "Collateral-free bank finance"],
    ['Delayed Payments & Samadhaan', '/msme/delayed-payments-samadhaan/', "Recover dues with interest"],
    ['Section 43B(h): 45-Day Rule', '/msme/43bh-payment-rule/', "Pay MSE suppliers on time"],
    ['MSME Compliance & MSME-1', '/msme/compliance/', "MSME-1, Udyam updates, GeM"],
    ['Government Subsidies', '/government-subsidies/', "Central and Tamil Nadu schemes"],
    ['All MSME services', '/msme/'],
  ] },
  { label: 'Income Tax', href: '/income-tax/', id: 'it', feature: ['income-tax-notice-reply', 'Received a notice?', 'Send it to us. We will tell you the deadline and the next step.', 'Income tax notice reply', '/income-tax-notice-reply/'], items: [
    ['Income Tax Return Filing', '/income-tax-return-filing/', "Salaried, business, firms and trusts"],
    ['Income Tax Notice Reply', '/income-tax-notice-reply/', "143(1)(a), 143(2), 148A and more"],
    ['Income Tax Appeals: CIT(A)', '/income-tax-appeals/', "First appeal in Form 35"],
    ['Income Tax Appellate Tribunal', '/income-tax-tribunal/', "Second appeal in Form 36"],
    ['High Court Appeals & Writs', '/income-tax-high-court-appeals/', "Support for your advocate"],
    ['TDS & TCS Compliance', '/tds-tcs-compliance/', "Returns, Form 16, TRACES"],
    ['All income tax services', '/income-tax/'],
  ] },
  { label: 'GST Services', href: '/gst-services/', id: 'gst', feature: ['gst-notice-reply', 'GST notice or mismatch?', 'ASMT-10, DRC-01A or a show cause notice: we prepare the reply.', 'GST notice reply', '/gst-notice-reply/'], items: [
    ['GST Return Filing & GSTR-9', '/gst-return-filing/', "GSTR-1, 3B, 9 and 9C"],
    ['GST Notice Reply', '/gst-notice-reply/', "ASMT-10, DRC-01A, show cause"],
    ['GST Appeals: Section 107', '/gst-appeals/', "First appeal in APL-01"],
    ['GST Appellate Tribunal', '/gst-tribunal-appeals/', "Second appeal in APL-05"],
    ['GST High Court Appeals & Writs', '/gst-high-court-appeals/', "Writs and appeals"],
    ['GST Consultant in Vellore', '/gst-consultant-vellore/', "Our Katpadi head office"],
    ['All GST services', '/gst-services/'],
  ] },
  { label: 'Tax Litigation', href: '/tax-litigation/', id: 'lit', feature: ['tax-litigation', 'From notice to Tribunal', 'One team keeps the record consistent at every stage.', 'Our litigation practice', '/tax-litigation/'], items: [
    ['Tax litigation overview', '/tax-litigation/', "How we handle a dispute"],
    ['Income tax litigation', '/tax-litigation/#income-tax', "From scrutiny to the Tribunal"],
    ['GST litigation', '/tax-litigation/#gst', "From adjudication to GSTAT"],
    ['Company law, PF & ESI notices', '/tax-litigation/#other-laws', "ROC, Section 7A and ESI matters"],
    ['Who does what: our role', '/tax-litigation/#roles', "Our role and your advocate's"],
  ] },
  { label: 'Business Consulting', href: '/business-consulting/', id: 'biz', feature: ['business-consulting', 'Planning to grow?', 'Project reports, subsidies and bank finance, prepared to be approved.', 'Business consulting', '/business-consulting/'], items: [
    ['Business Registration', '/business-registration/', "Company, LLP, firm, licences"],
    ['Trusts, Societies & Cooperatives', '/trusts-societies-cooperatives/', "Formation, 12AB and 80G"],
    ['Project Reports & CMA Data', '/project-report-dpr/', "Bank-ready reports and CMA data"],
    ['Accounting & Bookkeeping', '/accounting-bookkeeping/', "Books, payroll and MIS"],
    ['MSME Support', '/msme/', "From Udyam to recovery"],
    ['Government Subsidies', '/government-subsidies/', "Central and Tamil Nadu schemes"],
    ['PF & ESI Compliance', '/pf-esi-compliance/', "Monthly filings, inspections"],
  ] },
  { label: 'Corporate Compliance', href: '/corporate-compliance/', id: 'corp', feature: ['corporate-compliance', 'Annual ROC filings', 'AOC-4, MGT-7 and DIR-3 KYC, filed on time every year.', 'Corporate compliance', '/corporate-compliance/'], items: [
    ['Annual filings: AOC-4, MGT-7/7A', '/corporate-compliance/#annual', "Every company and LLP, every year"],
    ['DIR-3 KYC', '/corporate-compliance/#kyc', "Director KYC, on time"],
    ['DPT-3 & MSME-1', '/corporate-compliance/#returns', "Deposits and MSME dues"],
    ['Companies Act notices', '/companies-act-roc-compliance/', "Replies, hearings, compounding"],
  ] },
  { label: 'Insights', href: '/insights/' },
  { label: 'Contact Us', href: '/contact/' },
];

const sameSection = (path, href) => href !== '/' && path.startsWith(href.split('#')[0]);

export function brand({ footer = false } = {}) {
  const lazy = footer ? ' loading="lazy" decoding="async"' : '';
  return `<a class="brand" href="/">`
    + `<img class="brand-emblem" src="/assets/brand/emblem-96.webp" srcset="/assets/brand/emblem-96.webp 1x, /assets/brand/emblem-192.webp 2x" width="135" height="96" alt=""${lazy}>`
    + `<span class="brand-text"><span class="brand-name">WEALTH BRIDGE<sup>®</sup></span><span class="brand-sub">Tax &amp; Business Consultants</span></span></a>`;
}

export function header(path = '/') {
  const li = NAV.map((n) => {
    const cur = n.href === path || (n.items && sameSection(path, n.href)) ? ' aria-current="page"' : '';
    if (!n.items) return `<li><a href="${n.href}"${cur}>${esc(n.label)}</a></li>`;
    const links = n.items.map(([t, h, d]) => d ? `<li><a href="${h}"><b>${esc(t)}</b><span class="dd-desc">${esc(d)}</span></a></li>` : `<li class="drop-all"><a href="${h}">${esc(t)} ${ICON.arrow}</a></li>`).join('');
    const ft = n.feature ? `<a class="drop-feature" href="${n.feature[4]}"><img src="/assets/art/hero/${n.feature[0]}.svg" width="1200" height="800" alt="" loading="lazy" decoding="async"><span class="df-k">${esc(n.feature[1])}</span><span class="df-t">${esc(n.feature[2])}</span><span class="df-cta">${esc(n.feature[3])} ${ICON.arrow}</span></a>` : '';
    return `<li class="has-drop"><a class="drop-top" href="${n.href}"${cur}>${esc(n.label)}</a>`
      + `<button class="drop-btn" type="button" aria-expanded="false" aria-controls="dd-${n.id}"><span class="sr-only">${esc(n.label)} menu</span>${ICON.chev}</button>`
      + `<div class="drop drop-mega" id="dd-${n.id}"><div class="drop-inner"><ul class="drop-links">${links}</ul>${ft}</div></div></li>`;
  }).join('');
  return `<div class="topbar"><div class="wrap topbar-row">`
    + `<a class="topbar-alert" href="/tax-litigation/#enquiry">${ICON.alert}<span>Received an income tax or GST notice? <strong>Get professional help</strong></span></a>`
    + `<ul class="topbar-contact"><li><a href="tel:${PHONE}" data-track="phone">${ICON.phone}${PHONE_DISPLAY}</a></li>`
    + `<li><a href="${WA}" target="_blank" rel="noopener" data-track="whatsapp">${ICON.wa}WhatsApp</a></li>`
    + `<li><a href="mailto:${EMAIL}" data-track="email">${ICON.mail}${EMAIL}</a></li></ul></div></div>\n`
    + `<header class="site-head"><div class="scroll-progress" aria-hidden="true"></div>\n <div class="wrap head-row">\n  ${brand()}\n`
    + `  <a class="btn head-cta" href="/contact/#enquiry" data-track="cta">Book a Consultation</a>\n`
    + `  <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="burger" aria-hidden="true"></span><span class="toggle-label">Menu</span></button>\n </div>\n`
    + ` <nav id="site-nav" class="site-nav" aria-label="Main"><div class="wrap nav-wrap">\n  <ul class="nav-list">${li}</ul>\n`
    + `  <a class="btn nav-cta" href="/contact/#enquiry" data-track="cta">Book a Consultation</a>\n </div></nav>\n</header>`;
}

const FOOT_COLS = [
  ['Income Tax', [['Return filing', '/income-tax-return-filing/'], ['Notice reply', '/income-tax-notice-reply/'], ['First appeals', '/income-tax-appeals/'], ['Appellate Tribunal', '/income-tax-tribunal/'], ['High Court matters', '/income-tax-high-court-appeals/'], ['TDS & TCS', '/tds-tcs-compliance/']]],
  ['GST', [['GST services', '/gst-services/'], ['Return filing & GSTR-9', '/gst-return-filing/'], ['Notice reply', '/gst-notice-reply/'], ['Section 107 appeals', '/gst-appeals/'], ['GST Appellate Tribunal', '/gst-tribunal-appeals/'], ['High Court matters', '/gst-high-court-appeals/']]],
  ['Litigation & business', [['Tax litigation', '/tax-litigation/'], ['GST litigation', '/tax-litigation/#gst'], ['Business consulting', '/business-consulting/'], ['Corporate compliance', '/corporate-compliance/'], ['Project reports', '/project-report-dpr/'], ['Government subsidies', '/government-subsidies/']]],
  ['MSME & tools', [['MSME support', '/msme/'], ['Udyam registration', '/msme/udyam-registration/'], ['MSME loans & CGTMSE', '/msme/loans-cgtmse/'], ['Delayed payments', '/msme/delayed-payments-samadhaan/'], ['Section 43B(h)', '/msme/43bh-payment-rule/'], ['Old vs new regime calculator', '/tools/old-vs-new-tax-regime/'], ['GST late fee calculator', '/tools/gst-late-fee-interest/']]],
  ['Firm', [['About us', '/about/'], ['All services', '/services/'], ['Insights', '/insights/'], ['Compliance calendar', '/compliance-calendar/'], ['Tax calculators', '/tools/'], ['FAQ', '/faq/'], ['Contact', '/contact/'], ['Review us on Google', '/review/'], ['Vellore office', '/tax-consultant-vellore/'], ['Chennai office', '/tax-consultant-chennai/']]],
];

export const SOCIAL = [
  ['Google', 'https://www.google.com/maps/search/?api=1&query=Wealth%20Bridge%20Tax%20and%20Business%20Consultants%2C%208th%20East%20Main%20Road%2C%20Gandhinagar%2C%20Katpadi%2C%20Vellore%20632006'],
  ['Facebook', 'https://www.facebook.com/thewealthbridge'],
  ['X', 'https://twitter.com/thewealthbridg'],
  // Add when the profiles exist: ['LinkedIn', 'https://www.linkedin.com/company/...'], ['Instagram', 'https://www.instagram.com/...']
];

export function footer() {
  const cols = FOOT_COLS.map(([h, ls]) => `<div><h2 class="foot-h">${esc(h)}</h2><ul>${ls.map(([t, u]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul></div>`).join('');
  const SOC_IC = { Google: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.6" fill="currentColor"/></svg>', Facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.2V11H7v4h3v7h4v-7h3l1-4h-4V8.6c0-.4.2-.6.6-.6z" fill="currentColor"/></svg>', X: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>' };
  const social = SOCIAL.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="Wealth Bridge on ${n}">${SOC_IC[n] || ''}<span>${n}</span></a>`).join('');
  return `<footer class="site-foot">\n <div class="wrap foot-cta">\n  <svg class="foot-arch" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 118Q300 -40 600 118Q900 -40 1200 118" fill="none" stroke="currentColor" stroke-width="2"/></svg>\n  <div><p class="foot-cta-k">Notice, deadline or new project?</p><p class="foot-cta-h">Talk to a Wealth Bridge advisor today.</p></div>\n  <div class="foot-cta-btns"><a class="btn" href="tel:${PHONE}" data-track="phone">${ICON.phone}Call ${PHONE_DISPLAY.replace('+91 ', '')}</a><a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener" data-track="whatsapp">${ICON.wa}WhatsApp</a><a class="btn btn-ghost" href="/contact/#enquiry" data-track="cta">Send an enquiry</a></div>\n </div>\n <div class="wrap foot-grid">\n  <div class="foot-brand">\n   <div class="foot-logo">${brand({ footer: true })}</div>\n`
    + `   <p class="foot-about">Tax and business consulting since 2013. Offices in Vellore and Chennai, serving clients across Tamil Nadu and around the globe.</p>\n`
    + `   <address class="foot-addr"><strong>Head office</strong> Union Bank Upstairs, No. 23, 8th East Main Road, Gandhinagar, Katpadi, Vellore 632006<br><strong>Chennai</strong> No. 23/1, 1st Floor, Alagiri Nagar 5th Street, 100 Ft Road, Vadapalani, Chennai 600026</address>\n`
    + `   <p class="foot-contact"><a href="tel:${PHONE}" data-track="phone">${PHONE_DISPLAY}</a><a href="tel:${LANDLINE}" data-track="phone">${LANDLINE_DISPLAY}</a><a href="mailto:${EMAIL}" data-track="email">${EMAIL}</a></p>\n`
    + `   <p class="foot-hours">${HOURS}</p>\n   <nav class="foot-social" aria-label="Wealth Bridge online">${social}</nav>\n  </div>\n  ${cols}\n </div>\n`
    + ` <div class="wrap foot-bar">\n  <p>© 2026 Wealth Bridge Tax &amp; Business Consultants. Proprietor: Dineshbabu Sundaramoorthy. GSTIN 33ATFPD1293G1Z2. Information on this website is general and is not a substitute for advice on your facts.</p>\n`
    + `  <nav aria-label="Legal"><a href="/privacy-policy/">Privacy policy</a><a href="/terms/">Terms of use</a><a href="/disclosure/">Professional disclosure</a></nav>\n </div>\n <p class="foot-mark" aria-hidden="true">WEALTH BRIDGE</p>\n</footer>`;
}
