import assert from "node:assert/strict";
import http from "node:http";
import path from "node:path";
import {createRequire} from "node:module";
const pw = createRequire(path.join(process.argv[2],"package.json"))("playwright");
const browser = await pw.chromium.launch({channel:"chrome"});
const base=process.argv[3]||"http://127.0.0.1:4186/";
const server=http.createServer((req,res)=>{res.setHeader("Content-Type","text/html; charset=utf-8");res.end(`<!doctype html>
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <div style="height:400px"></div><div id="adc-inline-calendar"></div>
      <script src="${base}assets/squarespace-inline.js?v=1.3.3-20261229b"></script>`);});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const wrapper="http://127.0.0.1:"+server.address().port+"/";
try {
  for(const width of [390,1440]) {
    const mobile = width === 390;
    const page = await browser.newPage({viewport:{width,height:845},isMobile:mobile,hasTouch:mobile});
    page.setDefaultTimeout(9000);
    const errors=[];
    page.on("requestfailed", r => { if(r.url().includes("127.0.0.1") && r.resourceType() !== "image") console.log(r.url(),r.failure()); });
    page.on("pageerror",e=>errors.push(e.message));
    // Simulate GitHub Pages' public CORS header on the local static server only.
    if(!process.argv[3]) await page.route(/\/(?:data\/(?:openngc|named)\.json|assets\/manrope-latin\.woff2)/, async r=>{
      const response=await r.fetch();
      await r.fulfill({response,headers:{...response.headers(),"access-control-allow-origin":"*"}});
    });
    let resume;
    const pending = new Promise(resolve=>{resume=resolve});
    await page.route("**/api.open-meteo.com/**",async r=>{await pending;await r.abort().catch(()=>{});});
    let requests=0;
    page.on("request",r=>{if(r.url().includes("openngc.json"))requests++});
    await page.addInitScript(()=>{
      localStorage.setItem("amc-remember-locations","yes");
      localStorage.setItem("amc-sky-calendar-location",JSON.stringify({lat:51.51,lon:-.1,name:"London",timeZone:"Europe/London",savedAt:new Date().toISOString()}));
    });
    await page.goto(wrapper,{waitUntil:"domcontentloaded"});
    await page.waitForSelector('[data-ready="true"]').catch(async err=>{
      console.error(errors, await page.locator("body").innerText().then(text=>text.slice(0, 180)));
      throw err;
    });
    assert.equal(requests,0);
    const chart=page.locator(mobile?".amc-day.is-mobile-active .amc-chart":".amc-detail .amc-chart");
    const act=el=>mobile?el.tap():el.click();
    const open=chart.locator(".amc-choose-targets");
    await open.evaluate(el=>el.scrollIntoView({block:"center"}));
    await act(open);
    const input=chart.locator("input");
    await act(input);
    const scroll=await page.evaluate(()=>scrollY);
    if(mobile) await page.setViewportSize({width,height:380});
    resume();
    await input.pressSequentially("Messier 104",{delay:65});
    const result=chart.locator('.amc-picker-options button[aria-label^="Add "]').first();
    await result.filter({hasText:/M104/}).waitFor();
    assert(await page.evaluate(()=>scrollY)>scroll-50,"Jumped while typing");
    assert.equal(requests,1);
    await act(result);
    assert.equal(await chart.getByText("Remove",{exact:true}).count(),1);
    await input.fill("NGC 7293");
    await act(result);
    assert.equal(await chart.getByText("Remove",{exact:true}).count(),2);
    if(mobile) await page.setViewportSize({width,height:845});
    await act(chart.getByText("Done"));
    await chart.locator(".amc-chart-key").waitFor();
    assert.match(await chart.innerText(),/M104/);
    await act(open);
    await act(chart.locator(".amc-picker-options button").first());
    await act(chart.getByText("Done"));
    assert.deepEqual(errors,[]);
    console.log("Inline",width,"cross-origin search, simulated keyboard, weather refresh, selection passed");
    await page.close();
  }
} finally {server.close();await browser.close()}
