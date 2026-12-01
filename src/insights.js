// Insights index: category chips and text search, entirely in the page (no network calls).
export function initInsights() {
  const list = document.querySelector('[data-ins-list]'); if (!list) return;
  const input = document.querySelector('[data-ins-search]');
  const chips = [...document.querySelectorAll('.chip[data-filter]')];
  const empty = document.querySelector('[data-ins-empty]');
  let cat = new URLSearchParams(location.search).get('category') || '';
  const apply = () => {
    const q = (input.value || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    list.querySelectorAll('.ins-card').forEach((li) => {
      const ok = (!cat || li.dataset.cat === cat) && q.every((w) => li.dataset.text.includes(w));
      li.hidden = !ok; if (ok) shown++;
    });
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === cat)));
    empty.hidden = shown > 0;
  };
  chips.forEach((c) => c.addEventListener('click', () => { cat = c.dataset.filter; apply(); }));
  input.addEventListener('input', apply);
  apply();
}
