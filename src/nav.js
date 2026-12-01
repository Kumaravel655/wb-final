// Dropdowns in the main navigation. Hover opens them on desktop (CSS); the chevron buttons make them
// work by keyboard and touch, and as accordions inside the mobile menu.
export function initNav() {
  const buttons = [...document.querySelectorAll('.drop-btn')];
  if (!buttons.length) return;
  const close = (except) => buttons.forEach((b) => {
    if (b === except) return;
    b.setAttribute('aria-expanded', 'false');
    document.getElementById(b.getAttribute('aria-controls'))?.classList.remove('open');
  });
  buttons.forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = btn.getAttribute('aria-expanded') !== 'true';
      close(btn);
      btn.setAttribute('aria-expanded', String(open));
      panel?.classList.toggle('open', open);
    });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.has-drop')) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openBtn = buttons.find((b) => b.getAttribute('aria-expanded') === 'true');
    if (openBtn) { close(); openBtn.focus(); }
  });
}
