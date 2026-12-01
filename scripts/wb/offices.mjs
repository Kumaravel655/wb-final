// "Visit us" block (Dec 2026): contact channels, the Vellore–Chennai route and both office cards with a live
// open/closed badge (src/legacy/site.js fills every [data-open]). Used on Contact and on both office pages.
import { ICON, PHONE, PHONE_DISPLAY, LANDLINE, LANDLINE_DISPLAY, EMAIL, WA, esc } from './site.mjs';

export const OFFICES = {
  vellore: {
    role: 'Head office', city: 'Vellore', area: 'Gandhinagar, Katpadi',
    address: 'Union Bank Upstairs, No. 23, 8th East Main Road, Gandhinagar, Katpadi, Vellore 632006',
    landmark: 'Near Dhanabagiyam Kalyana Mandapam',
    phones: [[LANDLINE, LANDLINE_DISPLAY], [PHONE, PHONE_DISPLAY]],
    maps: 'https://www.google.com/maps/search/?api=1&query=Wealth%20Bridge%20Tax%20and%20Business%20Consultants%2C%208th%20East%20Main%20Road%2C%20Gandhinagar%2C%20Katpadi%2C%20Vellore%20632006',
    page: '/tax-consultant-vellore/',
  },
  chennai: {
    role: 'Chennai office', city: 'Chennai', area: 'Vadapalani',
    address: 'No. 23/1, 1st Floor, Alagiri Nagar 5th Street, 100 Feet Road, Vadapalani, Chennai 600026',
    landmark: 'On 100 Feet Road, Vadapalani',
    phones: [[PHONE, PHONE_DISPLAY]],
    maps: 'https://www.google.com/maps/search/?api=1&query=23/1%20Alagiri%20Nagar%205th%20Street%2C%20100%20Feet%20Road%2C%20Vadapalani%2C%20Chennai%20600026',
    page: '/tax-consultant-chennai/',
  },
};

const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.6" fill="currentColor"/></svg>';

const card = (k, current) => {
  const o = OFFICES[k];
  return `<article class="office-card${current ? ' is-current' : ''}">
   <p class="oc-role">${esc(o.role)}${current ? ' · <span>You are here</span>' : ''}</p>
   <h3 class="oc-city">${PIN}${esc(o.city)} <small>${esc(o.area)}</small></h3>
   <address>${esc(o.address)}<br><span class="oc-land">${esc(o.landmark)}</span></address>
   <p class="oc-hours"><span class="live-dot closed" aria-hidden="true"></span><span data-open>Monday to Saturday, 9:30 am to 6:30 pm</span></p>
   <p class="oc-phones">${o.phones.map(([t, d]) => `<a href="tel:${t}" data-track="phone">${ICON.phone}${esc(d)}</a>`).join('')}</p>
   <div class="oc-actions"><a class="btn" href="${esc(o.maps)}" target="_blank" rel="noopener" data-track="directions">Get directions</a>${current ? '' : `<a class="btn btn-ghost" href="${o.page}">Office page</a>`}</div>
  </article>`;
};

export function officesSection(focus = '') {
  const order = focus === 'chennai' ? ['chennai', 'vellore'] : ['vellore', 'chennai'];
  const route = `<svg class="oc-route" viewBox="0 -10 600 130" aria-hidden="true" focusable="false">
    <path class="oc-arc" d="M60 96 Q300 -30 540 96" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>
    <path d="M40 98H560" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/>
    <circle cx="60" cy="96" r="9" fill="#F2C46D"/><circle cx="540" cy="96" r="9" fill="#F2C46D"/>
    <circle r="6" fill="#fff"><animateMotion dur="6s" repeatCount="indefinite" path="M60 96 Q300 -30 540 96" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"/></circle>
    <text x="60" y="80" text-anchor="middle" font-size="24" font-weight="800" fill="currentColor">${OFFICES[order[0]].city}</text>
    <text x="540" y="80" text-anchor="middle" font-size="24" font-weight="800" fill="currentColor">${OFFICES[order[1]].city}</text>
    <text x="300" y="70" text-anchor="middle" font-size="20" font-weight="600" fill="currentColor" fill-opacity=".75">about 140 km · one team</text>
  </svg>`;
  return `<section class="section offices-sec" id="offices" aria-labelledby="offices-h2">
 <div class="wrap">
  <div class="sec-head center"><p class="eyebrow">Reach us</p><h2 class="sec-h" id="offices-h2">Two offices, one team</h2><p class="sec-intro">Walk in Monday to Saturday, 9:30 am to 6:30 pm, or call ahead and we will have your file ready. Clients elsewhere in India and abroad work with us by phone, WhatsApp and email.</p></div>
  <ul class="channels">
   <li><a href="tel:${PHONE}" data-track="phone">${ICON.phone}<b>Call</b><span>${esc(PHONE_DISPLAY)}</span></a></li>
   <li><a href="${WA}" target="_blank" rel="noopener" data-track="whatsapp">${ICON.wa}<b>WhatsApp</b><span>Message our team</span></a></li>
   <li><a href="tel:${LANDLINE}" data-track="phone">${ICON.phone}<b>Vellore landline</b><span>${esc(LANDLINE_DISPLAY)}</span></a></li>
   <li><a href="mailto:${EMAIL}" data-track="email">${ICON.mail}<b>Email</b><span>${esc(EMAIL)}</span></a></li>
  </ul>
  <div class="office-grid">${card(order[0], !!focus)}${route}${card(order[1], false)}</div>
 </div>
</section>`;
}
