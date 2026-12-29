// Browser regression checks using Chrome's local DevTools endpoint. No packages.
// Usage: node scripts/check-product-ui.mjs http://127.0.0.1:19228 <screenshots-dir>
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const endpoint = process.argv[2] || 'http://127.0.0.1:19228';
const output = process.argv[3];
const shopUrl = process.env.SHOP_BASE_URL || 'http://localhost:4321';
if (output) mkdirSync(output, { recursive: true });
const target = (await (await fetch(endpoint + '/json/list')).json()).find((p) => p.type === 'page');
assert(target, 'Chrome page target required');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let sequence = 0;
const pending = new Map();
const errors = [];
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text + ': ' + (message.params.exceptionDetails.exception?.description || ''));
  if (message.id && pending.has(message.id)) {
    const { resolve, reject, timer } = pending.get(message.id); clearTimeout(timer); pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error))); else resolve(message.result);
  }
};
const call = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++sequence;
  const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, 20000);
  pending.set(id, { resolve, reject, timer }); ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expression) => {
  const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
};
const wait = (ms) => evaluate(`new Promise(r=>setTimeout(r,${ms}))`);
const navigate = async (url) => {
  await call('Page.navigate', { url });
  await wait(150);
  await evaluate(`new Promise((resolve,reject)=>{const start=Date.now();function ready(){if(document.readyState==='complete'){document.fonts.ready.then(resolve);return}if(Date.now()-start>12000){reject(new Error('Page load timeout'));return}setTimeout(ready,50)}ready()})`);
};
const shot = async (name, fullPage = false) => {
  if (!output) return;
  const metrics = await call('Page.getLayoutMetrics');
  const options = fullPage ? { captureBeyondViewport: true, clip: { x: 0, y: 0, width: metrics.cssContentSize.width, height: metrics.cssContentSize.height, scale: 1 } } : {};
  const { data } = await call('Page.captureScreenshot', { format: 'png', ...options });
  writeFileSync(join(output, name + '.png'), Buffer.from(data, 'base64'));
};
try {
  await call('Page.enable'); await call('Runtime.enable');
  const startupScript = await call('Page.addScriptToEvaluateOnNewDocument', { source: `try{sessionStorage.setItem('1001-welcome-preview-v2','1')}catch{}` });
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await navigate(shopUrl + '/product/control-wireless-gaming/');
  await evaluate(`localStorage.removeItem('ouioui-demo-cart')`);
  await navigate(shopUrl + '/product/control-wireless-gaming/');
  assert.equal(await evaluate(`getComputedStyle(document.body).fontFamily.includes('Montserrat') && document.fonts.check('800 24px Montserrat')`), true, 'Local Montserrat loaded');
  assert.equal(await evaluate(`document.querySelectorAll('main > section').length`), 7, 'All product sections rendered');
  await wait(700);
  await shot('producto-desktop');
  await evaluate(`(async()=>{for(const section of document.querySelectorAll('main > section')){section.scrollIntoView({behavior:'instant'});await new Promise(r=>setTimeout(r,160));await Promise.all([...section.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})))}window.scrollTo({top:0,behavior:'instant'})})()`);
  await wait(700); await shot('producto-completo', true);
  await evaluate(`document.querySelector('.promotion-bar button').click()`); await wait(350);
  assert.equal(await evaluate(`document.querySelector('#promo-dialog').open`), true);
  await shot('promocion-desktop');
  await evaluate(`document.querySelector('#promo-dialog [data-close-dialog]').click()`);
  await evaluate(`document.querySelector('[data-quantity="1"]').click()`);
  assert.equal(await evaluate(`document.querySelector('#purchase-total').textContent`), '$102.00');
  await evaluate(`document.querySelector('#add-main').click()`); await wait(350);
  assert.equal(await evaluate(`document.querySelector('#cart-dialog').open`), true);
  assert.equal(await evaluate(`document.querySelector('#cart-total').textContent`), '$102.00');
  await shot('carrito-desktop');
  await evaluate(`document.querySelector('.remove-item').click()`);
  assert.equal(await evaluate(`document.querySelectorAll('.cart-line').length`), 0);
  await evaluate(`document.querySelector('#cart-dialog [data-close-dialog]').click();document.querySelector('#addon-product').checked=true;document.querySelector('#addon-product').dispatchEvent(new Event('change'))`);
  const expected = await evaluate(`const catalog=JSON.parse(document.querySelector('#catalog-data').textContent);102+catalog.find(p=>p.slug===document.querySelector('#addon-product').value).precio`);
  await evaluate(`document.querySelector('#add-main').click()`);
  assert.equal(await evaluate(`document.querySelector('#cart-total').textContent`), `$${expected.toFixed(2)}`, 'Addon uses real price');
  await evaluate(`document.querySelector('#cart-dialog [data-close-dialog]').click();document.querySelector('.product-accordions summary').click()`);
  assert.equal(await evaluate(`document.querySelector('.product-accordions details').open`), true);
  await evaluate(`document.querySelector('[data-open-dialog="search-dialog"]').click();const input=document.querySelector('#product-search');input.value='dron';input.dispatchEvent(new Event('input'))`);
  assert.equal(await evaluate(`document.querySelectorAll('.search-result').length`), 1);
  await evaluate(`document.querySelector('#search-dialog [data-close-dialog]').click();document.querySelector('#zoom-open').click()`);
  assert.equal(await evaluate(`document.querySelector('#zoom-dialog').open`), true);
  await evaluate(`document.querySelector('#zoom-dialog [data-close-dialog]').click()`);
  const products = await evaluate(`JSON.parse(document.querySelector('#catalog-data').textContent).map(p=>({slug:p.slug,video:!!p.video}))`);
  for (const product of products) {
    await navigate(`${shopUrl}/product/${product.slug}/`);
    assert.equal(await evaluate(`!!document.querySelector('#add-main') && typeof document.querySelector('#purchase-total').textContent==='string'`), true, product.slug);
    if (product.video) {
      assert.equal(await evaluate(`!document.querySelector('#gallery-video').hidden && document.querySelector('#gallery-image').hidden`), true, 'Video first: ' + product.slug);
      const videoCount = await evaluate(`document.querySelectorAll('[data-media-type="video"]').length`);
      if (videoCount > 1) {
        const first = await evaluate(`document.querySelector('#gallery-video').getAttribute('src')`);
        await evaluate(`document.querySelector('[data-gallery-direction="1"]').click()`);
        assert.notEqual(await evaluate(`document.querySelector('#gallery-video').getAttribute('src')`), first, 'Additional video selected: ' + product.slug);
      }
      for (let index = 1; index < videoCount; index++) { if (index > 1) await evaluate(`document.querySelector('[data-gallery-direction="1"]').click()`); }
      await evaluate(`document.querySelector('[data-gallery-direction="1"]').click()`);
      assert.equal(await evaluate(`document.querySelector('#gallery-video').hidden && !document.querySelector('#gallery-image').hidden`), true, 'Image after video: ' + product.slug);
    }
  }
  for (const width of [390, 768, 1440]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 750 });
    await navigate(shopUrl + '/product/masajeador-de-manitos-quita-estres/');
    assert.equal(await evaluate(`document.documentElement.scrollWidth<=window.innerWidth+1`), true, `No horizontal overflow at ${width}px`);
    await shot(`producto-${width}`);
    await evaluate(`document.querySelector('.promotion-bar button').click()`); await wait(350);
    assert.equal(await evaluate(`const b=document.querySelector('#promo-dialog').getBoundingClientRect();b.width<=window.innerWidth && b.height<=window.innerHeight`), true, 'Popup fits');
    if (width === 390) await shot('promocion-movil');
    await evaluate(`document.querySelector('#promo-dialog [data-close-dialog]').click()`);
  }
  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('.marquee-track')).animationName`), 'none');
  assert.equal(await evaluate(`JSON.parse(localStorage.getItem('ouioui-demo-cart')).length`), 2, 'Cart preserved across product pages');
  await call('Page.removeScriptToEvaluateOnNewDocument', { identifier: startupScript.identifier });
  await evaluate(`sessionStorage.removeItem('1001-welcome-preview-v2')`);
  await navigate(shopUrl + '/product/control-wireless-gaming/'); await wait(4700);
  assert.equal(await evaluate(`document.querySelector('#promo-dialog').open`), true, 'Automatic welcome popup');
  await call('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  await call('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  await wait(100);
  assert.equal(await evaluate(`document.querySelector('#promo-dialog').open`), false, 'Escape closes popup');
  await navigate(shopUrl + '/product/control-wireless-gaming/'); await wait(4700);
  assert.equal(await evaluate(`document.querySelector('#promo-dialog').open`), false, 'Welcome shown once per session');
  assert.deepEqual(errors, [], 'No JavaScript exceptions');
  console.log(`PASS: ${products.length} product pages, 3 viewport sizes, popup, gallery/video order, quantity, addon, cart, search, zoom, accordions, reduced motion.`);
  if (process.argv[4]) {
    await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
    await navigate(process.argv[4]);
    await shot('referencia-local-desktop');
    await evaluate(`(async()=>{for(const section of document.querySelectorAll('main section')){section.scrollIntoView({behavior:'instant'});await new Promise(r=>setTimeout(r,80))}window.scrollTo({top:0,behavior:'instant'})})()`);
    await shot('referencia-local-completa', true);
  }
  if (output) console.log(`Screenshots: ${output}`);
} finally { ws.close(); }
