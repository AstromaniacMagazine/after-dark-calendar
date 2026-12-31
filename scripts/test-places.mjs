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
    await page.clock.setFixedTime(new Date("2026-12-31T08:00:00Z"));
    let unblock;
    const gate = new Promise(resolve=>{unblock=resolve;});
    let calls = 0;
    await page.route("**/api.open-meteo.com/v1/forecast?**",async route=>{
      const first = ++calls === 1;
      if (first) await gate;
      const data = forecast(first ? 95 : 0);
      if (new URL(route.request().url()).searchParams.get("latitude").startsWith("-33.")) data.timezone = "Australia/Sydney";
      await route.fulfill({json:data});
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
    const content = width <= 600 ? ".is-mobile-active " : ".amc-detail ";
    const rec = width <= 600 ? ".is-mobile-active " : ".amc-recommendations ";
    const targets = root.locator(rec + ".amc-target-name");
    const articles = root.locator(rec + ".amc-article-promo");
    const chooser = content + ".amc-choose-targets";
    await click(chooser);
    assert.match(await root.locator(".amc-location-hint").textContent(),/Set your location first/);
    assert.equal(await root.locator(".amc-target-picker").count(),0);
    await set("51.5, -0.12");
    assert.match(await active.innerText(),/51.5/);
    const london = await targets.allTextContents();
    const londonReading = await articles.allTextContents();
    const first = root.locator(rec + ".amc-card-chart:enabled").first();
    await first.click();
    assert.match(await root.locator(chooser).innerText(),/1\/2/);
    const edit = content + ".amc-my-events";
    const dialog = root.locator(".amc-event-editor");
    for (const name of ["London only","Everywhere"]) {
      await click(edit);
      await dialog.locator("[name=eventTitle]").fill(name);
      await dialog.locator("[name=allPlaces]").setChecked(name==="Everywhere");
      await dialog.locator("[type=submit]").click();
    }
    await click(add);
    assert.equal(await active.innerText(),"Location not set");
    assert.equal(await root.locator(chooser).innerText(),"Targets");
    await set("-33.87, 151.21");
    await night.waitFor();
    unblock();
    await page.waitForTimeout(300);
    assert.match(await active.innerText(),/33.87/);
    assert.notDeepEqual(await targets.allTextContents(),london);
    assert.notDeepEqual(await articles.allTextContents(),londonReading);
    await click(edit);
    assert.deepEqual(await dialog.locator(".amc-edit-row > span").allTextContents(),["Everywhere"]);
    await dialog.locator("[data-cancel]").click();
    await first.click();
    await click('[data-place="0"]');
    await night.waitFor();
    assert.equal(await first.innerText(),"Remove");
    await click(edit);
    assert.deepEqual(await dialog.locator(".amc-edit-row > span").allTextContents(),["London only","Everywhere"]);
    await dialog.locator("[data-edit]").first().click();
    assert.equal(await dialog.locator("[name=allPlaces]").isChecked(),false);
    await dialog.locator("[data-cancel]").click();
    await first.click();
    await click('[data-place="1"]');
    assert.equal(await first.innerText(),"Remove");
    assert.equal(await active.locator("svg").count(),1);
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
    assert.equal(calls,6,"Fresh forecast should be reused after the cancelled London request");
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
    await page.waitForTimeout(330);
    const range = await root.locator(".amc-accent").boundingBox(), toggle = await root.locator("[data-tint-toggle]").boundingBox();
    assert(range.x >= 0 && range.x + range.width <= toggle.x + 1 && Math.abs(range.y-toggle.y)<8,JSON.stringify({range,toggle}));
    if (width === 390) {
      const icons = new Set();
      for (let i=0;i<4;i++) {
        icons.add(await root.locator("#amc-theme-toggle").innerHTML());
        const sample = async value => {
          await slider.fill(value);
          return root.evaluate(el=>{
            const style = getComputedStyle(el);
            void style.backgroundImage;
            el.getAnimations().filter(a=>a.transitionProperty==="--tint-position").forEach(a=>a.finish());
            return style.backgroundImage;
          });
        };
        assert.notEqual(await sample("0"),await sample("100"));
        await slider.fill("50");
        await click("#amc-theme-toggle");
      }
      assert.equal(icons.size,4);
    }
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
