// Search landing pages. Each has its own focus, so none duplicates another.
import { ROLES_TABLE } from './hubs.mjs';
const ul = (...items) => `<ul class="ticks">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const steps = (...items) => `<ol class="steps">${items.map(([h, p]) => `<li><strong>${h}</strong>${p}</li>`).join('')}</ol>`;
const IT = [['Income Tax', '/income-tax/']];
const GST = [['GST Services', '/gst-services/']];
const LIT = [['Tax Litigation', '/tax-litigation/']];

export const landings = [
{
  path: '/income-tax-notice-reply/', crumbs: IT, crumbLabel: 'Notice Reply',
  title: 'Income Tax Notice Reply in Vellore & Chennai | Wealth Bridge',
  description: 'Replies to income tax notices under sections 143(1), 143(2), 142(1), 148A, 156 and 245, and faceless assessments, with reconciled figures, filed on time.',
  eyebrow: 'Income Tax Notice Reply', h1: 'Income tax notice reply',
  lead: 'A clear reply, filed before the due date, with the documents that support it. That is how most income tax notices are closed without an addition.',
  service: { name: 'Income tax notice reply', key: 'it-notice' }, waTopic: 'an income tax notice',
  sections: [
    { id: 'types', h2: 'Notices we answer', html: ul(
      '<strong>Section 143(1)(a) proposed adjustments</strong>: mismatches between your return and Form 26AS, the AIS or the tax audit report. You have 30 days to agree or disagree before the adjustment is made.',
      '<strong>Section 143(2) scrutiny</strong>: the return is selected for assessment, with questions to follow under section 142(1).',
      '<strong>Section 142(1) enquiry</strong>: a request for documents or explanations, or a direction to file a return.',
      '<strong>Section 148A show cause</strong>: a proposal to reopen an earlier year. Check the time limit before replying. <a href="/insights/reassessment-notice-time-limits/">Reassessment time limits</a>',
      '<strong>Section 156 demand and section 245 adjustment</strong>: outstanding demand, and refunds proposed to be set off against it.',
      '<strong>Compliance and e-verification notices</strong>: questions on high-value transactions reported in the AIS.',
    ) },
    { id: 'how', h2: 'How we prepare a reply', html: steps(
      ['Read the notice properly', 'The section, the assessment year, the issuing authority and the DIN, the response date, and exactly what is asked.'],
      ['Check limitation and jurisdiction', 'Whether the notice was issued in time and by the right authority. A defect here can end the matter.'],
      ['Reconcile', 'Your return against Form 26AS, the AIS, bank statements, books and, for businesses, the audit report and GST returns.'],
      ['Draft and attach', 'A point-by-point reply with an index of annexures, so that the officer can verify each statement.'],
      ['File and follow up', 'Uploaded on the e-filing portal before the due date, with the acknowledgement shared with you. Follow-up questions and video hearings are handled the same way.'],
    ) },
    { id: 'faceless', h2: 'Faceless assessment', html: '<p>Assessments under section 144B are conducted without a meeting with the officer: notices, replies and orders move through the e-filing portal, and a video hearing may be requested on a draft order. Replies must therefore be complete in writing. We build each response so that it stands on its own, and we request a personal hearing by video conference where the draft order proposes a variation that the written record does not support.</p>' },
    { id: 'roles', h2: 'Who signs and who appears', html: ROLES_TABLE },
  ],
  faq: [
    ['What happens if I miss the reply date?', 'The officer may proceed on the material available, which often means an addition and a demand. If the date has passed, contact us at once: a late reply with reasons is still better than none, and remedies remain after the order.'],
    ['Can I ask for more time?', 'Yes. An adjournment request can be filed on the portal with reasons. It is not automatic, so we ask early and file an interim reply where possible.'],
    ['Do I need to visit the income tax office?', 'Usually not. Most notices are now answered on the portal, and faceless assessments involve no visit at all.'],
  ],
  related: [['Income tax appeals', '/income-tax-appeals/'], ['Income tax services', '/income-tax/'], ['Tax litigation', '/tax-litigation/']],
},
{
  path: '/income-tax-appeals/', crumbs: IT, crumbLabel: 'Income Tax Appeals',
  title: 'Income Tax Appeal Consultant: CIT(A) & JCIT(A) | Wealth Bridge',
  description: 'First appeals against income tax orders before the CIT(A) or JCIT(A): Form 35, grounds, statement of facts, stay of demand and written submissions.',
  eyebrow: 'First Appeals', h1: 'Income tax appeals before the CIT(A) and JCIT(A)',
  lead: 'The first appeal is the one forum that can look at both the facts and the law afresh. We prepare it as if it were the last, because the record built here goes up to every later forum.',
  service: { name: 'Income tax appeal', key: 'it-appeal' }, waTopic: 'an income tax appeal',
  sections: [
    { id: 'law', h2: 'The law that applies', html: '<p>For assessment year 2026-27 and earlier, first appeals lie under section 246A of the Income-tax Act, 1961, in Form 35, within 30 days of service of the order or demand notice (section 249). Appeals against orders passed by officers below the rank of Joint Commissioner may be heard by a Joint Commissioner (Appeals) instead of a Commissioner (Appeals). For tax year 2026-27 onwards, the same scheme is in sections 356 to 360 of the Income-tax Act, 2025. The appeal fee depends on the assessed income, and the tax admitted as due on the returned income must have been paid.</p>' },
    { id: 'how', h2: 'What we prepare', html: steps(
      ['Grounds of appeal', 'Specific and complete, covering jurisdiction, procedure and each addition, with an additional ground reserved where the law allows.'],
      ['Statement of facts', 'A short, accurate account of what happened during assessment, with every date and reply.'],
      ['Condonation of delay', 'If the 30 days have passed, an application explaining the delay with supporting evidence.'],
      ['Stay of demand', 'An application to the Assessing Officer under section 220(6) while the appeal is pending. <a href="/insights/stay-of-income-tax-demand/">The 20% standard</a>'],
      ['Written submissions and paper book', 'Facts, law and decisions, with the documents indexed. Additional evidence is filed only within rule 46A.'],
    ) },
    { id: 'after', h2: 'After the appeal order', html: '<p>If the order is favourable, we follow up for the appeal effect order and any refund. If it is not, the next forum is the <a href="/income-tax-tribunal/">Income Tax Appellate Tribunal</a>, within two months from the end of the month in which the appellate order is communicated.</p>' },
  ],
  faq: [
    ['Can new documents be filed at the appeal stage?', 'Only in the circumstances set out in rule 46A, for example where the Assessing Officer refused to admit evidence or you were prevented by sufficient cause. We explain the reason in a separate application.'],
    ['Do I have to pay the demand before appealing?', 'You must have paid the tax due on the income you returned. The disputed demand does not have to be paid to file the appeal, but recovery can proceed unless a stay is granted.'],
  ],
  related: [['Appellate Tribunal', '/income-tax-tribunal/'], ['Notice reply', '/income-tax-notice-reply/'], ['Tax litigation', '/tax-litigation/']],
},
{
  path: '/income-tax-tribunal/', crumbs: IT, crumbLabel: 'Appellate Tribunal',
  title: 'ITAT Appeal Assistance | Wealth Bridge',
  description: 'ITAT appeal assistance: Form 36, grounds, paper book, stay petitions and case law, for appeals due two months from the end of the month of the order.',
  eyebrow: 'Income Tax Appellate Tribunal', h1: 'Appeals before the Income Tax Appellate Tribunal',
  lead: 'The Tribunal is the final fact-finding authority in income tax. What is not on its record is unlikely to reach the High Court, so the paper book matters as much as the arguments.',
  service: { name: 'ITAT appeal assistance', key: 'tribunal' }, waTopic: 'an ITAT appeal',
  sections: [
    { id: 'law', h2: 'Filing an appeal', html: ul(
      '<strong>Provision</strong>: section 253 of the Income-tax Act, 1961 for AY 2026-27 and earlier; section 362 of the Income-tax Act, 2025 for later years.',
      '<strong>Time limit</strong>: two months from the end of the month in which the order is communicated (the rule for orders communicated from 1 October 2024). A late appeal needs a condonation application.',
      '<strong>Form</strong>: Form 36, with grounds of appeal and the orders of both lower authorities. The fee depends on the assessed income.',
      '<strong>Cross-objections</strong>: where the department appeals, you may file cross-objections in Form 36A within 30 days of receiving notice of its appeal.',
    ) },
    { id: 'prepare', h2: 'What we prepare', html: steps(
      ['Grounds and appeal memorandum', 'Framed on the questions that matter, without repetition.'],
      ['Paper book', 'Every document relied on before the lower authorities, paginated and indexed, with a certificate that it was before them.'],
      ['Case-law compilation', 'Relevant decisions of the jurisdictional High Court, the Supreme Court and Tribunal benches, with citations checked against reported text.'],
      ['Stay petition', 'Where recovery of the demand is pressed while the appeal is pending, an application for a stay of demand.'],
      ['Synopsis for the hearing', 'A short note of facts, issues and authorities for the bench.'],
    ) },
    { id: 'roles', h2: 'Who appears before the Tribunal', html: ROLES_TABLE },
  ],
  faq: [
    ['Which bench hears appeals from Vellore and Chennai?', 'Appeals from Tamil Nadu are generally heard by the Chennai benches of the Tribunal. Hearings may be physical or virtual, as the bench directs.'],
    ['Can the department appeal against a CIT(A) order in my favour?', 'Yes, subject to the monetary limits set by the CBDT for departmental appeals. If it does, you can file cross-objections.'],
  ],
  related: [['High Court appeals', '/income-tax-high-court-appeals/'], ['First appeals', '/income-tax-appeals/'], ['Tax litigation', '/tax-litigation/']],
},
{
  path: '/income-tax-high-court-appeals/', crumbs: IT, crumbLabel: 'High Court Matters',
  title: 'Income Tax High Court Appeals & Writs | Wealth Bridge',
  description: 'Case preparation for income tax appeals under section 260A and writ petitions under Article 226: chronology, record, computations and liaison with your advocate.',
  eyebrow: 'High Court', h1: 'Income tax High Court appeals and writ petitions',
  lead: 'High Court matters are filed and argued by an advocate. We prepare the record, the chronology and the computations, and work with your advocate so that nothing in the tax history is missed.',
  service: { name: 'High Court tax matter support', key: 'high-court' }, waTopic: 'an income tax High Court matter', ctaLabel: 'Discuss your matter',
  sections: [
    { id: 'appeal', h2: 'Appeals under section 260A', html: '<p>An appeal lies to the High Court from an order of the Appellate Tribunal only if the case involves a substantial question of law. It must be filed within 120 days from the date the Tribunal’s order is received, and the High Court may admit a later appeal for sufficient cause. For tax year 2026-27 onwards, the corresponding provision is section 365 of the Income-tax Act, 2025. Framing the substantial question of law is the advocate’s task. The facts, findings and record on which it rests come from the proceedings below, which is where we contribute.</p>' },
    { id: 'writ', h2: 'Writ petitions under Article 226', html: '<p>A writ petition is used where an order or notice is without jurisdiction, is time-barred, or breaches natural justice, for example where no hearing was given or a reply was ignored. It can also be used where the statutory remedy is not effective. The High Court usually expects the appeal remedy to be used unless such a ground exists, so whether to file a writ is a decision for you and your advocate. We give you a clear account of the record to help you make it.</p>' },
    { id: 'support', h2: 'What we prepare for your advocate', html: ul('A dated chronology of every notice, reply, hearing and order', 'The complete record, indexed and paginated', 'Computations of income, tax and interest, and the effect of each addition', 'A note on the factual findings at each forum and where they are supported or contradicted by the record', 'Coordination of deposits, stay orders and appeal effect after the judgment') },
    { id: 'roles', h2: 'Our role', html: ROLES_TABLE },
  ],
  faq: [
    ['Will you appear in the High Court?', 'No. Only an advocate can appear and argue. We work alongside the advocate you choose. If you do not have one, we can suggest advocates experienced in tax matters, and the choice remains yours.'],
  ],
  related: [['Appellate Tribunal', '/income-tax-tribunal/'], ['GST High Court matters', '/gst-high-court-appeals/'], ['Tax litigation', '/tax-litigation/']],
},
{
  path: '/gst-notice-reply/', crumbs: GST, crumbLabel: 'GST Notice Reply',
  title: 'GST Notice Reply: ASMT-10, DRC-01A, SCN | Wealth Bridge',
  description: 'Replies to GST notices: ASMT-10 scrutiny, REG-03 and REG-17, DRC-01A intimations, show cause notices under sections 73, 74 and 74A, and audit findings.',
  eyebrow: 'GST Notice Reply', h1: 'GST notice reply',
  lead: 'GST notices are now generated in large numbers from return data. Most can be closed at the first stage with a reconciliation the officer can verify, which is far cheaper than an appeal.',
  service: { name: 'GST notice reply', key: 'gst-notice' }, waTopic: 'a GST notice',
  sections: [
    { id: 'asmt-10', h2: 'ASMT-10: scrutiny of returns', html: '<p>Under section 61 and rule 99, the proper officer may scrutinise your returns and issue ASMT-10 setting out discrepancies, typically between GSTR-1, GSTR-3B and GSTR-2B, or between returns and e-way bills. The reply goes in ASMT-11, within 30 days or any longer period the officer allows. If the explanation is accepted, the proceedings close with ASMT-12. If it is not, the officer may move to audit, special audit, inspection or a demand. A precise reconciliation at this stage usually prevents a show cause notice.</p>' },
    { id: 'reg', h2: 'Registration notices: REG-03 and REG-17', html: '<p>REG-03 asks for clarification or documents on a new registration or an amendment application. It must be answered in REG-04 within the time stated, or the application may be rejected. REG-17 proposes cancellation of an existing registration and must be answered in REG-18. We prepare the reply with proof of place of business, ownership or tenancy and business activity.</p>' },
    { id: 'drc', h2: 'DRC-01A and DRC-01: before and after the show cause notice', html: ul(
      '<strong>DRC-01A</strong> is a pre-show-cause intimation under rule 142(1A). Replying in Part B, or paying with interest where the amount is truly due, can prevent the notice altogether.',
      '<strong>DRC-01</strong> is the summary of a show cause notice. For FY 2023-24 and earlier, notices are issued under section 73 (no fraud) or section 74 (fraud, wilful misstatement or suppression). For FY 2024-25 onwards, both are covered by section 74A, with a common time limit.',
      '<strong>The reply</strong> goes in DRC-06 with a request for a personal hearing. Section 75(4) requires a hearing to be given where an adverse decision is contemplated.',
    ) },
    { id: 'audit', h2: 'Departmental audit', html: '<p>An audit under section 65 starts with ADT-01 and ends with findings in ADT-02. We assemble the books, returns and reconciliations the audit team asks for, answer audit queries in writing, and reply to observations before they become a demand.</p>' },
  ],
  faq: [
    ['Should I pay the amount in a DRC-01A to avoid trouble?', 'Only if it is actually payable. Paying an amount that is not due is difficult to recover. We reconcile first and pay only the part that is due, with interest.'],
    ['Can a notice be issued for an old year?', 'Within limits. For sections 73 and 74, and for section 74A from FY 2024-25, the law fixes time limits measured from the due date of the annual return. We check the date on every notice.'],
  ],
  related: [['GST appeals', '/gst-appeals/'], ['GST litigation', '/tax-litigation/#gst'], ['GST services', '/gst-services/']],
},
{
  path: '/gst-appeals/', crumbs: GST, crumbLabel: 'GST Appeals',
  title: 'GST Appeal Consultant: Section 107 First Appeals | Wealth Bridge',
  description: 'First appeals against GST orders under section 107: APL-01, the 10% pre-deposit, statement of facts, grounds and hearings before the Appellate Authority.',
  eyebrow: 'GST First Appeals', h1: 'GST appeals under section 107',
  lead: 'An adverse adjudication order is not the end. A well-grounded first appeal, filed on time with the correct pre-deposit, stops recovery of the balance and puts the whole order back under review.',
  service: { name: 'GST appeal', key: 'gst-appeal' }, waTopic: 'a GST appeal',
  sections: [
    { id: 'rules', h2: 'Time limit and pre-deposit', html: ul(
      '<strong>Time limit</strong>: three months from communication of the order. The Appellate Authority may allow one further month for sufficient cause.',
      '<strong>Form</strong>: APL-01 on the GST portal, followed by the certified copy where the rules require it. The provisional acknowledgement is APL-02.',
      '<strong>Pre-deposit</strong>: the full amount of tax, interest, fine, fee and penalty that you admit, plus 10% of the disputed tax, up to ₹20 crore each under CGST and SGST (from 1 November 2024). For penalty-only orders, 10% of the penalty.',
      '<strong>Stay</strong>: once the pre-deposit is paid, recovery of the balance is deemed stayed while the appeal is pending.',
    ) },
    { id: 'prepare', h2: 'What we prepare', html: steps(
      ['Pre-deposit computation', 'Head by head, paid through DRC-03 or by debit at the time of filing, so that the appeal is not rejected as defective.'],
      ['Statement of facts and grounds', 'Covering limitation, jurisdiction, natural justice, the merits and the quantification of tax, interest and penalty.'],
      ['Documentary evidence', 'Reconciliations, invoices, contracts and supplier confirmations, with reasons for filing anything that was not before the adjudicating officer.'],
      ['Hearing', 'Written submissions and appearance before the Appellate Authority as your authorised representative.'],
    ) },
    { id: 'next', h2: 'If the appeal fails', html: '<p>The next forum is the <a href="/gst-tribunal-appeals/">GST Appellate Tribunal</a> under section 112, with a further pre-deposit of 10% of the disputed tax.</p>' },
  ],
  faq: [
    ['Can I file an appeal after three months?', 'Within one further month, if you show sufficient cause. Beyond that, the Appellate Authority has no power to condone the delay, and the remaining remedy is usually a writ petition, which succeeds only in limited cases.'],
  ],
  related: [['GST Appellate Tribunal', '/gst-tribunal-appeals/'], ['GST notice reply', '/gst-notice-reply/'], ['GST litigation', '/tax-litigation/#gst']],
},
{
  path: '/gst-tribunal-appeals/', crumbs: GST, crumbLabel: 'GST Appellate Tribunal',
  title: 'GST Appellate Tribunal (GSTAT) Appeals | Wealth Bridge',
  description: 'Appeals to the GST Appellate Tribunal under section 112: APL-05 on the GSTAT portal, the further 10% pre-deposit, time limits and preparation for the State Bench.',
  eyebrow: 'GST Appellate Tribunal', h1: 'Appeals before the GST Appellate Tribunal',
  lead: 'After years of delay, the GST Appellate Tribunal is functioning and accepting appeals online. For orders passed in first appeal, it is now the forum that decides the facts.',
  service: { name: 'GSTAT appeal assistance', key: 'tribunal' }, waTopic: 'a GST Tribunal appeal',
  sections: [
    { id: 'status', h2: 'Where things stand', html: '<p>The Tribunal began accepting e-filed appeals on 24 September 2025, through its own portal. A special window was given for appeals against orders passed before the Tribunal began working. That window closed on 31 July 2026 for orders communicated before 1 May 2026, so older orders that were not appealed in time now need advice on condonation. For current orders, the time limit in section 112 applies: three months from communication of the order.</p>' },
    { id: 'rules', h2: 'Filing requirements', html: ul(
      '<strong>Form</strong>: APL-05, filed on the GSTAT e-filing portal, with the first appeal order and the original adjudication order.',
      '<strong>Pre-deposit</strong>: the full admitted amount, plus a further 10% of the remaining disputed tax over the 10% paid at the first appeal, capped at ₹20 crore each under CGST and SGST. For penalty-only orders, a further 10% of the penalty.',
      '<strong>Benches</strong>: State Benches hear most appeals. The Principal Bench at New Delhi hears appeals where one of the issues is the place of supply.',
      '<strong>Further appeal</strong>: from a State Bench to the High Court under section 117, and from the Principal Bench to the Supreme Court under section 118.',
    ) },
    { id: 'prepare', h2: 'What we prepare', html: steps(['Appeal memorandum and grounds', 'Focused on the findings of the first appellate order.'], ['Paper book', 'The complete record of adjudication and first appeal, indexed.'], ['Pre-deposit computation and payment', 'Checked against both earlier deposits.'], ['Written synopsis and authorities', 'Decisions cited accurately, from verified reports.']) },
    { id: 'roles', h2: 'Who appears', html: ROLES_TABLE },
  ],
  faq: [
    ['I missed the 31 July 2026 window. Is there any remedy?', 'It depends on when the order was communicated and the reasons for delay. Speak to us with the order and the dates. Condonation is at the Tribunal’s discretion and needs a properly supported application.'],
  ],
  related: [['GST first appeals', '/gst-appeals/'], ['GST High Court matters', '/gst-high-court-appeals/'], ['Insights: GST appeals in 2026', '/insights/gst-appeals-pre-deposit-gstat/']],
},
{
  path: '/gst-high-court-appeals/', crumbs: GST, crumbLabel: 'GST High Court Matters',
  title: 'GST High Court Appeals & Writs | Wealth Bridge',
  description: 'Case preparation for GST High Court appeals under section 117 and writ petitions under Article 226: record, chronology and reconciliations for your advocate.',
  eyebrow: 'High Court', h1: 'GST High Court appeals and writ petitions',
  lead: 'When a GST dispute reaches the High Court, your advocate needs the full record and the reconciliations. We prepare both, with every date in the history verified.',
  service: { name: 'GST High Court support', key: 'high-court' }, waTopic: 'a GST High Court matter', ctaLabel: 'Discuss your matter',
  sections: [
    { id: 'appeal', h2: 'Appeals under section 117', html: '<p>An appeal lies to the High Court against an order of a State Bench of the GST Appellate Tribunal where the case involves a substantial question of law. It is filed within 180 days from the date on which the order is received, and the High Court may allow more time for sufficient cause. Orders of the Principal Bench go to the Supreme Court under section 118.</p>' },
    { id: 'writ', h2: 'Writ petitions under Article 226', html: '<p>Writ petitions are common in GST, for example against orders passed without a hearing, cancellation of registration without reasons, blocking of the credit ledger under rule 86A, or a demand issued after the time limit. The High Court considers whether the statutory appeal is an effective remedy in the circumstances. We set out the record so that you and your advocate can take that decision on facts.</p>' },
    { id: 'support', h2: 'What we prepare for your advocate', html: ul('Chronology of the proceedings, with portal screenshots and acknowledgements', 'Reconciliations of GSTR-1, GSTR-3B, GSTR-2B and books for the disputed period', 'Computation of tax, interest and penalty, and of deposits already made', 'The relevant notifications and circulars as in force for the period') },
    { id: 'roles', h2: 'Our role', html: ROLES_TABLE },
  ],
  faq: [['Do you file the writ petition?', 'No. Your advocate drafts, files and argues the petition. We prepare the facts, figures and record that the petition relies on.']],
  related: [['GST Appellate Tribunal', '/gst-tribunal-appeals/'], ['Income tax High Court matters', '/income-tax-high-court-appeals/'], ['GST litigation', '/tax-litigation/#gst']],
},
{
  path: '/gst-consultant-vellore/', crumbs: GST, crumbLabel: 'GST Consultant in Vellore',
  title: 'GST Consultant in Vellore & Katpadi | Wealth Bridge',
  description: 'GST consultant in Katpadi, Vellore for registration, monthly returns, GSTR-9, reconciliation, notices and appeals. Serving Vellore, Ranipet, Gudiyatham and nearby towns.',
  eyebrow: 'Vellore Office', h1: 'GST consultant in Vellore',
  lead: 'Our head office in Gandhinagar, Katpadi handles GST registration, returns, notices and appeals for businesses across Vellore district and neighbouring towns.',
  service: { name: 'GST consultant in Vellore', key: 'gst' }, waTopic: 'GST in Vellore',
  sections: [
    { id: 'who', h2: 'Businesses we help', html: ul('Traders, distributors and retailers', 'Manufacturers and job workers, including units in industrial estates', 'Civil and government works contractors, where works contract rates and TDS under GST apply', 'Hospitals, educational institutions, professionals and other service providers', 'Cooperative societies, trusts and other institutions registered under GST') },
    { id: 'work', h2: 'What we do', html: '<p>Registration and amendments, monthly GSTR-1 and GSTR-3B, the annual return and reconciliation, e-invoicing and e-way bill support, and replies to notices from both the central GST and the Tamil Nadu Commercial Taxes jurisdictions. When a dispute arises, the same team takes it to <a href="/gst-appeals/">appeal</a>. See the full list on <a href="/gst-services/">GST services</a>.</p>' },
    { id: 'visit', h2: 'Visit the office', html: '<p><strong>Wealth Bridge Tax &amp; Business Consultants</strong><br>Union Bank Upstairs, No. 23, 8th East Main Road, Gandhinagar, Katpadi, Vellore 632006<br>Phone 0416 224 1199 · Mobile +91 86677 53901<br>Monday to Saturday, 9:30 am to 6:30 pm. Clients in Ranipet, Gudiyatham, Kanchipuram and elsewhere can work with us by phone, email and WhatsApp, and visit the office when needed.</p><p><a class="text-link" href="/tax-consultant-vellore/">More about the Vellore office</a></p>' },
  ],
  faq: [['Do you handle both state and central GST jurisdictions?', 'Yes. Taxpayers are allotted to either the central or the state administration, and we deal with both.']],
  related: [['Tax consultant in Vellore', '/tax-consultant-vellore/'], ['GST services', '/gst-services/'], ['GST notice reply', '/gst-notice-reply/']],
},
];
