(() => {
  // Vista previa silenciosa al pasar el cursor, sin autoplay en pantallas táctiles.
  document.querySelectorAll('.producto-card__visual').forEach((visual) => {
    const video = visual.querySelector('.producto-card__video');
    if (!video) return;
    visual.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      video.play().then(() => { if (!video.paused) visual.classList.add('reproduciendo'); }).catch(() => {});
    });
    visual.addEventListener('pointerleave', () => {
      video.pause();
      video.currentTime = 0;
      visual.classList.remove('reproduciendo');
    });
  });
  // La sección central de la cabecera (logo, búsqueda y carrito) queda fija al hacer scroll.
  const navigation = document.querySelector('.elementor-section.elementor-element-445019e.header-mid');
  if (navigation) {
    const placeholder = document.createElement('div');
    placeholder.className = 'cabecera-fija-espacio';
    navigation.before(placeholder);
    const updateNavigation = () => {
      const fixed = placeholder.getBoundingClientRect().top < 0;
      navigation.classList.toggle('cabecera-fija', fixed);
      placeholder.classList.toggle('cabecera-fija-espacio--visible', fixed);
      placeholder.style.height = fixed ? `${navigation.offsetHeight}px` : '0px';
    };
    window.addEventListener('scroll', updateNavigation, { passive: true });
    window.addEventListener('resize', () => {
      navigation.classList.remove('cabecera-fija');
      placeholder.classList.remove('cabecera-fija-espacio--visible');
      placeholder.style.height = '';
      updateNavigation();
    });
    updateNavigation();
  }
  const carousel = document.querySelector('.carrusel-promociones');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('.carrusel-promociones__slide')];
  const dots = [...carousel.querySelectorAll('.carrusel-promociones__dots button')];
  let current = 0;
  let timer;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === current);
      dot.setAttribute('aria-current', String(i === current));
    });
  }

  const start = () => {
    clearInterval(timer);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show(current + 1), 9000);
  };
  carousel.querySelector('.carrusel-promociones__arrow--prev').addEventListener('click', () => { show(current - 1); start(); });
  carousel.querySelector('.carrusel-promociones__arrow--next').addEventListener('click', () => { show(current + 1); start(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); start(); }));
  carousel.addEventListener('mouseenter', () => clearInterval(timer));
  carousel.addEventListener('mouseleave', start);
  carousel.addEventListener('focusin', () => clearInterval(timer));
  carousel.addEventListener('focusout', start);
  start();

  // El buscador de la home ya no filtra en caliente: envía los términos y la
  // categoría elegida a la página de categorías, donde la búsqueda
  // inteligente (categorias.js) interpreta sinónimos, características y
  // errores de tipeo, además de mostrar los productos por categoría.
  const formulariosBusqueda = [...document.querySelectorAll('form')].filter((form) =>
    form.querySelector('input[name="s"]') && !form.querySelector('#checkout-form'));

  function irACategorias(origen) {
    const params = new URLSearchParams();
    const query = origen.querySelector('input[name="s"]')?.value.trim() || '';
    const categoria = origen.querySelector('select[name="category"]')?.value || '';
    if (query) params.set('q', query);
    if (categoria) params.set('categoria', categoria);
    window.location.href = '/categorias/' + (params.toString() ? `?${params.toString()}` : '');
  }

  formulariosBusqueda.forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();
      irACategorias(form);
    }, true);
    form.querySelector('select[name="category"]')?.addEventListener('change', () => irACategorias(form));
  });

  // Carrito compartido con las fichas de producto: el diálogo de pedido
  // (steppers, resumen y checkout por WhatsApp) lo gestiona cart-dialog.js y
  // la animación de la bolsa es la misma de la ficha individual (cart-bag.js).
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let bagBusy = false;
  function addProductFromCard(button, { id, name, price, image }, sourceElement) {
    if (bagBusy || !id || !window.cartDialog) return;
    window.cartDialog.addLine({ id, name, price, image, productSlug: id, pack: 0, quantity: 1 });
    const finish = () => {
      button.classList.remove('is-added');
      button.removeAttribute('aria-busy');
      bagBusy = false;
      window.cartDialog.open();
    };
    if (reducedMotion || !window.cartBag) { finish(); return; }
    bagBusy = true;
    button.classList.add('is-added');
    button.setAttribute('aria-busy', 'true');
    window.cartBag.play({ image, sourceElement, onDone: finish });
  }

  document.addEventListener('click', (event) => {
    const customAdd = event.target.closest('.producto-card__add');
    if (customAdd) {
      event.preventDefault();
      const id = customAdd.getAttribute('data-id');
      const name = customAdd.getAttribute('data-name') || 'Producto';
      const price = Number(customAdd.getAttribute('data-price')) || 0;
      const image = customAdd.getAttribute('data-image') || '';
      const card = customAdd.closest('.producto-card');
      const sourceElement = card?.querySelector('.producto-card__imagen img') || card?.querySelector('.producto-card__imagen') || customAdd;
      addProductFromCard(customAdd, { id, name, price, image }, sourceElement);
      return;
    }
    const add = event.target.closest('.add_to_cart_button');
    if (add) {
      event.preventDefault();
      event.stopImmediatePropagation();
      const product = add.closest('.item.product, .product');
      const id = add.getAttribute('data-product_id');
      const name = product?.querySelector('.item-content h4 a, h4 a')?.textContent.trim() || 'Producto';
      const amount = product?.querySelector('.item-price ins .amount, .item-price .amount');
      const price = Number((amount?.textContent || '0').replace(/[^0-9.]/g, '')) || 0;
      const image = product?.querySelector('.products-thumb img')?.getAttribute('src') || '';
      const sourceElement = product?.querySelector('.products-thumb img') || product || add;
      addProductFromCard(add, { id, name, price, image }, sourceElement);
    }
  }, true);
})();
