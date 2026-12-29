/**
 * Smooth sliding active-pill indicator for segmented controls and filter bars.
 */

export function createPillGlide(container, options = {}) {
  if (!container) return { sync: () => {}, destroy: () => {} };

  const { activeSelector = '.is-active', indicatorClass = 'vnt-pill-glide' } = options;

  let pill = container.querySelector(`:scope > .${indicatorClass}`);
  if (!pill) {
    pill = document.createElement('span');
    pill.className = indicatorClass;
    pill.setAttribute('aria-hidden', 'true');
    container.prepend(pill);
  }
  container.classList.add('vnt-has-glide');

  const sync = (instant = false) => {
    const active = container.querySelector(activeSelector);
    if (!active) {
      pill.style.opacity = '0';
      return;
    }
    const cRect = container.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    if (!aRect.width || !aRect.height) return;

    const x = aRect.left - cRect.left + container.scrollLeft;
    const y = aRect.top - cRect.top + container.scrollTop;

    if (instant) pill.style.transition = 'none';
    pill.style.opacity = '1';
    pill.style.width = `${aRect.width.toFixed(1)}px`;
    pill.style.height = `${aRect.height.toFixed(1)}px`;
    pill.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;

    if (instant) {
      void pill.offsetWidth;
      pill.style.transition = '';
    }
  };

  let observer = null;
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(() => sync(true));
    observer.observe(container);
  }
  const onResize = () => sync(true);
  window.addEventListener('resize', onResize);

  sync(true);

  return {
    sync,
    destroy() {
      observer?.disconnect();
      window.removeEventListener('resize', onResize);
      pill.remove();
      container.classList.remove('vnt-has-glide');
    },
  };
}
