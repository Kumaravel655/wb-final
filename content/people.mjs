// Profile pages (Dec 2026). Facts only as already published on the About page; add qualifications here when confirmed.
const ul = (...i) => `<ul class="ticks">${i.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const facts = (rows) => `<dl class="key-facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

export const people = [
{
  path: '/about/dineshbabu-sundaramoorthy/', crumbs: [['About', '/about/']], crumbLabel: 'Dineshbabu Sundaramoorthy',
  title: 'Dineshbabu Sundaramoorthy, Founder | Wealth Bridge',
  description: 'Dineshbabu Sundaramoorthy founded Wealth Bridge in Vellore in 2013. He leads its GST and income tax proceedings, and personally reviews every notice reply and appeal.',
  eyebrow: 'Founder and Principal Advisor', h1: 'Dineshbabu Sundaramoorthy',
  lead: 'Dineshbabu Sundaramoorthy founded Wealth Bridge in Vellore in 2013 and has led it ever since, from a one-desk return filing practice to a team of tax and business consultants in two cities. He personally reviews every notice reply and appeal the firm files.',
  profile: true, heroButtons: false, enquiry: false, disclaimer: false, waTopic: 'speaking with Dineshbabu Sundaramoorthy',
  sections: [
    { id: 'facts', h2: 'At a glance', html: facts([
      ['In practice since', '2013, when he founded Wealth Bridge in Vellore.'],
      ['Leads', 'The firm\'s GST and income tax proceedings: scrutiny, show cause notices, reassessment and appeals.'],
      ['Reviews', 'Every notice reply and appeal before it is filed.'],
      ['Offices', 'Katpadi, Vellore (head office) and Vadapalani, Chennai.'],
    ]) },
    { id: 'work', h2: 'Areas of work', html: ul(
      '<a href="/gst-notice-reply/">GST notices</a>, adjudication and <a href="/gst-appeals/">appeals</a>, including preparation for the <a href="/gst-tribunal-appeals/">GST Appellate Tribunal</a>',
      '<a href="/income-tax-notice-reply/">Income tax scrutiny and reassessment</a>, and <a href="/income-tax-appeals/">first appeals</a>',
      '<a href="/pf-esi-compliance/">PF and ESI</a> inquiries, and <a href="/companies-act-roc-compliance/">Companies Act</a> matters',
      '<a href="/government-subsidies/">Government subsidy advisory</a>, <a href="/project-report-dpr/">project finance</a> and <a href="/msme/">MSME support</a>',
      'Formation of <a href="/trusts-societies-cooperatives/">trusts and cooperative societies</a>',
    ) },
    { id: 'approach', h2: 'How he works', html: '<p>Most tax disputes are decided by the record built at the notice stage. Dineshbabu\'s practice is to check the time limit and jurisdiction first, reconcile the figures, and file a reply that an appellate authority can follow page by page. Where a matter goes to the High Court, he works with the client\'s advocate, who files and argues it, and prepares the facts, computations and papers. <a href="/tax-litigation/">How we approach a dispute</a></p>' },
    { id: 'community', h2: 'Beyond the practice', html: '<p>He is a co-founder of Thiran Innovation Foundation, a not-for-profit Section 8 company that supports startup incubation across technology sectors.</p>' },
    { id: 'contact', h2: 'Speak with the team', html: '<p>Send the notice, order or requirement through the <a href="/contact/#enquiry">enquiry form</a> or on WhatsApp. Every significant matter is reviewed by Dineshbabu before anything is filed.</p>' },
  ],
  related: [['About Wealth Bridge', '/about/'], ['Tax litigation', '/tax-litigation/'], ['Insights', '/insights/']],
},
];
