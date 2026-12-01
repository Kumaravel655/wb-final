// Enquiry form: validation, service preselection from ?service=, and submission.
// Submits to /api/enquiry.php (PHP hosting). If that endpoint is unavailable (static or Node hosting
// without a mail handler), the enquiry opens in WhatsApp instead, so no enquiry is lost.
import { track } from './analytics.js';

const WA = 'https://wa.me/918667753901';
const PHONE_RE = /^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setErr(form, name, msg) {
  const field = form.elements[name];
  const err = form.querySelector(`#${field.id}-err`);
  if (err) err.textContent = msg || '';
  field.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (msg && err) field.setAttribute('aria-describedby', err.id); else field.removeAttribute('aria-describedby');
  return !msg;
}

function validate(form) {
  const v = (n) => form.elements[n].value.trim();
  const checks = [
    setErr(form, 'name', v('name').length < 2 ? 'Please enter your name.' : ''),
    setErr(form, 'phone', !PHONE_RE.test(v('phone')) ? 'Please enter a 10-digit Indian mobile number.' : ''),
    setErr(form, 'email', v('email') && !EMAIL_RE.test(v('email')) ? 'Please check the email address, or leave it empty.' : ''),
    setErr(form, 'service', !v('service') ? 'Please choose the service you need.' : ''),
    setErr(form, 'message', v('message').length < 10 ? 'Please describe your requirement in a sentence or two.' : ''),
    setErr(form, 'consent', !form.elements.consent.checked ? 'Please tick the box so that we can contact you.' : ''),
  ];
  return checks.every(Boolean);
}

function waText(form) {
  const f = form.elements; const sel = f.service.selectedOptions[0]?.text || '';
  return ['Hello Wealth Bridge, I would like to make an enquiry.', `Name: ${f.name.value.trim()}`, `Mobile: ${f.phone.value.trim()}`,
    f.email.value.trim() && `Email: ${f.email.value.trim()}`, `Service: ${sel}`, f.department.value && `Department: ${f.department.value}`,
    f.year.value.trim() && `Year: ${f.year.value.trim()}`, `Details: ${f.message.value.trim()}`].filter(Boolean).join('\n');
}

export function initEnquiry() {
  const params = new URLSearchParams(location.search);
  document.querySelectorAll('form[data-enquiry]').forEach((form) => {
    const svc = params.get('service');
    if (svc && [...form.elements.service.options].some((o) => o.value === svc)) form.elements.service.value = svc;
    form.elements.started.value = String(Date.now());
    form.elements.page.value = location.pathname;
    const status = form.querySelector('.form-status');
    const btn = form.querySelector('button[type="submit"]');
    form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') validate(form); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.className = 'form-status'; status.textContent = '';
      if (!validate(form)) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
      const label = btn.innerHTML; btn.disabled = true; btn.textContent = 'Sending…';
      const service = form.elements.service.value;
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) throw Object.assign(new Error(data.error || 'unavailable'), { soft: res.status >= 400 && res.status < 500 && data.error });
        status.classList.add('ok');
        status.textContent = 'Thank you. Your enquiry has reached our team, and we will respond within one working day.';
        track('generate_lead', { form: 'enquiry', service, page_path: location.pathname });
        form.reset(); form.elements.started.value = String(Date.now()); form.elements.page.value = location.pathname;
      } catch (err) {
        status.classList.add('err');
        if (err.soft) { status.textContent = err.message; }
        else {
          const href = `${WA}?text=${encodeURIComponent(waText(form))}`;
          status.innerHTML = 'We could not send the form just now. <a href="" target="_blank" rel="noopener">Send the same enquiry on WhatsApp</a> or call +91 86677 53901.';
          status.querySelector('a').href = href;
          track('enquiry_fallback', { service });
        }
      } finally { btn.disabled = false; btn.innerHTML = label; }
    });
  });
}
