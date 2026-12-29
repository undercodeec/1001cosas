export const COSTO_ENVIO = 4.37;

export interface Producto {
  slug: string;
  nombre: string;
  categoria: string;
  sku?: string;
  stock: number | null;
  precio: number;
  imagen: string;
  video?: string;
  videosAdicionales?: string[];
  galeria: string[];
  descripcion: string;
}

export const productos: Producto[] = [
  {
    slug: 'globos-del-deseo-6pcs', nombre: 'Globos Del Deseo 6pcs', categoria: 'Hogar',
    stock: 7, precio: 10, imagen: '/images/productos/globos-del-deseo-1.jpg',
    video: '/images/productos/globos-del-deseo-video.mp4',
    galeria: [
      '/images/productos/globos-del-deseo-1.jpg',
      '/images/productos/globos-del-deseo-2.jpg',
      '/images/productos/globos-del-deseo-3.jpg',
    ],
    descripcion: 'Set de 6 globos decorativos ideales para cumpleaños, celebraciones y regalos especiales.',
  },
  {
    slug: 'masajeador-de-manitos-quita-estres', nombre: 'Masajeador De Manitos Quita Estres', categoria: 'Hogar',
    stock: 3, precio: 29.99, imagen: '/images/productos/masajeador-manitos-1.webp',
    video: '/images/productos/masajeador-manitos-video.mp4',
    galeria: [
      '/images/productos/masajeador-manitos-1.webp',
      '/images/productos/masajeador-manitos-2.webp',
    ],
    descripcion: 'Masajeador manual para manos y cuerpo que ayuda a aliviar el estrés y relajar los músculos.',
  },
  {
    slug: 'lampara-tubo-led-rgb-navidad-control-ap', nombre: 'Lampara Tubo Led Rgb Navidad Control Ap', categoria: 'Hogar',
    stock: 9, precio: 20, imagen: '/images/productos/lampara-tubo-led-rgb-1.jpg',
    video: '/images/productos/lampara-tubo-led-rgb-video.mp4',
    galeria: [
      '/images/productos/lampara-tubo-led-rgb-1.jpg',
      '/images/productos/lampara-tubo-led-rgb-2.jpg',
      '/images/productos/lampara-tubo-led-rgb-3.jpg',
      '/images/productos/lampara-tubo-led-rgb-4.jpg',
      '/images/productos/lampara-tubo-led-rgb-5.jpg',
      '/images/productos/lampara-tubo-led-rgb-6.webp',
      '/images/productos/lampara-tubo-led-rgb-7.gif',
    ],
    descripcion: 'Lámpara de tubo LED RGB con control para ambientar espacios en Navidad y reuniones.',
  },
  {
    slug: 'reloj-rolex-gmt-alta-gama-1-1-full', nombre: 'Reloj Rolex Gmt Alta Gama 1.1. Full', categoria: 'Moda',
    stock: 4, precio: 190, imagen: '/images/productos/reloj-rolex-gmt-original-caja.jpg',
    galeria: [
      '/images/productos/reloj-rolex-gmt-original-caja.jpg',
      '/images/productos/reloj-rolex-gmt-original-mano.jpg',
      '/images/productos/reloj-rolex-gmt-original-cierre.jpg',
      '/images/productos/reloj-rolex-gmt-estuche-1.webp',
      '/images/productos/reloj-rolex-gmt-estuche-2.jpg',
    ],
    descripcion: 'Reloj Rolex GMT de alta gama con diseño elegante y acabados de excelente calidad.',
  },
  {
    slug: 'lampara-parlante-g', nombre: 'Lampara Parlante G', categoria: 'Hogar',
    stock: 10, precio: 19.99, imagen: '/images/productos/lampara-parlante-g-1.png',
    video: '/images/productos/lampara-parlante-g-video.mp4',
    galeria: [
      '/images/productos/lampara-parlante-g-1.png',
      '/images/productos/lampara-parlante-g-2.jpeg',
      '/images/productos/lampara-parlante-g-3.png',
      '/images/productos/lampara-parlante-g-4.png',
      '/images/productos/lampara-parlante-g-5.png',
      '/images/productos/lampara-parlante-g-6.png',
    ],
    descripcion: 'Lámpara con parlante integrado para iluminar y disfrutar tu música favorita.',
  },
  {
    slug: 'reloj-comudir', nombre: 'Reloj Comudir', categoria: 'Tecnología',
    stock: 2, precio: 35, imagen: '/images/productos/reloj-comudir-1.jpg',
    galeria: [
      '/images/productos/reloj-comudir-1.jpg',
      '/images/productos/reloj-comudir-2.jpg',
      '/images/productos/reloj-comudir-3.jpg',
    ],
    descripcion: 'Reloj Comudir de diseño moderno, ideal para completar tu estilo diario.',
  },
  {
    slug: 'control-wireless-gaming', nombre: 'Control Wireless Gaming', categoria: 'Otro', sku: 'AMC-2885',
    stock: 6, precio: 51, imagen: '/images/productos/control-wireless-gaming-1.png',
    video: '/images/productos/control-wireless-gaming-video.mp4',
    galeria: [
      '/images/productos/control-wireless-gaming-1.png',
      '/images/productos/control-wireless-gaming-2.png',
      '/images/productos/control-wireless-gaming-3.png',
    ],
    descripcion: 'Control inalámbrico recargable con diseño ergonómico y soporte para teléfono. Compatibilidad según el dispositivo.',
  },
  {
    slug: 'mini-nevera-refrigeradora-4-litros', nombre: 'Mini Nevera Refrigeradora 4 Litros', categoria: 'Hogar', sku: 'Mini Nevera Refrigeradora 4 Litros',
    stock: 5, precio: 54, imagen: '/images/productos/mini-nevera-refrigeradora-4-litros-1.jpeg',
    galeria: [
      '/images/productos/mini-nevera-refrigeradora-4-litros-1.jpeg',
      '/images/productos/mini-nevera-refrigeradora-4-litros-2.jpeg',
    ],
    descripcion: 'Mini refrigerador multifuncional para almacenar alimentos, bebidas, cosméticos y productos de cuidado de la piel.',
  },
  {
    slug: 'e88-pocket-dron', nombre: 'E88 Pocket Dron', categoria: 'Tecnología', sku: '00000000401',
    stock: 8, precio: 39, imagen: '/images/productos/e88-pocket-dron-1.jpg',
    video: '/images/productos/e88-pocket-dron-video.mp4',
    galeria: [
      '/images/productos/e88-pocket-dron-1.jpg',
      '/images/productos/e88-pocket-dron-2.jpg',
      '/images/productos/e88-pocket-dron-3.jpg',
      '/images/productos/e88-pocket-dron-4.jpg',
    ],
    descripcion: 'Dron plegable de bolsillo con cámara de gran angular, mantenimiento de altura y control remoto inalámbrico.',
  },
  {
    slug: 'gafas-vintage-redondas', nombre: 'Gafas Vintage Redondas Minimalistas Unisex (Negro)', categoria: 'Moda',
    stock: 1, precio: 16.99, imagen: '/images/productos/gafas-vintage-redondas-1.jpg',
    video: '/images/productos/gafas-vintage-redondas-video.mp4',
    galeria: [
      '/images/productos/gafas-vintage-redondas-1.jpg',
      '/images/productos/gafas-vintage-redondas-2.avif',
      '/images/productos/gafas-vintage-redondas-3.avif',
      '/images/productos/gafas-vintage-redondas-4.avif',
      '/images/productos/gafas-vintage-redondas-5.avif',
      '/images/productos/gafas-vintage-redondas-6.avif',
    ],
    descripcion: 'Gafas unisex de marco redondo pequeño, color negro brillante y diseño ligero.',
  },
  {
    slug: 'casco-urbano-pemila', nombre: 'Casco Urbano Multiusos PEMILA con Gafas y Visor', categoria: 'Moda',
    stock: 4, precio: 39.99, imagen: '/images/productos/casco-urbano-pemila-1.avif',
    video: '/images/productos/casco-urbano-pemila-video-2.mp4',
    videosAdicionales: ['/images/productos/casco-urbano-pemila-video.mp4'],
    galeria: [
      '/images/productos/casco-urbano-pemila-1.avif',
      '/images/productos/casco-urbano-pemila-2.avif',
      '/images/productos/casco-urbano-pemila-3.avif',
      '/images/productos/casco-urbano-pemila-4.avif',
    ],
    descripcion: 'Casco urbano con carcasa de ABS, interior de EPS, gafas, visor y ventilación.',
  },
  {
    slug: 'casco-moto-integral-deportivo-xl', nombre: 'Casco de Moto Integral Deportivo con Doble Visor (XL)', categoria: 'Moda',
    stock: 2, precio: 119, imagen: '/images/productos/casco-moto-integral-deportivo-xl-1.avif',
    galeria: [
      '/images/productos/casco-moto-integral-deportivo-xl-1.avif',
      '/images/productos/casco-moto-integral-deportivo-xl-2.avif',
      '/images/productos/casco-moto-integral-deportivo-xl-3.avif',
      '/images/productos/casco-moto-integral-deportivo-xl-4.avif',
      '/images/productos/casco-moto-integral-deportivo-xl-5.avif',
      '/images/productos/casco-moto-integral-deportivo-xl-6.avif',
      '/images/productos/casco-moto-integral-deportivo-xl-7.avif',
      '/images/productos/casco-moto-integral-deportivo-xl-8.avif',
    ],
    descripcion: 'Casco integral deportivo con doble visor, spoiler, ventilación y forro desmontable. Talla XL.',
  },
  {
    slug: 'casco-moto-modular-geometrico-blanco-m', nombre: 'Casco de Moto Modular Geométrico Blanco con Doble Visor (M)', categoria: 'Moda',
    stock: 7, precio: 135, imagen: '/images/productos/casco-moto-modular-blanco-m-1.avif',
    galeria: [
      '/images/productos/casco-moto-modular-blanco-m-1.avif',
      '/images/productos/casco-moto-modular-blanco-m-2.avif',
      '/images/productos/casco-moto-modular-blanco-m-3.avif',
      '/images/productos/casco-moto-modular-blanco-m-4.avif',
      '/images/productos/casco-moto-modular-blanco-m-5.avif',
      '/images/productos/casco-moto-modular-blanco-m-6.avif',
      '/images/productos/casco-moto-modular-blanco-m-7.avif',
    ],
    descripcion: 'Casco modular abatible de diseño geométrico blanco, doble visor y acolchado desmontable. Talla M (55–56 cm).',
  },
  {
    slug: 'filtro-de-drenaje', nombre: 'Filtro De Drenaje', categoria: 'Hogar', sku: 'FILTRO DE DRENAJE',
    stock: 10, precio: 10, imagen: '/images/productos/filtro-drenaje-studio.png',
    galeria: [
      '/images/productos/filtro-drenaje-studio.png',
      '/images/productos/filtro-drenaje-real.png',
      '/images/productos/filtro-drenaje-original.gif',
    ],
    descripcion: 'Filtro de drenaje de acero inoxidable y silicona con malla microperforada que retiene residuos y evita taponamientos en lavabos, duchas y fregaderos.',
  },
  {
    slug: 'ventilador-a-control-con-foco', nombre: 'Ventilador A Control Con Foco', categoria: 'Hogar', sku: 'VENTILADOR A CONTROL CON FOCO',
    stock: 5, precio: 22, imagen: '/images/productos/ventilador-control-new-0.png',
    galeria: [
      '/images/productos/ventilador-control-new-0.png',
      '/images/productos/ventilador-control-new-1.png',
      '/images/productos/ventilador-control-new-2.png',
    ],
    descripcion: 'Ventilador con foco LED integrado, 3 velocidades, temporizador de 1 a 3 horas, 3 tonos de luz e incluye control remoto.',
  },
  {
    slug: 'lonchera-o-bolsa-termica', nombre: 'Lonchera o Bolsa Térmica', categoria: 'Hogar', sku: '8387-213646',
    stock: 3, precio: 15, imagen: '/images/productos/lonchera-termica-new-0.png',
    galeria: [
      '/images/productos/lonchera-termica-new-0.png',
      '/images/productos/lonchera-termica-new-1.png',
      '/images/productos/lonchera-termica-new-2.png',
    ],
    descripcion: 'Bolsa térmica de tela resistente tipo Oxford con doble cremallera, bolsillo frontal, bolsillo lateral de malla y correa bandolera ajustable.',
  },
  {
    slug: 'plancha-portatil-de-vapor', nombre: 'Plancha Portátil de Vapor', categoria: 'Hogar', sku: '12004-PV1',
    stock: 8, precio: 25, imagen: '/images/productos/1796777880_elCvmj_1000107281.jpg',
    galeria: [
      '/images/productos/1796777880_elCvmj_1000107281.jpg',
      '/images/productos/1796777880_GUKzSJ_1000107283.jpg',
      '/images/productos/1796777880_3IuLfe_1000107284.jpg',
      '/images/productos/1796777880_XAs433_1000107282.jpg',
      '/images/productos/1796777880_otC3qC_1000107285.jpg',
    ],
    descripcion: 'Plancha a vapor portátil y compacta que elimina arrugas de forma rápida; ideal para el hogar, viajes y todo tipo de prendas.',
  },
  {
    slug: 'lampara-parlante-portatil', nombre: 'Lámpara Parlante Portátil', categoria: 'Hogar', sku: 'LAMPARAPARLANTEPORTATIL',
    stock: 1, precio: 19.99, imagen: '/images/productos/17598483421744816443EspaolEspaol2_1770886166.jpg',
    galeria: [
      '/images/productos/17598483421744816443EspaolEspaol2_1770886166.jpg',
      '/images/productos/17598483411744816443EspaolEspaol5_1770886165.jpg',
      '/images/productos/17598483421744816443EspaolEspaol3_1770886168.jpg',
      '/images/productos/17598483411744816443EspaolEspaol_1770886164.jpg',
    ],
    descripcion: 'Lámpara LED con altavoz Bluetooth integrado, diseño táctil, modos de color dinámicos y batería recargable para ambientar cualquier espacio.',
  },
  {
    slug: 'lampara-led-de-pera-inalambrica', nombre: 'Lámpara LED de Pera Inalámbrica', categoria: 'Hogar', sku: 'LAMPARALEDPERAINALAMBRICA',
    stock: 6, precio: 29.99, imagen: '/images/productos/17597581441744822161EspaolEspaol2_1770885174.jpg',
    galeria: [
      '/images/productos/17597581441744822161EspaolEspaol2_1770885174.jpg',
      '/images/productos/17597581441744822161EspaolEspaol3_1770885175.jpg',
      '/images/productos/17597581441744822162EspaolEspaol4_1770885178.jpg',
      '/images/productos/17597581441744822162EspaolEspaol5_1770885176.jpg',
    ],
    descripcion: 'Lámpara nocturna LED en forma de pera de silicona suave, recargable por USB, con luz cálida regulable, 7 colores táctiles y temporizador.',
  },
  {
    slug: 'estacion-de-carga-3-en-1-plegable', nombre: 'Estación de Carga 3 en 1 Plegable', categoria: 'Tecnología', sku: '3430-179240',
    stock: 4, precio: 18.99, imagen: '/images/productos/1789833429_qj01Tu_356d6df6-f907-4ce0-8f89-ded450b1818d.webp',
    galeria: [
      '/images/productos/1789833429_qj01Tu_356d6df6-f907-4ce0-8f89-ded450b1818d.webp',
      '/images/productos/1789833430_j09oLv_5ae8cae6-3b89-4132-b3ab-7aa4bf201c54.jpeg',
      '/images/productos/1789833429_jSLWxI_5548b7d9-9827-4c2c-afac-2e6cc7e33232.jpeg',
      '/images/productos/1789833430_L4s9sa_fb612400-4678-439a-9b78-d0eb68be2c2c.jpeg',
      '/images/productos/1789833429_d0ugSC_f827d0b2-ae8d-439f-aada-51fb1c3002a8.jpeg',
    ],
    descripcion: 'Estación de carga inalámbrica 3 en 1 plegable para smartphone, reloj inteligente y audífonos, con soporte ajustable y diseño portátil.',
  },
  {
    slug: 'horno-3-en-1', nombre: 'Horno 3 en 1', categoria: 'Hogar', sku: '3481-AN1',
    stock: 9, precio: 63.99, imagen: '/images/productos/1787005273_MncGog_Puedes_ponerlo_cocina_2K_202608171716.webp',
    galeria: [
      '/images/productos/1787005273_MncGog_Puedes_ponerlo_cocina_2K_202608171716.webp',
      '/images/productos/1787005363_sD65ke_image_png_202608171716.jpeg',
      '/images/productos/1787005244_5SMxNC_la_salchicha_en_la_parte_202608171718.webp',
    ],
    descripcion: 'Estación de desayuno 3 en 1 con horno tostador de 12 litros, plancha/sartén superior y cafetera de goteo; hasta 230 °C y temporizador de 30 minutos.',
  },
  {
    slug: 'air-fryer', nombre: 'Air Fryer', categoria: 'Hogar', sku: 'AIRFRYER',
    stock: 2, precio: 99.99, imagen: '/images/productos/175641140741CkYfz2sML._AC_UL495_SR435495__1770884595.jpg',
    galeria: [
      '/images/productos/175641140741CkYfz2sML._AC_UL495_SR435495__1770884595.jpg',
      '/images/productos/175641140741p4t7i-tnL._UF350350_QL80__1770884595.jpg',
    ],
    descripcion: 'Freidora de aire (Air Fryer) para preparar comidas crujientes con aire caliente. Descripción completa pendiente del proveedor.',
  },
  {
    slug: 'mini-lampara-faro-con-proyeccion-luna', nombre: 'Mini Lámpara Faro con Proyección de Luna', categoria: 'Hogar', sku: '3430-114432',
    stock: 7, precio: 26.99, imagen: '/images/productos/1788878879_Pkt1Ro_1774126865176056541371xwSgoxHvL__AC_SL1500_.jpg',
    galeria: [
      '/images/productos/1788878879_Pkt1Ro_1774126865176056541371xwSgoxHvL__AC_SL1500_.jpg',
      '/images/productos/1788878878_YguPQB_17741268651760565413618qbToxAZL__AC_SL1500_.jpg',
      '/images/productos/1788878878_HPNgCh_1774126865176056541961Mnf8ViAbL__AC_SL1500_.jpg',
      '/images/productos/1788878878_KnuZlT_1774126865176056541361ixzAuCBdL__AC_SL1500_.jpg',
    ],
    descripcion: 'Mini lámpara tipo faro con proyección de luna, luz cálida suave y batería recargable por USB; ideal como luz nocturna y decorativa.',
  },
  {
    slug: 'lampara-anti-mosquitos', nombre: 'Lámpara Anti Mosquitos', categoria: 'Hogar', sku: '3430-121955',
    stock: 10, precio: 13.99, imagen: '/images/productos/1788138804_1haJRg_1770401370176806892941LrgrI4PSL.jpg',
    galeria: [
      '/images/productos/1788138804_1haJRg_1770401370176806892941LrgrI4PSL.jpg',
      '/images/productos/1788138804_nPgpoD_1770401370176806892941M-03yBU4L.jpg',
      '/images/productos/1788138804_yOYmog_17704013701768068929417aXzz7huL.jpg',
      '/images/productos/1788138804_Iz6Gkn_1770401370176806892941b7gaG93lL.jpg',
      '/images/productos/1788138804_LOC6PS_1770401370176806892941viHxB10hL.jpg',
    ],
    descripcion: 'Lámpara mata mosquitos UV con sistema de succión silencioso, alimentación por USB y sin químicos; ideal para dormitorios y oficinas.',
  },
  {
    slug: 'dispensador-de-jabon-esponja', nombre: 'Dispensador de Jabón + Esponja', categoria: 'Hogar', sku: 'DISPENSADOR-DE-JABON-ESPONJA',
    stock: 3, precio: 19.99, imagen: '/images/productos/dispensador-jabon-esponja-0.jpg',
    galeria: [
      '/images/productos/dispensador-jabon-esponja-0.jpg',
      '/images/productos/dispensador-jabon-esponja-1.jpeg',
    ],
    descripcion: 'Dispensador de jabón con esponja para aplicar la cantidad justa con un solo movimiento y hacer el lavado de platos más rápido y limpio.',
  },
  {
    slug: 'dispensador-de-perro', nombre: 'Dispensador de Perro', categoria: 'Otro', sku: '3430-215456',
    stock: 5, precio: 8, imagen: '/images/productos/1797037147_VdiFda_9054d303-744b-43c8-b119-14582db47fa4.jpg',
    galeria: [
      '/images/productos/1797037147_VdiFda_9054d303-744b-43c8-b119-14582db47fa4.jpg',
      '/images/productos/1797037147_DYMczx_d536988e-496a-493a-8c78-907f071bda4e.jpg',
      '/images/productos/1797037147_Sx04Bk_056549af-d718-484d-b765-b09964ef5e9c.jpg',
    ],
    descripcion: 'Juguete interactivo dispensador de premios 2 en 1 que libera alimento mientras tu mascota juega; con sonido, apertura ajustable y compartimento transparente.',
  },
  {
    slug: 'maquina-de-hielo', nombre: 'Máquina de Hielo', categoria: 'Hogar', sku: '2075-MAQUINA-DE-HIELO',
    stock: 8, precio: 16.99, imagen: '',
    galeria: [],
    descripcion: 'Máquina de hielo para preparar cubos de hielo de forma rápida y práctica. Descripción completa pendiente del proveedor.',
  },
  {
    slug: 'calefactor-electrico-de-pared-1500w', nombre: 'Calefactor Eléctrico de Pared 1500 W con Control Remoto', categoria: 'Hogar', sku: '12122-432142314234',
    stock: 6, precio: 32.99, imagen: '/images/productos/1796761315_sXRmeO_producto-100261.jpg',
    galeria: [
      '/images/productos/1796761315_sXRmeO_producto-100261.jpg',
    ],
    descripcion: 'Calefactor eléctrico de pared de alta potencia (1500 W, 110 V) con control remoto, montaje mural que ahorra espacio y función de secador de toallas.',
  },
  {
    slug: 'esterilizador-de-cepillo-de-dientes', nombre: 'Esterilizador De Cepillo De Dientes Recargable', categoria: 'Hogar', sku: '2075-PRO-ESTERILIZADORCEPILLOS',
    stock: 4, precio: 9.99, imagen: '/images/productos/02ec2ec8-5bbc-4879-9879-79a45703e302.avif',
    video: '/images/productos/ce9a095d77d1dcaa62e074ef5106fc709f01510b.f30.mp4',
    galeria: [
      '/images/productos/02ec2ec8-5bbc-4879-9879-79a45703e302.avif',
      '/images/productos/e8f7e454-e13c-4549-8492-22bd170b5848.avif',
      '/images/productos/33c2eba4-6b03-4981-8955-1ab5330bf8f9.avif',
    ],
    descripcion: 'Dispensador automático de pasta dental con esterilizador UV y porta cepillos inteligente; mantiene los cepillos limpios y el baño organizado.',
  },
  {
    slug: 'mini-aire-acondicionado-ultra', nombre: 'Mini Aire Acondicionado Ultra', categoria: 'Hogar', sku: '12122-122313213',
    stock: 7, precio: 11.99, imagen: '/images/productos/02301e188fb0800ac767320f659e4446.avif',
    video: '/images/productos/27e14a364f8470139346d5f57851006e8bc757d2gs2CV.f30.mp4',
    galeria: [
      '/images/productos/02301e188fb0800ac767320f659e4446.avif',
      '/images/productos/89fa03ff-c345-42b6-9d79-6e5437e1e373.avif',
    ],
    descripcion: 'Mini aire acondicionado portátil hidro-enfriador con humidificador, 3 velocidades, luz LED multicolor y conexión USB de bajo consumo.',
  },
  {
    slug: 'mini-aire-acondicionado', nombre: 'Mini Aire Acondicionado', categoria: 'Hogar', sku: 'PPD733',
    stock: 5, precio: 40, imagen: '/images/productos/c1d324ee-1b2d-4551-87d1-49b1ded85b84.jpg',
    galeria: [
      '/images/productos/c1d324ee-1b2d-4551-87d1-49b1ded85b84.jpg',
      '/images/productos/3848c158-f6f4-4437-9dd6-87a1f99de016.jpg',
      '/images/productos/b4fdf9bd-bd99-4d9f-8e10-1191b18aa773.jpeg',
    ],
    descripcion: 'Climatizador de pared frío y calor con control remoto, pantalla digital LED, temporizador programable y diseño compacto en color blanco.',
  },
];

export function formatearPrecio(precio: number): string {
  return `$${precio.toFixed(2)}`;
}

export function textoStock(producto: Producto): string {
  if (producto.stock === null) return 'Disponibilidad por confirmar';
  if (producto.stock <= 0) return 'Agotado';
  return producto.stock === 1 ? 'Queda 1 unidad disponible' : `Quedan ${producto.stock} unidades disponibles`;
}

export function escapeHtml(valor: string): string {
  return valor
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderTarjetaProducto(producto: Producto): string {
  const nombre = escapeHtml(producto.nombre);
  const url = `/product/${producto.slug}/`;
  // Valores ilustrativos para revisar el diseño; no representan descuentos reales.
  const precioSimulado = Math.round(producto.precio * 1.25 * 100) / 100;
  const ahorroSimulado = Math.round((precioSimulado - producto.precio) * 100) / 100;
  const imagen = producto.imagen
    ? `<img src="${producto.imagen}" alt="${nombre}" width="600" height="600" loading="lazy" />`
    : '<span class="producto-card__sin-imagen">Imágenes próximamente</span>';
  return `<article class="producto-card" data-producto="${producto.slug}">
  <div class="producto-card__visual">
    <a class="producto-card__imagen" href="${url}" title="${nombre}">
      ${imagen}
      ${producto.video ? `<video class="producto-card__video" src="${escapeHtml(producto.video)}" muted loop playsinline preload="none" aria-hidden="true"></video>` : ''}
    </a>
  </div>
  <div class="producto-card__cuerpo">
    <span class="producto-card__categoria">${producto.categoria}</span>
    <h3 class="producto-card__nombre"><a href="${url}">${nombre}</a></h3>
    <div class="producto-card__compra">
      <div><span class="producto-card__precio-anterior"><span class="screen-reader-text">Precio anterior simulado: </span>${formatearPrecio(precioSimulado)}</span> <span class="producto-card__precio">${formatearPrecio(producto.precio)}</span></div>
      <button class="producto-card__add" type="button" data-id="${producto.slug}" data-name="${nombre}" data-price="${producto.precio}" data-image="${producto.imagen}" aria-label="Añadir ${nombre} al carrito" title="Añadir al carrito"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L21 8H6"/><path d="M12 5v6m-3-3h6"/><circle cx="9" cy="19" r="1"/><circle cx="18" cy="19" r="1"/></svg></button>
    </div>
    <p class="producto-card__ahorro"><span aria-hidden="true">🏷</span> Ahorra ${formatearPrecio(ahorroSimulado)} extra <span class="producto-card__simulacion">· Simulado</span></p>
    <p class="producto-card__stock">● ${textoStock(producto)}</p>
  </div>
</article>`;
}

export function renderCatalogoInicio(): string {
  return `<section id="catalogo" class="catalogo-inicio" aria-labelledby="titulo-catalogo">
  <div class="catalogo-inicio__container">
    <div class="catalogo-inicio__cabecera">
      <h2 id="titulo-catalogo">Nuestros productos</h2>
      <p>Encuentra algo especial para cada día</p>
    </div>
    <div class="catalogo-inicio__grid">
      ${productos.map(renderTarjetaProducto).join('\n      ')}
    </div>
  </div>
</section>`;
}
