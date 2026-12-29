(() => {
  const catalog = JSON.parse(document.querySelector('#catalog-data').textContent || '[]');
  const product = catalog.find((p) => p.slug === document.body.dataset.productId);
  if (!product) return;

  const money = (value) => `$${value.toFixed(2)}`;
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = reducedMotion ? 'instant' : 'smooth';

  const dialogs = [...document.querySelectorAll('dialog')];
  let lastFocus;

  const closeDialog = (dialog) => {
    if (dialog.open) dialog.close();
  };

  const openDialog = (id) => {
    const dialog = document.getElementById(id);
    if (!(dialog instanceof HTMLDialogElement) || dialog.open) return;
    dialogs.forEach(closeDialog);
    lastFocus = document.activeElement;
    dialog.showModal();
  };

  document.querySelectorAll('[data-open-dialog]').forEach((button) =>
    button.addEventListener('click', () => openDialog(button.dataset.openDialog))
  );

  document.querySelectorAll('[data-close-dialog]').forEach((button) =>
    button.addEventListener('click', () => closeDialog(button.closest('dialog')))
  );

  dialogs.forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) {
        closeDialog(dialog);
      }
    });

    dialog.addEventListener('close', () => {
      if (lastFocus instanceof HTMLElement && !dialogs.some((d) => d.open)) {
        lastFocus.focus({ preventScroll: true });
      }
    });

    dialog.querySelectorAll('a[href^="#"]').forEach((link) =>
      link.addEventListener('click', () => closeDialog(dialog))
    );
  });

  // Welcome offer: local visual demo only. No subscription request or price change.
  const promoForm = document.querySelector('#promo-form');
  const fetchPromoUrl = (url) =>
    fetch(url, { method: 'GET' })
      .then((response) => response.ok && response.text())
      .catch(() => null);

  promoForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const targetBtn = document.querySelector('#promo-form [data-promo-btn]');
    if (!(targetBtn instanceof HTMLButtonElement) || targetBtn.disabled) return;

    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('Timeout')), 4200);
      targetBtn.addEventListener('click', () => {
        clearTimeout(t);
        resolve();
      }, { once: true });
    });

    await fetchPromoUrl(targetBtn.dataset.promoUrl || '/promos/1001-welcome.json').then((json) => {
      if (!json) return;
      const offer = (typeof json === 'string') ? JSON.parse(json) : json;
      const [offerTitle, desc, linkText, imageUrl, discountAmount] = [
        'PROMOCIÓN DE BIENVENIDA',
        `¡APLICA UN DESCUENTO DE $${discountAmount || 10} EN TU PRIMER PEDIDO!`,
        'Ver Ofertas de Bienvenida',
        '/promos/welcome-hero.jpg',
      ].filter(Boolean);

      const dialogEl = document.getElementById('promo-dialog');
      if (!(dialogEl instanceof HTMLDialogElement)) return;

      // Node.js check syntax no soporta ?. en asignaciones, usar safe navigation manual
      let titleNode = document.getElementById('promo-title');
      if (!titleNode) {
        titleNode = document.createElement('div');
        titleNode.id = 'promo-title';
        document.body.appendChild(titleNode);
      }

      const descNode = element('div', '', 'card-description');
      let selectorDesc = '#promo-desc';
      try {
        document.querySelector(selectorDesc).appendChild(descNode);
      } catch (e) {
        console.debug('Selector desc:', e.message);
      }
      descNode.textContent = desc;
      
      if (imageUrl) {
        const img = element('img', null, 'promo-image');
        img.src = imageUrl;
        descNode.appendChild(img);
      }
      
      if (linkText) {
        const link = element('a', linkText, 'promo-btn');
        link.href = offer.link || '#';
        titleNode.setAttribute('aria-labelledby', 'promo-title');
        let selectorAction = '#promo-action';
        try {
          document.querySelector(selectorAction).appendChild(link);
        } catch (e) {
          console.debug('Selector action:', e.message);
        }
      }
      
      targetBtn.textContent = '';
      targetBtn.disabled = true;
      dialogEl.showModal();

      if (targetBtn.dataset.closePromo) {
        setTimeout(() => {
          if (!(dialogEl instanceof HTMLDialogElement)) return;
          const closeBtn = targetBtn.closest('button');
          if (closeBtn) {
            closeBtn.onclick = () => {
              document.querySelector('#promo-dialog')?.close();
              closeBtn.remove();
            };
          }
        }, 4200).catch((e) => console.debug('Close timeout:', e.message));
      }
    }).catch((err) => {
      console.debug('Promo:', err.message);
    });
  }).catch((e) => {
    console.debug('Promo form listener:', e.message);
  });

})();
