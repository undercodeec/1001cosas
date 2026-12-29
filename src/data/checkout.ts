import { formatearPrecio, COSTO_ENVIO } from './productos.ts';

// Diálogo de pedido compartido entre la ficha de producto y la página de inicio.
// Una sola fuente de marcado garantiza el mismo diseño y funcionamiento en ambas.

export const provincias = ['Azuay', 'Bolívar', 'Cañar', 'Carchi', 'Chimborazo', 'Cotopaxi', 'El Oro', 'Esmeraldas', 'Galápagos', 'Guayas', 'Imbabura', 'Loja', 'Los Ríos', 'Manabí', 'Morona Santiago', 'Napo', 'Orellana', 'Pastaza', 'Pichincha', 'Santa Elena', 'Santo Domingo de los Tsáchilas', 'Sucumbíos', 'Tungurahua', 'Zamora Chinchipe'];

export interface ProductoSugerido {
  slug: string;
  nombre: string;
  categoria: string;
  precio: number;
  imagen: string;
}

const entidades: Record<string, string> = { '&': '&' + 'amp;', '<': '&' + 'lt;', '>': '&' + 'gt;', '"': '&' + 'quot;', "'": '&' + '#39;' };
const escapeHtml = (value: string) => String(value).replace(/[&<>"']/g, (char) => entidades[char] ?? char);

const closeIcon = (size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"></path></svg>`;

function relatedHTML(sugeridos: ProductoSugerido[]): string {
  if (!sugeridos.length) return '';
  return `
          <div class="order-related" id="order-related">
            <div class="order-related__head"><strong>Te podría interesar</strong><small>Agrega otro producto a tu pedido sin salir de aquí.</small></div>
            <div class="order-related__list">
              ${sugeridos.map((producto) => `<article class="order-related__item">
                <a class="order-related__link" href="/product/${escapeHtml(producto.slug)}/">
                  ${producto.imagen ? `<img src="${escapeHtml(producto.imagen)}" alt="" width="44" height="44" loading="lazy" />` : '<span class="order-related__noimg" aria-hidden="true">Sin foto</span>'}
                  <span class="order-related__info"><strong>${escapeHtml(producto.nombre)}</strong><small>${escapeHtml(producto.categoria)} · ${formatearPrecio(producto.precio)} USD</small></span>
                </a>
                <button class="order-related__add" type="button" data-related-add data-slug="${escapeHtml(producto.slug)}" data-name="${escapeHtml(producto.nombre)}" data-price="${producto.precio}" data-image="${escapeHtml(producto.imagen)}" aria-label="Añadir ${escapeHtml(producto.nombre)} al pedido">+ Añadir</button>
              </article>`).join('\n              ')}
            </div>
          </div>`;
}

// Animación de bolsa compartida entre la ficha de producto y la página de
// inicio: el producto vuela hasta la tote y se guarda detrás del frente.
export function bagAnimationHTML(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" class="bolsa-defs" width="0" height="0">
      <defs>
        <linearGradient id="bolsa-paper-stock" x1="0" x2=".99" y1=".8" y2=".18" gradientUnits="objectBoundingBox">
          <stop stop-color="#e4e1dc"></stop><stop offset=".10" stop-color="#f0eee9"></stop><stop offset=".42" stop-color="#f8f6f2"></stop><stop offset=".8" stop-color="#f7f5f1"></stop><stop offset="1" stop-color="#ebe7e1"></stop>
        </linearGradient>
        <linearGradient id="bolsa-paper-side" x1="9" y1="150" x2="42" y2="146" gradientUnits="userSpaceOnUse">
          <stop stop-color="#e2ded7"></stop><stop offset=".33" stop-color="#d5cec4"></stop><stop offset=".48" stop-color="#c5bdb2"></stop><stop offset=".73" stop-color="#dfd9d0"></stop><stop offset="1" stop-color="#eeebe5"></stop>
        </linearGradient>
        <linearGradient id="bolsa-paper-lining" x1="98" y1="57" x2="103" y2="87" gradientUnits="userSpaceOnUse">
          <stop stop-color="#e3ddd4"></stop><stop offset=".17" stop-color="#c4baac"></stop><stop offset=".62" stop-color="#a79a89"></stop><stop offset="1" stop-color="#877a6a"></stop>
        </linearGradient>
        <pattern id="bolsa-paper-grain" patternUnits="userSpaceOnUse" width="5" height="6" patternTransform="rotate(12)">
          <path d="M.3 1h.6m2.4 2 .7-.1m-2.6 2.5 .4-.1" stroke="#7e7263" stroke-width=".32" opacity=".28"></path>
          <path d="m2 .6 .65-.12M.1 3.7l.6-.12" stroke="#fff" stroke-width=".5" opacity=".6"></path>
        </pattern>
        <path id="bolsa-back-cord-path" d="M54.5 67.6C53.8 53.4 50 34.3 55.9 20.6 60.7 8.3 70.4 4.2 82.1 4.8 101.4 5.7 110.4 24.9 117.1 62.4"></path>
        <path id="bolsa-front-cord-path" d="M72.8 92.1C71.4 79.5 70.1 68.5 70.4 56.3 70.8 35.4 77.9 22.7 91.2 19.2 103.6 15.9 114.7 20.5 122.8 30.8 132.1 42.6 137.5 59.9 142.7 84.9"></path>
        <g id="bolsa-paper-back">
          <g fill="none" stroke-linecap="round" stroke-linejoin="round">
            <use href="#bolsa-back-cord-path" stroke="#393631" stroke-width="3.15"></use>
            <use href="#bolsa-back-cord-path" stroke="#8b8175" stroke-width=".8" transform="translate(-.55 -.45)"></use>
            <use href="#bolsa-back-cord-path" stroke="#c7b9a3" stroke-width=".55" stroke-dasharray=".65 2" opacity=".6"></use>
          </g>
          <path d="M8 70.6 164.5 55.9 196 66.8 35.8 84.6Z" fill="url(#bolsa-paper-lining)" stroke="#a69c91" stroke-width=".75" stroke-linejoin="round"></path>
          <path d="m8 70.6 156.5-14.7 31.5 10.9-2.4 1.1-29.8-9.3L11.7 72.5Z" fill="#e7e2d9"></path>
          <path d="m12 71.5 10.8 7.9 13 5.2-14.7-3.2z" fill="#b7ac9f"></path>
          <path d="m8.6 70.3 155.8-14.4 30 10.1" fill="none" stroke="#f4f1ea" stroke-width="1"></path>
        </g>
        <g id="bolsa-paper-front">
          <path d="M8 70.5 36 84.4 42.7 230.5 15.4 214.2Z" fill="url(#bolsa-paper-side)" stroke="#bfb9af" stroke-width=".65" stroke-linejoin="round"></path>
          <path d="m8.3 71.2 13.4 9.5-2.2 99.7-4.1 33.1z" fill="#fff" opacity=".14"></path>
          <path d="m21.7 80.7 1.6 105.7-7.9 27.8 10.2-17.5 16.7 33.1-19-43.4z" fill="#a99f91" opacity=".4"></path>
          <path d="m21.8 80.9 1.5 105.3 18.6 43.1" fill="none" stroke="#efeae2" stroke-width=".75" opacity=".85"></path>
          <path d="M36 84.1 196 66.8 191.2 212.9 42.7 230.5Z" fill="url(#bolsa-paper-stock)" stroke="#d4cfc6" stroke-width=".75" stroke-linejoin="round"></path>
          <path d="M36.5 84.6 195.6 67.1 191 212.7 43.2 230.1Z" fill="url(#bolsa-paper-grain)" opacity=".56"></path>
          <path d="m36.3 84.3 159.4-17.2" fill="none" stroke="#fffdf8" stroke-width="1.65"></path>
          <path d="m37 86.8 158.2-17.3" fill="none" stroke="#bcb5aa" stroke-width=".48" opacity=".53"></path>
          <path d="m42.3 226.9 149-17.3" fill="none" stroke="#c7beb1" stroke-width=".45" opacity=".47"></path>
          <path d="m43.3 229.9 147.6-17.5" fill="none" stroke="#bdb4a7" stroke-width=".74" opacity=".5"></path>
        </g>
        <g id="bolsa-paper-handles">
          <ellipse cx="72.8" cy="92.5" rx="2.8" ry="2.1" fill="#afa597"></ellipse>
          <ellipse cx="142.7" cy="85.2" rx="2.8" ry="2.0" fill="#afa597"></ellipse>
          <ellipse cx="72.8" cy="92.1" rx="2.1" ry="1.6" fill="#595146"></ellipse>
          <ellipse cx="142.6" cy="84.9" rx="2.1" ry="1.6" fill="#595146"></ellipse>
          <g fill="none" stroke-linecap="round" stroke-linejoin="round">
            <use href="#bolsa-front-cord-path" stroke="#9d9181" stroke-width="3.6" opacity=".23" transform="translate(.75 .85)"></use>
            <use href="#bolsa-front-cord-path" stroke="#282624" stroke-width="3.25"></use>
            <use href="#bolsa-front-cord-path" stroke="#756b5f" stroke-width="1.05" transform="translate(-.55 -.45)"></use>
            <use href="#bolsa-front-cord-path" stroke="#b0a497" stroke-width=".55" stroke-dasharray=".6 1.8" opacity=".62"></use>
          </g>
        </g>
      </defs>
    </svg>
    <template id="bolsa-arte">
      <div class="bolsa-layer" aria-hidden="true">
        <div class="bolsa-tote">
          <div class="bolsa-shadow"></div>
          <div class="bolsa-interior"><svg viewBox="0 0 200 236" preserveAspectRatio="none" focusable="false" aria-hidden="true"><use href="#bolsa-paper-back"></use></svg></div>
          <div class="bolsa-plano"></div>
          <div class="bolsa-face"><svg viewBox="0 0 200 236" preserveAspectRatio="none" focusable="false" aria-hidden="true"><use href="#bolsa-paper-front"></use></svg><img class="bolsa-marca" src="/images/logo-1001cosas.webp" width="143" height="37" alt="" /></div>
          <div class="bolsa-rope"><svg viewBox="0 0 200 236" preserveAspectRatio="none" focusable="false" aria-hidden="true"><use href="#bolsa-paper-handles"></use></svg></div>
        </div>
      </div>
    </template>`;
}

export function cartDialogHTML({ sugeridos = [] }: { sugeridos?: ProductoSugerido[] } = {}): string {
  return `<dialog id="cart-dialog" class="drawer-dialog checkout-dialog" aria-labelledby="cart-title">
      <div class="drawer-heading"><h2 id="cart-title">Finaliza tu pedido</h2><button class="icon-button" data-close-dialog aria-label="Cerrar pedido">${closeIcon()}</button></div>
      <form id="checkout-form" class="checkout-form" novalidate data-shipping="${COSTO_ENVIO}">
        <div class="checkout-scroll">
          <p class="checkout-kicker"><span>TU PEDIDO</span><b>ENVÍO ${formatearPrecio(COSTO_ENVIO)} · PAGA AL RECIBIR</b></p>
          <div class="order-head"><div><strong>Artículos seleccionados</strong><small id="order-count">0 artículos · 0 unidades</small></div><span>Suma o quita antes de enviar</span></div>
          <div class="order-items" id="order-items" aria-label="Artículos en tu pedido"></div>
          <p class="order-empty" id="order-empty">Tu pedido está vacío. Añade productos desde el catálogo o desde la ficha de cada producto.</p>
          <p class="order-feedback" id="order-feedback" role="status" hidden></p>${relatedHTML(sugeridos)}
          <dl class="checkout-summary">
            <div><dt>Subtotal</dt><dd id="summary-subtotal">$0.00 USD</dd></div>
            <div><dt>Envío</dt><dd id="summary-shipping">$0.00 USD</dd></div>
            <div class="summary-total"><dt>Total</dt><dd id="summary-total">$0.00 USD</dd></div>
          </dl>
          <div class="checkout-fields">
            <label>Nombre completo<input name="nombre" type="text" required autocomplete="name" placeholder="Ej: Christopher" /></label>
            <label>Celular<input name="celular" type="tel" required autocomplete="tel" placeholder="Ej: 099 817 0954" /></label>
            <label>Correo electrónico<input name="email" type="email" required autocomplete="email" placeholder="Ej: correo@ejemplo.com" /></label>
            <div class="form-row">
              <label>Provincia<select name="provincia" required><option value="">Selecciona</option>${provincias.map((provincia) => `<option value="${provincia}">${provincia}</option>`).join('')}</select></label>
              <label>Ciudad<input name="ciudad" type="text" required autocomplete="address-level2" placeholder="Ej: Isabela" /></label>
            </div>
            <label>Dirección<input name="direccion" type="text" required autocomplete="street-address" placeholder="Ej: Bustamante y Celi" /></label>
            <label>Referencia<input name="referencia" type="text" placeholder="Ej: Alfrente del supermaxi etc." /></label>
          </div>
          <p id="checkout-status" class="checkout-status" role="status" hidden></p>
        </div>
        <div class="checkout-footer">
          <button class="button button-dark checkout-submit" type="submit" id="checkout-submit">Completa tu compra - <span id="checkout-total">$0.00 USD</span></button>
        </div>
      </form>
    </dialog>`;
}
