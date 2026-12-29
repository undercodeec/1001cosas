(() => {
  // Carrito compartido entre la ficha de producto y la página de inicio.
  // Mismo estado (localStorage), mismo diálogo y mismo checkout por WhatsApp.
  if (window.cartDialog) return;
  const usd = (value) => `$${Number(value || 0).toFixed(2)} USD`;
  const setText = (selector, text) => { const node = document.querySelector(selector); if (node) node.textContent = text; };
  const storageKey = 'ouioui-demo-cart';
  const storageVersionKey = 'ouioui-demo-cart-version';
  const PRECIOS_VERSION = '2';
  const WHATSAPP_TIENDA = '593998170954';
  const checkoutForm = document.querySelector('#checkout-form');
  const shippingCost = Math.max(0, Number(checkoutForm?.dataset.shipping) || 0);
  const readCart = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey) || '[]');
      // Se descartan líneas antiguas de packs con descuento: ahora todo se vende por unidad.
      let items = Array.isArray(parsed) ? parsed.filter((item) => item && !(Number(item.pack) > 0)) : [];
      // Los carritos guardados antes de separar el envío traen el recargo de 4.37 en cada unidad.
      if (localStorage.getItem(storageVersionKey) !== PRECIOS_VERSION) {
        items = items.map((item) => ({ ...item, price: Math.max(0, Math.round(((Number(item.price) || 0) - shippingCost) * 100) / 100) }));
        localStorage.setItem(storageKey, JSON.stringify(items));
        localStorage.setItem(storageVersionKey, PRECIOS_VERSION);
      }
      return items;
    } catch { return []; }
  };
  let cart = readCart();
  const renderCount = () => {
    const count = cart.reduce((sum, item) => sum + (Number(item?.quantity) || 0), 0);
    document.querySelectorAll('[data-cart-count]').forEach((node) => {
      node.textContent = String(count);
      node.hidden = node.closest('.cart-trigger') ? !count : false;
    });
    document.querySelectorAll('.minicart-number').forEach((node) => { node.textContent = String(count); });
  };
  const writeCart = (next) => {
    cart = next;
    try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch { /* Storage unavailable. */ }
    renderCount();
  };
  const lineQuantity = (item) => Math.max(1, Math.floor(Number(item?.quantity) || 1));
  const lineTotals = (item) => {
    const quantity = lineQuantity(item);
    const price = Math.max(0, Number(item?.price) || 0);
    return { quantity, price, total: price * quantity };
  };
  const orderTotals = () => {
    const totals = cart.reduce((acc, item) => {
      const line = lineTotals(item);
      acc.subtotal += line.total;
      acc.articles += line.quantity;
      return acc;
    }, { subtotal: 0, articles: 0 });
    totals.shipping = totals.articles > 0 ? shippingCost : 0;
    totals.total = Math.round((totals.subtotal + totals.shipping) * 100) / 100;
    return totals;
  };
  const orderItems = document.querySelector('#order-items');
  const orderEmpty = document.querySelector('#order-empty');
  const orderFeedback = document.querySelector('#order-feedback');
  const element = (tag, text, className) => {
    const node = document.createElement(tag); if (text) node.textContent = text; if (className) node.className = className; return node;
  };
  const orderActionLabel = (line, action, item) => {
    if (action === 'remove') return `Quitar ${item.name} del pedido`;
    if (action === 'plus') return `Agregar otra unidad de ${item.name}`;
    return `Quitar una unidad de ${item.name}`;
  };
  const syncOrderSummary = () => {
    const totals = orderTotals();
    setText('#summary-subtotal', usd(totals.subtotal));
    setText('#summary-shipping', usd(totals.shipping));
    setText('#summary-total', usd(totals.total));
    setText('#checkout-total', usd(totals.total));
    setText('#order-count', `${totals.articles} ${totals.articles === 1 ? 'artículo' : 'artículos'} · ${totals.articles} ${totals.articles === 1 ? 'unidad' : 'unidades'}`);
  };
  const renderOrder = () => {
    if (!orderItems) return;
    orderItems.replaceChildren();
    const hasItems = cart.length > 0;
    if (orderEmpty) orderEmpty.hidden = hasItems;
    orderItems.hidden = !hasItems;
    cart.forEach((item) => {
      const line = lineTotals(item);
      const article = element('article', '', 'order-item');
      article.dataset.orderId = String(item.id || '');
      if (item.image) {
        const image = element('img');
        image.src = item.image; image.alt = ''; image.width = 58; image.height = 58; image.loading = 'lazy';
        article.append(image);
      }
      const body = element('div', '', 'order-item__body');
      const top = element('div', '', 'order-item__top');
      top.append(element('strong', String(item.name || 'Producto')));
      const remove = element('button', 'Quitar', 'order-remove');
      remove.type = 'button'; remove.dataset.orderAction = 'remove'; remove.setAttribute('aria-label', orderActionLabel(line, 'remove', item));
      top.append(remove);
      body.append(top);
      body.append(element('span', `Unidad · ${usd(line.price)} c/u`, 'order-item__meta'));
      const bottom = element('div', '', 'order-item__bottom');
      const stepper = element('div', '', 'order-stepper');
      stepper.setAttribute('role', 'group');
      stepper.setAttribute('aria-label', `Cantidad de ${item.name}`);
      const minus = element('button', '−');
      minus.type = 'button'; minus.dataset.orderAction = 'minus'; minus.disabled = line.quantity <= 1; minus.setAttribute('aria-label', orderActionLabel(line, 'minus', item));
      const output = element('output', String(line.quantity));
      output.setAttribute('aria-label', `Cantidad: ${line.quantity} ${line.quantity === 1 ? 'unidad' : 'unidades'}`);
      const plus = element('button', '+');
      plus.type = 'button'; plus.dataset.orderAction = 'plus'; plus.setAttribute('aria-label', orderActionLabel(line, 'plus', item));
      stepper.append(minus, output, plus);
      bottom.append(stepper, element('small', `${line.quantity} ${line.quantity === 1 ? 'unidad' : 'unidades'}`, 'order-item__units'), element('b', usd(line.total), 'order-item__price'));
      body.append(bottom);
      article.append(body);
      orderItems.append(article);
    });
    syncOrderSummary();
  };
  const commitCart = (next) => { writeCart(next); renderOrder(); };
  const addLine = (item) => {
    const quantity = Math.max(1, Math.floor(Number(item?.quantity) || 1));
    const existingIndex = cart.findIndex((line) => line.id === item.id);
    const next = cart.slice();
    let result = quantity;
    if (existingIndex >= 0) {
      result = lineQuantity(cart[existingIndex]) + quantity;
      next[existingIndex] = { ...cart[existingIndex], ...item, quantity: result };
    } else {
      next.push({ ...item, quantity });
    }
    commitCart(next);
    return result;
  };
  const setQuantity = (id, delta) => {
    let changed = false;
    const next = cart.map((item) => {
      if (item.id !== id) return item;
      changed = true;
      return { ...item, quantity: Math.max(1, lineQuantity(item) + delta) };
    });
    if (changed) commitCart(next);
  };
  const removeLine = (id) => commitCart(cart.filter((item) => item.id !== id));
  orderItems?.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('[data-order-action]') : null;
    if (!(button instanceof HTMLButtonElement) || button.disabled) return;
    const row = button.closest('.order-item');
    const id = row?.dataset.orderId;
    if (!id) return;
    const action = button.dataset.orderAction;
    const itemName = cart.find((item) => item.id === id)?.name || 'producto';
    if (action === 'remove') {
      removeLine(id);
      if (orderFeedback) { orderFeedback.hidden = false; orderFeedback.textContent = `Se quitó ${itemName} del pedido.`; }
      return;
    }
    setQuantity(id, action === 'plus' ? 1 : -1);
    const rowAfter = [...orderItems.querySelectorAll('.order-item')].find((node) => node.dataset.orderId === id);
    const sameAction = rowAfter?.querySelector(`[data-order-action="${action}"]`);
    const fallback = action === 'minus' ? rowAfter?.querySelector('[data-order-action="plus"]') : rowAfter?.querySelector('[data-order-action="minus"]');
    const nextFocus = sameAction instanceof HTMLButtonElement && !sameAction.disabled ? sameAction : fallback instanceof HTMLButtonElement && !fallback.disabled ? fallback : null;
    nextFocus?.focus({ preventScroll: true });
  });
  window.addEventListener('storage', (event) => {
    if (event.key !== storageKey) return;
    cart = readCart();
    renderCount();
    renderOrder();
  });

  // «Te podría interesar»: agrega productos sugeridos al mismo pedido, por unidad.
  const orderRelated = document.querySelector('#order-related');
  orderRelated?.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('[data-related-add]') : null;
    if (!(button instanceof HTMLButtonElement)) return;
    const slug = button.dataset.slug || '';
    if (!slug) return;
    const name = button.dataset.name || 'Producto';
    const price = Math.max(0, Number(button.dataset.price) || 0);
    const image = button.dataset.image || '';
    const quantity = addLine({ id: slug, name, price, image, productSlug: slug, pack: 0, quantity: 1 });
    if (orderFeedback) {
      orderFeedback.hidden = false;
      orderFeedback.textContent = `Se agregó ${name}. Ya tienes ${quantity} ${quantity === 1 ? 'unidad' : 'unidades'} en tu pedido.`;
    }
  });

  // Checkout contra entrega con reconfirmación por WhatsApp.
  const formatearCelular = (valor) => {
    let digits = valor.replace(/\D/g, '');
    if (digits.startsWith('593')) digits = digits.slice(3);
    else if (digits.startsWith('0')) digits = digits.slice(1);
    return `+593${digits}`;
  };
  const numeroPedido = () => `#${Math.floor(100000 + Math.random() * 900000)}`;
  const checkoutStatus = document.querySelector('#checkout-status');
  checkoutForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!cart.length) {
      if (checkoutStatus) {
        checkoutStatus.hidden = false;
        checkoutStatus.dataset.state = 'error';
        checkoutStatus.textContent = 'Tu pedido está vacío. Agrega al menos un artículo antes de continuar.';
      }
      return;
    }
    if (!checkoutForm.checkValidity()) { checkoutForm.reportValidity(); return; }
    const data = new FormData(checkoutForm);
    const nombre = String(data.get('nombre') || '').trim();
    const celular = formatearCelular(String(data.get('celular') || '').trim());
    const provincia = String(data.get('provincia') || '').trim();
    const ciudad = String(data.get('ciudad') || '').trim();
    const direccion = String(data.get('direccion') || '').trim();
    const referencia = String(data.get('referencia') || '').trim();
    const totals = orderTotals();
    const envio = [direccion, ciudad, provincia].filter(Boolean).join(', ');
    const detalle = cart.map((item, index) => {
      const line = lineTotals(item);
      return `${index + 1}. ${item.name} × ${line.quantity}: ${usd(line.total)}`;
    });
    const mensaje = [
      `Hola 👋 Soy ${nombre} y quiero reconfirmar mi pedido. 🛍️`,
      '',
      'Estos son mis datos:',
      `📦 Pedido: ${numeroPedido()}`,
      '🛒 Artículos seleccionados:',
      ...detalle,
      `🔢 Unidades totales: ${totals.articles}`,
      `🚚 Envío: ${usd(totals.shipping)}`,
      `💰 Total a pagar (contra entrega): ${usd(totals.total)}`,
      '📍 Envío a:',
      envio,
      `📱 ${celular}`,
      ...(referencia ? [`🏠 Referencia: ${referencia}`] : []),
      '',
      'Confirmo que todos los datos están correctos. ✅',
      '¡Gracias, quedo atento(a) al despacho! 💚',
    ].join('\n');
    const url = `https://wa.me/${WHATSAPP_TIENDA}?text=${encodeURIComponent(mensaje)}`;
    if (checkoutStatus) {
      checkoutStatus.hidden = false;
      delete checkoutStatus.dataset.state;
      checkoutStatus.textContent = 'Abriendo WhatsApp para reconfirmar tu pedido…';
    }
    const link = document.createElement('a');
    link.href = url; link.target = '_blank'; link.rel = 'noopener';
    document.body.append(link); link.click(); link.remove();
  });

  // Apertura del diálogo. En la ficha de producto product.js gestiona todos los
  // diálogos; solo se registran estos atajos cuando este script va solo (inicio).
  const dialog = document.querySelector('#cart-dialog');
  const open = () => { if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal(); };
  const close = () => { if (dialog instanceof HTMLDialogElement && dialog.open) dialog.close(); };
  if (!document.body.dataset.productId) {
    dialog?.querySelector('[data-close-dialog]')?.addEventListener('click', close);
    dialog?.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
    });
    document.querySelectorAll('[data-open-dialog="cart-dialog"]').forEach((button) => button.addEventListener('click', open));
  }

  renderCount();
  renderOrder();
  window.cartDialog = {
    open,
    close,
    addLine,
    setQuantity,
    remove: removeLine,
    items: () => cart.slice(),
    totals: orderTotals,
    refresh: () => { renderCount(); renderOrder(); },
  };
})();
