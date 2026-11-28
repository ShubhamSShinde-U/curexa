/**
 * header.ts
 * Handles:
 *  - Mobile hamburger menu open/close (keyboard, outside-click, resize dismiss)
 *  - Scroll-aware "scrolled" class on <header> for elevated shadow / opacity
 */
export function initHeader(): void {
  const btn    = document.querySelector<HTMLButtonElement>('.menu-btn');
  const menu   = document.getElementById('menu');
  const header = document.querySelector<HTMLElement>('header');

  // ── Mobile menu ──────────────────────────────────────────────────────────
  function setOpen(open: boolean): void {
    btn?.setAttribute('aria-expanded', String(open));
    btn?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu?.classList.toggle('open', open);
  }

  btn?.addEventListener('click', () =>
    setOpen(btn.getAttribute('aria-expanded') !== 'true')
  );

  menu?.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => setOpen(false))
  );

  document.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape') setOpen(false);
  });

  document.addEventListener('click', (e: MouseEvent) => {
    if (!(e.target as HTMLElement).closest('header')) setOpen(false);
  });

  matchMedia('(min-width:901px)').addEventListener('change', (e: MediaQueryListEvent) => {
    if (e.matches) setOpen(false);
  });

  // ── Scroll-aware header ───────────────────────────────────────────────────
  const onScroll = (): void => {
    header?.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load in case page is already scrolled
}
