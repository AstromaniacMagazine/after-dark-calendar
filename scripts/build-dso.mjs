// AstroNexus DSO data, adapted under CC BY-SA 2.5. See data/OPENGNC.md.
import fs from "node:fs";
import assert from "node:assert/strict";
const rev = "c7f7f883fe678cc7680169a50ccd7dcc49b060ce";
const source = "https://raw.githubusercontent.com/astronexus/HYG-Database/" + rev + "/misc/dso.csv";
const csv = process.argv[2] ? fs.readFileSync(process.argv[2], "utf8")
  : await fetch(source).then(r => { assert(r.ok); return r.text(); });
const out = new URL("../data/dso/", import.meta.url);
fs.mkdirSync(out, {recursive:true});
const buckets = new Map();
const seen = new Set();
const normalise = text => text.toLowerCase().replace(/[^a-z0-9]/g,"").replace(/^([a-z]+)0+(?=\d)/,"$1");
for (const [id,,,,,,aliases] of JSON.parse(fs.readFileSync(new URL("../data/openngc.json",import.meta.url)))) {
  for (const text of [id,...aliases.split(",")]) seen.add(normalise(text));
}
for (const line of csv.trim().split(/\r?\n/).slice(1)) {
  const fields = line.split(",");
  if (fields.length !== 20) continue;
  const [ra,dec,type,,,name,,,,,,,,id,cat,id2,cat2,dup] = fields;
  if (!id || !cat || dup || !ra || !dec || !(+ra >= 0 && +ra < 24 && Math.abs(+dec) <= 90)) continue;
  if (!/^(PGC|UGC|ESO|Col|PK|Pal|Ter|C)$/.test(cat)) continue;
  const key = cat + " " + id.replace(/^0+(?=\d)/,"");
  if (seen.has(normalise(key))) continue;
  seen.add(normalise(key));
  const alias = cat2 && id2 ? cat2 + " " + id2 : "";
  // Split the large galaxy list by its first two significant digits.
  const add = (bucket,row) => {
    if (!buckets.has(bucket)) buckets.set(bucket,[]);
    buckets.get(bucket).push(row);
  };
  const row = [key,+ra,+dec,0,type,name,alias];
  if (cat !== "PGC") add("other",row);
  const pgc = [key,alias].find(code => code.startsWith("PGC "));
  if (pgc) add("pgc-" + String(Number(pgc.slice(4))).slice(0,2),row);
}
assert(seen.size > 200000);
for (const [bucket,rows] of buckets) {
  rows.sort((a,b) => a[0].localeCompare(b[0],"en",{numeric:true}));
  fs.writeFileSync(new URL(bucket + ".json",out),JSON.stringify(rows)+"\n");
}
console.log(seen.size, "indexed identifiers including OpenNGC",buckets.size,"files",buckets.get("other").length,"additional non-PGC objects");
