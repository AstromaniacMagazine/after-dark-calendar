import fs from 'node:fs';
import assert from 'node:assert/strict';
const base = new URL('../data/',import.meta.url);
const groups = fs.readdirSync(new URL('dso/',base));
const unique = new Set();
const messier = new Set();
for (const path of ['openngc.json', ...groups.map(file => 'dso/' + file)]) {
  const rows = JSON.parse(fs.readFileSync(new URL(path,base),'utf8'));
  for (const [id,ra,dec,m,type,name,alias] of rows) {
    assert(id && Number.isFinite(ra) && ra >= 0 && ra < 24, id);
    assert(Number.isFinite(dec) && Math.abs(dec) <= 90, id);
    if (m) messier.add(m);
    if (path.includes('pgc-')) {
      const code = [id,alias].find(key => key.startsWith('PGC '));
      assert.equal(path, 'dso/pgc-' + String(Number(code.slice(4))).slice(0,2) + '.json');
    }
    unique.add(id);
  }
}
assert.equal(messier.size,110);
assert(unique.size > 200000);
console.log(unique.size, 'unique catalogue designations, all 110 Messier numbers and',groups.length,'groups checked');

let count=0;
for (const path of ["stars.json","named.json"]) {
  const stars=JSON.parse(fs.readFileSync(new URL(path,base),"utf8"));
  for (const [name,ra,dec,,, ,keys] of stars) {
    assert(name && ra>=0 && ra<24 && Math.abs(dec)<=90);
    assert(/^(HIP|HR|HD) /.test(keys));
    count++;
  }
}
assert.equal(count,118014);
console.log(count,"HYG star records checked");
