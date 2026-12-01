// MSME category checker (limits in force from 1 April 2025; see content/LEGAL-FACTS.md).
// The category is the lowest one whose investment AND turnover limits are both met.
const LIMITS = [['Micro', 2.5, 10], ['Small', 25, 100], ['Medium', 125, 500]];
const num = (v) => { const n = parseFloat(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(n) && n >= 0 ? n : NaN; };

export function initMsmeClass() {
  document.querySelectorAll('[data-msme-class]').forEach((box) => {
    const inv = box.querySelector('[data-mc-inv]');
    const turn = box.querySelector('[data-mc-turn]');
    const out = box.querySelector('[data-mc-out]');
    const run = () => {
      const i = num(inv.value); const t = num(turn.value);
      box.dataset.cat = '';
      if (Number.isNaN(i) || Number.isNaN(t)) { out.textContent = 'Enter both figures in ₹ crore, for example 1.5.'; return; }
      const hit = LIMITS.find(([, li, lt]) => i <= li && t <= lt);
      if (!hit) { out.innerHTML = '<b>Above the MSME limits.</b> Investment above ₹125 crore or turnover above ₹500 crore is outside the MSME definition.'; box.dataset.cat = 'none'; return; }
      const [name, li, lt] = hit;
      const idx = LIMITS.indexOf(hit); let why = '';
      if (idx > 0) {
        const [prev, pi, pt] = LIMITS[idx - 1]; const p = prev.toLowerCase();
        why = i > pi && t > pt ? ` (investment and turnover both above the ${p} limits)` : i > pi ? ` (investment above the ${p} limit)` : ` (turnover above the ${p} limit)`;
      }
      out.innerHTML = `<b>${name} enterprise</b>${why}: within ₹${li} crore investment and ₹${lt} crore turnover. ${name !== 'Medium' ? 'Registered micro and small suppliers are covered by the 45-day payment rule.' : 'Medium enterprises are outside the 45-day payment rule.'}`;
      box.dataset.cat = name.toLowerCase();
    };
    inv.addEventListener('input', run); turn.addEventListener('input', run);
    run();
  });
}
