// Calculator pages (Dec 2026). Each page: the calculator first, then a short, answer-first explainer.
// Logic lives in src/calculators.js; figures follow content/LEGAL-FACTS.md.
const ul = (...items) => `<ul class="ticks">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const table = (head, rows) => `<div class="table-scroll"><table class="ledger"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td data-label="${head[i + 1]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const TOOLS = [['Tax calculators', '/tools/']];
const money = (id, label, value) => `<label for="${id}">${label}</label><input id="${id}" type="text" inputmode="numeric" value="${value}">`;

export const tools = [
{
  path: '/tools/old-vs-new-tax-regime/', crumbs: TOOLS, crumbLabel: 'Old vs New Regime',
  title: 'Old vs New Tax Regime Calculator 2026-27 | Wealth Bridge',
  description: 'Compare income tax under the old and new regimes for tax year 2026-27: salary, deductions under 80C, 80D, home loan interest and HRA, with rebate and cess.',
  eyebrow: 'Calculator', h1: 'Old vs new tax regime calculator',
  lead: 'Enter your salary, other income and the deductions you can claim. The calculator works out the tax under both regimes, with the section 87A rebate and 4% cess, and tells you which one costs less.',
  service: { name: 'Income tax regime comparison', key: 'itr' }, waTopic: 'choosing a tax regime',
  sections: [
    { id: 'calc', h2: 'Compare the two regimes', html: `<form class="tool tool-wide" id="t-regime" onsubmit="return false">
<p class="tool-note">Resident individuals, tax year 2026-27 (same slabs as FY 2025-26). Excludes special-rate income such as capital gains, and marginal relief on surcharge.</p>
<fieldset><legend>Your age</legend><label class="check"><input type="radio" name="rg-age" value="0" checked> Below 60</label><label class="check"><input type="radio" name="rg-age" value="60"> 60 to 79</label><label class="check"><input type="radio" name="rg-age" value="80"> 80 or above</label></fieldset>
${money('rg-sal', 'Salary or pension, before standard deduction (₹)', '1500000')}${money('rg-oth', 'Other income: interest, rent after deductions (₹)', '50000')}
<p class="tool-sub">Old regime deductions</p>
${money('rg-80c', 'Section 80C: PF, PPF, ELSS, insurance, tuition (₹, max 1,50,000)', '150000')}${money('rg-80d', 'Section 80D: health insurance (₹)', '25000')}${money('rg-hl', 'Home loan interest, self-occupied (₹, max 2,00,000)', '0')}${money('rg-hra', 'HRA exemption (₹)', '0')}${money('rg-other', 'Other deductions, such as 80CCD(1B) or 80G (₹)', '0')}
<div class="tool-out" aria-live="polite" id="rg-out"></div>
<button class="btn btn-sm tool-calc" type="submit">Compare</button></form>` },
    { id: 'slabs', h2: 'The slabs used', html: table(['Taxable income', 'New regime', 'Old regime (below 60)'], [
      ['Up to ₹2.5 lakh', 'Nil', 'Nil'], ['₹2.5 to 4 lakh', 'Nil', '5%'], ['₹4 to 5 lakh', '5%', '5%'], ['₹5 to 8 lakh', '5%', '20%'], ['₹8 to 10 lakh', '10%', '20%'],
      ['₹10 to 12 lakh', '10%', '30%'], ['₹12 to 16 lakh', '15%', '30%'], ['₹16 to 20 lakh', '20%', '30%'], ['₹20 to 24 lakh', '25%', '30%'], ['Above ₹24 lakh', '30%', '30%'],
    ]) + '<p class="table-note">New regime: standard deduction ₹75,000 for salary and pension, and a rebate that makes income up to ₹12 lakh tax-free (with marginal relief just above it). Old regime: standard deduction ₹50,000; basic exemption ₹3 lakh at 60 to 79 and ₹5 lakh at 80 and above; rebate up to ₹12,500 where income is up to ₹5 lakh. Cess of 4% applies to both.</p>' },
    { id: 'choose', h2: 'Which regime usually wins', html: ul('<strong>The new regime</strong> is the default and suits most people who do not have large deductions, especially with income up to ₹12 lakh.', '<strong>The old regime</strong> can still win with a combination of home loan interest, full 80C, health insurance and a large HRA exemption.', 'Salaried individuals can choose each year when filing the return. Those with business income have limited chances to switch back, so the choice needs more care.') },
  ],
  faq: [
    ['Is the new regime compulsory?', 'No. It is the default, but salaried individuals and pensioners can choose the old regime each year when filing the return.'],
    ['Do I get HRA and home loan interest in the new regime?', 'No. HRA exemption, section 80C, 80D and interest on a self-occupied home loan are not available in the new regime. The standard deduction and the employer\'s NPS contribution are.'],
  ],
  related: [['Income tax return filing', '/income-tax-return-filing/'], ['All calculators', '/tools/'], ['Income tax services', '/income-tax/']],
  scripts: ['/src/calculators.js'], enquiry: false,
},
{
  path: '/tools/gst-late-fee-interest/', crumbs: TOOLS, crumbLabel: 'GST Late Fee & Interest',
  title: 'GST Late Fee & Interest Calculator: GSTR-3B, 1, 9 | Wealth Bridge',
  description: 'Calculate the GST late fee for GSTR-3B, GSTR-1 and GSTR-9, with the turnover-based maximum, and interest at 18% on tax paid late in cash.',
  eyebrow: 'Calculator', h1: 'GST late fee and interest calculator',
  lead: 'Late returns attract a fee for each day of delay, up to a cap that depends on turnover, and tax paid late attracts interest at 18% a year. Enter the details to see both.',
  service: { name: 'GST return filing', key: 'gst' }, waTopic: 'a late GST return',
  sections: [
    { id: 'calc', h2: 'Calculate the late fee and interest', html: `<form class="tool tool-wide" id="t-gstfee" onsubmit="return false">
<p class="tool-note">Indicative only. Late fee under section 47 and interest under section 50 of the CGST Act, at the rates notified as at November 2026.</p>
<fieldset><legend>Return</legend><label class="check"><input type="radio" name="gf-type" value="3b" checked> GSTR-3B or GSTR-1</label><label class="check"><input type="radio" name="gf-type" value="9"> GSTR-9 annual return</label></fieldset>
<label class="check"><input type="checkbox" id="gf-nil"> Nil return (GSTR-3B / GSTR-1)</label>
${money('gf-to', 'Aggregate turnover in the previous year (₹)', '12000000')}${money('gf-days', 'Days late', '20')}
<p class="tool-sub">Interest</p>
${money('gf-tax', 'Tax paid late in cash (₹)', '50000')}${money('gf-idays', 'Days of delay in paying the tax', '20')}
<div class="tool-out" aria-live="polite" id="gf-out"></div>
<button class="btn btn-sm tool-calc" type="submit">Calculate</button></form>` },
    { id: 'rates', h2: 'Late fee rates and caps', html: table(['Return', 'Fee per day (CGST + SGST)', 'Maximum'], [
      ['GSTR-3B / GSTR-1, nil', '₹20', '₹500'],
      ['GSTR-3B / GSTR-1, turnover up to ₹1.5 crore', '₹50', '₹2,000'],
      ['GSTR-3B / GSTR-1, ₹1.5 to 5 crore', '₹50', '₹5,000'],
      ['GSTR-3B / GSTR-1, above ₹5 crore', '₹50', '₹10,000'],
      ['GSTR-9, turnover up to ₹5 crore', '₹50', '0.04% of turnover'],
      ['GSTR-9, ₹5 to 20 crore', '₹100', '0.04% of turnover'],
      ['GSTR-9, above ₹20 crore', '₹200', '0.5% of turnover'],
    ]) + '<p class="table-note">For IGST-only cases the fee is levied under the IGST Act at the combined rate. Interest under section 50 is 18% a year on tax paid late in cash, and 24% on credit wrongly availed and utilised.</p>' },
    { id: 'avoid', h2: 'Keeping late fees down', html: ul('File a nil return on time even when there is no business in the month: the nil fee is much lower.', 'File GSTR-3B even if you cannot pay the full tax; the late fee stops, and interest runs only on the unpaid tax.', 'Check the cash ledger balance before the due date; interest is calculated on the tax paid in cash after the due date.', 'If notices have already come for late fees, check whether an amnesty notification covered the period.') },
  ],
  faq: [
    ['Is the late fee charged on GSTR-1 and GSTR-3B separately?', 'Yes. Each return filed late carries its own fee, at the rates and caps for that return.'],
    ['Can the late fee be waived?', 'Only where the government notifies a waiver or amnesty for a period. There is no general power for an officer to waive it on request.'],
  ],
  related: [['GST return filing', '/gst-return-filing/'], ['GST services', '/gst-services/'], ['All calculators', '/tools/']],
  scripts: ['/src/calculators.js'], enquiry: false,
},
{
  path: '/tools/gst-appeal-pre-deposit/', crumbs: TOOLS, crumbLabel: 'GST Appeal Pre-Deposit',
  title: 'GST Appeal Pre-Deposit Calculator: APL-01 & GSTAT | Wealth Bridge',
  description: 'Work out the pre-deposit for a GST first appeal under section 107 and an appeal to the GST Appellate Tribunal under section 112, with the ₹20 crore caps.',
  eyebrow: 'Calculator', h1: 'GST appeal pre-deposit calculator',
  lead: 'Before a GST appeal is admitted, you pay the tax you accept in full plus 10% of the disputed tax. An appeal to the GST Appellate Tribunal needs a further 10%. Enter the demand to see the amounts.',
  service: { name: 'GST appeals', key: 'gst-appeal' }, waTopic: 'a GST appeal',
  sections: [
    { id: 'calc', h2: 'Calculate the pre-deposit', html: `<form class="tool tool-wide" id="t-predeposit" onsubmit="return false">
<p class="tool-note">Indicative only. Section 107(6) and section 112(8) of the CGST Act as at November 2026.</p>
${money('pd-cgst', 'Disputed CGST (₹)', '400000')}${money('pd-sgst', 'Disputed SGST (₹)', '400000')}${money('pd-igst', 'Disputed IGST (₹)', '0')}${money('pd-adm', 'Tax, interest and penalty you admit (₹)', '0')}
<label class="check"><input type="checkbox" id="pd-pen-only"> The order demands only a penalty, with no tax</label>
${money('pd-pen', 'Penalty in dispute (₹)', '0')}
<div class="tool-out" aria-live="polite" id="pd-out"></div>
<button class="btn btn-sm tool-calc" type="submit">Calculate</button></form>` },
    { id: 'rules', h2: 'The rules', html: table(['Forum', 'Pre-deposit', 'Cap', 'Time limit'], [
      ['First appeal, section 107 (APL-01)', 'Admitted amount in full + 10% of disputed tax', '₹20 crore each under CGST and SGST', '3 months from communication of the order'],
      ['GST Appellate Tribunal, section 112 (APL-05)', 'A further 10% of the tax still in dispute', '₹20 crore each under CGST and SGST', '3 months from communication of the appellate order'],
      ['Penalty-only orders', '10% of the penalty', '—', 'As above'],
    ]) + '<p class="table-note">Once the pre-deposit is paid and the appeal is filed, recovery of the balance is stayed while the appeal is pending. <a href="/insights/gst-appeals-pre-deposit-gstat/">GST appeals, pre-deposit and the Tribunal explained</a></p>' },
    { id: 'tips', h2: 'Before you pay', html: ul('Check whether part of the demand can be accepted and paid with interest, which reduces the amount in dispute.', 'Amounts already paid during investigation, through DRC-03, can count towards the pre-deposit if they are linked to the appeal.', 'Pay the pre-deposit through the electronic cash or credit ledger as the rules allow, and keep the payment reference for the appeal form.') },
  ],
  faq: [
    ['Is the 10% calculated on interest and penalty too?', 'No. The 10% is on the tax in dispute. Interest and penalty connected to that tax are not part of the 10%, except in penalty-only orders, where 10% of the penalty applies.'],
    ['Do I get the pre-deposit back if I win?', 'Yes. If the appeal succeeds, the pre-deposit is refunded with interest under the CGST Act. We track the refund application after the order.'],
  ],
  related: [['GST appeals', '/gst-appeals/'], ['GST Appellate Tribunal', '/gst-tribunal-appeals/'], ['All calculators', '/tools/']],
  scripts: ['/src/calculators.js'], enquiry: false,
},
];
