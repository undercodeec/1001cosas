// Translate only human-facing text and selected accessibility attributes. URLs,
// element IDs, CSS classes and JavaScript remain unchanged.
const translations: Record<string, string> = {
  'English':'Español', 'Arabic':'Árabe', 'track you order':'Rastrea tu pedido', 'Login':'Iniciar sesión', 'Register':'Registrarse', 'or':'o', 'Wc Vendor':'Vendedor WC', 'Notebook':'Computadora portátil',
  'My account':'Mi cuenta', 'My Account':'Mi cuenta', 'My Wishlist':'Mis favoritos', 'Checkout':'Finalizar compra', 'My Cart':'Mi carrito',
  'There are':'Hay', 'in your cart':'en tu carrito', '0 item(s)':'0 productos', 'View Cart':'Ver carrito', 'Check Out':'Finalizar compra', 'Cart':'Carrito',
  'All Category':'Todas las categorías', 'All Categories':'Todas las categorías', 'Uncategorized':'Sin categoría', 'Bags':'Bolsos', 'Electronics':'Electrónica',
  'Accessories for iPad':'Accesorios para iPad', 'Accessories for Tablet':'Accesorios para tabletas', 'Air Conditional':'Aire acondicionado', 'Blender':'Licuadoras', 'Tablets':'Tabletas',
  'Fashion':'Moda', 'Accessories':'Accesorios', 'Fashion collection':'Colección de moda', 'Jackets collection':'Colección de chaquetas', "Kid's & Baby":'Niños y bebés',
  "Men's collection":'Colección para hombres', 'Men’s collection':'Colección para hombres', 'Kid’s collection':'Colección infantil', 'Furnicoms':'Hogar', 'Furniture':'Muebles', 'Furnitures':'Muebles',
  'Bathrooms':'Baños', 'Bedrooms':'Dormitorios', 'Cookware set':'Utensilios de cocina', 'Decor & Gifts':'Decoración y regalos', 'Health & Beauty':'Salud y belleza', 'Helth & beauty':'Salud y belleza',
  'Body Chains':'Cadenas corporales', 'Friendship':'Amistad', 'Spa Equipment':'Artículos de spa', 'Iwatch & Accessories':'Relojes y accesorios', 'Memory cards':'Tarjetas de memoria', 'Power Banks':'Baterías portátiles',
  'Jewellry & Accessories':'Joyería y accesorios', 'Shoe & accessories':'Calzado y accesorios', 'Women':'Mujer', 'Women collections':'Colección para mujeres', 'Men collections':'Colección para hombres',
  'Activewear':'Ropa deportiva', 'Dresses':'Vestidos', 'Jeans':'Vaqueros', 'Knit Tops':'Prendas de punto', 'Outerwear':'Ropa de abrigo', 'Pants':'Pantalones', 'Blouses & Shirts':'Blusas y camisas',
  'Maybellin face power':'Polvo facial Maybelline', 'Chanel mascara':'Máscara de pestañas Chanel', 'Mascara for full lashes Mascara':'Máscara para pestañas voluminosas',
  'Offical Cosme-decom face':'Cosmética facial', 'Offical Cosme-decom':'Cosmética', 'Lady Dior mascara':'Máscara Lady Dior',
  'Toggle navigation':'Abrir navegación', 'Home':'Inicio', 'HomePage Layouts':'Diseños de inicio', 'Shop':'Tienda', 'Shop Layouts':'Diseños de tienda', 'Shop Pages':'Páginas de tienda',
  '2 Columns':'2 columnas', '3 Columns':'3 columnas', '4 Columns':'4 columnas', 'Wishlist':'Favoritos', 'Product Types':'Tipos de producto', 'Simple Product':'Producto simple',
  'Variable Product':'Producto variable', 'Group Product':'Producto agrupado', 'External & Affiliate product':'Producto externo o afiliado', 'Bundle Product':'Paquete de productos',
  'Product Pages':'Páginas de producto', 'Featured video':'Video destacado', 'Layout 1':'Diseño 1', 'Layout 2':'Diseño 2', 'Layout 3':'Diseño 3', 'Features':'Características',
  'Full Width':'Ancho completo', 'Left Sidebar':'Barra lateral izquierda', 'Right Sidebar':'Barra lateral derecha', 'Swatch Variation Image':'Imagen de variación',
  'Popular Categories':'Categorías populares', 'Featured Products':'Productos destacados', 'see all':'ver todo', 'Blog Layouts 1':'Diseños de blog 1', 'Blog Layouts 2':'Diseños de blog 2',
  'Left Sidebar Grid':'Cuadrícula con barra izquierda', 'Right Sidebar Grid':'Cuadrícula con barra derecha', 'Left Sidebar List':'Lista con barra izquierda', 'Right Sidebar List':'Lista con barra derecha',
  'Full width Grid':'Cuadrícula de ancho completo', '2 Columns Grid':'Cuadrícula de 2 columnas', '3 Columns Grid':'Cuadrícula de 3 columnas', 'Masonry Grid':'Cuadrícula tipo mosaico',
  'Post Formats':'Formatos de publicación', 'Post format image':'Publicación con imagen', 'Post format gallery':'Publicación con galería', 'Post format Audio':'Publicación con audio',
  'Post format video':'Publicación con video', 'Post format quote':'Publicación con cita', 'Post Layouts':'Diseños de publicación', 'Popular Posts':'Publicaciones populares',
  'Pages':'Páginas', 'Info Pages':'Páginas informativas', 'About Us':'Sobre nosotros', '404 Page':'Página 404', 'FAQs':'Preguntas frecuentes', 'Portfolios':'Portafolios',
  'Portfolio 2 columns':'Portafolio de 2 columnas', 'Portfolio 3 columns':'Portafolio de 3 columnas', 'Portfolio 4 columns':'Portafolio de 4 columnas', 'Portfolio Masonry':'Portafolio en mosaico',
  'Vendor':'Vendedor', 'Vendor Store':'Tienda del vendedor', 'Product Vendor':'Vendedor del producto', 'Store List':'Lista de tiendas', 'Dashboard':'Panel de control', 'My Order':'Mi pedido',
  'Vendor Dashboard':'Panel del vendedor', 'Order':'Pedido', 'Register/Login':'Registrarse / Iniciar sesión', 'Hotline':'Atención al cliente', 'Top Tags:':'Etiquetas populares:',
  'Cameras':'Cámaras', 'Electronic cigarettes':'Cigarrillos electrónicos', 'Eye Makeup':'Maquillaje de ojos', 'Ipad mini case':'Funda para iPad mini', 'iPhone 9 case':'Funda para iPhone 9',
  'Laptops':'Portátiles', 'Laptops:':'Portátiles:', 'Mornitos':'Monitores', 'RC helicopters':'Helicópteros RC', 'Tablet':'Tableta', 'Flash sale':'Ofertas relámpago',
  'Quick View':'Vista rápida', 'Add to cart':'Añadir al carrito', 'Add To Cart':'Añadir al carrito', 'Add to Wishlist':'Añadir a favoritos', 'Compare':'Comparar', 'Sold:':'Vendidos:',
  'Technology':'Tecnología', 'Top 10 Items':'Los 10 mejores productos', 'Best sellers':'Los más vendidos', 'Latest products':'Últimos productos', 'Sale!':'¡Oferta!',
  '( 10 Items )':'( 10 productos )', '( 0 Items )':'( 0 productos )', 'free delivery':'envío gratis', 'On order over $49.86':'En pedidos superiores a $49.86',
  'order protecttion':'protección de pedidos', 'secured information':'información protegida', 'promotion gift':'regalo promocional', 'special offers!':'¡ofertas especiales!',
  'money back':'devolución de dinero', 'return over 30 days':'devoluciones en 30 días', 'Latest blog':'Últimas noticias', '0 Comment(s)':'0 comentarios', 'Testimonial':'Testimonios',
  'You may also likee':'También te puede gustar', 'Hot brand':'Marcas destacadas', 'Customer care':'Atención al cliente', 'About Store':'Sobre la tienda', 'New Collection':'Nueva colección',
  'Contact Us':'Contáctanos', 'Latest News':'Últimas noticias', 'Our Sitemap':'Mapa del sitio', 'Categories':'Categorías', 'sign up for newsletter':'suscríbete al boletín',
  'Register your email for news and get special offers':'Registra tu correo para recibir noticias y ofertas especiales', "Leave this field empty if you're human:":'Deja este campo vacío si eres una persona:',
  'Mon - Sun / 9:00AM':'Lun - Dom / 9:00 a. m.', 'Products:':'Productos:', 'About Us:':'Sobre nosotros:', 'Offers:':'Ofertas:', 'Mobiles:':'Móviles:', 'Computer:':'Computadoras:', 'Camera:':'Cámaras:',
  'HTC Mobiles':'Móviles HTC', 'LG Mobiles':'Móviles LG', 'Intex Mobiles':'Móviles Intex', 'Acer Laptops':'Portátiles Acer', 'Apple Laptops':'Portátiles Apple', 'Dell Laptops':'Portátiles Dell',
  'HP Laptops':'Portátiles HP', 'Lenovo Laptops':'Portátiles Lenovo', 'DSLR Cameras':'Cámaras DSLR', 'Canon Cameras':'Cámaras Canon', 'Apple Cameras':'Cámaras Apple', 'Sony Cameras':'Cámaras Sony', 'Digital Cameras':'Cámaras digitales',
  'Tv & audio:':'TV y audio:', 'Televisions':'Televisores', 'LED TVs':'Televisores LED', 'Smart Televisions':'Televisores inteligentes', 'Speakers':'Altavoces', 'Headphones':'Auriculares', 'Earphones':'Audífonos',
  'Tablets:':'Tabletas:', 'Samsung Tablets':'Tabletas Samsung', 'Windows Tablets':'Tabletas Windows', 'Micromax Tablets':'Tabletas Micromax', 'Asus Tablets':'Tabletas Asus',
  'Close':'Cerrar', 'Sign in Or Register':'Inicia sesión o regístrate', 'Forgot your password?':'¿Olvidaste tu contraseña?', 'NEW HERE?':'¿ERES NUEVO?', 'Registration is free and easy!':'¡Registrarse es gratis y fácil!',
  'Faster checkout':'Compra más rápido', 'Save multiple shipping addresses':'Guarda varias direcciones de envío', 'View and track orders and more':'Consulta y rastrea tus pedidos y mucho más', 'Create an account':'Crear una cuenta',
  'Login with facebook':'Continuar con Facebook', 'Login with twitter':'Continuar con Twitter', 'Login with google':'Continuar con Google', 'primary menu':'menú principal', 'vertical menu':'menú vertical',
  'Images':'Imágenes', 'Menu image':'Imagen del menú', 'Menu Image':'Imagen del menú', 'Theme Settings':'Ajustes del tema', 'SAVE':'GUARDAR', 'RESET':'RESTABLECER',
  'Style Code Live is a daily, live show where style enthusiasts can connect, chat, shop, and get the inside scoop on the latest fashion and beauty trends.':'Descubre las últimas tendencias de moda y belleza, conversa y compra tus favoritos.',
  'Online Shopping in UAE, Dubai & Abu Dhabi.AWOK.com is offering the lowest prices in UAE to offer the best online shopping experience in UAE.':'Compra en línea y descubre grandes ofertas en productos de todas las categorías.',
  'Sorry, this product is unavailable. Please choose a different combination.':'Lo sentimos, este producto no está disponible. Elige otra combinación.',
  'Search Item...':'Buscar productos...', 'Enter your mail...':'Introduce tu correo...', 'Enter your keyword...':'Introduce tu búsqueda...', 'subscribe':'suscribirse', 'Search':'Buscar', 'Password':'Contraseña', 'Username':'Usuario', 'Forgot your password':'¿Olvidaste tu contraseña?',
  'See More':'Ver más', 'See Less':'Ver menos', 'View cart':'Ver carrito', 'View your shopping cart':'Ver tu carrito de compras', 'Remove this item':'Eliminar este producto',
  'Sale':'Oferta', 'New':'Nuevo', 'Hot!':'¡Destacado!', 'Comment(s)':'comentarios', 'Home Page LTR':'Inicio de izquierda a derecha', 'Home Page RTL':'Inicio de derecha a izquierda',
  'Home Page Boxed':'Inicio enmarcado', 'Home Page Full':'Inicio a pantalla completa', '©2019 WordPress Theme SW Ouioui. All Rights Reserved.':'©2019 Tema WordPress SW Ouioui. Todos los derechos reservados.',
};

// The source uses lorem-ipsum product names. These Spanish labels retain their
// demo character without pretending to identify the pictured merchandise.
const demoNames: Record<string, string> = {
  'Neque porro quis':'Producto destacado', 'Magni dolores':'Selección especial', 'Nisi ut aliqu':'Producto recomendado', 'sit volup tatem':'Oferta destacada',
  'sit aspernatur aut odit':'Selección de ofertas', 'quia dolor sit':'Producto de temporada', 'qui dolorem ipsum':'Producto especial', 'qui dolorem ipsum quia':'Producto exclusivo',
  'odit aut fugit':'Oferta especial', 'Nemo enim ipsam':'Selección destacada', 'natur aut odit aut':'Producto de tendencia', 'magni dolores eos':'Selección de temporada',
  'beatae vitae dicta':'Producto más vendido', 'eius modi tempo':'Selección popular', 'et quasi archi tecto':'Artículo destacado', 'ipsa quae ab':'Artículo exclusivo',
  'nisi ut aliquid':'Selección recomendada', 'quis nostrum exerci tation':'Producto de colección', 'eius modi tem':'Artículo especial', 'ut labore et do2':'Selección del momento',
  'aliquid ex ea commodi':'Producto de belleza', 'tempora incidunt ut':'Selección de belleza', 'nisi ut aliquid ex ea':'Artículo de belleza', 'numquam eius modi':'Producto de cuidado',
  'Neque porro quisquam':'Selección exclusiva', 'Ex ea com modi':'Producto nuevo', 'Odit aut fugit':'Oferta especial', 'Donec massa pellentes':'Novedades de la temporada',
  'Duis aute irure dolor in':'Descubre nuestras novedades', 'Sunt in culpa qui officia deserunt mollit':'Tendencias y novedades', 'Velit esse cillum dolore eu fu':'Descubre las últimas tendencias',
  'Ut labore et dolore magna aliqua':'Ideas para tu próxima compra',
};
Object.assign(translations, demoNames);

function translate(value: string): string {
  const leading = value.match(/^\s*/)?.[0] ?? '';
  const trailing = value.match(/\s*$/)?.[0] ?? '';
  const text = value.trim();
  if (!text) return value;
  let result = translations[text];
  if (!result && /^Home Page \d+$/.test(text)) result = text.replace('Home Page', 'Página de inicio');
  if (!result && /^Kate Moss\. Sexy Stuart Weitzman boots\./.test(text)) result = 'Kate Moss y las botas de Stuart Weitzman: descubre un estilo único para cada ocasión…';
  if (!result && /^With the idea of creating the ideal destination/.test(text)) result = 'Nuestra tienda nació con la idea de ofrecer una experiencia de compra sencilla, rápida y segura, con productos de todas las categorías.';
  if (!result && /^From mobiles to tablets/.test(text)) result = 'Encuentra móviles, tabletas, portátiles, electrónica, joyería, cosmética, relojes y mucho más de tus marcas favoritas.';
  if (!result && /^Awok\.com is one of the preferred/.test(text)) result = 'Descubre ofertas diarias, productos de calidad y distintas opciones de pago y envío para que compres con comodidad y seguridad.';
  if (!result && text.startsWith('/ ')) result = `/ ${translate(text.slice(2))}`;
  return result ? leading + result + trailing : value;
}

export function translateHtml(html: string): string {
  const parts = html.split(/(<script\b[^>]*>[\s\S]*?<\/script\s*>|<style\b[^>]*>[\s\S]*?<\/style\s*>|<!--[^]*?-->|<[^>]+>)/gi);
  return parts.map((part) => {
    if (/^<(?:script|style)\b/i.test(part) || part.startsWith('<!--')) return part;
    if (part.startsWith('<')) {
      if (/^<input\b/i.test(part) && /type="submit"/i.test(part)) part = part.replace(/\bvalue="([^"]*)"/i, (_match, value) => `value="${translate(value)}"`);
      return part.replace(/\b(placeholder|title|alt|aria-label|data-moretext|data-lesstext)="([^"]*)"/gi, (match, name, value) => {
      const decoded = value.replace(/&amp;/g, '&').replace(/&#8217;/g, '’').replace(/&#39;/g, "'");
      let translated = decoded.replace(/^(.+) \((\d+) product\)$/, (_whole: string, label: string, count: string) => `${translate(label)} (${count} producto)`)
        .replace(/^Add to cart: “(.+)”$/, (_whole: string, label: string) => `Añadir al carrito: «${translate(label)}»`)
        .replace(/^Add “(.+)” to your cart$/, (_whole: string, label: string) => `Añadir «${translate(label)}» al carrito`);
      translated = translate(translated);
      return `${name}="${translated.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`;
      });
    }
    const decoded = part.replace(/&amp;/g, '&').replace(/&#8217;/g, '’').replace(/&nbsp;/g, '\u00a0');
    const translated = translate(decoded);
    return translated === decoded ? part : translated.replace(/&/g, '&amp;');
  }).join('');
}
