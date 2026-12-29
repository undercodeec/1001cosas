import original from '../data/home-original.html?raw';
import { productos, renderCatalogoInicio } from '../data/productos.ts';
import { cartDialogHTML, bagAnimationHTML } from '../data/checkout';
import { translateHtml } from './spanish';

// The downloaded public page is the visual source of truth. Preserve its original
// markup, styles and product data rather than manually approximating Elementor.
const slides = [
  { image: 'banners-es/02-carrusel-gran-rebaja-870x420.webp', label: 'Gran rebaja en tecnología. Hasta 70% de descuento.' },
  { image: 'slisv3.jpg', label: 'Colección de moda' },
  { image: 'slisv2.jpg', label: 'Cuidado de la piel y spa' },
];

const carousel = `<div class="carrusel-promociones" role="region" aria-roledescription="carrusel" aria-label="Promociones destacadas">
  <div class="carrusel-promociones__slides">
    ${slides.map(({ image, label }, index) => `<div class="carrusel-promociones__slide${index === 0 ? ' is-active' : ''}" aria-hidden="${index !== 0}">
      <img src="/images/${image}" alt="${label}" width="965" height="450" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
    </div>`).join('')}
  </div>
  <button class="carrusel-promociones__arrow carrusel-promociones__arrow--prev" type="button" aria-label="Promoción anterior">&#8249;</button>
  <button class="carrusel-promociones__arrow carrusel-promociones__arrow--next" type="button" aria-label="Siguiente promoción">&#8250;</button>
  <div class="carrusel-promociones__dots" aria-label="Elegir promoción">
    ${slides.map((_, index) => `<button type="button" class="${index === 0 ? 'is-active' : ''}" aria-label="Ir a la promoción ${index + 1}" aria-current="${index === 0 ? 'true' : 'false'}" data-slide="${index}"></button>`).join('')}
  </div>
</div>`;

function localAssets(html: string) {
  return html.replace(/(["'(])((?:css|images|fonts|js)\/)/g, '$1/$2');
}

const head = original.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
const body = original.match(/<body\b([^>]*)>([\s\S]*?)<\/body>/i);

// Revolution Slider's source images were not included in the browser download.
// Use the same public 965×450 images with an independent, accessible carousel.
let content = body?.[2] ?? '';
// Remove complete menu items, including their nested lists, in desktop and mobile menus.
function removeMenuItems(html: string, names: string[]) {
  for (const name of names) {
    const opening = new RegExp(`<li\\b[^>]*\\bclass="[^"]*\\bmenu-${name}\\b[^"]*"[^>]*>`, 'i');
    let match: RegExpExecArray | null;
    while ((match = opening.exec(html))) {
      const tags = /<\/?li\b[^>]*>/gi;
      tags.lastIndex = match.index;
      let depth = 0;
      let tag: RegExpExecArray | null;
      while ((tag = tags.exec(html))) {
        depth += /^<\//.test(tag[0]) ? -1 : 1;
        if (depth === 0) break;
      }
      if (!tag) throw new Error(`Unclosed menu item: ${name}`);
      html = html.slice(0, match.index) + html.slice(tags.lastIndex);
    }
  }
  return html;
}
content = removeMenuItems(content, ['home', 'shop', 'features', 'blog', 'pages', 'vendor']);
// This inner section contains only the testimonials widget.
content = content.replace(/<section\b[^>]*\bdata-id="24ef3b06"[^>]*>[\s\S]*?<\/section>/i, '');
// Reemplaza el minicarrito de la plantilla (precio, desplegable y enlaces al
// tema remoto) por el botón de carrito de la ficha individual, que abre el
// mismo diálogo de pedido compartido (#cart-dialog).
const inicioCartIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6h14l1 15H4L5 6Zm3 0V5a4 4 0 0 1 8 0v1M8 9a4 4 0 0 0 8 0"></path></svg>';
const inicioCartHTML = `<div class="elementor-element elementor-element-6bf5d68 elementor-widget elementor-widget-html inicio-carrito" data-id="6bf5d68" data-element_type="widget" data-widget_type="html.default">
				<div class="elementor-widget-container">
			<button class="inicio-carrito__boton cart-trigger" type="button" data-open-dialog="cart-dialog" aria-label="Abrir carrito">${inicioCartIcon}<span data-cart-count hidden>0</span></button>
		</div>
				</div>`;
function replaceElementByOpening(html: string, openingRegex: RegExp, replacement: string) {
  const opening = openingRegex.exec(html);
  if (!opening) return html;
  const tags = /<\/?div\b[^>]*>/gi;
  tags.lastIndex = opening.index;
  let depth = 0;
  let tag: RegExpExecArray | null;
  while ((tag = tags.exec(html))) {
    depth += /^<\//.test(tag[0]) ? -1 : 1;
    if (depth === 0) return html.slice(0, opening.index) + replacement + html.slice(tags.lastIndex);
  }
  throw new Error('Unclosed minicart widget');
}
content = replaceElementByOpening(content, /<div\b[^>]*\bclass="[^"]*\belementor-element-6bf5d68\b[^"]*"[^>]*>/i, inicioCartHTML);
content = content.replace('elementor-element-e820a49 elementor-section-content-middle header-bottom', 'elementor-element-e820a49 elementor-section-content-middle header-bottom navegacion-inicio');
// La barra superior de utilidades (idioma, moneda, seguimiento de pedido,
// inicio de sesión y cuenta) se elimina completa del inicio.
content = removeSectionById(content, 'e600f3a');
// Decorative layer belongs to the header and never receives pointer events.
const lucesNavidad = Array.from({ length: 40 }, (_, i) => `<span class="guirnalda__bombilla guirnalda__bombilla--${i % 6}"></span>`).join('');
content = content.replace(/(<section\b[^>]*\bdata-id="445019e"[^>]*>)/i, `$1<div class="cabecera-navidena" aria-hidden="true"><div class="guirnalda"><div class="guirnalda__cable"></div><div class="guirnalda__luces">${lucesNavidad}</div></div><span class="cabecera-navidena__muneco">⛄</span></div>`);
// Replace only the banners identified in the supplied guide. Remove the old
// responsive sources so browsers cannot select an English image instead.
const banners: Record<string, [string, string, number, number]> = {
  'bnn1.jpg': ['01-franja-ofertas-1200x50.webp', 'Ofertas OuiOui, hasta 70% de descuento', 1200, 50],
  'bannerc1.jpg': ['03-moda-en-oferta-285x200.webp', 'Moda en oferta. Hasta 70% de descuento.', 285, 200],
  'bannerc2.jpg': ['04-audifonos-accesorios-285x200.webp', 'Audífonos y accesorios. Hasta 60% de descuento.', 285, 200],
  'bnn2.jpg': ['05-megaofertas-tabletas-1170x90.webp', 'Megaofertas en tabletas y accesorios.', 1170, 90],
  'bannerc4.jpg': ['06-cuidado-personal-3-mas-3-570x170.webp', 'En cuidado personal, compra 3 y llévate 3 gratis.', 570, 170],
  'bannerc5.jpg': ['07-tabletas-y-accesorios-570x170.webp', 'Explora tabletas y accesorios.', 570, 170],
  'bannerc6.jpg': ['08-textiles-jacquard-1170x145.webp', 'Microfibra con tejido jacquard.', 1170, 145],
  'bannerc7.jpg': ['09-moda-infantil-270x390.webp', 'Moda infantil desde $49,89.', 270, 390],
  'bannerc8.jpg': ['10-tecnologia-en-oferta-870x135.webp', 'Tecnología en oferta.', 870, 135],
  'bannerc11.jpg': ['11-atencion-al-cliente-270x110.webp', 'Atención al cliente. Contáctanos.', 270, 110],
  'bannerc9.jpg': ['12-estilos-de-temporada-870x135.webp', 'Estilos de temporada.', 870, 135],
  'bannerc10.jpg': ['13-belleza-y-cuidado-personal-870x135.webp', 'Belleza y cuidado personal.', 870, 135],
  'fot1.jpg': ['14-chat-en-vivo-360x70.webp', 'Chatea con el equipo de atención al cliente.', 360, 70],
  'fot3.jpg': ['15-megaofertas-pie-360x70.webp', 'Megaofertas en tabletas y accesorios.', 360, 70],
};
content = content.replace(/<img\b[^>]*>/gi, (tag) => {
  const filename = tag.match(/\bsrc="images\/([^"/]+)"/i)?.[1];
  const banner = filename && banners[filename];
  if (!banner) return tag;
  const [image, alt, width, height] = banner;
  return tag.replace(/\bsrc="[^"]*"/i, `src="/images/banners-es/${image}"`)
    .replace(/\balt="[^"]*"/i, `alt="${alt}"`)
    .replace(/\bwidth="[^"]*"/i, `width="${width}"`)
    .replace(/\bheight="[^"]*"/i, `height="${height}"`)
    .replace(/\s+(?:srcset|sizes)="[^"]*"/gi, '');
});
content = content.replaceAll('https://demo2.wpthemego.com/themes/sw_ouioui/product/', '/product/');
// Remove the featured brands section from the home page.
content = content.replace(/<section\b[^>]*\bdata-id="619b192"[^>]*>[\s\S]*?<\/section>/i, '');
// The original language links navigate to the remote site; this replica is Spanish-only.
// Remove the original demo products and show only the catalog supplied for
// this storefront. Sections are removed by matching their nested <section>
// tags so no partial markup or stale product links remain.
function removeSectionById(html: string, id: string) {
  const tag = new RegExp(`<section\\b[^>]*\\bdata-id="${id}"[^>]*>`, 'i');
  const opening = tag.exec(html);
  if (!opening) return html;
  const tags = /<\/?section\b[^>]*>/gi;
  tags.lastIndex = opening.index;
  let depth = 0;
  let match: RegExpExecArray | null;
  while ((match = tags.exec(html))) {
    depth += /^<\//.test(match[0]) ? -1 : 1;
    if (depth === 0) {
      return html.slice(0, opening.index) + html.slice(tags.lastIndex);
    }
  }
  throw new Error(`Unclosed section: ${id}`);
}
content = content.replace(/<section\b[^>]*\bdata-id="7f545d9d"[^>]*>[\s\S]*?<\/section>/i, renderCatalogoInicio());
content = removeSectionById(content, '40704ead');
content = removeSectionById(content, '6239786');
content = removeSectionById(content, '6b97b1b0');
content = removeSectionById(content, '3e4e1b8');
// Remaining demo-product links in hidden navigation menus should not point to
// removed products. Send them to the new catalog instead.
const slugsPropios = new Set(productos.map((producto) => producto.slug));
content = content.replace(/href="([^"]*\/product\/([^/"?#]+)\/?[^"]*)"/gi, (match, _url, slug) =>
  slugsPropios.has(slug) ? match : 'href="/#catalogo"');
content = content.replace(/href="https:\/\/demo2\.wpthemego\.com\/themes\/sw_ouioui\/\?product=[^"]*"/gi, 'href="/#catalogo"');
// The demo hotline in the header is placeholders; omit it from the replica.
content = content.replace(/<div class="order2 pull-right">[\s\S]*?<\/div>/i, '');
content = content.replace(/<div id="lang_sel">[\s\S]*?<\/div>/i, '<div id="lang_sel"><ul class="nav"><li><a class="lang_sel_sel" href="#" aria-label="Idioma: español"><img class="iclflag" src="/images/es.svg" alt="" width="18" height="12">Español</a></li></ul></div>');
// El buscador de la plantilla trae categorías de demostración en inglés.
// Se reemplazan por las categorías reales del catálogo.
const categoriasBusqueda = ['Hogar', 'Moda', 'Tecnología', 'Otro'];
const opcionesCategoria = '<option value="">Todas las categorías</option>'
  + categoriasBusqueda.map((categoria) => `<option value="${categoria}">${categoria}</option>`).join('');
content = content.replace(/<select\b[^>]*\bname="category"[^>]*>[\s\S]*?<\/select>/gi, (tag) =>
  tag.replace(/>[\s\S]*<\/select>$/i, `>${opcionesCategoria}</select>`));
content = content.replace(/<rs-module-wrap\b[\s\S]*?<\/rs-module-wrap>/i, carousel);
content = content.replace(/<p class="rs-p-wp-fix"><\/p>/i, '');
content = content.replace(/<script id="rs-initialisation-scripts">[\s\S]*?<\/script>/i, '');

// Cabecera del tema reutilizable por páginas derivadas de la home (como
// /categorias/). `cssExtra` permite añadir hojas propias tras las comunes.
export function temaHead(titulo: string, cssExtra = '') {
  return translateHtml(localAssets(head
    .replace(/<link\s+rel="(?:icon|apple-touch-icon)"[^>]*>/gi, '')
    .replace(/<meta\s+name="msapplication-TileImage"[^>]*>/i, '')
    .replace(/<script[^>]+src="js\/(?:rbtools|rs6)\.min\.js"[^>]*><\/script>/gi, '')
    .replace(/<meta name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow">')
    .replace(/<title>[^<]*<\/title>/i, `<title>${titulo}</title>`)))
    + '\n<link rel="icon" type="image/webp" href="/images/logo-1001cosas.webp">'
    + '\n<link rel="stylesheet" href="/replica.css?v=carrito-2">'
    + '\n<link rel="stylesheet" href="/cart.css?v=carrito-1">'
    + cssExtra;
}

export const page = {
  head: temaHead('OuiOui — Tienda en línea'),
  // El mismo diálogo de pedido de las fichas de producto. En la inicio no lleva
  // sugeridos: los productos se añaden desde las tarjetas o desde cada ficha.
  content: translateHtml(localAssets(content))
    + '\n' + cartDialogHTML({})
    + '\n' + bagAnimationHTML()
    + '\n<script src="/cart-bag.js?v=carrito-1" defer></script>'
    + '\n<script src="/cart-dialog.js?v=envio-1" defer></script>'
    + '\n<script src="/replica.js?v=carrito-2" defer></script>',
};
