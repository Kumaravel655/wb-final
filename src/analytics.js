// Analytics with consent. Nothing loads unless an ID is set in /site-config.js AND the visitor accepts.
// Conversion events are always pushed to window.dataLayer; they only leave the browser once
// Google Tag Manager or GA4 has been loaded with consent.
const CFG = window.WB_CONFIG || {};
const KEY = 'wb-consent';
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

const store = { get() { try { return localStorage.getItem(KEY); } catch { return null; } }, set(v) { try { localStorage.setItem(KEY, v); } catch { /* storage blocked */ } } };

export function track(event, params = {}) { window.dataLayer.push({ event, ...params }); }

function load() {
  if (CFG.gtmId && /^GTM-[A-Z0-9]+$/.test(CFG.gtmId)) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtm.js?id=${CFG.gtmId}`; document.head.appendChild(s);
  } else if (CFG.ga4Id && /^G-[A-Z0-9]+$/.test(CFG.ga4Id)) {
    const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${CFG.ga4Id}`; document.head.appendChild(s);
    gtag('js', new Date()); gtag('config', CFG.ga4Id, { anonymize_ip: true });
  }
}

function banner() {
  const el = document.createElement('div');
  el.className = 'consent'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Cookie consent');
  el.innerHTML = '<p>We would like to use analytics cookies to understand which pages help visitors. No analytics run unless you agree. See our <a href="/privacy-policy/">privacy policy</a>.</p><div class="btn-row"><button class="btn btn-sm" type="button" data-c="granted">Accept analytics</button><button class="btn btn-sm btn-ghost" type="button" data-c="denied">Decline</button></div>';
  el.addEventListener('click', (e) => {
    const v = e.target.closest('[data-c]')?.dataset.c; if (!v) return;
    store.set(v); el.remove();
    gtag('consent', 'update', { analytics_storage: v, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    if (v === 'granted') load();
  });
  document.body.appendChild(el);
}

export function initAnalytics() {
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  // Conversion events: phone, WhatsApp, email and consultation clicks.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a) return;
    const href = a.getAttribute('href') || '';
    const kind = a.dataset.track || (href.startsWith('tel:') ? 'phone' : href.includes('wa.me') ? 'whatsapp' : href.startsWith('mailto:') ? 'email' : '');
    if (!kind) return;
    const map = { phone: 'click_to_call', whatsapp: 'click_whatsapp', email: 'click_email', cta: 'consultation_click', pathway: 'notice_pathway_click' };
    track(map[kind] || kind, { link_url: href, page_path: location.pathname, page_type: document.body.className.includes('page-generated') ? 'service' : 'page' });
  });
  if (!CFG.gtmId && !CFG.ga4Id) return;
  const c = store.get();
  if (c === 'granted') { gtag('consent', 'update', { analytics_storage: 'granted' }); load(); }
  else if (c !== 'denied') banner();
}
