import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";

function argument(name, fallback) {
  const i = process.argv.indexOf("--" + name);
  return i < 0 ? fallback : process.argv[i + 1];
}
const modules = argument("modules", process.env.AMC_NODE_MODULES);
const engine = argument("engine", "chrome");
const url = argument("url", "http://127.0.0.1:4186/");
const output = argument("output", "");
const pw = createRequire(path.join(modules, "package.json"))("playwright");
const browser = ["chrome", "msedge"].includes(engine)
  ? await pw.chromium.launch({ channel: engine })
  : await pw[engine].launch();
const errors = [];
try {
  for (const width of [1440, 768, 390, 320]) {
    const touch = width <= 768;
    const page = await browser.newPage({ viewport: { width, height: width === 320 ? 568 : 940 }, hasTouch: touch });
    page.setDefaultTimeout(9000);
    page.on("pageerror", e => errors.push(e.message));
    await page.route("**/api.open-meteo.com/**", r => r.abort());
    await page.addInitScript(() => {
      localStorage.setItem("amc-remember-locations", "yes");
      localStorage.setItem("amc-sky-calendar-location", JSON.stringify({
        name: "London", lat: 51.50853, lon: -0.12574, timeZone: "Europe/London", savedAt: new Date().toISOString()
      }));
    });
    const start = Date.now();
    await page.goto(url + "?snapshot=1&month=2026-12", { waitUntil: "domcontentloaded" });
    const root = page.locator("#amc-after-dark-calendar");
    await page.waitForSelector('[data-ready="true"]');
    const ready = Date.now() - start;
    const chart = page.locator(width <= 600 ? ".amc-day.is-mobile-active .amc-chart" : ".amc-detail .amc-chart");
    const button = chart.locator(".amc-choose-targets");
    const options = page.locator(".amc-picker-options");
    const picker = page.locator(".amc-target-picker");
    const search = picker.locator("input[type=search]");
    const choose = async element => touch ? element.tap() : element.click();
    const select = async name => choose(options.locator("button").filter({ hasText: name }).first());
    await chart.locator("svg").waitFor();
    assert.equal(await root.getAttribute("data-version"), "1.3.3");
    assert.equal(await page.locator(".amc-christmas").getAttribute("data-day"), "25");
    assert.equal(await page.locator(".amc-new-year").count(), 0);
    assert.equal(await chart.locator("h3").innerText().then(s => s.toLowerCase()), "moon & target altitude");
    await choose(button);
    const cards = page.locator(width <= 600 ? ".amc-day.is-mobile-active .amc-target-card" : "#amc-recommendations .amc-target-card");
    const names = await cards.locator(".amc-target-name").allTextContents();
    assert.equal(names.length, 4);
    assert.deepEqual(await options.locator("button span").allTextContents(), names);
    const menuBox = await picker.boundingBox(), chartBox = await chart.boundingBox();
    assert(Math.abs(menuBox.x-chartBox.x)<1 && Math.abs(menuBox.width-chartBox.width)<1, JSON.stringify({menuBox,chartBox}));
    await choose(search);
    if (width <= 600) await page.setViewportSize({width,height:365});
    await search.fill("NGC 5866");
    await options.getByText(/Spindle Galaxy.*M102/).waitFor();
    await search.fill("Messier 42");
    await options.getByText("Orion Nebula (M42)", {exact:true}).waitFor();
    await search.fill("M 42");
    await select("Orion Nebula");
    if (width <= 600) await page.setViewportSize({width,height:width===320?568:940});
    await choose(picker.getByText("Done"));
    await choose(button);
    assert.match(await options.locator("button").first().textContent(), /Orion.*Remove/);
    await search.fill("andromeda galaxy");
    await select("Andromeda Galaxy");
    assert.equal(await options.getByText("Remove",{exact:true}).count(), 2);
    assert.equal(await cards.locator("button:not(:disabled):not([aria-label^='Remove'])").count(),0);
    await page.keyboard.press("Escape");
    assert.equal(await picker.count(), 0);
    const tracks = () => chart.locator("[data-track]").evaluateAll(nodes => Object.fromEntries(nodes.map(node => [node.dataset.track, node.getAttribute("stroke")])));
    const lines = await tracks();
    assert.equal(lines["Orion Nebula (M42)"], "#f68b21");
    assert.equal(lines["Andromeda Galaxy (M31)"], "#dc143c");
    if (lines.Moon) assert.equal(lines.Moon, "#13b8ad");
    assert.equal(await chart.locator('path[d*="NaN"]').count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    if (output && width !== 768) await chart.screenshot({path: path.join(output, engine + width + ".png")});
    const remove = chart.locator("[data-remove-track]");
    assert.equal(await remove.count(), 2);
    if (touch) await choose(remove.first());
    else {
      await remove.first().press("Enter");
      assert.equal(await remove.first().evaluate(el => document.activeElement === el), true);
    }
    assert.equal(await remove.count(), 1);
    assert.equal((await tracks())["Andromeda Galaxy (M31)"], "#f68b21");
    await choose(button);
    await search.fill("omega centauri");
    await select("Omega Centauri");
    await choose(picker.getByText("Done"));
    assert.equal((await tracks())["Andromeda Galaxy (M31)"], "#f68b21");
    assert.match(await chart.locator(".amc-chart-key").textContent(), /Omega Centauri.*below horizon/);
    const next = page.locator("[data-month-next]:visible").first();
    const change = Date.now();
    await choose(next);
    await page.waitForSelector('[data-month="2027-01"]');
    const monthMs = Date.now() - change;
    assert.equal(await page.locator(".amc-new-year").getAttribute("data-day"), "1");
    assert.equal(await page.locator(".amc-christmas").count(), 0);
    await choose(button);
    assert.equal(await options.getByText("Remove",{exact:true}).count(), 2);
    await select("Andromeda Galaxy");
    await select("Omega Centauri");
    await choose(picker.getByText("Done"));
    assert.equal(await chart.locator('[data-track]:not([data-track="Moon"])').count(), 0);
    const add = cards.locator("button:enabled").first();
    await choose(add);
    assert.equal(await cards.locator("button[aria-label^=Remove]").count(), 1);
    await choose(remove.first());
    assert.equal(await remove.count(),0);
    assert.equal(await cards.locator("button[aria-label^=Remove]").count(),0);
    await choose(next);
    await page.waitForSelector('[data-month="2027-02"]');
    if (width > 1320) {
      const gap=await page.evaluate(()=>document.querySelector("#amc-recommendations").getBoundingClientRect().top-document.querySelector(".amc-calendar-wrap").getBoundingClientRect().bottom);
      assert(gap>=0 && gap<24, "Short-month gap "+gap);
    }
    console.log({engine, width, ready, monthMs});
    await page.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
