/**
 * Interactive 3D cylindrical CSS orbit carousel with pointer drag and auto-rotation.
 */

export function createOrbitCarousel(stageEl, viewportEl, options = {}) {
  if (!stageEl || !viewportEl) {
    return {
      layout: () => {},
      next: () => {},
      prev: () => {},
      setAuto: () => {},
      destroy: () => {},
    };
  }

  const {
    itemSelector = '.vnt-orbit-item',
    autoRotate = true,
    autoSpeed = 0.42,
    dragFactor = 0.35,
    minRadius = 260,
    radiusPerItem = 52,
  } = options;

  let angle = 0;
  let stepDeg = 45;
  let auto = Boolean(autoRotate);
  let dragging = false;
  let startX = 0;
  let baseAngle = 0;

  const applyAngle = () => {
    stageEl.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
  };

  const layout = () => {
    const items = Array.from(stageEl.querySelectorAll(itemSelector));
    const count = Math.max(1, items.length);
    stepDeg = 360 / count;
    const radius = Math.max(minRadius, Math.round(count * radiusPerItem));
    items.forEach((item, idx) => {
      item.style.transform = `rotateY(${(idx * stepDeg).toFixed(2)}deg) translateZ(${radius}px)`;
    });
    applyAngle();
  };

  const onPointerDown = (e) => {
    if (e.target.closest('a, button, input')) return;
    dragging = true;
    startX = e.clientX;
    baseAngle = angle;
    stageEl.style.transition = 'none';
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    angle = baseAngle + (e.clientX - startX) * dragFactor;
    applyAngle();
  };

  const onPointerUp = () => {
    if (!dragging) return;
    dragging = false;
    stageEl.style.transition = '';
  };

  viewportEl.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const timer = setInterval(() => {
    if (auto && !dragging && !reducedMotion) {
      angle -= autoSpeed;
      applyAngle();
    }
  }, 45);

  layout();

  return {
    layout,
    next() {
      angle -= stepDeg;
      applyAngle();
    },
    prev() {
      angle += stepDeg;
      applyAngle();
    },
    setAuto(flag) {
      auto = Boolean(flag);
    },
    isAuto() {
      return auto;
    },
    destroy() {
      clearInterval(timer);
      viewportEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    },
  };
}
