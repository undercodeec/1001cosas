(() => {
  // Animación de bolsa compartida entre la ficha de producto y la página de
  // inicio: el producto vuela hasta la tote y se guarda tras el frente.
  if (window.cartBag) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bagTimers = new Set();
  const schedule = (fn, ms) => { const id = setTimeout(() => { bagTimers.delete(id); fn(); }, ms); bagTimers.add(id); return id; };
  const cancel = () => {
    bagTimers.forEach((id) => clearTimeout(id));
    bagTimers.clear();
    document.querySelectorAll('.bolsa-layer').forEach((layer) => layer.remove());
  };
  const play = ({ image = '', sourceElement = null, onDone = () => {} } = {}) => {
    const template = document.querySelector('#bolsa-arte');
    if (!(template instanceof HTMLTemplateElement) || reducedMotion) { onDone(); return; }
    const fragment = template.content.cloneNode(true);
    const layer = fragment.querySelector('.bolsa-layer');
    const tote = fragment.querySelector('.bolsa-tote');
    if (!layer || !tote) { onDone(); return; }

    const sourceRect = sourceElement && typeof sourceElement.getBoundingClientRect === 'function' ? sourceElement.getBoundingClientRect() : null;
    const sourceImage = image || '';
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const toteWidth = Math.max(180, Math.min(vw * 0.195, 282));
    const toteHeight = toteWidth * 1.18;
    const toteLeft = (vw - toteWidth) / 2;
    const toteTop = Math.max(12, vh - toteHeight - vh * 0.045);
    tote.style.cssText = `left:${toteLeft}px;top:${toteTop}px;width:${toteWidth}px;height:${toteHeight}px`;
    document.body.append(fragment);

    if (sourceImage) {
      const parcelSize = Math.min(toteWidth * 0.52, 150);
      const parcel = document.createElement('img');
      parcel.className = 'bolsa-parcel';
      parcel.alt = '';
      parcel.decoding = 'async';
      parcel.src = sourceImage;
      parcel.style.width = `${parcelSize}px`;
      parcel.style.height = `${parcelSize}px`;
      layer.querySelector('.bolsa-plano')?.append(parcel);

      const originX = sourceRect ? sourceRect.left + sourceRect.width / 2 : vw / 2;
      const originY = sourceRect ? sourceRect.top + sourceRect.height / 2 : vh * 0.4;
      const startX = originX - toteLeft - parcelSize / 2;
      const startY = originY - toteTop - parcelSize / 2;
      const endX = toteWidth * 0.55 - parcelSize / 2;
      const endY = toteHeight * 0.36 - parcelSize / 2;
      const lift = Math.max(46, Math.min(120, vh * 0.12));
      const midX = startX + (endX - startX) * 0.55;
      const midY = Math.min(startY, endY) - lift;
      const lateX = startX + (endX - startX) * 0.88;
      const lateY = midY + (endY - midY) * 0.58;
      const frame = (x, y, r, sx, sy = sx) => `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${r}deg) scale(${sx}, ${sy})`;
      const flight = [
        { offset: 0, easing: 'ease-out', transform: frame(startX, startY, 0, 1, 1) },
        { offset: 0.18, easing: 'cubic-bezier(.38,.02,.22,1)', transform: frame(startX + (endX - startX) * 0.03, startY - lift * 0.28, -6, 1.01, 1.01) },
        { offset: 0.52, easing: 'ease-in-out', transform: frame(midX, midY, -8, 0.98, 0.98) },
        { offset: 0.72, easing: 'cubic-bezier(.48,0,.7,.68)', transform: frame(lateX, lateY, -3, 0.91, 0.9) },
        { offset: 0.94, easing: 'ease-out', transform: frame(endX, endY, -0.8, 0.83, 0.249) },
        { offset: 1, easing: 'linear', transform: frame(endX, endY - 3, 0, 0.83, 0.2656) },
      ];
      try { parcel.animate(flight, { duration: 720, delay: 110, easing: 'linear', fill: 'both' }); } catch { /* Sin animación de vuelo. */ }
    }
    try {
      for (const selector of ['.bolsa-shadow', '.bolsa-interior', '.bolsa-face', '.bolsa-rope']) {
        tote.querySelector(selector)?.animate([
          { translate: '0px 212px', opacity: 0.04 },
          { translate: '0px -3px', opacity: 1, offset: 0.68 },
          { translate: '0px 0px', opacity: 1 },
        ], { duration: 240, easing: 'cubic-bezier(.15,.7,.22,1)', fill: 'both' });
      }
      tote.animate([
        { transform: 'translateY(0px)', opacity: 1 },
        { transform: 'translateY(8px)', opacity: 1, offset: 0.35 },
        { transform: `translateY(${Math.round(toteHeight * 0.72)}px)`, opacity: 0 },
      ], { duration: 260, delay: 780, easing: 'ease-in', fill: 'forwards' });
    } catch { /* La bolsa se muestra sin animación si el navegador no la admite. */ }
    schedule(onDone, 860);
    schedule(() => layer.remove(), 1080);
  };
  window.addEventListener('pagehide', cancel);
  window.cartBag = { play, cancel };
})();
