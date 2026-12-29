// HYG v4.1, David Nash / AstroNexus. CC BY-SA 4.0. See data/OPENGNC.md.
import fs from "node:fs";
import assert from "node:assert/strict";
const url = "https://raw.githubusercontent.com/astronexus/HYG-Database/c7f7f883fe678cc7680169a50ccd7dcc49b060ce/hyg/CURRENT/hygdata_v41.csv";
const text = process.argv[2] ? fs.readFileSync(process.argv[2],"utf8") : await fetch(url).then(r=>{ assert(r.ok); return r.text(); });
const named = [], stars = [];
for (const row of text.trim().split(/\r?\n/).slice(1)) {
  const [id,hip,hd,hr,,,name,ra,dec] = row.replaceAll('"',"").split(",");
  if (id === "0" || !(hip || hd || hr) || !ra || !dec) continue;
  assert(+ra>=0 && +ra<24 && Math.abs(+dec)<=90);
  const keys = [hip && "HIP "+hip,hd && "HD "+hd,hr && "HR "+hr].filter(Boolean);
  const record = [name || keys[0],+ra,+dec,0,"Star","",keys.join(",")];
  if (name) named.push(record);
  else stars.push(record);
}
console.log(named.length,stars.length);
for (const [file,rows] of [["named",named],["stars",stars]]) {
  fs.writeFileSync(new URL("../data/"+file+".json",import.meta.url),JSON.stringify(rows)+"\n");
}
