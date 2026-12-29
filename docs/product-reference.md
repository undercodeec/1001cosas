# Fichas de producto: referencia y verificación

Referencia de diseño proporcionada: `C:\Users\USUARIO\Downloads\ejemplo\index.html`,
sus estilos locales y los comportamientos de la página observados previamente.
El archivo de referencia no se modifica.

## Correspondencia de secciones

| Referencia | Implementación para el catálogo |
| --- | --- |
| Barra de anuncios, cabecera centrada y navegación | Anuncios navegables, logo 1001cosas, búsqueda y menú móvil |
| Banda promocional y contador | Banda y contador de ejemplo, identificados como ilustrativos |
| Galería con miniaturas y ampliación | Imágenes y videos propios, video primero, zoom, flechas y gestos |
| Etiqueta superior, título y chips | Misma composición, datos de cada producto |
| Tarjeta de producto y complemento | Precio real y complemento opcional de otro producto del catálogo |
| Opciones de compra y cantidad | Una o dos unidades, cantidad editable; sin suscripciones inventadas |
| Carrito lateral | Diálogo lateral animado, cantidades, eliminación y subtotal persistente |
| Desplegables de información | Descripciones suministradas para cada artículo |
| Carrusel de pedidos entregados | Carrusel de fotos del artículo, sin afirmar entregas inexistentes |
| Franja de texto en movimiento | Marca y categorías del catálogo |
| Reseñas | Sección con estado vacío; no se copian testimonios de velas a otros productos |
| Imagen con lista numerada | Fotografía y características suministradas |
| Tabla comparativa | Tabla de datos del artículo; no se inventan comparaciones con competidores |
| Preguntas frecuentes | Información del artículo y límites actuales de la demostración |
| Recomendados con desplazamiento | Productos reales del catálogo y acciones de añadir al carrito |
| Pie | Navegación y marca de la tienda, sin redes ni pagos de terceros |
| Popup de bienvenida | Modal del mismo lenguaje visual, correo de prueba no guardado ni enviado |

## Movimiento

- Entrada al aparecer: 20 px / 0,6 s / `cubic-bezier(0,0,.3,1)`.
- Franja: desplazamiento lineal de 36 s.
- Indicador: pulso de 1,6 s.
- Carrito: entrada/salida lateral de 0,3 s.
- Popup y fondo: transiciones de entrada/salida.
- Botones y tarjetas: transiciones de hover/press y zoom de foto.
- Cabecera: se oculta al bajar y reaparece al subir.
- `prefers-reduced-motion` desactiva el movimiento no esencial.

## Archivos

- `src/pages/product/[slug].astro`: plantilla completa para las 14 fichas.
- `src/components/ShopIcon.astro`: iconos SVG.
- `public/product.css`: estilos aislados del home y fuentes Montserrat locales.
- `public/product.js`: galería, diálogos, carrito, búsqueda y movimiento.
- `scripts/check-assets.mjs`: revisa las 15 páginas generadas y las fuentes.
- `scripts/check-product-ui.mjs`: regresiones de navegador por CDP, sin dependencias adicionales.
- `scripts/preview-reference.mjs`: sirve la referencia en modo de lectura, sin scripts ni conexiones externas. Esta vista estática no reproduce el buy box generado por scripts ni el popup alojado por el proveedor original.

## Validación

```powershell
npm run build
npm run check:assets
node --check public/product.js
# Con un navegador de pruebas exponiendo CDP local y la tienda en localhost:4321:
node scripts/check-product-ui.mjs http://127.0.0.1:19228 <carpeta-de-capturas>
```

Las pruebas comprueban las 14 rutas, video primero, galería, zoom, cantidades,
complementos al precio real, carrito y persistencia, búsqueda, popup, acordeones,
ausencia de desbordamiento a 390/768/1440 px y movimiento reducido.

Los pagos, plazos, transportistas, reseñas, redes y suscripciones de Ruphay no
son condiciones comerciales de esta tienda. No se conectan sus APIs ni se
ejecutan sus scripts de analítica. No se alteran los precios de `productos.ts`.
