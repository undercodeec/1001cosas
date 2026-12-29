// Productos data con soporte para reserva
export default [
  {
    slug: "mini-nevera-refrigeradora-4-litros",
    nombre: "Mini nevera de 4 litros con diseño vintage",
    categoria: "Hogar / Electrodomésticos pequeños",
    precio: 59,
    imagen: "/images/productos/mini-nevera-vintage-1.webp",
    galeria: [
      "/images/productos/mini-nevera-refrigeradora-4-litros.avif",
      "/images/productos/mini-nevera-vintage-1.webp",
      "/images/productos/mini-nevera-refrigeradora-4-litros-2.jpeg"
    ],
    descripcion: "Mini nevera portátil de diseño vintage para bebidas y snacks. Ideal para dormitorios, oficinas o viajes.",
    sku: "MINIVAN-001",
    stock: 5,
    reserved: false
  },
  {
    slug: "reloj-rolex-gmt-alta-gama-1-1-full",
    nombre: "Reloj Rolex GMT Alta Gama (Reproducción Premium)",
    categoria: "Moda / Accesorios",
    precio: 299,
    imagen: "/images/productos/reloj-rolex-gmt-original.jpg",
    galeria: [
      "/images/productos/reloj-rolex-gmt-original-caja.avif",
      "/images/productos/reloj-rolex-gmt-original-cierre.webp",
      "/images/productos/reloj-rolex-gmt-original-mano.jpeg"
    ],
    descripcion: "Reloj de lujo con función GMT para viajes internacionales. Movimiento automático y resistencia al agua.",
    sku: "ROLEX-GMT-PLATINUM",
    stock: 2,
    reserved: false
  },
  {
    slug: "lampara-parlante-g",
    nombre: "Lámpara parlante con luz RGB ajustable",
    categoria: "Tecnología / Audio y video",
    precio: 34,
    imagen: "/images/productos/lampara-parlante-g.avif",
    galeria: [
      "/images/productos/lampara-parlante-g-1.avif",
      "/images/productos/lampara-parlante-g.webp"
    ],
    descripcion: "Lámpara LED con altavoz Bluetooth de alta calidad. Ilumina tu espacio mientras disfrutas de música envolvente.",
    sku: "RGB-LAMP-SPEAKER",
    stock: 8,
    reserved: false
  },
  {
    slug: "reloj-comudir",
    nombre: "Reloj Conmuid con estilo retro",
    categoria: "Moda / Accesorios",
    precio: 45,
    imagen: "/images/productos/reloj-comudir-original.jpg",
    galeria: [
      "/images/productos/reloj-comudir-1.avif",
      "/images/productos/reloj-comudir-2.webp",
      "/images/productos/reloj-comudir-3.webp"
    ],
    descripcion: "Reloj analógico-digital híbrido con estética retro-moderna. Correa de cuero sintético y esfera multifunción.",
    sku: "CMUR-RX-082",
    stock: 12,
    reserved: false
  },
  {
    slug: "control-wireless-gaming",
    nombre: "Control de ventilador inalámbrico gaming",
    categoria: "Tecnología / Accesorios para gaming",
    precio: 15,
    imagen: "/images/productos/control-wireless-gaming-1.avif",
    galeria: [
      "/images/productos/control-wireless-gaming-1.avif",
      "/images/productos/control-wireless-gaming-3.png"
    ],
    descripcion: "Control remoto ergonómico con retroiluminación LED RGB. Compatible con ventiladores DC y AC.",
    sku: "GAMING-FAN-CTRL",
    stock: 20,
    reserved: false
  },
  {
    slug: "e88-pocket-dron",
    nombre: "E88 Pocket Drone para principiantes",
    categoria: "Tecnología / Drones y cámaras",
    precio: 65,
    imagen: "/images/productos/e88-pocket-dron.avif",
    galeria: [
      "/images/productos/e88-pocket-dron-1.avif",
      "/images/productos/e88-pocket-dron.webp"
    ],
    descripcion: "Drone compacto con cámara HD y sensor de altura. Perfecto para fotografía aérea.",
    sku: "E88-PCK-001",
    stock: 3,
    reserved: false
  },
  {
    slug: "gafas-vintage-redondas",
    nombre: "Gafas de sol vintage redondas",
    categoria: "Moda / Accesorios",
    precio: 22,
    imagen: "/images/productos/gafas-vintage-redondas.avif",
    galeria: [
      "/images/productos/gafas-vintage-redondas-1.avif",
      "/images/productos/gafas-vintage-redondas-2.webp",
      "/images/productos/gafas-vintage-redondas-3.png"
    ],
    descripcion: "Gafas de sol estilo retro con montura redonda y lentes polarizados. Protección UV400.",
    sku: "SUNNY-RD-VINTAGE",
    stock: 15,
    reserved: false
  },
  {
    slug: "casco-urbano-pemila",
    nombre: "Casco Urbano Pemila con protección avanzada",
    categoria: "Seguridad / Motocicletas",
    precio: 78,
    imagen: "/images/productos/casco-urbano-pemila.avif",
    galeria: [
      "/images/productos/casco-urbano-pemila-1.avif",
      "/images/productos/casco-urbano-pemila.webp"
    ],
    descripcion: "Casco integral con certificación DOT y ECE. Sistema de ventilación múltiple.",
    sku: "PEMILA-ULT-RACER",
    stock: 4,
    reserved: false
  }
];

// Funciones de utilidad para formateo de texto y estado de producto
export const formatearPrecio = (valor) => `USD ${Number(valor).toFixed(2)}`;

export const textoStock = (producto) => {
  if (producto.stock === 0 || (producto.reserved && producto.stock <= 1)) return 'Agotado · No disponible';
  if (producto.reserved) return `Reservado (${producto.stock} unidades restantes)`;
  return `Disponible · ${producto.stock} en stock`;
};

// Función para verificar si el producto está reservable (stock > 0 y no agotado)
export const esReservable = (producto) => {
  return producto.stock > 0 && !textoStock(producto).includes('Agotado');
};

// Objeto de configuración de costos y límites globales
export const COSTO_ENVIO = 6;
