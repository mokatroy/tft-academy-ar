/**
 * Global image fallback: if an icon file is missing (or fails to load), hide the
 * <img> and mark its container so the placeholder styling in index.css takes
 * over instead of a broken-image glyph. One listener keeps every page covered
 * without touching each <img>.
 */
export function installImageFallback(): void {
  document.addEventListener(
    'error',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLImageElement)) return;
      target.classList.add('img-missing');
      target.removeAttribute('src');
      target.setAttribute('aria-hidden', 'true');
      const wrapper = target.parentElement;
      if (wrapper) {
        wrapper.classList.add('img-slot-missing');
        const alt = target.alt?.trim();
        if (alt) wrapper.setAttribute('data-img-fallback', alt.slice(0, 1).toUpperCase());
      }
    },
    true,
  );
}
