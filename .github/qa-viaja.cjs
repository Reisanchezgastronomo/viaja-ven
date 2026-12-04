/* eslint-disable @typescript-eslint/no-require-imports -- El runner QA CommonJS resuelve Playwright aislado mediante NODE_PATH. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const out='/tmp/viaja-qa';
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 for(const [name,width,height] of [['desktop',1280,900],['movil',390,844]]){
  const page=await browser.newPage({viewport:{width,height}});
  const failures=[];
  page.on('pageerror',e=>failures.push(e.message));
  // Local QA only: no emails, no real records, no WhatsApp messages.
  await page.route('**/api/sci/capture',r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true})}));
  await page.route('**/api/sci/metric',r=>r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'}));
  await page.goto('http://127.0.0.1:3000/',{waitUntil:'domcontentloaded'});
  await page.getByRole('heading',{level:1}).waitFor();
  assert.match(await page.getByRole('heading',{level:1}).innerText(),/VIAJA/);
  assert.match(await page.locator('body').innerText(),/Venezuela Auténtica/);
  const crawler=await page.request.get('http://127.0.0.1:3000/',{headers:{'User-Agent':'WhatsApp/2.24.0'}});
  const html=await crawler.text();
  assert.match(html,/<meta[^>]+property="og:image"[^>]+\/api\/og\?v=6/);
  const homeOg=await page.request.get('http://127.0.0.1:3000/api/og?v=6');
  assert.equal(homeOg.status(),200);
  assert.match(homeOg.headers()['content-type'],/image\/png/);
  const homeBody=await homeOg.body();
  assert.equal(homeBody.readUInt32BE(16),1200);
  assert.equal(homeBody.readUInt32BE(20),630);
  fs.writeFileSync(out+'/og-viaja.png',homeBody);
  const assetNames=['charcuteria','agricultura','fermentacion','cafe','bakery','cacao','cocina','senderos','despensa'];
  for(const asset of assetNames){
   const res=await page.request.get('http://127.0.0.1:3000/images/identidad/'+asset+'.webp');
   assert.equal(res.status(),200);
   assert.match(res.headers()['content-type'],/image\/webp/);
   assert.equal((await res.body()).subarray(8,12).toString(),'WEBP');
  }
  const routeImages=page.locator('#rutas img');
  assert.equal(await routeImages.count(),9);
  for(const img of await routeImages.all()){
   await img.scrollIntoViewIfNeeded();
   await img.evaluate(el=>el.decode());
   assert.ok(await img.evaluate(el=>el.naturalWidth>0));
  }
  console.log('PASS '+name+': nueve imágenes locales WebP y carga real en tarjetas.');
  for(const label of ['Evaluar una implantación','Conocer el modelo de inversión','Evaluar una colaboración comercial']){
   await page.getByRole('button',{name:label,exact:true}).click();
   await page.getByRole('heading',{name:/Tu consulta/}).waitFor();
   await page.locator('form:has-text("Registrar mi consulta") input[name=email]').fill('viaja-qa@example.invalid');
   await page.locator('form:has-text("Registrar mi consulta") textarea[name=context]').fill('Prueba local, no comercial');
   await page.locator('form:has-text("Registrar mi consulta") input[name=consent]').check();
   await page.getByRole('button',{name:'Registrar mi consulta'}).click();
   await page.getByText('Consulta registrada',{exact:false}).waitFor();
   const href=await page.getByRole('link',{name:'Continuar por WhatsApp'}).getAttribute('href');
   assert.match(href,/^https:\/\/wa\.me\/573019900983\?text=/);
   assert.match(decodeURIComponent(href),/consulta [0-9a-f-]{36}/i);
  }
  await page.screenshot({path:out+'/'+name+'-portada.png',fullPage:true});
  await page.goto('http://127.0.0.1:3000/plan');
  await page.getByRole('button',{name:'Mes siguiente'}).click();
  await page.getByRole('button',{name:'15',exact:true}).click();
  await page.getByRole('button',{name:/08:00 AM/}).click();
  await page.getByRole('button',{name:/Continuar/}).click();
  await page.getByRole('button',{name:/Café de origen y cultura cafetera/}).click();
  await page.getByRole('button',{name:/Continuar/}).click();
  await page.getByRole('button',{name:/Medio/}).click();
  await page.getByRole('button',{name:/Balanceado/}).click();
  await page.getByRole('button',{name:/Generar itinerario/}).click();
  await page.getByRole('button',{name:'Consultar disponibilidad'}).click();
  const url=await page.getByRole('link',{name:'Abrir mi solicitud en WhatsApp'}).getAttribute('href');
  assert.match(url,/^https:\/\/wa\.me\/573019900983\?text=/);
  const msg=decodeURIComponent(url);
  assert.match(msg,/Referencia: itin-/);
  assert.match(msg,/Fecha: /);
  assert.match(msg,/Personas: /);
  assert.match(msg,/Café de origen/);
  assert.match(msg,/Café · Cultura sensorial/);
  assert.doesNotMatch(msg,/Cervecería|Fondue|Bratwurst/);
  await page.screenshot({path:out+'/'+name+'-solicitud.png',fullPage:true});
  await page.goto('http://127.0.0.1:3000/explore?route=oficio-charcuteria');
  await page.getByRole('heading',{name:/Charcutería artesanal · Tradición alemana/}).waitFor();
  assert.equal(await page.getByRole('link',{name:/Probar esta ruta en el planificador/}).getAttribute('href'),'/plan?ruta=oficio-charcuteria');
  await page.goto('http://127.0.0.1:3000/preferencias-taza/origen1');
  await page.locator('input[name=email]').fill('viaja-qa@example.invalid');
  await page.locator('input[name=consent]').check();
  await page.getByRole('button',{name:'Registrar y recibir mi tarjeta'}).click();
  const download=page.getByRole('link',{name:'Descargar ahora mi tarjeta PDF'});
  await download.waitFor();
  assert.equal(await download.getAttribute('href'),'/cuadernos/taza/tarjetas/origen1.pdf');
  const response=await page.request.get('http://127.0.0.1:3000/cuadernos/taza/tarjetas/origen1.pdf');
  assert.equal(response.status(),200);
  assert.equal((await response.body()).subarray(0,5).toString(),'%PDF-');
  await page.goto('http://127.0.0.1:3000/con/charcuteria-tovar');
  assert.match(await page.getByRole('heading',{level:1}).innerText(),/VIAJA con\s+Charcutería Tovar/);
  const og=await page.locator('meta[property="og:image"]').getAttribute('content');
  assert.match(og,/\/api\/og\/ancla\/charcuteria-tovar\?v=3$/);
  const ogRes=await page.request.get('http://127.0.0.1:3000/api/og/ancla/charcuteria-tovar?v=3');
  assert.equal(ogRes.status(),200);
  assert.match(ogRes.headers()['content-type'],/image\/png/);
  const ogBytes=await ogRes.body();
  assert.equal(ogBytes.readUInt32BE(16),1200);
  assert.equal(ogBytes.readUInt32BE(20),630);
  fs.writeFileSync(out+'/og-charcuteria-tovar.png',ogBytes);
  const anchorCrawler=await page.request.get('http://127.0.0.1:3000/con/charcuteria-tovar',{headers:{'User-Agent':'WhatsApp/2.24.0'}});
  assert.match(await anchorCrawler.text(),/<meta[^>]+property="og:image"[^>]+\/api\/og\/ancla\/charcuteria-tovar\?v=3/);
  console.log('PASS '+name+': OG de VIAJA y ANCLA, PNG 1200x630, metadatos para WhatsApp.');
  const anchorLink=await page.getByRole('link',{name:'Conversemos sobre tu marca'}).first().getAttribute('href');
  assert.match(decodeURIComponent(anchorLink),/VIAJA con Charcutería Tovar/);
  await page.screenshot({path:out+'/'+name+'-ancla.png',fullPage:true});
  await page.getByRole('link',{name:/Probar esta ruta en el planificador/}).click();
  await page.getByRole('button',{name:'Mes siguiente'}).click();
  await page.getByRole('button',{name:'15',exact:true}).click();
  await page.getByRole('button',{name:/08:00 AM/}).click();
  await page.getByRole('button',{name:/Continuar/}).click();
  await page.getByRole('button',{name:/Continuar/}).click();
  await page.getByRole('button',{name:/Medio/}).click();
  await page.getByRole('button',{name:/Balanceado/}).click();
  await page.getByRole('button',{name:/Generar itinerario/}).click();
  const route=page.getByRole('list',{name:'Itinerario'}).getByRole('listitem');
  assert.equal(await route.count(),4);
  assert.match(await route.first().innerText(),/Charcutería Tovar · Bienvenida/);
  assert.match(await route.last().innerText(),/Charcutería Tovar · Regreso a la marca/);
  await page.getByRole('button',{name:'Conversar sobre esta propuesta'}).click();
  const demoUrl=await page.getByRole('link',{name:'Abrir mi solicitud en WhatsApp'}).getAttribute('href');
  assert.match(decodeURIComponent(demoUrl),/Propuesta demostrativa, no reserva/);
  await page.screenshot({path:out+'/'+name+'-ancla-ruta.png',fullPage:true});
  console.log('PASS '+name+': página ancla, OG PNG, ruta exacta con empresa en inicio y cierre, WhatsApp no vinculante.');

  assert.deepEqual(failures,[]);
  console.log('PASS '+name+': tres perfiles, solicitud WhatsApp completa, calendario futuro, tarjeta PDF, sin errores JS; API simulada localmente, sin mensajes enviados.');
  await page.close();
 }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
