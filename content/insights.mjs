// Insights articles. Every statement of law is checked against content/LEGAL-FACTS.md.
// Do not add case citations unless the full citation has been verified from a law report.
export const CATEGORIES = ['Income Tax', 'GST', 'MSME', 'Tax Litigation', 'Corporate & MCA'];

export const articles = [
{
  slug: 'income-tax-act-2025-which-act-applies', category: 'Income Tax', published: '2026-11-17',
  title: 'Income-tax Act, 2025: Which Act Applies? | Wealth Bridge',
  h1: 'The Income-tax Act, 2025 is in force. Which Act governs your notice or appeal?',
  description: 'The Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026, but proceedings for AY 2026-27 and earlier continue under the old Act. How to tell which law applies.',
  lead: 'Since 1 April 2026, India has two income tax statutes in use at once. The year that a notice relates to tells you which one applies.',
  body: `<h2>What changed on 1 April 2026</h2>
<p>The Income-tax Act, 2025 came into force on 1 April 2026 and repealed the Income-tax Act, 1961. The new Act is shorter and renumbered almost throughout. It also replaces the "previous year" and "assessment year" with a single "tax year". Income earned in the financial year 2026-27 is the first tax year under the new Act.</p>
<h2>The savings clause: section 536</h2>
<p>Section 536 of the 2025 Act repeals the 1961 Act but saves what was done under it. Proceedings pending on 1 April 2026 continue under the 1961 Act. So do proceedings started after that date if they relate to assessment year 2026-27 or an earlier year. In practice:</p>
<ul class="ticks"><li>The return for FY 2025-26 (AY 2026-27) is filed under the 1961 Act.</li><li>A scrutiny, reassessment or penalty notice for AY 2026-27 or any earlier year is governed by the 1961 Act, even if it is issued in 2026 or later.</li><li>Appeals already pending before the CIT(A), the Tribunal or the High Court continue under the 1961 Act.</li><li>Income of tax year 2026-27 onwards, and proceedings for those years, fall under the 2025 Act.</li></ul>
<h2>Where the appeal provisions now sit</h2>
<p>For years governed by the new Act, first appeals to the Joint Commissioner (Appeals) and Commissioner (Appeals) are in sections 356 to 360, appeals to the Appellate Tribunal in sections 361 to 364, and appeals to the High Court and Supreme Court in sections 365 to 368. The structure is familiar; the numbers are not.</p>
<h2>What to check on any notice you receive now</h2>
<ol class="steps"><li><strong>The year</strong>An assessment year up to 2026-27 points to the 1961 Act. A tax year from 2026-27 onwards points to the 2025 Act.</li><li><strong>The section quoted</strong>Make sure it belongs to the Act that governs that year. A notice citing the wrong statute is worth examining closely.</li><li><strong>The time limit</strong>Limitation is worked out under the Act that governs the year.</li></ol>
<p>If you are unsure which law applies to a notice you have received, <a href="/income-tax-notice-reply/">send it to us</a> before you reply.</p>`,
  refs: ['Income-tax Act, 2025: section 536 (repeal and savings); sections 356 to 368 (appeals)', 'Income Tax Department: FAQs on Appeals and Revisions under the Income-tax Act, 2025 (incometax.gov.in)'],
},
{
  slug: 'reassessment-notice-time-limits', category: 'Income Tax', published: '2026-11-17',
  title: 'Reassessment Notice Time Limits | Wealth Bridge',
  h1: 'Reassessment notices: the time limits after the 2024 amendments',
  description: 'From 1 September 2024, a reassessment notice is barred after 3 years and 3 months, or 5 years and 3 months where escaped income is ₹50 lakh or more.',
  lead: 'Before replying to a proposal to reopen an old year, check one thing first: whether the department is still within time.',
  body: `<h2>The procedure</h2>
<p>Reassessment under the Income-tax Act, 1961 begins with a show cause notice under section 148A. It sets out the information suggesting that income has escaped assessment and gives you an opportunity to reply. The Assessing Officer then passes an order deciding whether it is a fit case to reopen. Only after that order can a notice under section 148 be issued, with the approval of the authority specified in section 151.</p>
<h2>Time limits from 1 September 2024</h2>
<p>The Finance (No. 2) Act, 2024 substituted section 149 with effect from 1 September 2024:</p>
<div class="table-scroll"><table class="ledger"><thead><tr><th scope="col">Case</th><th scope="col">Notice under section 148</th></tr></thead><tbody><tr><th scope="row">Ordinary case</th><td data-label="Notice under section 148">Not after 3 years and 3 months from the end of the relevant assessment year</td></tr><tr><th scope="row">Escaped income of ₹50 lakh or more, represented by an asset, expenditure or entry</th><td data-label="Notice under section 148">Not after 5 years and 3 months from the end of the relevant assessment year</td></tr></tbody></table></div>
<p>The extended period was previously ten years. Notices issued, or 148A orders passed, before 1 September 2024 remain governed by the earlier provisions.</p>
<h2>Does the new Act change this?</h2>
<p>Reassessment for assessment year 2026-27 and earlier continues under the 1961 Act because of the savings clause in section 536 of the Income-tax Act, 2025. For later tax years, the new Act’s provisions apply.</p>
<h2>What to do with a 148A notice</h2>
<ul class="ticks"><li>Work out the limitation date for the assessment year concerned before anything else.</li><li>Ask for the information and material relied on if it has not been supplied with the notice.</li><li>Reply on the facts with documents. If the transaction was already disclosed or examined, show where.</li><li>Keep the reply and the order. Both are the foundation of any later challenge.</li></ul>
<p><a href="/income-tax-notice-reply/">We prepare replies to reassessment notices.</a></p>`,
  refs: ['Income-tax Act, 1961: sections 148, 148A, 149 and 151, as substituted by the Finance (No. 2) Act, 2024 with effect from 1 September 2024', 'Income-tax Act, 2025: section 536'],
},
{
  slug: 'stay-of-income-tax-demand', category: 'Tax Litigation', published: '2026-11-17',
  title: 'Stay of Income Tax Demand: The 20% Rule | Wealth Bridge',
  h1: 'Stay of income tax demand while your appeal is pending',
  description: 'How to seek a stay of an income tax demand under section 220(6) during a CIT(A) appeal, the CBDT 20% standard, and stay before the Tribunal under section 254(2A).',
  lead: 'Filing an appeal does not by itself stop recovery of the disputed demand. A stay application does, if it is made properly.',
  body: `<h2>Before the CIT(A): section 220(6)</h2>
<p>While a first appeal is pending, the Assessing Officer may, under section 220(6) of the Income-tax Act, 1961, treat you as not in default for the disputed amount, on conditions he thinks fit. The CBDT’s guidance (Office Memorandum of 29 February 2016, as modified on 31 July 2017) sets the standard condition: payment of 20% of the disputed demand, after which the balance is ordinarily stayed until the appeal is decided.</p>
<p>The same guidance allows a lower or higher payment in particular situations. If the Assessing Officer refuses a reasonable request, you can apply to the Principal Commissioner or Commissioner for review.</p>
<h2>What a good application contains</h2>
<ul class="ticks"><li>The demand, the appeal reference and the date of filing</li><li>The grounds of appeal and why they have a reasonable chance of success, especially where the addition is contrary to a binding decision</li><li>Your financial position, if you seek a payment below 20%</li><li>Proof of the 20% payment, if you are paying it</li></ul>
<h2>Before the Tribunal: section 254(2A)</h2>
<p>When the matter reaches the Appellate Tribunal, the Tribunal may grant a stay for up to 180 days, extendable to 365 days in total. A stay is conditional on the deposit of at least 20% of the tax, interest, fee, penalty or other sum, or furnishing security of an equal amount.</p>
<h2>Under the 2025 Act</h2>
<p>Demands for assessment year 2026-27 and earlier remain governed by the 1961 Act, under the savings clause in section 536 of the Income-tax Act, 2025.</p>
<p><a href="/income-tax-appeals/">We file appeals and stay applications together.</a></p>`,
  refs: ['Income-tax Act, 1961: sections 220(6) and 254(2A)', 'CBDT Office Memorandum F. No. 404/72/93-ITCC dated 29 February 2016, as modified by Office Memorandum dated 31 July 2017'],
},
{
  slug: 'income-tax-appeal-time-limits', category: 'Tax Litigation', published: '2026-11-17',
  title: 'Income Tax Appeal Time Limits | Wealth Bridge',
  h1: 'Income tax appeal time limits, forum by forum',
  description: 'Time limits for income tax appeals: 30 days to the CIT(A), two months from month-end to the Tribunal, 120 days to the High Court, with condonation of delay.',
  lead: 'The most common reason a good income tax appeal fails is that it was filed late. Here are the limits that apply to orders under the 1961 Act.',
  body: `<div class="table-scroll"><table class="ledger"><thead><tr><th scope="col">Forum</th><th scope="col">Provision</th><th scope="col">Time limit</th></tr></thead><tbody>
<tr><th scope="row">Commissioner (Appeals) / Joint Commissioner (Appeals)</th><td data-label="Provision">Sections 246A and 249; Form 35</td><td data-label="Time limit">30 days from service of the notice of demand, or of the order where there is no demand</td></tr>
<tr><th scope="row">Appellate Tribunal</th><td data-label="Provision">Section 253; Form 36</td><td data-label="Time limit">Two months from the end of the month in which the order is communicated (orders communicated from 1 October 2024)</td></tr>
<tr><th scope="row">Cross-objections at the Tribunal</th><td data-label="Provision">Section 253(4); Form 36A</td><td data-label="Time limit">30 days from receipt of notice of the other party’s appeal</td></tr>
<tr><th scope="row">High Court</th><td data-label="Provision">Section 260A</td><td data-label="Time limit">120 days from receipt of the Tribunal’s order</td></tr>
</tbody></table></div>
<h2>Condonation of delay</h2>
<p>Each forum can admit a late appeal if you show sufficient cause for the delay. The explanation must cover the whole period of delay and be supported by evidence, such as medical records, proof that the order was not received, or the portal record. Courts take a liberal view of genuine explanations, but condonation remains discretionary.</p>
<h2>The 2025 Act</h2>
<p>For tax year 2026-27 onwards, appeals are governed by sections 356 to 368 of the Income-tax Act, 2025. Matters for earlier years continue under the 1961 Act.</p>
<h2>Practical points</h2>
<ul class="ticks"><li>Orders are served electronically. The date of communication is usually the date the order is emailed or uploaded, so check the portal regularly.</li><li>Calculate the deadline the day the order arrives, and diarise it.</li><li>File early. Portal problems near a deadline are a weak ground for condonation.</li></ul>`,
  refs: ['Income-tax Act, 1961: sections 246A, 249, 253 and 260A', 'Finance (No. 2) Act, 2024: amendment to section 253(3) with effect from 1 October 2024', 'Income-tax Act, 2025: sections 356 to 368'],
},
{
  slug: 'gst-asmt-10-scrutiny-reply', category: 'GST', published: '2026-11-17',
  title: 'GST ASMT-10 Notice: How to Reply in ASMT-11 | Wealth Bridge',
  h1: 'Received an ASMT-10? How GST scrutiny works and how to reply',
  description: 'ASMT-10 is issued on scrutiny of GST returns under section 61 and rule 99. The reply is in ASMT-11 within 30 days. If it is accepted, ASMT-12 closes the matter.',
  lead: 'An ASMT-10 is not a demand. It is a request to explain discrepancies, and a well-supported reply usually ends the matter there.',
  body: `<h2>What ASMT-10 is</h2>
<p>Section 61 of the CGST Act allows the proper officer to scrutinise returns to verify their correctness. Rule 99 sets the procedure: the discrepancies are communicated in Form GST ASMT-10, and you are asked to explain them within 30 days or any longer period the officer allows.</p>
<h2>Common discrepancies</h2>
<ul class="ticks"><li>Output tax in GSTR-1 higher than tax paid in GSTR-3B</li><li>Input tax credit claimed in GSTR-3B higher than credit in GSTR-2B</li><li>Credit claimed on supplies from suppliers whose registration was cancelled</li><li>Turnover in returns lower than in e-way bills or the annual return</li><li>Interest not paid on delayed returns or tax</li></ul>
<h2>How to reply</h2>
<ol class="steps"><li><strong>Reconcile item by item</strong>Take each discrepancy and show where it comes from: timing differences, credit notes, amendments in later months, or a genuine error.</li><li><strong>Pay what is due</strong>Where a discrepancy is real, pay the tax with interest through DRC-03 and say so in the reply.</li><li><strong>File ASMT-11</strong>Upload the reply with the reconciliation and supporting documents before the due date.</li><li><strong>Follow up</strong>If the officer accepts the explanation, the proceedings close with ASMT-12.</li></ol>
<h2>If the reply is not accepted</h2>
<p>Under section 61(3), the officer may proceed to audit, special audit, inspection or a demand notice. A demand notice falls under sections 73 or 74 for periods up to FY 2023-24, or section 74A for FY 2024-25 onwards. Everything you placed on record in ASMT-11 remains available in those proceedings, which is another reason to reply in full.</p>
<p><a href="/gst-notice-reply/">We prepare ASMT-11 replies with full reconciliations.</a></p>`,
  refs: ['CGST Act, 2017: sections 61, 73, 74 and 74A', 'CGST Rules, 2017: rule 99; Forms GST ASMT-10, ASMT-11 and ASMT-12'],
},
{
  slug: 'gst-appeals-pre-deposit-gstat', category: 'GST', published: '2026-11-17',
  title: 'GST Appeals in 2026: Pre-Deposit & GSTAT | Wealth Bridge',
  h1: 'GST appeals in 2026: time limits, pre-deposit and the Appellate Tribunal',
  description: 'GST first appeals need the admitted amount plus 10% of disputed tax; GSTAT appeals a further 10%, capped at ₹20 crore each under CGST and SGST.',
  lead: 'With the GST Appellate Tribunal now functioning, a GST dispute has a complete appeal path for the first time. Here is what each step requires.',
  body: `<h2>First appeal: section 107</h2>
<ul class="ticks"><li><strong>Time</strong>: three months from communication of the order, plus one month if the Appellate Authority accepts that there was sufficient cause.</li><li><strong>Form</strong>: GST APL-01 on the GST portal.</li><li><strong>Pre-deposit</strong>: the full amount you admit, plus 10% of the tax in dispute, capped at ₹20 crore each under CGST and SGST from 1 November 2024. Where the order is only for a penalty, 10% of the penalty.</li><li><strong>Effect</strong>: once the pre-deposit is made, recovery of the balance is deemed stayed until the appeal is disposed of.</li></ul>
<h2>Second appeal: GST Appellate Tribunal, section 112</h2>
<ul class="ticks"><li><strong>Status</strong>: the Tribunal has accepted e-filed appeals since 24 September 2025. The special window for older orders closed on 31 July 2026.</li><li><strong>Time</strong>: three months from communication of the order appealed against.</li><li><strong>Form</strong>: GST APL-05, on the Tribunal’s e-filing portal.</li><li><strong>Pre-deposit</strong>: a further 10% of the remaining tax in dispute, in addition to the first appeal deposit, capped at ₹20 crore each under CGST and SGST. Before the November 2024 change, it was 20%.</li></ul>
<h2>After the Tribunal</h2>
<p>Orders of a State Bench can be appealed to the High Court under section 117 on a substantial question of law, within 180 days. Orders of the Principal Bench go to the Supreme Court under section 118.</p>
<h2>A worked example</h2>
<p>An order demands ₹40 lakh of tax, all disputed. The first appeal needs ₹4 lakh. If the appeal fails and you go to the Tribunal, a further ₹4 lakh is needed, so ₹8 lakh in total has been deposited. Interest and penalty are not part of the percentage unless the order is for penalty alone.</p>
<p><a href="/gst-appeals/">First appeals</a> · <a href="/gst-tribunal-appeals/">Tribunal appeals</a></p>`,
  refs: ['CGST Act, 2017: sections 107(6), 112(8), 117 and 118, as amended by the Finance (No. 2) Act, 2024', 'GST Appellate Tribunal e-filing portal notices (2025-26)'],
},
{
  slug: 'gstr-9-gstr-9c-fy-2025-26', category: 'GST', published: '2026-11-17',
  title: 'GSTR-9 & 9C for FY 2025-26 | Wealth Bridge',
  h1: 'GSTR-9 and GSTR-9C for FY 2025-26: what to check before 31 December 2026',
  description: 'GSTR-9 and GSTR-9C for FY 2025-26 are due by 31 December 2026. Turnover thresholds, the 30 November ITC cut-off and the mid-year rate change explained.',
  lead: 'The annual return cannot be revised once filed, so the work is in the reconciliation before you file.',
  body: `<h2>Who files</h2>
<ul class="ticks"><li><strong>GSTR-9</strong>: every regular taxpayer, subject to the exemption the government has granted year by year to taxpayers with aggregate turnover up to ₹2 crore. For FY 2024-25, the exemption was in Notification 15/2025-Central Tax. Check the notification for FY 2025-26 before relying on it.</li><li><strong>GSTR-9C</strong>: a reconciliation of the annual return with the audited financial statements, self-certified by the taxpayer, where aggregate turnover exceeds ₹5 crore.</li></ul>
<h2>Key dates for FY 2025-26</h2>
<ul class="ticks"><li><strong>30 November 2026</strong>: the last date to avail input tax credit for FY 2025-26 under section 16(4), or the date of filing the annual return if that is earlier.</li><li><strong>31 December 2026</strong>: the due date for GSTR-9 and GSTR-9C, unless extended by notification.</li></ul>
<h2>What makes FY 2025-26 different</h2>
<p>GST rates were rationalised with effect from 22 September 2025. For many goods, the year therefore has two rate periods. The rate-wise and HSN-wise figures in the annual return must reflect the rate that applied on the date of each supply.</p>
<h2>A pre-filing checklist</h2>
<ol class="steps"><li><strong>Outward supplies</strong>GSTR-1 and GSTR-3B against books, including amendments made in FY 2026-27 for FY 2025-26 supplies.</li><li><strong>Input tax credit</strong>GSTR-3B against GSTR-2B and the purchase register, with reversals under rule 42, rule 43 and section 17(5).</li><li><strong>Tax paid</strong>Any shortfall paid through DRC-03 with interest before filing.</li><li><strong>Audited accounts</strong>Turnover and credit reconciled to the financial statements where GSTR-9C applies.</li></ol>
<p><a href="/gst-return-filing/">We prepare and file GSTR-9 and GSTR-9C.</a></p>`,
  refs: ['CGST Act, 2017: sections 16(4), 44 and 47', 'CGST Rules, 2017: rule 80', 'Notification No. 15/2025-Central Tax'],
},
{
  slug: 'dir-3-kyc-three-year-cycle', category: 'Corporate & MCA', published: '2026-11-17',
  title: 'DIR-3 KYC Now Once in Three Years | Wealth Bridge',
  h1: 'DIR-3 KYC is now once every three years: what directors and companies should track',
  description: 'From 31 March 2026, DIR-3 KYC is filed once every three financial years by 30 June, through the web form only. Changes in contact details still need prompt updating.',
  lead: 'Director KYC is no longer an annual filing, but a missed cycle still deactivates the DIN and stops company filings.',
  body: `<h2>What changed</h2>
<p>By Notification G.S.R. 943(E) dated 31 December 2025, effective 31 March 2026, the Ministry of Corporate Affairs replaced annual DIR-3 KYC with a three-year cycle. A person holding a DIN as on 31 March of a financial year files KYC once every three consecutive financial years, on or before 30 June, instead of by 30 September every year. The separate e-form has been withdrawn; KYC is filed through the DIR-3 KYC web form.</p>
<h2>Changes in your details</h2>
<p>The three-year cycle does not cover changes. If a director’s mobile number, email address or residential address changes, it must be updated promptly through the web form, regardless of when the next periodic KYC is due.</p>
<h2>What happens if KYC is missed</h2>
<ul class="ticks"><li>The DIN is marked deactivated.</li><li>The director cannot sign or be named on MCA forms, which can hold up AOC-4, MGT-7 and other filings carrying their own late fees.</li><li>The DIN is reactivated by filing the KYC with the late fee.</li></ul>
<h2>How to keep track</h2>
<p>MCA does not show the next due date in an obvious way. Keep a simple register for each director: DIN, date of last KYC, financial year it covered, and next due date. We maintain one for every director we look after.</p>
<p><a href="/corporate-compliance/">Corporate and MCA compliance</a></p>`,
  refs: ['Companies (Appointment and Qualification of Directors) Rules, 2014: rule 12A, as substituted by Notification G.S.R. 943(E) dated 31 December 2025'],
},
{
  slug: 'which-gst-notice-asmt-10-drc-01a-scn', category: 'GST', published: '2026-11-30',
  title: 'ASMT-10, DRC-01A or SCN: Which GST Notice? | Wealth Bridge',
  h1: 'ASMT-10, DRC-01A or a show cause notice: which GST notice have you received?',
  description: 'How to tell a GST scrutiny notice (ASMT-10) from a pre-notice intimation (DRC-01A) and a show cause notice under section 73, 74 or 74A, and what each one needs from you.',
  lead: 'GST notices look alike, but each stage asks for something different and carries a different risk. The form code at the top tells you where you stand.',
  body: `<h2>The three notices at a glance</h2>
<div class="table-scroll"><table class="ledger"><thead><tr><th scope="col">Notice</th><th scope="col">What it is</th><th scope="col">Your reply</th></tr></thead><tbody>
<tr><th scope="row">ASMT-10</th><td data-label="What it is">Discrepancies found on scrutiny of your returns under section 61</td><td data-label="Your reply">ASMT-11, with an explanation, reconciliation and any tax admitted</td></tr>
<tr><th scope="row">DRC-01A</th><td data-label="What it is">An intimation of tax the officer proposes to demand, before a show cause notice (rule 142(1A))</td><td data-label="Your reply">Pay the amount accepted, or file objections in Part B</td></tr>
<tr><th scope="row">Show cause notice, with DRC-01 summary</th><td data-label="What it is">A formal demand proceeding under section 73 or 74 (up to FY 2023-24) or 74A (from FY 2024-25)</td><td data-label="Your reply">A detailed written reply, with evidence, and a request for a personal hearing</td></tr>
</tbody></table></div>
<h2>ASMT-10: the cheapest stage to settle</h2>
<p>Scrutiny usually starts from mismatches the system can see: GSTR-3B against GSTR-1, credit claimed against GSTR-2B, or tax paid against e-way bills. A clear reconciliation often closes the matter here. If some tax is genuinely short, paying it with interest at this stage avoids penalty proceedings later.</p>
<h2>DRC-01A: say what you accept</h2>
<p>DRC-01A gives you a chance to pay before a formal notice is issued. Paying the amount you accept, and objecting to the rest with reasons, narrows the dispute. Ignoring it does not stop the show cause notice.</p>
<h2>Show cause notice: build the record</h2>
<p>The reply to a show cause notice becomes the record for any appeal. Every document you want an appellate authority to see should be filed now: reconciliations, contracts, transport documents, supplier confirmations and bank proof. Ask for a personal hearing under section 75(4), and check whether the notice was issued within the time limit for the year.</p>
<h2>What to do this week</h2>
<ol class="steps"><li><strong>Note the reply date</strong>It is printed on the notice and on the portal.</li><li><strong>Download everything</strong>The notice, annexures and any working sheets from the portal.</li><li><strong>Reconcile</strong>Returns, books and GSTR-2B for the period in question.</li><li><strong>Decide what to accept</strong>Paying an admitted amount early reduces interest.</li></ol>
<p><a href="/gst-notice-reply/">We prepare replies to ASMT-10, DRC-01A and show cause notices.</a></p>`,
  refs: ['CGST Act, 2017: sections 61, 73, 74, 74A and 75(4)', 'CGST Rules, 2017: rule 99 (ASMT-10, ASMT-11) and rule 142(1A) (DRC-01A)'],
},
{
  slug: 'section-143-1-a-proposed-adjustment-reply', category: 'Income Tax', published: '2026-11-30',
  title: 'Section 143(1)(a) Adjustment: How to Respond | Wealth Bridge',
  h1: 'Section 143(1)(a) proposed adjustment: how to respond within 30 days',
  description: 'A section 143(1)(a) communication proposes a change to your return. What triggers it, how to agree or disagree online, and what happens if you do not reply.',
  lead: 'Before the department processes a return with a change, it must tell you and give you 30 days to respond. That communication is your best chance to stop a wrong adjustment.',
  body: `<h2>What triggers it</h2>
<p>Section 143(1)(a) of the Income-tax Act, 1961 allows specific adjustments when a return is processed: arithmetical errors, incorrect claims apparent from the return, disallowance of losses or deductions claimed after the due date, and income in Form 26AS, Form 16 or the tax audit report that is missing from the return. The most common trigger today is a mismatch between the return and the AIS or Form 26AS.</p>
<h2>How to respond</h2>
<ol class="steps"><li><strong>Open the communication</strong>On the e-filing portal, under pending actions. It lists each proposed adjustment.</li><li><strong>Check each line</strong>Compare it with your AIS, Form 26AS, Form 16, bank statements and books.</li><li><strong>Agree or disagree</strong>For each item, agree, or disagree with a short reason and supporting documents.</li><li><strong>Submit within 30 days</strong>The response is filed online; keep the acknowledgement.</li></ol>
<h2>Common reasons to disagree</h2>
<ul class="ticks"><li>Income reported in the AIS that belongs to another person or another year</li><li>Interest already offered in a different head or a different year on an accrual basis</li><li>TDS credit reflected late because the deductor revised its statement</li><li>A deduction disallowed because of a form filed but not linked correctly</li></ul>
<h2>If you do not respond</h2>
<p>The return is processed with the adjustment, and an intimation under section 143(1) follows, often with a demand. Remedies remain, such as rectification under section 154 or an appeal, but they take longer than a timely reply.</p>
<h2>Which Act applies?</h2>
<p>Returns for assessment year 2026-27 and earlier are processed under the 1961 Act. Returns for tax year 2026-27 onwards are processed under the Income-tax Act, 2025, which has its own section numbers. <a href="/insights/income-tax-act-2025-which-act-applies/">Which Act governs your notice</a></p>
<p><a href="/income-tax-notice-reply/">Send us the communication and we will prepare the response.</a></p>`,
  refs: ['Income-tax Act, 1961: section 143(1)(a) and its first proviso (intimation and 30-day response); section 154 (rectification)'],
},
{
  slug: 'section-43bh-year-end-checklist', category: 'MSME', published: '2026-11-30',
  title: 'Section 43B(h): Year-End Checklist for Buyers | Wealth Bridge',
  h1: 'Section 43B(h) before 31 March: a checklist for businesses that buy from MSMEs',
  description: 'Payments to micro and small suppliers made after 15 or 45 days are allowed only when paid. A five-step year-end checklist to protect your deduction.',
  lead: 'If you buy from micro or small enterprises, a late payment can move an expense out of this year\'s profit and loss for tax. A short review before 31 March prevents that.',
  body: `<h2>The rule in one paragraph</h2>
<p>Section 43B(h) of the Income-tax Act, 1961 allows a deduction for amounts payable to a micro or small enterprise only in the year of actual payment, if the payment is made after the time allowed under section 15 of the MSMED Act. That time is the date agreed in writing, never more than 45 days from acceptance, or 15 days where there is no written agreement. It has applied since assessment year 2024-25.</p>
<h2>The checklist</h2>
<ol class="steps"><li><strong>Classify suppliers</strong>Collect Udyam certificates and mark each supplier as micro, small, medium or trader. Medium enterprises and traders are outside the rule.</li><li><strong>Record terms</strong>For each micro or small supplier, note whether payment terms were agreed in writing, and the number of days.</li><li><strong>List open invoices</strong>For every unpaid invoice, the acceptance date and the due date under section 15.</li><li><strong>Pay what falls due by 31 March</strong>Invoices due on or before 31 March must be paid by then to keep the deduction this year. Invoices due in April or later can be paid on time in the new year without losing the deduction.</li><li><strong>Keep the working</strong>The tax audit report asks for these details, and companies report overdue MSE dues in MSME-1.</li></ol>
<h2>Check an invoice</h2>
<p>Our <a href="/msme/43bh-payment-rule/#checker">section 43B(h) checker</a> gives the due date for an invoice and the year in which the expense is allowed.</p>
<h2>For tax year 2026-27 onwards</h2>
<p>The Income-tax Act, 2025 keeps the rule that these payments are allowed only when actually paid. Confirm the section number for your year when preparing the return.</p>`,
  refs: ['Income-tax Act, 1961: section 43B(h), inserted by the Finance Act, 2023 with effect from assessment year 2024-25', 'Micro, Small and Medium Enterprises Development Act, 2006: sections 2(n), 15 and 16'],
},
{
  slug: 'old-or-new-regime-2026-27', category: 'Income Tax', published: '2026-11-30',
  title: 'Old or New Tax Regime for 2026-27? | Wealth Bridge',
  h1: 'Old or new tax regime for 2026-27: who still benefits from the old regime',
  description: 'With income up to ₹12 lakh tax-free in the new regime, most salaried people pay less there. The cases where the old regime still wins, with a calculator.',
  lead: 'The new regime is the default, and since income up to ₹12 lakh became tax-free under it, it wins for most people. The old regime still makes sense in a few specific situations.',
  body: `<h2>The short answer</h2>
<p>If your deductions are small, choose the new regime. If you have a home loan, full section 80C investments, health insurance and a large HRA exemption together, compare both before filing. Our <a href="/tools/old-vs-new-tax-regime/">regime calculator</a> does the comparison in a minute.</p>
<h2>What the new regime gives</h2>
<ul class="ticks"><li>Lower slab rates, with nil tax up to ₹4 lakh and 30% only above ₹24 lakh</li><li>A rebate that makes taxable income up to ₹12 lakh tax-free, with marginal relief just above it</li><li>A standard deduction of ₹75,000 for salary and pension</li></ul>
<h2>What only the old regime allows</h2>
<ul class="ticks"><li>Section 80C (up to ₹1.5 lakh) and 80D health insurance</li><li>Interest on a home loan for a self-occupied house (up to ₹2 lakh)</li><li>HRA exemption and leave travel concession</li><li>Most other Chapter VI-A deductions, such as 80G donations</li></ul>
<h2>Who may still gain from the old regime</h2>
<p>Typically, salaried taxpayers with income well above ₹12 lakh who claim most of the deductions above at once, for example a home loan, a large HRA exemption in a city, full 80C and family health insurance. Below ₹12 lakh of taxable income in the new regime, the old regime rarely wins.</p>
<h2>Can you switch?</h2>
<p>Salaried individuals and pensioners without business income can choose each year when filing the return. Those with business or professional income have limited opportunities to switch back, so the choice needs more care.</p>`,
  refs: ['Income-tax Act, 1961: section 115BAC (new regime) and section 87A (rebate), as amended by the Finance Act, 2025', 'Income-tax Act, 2025: corresponding provisions for tax year 2026-27 onwards'],
},
];
