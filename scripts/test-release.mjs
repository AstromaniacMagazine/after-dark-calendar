import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const modules=process.argv[process.argv.indexOf('--modules')+1];
const output=process.argv.includes('--output') ? path.resolve(process.argv[process.argv.indexOf('--output')+1]) : null;
const {chromium}=createRequire(path.join(modules,'package.json'))('playwright');
const server=http.createServer(async(req,res)=>{
 try {
  const url=new URL(req.url,'http://localhost');
  if(url.pathname==='/inline') {res.setHeader('content-type','text/html; charset=utf-8');res.end('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><div id="adc-inline-calendar"></div><script src="/assets/squarespace-inline.js"></script>');return;}
  const file=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));
  if(!file.startsWith(root+path.sep)) throw Error('Path');
  res.setHeader('content-type',({'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png','.webp':'image/webp'})[path.extname(file)]||'application/octet-stream');
  res.end(await fs.readFile(file));
 }catch{res.writeHead(404).end();}
});
await new Promise(resolve=>server.listen(4175,'127.0.0.1',resolve));
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const errors=[];const result={};
try {
 const context=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:2});
 await context.route('**/api.open-meteo.com/v1/forecast?**',route=>route.abort());
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 const ids=Array.from({length:14},(_,i)=>i<2?`2026-${i+11}`:`2027-${String(i-1).padStart(2,'0')}`);
 for(const id of ids){
  await page.goto(`http://127.0.0.1:4175/?snapshot=1&month=${id}`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(id=>document.querySelector('#amc-after-dark-calendar')?.dataset.ready==='true'&&document.querySelector('#amc-after-dark-calendar')?.dataset.month===id,id);
  const days=new Date(Number(id.slice(0,4)),Number(id.slice(5)),0).getDate();
  assert.equal(await page.locator('.amc-day').count(),days,id);
  await page.locator('.amc-day[data-day="15"]').click();
  assert.equal(await page.locator('.amc-day[aria-expanded="true"]').count(),1);
  assert.equal(await page.locator('.amc-day[aria-expanded="true"] .amc-expanded').evaluate(el=>getComputedStyle(el).borderTopWidth),'5px');
  await page.locator('.amc-day[data-day="15"] .amc-minimise').click();
  assert.equal(await page.locator('.amc-day[aria-expanded="true"]').count(),0);
  const clipped=await page.locator('.amc-day').evaluateAll(cards=>cards.filter(card=>{const last=card.querySelector('.amc-tags')||card.querySelector('.amc-dark-line');return last&&last.getBoundingClientRect().bottom>card.getBoundingClientRect().bottom-2}).map(card=>card.dataset.day));
  assert.deepEqual(clipped,[],`${id} unexpanded date content clipped: ${clipped.join(', ')}`);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${id} overflow`);
 }
 result.monthsChecked=ids.length;
 await page.goto('http://127.0.0.1:4175/?snapshot=1&month=2026-12', { waitUntil: 'domcontentloaded' });
 await page.waitForFunction(()=>document.querySelector('#amc-after-dark-calendar')?.dataset.month==='2026-12');
 assert.equal(await page.locator('#amc-recommendations .amc-target-credit').count(),0,'Target cards must have no visible credit line');
 assert.equal(await page.locator('.amc-image-sources li').count(),await page.locator('#amc-recommendations .amc-target-card').count(),'Every desktop target image needs a source record');
 const reading={editorial:new Set(),reviews:new Set()};
 for(let day=1;day<=31;day++){
  await page.evaluate(day=>document.querySelector(`.amc-day[data-day="${day}"]`).click(),day);
  const links=await page.locator('#amc-recommendations .amc-article-promo').evaluateAll(items=>items.map(item=>({url:item.href,kind:item.querySelector('small')?.textContent})));
  assert.equal(links.length,2,`December ${day} should show two related reading choices`);
  for(const link of links) reading[link.kind==='Review'?'reviews':'editorial'].add(link.url);
 }
 assert(reading.editorial.size>=5&&reading.reviews.size>=5,`December reading did not rotate widely: ${reading.editorial.size} editorial and ${reading.reviews.size} reviews`);
 result.decemberReading={editorial:reading.editorial.size,reviews:reading.reviews.size};
 await page.goto('http://127.0.0.1:4175/?snapshot=1&month=2027-08', { waitUntil: 'domcontentloaded' });
 await page.waitForFunction(()=>document.querySelector('#amc-after-dark-calendar')?.dataset.ready==='true');
 await page.locator('.amc-day[data-day="2"]').click();
 assert.match(await page.locator('.amc-day[data-day="2"] .amc-expanded').innerText(),/Total solar eclipse/);
 const moonTexture=await page.locator('.amc-day[data-day="2"] .amc-moon-img image').first().getAttribute('href');
 assert.match(moonTexture,/(^|\/)assets\/moon-nearside-nasa\.jpg$/,'2027 Moon must use the locally hosted lunar texture');
 const moonResponse=await page.request.get(new URL(moonTexture,page.url()).href);
 assert.equal(moonResponse.status(),200,'2027 Moon texture must load');
 if(output){
  await fs.mkdir(output,{recursive:true});
  await page.setViewportSize({width:1920,height:1080});
  for(const theme of ['light','dark','red']){
   while(await page.locator('#amc-after-dark-calendar').getAttribute('data-theme')!==theme)await page.locator('#amc-theme-toggle').click();
   await page.evaluate(()=>document.fonts.ready);
   await page.waitForTimeout(400);
   const file=path.join(output,`ADC_${theme.toUpperCase()}_Beta0.9.7c.png`);
   await page.screenshot({path:file,fullPage:true,animations:'disabled'});
   const png=await fs.readFile(file);assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(png.readUInt32BE(16),3840);
  }
 }
 await context.close();
 const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2});
 const mp=await mobile.newPage();mp.on('pageerror',e=>errors.push(e.message));
 await mp.clock.install({time:new Date('2027-01-01T12:00:00Z')});
 await mp.goto('http://127.0.0.1:4175/inline', { waitUntil: 'domcontentloaded' });
 await mp.waitForFunction(()=>document.querySelector('#amc-after-dark-calendar')?.dataset.ready==='true');
 await mp.waitForFunction(()=>[...document.styleSheets].some(sheet=>sheet.href?.includes('after-dark-calendar.css')));
 assert.equal(await mp.locator('.amc-target-credit').count(),0,'Inline target cards must have no visible credit line');
 assert.equal(await mp.locator('.amc-image-sources li').count(),await mp.locator('.amc-day.is-mobile-active .amc-target-card').count(),'Every mobile target image needs a source record');
 const themeBackgrounds={light:'rgb(212, 212, 207)',dark:'rgb(9, 11, 15)',red:'rgb(7, 1, 1)',teal:'rgb(10, 32, 34)'};
 for(const [theme,background] of Object.entries(themeBackgrounds)){
  while(await mp.locator('#amc-after-dark-calendar').getAttribute('data-theme')!==theme)await mp.locator('#amc-theme-toggle').click();
  assert.equal(await mp.locator('#amc-tint').inputValue(),'50','First visit to each palette starts at the midpoint');
  assert(await mp.locator('.amc-inline-host').evaluate(el=>{
    const css = getComputedStyle(el);
    return parseFloat(css.paddingTop)>=10 && css.paddingTop===css.paddingBottom;
  }),'Inline background should frame both edges');
  if(theme==='red') assert(await mp.locator('.amc-brand-logo').evaluate(el=>getComputedStyle(el).filter.includes('amc-red-image')),'Red mode must also tone down images');
  assert.equal(await mp.locator('.amc-inline-host').evaluate(el=>getComputedStyle(el).backgroundColor),background,`${theme} Code Block background`);
 }
 assert.equal(await mp.locator('#amc-after-dark-calendar').getAttribute('data-month'),'2027-01','Inline loader must open current year');
 assert.equal(await mp.locator('.amc-day.is-mobile-active').getAttribute('data-day'),'1');
 // The adjacent-year date rail must transition both directions without a page reload.
 await mp.locator('.amc-mobile-day-chip[data-month-id="2026-12"][data-day="31"]').click();
 await mp.waitForFunction(()=>document.querySelector('#amc-after-dark-calendar').dataset.month==='2026-12');
 await mp.locator('.amc-mobile-day-chip[data-month-id="2027-01"][data-day="1"]').click();
 await mp.waitForFunction(()=>document.querySelector('#amc-after-dark-calendar').dataset.month==='2027-01');
 for(const width of [320,390,430,600,768]){
  await mp.setViewportSize({width,height:844});await mp.waitForTimeout(200);
  assert.equal(await mp.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`2027 inline overflow at ${width}`);
 }
 if(output){await mp.setViewportSize({width:390,height:844});await mp.waitForTimeout(200);await mp.screenshot({path:path.join(output,'ADC_MOBILE_Beta0.9.7c.png'),fullPage:true});}
 result.inline2027=true;result.yearBoundary=true;result.responsiveWidths=[320,390,430,600,768];
 assert.deepEqual(errors,[]);result.pageErrors=errors;
 console.log(JSON.stringify(result,null,2));
 await mobile.close();
} finally {await browser.close();server.closeAllConnections();server.close();}
