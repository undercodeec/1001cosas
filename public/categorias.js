(() => {
  // Búsqueda inteligente de la página de categorías. No compara cadenas
  // exactas: puntúa cada producto con coincidencias en nombre, categoría,
  // descripción y características, las relaciona con sinónimos (grupos de
  // términos afines) y tolera errores de tipeo con distancia de edición.
  const datosBusqueda = (() => {
    try { return JSON.parse(document.querySelector('#catalog-search-data')?.textContent || '[]'); } catch { return []; }
  })();
  const grid = document.querySelector('#categorias-grid');
  if (!grid || !datosBusqueda.length) return;
  const tarjetas = [...grid.querySelectorAll('.producto-card')];
  const ordenOriginal = new Map(tarjetas.map((tarjeta, indice) => [tarjeta, indice]));
  const inputBusqueda = document.querySelector('#categorias-q');
  const formBusqueda = document.querySelector('#categorias-form');
  const chips = [...document.querySelectorAll('.categorias-chip')];
  const estado = document.querySelector('#categorias-estado');
  const vacio = document.querySelector('#categorias-vacio');
  const vacioTexto = document.querySelector('#categorias-vacio-texto');
  const botonSugerencia = document.querySelector('#categorias-sugerencia');
  const botonReiniciar = document.querySelector('#categorias-reiniciar');
  const UMBRAL = 12; // Coincidencias reales mínimas para considerar un resultado.

  const normalizar = (texto) => String(texto || '')
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  // Grupos de términos relacionados entre sí: si el usuario busca una palabra
  // del grupo, las demás también suman puntos. Así «algo para el frío» puede
  // encontrar climatizadores, ventiladores o calefactores, y «música» trae
  // parlantes con Bluetooth aunque el producto no diga "música".
  const GRUPOS_SINONIMOS = [
    // Clima: frío, calor y aire.
    ['frio', 'calor', 'clima', 'climatizador', 'climatizacion', 'acondicionado', 'ventilador', 'ventilacion', 'enfriador', 'enfriamiento', 'hidro', 'calefactor', 'calefaccion', 'estufa', 'temperatura', 'invierno', 'verano', 'aire', 'fresco', 'caliente', 'helado', 'humidificador', 'secador'],
    // Luz e iluminación.
    ['luz', 'lampara', 'led', 'iluminacion', 'iluminar', 'bombilla', 'foco', 'farol', 'faro', 'rgb', 'color', 'colores', 'multicolor', 'nocturna', 'nocturno', 'brillante', 'dormitorio', 'proyeccion', 'luna', 'estrella', 'neon'],
    // Sonido y música.
    ['musica', 'cancion', 'canciones', 'sonido', 'parlante', 'altavoz', 'speaker', 'bluetooth', 'audio', 'hifi', 'radio', 'escuchar', 'bass'],
    // Regalos y celebraciones.
    ['regalo', 'regalos', 'cumpleanos', 'aniversario', 'boda', 'bodas', 'celebracion', 'celebrar', 'fiesta', 'navidad', 'navideno', 'sorpresa', 'sorprender', 'amigo', 'amiga', 'novia', 'novio', 'romantico', 'especial'],
    // Mascotas.
    ['mascota', 'mascotas', 'perro', 'perros', 'gato', 'gatos', 'animal', 'animales', 'juguete', 'juguetes', 'premio', 'premios', 'snack', 'alimento', 'entretener', 'entretenimiento', 'diversion'],
    // Cocina, comida y bebidas.
    ['cocina', 'cocinar', 'horno', 'hornear', 'freidora', 'freir', 'frito', 'frita', 'comida', 'bebida', 'bebidas', 'cafe', 'cafetera', 'tostador', 'desayuno', 'hielo', 'cubo', 'cubos', 'nevera', 'refrigerador', 'refrigeradora', 'enfriar', 'lonchera', 'termica', 'almuerzo'],
    // Limpieza, baño y desagües.
    ['limpieza', 'limpiar', 'lavado', 'lavar', 'jabon', 'esponja', 'platos', 'drenaje', 'desague', 'tubo', 'tuberia', 'lavabo', 'fregadero', 'ducha', 'caneria', 'sifon', 'residuo', 'residuos', 'obstruccion', 'taponar', 'cabello'],
    // Relojes y tiempo.
    ['reloj', 'relojes', 'hora', 'horas', 'tiempo', 'pulsera', 'cronografo', 'cronometro', 'gmt', 'automatico', 'bisel', 'zafiro', 'cuarzo', 'silencioso', 'muro', 'pared', 'decorativo'],
    // Gafas, lentes y protección visual.
    ['gafas', 'lentes', 'anteojos', 'vision', 'visor', 'visera', 'uv', 'proteccion', 'proteger', 'vista', 'redondo', 'vintage', 'unisex', 'minimalista'],
    // Cascos, moto y seguridad.
    ['casco', 'cascos', 'moto', 'motos', 'motocicleta', 'bicicleta', 'bici', 'urbano', 'integral', 'modular', 'mentonera', 'abatible', 'acolchado', 'seguridad', 'deportivo', 'talla'],
    // Juegos, gamer y controles.
    ['juego', 'juegos', 'jugar', 'gamer', 'gaming', 'consola', 'videojuego', 'videojuegos', 'control', 'joystick', 'mando', 'mandos', 'playstation', 'xbox', 'nintendo', 'steam', 'ergonomico', 'vibracion'],
    // Drones y vuelo.
    ['dron', 'drones', 'volar', 'vuelo', 'camara', 'aereo', 'aerea', 'plegable', 'pocket'],
    // Tecnología, carga y conectividad.
    ['tecnologia', 'carga', 'cargador', 'cargar', 'usb', 'inalambrico', 'wireless', 'smartphone', 'telefono', 'celular', 'movil', 'audifonos', 'auriculares', 'smartwatch', 'inteligente', 'estacion'],
    // Bienestar, masajes y relajación.
    ['estres', 'estresado', 'ansiedad', 'masaje', 'masajes', 'masajeador', 'relajacion', 'relajar', 'relajante', 'musculo', 'musculos', 'dolor', 'cuello', 'hombros', 'espalda', 'cervical', 'spa', 'bienestar', 'comodidad'],
    // Belleza, higiene y cuidado personal.
    ['belleza', 'cosmeticos', 'cosmetico', 'piel', 'cuidado', 'maquillaje', 'crema', 'facial', 'salud', 'higiene', 'cepillo', 'cepillos', 'dientes', 'dental', 'pasta', 'esterilizador', 'esterilizar', 'esterilizacion', 'succion'],
    // Mosquitos e insectos.
    ['mosquito', 'mosquitos', 'zancudo', 'zancudos', 'insecto', 'insectos', 'repelente', 'picadura', 'quimicos'],
    // Viajes y portabilidad.
    ['viaje', 'viajes', 'viajar', 'viajero', 'portatil', 'compacto', 'compacta', 'ligero', 'liviano', 'maleta', 'facil', 'guardar', 'espacio', 'transportar'],
    // Hogar, organización y decoración.
    ['hogar', 'casa', 'habitacion', 'cuarto', 'sala', 'oficina', 'estudio', 'decoracion', 'decorar', 'adorno', 'adornar', 'ambiente', 'ambientar', 'escritorio', 'organizar', 'organizador', 'organizacion', 'utensilio', 'utensilios', 'dispensador'],
  ];

  // Palabras que no aportan intención de búsqueda.
  const PALABRAS_VACIAS = new Set([
    'de', 'la', 'el', 'en', 'y', 'o', 'un', 'una', 'unos', 'unas', 'para', 'con', 'del', 'los', 'las',
    'que', 'mi', 'por', 'al', 'es', 'su', 'sus', 'algo', 'cosa', 'cosas', 'quiero', 'busco',
    'necesito', 'dame', 'ver',
  ]);

  // Mapa término -> conjunto de términos relacionados.
  const relaciones = new Map();
  const agregarRelacion = (termino, relacionado) => {
    if (termino === relacionado) return;
    const conjunto = relaciones.get(termino) ?? new Set();
    conjunto.add(relacionado);
    relaciones.set(termino, conjunto);
  };
  GRUPOS_SINONIMOS.forEach((grupo) => grupo.forEach((a) => grupo.forEach((b) => agregarRelacion(a, b))));

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let anterior = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i += 1) {
      const actual = [i];
      for (let j = 1; j <= b.length; j += 1) {
        actual[j] = Math.min(
          anterior[j] + 1,
          actual[j - 1] + 1,
          anterior[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
      }
      anterior = actual;
    }
    return anterior[b.length];
  }

  // Documento de búsqueda por producto, ya normalizado.
  const docs = new Map();
  for (const dato of datosBusqueda) {
    const nombre = normalizar(dato.nombre);
    const categoria = normalizar(dato.categoria);
    const texto = normalizar(`${dato.nombre} ${dato.categoria} ${dato.texto}`);
    const partir = (cadena) => cadena.split(/[^a-z0-9]+/).filter(Boolean);
    docs.set(dato.slug, {
      nombre,
      categoria,
      texto,
      palabrasNombre: partir(nombre),
      palabras: new Set(partir(texto).filter((palabra) => palabra.length >= 3)),
    });
  }
  // Vocabulario para sugerir correcciones ("quizás quisiste decir"): solo
  // palabras de los nombres de producto y sinónimos conocidos, para no
  // proponer correcciones sin sentido tomadas de cualquier descripción.
  const vocabulario = new Set();
  docs.forEach((doc) => doc.palabrasNombre.forEach((palabra) => { if (palabra.length >= 4) vocabulario.add(palabra); }));
  relaciones.forEach((_conjunto, termino) => vocabulario.add(termino));

  // Puntuación de un término contra un producto. `solid` son coincidencias
  // reales (nombre, categoría, descripción, sinónimos); `fuzzy` es parecido
  // aproximado por error de tipeo, que solo mejora la posición en el ranking.
  function puntuarTermino(termino, doc) {
    if (termino.length < 2) return { solid: 0, fuzzy: 0 };
    let solid = 0;
    // Coincidencia en el nombre: la señal más fuerte. El emparejamiento por
    // prefijo exige raíces de 4 o más letras para no casar "de" o "la" con
    // cualquier palabra que empiece igual.
    if (doc.nombre.includes(termino)) {
      solid += doc.palabrasNombre.includes(termino) ? 34 : 26;
    } else if (termino.length >= 4 && doc.palabrasNombre.some((palabra) =>
      palabra.length >= 4 && (palabra.startsWith(termino) || termino.startsWith(palabra)))) {
      solid += 20;
    }
    if (doc.categoria === termino) solid += 18;
    if (doc.texto.includes(termino)) solid += 10;
    // Sinónimos y términos relacionados.
    let sinonimosUsados = 0;
    for (const relacionado of relaciones.get(termino) ?? []) {
      if (sinonimosUsados >= 3) break;
      if (doc.nombre.includes(relacionado)) { solid += 14; sinonimosUsados += 1; }
      else if (doc.texto.includes(relacionado)) { solid += 7; sinonimosUsados += 1; }
    }
    // Errores de tipeo: distancia de edición pequeña con una palabra real.
    let fuzzy = 0;
    const tolerancia = termino.length >= 6 ? 2 : 1;
    for (const palabra of doc.palabras) {
      if (palabra === termino || Math.abs(palabra.length - termino.length) > tolerancia) continue;
      if (levenshtein(termino, palabra) <= tolerancia) { fuzzy = 8; break; }
    }
    return { solid, fuzzy };
  }

  function puntuarProducto(consulta, terminos, doc) {
    let solid = 0;
    let fuzzy = 0;
    // La frase completa en el nombre es la mejor coincidencia posible.
    if (consulta && doc.nombre.includes(consulta)) solid += 24;
    let terminosConCoincidencia = 0;
    for (const termino of terminos) {
      const puntos = puntuarTermino(termino, doc);
      solid += puntos.solid;
      fuzzy += puntos.fuzzy;
      if (puntos.solid >= 7) terminosConCoincidencia += 1;
    }
    // Con varios términos, al menos la mitad debe tener coincidencia real.
    if (terminos.length > 1 && terminosConCoincidencia < Math.ceil(terminos.length / 2)) {
      return { total: 0, relevante: false };
    }
    // La relevancia se decide solo con coincidencias reales; el parecido
    // aproximado únicamente sube puestos cuando ya hay coincidencia.
    const relevante = solid >= UMBRAL || (terminos.length === 1 && solid >= 7);
    return { total: solid + fuzzy, relevante };
  }

  // Términos sin ninguna coincidencia en el catálogo, con su corrección posible.
  function correcciones(terminos) {
    if (!terminos.length) return [];
    const sugerencias = [];
    for (const termino of terminos) {
      const algunaCoincidencia = [...docs.values()].some((doc) => puntuarTermino(termino, doc).solid > 0);
      if (algunaCoincidencia) continue;
      if (termino.length < 4) continue;
      let mejor = null;
      const distanciaMaxima = termino.length >= 6 ? 2 : 1;
      for (const palabra of vocabulario) {
        if (palabra === termino || Math.abs(palabra.length - termino.length) > distanciaMaxima) continue;
        if (levenshtein(termino, palabra) <= distanciaMaxima) { mejor = palabra; break; }
      }
      if (mejor) sugerencias.push({ original: termino, corregido: mejor });
    }
    return sugerencias;
  }

  let categoriaActiva = '';

  function aplicar({ actualizarUrl = true } = {}) {
    const consultaCruda = inputBusqueda?.value.trim() || '';
    const consulta = normalizar(consultaCruda);
    const terminos = consulta
      .split(/[^a-z0-9]+/)
      .filter((termino) => termino.length >= 2 && !PALABRAS_VACIAS.has(termino));

    // Puntuar y ordenar por relevancia (desempate: orden original del catálogo).
    const resultados = [];
    const visiblesSet = new Set();
    const hayConsulta = terminos.length > 0;
    for (const tarjeta of tarjetas) {
      const doc = docs.get(tarjeta.dataset.producto);
      if (!doc) continue;
      const porCategoria = !categoriaActiva || doc.categoria === normalizar(categoriaActiva);
      // Sin consulta escrita, la única condición es la categoría elegida.
      const { total, relevante } = !hayConsulta
        ? { total: 0, relevante: porCategoria }
        : (porCategoria ? puntuarProducto(consulta, terminos, doc) : { total: 0, relevante: false });
      if (!relevante) continue;
      resultados.push({ tarjeta, total, indice: ordenOriginal.get(tarjeta) ?? 0 });
      visiblesSet.add(tarjeta);
    }
    resultados.sort((a, b) => (b.total - a.total) || (a.indice - b.indice));

    // Repintar la rejilla: primero los más relevantes, ocultando el resto.
    const hayFiltro = Boolean(consulta || categoriaActiva);
    if (hayFiltro) {
      for (const { tarjeta } of resultados) grid.append(tarjeta);
    } else {
      [...tarjetas]
        .sort((a, b) => (ordenOriginal.get(a) ?? 0) - (ordenOriginal.get(b) ?? 0))
        .forEach((tarjeta) => grid.append(tarjeta));
    }
    for (const tarjeta of tarjetas) tarjeta.hidden = !visiblesSet.has(tarjeta);

    // Estado y bloque vacío.
    const visibles = resultados.length;
    const nombreCategoria = categoriaActiva ? ` en ${categoriaActiva}` : '';
    if (visibles === 0) {
      estado.textContent = '';
      vacio.hidden = false;
      vacioTexto.textContent = consultaCruda
        ? `Nada por aquí para «${consultaCruda}»${nombreCategoria}. Prueba con otras palabras relacionadas.`
        : `No hay productos en ${categoriaActiva}.`;
      const sugerencias = correcciones(terminos);
      if (sugerencias.length) {
        // Corregir la primera palabra sin coincidencias dentro de la consulta original.
        const sugerida = consultaCruda.replace(
          new RegExp(sugerencias[0].original.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'),
          sugerencias[0].corregido,
        );
        if (sugerida.toLowerCase() !== consultaCruda.toLowerCase()) {
          botonSugerencia.hidden = false;
          botonSugerencia.textContent = `Quizás quisiste decir: «${sugerida}»`;
          botonSugerencia.dataset.valor = sugerida;
        } else {
          botonSugerencia.hidden = true;
        }
      } else {
        botonSugerencia.hidden = true;
      }
    } else {
      vacio.hidden = true;
      botonSugerencia.hidden = true;
      if (consultaCruda) {
        estado.textContent = `Encontramos ${visibles} ${visibles === 1 ? 'producto' : 'productos'} para «${consultaCruda}»${nombreCategoria}.${visibles > 1 ? ' Ordenados por relevancia.' : ''}`;
      } else {
        estado.textContent = `${visibles} ${visibles === 1 ? 'producto' : 'productos'}${nombreCategoria || ' en el catálogo'}.`;
      }
    }

    if (actualizarUrl) {
      const url = new URL(window.location.href);
      url.searchParams.delete('s');
      if (consultaCruda) url.searchParams.set('q', consultaCruda); else url.searchParams.delete('q');
      if (categoriaActiva) url.searchParams.set('categoria', categoriaActiva); else url.searchParams.delete('categoria');
      window.history.replaceState(null, '', url);
    }
  }

  // Chips de categoría.
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      categoriaActiva = chip.dataset.categoria || '';
      chips.forEach((otra) => {
        const activa = otra === chip;
        otra.classList.toggle('is-activa', activa);
        otra.setAttribute('aria-pressed', String(activa));
      });
      aplicar();
    });
  });

  // Búsqueda en vivo con retardo corto y envío del formulario.
  let temporizador;
  inputBusqueda?.addEventListener('input', () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => aplicar(), 180);
  });
  formBusqueda?.addEventListener('submit', (evento) => {
    evento.preventDefault();
    clearTimeout(temporizador);
    aplicar();
  });

  botonReiniciar?.addEventListener('click', () => {
    if (inputBusqueda) inputBusqueda.value = '';
    categoriaActiva = '';
    chips.forEach((chip) => {
      const activa = !chip.dataset.categoria;
      chip.classList.toggle('is-activa', activa);
      chip.setAttribute('aria-pressed', String(activa));
    });
    aplicar();
    inputBusqueda?.focus();
  });

  botonSugerencia?.addEventListener('click', () => {
    if (inputBusqueda) inputBusqueda.value = botonSugerencia.dataset.valor || '';
    aplicar();
  });

  // Estado inicial desde la URL (?q= / ?s= y ?categoria=).
  const parametros = new URLSearchParams(window.location.search);
  const consultaInicial = (parametros.get('q') || parametros.get('s') || '').trim();
  const categoriaInicial = parametros.get('categoria') || '';
  if (consultaInicial && inputBusqueda) inputBusqueda.value = consultaInicial;
  const chipInicial = chips.find((chip) => chip.dataset.categoria === categoriaInicial);
  if (chipInicial) chipInicial.click();
  else aplicar({ actualizarUrl: false });

  // Vista previa de video al pasar el cursor (igual que en la home).
  document.querySelectorAll('.producto-card__visual').forEach((visual) => {
    const video = visual.querySelector('.producto-card__video');
    if (!video) return;
    visual.addEventListener('pointerenter', (evento) => {
      if (evento.pointerType === 'touch') return;
      video.play().then(() => { if (!video.paused) visual.classList.add('reproduciendo'); }).catch(() => {});
    });
    visual.addEventListener('pointerleave', () => {
      video.pause();
      video.currentTime = 0;
      visual.classList.remove('reproduciendo');
    });
  });

  // Aviso flotante para las acciones del carrito.
  const mensaje = document.createElement('div');
  mensaje.className = 'aviso-busqueda';
  mensaje.setAttribute('role', 'status');
  mensaje.hidden = true;
  document.body.append(mensaje);
  let aviso;
  function notificar(texto) {
    mensaje.textContent = texto;
    mensaje.hidden = false;
    clearTimeout(aviso);
    aviso = setTimeout(() => { mensaje.hidden = true; }, 4000);
  }

  // Añadir al carrito desde las tarjetas y abrir el diálogo compartido.
  document.addEventListener('click', (evento) => {
    const agregar = evento.target.closest('.producto-card__add');
    if (agregar) {
      evento.preventDefault();
      const id = agregar.getAttribute('data-id');
      const nombre = agregar.getAttribute('data-name') || 'Producto';
      const precio = Number(agregar.getAttribute('data-price')) || 0;
      const imagen = agregar.getAttribute('data-image') || '';
      window.cartDialog?.addLine({ id, name: nombre, price: precio, image: imagen, productSlug: id, pack: 0, quantity: 1 });
      notificar(`${nombre} se añadió a tu carrito`);
      return;
    }
    if (evento.target.closest('.categorias-top__carrito')) {
      evento.preventDefault();
      window.cartDialog?.open();
    }
  }, true);
})();
