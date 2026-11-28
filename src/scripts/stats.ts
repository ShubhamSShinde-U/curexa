/**
 * stats.ts
 * Animates numeric stat counters when they scroll into view.
 * Each <b> element should carry data attributes:
 *   data-target  – the final numeric value
 *   data-suffix  – string appended after the number  (e.g. "%")
 *   data-prefix  – string prepended before the number (e.g. "<")
 */
export function initStats(): void {
  const nums = document.querySelectorAll<HTMLElement>('.nums b[data-target]');
  if (!nums.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target as HTMLElement;
      observer.unobserve(el);
      countUp(el);
    });
  }, { threshold: 0.5 });

  nums.forEach(n => observer.observe(n));
}

function countUp(el: HTMLElement): void {
  const target   = parseFloat(el.dataset.target  ?? '0');
  const suffix   = el.dataset.suffix  ?? '';
  const prefix   = el.dataset.prefix  ?? '';
  const duration = 1600; // ms
  const start    = performance.now();

  // For target === 0 just set immediately
  if (target === 0) {
    el.textContent = prefix + '0' + suffix;
    return;
  }

  function step(now: number): void {
    const progress = Math.min((now - start) / duration, 1);
    // easeOutCubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const value  = eased * target;
    const display = Number.isInteger(target) ? Math.floor(value) : value.toFixed(1);
    el.textContent = prefix + display + suffix;

    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = prefix + target + suffix; // snap to exact final value
  }

  requestAnimationFrame(step);
}
