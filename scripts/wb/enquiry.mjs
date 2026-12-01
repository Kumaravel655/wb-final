// The enquiry form, used on Contact, the home page, Tax Litigation and every service page.
import { ICON, PHONE, PHONE_DISPLAY, WA, esc } from './site.mjs';
export const ENQ_RE = /<section class="section enquiry-sec" id="enquiry"[\s\S]*?<\/section>/;

export const SERVICES = [
  ['it-notice', 'Income tax notice'],
  ['gst-notice', 'GST notice'],
  ['it-appeal', 'Income tax appeal (CIT(A) / JCIT(A))'],
  ['gst-appeal', 'GST appeal (Section 107)'],
  ['tribunal', 'Tribunal matter (ITAT / GST Appellate Tribunal)'],
  ['high-court', 'High Court tax matter (appeal or writ)'],
  ['itr', 'Income tax return filing'],
  ['gst', 'GST registration or returns'],
  ['business', 'Business registration or consulting'],
  ['project-report', 'Project report or bank finance'],
  ['corporate', 'Company / MCA compliance'],
  ['other', 'Something else'],
];
export const DEPARTMENTS = ['Income Tax Department', 'GST: Central (CGST)', 'GST: State (Tamil Nadu Commercial Taxes)', 'Ministry of Corporate Affairs / ROC', 'EPFO / ESIC', 'Bank or financial institution', 'Not applicable / not sure'];

export function enquiryForm({ service = '', heading } = {}) {
  const opts = SERVICES.map(([k, t]) => `<option value="${k}"${k === service ? ' selected' : ''}>${esc(t)}</option>`).join('');
  const deps = DEPARTMENTS.map((d) => `<option>${esc(d)}</option>`).join('');
  return `<section class="section enquiry-sec" id="enquiry" aria-labelledby="enquiry-h">
 <div class="wrap enquiry-grid">
  <div class="enquiry-intro">
   <p class="eyebrow">Enquiry</p>
   <h2 class="sec-h" id="enquiry-h">${esc(heading || 'Tell us about your notice or requirement')}</h2>
   <p class="sec-intro">A member of our team reads every enquiry and responds within one working day. If a reply or appeal deadline is close, say so in the description, or call us.</p>
   <ul class="enq-alt">
    <li><a href="tel:${PHONE}" data-track="phone">${ICON.phone}<span><strong>Call</strong>${PHONE_DISPLAY}</span></a></li>
    <li><a href="${WA}" target="_blank" rel="noopener" data-track="whatsapp">${ICON.wa}<span><strong>WhatsApp</strong>Message our team</span></a></li>
   </ul>
   <ol class="enq-next" aria-label="What happens after you send an enquiry"><li><b>We read it</b><span>A team member reviews your enquiry and any deadline you mention.</span></li><li><b>We respond</b><span>By phone or WhatsApp within one working day, sooner if a deadline is close.</span></li><li><b>Scope and fee in writing</b><span>Agreed with you before any work begins.</span></li></ol>
   <p class="enq-safe"><strong>Your security:</strong> we will never ask for your income tax, GST or MCA portal password, or an OTP. Do not send them to anyone. Please do not attach documents here; once we respond, we will tell you how to share the notice securely.</p>
  </div>
  <form class="form enquiry-form" action="/api/enquiry.php" method="post" novalidate data-enquiry>
   <div class="form-head"><p class="form-head-h">Send an enquiry</p><p class="form-head-s">Takes about two minutes. Fields marked * are required.</p></div>
   <div class="f-row">
    <div class="f"><label for="enq-name">Name <span aria-hidden="true">*</span></label><input id="enq-name" type="text" name="name" autocomplete="name" required maxlength="80"><p class="f-err" id="enq-name-err"></p></div>
    <div class="f"><label for="enq-phone">Mobile number <span aria-hidden="true">*</span></label><input id="enq-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="16" pattern="(\\+?91[\\s-]?)?[6-9][0-9]{4}[\\s-]?[0-9]{5}"><p class="f-err" id="enq-phone-err"></p></div>
   </div>
   <div class="f"><label for="enq-email">Email address <span class="opt">(optional)</span></label><input id="enq-email" name="email" type="email" autocomplete="email" maxlength="120"><p class="f-err" id="enq-email-err"></p></div>
   <div class="f-row">
    <div class="f"><label for="enq-service">Service required <span aria-hidden="true">*</span></label><select id="enq-service" name="service" required><option value="">Choose one</option>${opts}</select><p class="f-err" id="enq-service-err"></p></div>
    <div class="f"><label for="enq-dept">Department <span class="opt">(optional)</span></label><select id="enq-dept" name="department"><option value="">Choose one</option>${deps}</select></div>
   </div>
   <div class="f"><label for="enq-year">Assessment year / financial year <span class="opt">(optional)</span></label><input id="enq-year" type="text" name="year" maxlength="40" placeholder="For example AY 2024-25 or FY 2023-24"></div>
   <div class="f"><label for="enq-msg">Brief description <span aria-hidden="true">*</span></label><textarea id="enq-msg" name="message" rows="4" required minlength="10" maxlength="2000" placeholder="What did you receive, from which office, and by when must you respond?"></textarea><p class="f-err" id="enq-msg-err"></p></div>
   <div class="hp" aria-hidden="true"><label for="enq-web">Leave this empty</label><input id="enq-web" type="text" name="website" tabindex="-1" autocomplete="off"></div>
   <input type="hidden" name="started" value="">
   <input type="hidden" name="page" value="">
   <div class="f f-check"><input id="enq-consent" name="consent" type="checkbox" value="yes" required><label for="enq-consent">I agree to be contacted about this enquiry and have read the <a href="/privacy-policy/">privacy policy</a>. <span aria-hidden="true">*</span></label><p class="f-err" id="enq-consent-err"></p></div>
   <button class="btn btn-lg enq-submit" type="submit">Send enquiry${ICON.arrow}</button>
   <p class="enq-promise">No obligation. We reply within one working day.</p>
   <p class="form-status" role="status" aria-live="polite"></p>
  </form>
 </div>
</section>`;
}
