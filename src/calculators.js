// Calculators for the tool pages (indicative only). Each runs only if its form is on the page.
// Figures follow content/LEGAL-FACTS.md; update both together.
const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const $ = (id) => document.getElementById(id);
const num = (id) => { const el = $(id); if (!el) return 0; const v = parseFloat(String(el.value).replace(/[, ₹]/g, '')); return Number.isFinite(v) && v > 0 ? v : 0; };
const radio = (name) => (document.querySelector(`input[name="${name}"]:checked`) || {}).value;
const dl = (rows) => '<dl>' + rows.map(([k, v, total]) => `<dt${total ? ' class="total"' : ''}>${k}</dt><dd${total ? ' class="total"' : ''}>${v}</dd>`).join('') + '</dl>';
const fmtDate = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const parseDate = (id) => { const v = $(id)?.value; if (!v) return null; const d = new Date(v + 'T00:00:00Z'); return Number.isNaN(d.getTime()) ? null : d; };
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);
const fyEnd = (d) => new Date(Date.UTC(d.getUTCMonth() >= 3 ? d.getUTCFullYear() + 1 : d.getUTCFullYear(), 2, 31));
const fyLabel = (d) => { const y = d.getUTCMonth() >= 3 ? d.getUTCFullYear() : d.getUTCFullYear() - 1; return `FY ${y}-${String(y + 1).slice(2)}`; };

// Section 43B(h): due date under section 15 of the MSMED Act and the year the expense is allowed.
function bh() {
  const acc = parseDate('bh-acc'), paid = parseDate('bh-paid');
  const agreed = radio('bh-terms') === 'agreed';
  const daysEl = $('bh-days'); if (daysEl) daysEl.disabled = !agreed;
  const out = $('bh-out');
  if (!acc) { out.textContent = 'Enter the date of acceptance.'; return; }
  const days = agreed ? Math.min(45, Math.max(1, Math.round(num('bh-days')) || 45)) : 15;
  const due = addDays(acc, days);
  const rows = [['Time allowed', `${days} days${agreed && num('bh-days') > 45 ? ' (capped at 45)' : ''}`], ['Pay by', fmtDate(due), true], ['Year of purchase', fyLabel(acc)]];
  if (paid) {
    if (paid <= due) rows.push(['Result', `Paid on time: the expense is allowed in ${fyLabel(acc)}.`, true]);
    else if (paid <= fyEnd(acc)) rows.push(['Result', `Paid late but within ${fyLabel(acc)}: allowed in that year, and interest under the MSMED Act is due to the supplier.`, true]);
    else rows.push(['Result', `Paid late, after ${fmtDate(fyEnd(acc))}: disallowed in ${fyLabel(acc)} and allowed in ${fyLabel(paid)}. Interest is also due to the supplier.`, true]);
  }
  out.innerHTML = dl(rows);
}

// Old vs new regime, resident individuals.
const slab = (ti, slabs) => { let tax = 0, prev = 0; for (const [top, r] of slabs) { if (ti > prev) tax += (Math.min(ti, top) - prev) * r; prev = top; } return tax; };
const NEW = [[400000, 0], [800000, .05], [1200000, .10], [1600000, .15], [2000000, .20], [2400000, .25], [Infinity, .30]];
const oldSlabs = (age) => [[age === '80' ? 500000 : age === '60' ? 300000 : 250000, 0], [500000, .05], [1000000, .20], [Infinity, .30]];
const surcharge = (ti, tax, cap) => { const r = ti > 50000000 ? (cap ? .25 : .37) : ti > 20000000 ? .25 : ti > 10000000 ? .15 : ti > 5000000 ? .10 : 0; return tax * r; };
function regime() {
  const age = radio('rg-age') || '0';
  const sal = num('rg-sal'), oth = num('rg-oth');
  const ded = Math.min(num('rg-80c'), 150000) + num('rg-80d') + Math.min(num('rg-hl'), 200000) + num('rg-hra') + num('rg-other');
  // New regime
  const tiN = Math.max(0, sal - Math.min(sal, 75000) + oth);
  let taxN = slab(tiN, NEW);
  if (tiN <= 1200000) taxN = 0; else taxN = Math.min(taxN, tiN - 1200000);
  taxN += surcharge(tiN, taxN, true); const totN = taxN * 1.04;
  // Old regime
  const tiO = Math.max(0, sal - Math.min(sal, 50000) + oth - ded);
  let taxO = slab(tiO, oldSlabs(age));
  if (tiO <= 500000) taxO = Math.max(0, taxO - 12500);
  taxO += surcharge(tiO, taxO, false); const totO = taxO * 1.04;
  const better = totN === totO ? 'Both regimes cost the same' : totN < totO ? `New regime saves ${inr(totO - totN)}` : `Old regime saves ${inr(totN - totO)}`;
  $('rg-out').innerHTML = dl([['Taxable income, new regime', inr(tiN)], ['Tax incl. cess, new regime', inr(totN)], ['Deductions claimed, old regime', inr(ded)], ['Taxable income, old regime', inr(tiO)], ['Tax incl. cess, old regime', inr(totO)], ['Result', better, true]]);
}

// GST late fee (section 47) and interest (section 50).
function gstfee() {
  const type = radio('gf-type') || '3b';
  const nil = $('gf-nil')?.checked;
  const to = num('gf-to'), days = Math.round(num('gf-days'));
  let perDay, cap;
  if (type === '9') {
    perDay = to <= 50000000 ? 50 : to <= 200000000 ? 100 : 200;
    cap = to <= 200000000 ? to * 0.0004 : to * 0.005;
  } else {
    perDay = nil ? 20 : 50;
    cap = nil ? 500 : to <= 15000000 ? 2000 : to <= 50000000 ? 5000 : 10000;
  }
  const fee = Math.min(perDay * days, cap);
  const tax = num('gf-tax'), idays = Math.round(num('gf-idays'));
  const interest = tax * 0.18 * idays / 365;
  $('gf-out').innerHTML = dl([['Late fee per day', inr(perDay)], ['Maximum late fee', inr(cap)], ['Late fee: CGST', inr(fee / 2)], ['Late fee: SGST', inr(fee / 2)], ['Interest at 18% on tax paid late', inr(interest)], ['Total', inr(fee + interest), true]]);
}

// GST appeal pre-deposit: section 107(6) first appeal and section 112(8) Tribunal.
function predep() {
  const penaltyOnly = $('pd-pen-only')?.checked;
  const out = $('pd-out');
  if (penaltyOnly) {
    const pen = num('pd-pen');
    out.innerHTML = dl([['First appeal: 10% of penalty', inr(pen * 0.1), true], ['Tribunal: further 10% of penalty', inr(pen * 0.1), true]]);
    return;
  }
  const cg = num('pd-cgst'), sg = num('pd-sgst'), ig = num('pd-igst'), adm = num('pd-adm');
  const capped = (v, c) => Math.min(v * 0.1, c);
  const first = capped(cg, 2e8) + capped(sg, 2e8) + capped(ig, 4e8);
  out.innerHTML = dl([['Admitted amount (pay in full)', inr(adm)], ['First appeal: 10% of disputed tax', inr(first)], ['Total before filing APL-01', inr(adm + first), true], ['Tribunal: further 10% of disputed tax', inr(first)], ['Total deposited if you go to GSTAT', inr(adm + first * 2), true]]);
}

[['t-43bh', bh], ['t-regime', regime], ['t-gstfee', gstfee], ['t-predeposit', predep]].forEach(([id, fn]) => {
  const f = $(id); if (!f) return;
  f.addEventListener('input', fn); f.addEventListener('change', fn);
  f.addEventListener('submit', (e) => { e.preventDefault(); fn(); });
  fn();
});
