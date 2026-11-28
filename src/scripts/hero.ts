/**
 * hero.ts
 * Parallax pointer-tracking for the hero section.
 * Moves the CSS custom properties --mx / --my and applies a subtle
 * 3-D perspective tilt to the bone SVG illustration.
 */
export function initHero(): void {
  const hero = document.getElementById('hero') as HTMLElement | null;
  const art  = document.getElementById('art')  as HTMLElement | null;
  if (!hero || !art) return;
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;

  hero.addEventListener('pointermove', (e: PointerEvent) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top)  / r.height;

    hero.style.setProperty('--mx', x * 100 + '%');
    hero.style.setProperty('--my', y * 100 + '%');

    art.style.transform =
      `perspective(900px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 10}deg)`;
  });

  hero.addEventListener('pointerleave', () => {
    art.style.transform = '';
  });
}
