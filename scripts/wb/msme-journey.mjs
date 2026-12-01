// "The MSME journey" band (Dec 2026): five stages linking the MSME pages, with the current page highlighted.
// Shown under the hero on /msme/ and every MSME sub-page (wired in scripts/build-pages.mjs).
const STAGES = [
  ['Register', 'Udyam certificate', '/msme/udyam-registration/', '<path d="M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h4"/>'],
  ['Finance', 'CGTMSE loan and subsidy', '/msme/loans-cgtmse/', '<path d="M4 20h16 M6 20v-7 M11 20V9 M16 20v-5 M4 9l8-5 8 5"/>'],
  ['Comply', 'MSME-1, Udyam updates, GeM', '/msme/compliance/', '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5 4.5-5"/>'],
  ['Get paid', '45-day rule, section 43B(h)', '/msme/43bh-payment-rule/', '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>'],
  ['Recover', 'Samadhaan and MSEFC', '/msme/delayed-payments-samadhaan/', '<path d="M4 12a8 8 0 1 0 2.3-5.6 M4 4v4h4 M12 8v4l3 2"/>'],
];

export function msmeJourney(path) {
  const items = STAGES.map(([t, d, u, ic], i) => {
    const cur = path === u;
    return `<li${cur ? ' class="is-current"' : ''}><a href="${u}"${cur ? ' aria-current="page"' : ''}><span class="mj-ic"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ic}</svg></span><span class="mj-n">0${i + 1}</span><b>${t}</b><span class="mj-d">${d}</span></a></li>`;
  }).join('');
  return `<section class="msme-journey" aria-labelledby="mj-h"><div class="wrap"><p class="mj-k" id="mj-h">The MSME journey${path === '/msme/' ? '' : ' · <a href="/msme/">All MSME support</a>'}</p><ol class="mj-list">${items}</ol></div></section>\n`;
}
