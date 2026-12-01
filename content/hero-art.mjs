// Page-hero artwork (Dec 2026). Each entry becomes public/assets/art/hero/<slug>.svg (scripts/make-art.mjs) and replaces
// the stock photo or plain illustration in that page's hero. Keep step text under ~34 characters and chips under ~30.
// fam: it (income tax), gst, lit (litigation), biz (finance & growth), corp (MCA, labour), msme, acc (accounts)
export const artSlug = (path) => path.replace(/^\/|\/$/g, '').replace(/\//g, '-');

export const HERO_ART = {
  '/income-tax/': { fam: 'it', code: 'Income Tax', sub: 'Returns · Notices · Appeals', steps: ['ITR filed and e-verified', '143(1) intimation checked', 'Notice answered on record', 'Appeal, if it comes to that'], chip: 'AIS and 26AS reconciled' },
  '/gst-services/': { fam: 'gst', code: 'GST', sub: 'From registration to appeal', steps: ['GSTR-1 and GSTR-3B monthly', 'ITC matched to GSTR-2B', 'GSTR-9 and 9C annual returns', 'Notices and appeals'], chip: 'ITC reconciled every month' },
  '/tax-litigation/': { fam: 'lit', code: 'Tax Disputes', sub: 'Income tax and GST', steps: ['Reply to the notice', 'First appeal', 'Tribunal: ITAT or GSTAT', 'High Court, with your advocate'], chip: 'The record starts at the notice' },
  '/business-consulting/': { fam: 'biz', code: 'Growth', sub: 'Finance · Subsidy · MSME', steps: ['Detailed project report', 'CMA data for the bank', 'Subsidy application', 'Loan sanctioned'], chip: 'Bank-ready numbers' },
  '/corporate-compliance/': { fam: 'corp', code: 'MCA Filings', sub: 'Companies and LLPs', steps: ['AOC-4 financial statements', 'MGT-7 / MGT-7A annual return', 'DIR-3 KYC for directors', 'Form 8 and Form 11 for LLPs'], chip: 'ROC filings on time' },

  '/income-tax-notice-reply/': { fam: 'it', code: 'IT Notice', sub: 'Read · Reconcile · Reply', steps: ['143(1)(a) proposed adjustment', '143(2) scrutiny', '148A show cause', 'Reply filed on the portal'], chip: 'Time limit checked first' },
  '/income-tax-appeals/': { fam: 'lit', code: 'Form 35', sub: 'Appeal to the CIT(A)', steps: ['Order and demand reviewed', 'Grounds of appeal drafted', 'Form 35 filed online', 'Stay of demand requested'], chip: 'Filed within 30 days' },
  '/income-tax-tribunal/': { fam: 'lit', code: 'Form 36', sub: 'Appeal to the ITAT', steps: ['CIT(A) order analysed', 'Form 36 and grounds', 'Paper book prepared', 'Support at the hearing'], chip: 'Within 60 days of the order' },
  '/income-tax-high-court-appeals/': { fam: 'lit', code: 'High Court', sub: 'Section 260A appeals', steps: ['Question of law identified', 'Facts and computations', 'Papers for your advocate', 'Support through the hearing'], chip: 'Within 120 days of the order' },
  '/gst-notice-reply/': { fam: 'gst', code: 'GST Notice', sub: 'ASMT-10 · DRC-01A · SCN', steps: ['ASMT-10 answered in ASMT-11', 'DRC-01A objections', 'Show cause reply with proof', 'Personal hearing'], chip: 'Reply date noted on day one' },
  '/gst-appeals/': { fam: 'lit', code: 'APL-01', sub: 'First GST appeal', steps: ['Order analysed', '10% pre-deposit paid', 'APL-01 filed', 'Hearing before the authority'], chip: 'Within 3 months of the order' },
  '/gst-tribunal-appeals/': { fam: 'lit', code: 'APL-05', sub: 'GST Appellate Tribunal', steps: ['Appellate order analysed', 'Further pre-deposit paid', 'APL-05 filed', 'Tribunal hearing'], chip: 'Time limit tracked' },
  '/gst-high-court-appeals/': { fam: 'lit', code: 'High Court', sub: 'GST writs and appeals', steps: ['Ground for the High Court', 'Facts and computations', 'Papers for your advocate', 'Support through the hearing'], chip: 'Your advocate files and argues' },
  '/gst-consultant-vellore/': { fam: 'gst', code: 'GST · Vellore', sub: 'Katpadi head office', steps: ['GST registration', 'Monthly returns', 'ITC reconciliation', 'Notices and appeals'], chip: 'Walk in, Monday to Saturday' },

  '/income-tax-return-filing/': { fam: 'it', code: 'ITR-1 to 7', sub: 'Income tax return filing', steps: ['AIS and 26AS reconciled', 'Old and new regime compared', 'Return e-filed', 'Return e-verified'], chip: 'Most individuals: 31 July' },
  '/gst-return-filing/': { fam: 'gst', code: 'GSTR-1 · 3B', sub: 'GST return filing', steps: ['Sales uploaded in GSTR-1', 'ITC matched to GSTR-2B', 'GSTR-3B filed and tax paid', 'GSTR-9 at year end'], chip: 'GSTR-3B by the 20th' },
  '/government-subsidies/': { fam: 'biz', code: 'Subsidies', sub: 'Central and Tamil Nadu schemes', steps: ['Eligibility checked', 'Application filed', 'Sanction followed up', 'Claim received'], chip: 'Scheme matched to project' },
  '/project-report-dpr/': { fam: 'biz', code: 'DPR · CMA', sub: 'Bank-ready project reports', steps: ['Project cost and means', 'Projections and ratios', 'CMA data prepared', 'Submitted to the bank'], chip: 'DSCR checked before filing' },
  '/business-registration/': { fam: 'corp', code: 'Start Right', sub: 'Company · LLP · Firm', steps: ['Structure chosen', 'Incorporation', 'PAN, TAN and GST', 'Udyam and licences'], chip: 'Ready to trade' },
  '/accounting-bookkeeping/': { fam: 'acc', code: 'Books', sub: 'Accounting and payroll', steps: ['Entries in Tally or cloud', 'Bank reconciled', 'Payroll processed', 'Monthly MIS report'], chip: 'Books closed every month' },
  '/companies-act-roc-compliance/': { fam: 'corp', code: 'Companies Act', sub: 'Filings and notices', steps: ['AOC-4 and MGT-7', 'ROC notice answered', 'Adjudication hearing', 'Compounding, if needed'], chip: 'Defaults regularised' },
  '/pf-esi-compliance/': { fam: 'corp', code: 'PF · ESI', sub: 'Labour law compliance', steps: ['Monthly ECR filed', 'ESI contributions paid', 'Inspection support', 'Section 7A inquiry'], chip: 'Paid by the 15th' },
  '/tds-tcs-compliance/': { fam: 'it', code: '24Q · 26Q', sub: 'TDS and TCS compliance', steps: ['Deducted at the right rate', 'Deposited by the 7th', 'Quarterly return filed', 'Form 16 and 16A issued'], chip: 'TRACES defaults cleared' },
  '/trusts-societies-cooperatives/': { fam: 'biz', code: 'Trusts', sub: 'Trusts, societies, cooperatives', steps: ['Deed or bylaws drafted', 'Registration', '12AB and 80G', 'Annual returns'], chip: 'Exemption kept valid' },

  '/msme/': { fam: 'msme', code: 'MSME', sub: 'From Udyam to recovery', steps: ['Udyam registration', 'CGTMSE-backed loan', 'Section 43B(h) payments', 'Samadhaan recovery'], chip: 'Paid within 45 days' },
  '/msme/udyam-registration/': { fam: 'msme', code: 'Udyam', sub: 'MSME registration', steps: ['Aadhaar and PAN', 'Investment and turnover', 'Certificate issued', 'Details kept current'], chip: 'Free on the official portal' },
  '/msme/loans-cgtmse/': { fam: 'msme', code: 'CGTMSE', sub: 'MSME loans', steps: ['Project report', 'Bank application', 'Guarantee cover', 'Loan sanctioned'], chip: 'Collateral-free cover' },
  '/msme/delayed-payments-samadhaan/': { fam: 'msme', code: 'Samadhaan', sub: 'Delayed payment recovery', steps: ['Invoice and acceptance', 'Interest calculated', 'Application filed', 'MSEFC conciliation'], chip: 'Interest at 3x bank rate' },
  '/msme/43bh-payment-rule/': { fam: 'msme', code: '43B(h)', sub: 'The 45-day payment rule', steps: ['Supplier classified', 'Due date: 15 or 45 days', 'Paid before 31 March', 'Deduction kept'], chip: 'Check any invoice below' },
  '/msme/compliance/': { fam: 'msme', code: 'MSME-1', sub: 'MSME compliance', steps: ['MSME-1 half-yearly return', 'Udyam kept current', 'GeM listing', 'Records maintained'], chip: 'Overdue dues reported' },

  '/tools/old-vs-new-tax-regime/': { fam: 'it', code: 'Old vs New', sub: 'Tax regime calculator', steps: ['Enter your income', 'Enter your deductions', 'Both regimes computed', 'Lower tax shown'], chip: 'Free, no sign-up' },
  '/tools/gst-late-fee-interest/': { fam: 'gst', code: 'Late Fee', sub: 'GST late fee and interest', steps: ['Choose the return', 'Enter the due date', 'Enter the filing date', 'Fee and interest shown'], chip: 'Free, no sign-up' },
  '/tools/gst-appeal-pre-deposit/': { fam: 'lit', code: 'Pre-deposit', sub: 'GST appeal calculator', steps: ['Enter the disputed tax', 'Choose the forum', 'Cap applied', 'Deposit shown'], chip: 'Free, no sign-up' },

  // Tamil drafts (noindex until the team approves them; review these labels with the page text).
  '/ta/': { fam: 'it', code: 'Wealth Bridge', sub: 'வரி · GST · MSME', how: 'எப்படி நடக்கிறது', steps: ['ரிட்டர்ன் தாக்கல்', 'நோட்டீஸ் பதில்', 'மேல்முறையீடு', 'MSME மற்றும் மானியம்'], chip: 'வேலூர் · சென்னை' },
  '/ta/income-tax/': { fam: 'it', code: 'வருமான வரி', sub: 'ரிட்டர்ன் · நோட்டீஸ்', how: 'எப்படி நடக்கிறது', steps: ['AIS, 26AS சரிபார்ப்பு', 'ரிட்டர்ன் தாக்கல்', 'நோட்டீஸ் பதில்', 'மேல்முறையீடு'], chip: 'AIS பொருத்தம் சரிபார்ப்பு' },
  '/ta/gst/': { fam: 'gst', code: 'GST', sub: 'ரிட்டர்ன் · நோட்டீஸ்', how: 'எப்படி நடக்கிறது', steps: ['GSTR-1, GSTR-3B', 'GSTR-2B உடன் ITC பொருத்தம்', 'GSTR-9 ஆண்டு ரிட்டர்ன்', 'நோட்டீஸ் மற்றும் மேல்முறையீடு'], chip: 'ஒவ்வொரு மாதமும் ITC சரிபார்ப்பு' },
  '/ta/tax-notice/': { fam: 'lit', code: 'நோட்டீஸ்', sub: 'வருமான வரி மற்றும் GST', how: 'எப்படி நடக்கிறது', steps: ['கால வரம்பு சரிபார்ப்பு', 'எண்களின் பொருத்தம்', 'ஆவணங்களுடன் பதில்', 'தேவைப்பட்டால் மேல்முறையீடு'], chip: 'பதில் தேதி முதலில்' },
  '/ta/msme/': { fam: 'msme', code: 'MSME', sub: 'பதிவு · கடன் · பணம்', how: 'எப்படி நடக்கிறது', steps: ['Udyam பதிவு', 'CGTMSE கடன்', '45 நாளில் பணம்', 'Samadhaan மீட்பு'], chip: '45 நாட்களுக்குள் பணம்' },
};