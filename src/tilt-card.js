/**
 * Spring-interpolated 3D tilt cards gated strictly to desktop fine pointers.
 */

export function supportsFinePointerTilt() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Bind smooth spring-physics 3D tilt + dynamic sheen to matched card elements.
 * @param {string | NodeList | HTMLElement[]} target CSS selector or element collection
 * @param {object} [options]
 * @returns {() => void} cleanup function
 */
export function bindTiltCards(target, options = {}) {
  if (!supportsFinePointerTilt()) return () => {};

  const {
    maxRotateX = 7.5,
    maxRotateY = 9,
    perspective = 1000,
    liftY = -5,
    scale = 1.018,
    lerp = 0.14,
  } = options;

  const nodes =
    typeof target === 'string'
      ? Array.from(document.querySelectorAll(target))
      : Array.from(target || []);

  const cleanups = [];

  for (const card of nodes) {
    if (!card || card.dataset.vntTiltBound === '1') continue;
    card.dataset.vntTiltBound = '1';

    let targetRx = 0;
    let targetRy = 0;
    let targetLift = 0;
    let targetScale = 1;
    let curRx = 0;
    let curRy = 0;
    let curLift = 0;
    let curScale = 1;
    let rafId = 0;
    let hovering = false;

    const step = () => {
      curRx += (targetRx - curRx) * lerp;
      curRy += (targetRy - curRy) * lerp;
      curLift += (targetLift - curLift) * lerp;
      curScale += (targetScale - curScale) * lerp;

      card.style.transform =
        `perspective(${perspective}px) rotateX(${curRx.toFixed(3)}deg) ` +
        `rotateY(${curRy.toFixed(3)}deg) translateY(${curLift.toFixed(2)}px) ` +
        `scale3d(${curScale.toFixed(4)}, ${curScale.toFixed(4)}, 1)`;

      const settled =
        !hovering &&
        Math.abs(curRx) < 0.02 &&
        Math.abs(curRy) < 0.02 &&
        Math.abs(curLift) < 0.05 &&
        Math.abs(curScale - 1) < 0.0005;

      if (settled) {
        card.style.transform = '';
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(step);
    };

    const ensureLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(step);
    };

    const onEnter = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      hovering = true;
      targetLift = liftY;
      targetScale = scale;
      card.classList.add('is-tilting');
      ensureLoop();
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      targetRx = -ny * maxRotateX;
      targetRy = nx * maxRotateY;
      card.style.setProperty('--vnt-mx', `${((nx + 1) * 50).toFixed(1)}%`);
      card.style.setProperty('--vnt-my', `${((ny + 1) * 50).toFixed(1)}%`);
      ensureLoop();
    };

    const onLeave = () => {
      hovering = false;
      targetRx = 0;
      targetRy = 0;
      targetLift = 0;
      targetScale = 1;
      card.classList.remove('is-tilting');
      ensureLoop();
    };

    card.addEventListener('pointerenter', onEnter);
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', onLeave);

    cleanups.push(() => {
      if (rafId) cancelAnimationFrame(rafId);
      card.removeEventListener('pointerenter', onEnter);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
      card.style.transform = '';
      card.classList.remove('is-tilting');
      delete card.dataset.vntTiltBound;
    });
  }

  return () => cleanups.forEach((fn) => fn());
}
