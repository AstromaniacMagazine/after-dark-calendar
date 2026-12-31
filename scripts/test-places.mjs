import assert from "node:assert/strict";
import {createRequire} from "node:module";
import path from "node:path";

const pw = createRequire(path.join(process.argv[2],"package.json"))("playwright");
const engine = process.argv[3] || "chrome";
const browser = ["chrome","msedge"].includes(engine)
  ? await pw.chromium.launch({channel:engine}) : await pw[engine].launch();
const base = process.argv[4] || "http://127.0.0.1:4186/";
const time = Array.from({length:192},(_,i)=>new Date(Date.UTC(2026,11,31,i)).toISOString().slice(0,16));
const all = value => time.map(()=>value);
const forecast = cloud => ({timezone:"Europe/London",hourly:{
  time,temperature_2m:all(9),relative_humidity_2m:all(55),dew_point_2m:all(1),
  precipitation_probability:all(0),wind_speed_10m:all(3),wind_gusts_10m:all(8),
  visibility:all(20000),cape:all(0),cloud_cover:all(cloud),weather_code:all(cloud ? 3 : 0)
}});
try {
  for (const width of [1440,390,320,768]) {
    const touch = width <= 768;
    const page = await browser.newPage({viewport:{width,height:900},hasTouch:touch,timezoneId:"Europe/London"});
    const errors = [];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(12000);
    await page.clock.setFixedTime(new Date("2026-12-31T12:00:00Z"));
    let unblock;
    const gate = new Promise(resolve=>{unblock=resolve;});
    let calls = 0;
    await page.route("**/api.open-meteo.com/v1/forecast?**",async route=>{
      const first = ++calls === 1;
      if (first) await gate;
      await route.fulfill({json:forecast(first ? 95 : 0)});
    });
    await page.goto(base,{waitUntil:"domcontentloaded"});
    const root = page.locator("#amc-after-dark-calendar[data-ready=true]");
    await root.waitFor();
    const click = async sel => touch ? root.locator(sel).tap() : root.locator(sel).click();
    const add = "[data-place-add]";
    const active = root.locator(".amc-place.current [data-place]");
    const night = root.locator(width <= 600 ? ".is-mobile-active .amc-night" : ".amc-detail .amc-night");
    const set = async coords => {
      await root.locator("#amc-location-input").fill(coords);
      await click("#amc-manual-location button[type=submit]");
    };
    assert.equal(await active.innerText(),"Location not set");
    await set("51.5, -0.12");
    assert.match(await active.innerText(),/51.5/);
    await click(add);
    assert.equal(await active.innerText(),"Location not set");
    await set("50.1, -1.2");
    await night.waitFor();
    unblock();
    await page.waitForTimeout(300);
    assert.match(await active.innerText(),/50.1/);
    assert.equal(await night.locator(".amc-reading b").nth(1).innerText(),"0%");
    assert.equal(await night.locator(".amc-reading b").first().innerText(),"Excellent");
    assert.equal(await root.locator("#amc-manual-location button[type=submit]").innerText(),"Change");
    for (let n=2;n<5;n++) {
      await click(add);
      await set((49+n)+".2, -2.3");
      try { await night.waitFor(); } catch (error) {
        console.error(width, n, calls, errors, await active.innerText(), await root.locator("#amc-location-input").inputValue(), await root.locator(".amc-location-prompt").textContent(), await root.locator(".amc-weather").allTextContents());
        throw error;
      }
    }
    assert(await root.locator(add).isDisabled());
    const geometry = await root.locator(".amc-place-strip").evaluate(strip => {
      const tabs = [...strip.children].map(el => el.getBoundingClientRect());
      return tabs.slice(1).map((tab,i) => tabs[i].right - tab.left);
    });
    assert(geometry.every(px => px >= 6 && px <= 12), "Tabs must overlap slightly");
    assert(await active.evaluate(el => {
      const {left,right} = el.getBoundingClientRect();
      const rail = el.closest(".amc-place-strip").getBoundingClientRect();
      return left >= rail.left - 1 && right <= rail.right + 1;
    }), "Active tab must scroll into view");
    await click('[data-place="1"]');
    await night.waitFor();
    assert.equal(calls,5,"Fresh forecast should be reused");
    await click('[data-place-close="1"]');
    assert.equal(await root.locator("[data-place]").count(),4);
    assert.match(await active.innerText(),/51.2/);
    await click(add);
    assert.equal(await active.innerText(),"Location not set");
    assert.equal(await night.count(),0);
    await click("#amc-theme-toggle");
    const slider = root.locator("#amc-tint");
    await slider.waitFor();
    assert.equal(await slider.inputValue(),"50");
    await slider.fill("86");
    await click("#amc-theme-toggle");
    assert.equal(await slider.inputValue(),"50");
    for (let i=0;i<3;i++) await click("#amc-theme-toggle");
    assert.equal(await slider.inputValue(),"86");
    if(width===390) await slider.waitFor({state:"hidden",timeout:5200});
    assert(await root.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    assert.deepEqual(errors,[]);
    console.log(engine,width,"tabs, delayed response, cache, closing and accents passed");
    await page.close();
  }
} finally { await browser.close(); }
