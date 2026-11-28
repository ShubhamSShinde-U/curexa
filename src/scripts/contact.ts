/**
 * contact.ts
 * Handles:
 *  - Form submit validation with focused field on error
 *  - Live per-field valid/invalid CSS state classes
 *  - Character counter on the message textarea (max 500)
 */
export function initContact(): void {
  const form = document.getElementById('f') as HTMLFormElement | null;
  const ok   = document.getElementById('ok') as HTMLElement | null;
  if (!form) return;

  // ── Submit handler ────────────────────────────────────────────────────────
  form.addEventListener('submit', (ev: SubmitEvent) => {
    ev.preventDefault();
    const f = ev.target as HTMLFormElement & {
      n: HTMLInputElement;
      e: HTMLInputElement;
    };

    if (!f.n.value.trim() || !f.e.value || !f.e.validity.valid) {
      (f.n.value.trim() ? f.e : f.n).focus();
      return;
    }

    if (ok) {
      ok.style.display = 'block';
      setTimeout(() => { ok.style.display = 'none'; }, 6000);
    }
    f.reset();
    // Clear live-state classes after reset
    form.querySelectorAll<HTMLElement>('.valid, .invalid').forEach(el => {
      el.classList.remove('valid', 'invalid');
    });
    updateCounter(0);
  });

  // ── Live validation feedback ──────────────────────────────────────────────
  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach(el => {
    el.addEventListener('input', () => validateField(el));
    el.addEventListener('blur',  () => validateField(el));
  });

  function validateField(el: HTMLInputElement | HTMLTextAreaElement): void {
    const hasValue = el.value.trim() !== '';
    el.classList.toggle('valid',   hasValue && el.validity.valid);
    el.classList.toggle('invalid', !el.validity.valid && el.value !== '');
  }

  // ── Character counter ─────────────────────────────────────────────────────
  const MAX = 500;
  const textarea = form.querySelector<HTMLTextAreaElement>('textarea[name="m"]');
  const counter  = form.querySelector<HTMLElement>('.char-count');

  function updateCounter(len: number): void {
    if (!counter) return;
    counter.textContent = `${len} / ${MAX}`;
    counter.classList.toggle('over', len > MAX);
  }

  if (textarea && counter) {
    textarea.addEventListener('input', () => {
      if (textarea.value.length > MAX) {
        textarea.value = textarea.value.slice(0, MAX);
      }
      updateCounter(textarea.value.length);
    });
    updateCounter(0);
  }
}
