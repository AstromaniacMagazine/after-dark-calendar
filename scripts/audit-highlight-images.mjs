import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const context = vm.createContext({ Date, Math, URL, window: null });
context.window = context;
const run = file => vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
run("assets/astronomy.browser.js");
run("data/common.js");
run("data/month-manifest.js");
for (const entry of context.AMC_MONTH_MANIFEST) run(entry.path);

const images = new Map();
for (const [month, data] of Object.entries(context.AMC_MONTH_DATA)) {
  for (const item of data.monthIntel || data.highlights || []) {
    if (!item.image || item.image.startsWith("data:") || /\/moon\.\d+\.jpg/.test(item.image)) continue;
    if (item.image.startsWith("assets/")) {
      if (!fs.existsSync(path.join(root, item.image))) throw new Error(`Missing local highlight image: ${item.image}`);
      continue;
    }
    const labels = images.get(item.image) || [];
    labels.push(`${month}: ${item.title}`);
    images.set(item.image, labels);
  }
}

const failures = [];
const entries = [...images];
for (let start = 0; start < entries.length; start += 6) {
  await Promise.all(entries.slice(start, start + 6).map(async ([url, labels]) => {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000), headers: { "User-Agent": "Mozilla/5.0" } });
      const type = response.headers.get("content-type") || "";
      await response.body?.cancel();
      if (!response.ok || !type.startsWith("image/")) failures.push(`${response.status} ${type} ${labels.join("; ")} ${url}`);
    } catch (error) {
      failures.push(`${error.message} ${labels.join("; ")} ${url}`);
    }
  }));
}
console.log(`Checked ${entries.length} unique highlight image URLs across ${Object.keys(context.AMC_MONTH_DATA).length} months.`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
}
