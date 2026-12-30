// Ejecutar con npm test. El sitio de muestra no necesita credenciales.
// Se usan contextos limpios, sin acceder a perfiles de navegador existentes.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const out = path.resolve(__dirname, 'resultados');
const url = marca => 'https://rafacreadigital.com.ar/landings/' + marca + '/';
const pesos = x => Number(x.replace(/[^0-9,]/g, '').replace(',', '.'));
const lineal = texto => texto.replace(/\s+/g,' ').trim();
const click = (p, name) => p.getByRole('button',{name,exact:true}).click();

async function foto(p, zona, archivo) {
  await p.evaluate(() => document.fonts.ready);
  await zona.evaluate(async el => {
    await Promise.all(Array.from(el.querySelectorAll('img')).map(i => i.decode().catch(() => {})));
  });
  await zona.screenshot({path:path.join(out, archivo + '.png'), animations:'disabled'});
}

async function pulso(p) {
  await p.goto(url('pulso'),{waitUntil:'domcontentloaded'});
  await p.getByRole('link',{name:'Armá tu combo'}).click();
  await click(p,'Trío Pulso');
  const combo=p.locator('#combos .combo');
  const kit=p.locator('#kit');
  const filas=kit.locator('.kitList button');
  const cambiar=async gramos=>{
    await filas.filter({hasText:'Creatina Monohidrato'}).click();
    await p.locator('dialog [data-do="pick"]').filter({hasText:'Creatina Monohidrato'}).filter({hasText:gramos+' g'}).click();
    await p.locator('dialog').waitFor({state:'hidden'});
  };
  const leer=async gramos=>{
    const productos=(await filas.allInnerTexts()).map(t=>lineal(t.replace('Cambiar producto','')));
    const lista=pesos(await kit.locator('.strike').innerText());
    const neto=pesos(await kit.locator('.price').evaluate(el=>el.lastChild.textContent));
    const regla=lineal(await kit.locator('.spread b').innerText());
    const importes=(await filas.locator('b').allInnerTexts()).map(pesos);
    assert.equal(productos.length,3);
    assert.match(productos[0],/Whey Protein.*Vainilla.*900 g/i);
    assert.match(productos[1],new RegExp('Creatina Monohidrato.*'+gramos+' g'));
    assert.match(productos[2],/Shaker Essential.*600 ml/i);
    assert.deepEqual(importes,[48000,gramos===300?29000:42000,12500]);
    assert.equal(lista,importes.reduce((a,b)=>a+b,0));
    assert.match(regla,/10% OFF/);
    assert.equal(neto,lista-Math.round(lista/10));
    await foto(p,combo,'pulso-'+gramos);
    return {gramos,productos,importes,lista,regla,neto};
  };
  await cambiar(300);
  const inicial=await leer(300);
  await cambiar(500);
  const final=await leer(500);
  for(const i of [0,2]) assert.equal(inicial.productos[i],final.productos[i]);
  assert.equal(final.neto-inicial.neto,11700);
  await click(p,'Sumar al bolso');
  const bolsa=p.locator('dialog[open]');
  const registrar=async (n,total,archivo)=>{
    assert.equal(await bolsa.locator('.cartLine').count(),n);
    assert.equal(await bolsa.locator('.saving').count(),n===3?1:0);
    const valor=pesos(await bolsa.locator('.total span').last().innerText());
    assert.equal(valor,total);
    const resumen=(await bolsa.locator('.invoiceLine').allInnerTexts()).map(lineal);
    if(archivo)await foto(p,bolsa,archivo);
    return {unidades:n,resumen,valor};
  };
  const tres=await registrar(3,92250);
  await bolsa.getByRole('button',{name:/Quitar Shaker Essential/}).click();
  const dos=await registrar(2,90000,'pulso-dos');
  await click(p,'Deshacer');
  const repuesto=await registrar(3,92250,'pulso-restaurado');
  assert.deepEqual(tres,repuesto);
  return {inicial,final,bolso:[tres,dos,repuesto]};
}

async function miga(p,formato) {
  await p.goto(url('miga'),{waitUntil:'domcontentloaded'});
  await click(p,'Armar para dos');
  const modal=p.locator('dialog[open]');
  const tomar=async (n,extra,nombre)=>{
    const puestos=await modal.locator('.setting button').evaluateAll(b=>b.map(x=>x.getAttribute('aria-label').split('ahora ').at(-1)));
    const subtotales=(await modal.locator('.tabs small').allInnerTexts()).map(pesos);
    const total=pesos(await modal.locator('[data-do="addMeal"]').innerText());
    const reparto=lineal(await modal.locator('.mealSummary strong').innerText());
    assert.deepEqual(puestos,['Latte suave','Croissant','Cappuccino','Tostado de jamón y queso','Limonada con menta','Tarta de frutas'].slice(0,n*2));
    assert.deepEqual(subtotales,[3150+extra,2650,2950].slice(0,n));
    assert.equal(total,subtotales.reduce((a,b)=>a+b,0));
    assert.equal(pesos(reparto),Math.round(total*100/n)/100);
    assert.equal(reparto.includes('≈'),(total*100)%n!==0);
    assert.equal(await modal.locator('#milk').inputValue(),extra?'3':'0');
    if (nombre) await foto(p,modal,'miga-'+formato+'-'+nombre);
    await click(p,'Compartir');
    const detalle=await modal.locator('textarea[aria-label="Detalle para compartir"]').inputValue();
    assert.equal(detalle.split('\n').filter(l=>l.startsWith('Lugar ')).length,n);
    assert.equal(detalle.includes('Lugar 3'),n===3);
    assert.equal(pesos(detalle.split('Total · ').at(-1).split(' ARS')[0]),total);
    await click(p,'Volver');
    return {personas:n,puestos,subtotales,total,reparto,detalle};
  };
  const ciclo=async (extra,guardar)=>{
    const a=await tomar(2,extra,guardar&&'inicio');
    await click(p,'3 personas');
    const b=await tomar(3,extra,guardar&&'tres');
    await click(p,'2 personas');
    const c=await tomar(2,extra,guardar&&'vuelta');
    assert.equal(b.total-a.total,2950);
    assert.deepEqual(a,c);
    return [a,b,c];
  };
  const original=await ciclo(0,true);
  // El cambio de leche detectaría si se perdieron selecciones y se volvieron a cargar valores iniciales.
  await modal.locator('#milk').selectOption({label:'Avena (+$350)'});
  const personalizado=await ciclo(350,false);
  // La portada abre una mesa individual. Probamos la salida de la guía sin reiniciar la página.
  await click(p,'Cerrar');
  await p.locator('button.btn[data-do="build"]').click();
  assert.equal(await modal.locator('[data-do="guest"][aria-pressed="true"]').innerText(),'1');
  await click(p,'2 personas');
  const desdeIndividual=await tomar(2,0,false);
  assert.deepEqual(desdeIndividual,original[0]);
  return {original,personalizado,desdeIndividual};
}

(async()=>{
  fs.mkdirSync(out,{recursive:true});
  const config=process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{};
  const browser=await chromium.launch(config);
  try {
    const resultado={fechaUTC:new Date().toISOString(),motor:'Chromium '+browser.version(),pulso:{},miga:{}};
    for(const [caso,formato,width,height,movil] of [
      ['pulso','escritorio',1440,1000,false],
      ['miga','escritorio',1440,1000,false],
      ['miga','movil',390,844,true]
    ]){
      const ctx=await browser.newContext({locale:'es-AR',viewport:{width,height},isMobile:movil,hasTouch:movil,deviceScaleFactor:movil?2:1,reducedMotion:'reduce'});
      const p=await ctx.newPage();
      const errores=[];
      p.on('pageerror',e=>errores.push(e.message));
      const datos=caso==='pulso'?await pulso(p):await miga(p,formato);
      assert.deepEqual(errores,[]);
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      resultado[caso][formato]={url:url(caso),width,height,movil,datos};
      console.log('OK',caso,formato,width,height);
      await ctx.close();
    }
    assert.deepEqual(resultado.miga.escritorio.datos,resultado.miga.movil.datos);
    fs.writeFileSync(path.join(out,'observaciones.json'),JSON.stringify(resultado,null,2)+'\n');
    console.log('OK Miga coincide en ambas vistas');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
