// "Who we work with": one card at a time, chosen from the buttons. Without this file the six cards
// stay a plain grid and the buttons stay hidden. Left and right arrow keys move between the buttons.
export function initWho() {
  const pick = document.querySelector('.who-pick');
  if (!pick) return;
  const list = document.querySelector('.ind-cards');
  const cards = [...list.children];
  const buttons = [...pick.querySelectorAll('button')];
  const pad = (n) => String(n).padStart(2, '0');
  cards.forEach((c, n) => { c.dataset.n = `${pad(n + 1)} / ${pad(cards.length)}`; });

  const show = (i, focus = false) => {
    buttons.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    cards.forEach((c, n) => { c.hidden = n !== i; });
    pick.style.setProperty('--who-i', i);
    if (focus) buttons[i].focus();
  };

  buttons.forEach((b, i) => {
    b.addEventListener('click', () => show(i));
    b.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      show((i + (e.key === 'ArrowRight' ? 1 : buttons.length - 1)) % buttons.length, true);
    });
  });
  list.classList.add('is-picker');
  list.setAttribute('aria-live', 'polite');
  pick.hidden = false;
  show(0);
}
