// MSME hub and its sub-pages (Dec 2026). Rendered with servicePage() in scripts/wb/template.mjs.
// Legal points are listed in content/LEGAL-FACTS.md under "MSME"; re-verify them before editing figures.
const ul = (...items) => `<ul class="ticks">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const steps = (...items) => `<ol class="steps">${items.map(([h, p]) => `<li><strong>${h}</strong>${p}</li>`).join('')}</ol>`;
const cards = (items) => `<div class="link-cards">${items.map(([t, d, u]) => `<a class="link-card" href="${u}"><strong>${t}</strong><span>${d}</span></a>`).join('')}</div>`;
const table = (head, rows) => `<div class="table-scroll"><table class="ledger"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td data-label="${head[i + 1]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const facts = (rows) => `<dl class="key-facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const MSME = [['MSME', '/msme/']];

const CLASSIFICATION = table(['Category', 'Investment in plant, machinery or equipment', 'Annual turnover'], [
  ['Micro', 'Up to ₹2.5 crore', 'Up to ₹10 crore'],
  ['Small', 'Up to ₹25 crore', 'Up to ₹100 crore'],
  ['Medium', 'Up to ₹125 crore', 'Up to ₹500 crore'],
]) + '<p class="table-note">Limits in force from 1 April 2025. An enterprise must be within both limits for a category; exports are left out of turnover. Turnover and investment are read from the GST and income tax data linked to your PAN.</p>'
  // Quick checker (src/msme-class.js): the lowest category whose investment and turnover limits are both met.
  + '<div class="msme-class" data-msme-class><p class="mc-h">Check your category</p><div class="mc-row">'
  + '<label>Investment in plant, machinery or equipment (₹ crore)<input type="text" inputmode="decimal" data-mc-inv value="1"></label>'
  + '<label>Annual turnover, excluding exports (₹ crore)<input type="text" inputmode="decimal" data-mc-turn value="8"></label></div>'
  + '<p class="mc-out" aria-live="polite" data-mc-out></p></div>';

export const msme = [
{
  path: '/msme/', crumbLabel: 'MSME', image: 'photo/msme-wide', imageAlt: 'Machine operator at work on a manufacturing floor',
  title: 'MSME Consultant in Vellore & Chennai | Wealth Bridge',
  description: 'Udyam registration, collateral-free loans under CGTMSE, delayed payment recovery through MSME Samadhaan, the 45-day payment rule, subsidies and MSME compliance.',
  eyebrow: 'MSME', h1: 'MSME support: registration, finance and getting paid on time',
  lead: 'Micro, small and medium enterprises have rights most owners never use: collateral-free loans, interest on late payments, a fast-track recovery forum, and subsidies. We set up the registrations that unlock them, prepare the finance papers, and follow up until the money comes in.',
  service: { name: 'MSME consulting', key: 'business' }, waTopic: 'MSME support',
  sections: [
    { id: 'answer', h2: 'What MSME status gives your business', html: facts([
      ['Udyam registration', 'Free, PAN-based registration that proves MSME status to banks, buyers and government departments.'],
      ['Collateral-free credit', 'Loans to micro and small enterprises can be guaranteed under CGTMSE, so the bank lends without property security.'],
      ['Paid within 45 days', 'Buyers must pay registered micro and small suppliers within 45 days, or pay compound interest at three times the RBI bank rate.'],
      ['Tax pressure on late buyers', 'A buyer who pays a micro or small supplier late cannot claim that expense until it is paid (section 43B(h)).'],
      ['Recovery forum', 'Unpaid dues can be referred to the MSE Facilitation Council through the MSME Samadhaan portal.'],
      ['Subsidies and schemes', 'Central and Tamil Nadu schemes for new units, expansion, technology and first-generation entrepreneurs.'],
    ]) },
    { id: 'classification', h2: 'Are you micro, small or medium?', html: CLASSIFICATION },
    { id: 'help', h2: 'Choose the help you need', html: cards([
      ['Udyam registration', 'Register, correct the classification, link GSTIN and keep the certificate up to date.', '/msme/udyam-registration/'],
      ['Loans and CGTMSE', 'Term loans and working capital without collateral, with a bank-ready project report.', '/msme/loans-cgtmse/'],
      ['Delayed payments and Samadhaan', 'Recover dues from buyers with interest through the Facilitation Council.', '/msme/delayed-payments-samadhaan/'],
      ['The 45-day rule, section 43B(h)', 'For buyers: which payments to suppliers are disallowed, and a checker for your invoices.', '/msme/43bh-payment-rule/'],
      ['MSME compliance', 'MSME-1 returns for companies, Udyam updates, GeM seller registration and licences.', '/msme/compliance/'],
      ['Subsidies', 'Central and Tamil Nadu schemes identified, applied for and followed up to sanction.', '/government-subsidies/'],
    ]) },
    { id: 'how', h2: 'How we work with MSMEs', html: steps(
      ['A short review', 'Your Udyam details, GST and income tax filings, loans and receivables, in one conversation.'],
      ['Fix the basics', 'Registration and classification corrected, so the benefits apply when you need them.'],
      ['Finance and subsidies', 'Project report or CMA data, bank proposal and scheme application, prepared together so the numbers match.'],
      ['Follow-up', 'With the bank, the District Industries Centre and the Facilitation Council until there is a decision.'],
      ['Year-round', 'Returns, renewals and reminders, from the same team that handles your GST and income tax.'],
    ) },
    { id: 'who', h2: 'Businesses we work with', html: ul('Manufacturers and job workers in SIDCO and private industrial estates around Vellore, Ranipet and Chennai', 'Leather, footwear and engineering units in Ambur, Vaniyambadi, Ranipet and Gudiyatham', 'Contractors and service providers supplying government departments and large companies', 'Food processing, textiles and first-generation entrepreneurs starting a new unit', 'Traders, who can register on Udyam for priority-sector bank lending') },
  ],
  faq: [
    ['Is Udyam registration free?', 'Yes. Registration on the government Udyam portal has no fee. Our fee covers checking the classification, filing it correctly and linking it with your GST and PAN details.'],
    ['Can a trader register as an MSME?', 'Retail and wholesale traders can register on Udyam, but only for priority-sector lending. The delayed-payment protections of the MSMED Act do not apply to them.'],
    ['Does a medium enterprise get the 45-day payment protection?', 'No. The payment time limit, interest on delay and the Facilitation Council are for micro and small enterprises. Section 43B(h) also covers only payments to micro and small enterprises.'],
    ['What can I do if a buyer has not paid for months?', 'If you are a registered micro or small supplier, you can claim the dues with interest through MSME Samadhaan. We review your invoices and acceptance dates first, because the claim runs from those dates.'],
  ],
  related: [['Government subsidies', '/government-subsidies/'], ['Project reports and CMA data', '/project-report-dpr/'], ['Business registration', '/business-registration/']],
},
{
  path: '/msme/udyam-registration/', crumbs: MSME, crumbLabel: 'Udyam Registration',
  title: 'Udyam Registration in Vellore & Chennai | Wealth Bridge',
  description: 'Udyam registration for micro, small and medium enterprises: who can register, documents, classification, GSTIN linking, and updating the certificate every year.',
  eyebrow: 'MSME · Udyam', h1: 'Udyam registration',
  lead: 'Udyam is the government\'s free, PAN-based MSME registration. It takes your Aadhaar, PAN and GST details, classifies you as micro, small or medium, and gives a permanent registration number that banks, buyers and departments ask for.',
  service: { name: 'Udyam registration', key: 'business' }, waTopic: 'Udyam registration',
  sections: [
    { id: 'answer', h2: 'Udyam in brief', html: facts([
      ['Fee', 'None. Registration is free on the official Udyam portal.'],
      ['Who signs in', 'The proprietor, managing partner, director or authorised signatory, with Aadhaar OTP.'],
      ['Based on', 'PAN, with investment and turnover read from income tax and GST records.'],
      ['Validity', 'Permanent, with details updated online; classification is reviewed each year from your returns.'],
    ]) },
    { id: 'who', h2: 'Who can register', html: ul('Proprietorships, partnership firms, LLPs, companies, cooperative societies, trusts and HUFs engaged in manufacturing or services', 'Retail and wholesale traders, for priority-sector lending only', 'Units without GST registration where GST is not compulsory for them; a GSTIN is linked when it is obtained', 'Informal micro units without PAN or GST, through the Udyam Assist Platform with a bank or facilitating agency') },
    { id: 'classification', h2: 'How the category is decided', html: CLASSIFICATION },
    { id: 'documents', h2: 'What we need from you', html: ul('Aadhaar of the proprietor, managing partner or authorised director, with the mobile number linked to it', 'PAN of the enterprise and its GSTIN, if registered', 'Bank account details and the date the business started', 'Main activity, with the NIC codes for each product or service', 'Number of employees, and investment in plant, machinery or equipment') },
    { id: 'mistakes', h2: 'Mistakes that cost benefits', html: ul('<strong>Wrong activity.</strong> A manufacturer registered as a trader loses the delayed-payment protection.', '<strong>Missing NIC codes.</strong> Some schemes and tenders check that your product code is on the certificate.', '<strong>GSTIN not linked.</strong> Buyers and banks cannot verify the registration against your GST profile.', '<strong>Old Udyog Aadhaar only.</strong> The earlier Udyog Aadhaar memorandum is no longer valid; it must be moved to Udyam.', '<strong>Classification not checked.</strong> Growth can move you to a higher category; benefits tied to micro or small status may change.') },
  ],
  faq: [
    ['How long does Udyam registration take?', 'The certificate is usually generated soon after the form is submitted with Aadhaar OTP verification. Most of the time is spent getting the activity and NIC codes right before filing.'],
    ['Do I need to renew Udyam every year?', 'No renewal is needed, but details should be kept up to date. Investment and turnover are updated from your income tax and GST filings, which can change your category.'],
    ['Can I have more than one Udyam registration?', 'No. One enterprise, identified by its PAN, has one Udyam registration. Additional units and activities are added to the same registration.'],
  ],
  related: [['MSME support', '/msme/'], ['Loans and CGTMSE', '/msme/loans-cgtmse/'], ['GST registration', '/business-registration/']],
},
{
  path: '/msme/loans-cgtmse/', crumbs: MSME, crumbLabel: 'MSME Loans & CGTMSE',
  title: 'MSME Loans & CGTMSE Collateral-Free Loans | Wealth Bridge',
  description: 'Collateral-free term loans and working capital for micro and small enterprises under CGTMSE, with a bank-ready project report, CMA data and follow-up with the bank.',
  eyebrow: 'MSME · Finance', h1: 'MSME loans without collateral under CGTMSE',
  lead: 'The Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE) guarantees eligible bank loans, so the bank can lend without property or third-party security. The guarantee helps, but the bank still decides on the project. We prepare the proposal it needs to say yes.',
  service: { name: 'MSME loans and CGTMSE', key: 'project-report' }, waTopic: 'an MSME loan',
  sections: [
    { id: 'answer', h2: 'CGTMSE in brief', html: facts([
      ['For', 'New and existing micro and small enterprises, in manufacturing, services and retail trade, through member banks and NBFCs.'],
      ['Loan limit', 'Guarantee cover for loans up to ₹10 crore per borrower (from 1 April 2025).'],
      ['Security', 'No collateral or third-party guarantee for the covered loan. The assets created from the loan are charged to the bank.'],
      ['Cost', 'An annual guarantee fee, usually passed on to the borrower; the rate depends on loan size and category.'],
    ]) },
    { id: 'eligible', h2: 'Who is eligible', html: ul('Micro and small enterprises with Udyam registration', 'Term loans for machinery, equipment and premises, and working capital limits', 'Loans from banks and financial institutions registered with CGTMSE', 'A viable project: the guarantee does not replace the bank\'s own credit appraisal') },
    { id: 'papers', h2: 'What the bank will ask for', html: steps(
      ['Project report', 'Cost of project, means of finance, capacity, sales assumptions and repayment. <a href="/project-report-dpr/">Project reports and CMA data</a>'],
      ['CMA data', 'Projected balance sheets, profit and loss and fund flow, with ratios such as DSCR and current ratio.'],
      ['KYC and registrations', 'Udyam, GST, PAN and address proof for the unit and the promoters.'],
      ['Financial history', 'Two to three years of income tax returns, audited accounts and bank statements, for an existing unit.'],
      ['Quotations', 'For machinery and civil work, from the suppliers you intend to use.'],
    ) },
    { id: 'schemes', h2: 'Combine the loan with a subsidy', html: '<p>A CGTMSE loan can often be paired with a capital subsidy or interest subvention, for example under PMEGP, or Tamil Nadu schemes for new and first-generation entrepreneurs administered through the District Industries Centre. The subsidy usually goes into the loan account, so the project report and the scheme application must use the same figures. We prepare both together. <a href="/government-subsidies/">Central and Tamil Nadu subsidies</a></p>' },
  ],
  faq: [
    ['Can a bank still ask for collateral on a CGTMSE loan?', 'For the portion covered by the guarantee, the scheme is designed so that no collateral or third-party guarantee is needed. If a bank asks for security, we help you raise it with the branch and check whether the loan has been covered under CGTMSE.'],
    ['Is CGTMSE available for a new business?', 'Yes. New enterprises are eligible, provided the project is viable and the promoters meet the bank\'s requirements. A well-prepared project report matters more for a new unit.'],
    ['Who pays the guarantee fee?', 'The fee is paid to CGTMSE by the lender and is usually recovered from the borrower. Ask the bank for the rate on your loan amount before you accept the sanction.'],
  ],
  related: [['Project reports and CMA data', '/project-report-dpr/'], ['Government subsidies', '/government-subsidies/'], ['Udyam registration', '/msme/udyam-registration/']],
},
{
  path: '/msme/delayed-payments-samadhaan/', crumbs: MSME, crumbLabel: 'Delayed Payments & Samadhaan',
  title: 'MSME Delayed Payment Recovery: Samadhaan | Wealth Bridge',
  description: 'Recover delayed payments from buyers under the MSMED Act: the 45-day limit, compound interest at three times the bank rate, and claims through MSME Samadhaan.',
  eyebrow: 'MSME · Recovery', h1: 'Recovering delayed payments through MSME Samadhaan',
  lead: 'If you are a registered micro or small supplier, the law gives you a deadline, an interest rate and a forum. Buyers must pay within 45 days at most. After that, compound interest runs at three times the RBI bank rate, and you can refer the dispute to the MSE Facilitation Council through the MSME Samadhaan portal.',
  service: { name: 'MSME delayed payment recovery', key: 'business' }, waTopic: 'a delayed MSME payment',
  sections: [
    { id: 'answer', h2: 'The rule in brief', html: facts([
      ['Time limit', 'The date agreed in writing, never more than 45 days from acceptance of the goods or services. With no written agreement, 15 days.'],
      ['Interest', 'Compound interest with monthly rests at three times the bank rate notified by the RBI, from the due date.'],
      ['Who is protected', 'Micro and small manufacturers and service providers registered on Udyam. Not medium enterprises, and not traders.'],
      ['Forum', 'The Micro and Small Enterprises Facilitation Council of the state where the supplier is located, reached through MSME Samadhaan.'],
    ]) },
    { id: 'process', h2: 'How a claim moves', html: steps(
      ['Check the claim', 'Udyam registration date, invoices, acceptance or delivery dates, and any written payment terms.'],
      ['Demand and interest', 'A demand letter to the buyer with the interest calculated invoice by invoice.'],
      ['Application on Samadhaan', 'Filed online with the invoices, proof of delivery and correspondence.'],
      ['Conciliation', 'The Council first tries to settle the dispute between you and the buyer.'],
      ['Arbitration and award', 'If conciliation fails, the Council arbitrates or refers the matter to arbitration and passes an award.'],
    ) },
    { id: 'deposit', h2: 'Why buyers usually settle', html: '<p>A buyer who wants to challenge the Council\'s award in court must first deposit 75% of the amount awarded. Interest also keeps running at three times the bank rate. And under <a href="/msme/43bh-payment-rule/">section 43B(h)</a>, a buyer cannot claim the unpaid purchase as an expense for income tax until it is paid. Together, these give a registered supplier real leverage.</p>' },
    { id: 'evidence', h2: 'Evidence that decides these cases', html: ul('Udyam registration that was in place when the supply was made', 'Purchase orders, contracts or emails showing the agreed payment terms', 'Invoices and delivery challans or e-way bills, with acknowledgement of receipt', 'Ledger confirmation or account statements showing what is outstanding', 'Correspondence about quality complaints or rejections, if any') },
  ],
  faq: [
    ['Can I claim interest even if the buyer has now paid the principal?', 'Yes. Interest under the MSMED Act is due for the period of delay, even if the principal was paid late. The claim can be for interest alone.'],
    ['I registered on Udyam after the supply. Am I protected?', 'Generally, the protection applies to supplies made after you registered. Supplies made before registration are usually not covered. We check the dates invoice by invoice.'],
    ['Does the buyer have to be in Tamil Nadu?', 'No. The application goes to the Facilitation Council of the state where the supplier is located, and the buyer can be anywhere in India.'],
  ],
  related: [['Section 43B(h): the 45-day rule', '/msme/43bh-payment-rule/'], ['Udyam registration', '/msme/udyam-registration/'], ['MSME support', '/msme/']],
},
{
  path: '/msme/43bh-payment-rule/', crumbs: MSME, crumbLabel: 'Section 43B(h)',
  title: 'Section 43B(h): MSME 45-Day Payment Rule | Wealth Bridge',
  description: 'Section 43B(h) explained for buyers: payments to micro and small suppliers beyond 15 or 45 days are allowed only when paid. Includes a free due-date checker.',
  eyebrow: 'MSME · Income tax', h1: 'Section 43B(h): the 45-day rule for paying MSME suppliers',
  lead: 'If your business buys from a micro or small enterprise and pays after the time allowed under the MSMED Act, the expense is not allowed in that year. It is allowed only in the year you actually pay. Use the checker below to see the due date for an invoice.',
  service: { name: 'Section 43B(h) review', key: 'itr' }, waTopic: 'section 43B(h)',
  sections: [
    { id: 'answer', h2: 'The rule in brief', html: facts([
      ['Applies to', 'Amounts payable to micro and small enterprises registered on Udyam as manufacturers or service providers.'],
      ['Time allowed', 'The agreed date, not more than 45 days from acceptance; 15 days if there is no written agreement.'],
      ['If paid late', 'The expense is disallowed in the year of purchase and allowed in the year it is actually paid.'],
      ['In force', 'From assessment year 2024-25 (financial year 2023-24) under the Income-tax Act, 1961. The Income-tax Act, 2025 keeps the actual-payment rule for tax year 2026-27 onwards.'],
    ]) },
    { id: 'checker', h2: 'Check an invoice', html: `<form class="tool tool-wide" id="t-43bh" onsubmit="return false">
<p class="tool-note">Indicative only. Enter the date you accepted the goods or services (or the date of delivery, if you did not object within 15 days).</p>
<label for="bh-acc">Date of acceptance</label><input id="bh-acc" type="date" value="2026-03-10">
<fieldset><legend>Payment terms</legend><label class="check"><input type="radio" name="bh-terms" value="none" checked> No written agreement (15 days)</label><label class="check"><input type="radio" name="bh-terms" value="agreed"> Agreed in writing</label></fieldset>
<label for="bh-days">Days agreed in writing (maximum 45)</label><input id="bh-days" type="number" min="1" max="45" value="45" inputmode="numeric">
<label for="bh-paid">Date paid, or expected to be paid</label><input id="bh-paid" type="date" value="2026-04-20">
<div class="tool-out" aria-live="polite" id="bh-out"></div>
<button class="btn btn-sm tool-calc" type="submit">Check</button></form>` },
    { id: 'who', h2: 'Who it affects', html: ul('Businesses that claim purchases and expenses on actual books of account, including companies, firms and proprietors', 'Payments to suppliers who are registered micro or small enterprises on the date of supply', 'Not payments to medium enterprises, and not payments to traders registered on Udyam, because the MSMED Act payment provisions do not cover them', 'Businesses on presumptive taxation who do not claim individual expenses are not practically affected') },
    { id: 'yearend', h2: 'What to do before 31 March', html: steps(
      ['Identify MSE suppliers', 'Ask suppliers for their Udyam certificate and record the category and activity in your vendor master.'],
      ['List open invoices', 'For each MSE supplier, the acceptance date, the agreed terms and the due date.'],
      ['Pay or plan', 'Invoices whose due date falls before 31 March must be paid by then to keep the deduction for this year.'],
      ['Report correctly', 'The tax audit report asks for payments to MSEs beyond the time limit, and companies also file MSME-1.'],
    ) },
  ],
  faq: [
    ['If an invoice dated in March is due in April and I pay on time in April, is it disallowed?', 'No. If the payment is made within the time allowed under the MSMED Act, the deduction is allowed in the year of purchase even though the payment falls in the next year.'],
    ['Does the relief for paying before the return due date apply?', 'No. For most items in section 43B, payment before the return due date is enough. That relief does not apply to clause (h): a late payment is allowed only in the year it is made.'],
    ['How do I know if a supplier is a micro or small enterprise?', 'Ask for the Udyam registration certificate and check the category and activity on it. Keep a copy in your records, and check again each year, as categories can change.'],
  ],
  related: [['Delayed payments and Samadhaan', '/msme/delayed-payments-samadhaan/'], ['MSME compliance and MSME-1', '/msme/compliance/'], ['Income tax return filing', '/income-tax-return-filing/']],
  scripts: ['/src/calculators.js'],
},
{
  path: '/msme/compliance/', crumbs: MSME, crumbLabel: 'MSME Compliance',
  title: 'MSME Compliance: MSME-1, Udyam Updates & GeM | Wealth Bridge',
  description: 'MSME compliance on one desk: MSME-1 half-yearly returns for companies, Udyam updates, GeM seller registration, trade licence, FSSAI and Import Export Code.',
  eyebrow: 'MSME · Compliance', h1: 'MSME compliance: MSME-1, Udyam updates and GeM',
  lead: 'Being an MSME, or buying from one, brings a few filings of its own. We track them alongside your GST, income tax and company filings, so the same team keeps everything consistent.',
  service: { name: 'MSME compliance', key: 'corporate' }, waTopic: 'MSME compliance',
  sections: [
    { id: 'answer', h2: 'Filings at a glance', html: table(['Filing', 'Who', 'When'], [
      ['MSME-1', 'Companies with dues to micro or small suppliers outstanding beyond 45 days', 'Half-yearly: by 30 April (October to March) and 31 October (April to September)'],
      ['Udyam update', 'Every registered MSME', 'When activity, address, units or ownership change'],
      ['Tax audit disclosure', 'Businesses under tax audit', 'With the tax audit report: amounts due to MSEs and payments beyond the time limit'],
      ['GeM seller profile', 'MSMEs selling to government buyers', 'At registration, and when catalogue, turnover or documents change'],
    ]) },
    { id: 'msme1', h2: 'MSME-1 for companies', html: '<p>Every company that has received goods or services from a micro or small enterprise and has not paid within 45 days must file MSME-1 with the Registrar of Companies, listing the supplier, the amount and the reason for delay. The return is half-yearly. It is built from the same vendor data used for <a href="/msme/43bh-payment-rule/">section 43B(h)</a>, so we prepare the two together and reconcile them with the books. <a href="/corporate-compliance/">Company compliance</a></p>' },
    { id: 'gem', h2: 'Selling to government on GeM', html: ul('Seller registration on the Government e-Marketplace with Udyam, PAN and GST details', 'Catalogue and product listing in the correct categories', 'Vendor assessment where the category requires it', 'Preferences for MSEs in public procurement, such as exemption from earnest money deposit where the tender allows') },
    { id: 'licences', h2: 'Other registrations we handle', html: ul('Trade licence from the local body', 'FSSAI registration or licence for food businesses', 'Import Export Code from the DGFT', 'Factory and pollution control consents through the right consultant, coordinated with your project timeline', '<a href="/business-registration/">Company, LLP and GST registration</a>') },
  ],
  faq: [
    ['Does MSME-1 apply to proprietorships and firms?', 'No. MSME-1 is a Companies Act return, so it applies only to companies. Firms and proprietors still disclose MSME dues in the tax audit report where an audit applies.'],
    ['What if we have no overdue MSME payments?', 'MSME-1 is required only when dues to micro or small suppliers are outstanding beyond 45 days. Keep the working that shows there were none.'],
  ],
  related: [['Section 43B(h)', '/msme/43bh-payment-rule/'], ['Corporate compliance', '/corporate-compliance/'], ['MSME support', '/msme/']],
},
];
