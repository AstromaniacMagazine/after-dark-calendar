import assert from "node:assert/strict";
import {createRequire} from "node:module";
import path from "node:path";
const pw = createRequire(path.join(process.argv[2],"package.json"))("playwright");
const browserName=process.argv[3]||"chrome";
const base=process.argv[4]||"http://127.0.0.1:4186/";
const browser=["chrome","msedge"].includes(browserName) ? await pw.chromium.launch({channel:browserName}) : await pw[browserName].launch();
const time=Array.from({length:192},(_,h)=>new Date(Date.UTC(2026,11,28,h)).toISOString().slice(0,16));
const v=n=>time.map(()=>n);
const forecast={timezone:"Europe/London",hourly:{time,cloud_cover:time.map((_,h)=>h%24*4),temperature_2m:v(10),relative_humidity_2m:v(67),dew_point_2m:v(4),precipitation_probability:v(1),wind_speed_10m:v(6),wind_gusts_10m:v(12),visibility:v(20000),cape:v(5),weather_code:v(2)}};
try {
  for(const width of [1440,390,320,768]){
    const mobile=width<=600;
    const ctx=await browser.newContext({viewport:{width,height:910},hasTouch:mobile,timezoneId:"Europe/London", reducedMotion:width===320?"reduce":"no-preference"});
    await ctx.addInitScript(()=>{
      localStorage.setItem("amc-remember-locations","yes");
      localStorage.setItem("amc-sky-calendar-location",JSON.stringify({name:"London",lat:51.5,lon:-.12,timeZone:"Europe/London",savedAt:"2026-12-28T18:30:00Z"}));
    });
    const page=await ctx.newPage(),errors=[],requests=[];
    await page.clock.setFixedTime(new Date("2026-12-28T18:35:00Z"));
    page.setDefaultTimeout(7000);
    page.on("pageerror",err=>{console.error(err.message);errors.push(err.message)});
    page.on("request",r=>requests.push(r.url()));
    await page.route("**/api.open-meteo.com/v1/forecast?**",r=>r.fulfill({json:forecast}));
    await page.route("**/*",r=>r.request().resourceType()==="image"&&!r.request().url().startsWith(base)?r.abort():r.fallback());
    const start=Date.now();
    await page.goto(base,{waitUntil:"domcontentloaded",timeout:30000});
    const active=page.locator(mobile?".amc-day.is-mobile-active":".amc-detail");
    const night=active.locator(".amc-night");
    const click=async node=>mobile?node.tap():node.click();
    const go=async(step,key)=>{
      await click(night.locator(`[data-step="${step}"]`));
      await active.locator(`[data-night="${key}"]`).waitFor();
      await page.waitForTimeout(380);
      const expanded=page.locator(mobile?".amc-day.is-mobile-active":'.amc-day[aria-expanded="true"]');
      assert.equal(Number(await expanded.getAttribute("data-day")),+key.slice(-2));
      assert.equal(await page.locator("#amc-after-dark-calendar").getAttribute("data-month"),key.slice(0,7));
    };
    await night.waitFor().catch(async error => { console.error(await active.innerText(),requests.filter(url=>url.includes("open-meteo")));throw error; });
    console.log(browserName,width,"ready incl. fixture",Date.now()-start);
    assert.equal(await night.getAttribute("data-night"),"2026-12-28");
    assert.equal(await night.locator("[data-period]").count(),4);
    assert.equal(await night.locator(".amc-cloud-plot circle").count(),16);
    assert(!requests.some(u=>u.includes("openngc.json")||u.includes("data/dso/")));
    assert(await night.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    if(width===1440){
      const sizes=await page.evaluate(()=>{
        const bottom=el=>el.getBoundingClientRect().bottom;
        return [Array.from(document.querySelectorAll(".amc-recommendations .amc-card-chart"),bottom),bottom(document.querySelector(".amc-recommendations .amc-target-facts")),bottom(document.querySelector(".amc-recommendations .amc-article-promo:last-child"))];
      });
      console.log("alignment",sizes);
      assert(Math.max(...sizes[0])-Math.min(...sizes[0])<1.1);
      assert(Math.abs(sizes[1]-sizes[2])<1.1);
    }
    for(let i=0;i<4;i++){
      const plot=night.locator(".amc-cloud-plot svg");
      const rect=await plot.boundingBox();
      await plot.click({position:{x:rect.width*(i+.5)/4,y:24}});
      assert.equal(await night.locator('[data-period][aria-pressed="true"]').getAttribute("data-period"),String(i));
      assert.equal(await night.locator('.amc-period-band').getAttribute("x"),String(i*80));
      const link = await night.evaluate((panel,i)=>{
        const day = document.querySelector('.amc-day[data-day="28"]');
        const colour = selector => getComputedStyle(day.querySelectorAll(selector)[i]).backgroundColor;
        const cloud = [...panel.querySelectorAll(".amc-cloud-plot circle")].slice(i*4,i*4+4)
          .reduce((total,node)=>total + 100 - Number(node.getAttribute("cy")),0)/4;
        const ratings = [getComputedStyle(panel.querySelector(".amc-period-band")).fill,
          getComputedStyle(panel.querySelector(".amc-reading")).backgroundColor,
          getComputedStyle(panel.querySelector("[aria-pressed=true][data-period]")).borderBottomColor,
          colour(".amc-day-observing i")];
        if(day.querySelector(".amc-expanded-observing-slots i")) ratings.push(colour(".amc-expanded-observing-slots i"));
        return {cloud,ratings,display:panel.querySelectorAll(".amc-reading b")[1].innerText};
      },i);
      assert.equal(new Set(link.ratings).size,1,JSON.stringify(link));
      assert.equal(link.display,Math.round(link.cloud)+"%");
    }
    await click(night.locator('[data-period="0"]'));
    const refresh=page.waitForResponse(r=>r.url().includes('api.open-meteo.com/v1/forecast'));
    await click(night.locator("[data-refresh]"));
    await refresh;
    await page.waitForTimeout(300);
    const cloud=night.locator(".amc-reading").nth(1).locator("b");
    assert.equal(await cloud.innerText(),"70%");
    await click(night.locator('[data-period="2"]'));
    assert.equal(await cloud.innerText(),"6%");
    assert.equal(await night.locator(".amc-period-band").getAttribute("x"),"160");
    await click(night.locator(".amc-units"));
    assert.match(await night.innerText(),/50°F/);
    await click(night.locator('[data-step="-1"]'));
    assert.match(await night.locator('[role=status]').innerText(),/7 days/);
    for(const key of ["2026-12-29","2026-12-30","2026-12-31","2027-01-01","2027-01-02","2027-01-03"]) await go(1,key);
    await click(night.locator('[data-step="1"]'));
    assert.match(await night.locator('[role=status]').innerText(),/7 days/);
    for(const key of ["2027-01-02","2027-01-01","2026-12-31","2026-12-30","2026-12-29","2026-12-28"]) await go(-1,key);
    assert.match(await night.innerText(),/50°F/);
    const edit=active.locator(".amc-my-events");
    const dialog=page.locator(".amc-event-editor");
    await click(edit);
    await dialog.locator("[name=eventTitle]").fill("PrivateTest <img src=bad>");
    await dialog.locator("textarea").fill("Sample reminder");
    await click(dialog.locator("[type=submit]"));
    await dialog.waitFor({state:"hidden"});
    await page.reload({waitUntil:"domcontentloaded"});
    await night.waitFor();
    assert((await active.innerText()).includes("PrivateTest <img src=bad>"));
    assert(!requests.some(u=>u.includes("PrivateTest")||u.endsWith("/bad")));
    await click(edit);
    await click(dialog.locator("[data-edit]"));
    await dialog.locator("[name=eventTitle]").fill("Changed title");
    await click(dialog.locator("[type=submit]"));
    await click(edit);
    assert.match(await dialog.innerText(),/Changed title/i);
    await click(dialog.locator("[data-edit]"));
    await click(dialog.locator("[data-delete]"));
    await click(dialog.locator("[data-delete]"));
    assert.equal(await page.evaluate(()=>localStorage.getItem("amc-my-events-v1")),null);
    await click(active.locator(".amc-choose-targets"));
    const picker=page.locator(".amc-target-picker"),search=picker.locator("input");
    const boxes=await picker.locator(".amc-picker-top > *").evaluateAll(els=>els.map(el=>el.getBoundingClientRect().toJSON()));
    assert(boxes[1].left-boxes[0].right>=6&&Math.abs(boxes[0].height-boxes[1].height)<1);
    for (const [q,text] of [["Sharpless 2-190","Heart Nebula"],["PGC 143","PGC 143"],["Palomar 1","Pal 1"],["5.588, -5.39","J2000"],["Jupiter","Jupiter"]]){
      await search.fill(q);
      await picker.locator("[data-pick]").filter({hasText:text}).first().waitFor();
    }
    assert.deepEqual(errors,[]);
    await ctx.close();
    console.log(width,"passed");
  }
} finally {await browser.close()}
