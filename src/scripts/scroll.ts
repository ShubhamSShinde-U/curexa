/**
 * scroll.ts
 * Scroll-triggered reveal animation.
 * Any element with class "reveal" starts invisible and slides up into view
 * when it enters the viewport.
 * Optional: add style="--reveal-delay: N" (N in tenths of a second) for stagger.
 * Respects prefers-reduced-motion.
 */
export function initScrollReveal(): void {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
    // Skip animation entirely — make all .reveal elements visible immediately
    document.querySelectorAll<HTMLElement>('.reveal').forEach(el => {
      el.classList.add('revealed');
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      (entry.target as HTMLElement).classList.add('revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll<HTMLElement>('.reveal').forEach(el => observer.observe(el));
}
