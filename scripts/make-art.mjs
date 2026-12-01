// Original vector artwork for the site (Dec 2026): the home hero "bridge", the three service-group banners and the
// faint background patterns. Writes SVG files to public/assets/art/. Run: node scripts/make-art.mjs
// Colours follow the brand: navy #04275B, royal #035ACE, sky #8DBBFF, gold #F2C46D.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const OUT = join(process.cwd(), 'public/assets/art');
mkdirSync(OUT, { recursive: true });
const r = (n) => Math.round(n * 10) / 10;
const save = (name, svg) => { writeFileSync(join(OUT, name), svg.replace(/\n\s+/g, '\n').trim() + '\n'); console.log('art', name, svg.length); };
const FONT = `font-family="Jost, 'Noto Sans Tamil', 'Nirmala UI', Latha, 'Century Gothic', Arial, sans-serif"`;

// ------------------------------------------------------------------ shared pieces
const quad = (p0, p1, p2, t) => [(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]];
const yAt = (p0, p1, p2, x) => { let best = [1e9, 0]; for (let i = 0; i <= 400; i++) { const [px, py] = quad(p0, p1, p2, i / 400); const d = Math.abs(px - x); if (d < best[0]) best = [d, py]; } return best[1]; };
const chip = (x, y, w, label, sub, rot = 0, tone = 'light') => {
  const bg = tone === 'gold' ? '#F2C46D' : '#FFFFFF'; const ink = '#04275B';
  return `<g transform="translate(${x} ${y}) rotate(${rot})" class="chip">
    <rect width="${w}" height="${sub ? 58 : 40}" rx="12" fill="${bg}" fill-opacity="${tone === 'glass' ? 0.12 : 0.96}" ${tone === 'glass' ? 'stroke="#FFFFFF" stroke-opacity=".35"' : ''}/>
    <circle cx="22" cy="${sub ? 29 : 20}" r="9" fill="${tone === 'gold' ? '#04275B' : '#035ACE'}"/><path d="M17.5 ${sub ? 29 : 20}l3.2 3.2 6-6.4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="40" y="${sub ? 26 : 26}" ${FONT} font-size="15" font-weight="700" fill="${tone === 'glass' ? '#fff' : ink}">${label}</text>
    ${sub ? `<text x="40" y="45" ${FONT} font-size="12" font-weight="500" fill="${tone === 'glass' ? '#C3D2EC' : '#44536B'}">${sub}</text>` : ''}
  </g>`;
};

// ------------------------------------------------------------------ 1. Home hero: "the Wealth Bridge"
// Left bank: compliance (returns, notices). Right bank: growth (a rising city of bar-chart towers). The bridge between them
// uses arch pylons drawn from the logo emblem. A gold growth line climbs across the sky; traffic crosses the deck.
{
  const W = 800, H = 1000, DECK = 680, T = DECK - 310;
  const towers = [255, 545];
  const segs = [[[-20, T + 150], [120, DECK + 40], towers[0], T + 20], [[towers[0], T + 20], [400, DECK + 30], towers[1], T + 20], [[towers[1], T + 20], [680, DECK + 40], 820, T + 150]];
  const cables = segs.map(([p0, p1, x2, y2]) => `M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${x2} ${y2}`).join(' ');
  let hangers = '';
  for (const [p0, p1, x2, y2] of segs) for (let x = Math.max(0, p0[0] + 18); x < x2 - 10; x += 18) { const y = yAt(p0, p1, [x2, y2], x); if (y < DECK - 4) hangers += `M${r(x)} ${r(y)}V${DECK}`; }
  const pylon = (x) => `<g transform="translate(${x} 0)">
     <rect x="-60" y="${DECK + 16}" width="120" height="${H - DECK}" fill="#031F4A"/><path d="M-46 ${DECK + 16} L-46 ${T + 120} Q-46 ${T} 0 ${T} Q46 ${T} 46 ${T + 120} L46 ${DECK + 16}" fill="none" stroke="url(#pylon)" stroke-width="22" stroke-linejoin="round"/>
     <path d="M-24 ${DECK} V${T + 170} Q-24 ${T + 132} 0 ${T + 132} Q24 ${T + 132} 24 ${T + 170} V${DECK}" fill="#04275B" fill-opacity=".35"/>
     <rect x="-7" y="${T + 152}" width="14" height="${DECK - T - 152}" fill="#F2C46D"/>
     <circle cx="0" cy="${T}" r="6" fill="#F2C46D"><animate attributeName="opacity" values="1;.3;1" dur="2.4s" repeatCount="indefinite"/></circle>
   </g>`;
  // growth city on the right bank (bar-chart towers)
  const bars = [[600, 590, 34], [640, 540, 38], [684, 490, 40], [730, 420, 44], [778, 370, 40]];
  const city = bars.map(([x, top, w], i) => {
    let win = ''; for (let y = top + 16; y < DECK - 12; y += 22) for (let c = 0; c < 2; c++) win += `<rect x="${x + 8 + c * (w / 2 - 4)}" y="${y}" width="${w / 2 - 12}" height="9" rx="1.5" fill="#FFFFFF" fill-opacity="${((x + y + c) % 3) ? .16 : .55}"/>`;
    return `<rect x="${x}" y="${top}" width="${w}" height="${DECK - top}" rx="4" fill="url(#tower)"/><rect x="${x}" y="${top}" width="${w}" height="5" rx="2" fill="#F2C46D" fill-opacity="${.5 + i * .1}"/>${win}`;
  }).join('');
  // compliance bank on the left: a stack of returns and a ledger
  const docs = `<g transform="translate(18 ${DECK - 150})">
     <rect x="0" y="40" width="150" height="110" rx="6" fill="#0A3B86"/>
     <g transform="rotate(-8 80 60)"><rect x="18" y="0" width="118" height="150" rx="8" fill="#FFFFFF" fill-opacity=".14" stroke="#FFFFFF" stroke-opacity=".35"/></g>
     <g transform="rotate(4 80 60)"><rect x="26" y="-6" width="118" height="150" rx="8" fill="#F5F8FF"/>
       <rect x="40" y="10" width="54" height="9" rx="3" fill="#035ACE"/><rect x="40" y="28" width="88" height="5" rx="2" fill="#B9C8E0"/><rect x="40" y="40" width="74" height="5" rx="2" fill="#B9C8E0"/>
       <rect x="40" y="56" width="88" height="40" rx="4" fill="#EEF3FB"/><path d="M48 86 L64 74 L80 80 L100 64 L120 68" fill="none" stroke="#035ACE" stroke-width="3" stroke-linecap="round"/>
       <circle cx="112" cy="118" r="15" fill="#12B76A"/><path d="M105 118l5 5 9-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
   </g>`;
  // the growth line
  const growth = 'M150 520 C 260 520 340 480 420 450 S 600 330 760 190';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">
  <title id="t">The Wealth Bridge</title><desc id="d">A bridge spans from a bank of tax returns and ledgers to a rising city of bar-chart towers, under a gold growth line: compliance carried across to growth.</desc>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#04275B"/><stop offset=".55" stop-color="#0A3B86"/><stop offset="1" stop-color="#035ACE"/></linearGradient>
    <radialGradient id="sun" cx=".78" cy=".2" r=".5"><stop offset="0" stop-color="#F2C46D" stop-opacity=".55"/><stop offset=".35" stop-color="#F2C46D" stop-opacity=".12"/><stop offset="1" stop-color="#F2C46D" stop-opacity="0"/></radialGradient>
    <linearGradient id="pylon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8DBBFF"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
    <linearGradient id="tower" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B82F6"/><stop offset="1" stop-color="#0A3B86"/></linearGradient>
    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#062F6E"/><stop offset="1" stop-color="#04275B"/></linearGradient>
    <linearGradient id="gold" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#F2C46D" stop-opacity=".2"/><stop offset=".5" stop-color="#F2C46D"/><stop offset="1" stop-color="#FFE3A3"/></linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#FFFFFF" stroke-opacity=".06"/></pattern>
    <style>
      .draw{stroke-dasharray:1;stroke-dashoffset:1;animation:draw 2.6s .4s cubic-bezier(.16,1,.3,1) forwards}
      .chip{animation:bob 6s ease-in-out infinite alternate}
      .chip:nth-of-type(2n){animation-duration:7.5s;animation-delay:-2s}
      @keyframes draw{to{stroke-dashoffset:0}}
      @keyframes bob{to{translate:0 -8px}}
      @media (prefers-reduced-motion:reduce){.draw{animation:none;stroke-dashoffset:0}.chip{animation:none}}
    </style>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#sun)"/>
  <g fill="none" stroke="#FFFFFF" stroke-opacity=".08">${[1, 2, 3, 4].map((i) => `<circle cx="625" cy="200" r="${i * 70}"/>`).join('')}</g>
  <text x="40" y="96" ${FONT} font-size="15" font-weight="600" letter-spacing="5" fill="#C3D2EC">TAX · COMPLIANCE · GROWTH</text>
  <text x="40" y="150" ${FONT} font-size="44" font-weight="800" fill="#FFFFFF">From filing</text>
  <text x="40" y="200" ${FONT} font-size="44" font-weight="800" fill="#F2C46D">to growing.</text>
  ${city}
  <rect x="0" y="${DECK + 40}" width="${W}" height="${H - DECK - 40}" fill="url(#water)"/>
  <g stroke="#8DBBFF" stroke-opacity=".18" stroke-width="2" stroke-linecap="round">${Array.from({ length: 9 }, (_, i) => `<path d="M${(i * 97) % 700} ${DECK + 80 + i * 26}h${60 + (i % 3) * 30}"/>`).join('')}</g>
  <g opacity=".1" transform="translate(0 ${DECK + 40}) scale(1 -.45) translate(0 ${-DECK})"><path d="${cables}" fill="none" stroke="#8DBBFF" stroke-width="4"/>${bars.map(([x, top, w]) => `<rect x="${x}" y="${top}" width="${w}" height="${DECK - top}" fill="#8DBBFF"/>`).join("")}</g>
  ${docs}
  <path d="${hangers}" stroke="#C3D2EC" stroke-opacity=".55" stroke-width="1.6"/>
  <path d="${cables}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
  ${towers.map(pylon).join('')}
  <rect x="0" y="${DECK}" width="${W}" height="16" fill="#F5F8FF"/>
  <rect x="0" y="${DECK + 16}" width="${W}" height="24" fill="#0A2F6B"/>
  <path d="M0 ${DECK + 8}H${W}" stroke="#04275B" stroke-width="1.5" stroke-dasharray="14 12" stroke-opacity=".5"/>
  <g>
    <rect y="${DECK - 9}" width="26" height="11" rx="4" fill="#F2C46D"><animate attributeName="x" from="-40" to="${W + 10}" dur="7s" repeatCount="indefinite"/></rect>
    <rect y="${DECK - 9}" width="20" height="11" rx="4" fill="#FFFFFF"><animate attributeName="x" from="-40" to="${W + 10}" dur="7s" begin="-3.2s" repeatCount="indefinite"/></rect>
    <rect y="${DECK - 9}" width="22" height="11" rx="4" fill="#8DBBFF"><animate attributeName="x" from="${W + 10}" to="-40" dur="9s" begin="-1s" repeatCount="indefinite"/></rect>
  </g>
  <path class="draw" pathLength="1" d="${growth}" fill="none" stroke="url(#gold)" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(760 190)"><circle r="20" fill="#F2C46D"/><text y="7" text-anchor="middle" ${FONT} font-size="22" font-weight="800" fill="#04275B">₹</text></g>
  ${chip(40, 250, 186, 'ITR filed', 'Matched with AIS', -3)}
  ${chip(300, 236, 178, 'GST notice', 'Reply on record', 2, 'glass')}
  ${chip(36, 340, 168, 'TDS returns', 'Quarterly, on time', 2, 'glass')}
  ${chip(250, 334, 150, 'Udyam · MSME', '', -2, 'gold')}
  <text x="20" y="${DECK + 74}" ${FONT} font-size="13" font-weight="700" letter-spacing="4" fill="#C3D2EC">COMPLIANCE</text>
  <text x="${W - 20}" y="${DECK + 74}" text-anchor="end" ${FONT} font-size="13" font-weight="700" letter-spacing="4" fill="#F2C46D">GROWTH</text>
</svg>`;
  save('hero-bridge.svg', svg);
}

// ------------------------------------------------------------------ 2. Service-group banners (1100 x 738)
const banner = (name, title, a, b, accent, body) => save(name, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 738" role="img" aria-label="${title}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <radialGradient id="glow" cx=".8" cy=".15" r=".6"><stop offset="0" stop-color="${accent}" stop-opacity=".45"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" fill-opacity=".09"/></pattern>
  </defs>
  <rect width="1100" height="738" fill="url(#bg)"/><rect width="1100" height="738" fill="url(#dots)"/><rect width="1100" height="738" fill="url(#glow)"/>
  ${body}
</svg>`);

// 2a. Returns & compliance: a filed return with its seal, a due-date calendar and a ledger
banner('svc-returns.svg', 'Returns and compliance: a filed return, a due-date calendar and a ledger', '#04275B', '#035ACE', '#8DBBFF', `
  <g transform="translate(140 120) rotate(-6)"><rect width="330" height="430" rx="18" fill="#FFFFFF" fill-opacity=".12" stroke="#fff" stroke-opacity=".3"/></g>
  <g transform="translate(170 100)">
    <rect width="330" height="430" rx="18" fill="#F5F8FF"/>
    <rect x="30" y="34" width="130" height="18" rx="5" fill="#035ACE"/><text x="30" y="92" ${FONT} font-size="26" font-weight="800" fill="#04275B">ITR · GSTR-3B</text>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="30" y="${120 + i * 34}" width="${250 - (i % 2) * 60}" height="10" rx="4" fill="#C8D9F3"/><rect x="${250 + 30 - 46}" y="${116 + i * 34}" width="46" height="16" rx="4" fill="#EEF3FB"/>`).join('')}
    <circle cx="250" cy="355" r="48" fill="#12B76A"/><path d="M228 355l15 15 29-31" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="30" y="370" ${FONT} font-size="18" font-weight="700" fill="#44536B">Filed &amp; verified</text>
  </g>
  <g transform="translate(600 120)">
    <rect width="380" height="300" rx="18" fill="#FFFFFF" fill-opacity=".1" stroke="#fff" stroke-opacity=".3"/>
    <rect width="380" height="56" rx="18" fill="#FFFFFF" fill-opacity=".14"/><text x="24" y="37" ${FONT} font-size="20" font-weight="700" fill="#fff">Due dates</text>
    ${Array.from({ length: 28 }, (_, i) => { const x = 24 + (i % 7) * 49, y = 76 + Math.floor(i / 7) * 52; const hot = [6, 10, 19, 23].includes(i + 1); return `<rect x="${x}" y="${y}" width="40" height="40" rx="9" fill="${hot ? '#F2C46D' : '#FFFFFF'}" fill-opacity="${hot ? 1 : .1}"/><text x="${x + 20}" y="${y + 26}" text-anchor="middle" ${FONT} font-size="15" font-weight="700" fill="${hot ? '#04275B' : '#C3D2EC'}">${i + 1}</text>`; }).join('')}
  </g>
  <g transform="translate(600 460)" fill="none" stroke="#8DBBFF" stroke-opacity=".5" stroke-width="2">
    ${[0, 1, 2, 3].map((i) => `<path d="M0 ${i * 34}H380"/>`).join('')}<path d="M120 0V102M250 0V102"/>
  </g>`);

// 2b. Notices, hearings & appeals: the ladder of forums under the scales
banner('svc-notices.svg', 'Notices, hearings and appeals: the steps from a notice to the High Court, under the scales of justice', '#04275B', '#1B3B78', '#F2C46D', `
  ${[['Notice', 'Reply on record'], ['First appeal', 'CIT(A) · Appellate Authority'], ['Tribunal', 'ITAT · GSTAT'], ['High Court', 'With your advocate']].map(([t, s], i) => {
    const x = 120 + i * 220, h = 150 + i * 80, y = 640 - h;
    return `<rect x="${x}" y="${y}" width="190" height="${h}" rx="10" fill="#FFFFFF" fill-opacity="${.08 + i * .05}" stroke="#fff" stroke-opacity=".28"/>
      <rect x="${x}" y="${y}" width="190" height="8" rx="4" fill="#F2C46D" fill-opacity="${.45 + i * .18}"/>
      <text x="${x + 18}" y="${y + 46}" ${FONT} font-size="15" font-weight="700" letter-spacing="2" fill="#F2C46D">0${i + 1}</text>
      <text x="${x + 18}" y="${y + 80}" ${FONT} font-size="26" font-weight="800" fill="#fff">${t}</text>
      <text x="${x + 18}" y="${y + 108}" ${FONT} font-size="14" font-weight="500" fill="#C3D2EC">${s}</text>`;
  }).join('')}
  <path d="M60 640H1040" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>
  <g transform="translate(870 150)" fill="none" stroke="#F2C46D" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M0 -60V120M-50 120H50M-110 -30H110"/><circle cy="-70" r="10" fill="#F2C46D"/>
    <path d="M-110 -30L-145 50H-75Z M110 -30L75 50H145Z"/><path d="M-150 50A40 22 0 0 0 -70 50M70 50A40 22 0 0 0 150 50" fill="#F2C46D" fill-opacity=".25"/>
  </g>
  <g transform="translate(150 110) rotate(-5)"><rect width="250" height="150" rx="12" fill="#F5F8FF"/><rect x="22" y="24" width="90" height="12" rx="4" fill="#B42318"/><text x="22" y="70" ${FONT} font-size="22" font-weight="800" fill="#04275B">Show cause notice</text>
    ${[0, 1, 2].map((i) => `<rect x="22" y="${88 + i * 16}" width="${190 - i * 40}" height="7" rx="3" fill="#C8D9F3"/>`).join('')}<circle cx="212" cy="118" r="20" fill="none" stroke="#035ACE" stroke-width="3" stroke-dasharray="4 4"/></g>`);

// 2c. Finance & growth: coins, a sapling and rising bars toward a bank
banner('svc-growth.svg', 'Finance and growth: a sapling grows from a stack of coins beside rising bars and a bank', '#04275B', '#0A6C9E', '#7EE0B5', `
  ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${520 + i * 82}" y="${560 - 50 - i * 62}" width="58" height="${50 + i * 62}" rx="8" fill="#FFFFFF" fill-opacity="${.12 + i * .06}"/>`).join('')}
  <path d="M500 520 C 640 500 720 380 800 330 S 960 200 1020 140" fill="none" stroke="#F2C46D" stroke-width="7" stroke-linecap="round"/><path d="M990 128l34 8-10 33" fill="none" stroke="#F2C46D" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(340 560)">
    ${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="${-i * 22}" rx="90" ry="22" fill="#F2C46D"/><ellipse cx="0" cy="${-i * 22 - 5}" rx="90" ry="22" fill="#FFE3A3"/>`).join('')}
    <text x="0" y="-84" text-anchor="middle" ${FONT} font-size="26" font-weight="800" fill="#8A6A2A">₹</text>
    <path d="M0 -110 C 0 -170 6 -220 0 -300" fill="none" stroke="#7EE0B5" stroke-width="8" stroke-linecap="round"/>
    <path d="M0 -190 C -70 -200 -110 -250 -100 -300 C -40 -300 0 -250 0 -190Z" fill="#7EE0B5"/>
    <path d="M2 -240 C 60 -250 100 -300 96 -350 C 40 -350 2 -300 2 -240Z" fill="#43C59A"/>
  </g>
  <g transform="translate(60 110)" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"><path d="M0 60L80 20 160 60Z"/><path d="M14 70V150M54 70V150M106 70V150M146 70V150M0 160H160"/></g>
  <text x="60" y="80" ${FONT} font-size="15" font-weight="700" letter-spacing="3" fill="#C3D2EC">SUBSIDY · DPR · MSME</text>`);

// ------------------------------------------------------------------ 3. Background patterns (tiles; very faint by design)
const tile = (name, ink, op, motifs) => save(name, `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 360 360"><g fill="none" stroke="${ink}" stroke-opacity="${op}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${motifs}</g></svg>`);
const MOTIFS = {
  ledger: '<path d="M20 30h70M20 42h70M20 54h70M20 66h70M42 24v48M68 24v48"/>',
  chart: '<path d="M200 70V40M214 70V30M228 70V46M242 70V18M196 72h52"/>',
  rupee: '<path d="M296 116h26M296 126h26M300 116c18 0 18 22 0 22h-4l22 24"/>',
  pct: '<path d="M60 200l30-36"/><circle cx="62" cy="168" r="5"/><circle cx="88" cy="196" r="5"/>',
  arrow: '<path d="M160 230c30-6 50-26 62-54M210 172l12 4 3 12"/>',
  doc: '<path d="M270 230h34l12 12v46h-46zM304 230v12h12M278 256h28M278 266h28M278 276h18"/>',
  calc: '<rect x="30" y="270" width="40" height="54" rx="5"/><path d="M38 280h24M38 294h4M50 294h4M62 294h0M38 306h4M50 306h4M38 316h4M50 316h4"/>',
  arch: '<path d="M140 330v-26c0-16 12-28 26-28s26 12 26 28v26M128 330h76"/>',
  check: '<circle cx="150" cy="110" r="14"/><path d="M143 110l5 5 9-10"/>',
  coin: '<ellipse cx="250" cy="320" rx="18" ry="6"/><ellipse cx="250" cy="312" rx="18" ry="6"/><ellipse cx="250" cy="304" rx="18" ry="6"/>',
  mag: '<circle cx="110" cy="40" r="12"/><path d="M119 49l10 10"/>',
};
const all = Object.values(MOTIFS).join('');
tile('pat-mist.svg', '#0B4FB3', 0.09, all);
tile('pat-white.svg', '#0B4FB3', 0.06, all);
tile('pat-navy.svg', '#FFFFFF', 0.07, all);

// ------------------------------------------------------------------ 4. Page-hero artwork, one per page (content/hero-art.mjs)
import { HERO_ART, artSlug } from '../content/hero-art.mjs';
{
  const FAM = {
    it: ['#04275B', '#035ACE', '#8DBBFF', 'rupee'], gst: ['#04275B', '#0E6BA8', '#7FD3FF', 'pct'], lit: ['#04275B', '#1B3B78', '#F2C46D', 'scales'],
    biz: ['#04275B', '#0A6C9E', '#7EE0B5', 'growth'], corp: ['#04275B', '#3A3F94', '#C9C4FF', 'building'], msme: ['#04275B', '#0F7A6A', '#7EE0B5', 'factory'],
    acc: ['#04275B', '#0B5F75', '#8DE3E0', 'ledger'],
  };
  const GLYPH = {
    rupee: '<path d="M-90 -120h180M-90 -60h180M-60 -120c120 0 120 120 0 120h-30l150 160"/>',
    pct: '<path d="M-110 150L110 -150"/><circle cx="-90" cy="-110" r="45"/><circle cx="90" cy="110" r="45"/>',
    scales: '<path d="M0 -160V150M-80 150H80M-150 -100H150M-150 -100l-50 110h100zM150 -100l-50 110h100z"/>',
    growth: '<path d="M-160 150H160M-130 150V60M-60 150V10M10 150V-40M80 150V-100M-150 20L-40 -60 30 -30 150 -150M110 -150h40v40"/>',
    building: '<path d="M-120 160V-120L0 -170 120 -120V160M-80 -60h40M40 -60h40M-80 10h40M40 10h40M-30 160V90h60v70"/>',
    factory: '<path d="M-160 160V20l80 50V20l80 50V20l80 50V-160h60v320zM-120 110h30M-40 110h30M40 110h30"/>',
    ledger: '<rect x="-120" y="-160" width="240" height="320" rx="20"/><path d="M-70 -100h140M-70 -40h140M-70 20h140M-70 80h80M-10 -160v320"/>',
  };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  mkdirSync(join(OUT, 'hero'), { recursive: true });
  for (const [path, a] of Object.entries(HERO_ART)) {
    const [c1, c2, acc, g] = FAM[a.fam];
    const size = a.code.length > 11 ? 38 : a.code.length > 8 ? 46 : 54;
    const steps = a.steps.map((s, i) => `<g transform="translate(0 ${i * 78})"><circle cx="26" cy="26" r="20" fill="${i === a.steps.length - 1 ? acc : '#FFFFFF'}" fill-opacity="${i === a.steps.length - 1 ? 1 : .14}" stroke="#fff" stroke-opacity=".5"/><text x="26" y="33" text-anchor="middle" ${FONT} font-size="18" font-weight="800" fill="${i === a.steps.length - 1 ? '#04275B' : '#fff'}">${i + 1}</text><text x="66" y="33" ${FONT} font-size="${/[^\x00-\x7F]/.test(s) ? 18 : 21}" font-weight="600" fill="#fff">${esc(s)}</text></g>`).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="${esc(a.code)}: ${esc(a.steps.join(', '))}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
    <radialGradient id="glow" cx=".85" cy=".1" r=".7"><stop offset="0" stop-color="${acc}" stop-opacity=".45"/><stop offset="1" stop-color="${acc}" stop-opacity="0"/></radialGradient>
    <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" fill-opacity=".09"/></pattern>
    <style>.rise{animation:rise .9s cubic-bezier(.16,1,.3,1) both}.r2{animation-delay:.15s}.r3{animation-delay:.3s}@keyframes rise{from{opacity:0;translate:0 24px}}@media (prefers-reduced-motion:reduce){.rise{animation:none}}</style>
  </defs>
  <rect width="1200" height="800" fill="url(#bg)"/><rect width="1200" height="800" fill="url(#dots)"/><rect width="1200" height="800" fill="url(#glow)"/>
  <g transform="translate(1010 560)" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="18" stroke-linecap="round" stroke-linejoin="round">${GLYPH[g]}</g>
  <g transform="translate(96 150) rotate(-6)"><rect width="440" height="520" rx="24" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".3"/></g>
  <g class="rise" transform="translate(120 130)">
    <rect width="440" height="520" rx="24" fill="#F5F8FF"/>
    <rect x="36" y="40" width="120" height="14" rx="7" fill="${c2}"/><rect x="166" y="40" width="44" height="14" rx="7" fill="${acc}"/>
    <text x="36" y="${120 + (54 - size) / 2}" ${FONT} font-size="${size}" font-weight="800" fill="#04275B">${esc(a.code)}</text>
    <text x="36" y="160" ${FONT} font-size="${/[^\x00-\x7F·]/.test(a.sub) ? 17 : 20}" font-weight="600" fill="#44536B">${esc(a.sub)}</text>
    ${[0, 1, 2].map((i) => `<rect x="36" y="${196 + i * 24}" width="${360 - i * 70}" height="9" rx="4" fill="#C8D9F3"/>`).join('')}
    <rect x="36" y="280" width="368" height="130" rx="14" fill="#EEF3FB"/>
    <path d="M60 380 L120 350 L170 362 L230 320 L290 330 L380 296" fill="none" stroke="${c2}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    ${[60, 120, 170, 230, 290, 380].map((x, i) => `<circle cx="${x}" cy="${[380, 350, 362, 320, 330, 296][i]}" r="6" fill="#fff" stroke="${c2}" stroke-width="3"/>`).join('')}
    <circle cx="350" cy="462" r="34" fill="#12B76A"/><path d="M334 462l11 11 21-23" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="36" y="446" width="170" height="10" rx="5" fill="#C8D9F3"/><rect x="36" y="468" width="120" height="10" rx="5" fill="#C8D9F3"/>
  </g>
  <g class="rise r2" transform="translate(630 120)">
    <rect width="490" height="420" rx="24" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".28"/>
    <text x="34" y="58" ${FONT} font-size="${a.how ? 18 : 15}" font-weight="700" letter-spacing="${a.how ? 0 : 4}" fill="${acc}">${esc(a.how || 'HOW IT RUNS')}</text>
    <path d="M60 128V${110 + (a.steps.length - 1) * 78}" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="5 6"/>
    <g transform="translate(34 92)">${steps}</g>
  </g>
  <g class="rise r3" transform="translate(630 580)">
    <rect width="${Math.max(300, a.chip.length * (/[^\x00-\x7F]/.test(a.chip) ? 15 : 12) + 90)}" height="66" rx="33" fill="#fff"/>
    <circle cx="34" cy="33" r="13" fill="${acc}" stroke="#04275B" stroke-opacity=".2"/>
    <text x="60" y="41" ${FONT} font-size="${/[^\x00-\x7F]/.test(a.chip) ? 18 : 21}" font-weight="700" fill="#04275B">${esc(a.chip)}</text>
  </g>
</svg>`;
    save(`hero/${artSlug(path)}.svg`, svg);
  }
}

// ------------------------------------------------------------------ 5. Home "Why clients choose us": a checked ledger under a magnifier
banner('why-review.svg', 'A ledger being checked line by line under a magnifying glass, with every entry ticked', '#04275B', '#035ACE', '#F2C46D', `
  <g transform="translate(150 110)">
    <rect width="520" height="520" rx="22" fill="#F5F8FF"/>
    <rect x="36" y="36" width="160" height="16" rx="8" fill="#035ACE"/><text x="36" y="100" ${FONT} font-size="30" font-weight="800" fill="#04275B">Reconciliation</text>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<g transform="translate(36 ${140 + i * 58})"><rect width="448" height="44" rx="10" fill="${i % 2 ? '#FFFFFF' : '#EEF3FB'}"/><rect x="16" y="17" width="${150 + (i * 37) % 90}" height="10" rx="5" fill="#B9C8E0"/><rect x="300" y="17" width="70" height="10" rx="5" fill="#B9C8E0"/><circle cx="420" cy="22" r="13" fill="#12B76A"/><path d="M413 22l5 5 9-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}
  </g>
  <g transform="translate(640 300)">
    <circle r="150" fill="#FFFFFF" fill-opacity=".14" stroke="#F2C46D" stroke-width="18"/>
    <path d="M106 106L230 230" stroke="#F2C46D" stroke-width="34" stroke-linecap="round"/>
    <text x="0" y="-10" text-anchor="middle" ${FONT} font-size="64" font-weight="800" fill="#fff">100%</text>
    <text x="0" y="36" text-anchor="middle" ${FONT} font-size="20" font-weight="600" letter-spacing="3" fill="#F2C46D">CHECKED</text>
  </g>
  <g transform="translate(830 110)"><rect width="220" height="60" rx="30" fill="#fff"/><circle cx="32" cy="30" r="12" fill="#F2C46D"/><text x="56" y="38" ${FONT} font-size="20" font-weight="700" fill="#04275B">Verified before filing</text></g>`);

// ------------------------------------------------------------------ 6. Wide service-group banners (1600 x 440) for the home page
const wide = (name, title, a, b, accent, body) => save(name, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 440" role="img" aria-label="${title}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <radialGradient id="glow" cx=".82" cy=".1" r=".55"><stop offset="0" stop-color="${accent}" stop-opacity=".4"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" fill-opacity=".09"/></pattern>
  </defs>
  <rect width="1600" height="440" fill="url(#bg)"/><rect width="1600" height="440" fill="url(#dots)"/><rect width="1600" height="440" fill="url(#glow)"/>
  ${body}
</svg>`);
const docCard = (x, y, label, sub, rot) => `<g transform="translate(${x} ${y}) rotate(${rot} 120 150)">
  <rect width="240" height="300" rx="18" fill="#F5F8FF"/><rect x="24" y="26" width="80" height="12" rx="6" fill="#035ACE"/>
  <text x="24" y="86" ${FONT} font-size="30" font-weight="800" fill="#04275B">${label}</text><text x="24" y="114" ${FONT} font-size="15" font-weight="600" fill="#44536B">${sub}</text>
  ${[0, 1, 2, 3].map((i) => `<rect x="24" y="${140 + i * 24}" width="${190 - (i % 2) * 50}" height="8" rx="4" fill="#C8D9F3"/>`).join('')}
  <circle cx="190" cy="250" r="26" fill="#12B76A"/><path d="M178 250l8 8 16-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
wide('svc-returns-wide.svg', 'Returns and compliance: an income tax return, a GST return and a TDS return, each filed and ticked', '#04275B', '#035ACE', '#8DBBFF', `
  <g fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="2">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M40 ${60 + i * 44}H480"/>`).join('')}<path d="M180 40V300M330 40V300"/></g>
  ${docCard(640, 70, 'ITR', 'Income tax return', -5)}${docCard(930, 50, 'GSTR-3B', 'Monthly GST return', 2)}${docCard(1220, 70, '26Q', 'Quarterly TDS return', 5)}`);
wide('svc-notices-wide.svg', 'Notices, hearings and appeals: four rising steps from notice to High Court under the scales of justice', '#04275B', '#1B3B78', '#F2C46D', `
  ${[['Notice', 'Reply on record'], ['First appeal', 'CIT(A) · AA'], ['Tribunal', 'ITAT · GSTAT'], ['High Court', 'With your advocate']].map(([t, s], i) => {
    const x = 560 + i * 215, h = 110 + i * 60, y = 400 - h;
    return `<rect x="${x}" y="${y}" width="195" height="${h}" rx="10" fill="#FFFFFF" fill-opacity="${.08 + i * .05}" stroke="#fff" stroke-opacity=".28"/><rect x="${x}" y="${y}" width="195" height="7" rx="3.5" fill="#F2C46D" fill-opacity="${.45 + i * .18}"/>
      <text x="${x + 18}" y="${y + 40}" ${FONT} font-size="14" font-weight="700" letter-spacing="2" fill="#F2C46D">0${i + 1}</text><text x="${x + 18}" y="${y + 72}" ${FONT} font-size="24" font-weight="800" fill="#fff">${t}</text><text x="${x + 18}" y="${y + 98}" ${FONT} font-size="14" fill="#C3D2EC">${s}</text>`;
  }).join('')}
  <path d="M520 400H1460" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>
  <g transform="translate(1530 130) scale(.62)" fill="none" stroke="#F2C46D" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M0 -60V150M-50 150H50M-110 -30H110M-110 -30L-145 50H-75ZM110 -30L75 50H145Z"/><circle cy="-70" r="10" fill="#F2C46D"/></g>`);
wide('svc-growth-wide.svg', 'Finance and growth: a sapling grows from a stack of coins beside rising bars and a growth line', '#04275B', '#0A6C9E', '#7EE0B5', `
  ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${960 + i * 90}" y="${400 - 60 - i * 50}" width="62" height="${60 + i * 50}" rx="8" fill="#FFFFFF" fill-opacity="${.12 + i * .06}"/>`).join('')}
  <path d="M900 330 C 1040 320 1140 230 1240 190 S 1440 90 1540 50" fill="none" stroke="#F2C46D" stroke-width="7" stroke-linecap="round"/>
  <g transform="translate(720 400) scale(.8)">
    ${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="${-i * 22}" rx="90" ry="22" fill="#F2C46D"/><ellipse cx="0" cy="${-i * 22 - 5}" rx="90" ry="22" fill="#FFE3A3"/>`).join('')}
    <path d="M0 -110 C 0 -170 6 -220 0 -300" fill="none" stroke="#7EE0B5" stroke-width="8" stroke-linecap="round"/>
    <path d="M0 -190 C -70 -200 -110 -250 -100 -300 C -40 -300 0 -250 0 -190Z" fill="#7EE0B5"/><path d="M2 -240 C 60 -250 100 -300 96 -350 C 40 -350 2 -300 2 -240Z" fill="#43C59A"/>
  </g>`);

// ------------------------------------------------------------------ 7. Home "Why" artwork, portrait (800 x 1000)
save('why-review-tall.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" role="img" aria-label="A reconciliation sheet with every line ticked under a magnifying glass">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#04275B"/><stop offset="1" stop-color="#035ACE"/></linearGradient>
  <radialGradient id="glow" cx=".8" cy=".15" r=".6"><stop offset="0" stop-color="#F2C46D" stop-opacity=".35"/><stop offset="1" stop-color="#F2C46D" stop-opacity="0"/></radialGradient>
  <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" fill-opacity=".09"/></pattern></defs>
  <rect width="800" height="1000" fill="url(#bg)"/><rect width="800" height="1000" fill="url(#dots)"/><rect width="800" height="1000" fill="url(#glow)"/>
  <g transform="translate(90 170)">
    <rect width="560" height="600" rx="24" fill="#F5F8FF"/>
    <rect x="40" y="40" width="160" height="16" rx="8" fill="#035ACE"/><text x="40" y="106" ${FONT} font-size="34" font-weight="800" fill="#04275B">Reconciliation</text>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<g transform="translate(40 ${146 + i * 60})"><rect width="480" height="46" rx="10" fill="${i % 2 ? '#FFFFFF' : '#EEF3FB'}"/><rect x="16" y="18" width="${150 + (i * 37) % 90}" height="10" rx="5" fill="#B9C8E0"/><rect x="310" y="18" width="80" height="10" rx="5" fill="#B9C8E0"/><circle cx="448" cy="23" r="13" fill="#12B76A"/><path d="M441 23l5 5 9-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}
  </g>
  <g transform="translate(470 700)">
    <circle r="140" fill="#FFFFFF" fill-opacity=".16" stroke="#F2C46D" stroke-width="18"/><path d="M100 100L210 210" stroke="#F2C46D" stroke-width="34" stroke-linecap="round"/>
    <text y="-6" text-anchor="middle" ${FONT} font-size="58" font-weight="800" fill="#04275B">100%</text><text y="34" text-anchor="middle" ${FONT} font-size="18" font-weight="700" letter-spacing="3" fill="#04275B">CHECKED</text>
  </g>
  <g transform="translate(90 70)"><rect width="280" height="60" rx="30" fill="#fff"/><circle cx="32" cy="30" r="12" fill="#F2C46D"/><text x="56" y="38" ${FONT} font-size="21" font-weight="700" fill="#04275B">Verified before filing</text></g>
</svg>`);

// ------------------------------------------------------------------ 8. "Who we work with": one scene per kind of client (800 x 533)
{
  const scene = (name, label, a, b, acc, body) => save(`ind-${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 533" role="img" aria-label="${label}">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
  <radialGradient id="glow" cx=".85" cy=".1" r=".65"><stop offset="0" stop-color="${acc}" stop-opacity=".45"/><stop offset="1" stop-color="${acc}" stop-opacity="0"/></radialGradient>
  <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#fff" fill-opacity=".09"/></pattern>
  <style>.f{animation:f 6s ease-in-out infinite alternate}.f2{animation-duration:7.5s;animation-delay:-2s}@keyframes f{to{translate:0 -8px}}@media (prefers-reduced-motion:reduce){.f{animation:none}}</style></defs>
  <rect width="800" height="533" fill="url(#bg)"/><rect width="800" height="533" fill="url(#dots)"/><rect width="800" height="533" fill="url(#glow)"/>${body}</svg>`);
  const pill = (x, y, text, acc, cls = 'f') => `<g class="${cls}" transform="translate(${x} ${y})"><rect width="${text.length * 10.5 + 56}" height="46" rx="23" fill="#fff"/><circle cx="23" cy="23" r="10" fill="${acc}"/><text x="42" y="29" ${FONT} font-size="17" font-weight="700" fill="#04275B">${text}</text></g>`;
  const tick = (cx, cy, r = 18) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#12B76A"/><path d="M${cx - r * .4} ${cy}l${r * .28} ${r * .28} ${r * .52}-${r * .56}" fill="none" stroke="#fff" stroke-width="${r * .2}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // 1. Individuals: a phone with a refund notification and a Form 16
  scene('individuals', 'A phone showing an income tax refund credited, beside a Form 16', '#04275B', '#035ACE', '#8DBBFF', `
    <g transform="translate(300 60)"><rect width="220" height="430" rx="34" fill="#0A2F6B" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><rect x="14" y="40" width="192" height="360" rx="14" fill="#F5F8FF"/><rect x="85" y="18" width="50" height="8" rx="4" fill="#fff" fill-opacity=".4"/>
      <rect x="30" y="64" width="160" height="96" rx="14" fill="#EEF3FB"/><text x="46" y="96" ${FONT} font-size="14" font-weight="600" fill="#44536B">Refund credited</text><text x="46" y="136" ${FONT} font-size="30" font-weight="800" fill="#04275B">₹ 18,450</text>
      ${[0, 1, 2].map((i) => `<rect x="30" y="${184 + i * 54}" width="160" height="40" rx="10" fill="${i ? '#fff' : '#EEF3FB'}" stroke="#D5DFEE"/><rect x="44" y="${200 + i * 54}" width="${80 - i * 10}" height="8" rx="4" fill="#B9C8E0"/>${tick(170, 204 + i * 54, 10)}`).join('')}</g>
    <g class="f2" transform="translate(70 150) rotate(-7)"><rect width="190" height="240" rx="16" fill="#fff"/><rect x="20" y="22" width="70" height="10" rx="5" fill="#035ACE"/><text x="20" y="72" ${FONT} font-size="30" font-weight="800" fill="#04275B">Form 16</text>${[0, 1, 2, 3].map((i) => `<rect x="20" y="${96 + i * 22}" width="${140 - (i % 2) * 40}" height="8" rx="4" fill="#C8D9F3"/>`).join('')}</g>
    ${pill(560, 120, 'ITR e-verified', '#8DBBFF')}${pill(570, 330, 'AIS matched', '#F2C46D', 'f f2')}`);

  // 2. Startups: an incorporation certificate launching a trail of registrations
  scene('startups', 'A certificate of incorporation with a rising launch trail through PAN, TAN, GST and Udyam', '#04275B', '#3A3F94', '#C9C4FF', `
    <path d="M140 450 C 300 430 420 330 500 220 S 640 70 720 50" fill="none" stroke="#C9C4FF" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/>
    <g transform="translate(690 40) rotate(40)"><path d="M0 -40 C 22 -20 22 20 14 40 H-14 C -22 20 -22 -20 0 -40Z" fill="#fff"/><circle cy="-6" r="8" fill="#3A3F94"/><path d="M-14 30l-14 18 14-4M14 30l14 18-14-4" fill="#F2C46D"/><path d="M-8 44 L0 72 8 44Z" fill="#F2C46D"/></g>
    <g class="f" transform="translate(60 210) rotate(-4)"><rect width="300" height="220" rx="16" fill="#fff"/><rect x="0" y="0" width="300" height="12" rx="6" fill="#F2C46D"/><text x="24" y="58" ${FONT} font-size="14" font-weight="700" letter-spacing="2" fill="#5C6A80">CERTIFICATE OF</text><text x="24" y="92" ${FONT} font-size="28" font-weight="800" fill="#04275B">Incorporation</text>${[0, 1, 2].map((i) => `<rect x="24" y="${116 + i * 20}" width="${220 - i * 50}" height="8" rx="4" fill="#C8D9F3"/>`).join('')}<circle cx="248" cy="174" r="28" fill="none" stroke="#3A3F94" stroke-width="4" stroke-dasharray="5 5"/></g>
    ${[['PAN', 400, 340], ['TAN', 470, 250], ['GST', 540, 160], ['Udyam', 470, 70]].map(([t, x, y], i) => `<g class="f${i % 2 ? ' f2' : ''}" transform="translate(${x} ${y})"><rect width="${t.length * 14 + 70}" height="50" rx="25" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".5"/>${tick(26, 25, 13)}<text x="48" y="32" ${FONT} font-size="19" font-weight="700" fill="#fff">${t}</text></g>`).join('')}`);

  // 3. Small & medium businesses: a factory with a sanctioned loan and a subsidy
  scene('msme', 'A factory with turning gears, a term loan sanction letter and a subsidy approval', '#04275B', '#0F7A6A', '#7EE0B5', `
    <g transform="translate(60 210)" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linejoin="round"><path d="M0 250V110l90 60v-60l90 60v-60l90 60V0h60v250Z"/><rect x="40" y="190" width="40" height="40" fill-opacity=".3"/><rect x="130" y="190" width="40" height="40" fill-opacity=".3"/><rect x="220" y="190" width="40" height="40" fill-opacity=".3"/></g>
    <g transform="translate(350 160)" fill="none" stroke="#7EE0B5" stroke-width="10"><circle r="34"/><path d="M0 -52V-38M0 38V52M-52 0H-38M38 0H52M-37 -37l10 10M27 27l10 10M-37 37l10-10M27 -27l10-10"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="14s" additive="sum" repeatCount="indefinite"/></g>
    <g class="f" transform="translate(470 90)"><rect width="260" height="190" rx="16" fill="#fff"/><text x="22" y="44" ${FONT} font-size="14" font-weight="700" letter-spacing="2" fill="#5C6A80">BANK</text><text x="22" y="80" ${FONT} font-size="26" font-weight="800" fill="#04275B">Term loan</text><text x="22" y="110" ${FONT} font-size="18" font-weight="700" fill="#0F7A6A">Sanctioned</text>${[0, 1].map((i) => `<rect x="22" y="${130 + i * 20}" width="${150 - i * 40}" height="8" rx="4" fill="#C8D9F3"/>`).join('')}${tick(220, 150, 20)}</g>
    ${pill(470, 320, 'Subsidy approved', '#7EE0B5', 'f f2')}${pill(500, 400, 'Udyam · CGTMSE', '#F2C46D')}`);

  // 4. Traders, retailers & exporters: a shopfront, a GST invoice and an e-way bill
  scene('traders', 'A shopfront with a GST tax invoice, an e-way bill and an export route', '#04275B', '#8A4B12', '#F2C46D', `
    <g transform="translate(60 150)"><rect y="60" width="320" height="250" rx="6" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${i * 40} 60 Q${i * 40 + 20} 100 ${i * 40 + 40} 60Z" fill="${i % 2 ? '#F2C46D' : '#fff'}"/>`).join('')}<rect x="-10" y="40" width="340" height="24" rx="6" fill="#F2C46D"/>
      <rect x="30" y="140" width="110" height="170" fill="#04275B" fill-opacity=".45"/><rect x="170" y="140" width="120" height="80" rx="6" fill="#fff" fill-opacity=".25"/></g>
    <g class="f" transform="translate(430 70) rotate(3)"><rect width="270" height="250" rx="16" fill="#fff"/><text x="22" y="48" ${FONT} font-size="24" font-weight="800" fill="#04275B">Tax invoice</text><text x="22" y="74" ${FONT} font-size="14" font-weight="600" fill="#5C6A80">Place of supply: Tamil Nadu</text>
      ${[0, 1, 2].map((i) => `<rect x="22" y="${96 + i * 30}" width="226" height="22" rx="5" fill="${i % 2 ? '#fff' : '#EEF3FB'}"/><rect x="32" y="${103 + i * 30}" width="90" height="8" rx="4" fill="#B9C8E0"/><rect x="190" y="${103 + i * 30}" width="46" height="8" rx="4" fill="#B9C8E0"/>`).join('')}
      <text x="22" y="220" ${FONT} font-size="15" font-weight="700" fill="#5C6A80">CGST + SGST</text><text x="248" y="220" text-anchor="end" ${FONT} font-size="20" font-weight="800" fill="#04275B">₹ 9,540</text></g>
    ${pill(440, 360, 'E-way bill', '#F2C46D', 'f f2')}
    <g transform="translate(650 420)" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"><circle r="38"/><path d="M-38 0h76M0 -38c14 14 14 62 0 76M0 -38c-14 14-14 62 0 76"/></g>`);

  // 5. Professionals & service providers: a laptop with professional fees, TDS and an appointment calendar
  scene('professionals', 'A laptop showing professional fees with TDS deducted, beside an appointment calendar', '#04275B', '#0B5F75', '#8DE3E0', `
    <g transform="translate(120 110)"><rect width="420" height="270" rx="16" fill="#0A2F6B" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><rect x="16" y="16" width="388" height="238" rx="8" fill="#F5F8FF"/><path d="M-50 290H470L440 270H-20Z" fill="#fff" fill-opacity=".6"/>
      <text x="40" y="60" ${FONT} font-size="15" font-weight="700" letter-spacing="2" fill="#5C6A80">PROFESSIONAL FEES</text>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${44 + i * 56}" y="${210 - [50, 80, 70, 110, 100, 130][i]}" width="36" height="${[50, 80, 70, 110, 100, 130][i]}" rx="6" fill="${i === 5 ? '#0B5F75' : '#C8D9F3'}"/>`).join('')}
      <rect x="40" y="220" width="340" height="2" fill="#D5DFEE"/></g>
    <g class="f" transform="translate(560 70)"><rect width="190" height="190" rx="16" fill="#fff"/><rect width="190" height="46" rx="16" fill="#0B5F75"/><text x="20" y="31" ${FONT} font-size="17" font-weight="700" fill="#fff">Appointments</text>${Array.from({ length: 12 }, (_, i) => `<rect x="${18 + (i % 4) * 40}" y="${62 + Math.floor(i / 4) * 40}" width="32" height="30" rx="7" fill="${[2, 7].includes(i) ? '#8DE3E0' : '#EEF3FB'}"/>`).join('')}</g>
    ${pill(540, 300, 'Form 16A received', '#8DE3E0', 'f f2')}${pill(560, 380, 'Advance tax paid', '#F2C46D')}`);

  // 6. Firms, companies & institutions: a pillared building and its annual filings
  scene('companies', 'A pillared institution building with company, trust and payroll filings completed', '#04275B', '#1B3B78', '#C9C4FF', `
    <g transform="translate(70 120)" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linejoin="round"><path d="M0 90L160 10 320 90Z" fill="#fff" fill-opacity=".12"/><path d="M30 110V290M100 110V290M220 110V290M290 110V290M-10 300H330M10 100H310"/><circle cx="160" cy="60" r="14" fill="#F2C46D" stroke="none"/></g>
    ${[['MGT-7', 'Annual return', 430, 70], ['AOC-4', 'Financial statements', 470, 170], ['12AB · 80G', 'Trust registration', 430, 270], ['ECR', 'PF monthly return', 470, 370]].map(([t, s, x, y], i) => `<g class="f${i % 2 ? ' f2' : ''}" transform="translate(${x} ${y})"><rect width="270" height="78" rx="14" fill="#fff"/><text x="20" y="34" ${FONT} font-size="21" font-weight="800" fill="#04275B">${t}</text><text x="20" y="58" ${FONT} font-size="14" font-weight="600" fill="#5C6A80">${s}</text>${tick(238, 39, 15)}</g>`).join('')}`);
}

// ------------------------------------------------------------------ 9. Insights: one cover per category (1200 x 800)
{
  const CAT = {
    'Income Tax': ['#04275B', '#035ACE', '#8DBBFF', 'ITR · Notices · Appeals', '<path d="M-90 -120h180M-90 -60h180M-60 -120c120 0 120 120 0 120h-30l150 160"/>'],
    'GST': ['#04275B', '#0E6BA8', '#7FD3FF', 'Returns · Notices · GSTAT', '<path d="M-110 150L110 -150"/><circle cx="-90" cy="-110" r="45"/><circle cx="90" cy="110" r="45"/>'],
    'MSME': ['#04275B', '#0F7A6A', '#7EE0B5', 'Udyam · Finance · 43B(h)', '<path d="M-160 160V20l80 50V20l80 50V20l80 50V-160h60v320zM-120 110h30M-40 110h30M40 110h30"/>'],
    'Tax Litigation': ['#04275B', '#1B3B78', '#F2C46D', 'Hearings · Appeals · Stay', '<path d="M0 -160V150M-80 150H80M-150 -100H150M-150 -100l-50 110h100zM150 -100l-50 110h100z"/>'],
    'Corporate & MCA': ['#04275B', '#3A3F94', '#C9C4FF', 'ROC · KYC · Annual filings', '<path d="M-120 160V-120L0 -170 120 -120V160M-80 -60h40M40 -60h40M-80 10h40M40 10h40M-30 160V90h60v70"/>'],
  };
  for (const [cat, [c1, c2, acc, sub, glyph]] of Object.entries(CAT)) {
    const slug = cat.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '');
    save(`ins-${slug}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="${cat.replace('&', '&amp;')} insights">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
  <radialGradient id="glow" cx=".85" cy=".1" r=".7"><stop offset="0" stop-color="${acc}" stop-opacity=".45"/><stop offset="1" stop-color="${acc}" stop-opacity="0"/></radialGradient>
  <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" fill-opacity=".09"/></pattern></defs>
  <rect width="1200" height="800" fill="url(#bg)"/><rect width="1200" height="800" fill="url(#dots)"/><rect width="1200" height="800" fill="url(#glow)"/>
  <g transform="translate(960 420)" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="20" stroke-linecap="round" stroke-linejoin="round">${glyph}</g>
  <g transform="translate(250 150) rotate(-8)"><rect width="480" height="560" rx="22" fill="#fff" fill-opacity=".08" stroke="#fff" stroke-opacity=".25"/></g>
  <g transform="translate(220 130) rotate(-3)"><rect width="480" height="560" rx="22" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".35"/></g>
  <g transform="translate(190 110)">
    <rect width="480" height="560" rx="22" fill="#F5F8FF"/>
    <rect x="40" y="44" width="150" height="30" rx="15" fill="${c2}"/><text x="58" y="65" ${FONT} font-size="15" font-weight="700" letter-spacing="2" fill="#fff">INSIGHT</text>
    <text x="40" y="140" ${FONT} font-size="${cat.length > 11 ? 40 : 52}" font-weight="800" fill="#04275B">${cat.replace('&', '&amp;')}</text>
    <text x="40" y="180" ${FONT} font-size="19" font-weight="600" fill="#44536B">${sub}</text>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="40" y="${222 + i * 30}" width="${400 - ((i * 53) % 140)}" height="10" rx="5" fill="#C8D9F3"/>`).join('')}
    <rect x="40" y="450" width="400" height="70" rx="12" fill="#EEF3FB"/><rect x="40" y="450" width="6" height="70" rx="3" fill="${c2}"/>
    <text x="64" y="480" ${FONT} font-size="14" font-weight="700" letter-spacing="2" fill="#5C6A80">REFERENCE</text><rect x="64" y="494" width="220" height="9" rx="4.5" fill="#B9C8E0"/>
  </g>
  <g transform="translate(720 560)"><rect width="330" height="70" rx="35" fill="#fff"/><circle cx="36" cy="35" r="14" fill="${acc}"/><text x="64" y="44" ${FONT} font-size="22" font-weight="700" fill="#04275B">With legal references</text></g>
</svg>`);
  }
}

// ------------------------------------------------------------------ 10. Contact hero (1600 x 900): two offices joined by the bridge, with the ways to reach us
{
  const chipC = (x, y, label, sub, acc) => `<g class="f" transform="translate(${x} ${y})"><rect width="${Math.max(label.length, sub.length) * 11 + 80}" height="70" rx="18" fill="#fff"/><circle cx="34" cy="35" r="14" fill="${acc}"/><text x="60" y="31" ${FONT} font-size="19" font-weight="800" fill="#04275B">${label}</text><text x="60" y="54" ${FONT} font-size="14" font-weight="600" fill="#5C6A80">${sub}</text></g>`;
  save('contact-hero.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" role="img" aria-label="Our Vellore and Chennai offices joined by a bridge, with phone, WhatsApp and email">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#04275B"/><stop offset="1" stop-color="#035ACE"/></linearGradient>
  <radialGradient id="glow" cx=".5" cy=".2" r=".6"><stop offset="0" stop-color="#F2C46D" stop-opacity=".35"/><stop offset="1" stop-color="#F2C46D" stop-opacity="0"/></radialGradient>
  <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" fill-opacity=".09"/></pattern>
  <style>.f{animation:f 6s ease-in-out infinite alternate}.f:nth-of-type(2n){animation-duration:7.5s}@keyframes f{to{translate:0 -10px}}@media (prefers-reduced-motion:reduce){.f{animation:none}}</style></defs>
  <rect width="1600" height="900" fill="url(#bg)"/><rect width="1600" height="900" fill="url(#dots)"/><rect width="1600" height="900" fill="url(#glow)"/>
  <path d="M260 640 Q800 120 1340 640" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <path d="M200 650H1400" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>
  ${Array.from({ length: 21 }, (_, i) => { const x = 300 + i * 50; const t = (x - 260) / 1080; const y = (1 - t) ** 2 * 640 + 2 * (1 - t) * t * 120 + t * t * 640; return `<path d="M${x} ${Math.round(y)}V650" stroke="#C3D2EC" stroke-opacity=".5" stroke-width="2"/>`; }).join('')}
  <circle r="9" fill="#F2C46D"><animateMotion dur="7s" repeatCount="indefinite" path="M260 640 Q800 120 1340 640" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"/></circle>
  ${[[260, 'Vellore', 'Head office · Katpadi'], [1340, 'Chennai', 'Vadapalani']].map(([x, c, s]) => `<g transform="translate(${x} 640)"><path d="M0 0c-40-50-60-80-60-110a60 60 0 1 1 120 0c0 30-20 60-60 110z" transform="translate(0 -20)" fill="#F2C46D"/><circle cy="-130" r="22" fill="#04275B"/><text y="70" text-anchor="middle" ${FONT} font-size="40" font-weight="800" fill="#fff">${c}</text><text y="104" text-anchor="middle" ${FONT} font-size="20" font-weight="600" fill="#C3D2EC">${s}</text></g>`).join('')}
  ${chipC(560, 150, 'Call', '+91 86677 53901', '#8DBBFF')}${chipC(860, 110, 'WhatsApp', 'Message our team', '#25D366')}${chipC(700, 300, 'Reply', 'Within one working day', '#F2C46D')}
</svg>`);
}

// ------------------------------------------------------------------ 11. Tools hero (1600 x 900): a calculator with its result, and the four detailed calculators as tags
{
  const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];
  const tag = (x, y, t, acc) => `<g class="f" transform="translate(${x} ${y})"><rect width="${t.length * 12.5 + 64}" height="58" rx="29" fill="#fff"/><circle cx="29" cy="29" r="12" fill="${acc}"/><text x="52" y="37" ${FONT} font-size="21" font-weight="700" fill="#04275B">${t}</text></g>`;
  save('tools-hero.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" role="img" aria-label="A calculator showing an estimated tax figure, with tags for the regime, 43B(h), GST late fee and pre-deposit calculators">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#04275B"/><stop offset="1" stop-color="#035ACE"/></linearGradient>
  <radialGradient id="glow" cx=".8" cy=".15" r=".6"><stop offset="0" stop-color="#F2C46D" stop-opacity=".4"/><stop offset="1" stop-color="#F2C46D" stop-opacity="0"/></radialGradient>
  <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" fill-opacity=".09"/></pattern>
  <style>.f{animation:f 6s ease-in-out infinite alternate}.f:nth-of-type(2n){animation-duration:7.5s}@keyframes f{to{translate:0 -10px}}.blink{animation:b 1.2s steps(2) infinite}@keyframes b{50%{opacity:0}}@media (prefers-reduced-motion:reduce){.f,.blink{animation:none}}</style></defs>
  <rect width="1600" height="900" fill="url(#bg)"/><rect width="1600" height="900" fill="url(#dots)"/><rect width="1600" height="900" fill="url(#glow)"/>
  <g transform="translate(560 110)">
    <rect width="480" height="690" rx="40" fill="#0A2F6B" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>
    <rect x="36" y="40" width="408" height="160" rx="20" fill="#F5F8FF"/>
    <text x="64" y="90" ${FONT} font-size="20" font-weight="700" letter-spacing="3" fill="#5C6A80">ESTIMATED TAX</text>
    <text x="416" y="168" text-anchor="end" ${FONT} font-size="64" font-weight="800" fill="#04275B">₹ 97,500</text>
    <rect class="blink" x="424" y="124" width="5" height="50" fill="#035ACE"/>
    ${keys.map((k, i) => { const x = 36 + (i % 4) * 104, y = 230 + Math.floor(i / 4) * 106; const hot = k === '='; return `<rect x="${x}" y="${y}" width="92" height="92" rx="20" fill="${hot ? '#F2C46D' : '#fff'}" fill-opacity="${hot ? 1 : .12}"/><text x="${x + 46}" y="${y + 60}" text-anchor="middle" ${FONT} font-size="36" font-weight="700" fill="${hot ? '#04275B' : '#fff'}">${k}</text>`; }).join('')}
  </g>
  ${tag(140, 200, 'Old vs new regime', '#8DBBFF')}${tag(170, 520, 'Section 43B(h)', '#7EE0B5')}${tag(1110, 250, 'GST late fee', '#7FD3FF')}${tag(1130, 560, 'Appeal pre-deposit', '#F2C46D')}
</svg>`);
}
