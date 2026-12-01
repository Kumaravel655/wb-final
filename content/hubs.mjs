// Service hub pages. Legal statements are checked against content/LEGAL-FACTS.md.
const ul = (...items) => `<ul class="ticks">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const cards = (list) => `<div class="link-cards">${list.map(([h, p, u]) => `<a class="link-card" href="${u}"><strong>${h}</strong><span>${p}</span></a>`).join('')}</div>`;

export const ROLES_TABLE = `<div class="table-scroll"><table class="ledger roles"><thead><tr><th scope="col">Stage</th><th scope="col">What Wealth Bridge does</th><th scope="col">Who appears</th></tr></thead><tbody>
<tr><th scope="row">Notice and reply</th><td data-label="What we do">Read the notice, check limitation and jurisdiction, reconcile the figures, draft the reply and its annexures, and file it on the portal.</td><td data-label="Who appears">Our team, as your authorised representative where the law permits it. Otherwise you sign and file the reply we prepare.</td></tr>
<tr><th scope="row">Personal hearing and assessment</th><td data-label="What we do">Hearing notes, written submissions, documentary evidence and follow-up replies.</td><td data-label="Who appears">Authorised representative, as permitted by section 288 of the Income-tax Act or section 116 of the CGST Act.</td></tr>
<tr><th scope="row">First appeal</th><td data-label="What we do">Grounds of appeal, statement of facts, pre-deposit computation, paper book and written submissions.</td><td data-label="Who appears">Authorised representative eligible under the applicable law.</td></tr>
<tr><th scope="row">Tribunal (ITAT or GSTAT)</th><td data-label="What we do">Appeal memorandum, paper book, case-law compilation, stay applications and coordination.</td><td data-label="Who appears">An authorised representative or an advocate, depending on eligibility under the law and the Tribunal's rules for that matter.</td></tr>
<tr><th scope="row">High Court appeal or writ petition</th><td data-label="What we do">Chronology, facts, computations, the record of proceedings and document sets for your advocate.</td><td data-label="Who appears">An advocate enrolled with the Bar Council files and argues the case. We work alongside your advocate.</td></tr>
</tbody></table></div><p class="table-note">We do not claim rights of audience that we do not hold. Before you engage us, we confirm in writing who will appear at each stage of your matter.</p>`;

export const hubs = [
{
  path: '/income-tax/', crumbLabel: 'Income Tax', image: 'photo/returns-wide', imageAlt: 'Calculator resting on ledger sheets of figures',
  title: 'Income Tax Consultant in Vellore & Chennai | Wealth Bridge',
  description: 'Income tax returns, scrutiny and faceless assessment, demand, rectification, stay of demand, and CIT(A), ITAT and High Court appeal support in Vellore and Chennai.',
  eyebrow: 'Income Tax Services', h1: 'Income tax: from the return to the last appeal',
  lead: 'One team handles your return, the notices that follow it and, where needed, the appeal. We work for salaried individuals, professionals, firms, companies, trusts and cooperative societies across Tamil Nadu.',
  service: { name: 'Income tax consulting', key: 'it-notice' }, waTopic: 'income tax',
  sections: [
    { id: 'law', h2: 'Which law applies to your year', html: '<p>The Income-tax Act, 2025 came into force on 1 April 2026 and introduced the "tax year" in place of the previous year and assessment year. Its repeal and savings clause, section 536, keeps proceedings for assessment year 2026-27 and earlier under the Income-tax Act, 1961, whether they were pending on 1 April 2026 or started later. A notice for an older year is therefore read against the 1961 Act, and a notice for tax year 2026-27 onwards against the 2025 Act. We check this first on every matter, because section numbers, forms and time limits differ.</p><p><a class="text-link" href="/insights/income-tax-act-2025-which-act-applies/">Read: which Act governs your notice or appeal</a></p>' },
    { id: 'compliance', h2: 'Returns and compliance', html: cards([
      ['Income tax return filing', 'Individuals, firms, LLPs, companies, trusts and cooperative societies, with advance tax planning.', '/income-tax-return-filing/'],
      ['Tax audit readiness', 'Books, schedules and the information your tax auditor needs for the audit report, prepared in time for the due date.', '/accounting-bookkeeping/'],
      ['Corporate tax compliance', 'Company returns, advance tax, MAT and regime choices, TDS on payments, and reconciliation with Form 26AS and the AIS.', '/income-tax-return-filing/'],
      ['TDS and TCS', 'Quarterly returns, certificates, lower deduction applications and default notices.', '/tds-tcs-compliance/'],
    ]) },
    { id: 'assessment', h2: 'Assessment, notices and demand', html: ul(
      '<strong>Scrutiny notices.</strong> Notices for scrutiny and enquiry under sections 143(2) and 142(1) of the 1961 Act, answered with reconciled figures and documents. <a href="/income-tax-notice-reply/">Notice reply</a>',
      '<strong>Faceless assessment.</strong> Proceedings under section 144B run entirely on the e-filing portal. Responses, adjournment requests and video hearings are handled there.',
      '<strong>Reassessment.</strong> Show cause notices under section 148A, checked against the time limits in section 149 before a reply is filed. <a href="/insights/reassessment-notice-time-limits/">Time limits explained</a>',
      '<strong>Demand and adjustments.</strong> Intimations under section 143(1), outstanding demands, refund adjustments and responses on the portal.',
      '<strong>Rectification.</strong> Applications under section 154 for mistakes apparent from the record, such as missed credits or arithmetic errors.',
      '<strong>Stay of demand.</strong> Applications under section 220(6) while an appeal is pending, usually against payment of 20% of the disputed demand under CBDT guidance. <a href="/insights/stay-of-income-tax-demand/">How a stay works</a>',
    ) },
    { id: 'appeals', h2: 'Appeals and higher forums', html: cards([
      ['First appeal: CIT(A) / JCIT(A)', 'Form 35 under section 246A of the 1961 Act, or sections 356 to 360 of the 2025 Act, filed within 30 days.', '/income-tax-appeals/'],
      ['Income Tax Appellate Tribunal', 'Appeals under section 253, filed within two months from the end of the month in which the order is communicated.', '/income-tax-tribunal/'],
      ['High Court appeals', 'Appeals under section 260A on a substantial question of law, within 120 days, filed by your advocate with our case preparation.', '/income-tax-high-court-appeals/'],
      ['Writ petitions', 'Challenges under Article 226 of the Constitution where an order is without jurisdiction or breaches natural justice. We prepare the record for your advocate.', '/income-tax-high-court-appeals/#writ'],
    ]) },
    { id: 'roles', h2: 'Our role at each stage', html: ROLES_TABLE },
  ],
  faq: [
    ['I received an income tax notice. What should I do first?', 'Note the date of the notice and the response date, then check which assessment year it relates to. Do not ignore it or reply in a hurry without the figures. Send it to us and we will tell you what it asks for and how long you have.'],
    ['Do you handle faceless assessments?', 'Yes. Faceless proceedings are conducted on the income tax e-filing portal, and we prepare and file responses and attend video hearings where they are granted.'],
    ['Can you represent me before the Tribunal or the High Court?', 'Before the Tribunal, representation is by an authorised representative or an advocate, depending on eligibility. High Court matters are filed and argued by an advocate. We prepare the case and work alongside your advocate. We confirm the arrangement in writing before we start.'],
  ],
  related: [['Tax litigation', '/tax-litigation/'], ['GST services', '/gst-services/'], ['Income tax notice reply', '/income-tax-notice-reply/'], ['Insights', '/insights/']],
},
{
  path: '/gst-services/', crumbLabel: 'GST Services', image: 'photo/about-desk', imageAlt: 'Laptop showing a spreadsheet and charts beside a calculator and printed statements',
  title: 'GST Consultant: Returns, Notices & Appeals | Wealth Bridge',
  description: 'GST registration, GSTR-1, 3B, 9 and 9C, reconciliation, replies to ASMT-10, REG-03, DRC-01A and DRC-01, Section 107 appeals, GSTAT and High Court support.',
  eyebrow: 'GST Services', h1: 'GST compliance and GST disputes, under one roof',
  lead: 'Registration and returns kept clean, so fewer notices arrive. When a notice does arrive, it is answered with reconciled figures by the same team that knows your books.',
  service: { name: 'GST consulting', key: 'gst-notice' }, waTopic: 'GST',
  sections: [
    { id: 'compliance', h2: 'Registration and returns', html: ul(
      '<strong>GST registration</strong>, amendments, and replies to REG-03 notices that seek clarification or documents on a registration application.',
      '<strong>Return filing.</strong> GSTR-1, GSTR-3B, IFF and QRMP returns, and GSTR-4 for composition dealers. <a href="/gst-return-filing/">GST return filing</a>',
      '<strong>Annual return.</strong> GSTR-9, and GSTR-9C (a self-certified reconciliation) where aggregate turnover exceeds ₹5 crore. Small taxpayers up to ₹2 crore have been exempted year by year (for FY 2024-25, by Notification 15/2025-Central Tax). For FY 2025-26 the due date is 31 December 2026, unless extended. <a href="/insights/gstr-9-gstr-9c-fy-2025-26/">GSTR-9 and 9C explained</a>',
      '<strong>Reconciliation.</strong> GSTR-2B against purchase books, GSTR-1 against GSTR-3B, and e-invoice and e-way bill data against returns. The input tax credit cut-off under section 16(4) is checked before the year closes.',
      '<strong>Reverse charge.</strong> Supplies under section 9(3) and 9(4), such as legal services, goods transport agency services and specified rentals, with self-invoicing and tax paid in cash.',
      '<strong>Refunds.</strong> Applications under section 54 for exports, inverted duty structure and excess payment, and replies to deficiency memos and refund show cause notices.',
    ) },
    { id: 'notices', h2: 'Notices and proceedings', html: cards([
      ['ASMT-10 scrutiny', 'Discrepancies found on scrutiny of returns under section 61, answered in ASMT-11 with reconciliations.', '/gst-notice-reply/#asmt-10'],
      ['DRC-01A and DRC-01', 'Pre-notice intimations and show cause notices under sections 73, 74 or 74A, depending on the financial year.', '/gst-notice-reply/#drc'],
      ['Audit assistance', 'Departmental audit under section 65: document sets, reconciliations, and replies to audit observations.', '/gst-notice-reply/#audit'],
      ['Adjudication and assessment', 'Personal hearings, written submissions and evidence before the adjudicating authority.', '/tax-litigation/#gst-adjudication'],
      ['Demand and recovery', 'DRC-07 demands, ledger blocking under rule 86A, and recovery action, with options to pay, contest or seek a stay.', '/tax-litigation/#recovery'],
      ['Input tax credit disputes', 'Credit denied for supplier default, section 17(5) restrictions, time limits or mismatch with GSTR-2B.', '/tax-litigation/#itc'],
    ]) },
    { id: 'appeals', h2: 'Appeals', html: cards([
      ['First appeal: Section 107', 'Within three months of the order, after paying the admitted amount and 10% of the disputed tax.', '/gst-appeals/'],
      ['GST Appellate Tribunal', 'Appeals under section 112 with a further pre-deposit of 10% of the disputed tax. The Tribunal is now functioning.', '/gst-tribunal-appeals/'],
      ['High Court appeals and writs', 'Appeals under section 117 and writ petitions under Article 226, filed by your advocate with our case preparation.', '/gst-high-court-appeals/'],
    ]) },
    { id: 'roles', h2: 'Our role at each stage', html: ROLES_TABLE },
  ],
  faq: [
    ['Is GSTR-9 compulsory for my business?', 'The government has exempted regular taxpayers with aggregate turnover up to ₹2 crore by notification, one year at a time; for FY 2024-25 the exemption is in Notification 15/2025-Central Tax. Above ₹5 crore, GSTR-9C is also required. Check the notification for the year concerned before deciding not to file.'],
    ['Who signs a GST notice reply?', 'The reply is filed from your login. We draft it, prepare the annexures and file it with your authorisation, and as a GST Practitioner we can appear as your authorised representative where section 116 permits.'],
    ['How much must I pay to file a GST appeal?', 'For a first appeal under section 107, the full amount you admit plus 10% of the disputed tax, capped at ₹20 crore each under CGST and SGST. A further 10% is payable for an appeal to the GST Appellate Tribunal.'],
  ],
  related: [['GST litigation', '/tax-litigation/#gst'], ['GST notice reply', '/gst-notice-reply/'], ['GST consultant in Vellore', '/gst-consultant-vellore/'], ['Income tax', '/income-tax/']],
},
{
  path: '/tax-litigation/', crumbLabel: 'Tax Litigation', image: 'photo/notices-wide', imageAlt: 'A person filling in a printed form on a clipboard',
  title: 'Tax Litigation: Income Tax & GST Disputes | Wealth Bridge',
  description: 'Income tax and GST litigation support from notice to High Court: replies, adjudication, first appeals, ITAT and GSTAT appeals, and writ case preparation.',
  eyebrow: 'Tax Litigation', h1: 'Tax disputes handled with method, from the first notice to the High Court',
  lead: 'Most tax disputes are won or lost on the record built at the notice stage. We build that record carefully, keep every limitation date in view, and stay with the matter through each appeal.',
  service: { name: 'Tax litigation support', key: 'tribunal' }, waTopic: 'a tax dispute', ctaLabel: 'Discuss your matter',
  enquiryHeading: 'Received an income tax or GST notice?',
  sections: [
    { id: 'approach', h2: 'How we approach a dispute', html: '<ol class="steps"><li><strong>Limitation first</strong>Every order and notice is logged with its reply or appeal deadline, the deposit needed and the forum.</li><li><strong>Jurisdiction and procedure</strong>We check whether the notice was issued in time, by the right authority, under the right Act and with the required approval. Procedural defects often decide the case.</li><li><strong>The merits, on documents</strong>Reconciliations, ledgers, contracts and third-party confirmations, organised so that an appellate authority can follow them.</li><li><strong>Written submissions</strong>Facts, law and the relevant decisions, cited accurately and with no invented authority.</li><li><strong>Next forum ready</strong>Each stage is prepared so that the record supports the next appeal if one is needed.</li></ol>' },
    { id: 'income-tax', h2: 'Income tax litigation', html: '<div class="table-scroll"><table class="ledger"><thead><tr><th scope="col">Forum</th><th scope="col">Provision (1961 Act)</th><th scope="col">Time limit</th></tr></thead><tbody>'
      + '<tr><th scope="row"><a href="/income-tax-notice-reply/">Assessment and scrutiny</a></th><td data-label="Provision">Sections 142(1), 143(2) and 144B (faceless)</td><td data-label="Time limit">As stated in each notice</td></tr>'
      + '<tr><th scope="row"><a href="/insights/reassessment-notice-time-limits/">Reassessment</a></th><td data-label="Provision">Sections 148A, 148 and 149</td><td data-label="Time limit">Notice within 3 years and 3 months from end of the AY; 5 years and 3 months where escaped income is ₹50 lakh or more</td></tr>'
      + '<tr><th scope="row"><a href="/income-tax-appeals/">First appeal: CIT(A) / JCIT(A)</a></th><td data-label="Provision">Sections 246A and 249, Form 35</td><td data-label="Time limit">30 days from service of the order or demand notice</td></tr>'
      + '<tr><th scope="row"><a href="/income-tax-tribunal/">Appellate Tribunal</a></th><td data-label="Provision">Section 253, Form 36</td><td data-label="Time limit">Two months from the end of the month in which the order is communicated</td></tr>'
      + '<tr><th scope="row"><a href="/income-tax-high-court-appeals/">High Court appeal</a></th><td data-label="Provision">Section 260A</td><td data-label="Time limit">120 days from receipt of the Tribunal order</td></tr>'
      + '<tr><th scope="row"><a href="/income-tax-high-court-appeals/#writ">Writ petition</a></th><td data-label="Provision">Article 226 of the Constitution</td><td data-label="Time limit">No fixed period, but delay can defeat the petition</td></tr>'
      + '</tbody></table></div><p class="table-note">For tax year 2026-27 onwards, the corresponding provisions are in the Income-tax Act, 2025: first appeals in sections 356 to 360, the Tribunal in sections 361 to 364, and the High Court and Supreme Court in sections 365 to 368.</p>' },
    { id: 'gst', h2: 'GST litigation', html: '<div class="table-scroll"><table class="ledger"><thead><tr><th scope="col">Stage</th><th scope="col">Provision (CGST Act)</th><th scope="col">Time limit or deposit</th></tr></thead><tbody>'
      + '<tr><th scope="row"><a href="/gst-notice-reply/">Show cause notice</a></th><td data-label="Provision">Sections 73 and 74 (to FY 2023-24); 74A (FY 2024-25 onwards)</td><td data-label="Time limit">Reply within the period stated in the notice</td></tr>'
      + '<tr><th scope="row"><a href="#gst-adjudication">Adjudication</a></th><td data-label="Provision">Personal hearing under section 75(4)</td><td data-label="Time limit">Order in DRC-07</td></tr>'
      + '<tr><th scope="row"><a href="/gst-appeals/">First appeal</a></th><td data-label="Provision">Section 107, Form APL-01</td><td data-label="Time limit">3 months; pre-deposit of admitted amount plus 10% of disputed tax</td></tr>'
      + '<tr><th scope="row"><a href="/gst-tribunal-appeals/">GST Appellate Tribunal</a></th><td data-label="Provision">Section 112, Form APL-05</td><td data-label="Time limit">3 months; further 10% of disputed tax</td></tr>'
      + '<tr><th scope="row"><a href="/gst-high-court-appeals/">High Court</a></th><td data-label="Provision">Section 117 appeal; Article 226 writ</td><td data-label="Time limit">180 days from the State Bench order for a section 117 appeal</td></tr>'
      + '</tbody></table></div>' },
    // Merged from the former /gst-litigation/ page (301-redirected here).
    { id: 'gst-adjudication', h2: 'GST adjudication', html: '<p>A show cause notice under section 73, 74 or 74A is decided by the adjudicating authority after your reply and a personal hearing. The order is issued with a summary in DRC-07. The adjudication stage is where evidence is easiest to place on record, so we file reconciliations, contracts, transport documents and supplier confirmations here, not later.</p>' },
    { id: 'itc', h2: 'GST input tax credit disputes', html: ul('Credit denied because the supplier did not file returns or pay tax', 'Mismatch between GSTR-3B claims and GSTR-2B', 'Restrictions under section 17(5), such as motor vehicles, works contracts and goods lost or written off', 'The time limit for availing credit under section 16(4)', 'Reversal for non-payment to suppliers within 180 days') },
    { id: 'recovery', h2: 'GST demand, recovery and ledger blocking', html: '<p>After an order, recovery can follow through bank attachment and other measures under section 79. Filing an appeal with the pre-deposit stays recovery of the balance. Blocking of the electronic credit ledger under rule 86A must be supported by reasons to believe and lapses after one year. We respond quickly when recovery starts, because the order of steps affects your position.</p>' },
    // Merged from the former /notices-and-appeals/ page (301-redirected here).
    { id: 'other-laws', h2: 'Companies Act and PF &amp; ESI notices', html: cards([
      ['Companies Act and ROC notices', 'ROC notices, adjudication of defaults, compounding and restoration of struck-off companies: replies, filings and hearing support.', '/companies-act-roc-compliance/'],
      ['PF and ESI inquiries', 'Inspections, determination of dues under section 7A, damages and interest, and ESI assessments: record reconciliation, replies and hearing support.', '/pf-esi-compliance/'],
    ]) },
    { id: 'roles', h2: 'Consultancy, drafting, representation and advocacy: who does what', html: ROLES_TABLE },
    { id: 'pathways', h2: 'Start with the matter you have', html: `<div class="link-cards">${[
      ['Income tax notice', 'it-notice'], ['GST notice', 'gst-notice'], ['Income tax appeal', 'it-appeal'], ['GST appeal', 'gst-appeal'], ['Tribunal matter', 'tribunal'], ['High Court tax matter', 'high-court'],
    ].map(([t, k]) => `<a class="link-card" href="/contact/?service=${k}#enquiry" data-track="pathway"><strong>${t}</strong><span>Send the details and we will review the deadline and next step.</span></a>`).join('')}</div>` },
  ],
  faq: [
    ['How quickly can you act on a notice with a close deadline?', 'Tell us the deadline when you contact us. Where the time is too short for a complete reply, we file an adjournment request or an interim reply with reasons, so that the record shows you responded.'],
    ['Do you appear in the High Court?', 'No. High Court appeals and writ petitions are filed and argued by an advocate. We prepare the facts, computations and record, and work alongside your advocate.'],
    ['Can you take over a matter that someone else started?', 'Yes. We need the full record: the notice, every reply filed, hearing notices, orders and portal acknowledgements. We review it before advising on the next step.'],
    ['Is it worth contesting a small GST demand?', 'Sometimes paying is cheaper once the pre-deposits, time and fees are counted. Sometimes the same issue will recur every year, and a small demand is worth contesting to settle it. We give you the numbers both ways.'],
  ],
  related: [['Income tax services', '/income-tax/'], ['GST services', '/gst-services/'], ['Income tax notice reply', '/income-tax-notice-reply/'], ['GST notice reply', '/gst-notice-reply/']],
},
{
  path: '/business-consulting/', crumbLabel: 'Business Consulting', image: 'photo/msme-wide', imageAlt: 'Machine operator at work on a manufacturing floor',
  title: 'Business Consultant in Vellore | Wealth Bridge',
  description: 'Business registration, firms, companies and Section 8 companies, trusts and societies, project reports for bank finance, bookkeeping, MSME and startup advisory.',
  eyebrow: 'Business Consulting', h1: 'Business consulting for founders, MSMEs and institutions',
  lead: 'From choosing the right structure to the project report your bank will read, we help businesses in Vellore, Ranipet, Chennai and across Tamil Nadu start well and grow on sound paperwork.',
  service: { name: 'Business consulting', key: 'business' }, waTopic: 'business consulting',
  sections: [
    { id: 'formation', h2: 'Forming the business', html: cards([
      ['Business registration', 'Proprietorship registrations: GST, Udyam, shop and establishment, professional tax and trade licence.', '/business-registration/'],
      ['Partnership firm and LLP', 'Partnership deeds, registration with the Registrar of Firms, LLP incorporation and LLP agreements.', '/business-registration/'],
      ['Private limited company', 'Name approval, SPICe+ incorporation, DIN, PAN, TAN and the post-incorporation filings.', '/business-registration/'],
      ['Section 8 company', 'Licence and incorporation for charitable or not-for-profit objects, with registration under the Income-tax Act.', '/trusts-societies-cooperatives/'],
      ['Trust and society registration', 'Trust deeds, society bye-laws, registration, and income tax registration and approval.', '/trusts-societies-cooperatives/'],
    ]) },
    { id: 'finance', h2: 'Finance and banking', html: ul(
      '<strong>Project reports for bank finance.</strong> Term loans and working capital, with CMA data, projections, DSCR and break-even analysis. <a href="/project-report-dpr/">Project reports</a>',
      '<strong>Net worth and turnover statements.</strong> Prepared from your records for banks, tenders and visa applications. Where the receiving authority asks for certification by a particular class of professional, we coordinate with an independent professional of your choice.',
      '<strong>Financial statements</strong> for proprietors, firms and societies, ready for lenders and the income tax return.',
      '<strong>Government subsidies.</strong> Central and Tamil Nadu schemes for MSMEs and new entrepreneurs. <a href="/government-subsidies/">Subsidies</a>',
    ) },
    { id: 'running', h2: 'Running the business', html: ul(
      '<strong>Bookkeeping</strong> on Tally or your existing system, with monthly reconciliation and MIS. <a href="/accounting-bookkeeping/">Accounting and bookkeeping</a>',
      '<strong>Business advisory</strong> on structure, costing, pricing and the tax effect of decisions before you take them.',
      '<strong>MSME consultancy.</strong> Udyam, delayed payment rights, cluster schemes and registrations. <a href="/msme/">MSME support</a>',
      '<strong>Startup and incubation advisory.</strong> Structure, DPIIT recognition, early compliance and investor-ready records, drawing on our work with Thiran Innovation Foundation.',
      '<strong>PF and ESI.</strong> Registrations, monthly returns and inspections. <a href="/pf-esi-compliance/">PF and ESI</a>',
    ) },
  ],
  faq: [
    ['Which structure should I choose: proprietorship, partnership, LLP or company?', 'It depends on who owns the business, liability, funding plans, compliance cost and tax. We compare the options for your facts before you register.'],
    ['How long does a project report take?', 'Usually one to two weeks once we have your quotations, past financials and loan details. Banks often return with questions, and we answer them as part of the engagement.'],
  ],
  related: [['Corporate compliance', '/corporate-compliance/'], ['Project reports & CMA data', '/project-report-dpr/'], ['Government subsidies', '/government-subsidies/'], ['MSME support', '/msme/']],
},
{
  path: '/corporate-compliance/', crumbLabel: 'Corporate Compliance', image: 'photo/review-desk-card', imageAlt: 'Reading glasses and a pen resting on printed financial charts',
  title: 'MCA Compliance: AOC-4, MGT-7, DIR-3 KYC | Wealth Bridge',
  description: 'Annual MCA filings for private and one person companies: AOC-4, MGT-7 and MGT-7A, DIR-3 KYC under the three-year cycle, DPT-3, MSME-1 and replies to ROC notices.',
  eyebrow: 'Corporate & MCA Compliance', h1: 'Company law compliance that stays on schedule',
  lead: 'Private limited companies, one person companies and LLPs in Vellore and Chennai rely on us to keep their MCA filings on time and their directors’ records current.',
  service: { name: 'Corporate and MCA compliance', key: 'corporate' }, waTopic: 'MCA compliance',
  sections: [
    { id: 'annual', h2: 'Annual filings', html: '<div class="table-scroll"><table class="ledger"><thead><tr><th scope="col">Form</th><th scope="col">What it is</th><th scope="col">Due</th></tr></thead><tbody>'
      + '<tr><th scope="row">AOC-4</th><td data-label="What it is">Financial statements filed with the Registrar</td><td data-label="Due">Within 30 days of the AGM</td></tr>'
      + '<tr><th scope="row">MGT-7 / MGT-7A</th><td data-label="What it is">Annual return. MGT-7A is the abridged form for one person companies and small companies</td><td data-label="Due">Within 60 days of the AGM</td></tr>'
      + '<tr><th scope="row">ADT-1</th><td data-label="What it is">Intimation of auditor appointment</td><td data-label="Due">Within 15 days of the meeting</td></tr>'
      + '</tbody></table></div><p class="table-note">Late filing of AOC-4 and MGT-7 attracts an additional fee of ₹100 per day with no upper limit. Forms that the rules require to be certified by a practising professional are certified by an independent practitioner engaged for that purpose.</p>' },
    { id: 'kyc', h2: 'DIR-3 KYC: now once every three years', html: '<p>From 31 March 2026, directors file DIR-3 KYC once every three consecutive financial years instead of every year, on or before 30 June, through the DIR-3 KYC web form (Notification G.S.R. 943(E) dated 31 December 2025). A change of mobile number, email address or residential address must still be updated separately. A DIN that misses its KYC is deactivated, which stops the director from signing the company’s forms. We maintain a DIN tracker for every director we look after.</p><p><a class="text-link" href="/insights/dir-3-kyc-three-year-cycle/">Read: the three-year DIR-3 KYC cycle</a></p>' },
    { id: 'returns', h2: 'DPT-3 and MSME-1', html: ul(
      '<strong>DPT-3</strong>: annual return of deposits and of outstanding receipts of money or loans that are not deposits, due by 30 June.',
      '<strong>MSME-1</strong>: a half-yearly return of amounts owed to micro and small enterprises for more than 45 days, due by 30 April and 31 October.',
      '<strong>Event-based filings</strong>: changes of directors (DIR-12), registered office (INC-22), share allotment (PAS-3) and charges (CHG-1).',
    ) },
    { id: 'notices', h2: 'ROC notices and adjudication', html: '<p>Replies to Registrar notices, adjudication proceedings for default, compounding applications and revival of struck-off companies. <a href="/companies-act-roc-compliance/">Companies Act notices and hearings</a></p>' },
  ],
  faq: [
    ['When is the AGM due for FY 2025-26?', 'For most companies, by 30 September 2026. That puts AOC-4 due by late October and MGT-7 by 29 November 2026 where the AGM was held on 30 September.'],
    ['My DIN was deactivated. Can it be restored?', 'Yes. File the DIR-3 KYC web form with the late fee. The DIN is reactivated once the form is approved.'],
  ],
  related: [['Business consulting', '/business-consulting/'], ['Companies Act notices', '/companies-act-roc-compliance/'], ['Compliance calendar', '/compliance-calendar/']],
},
];
