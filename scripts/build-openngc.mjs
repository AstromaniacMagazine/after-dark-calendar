// Rebuild with Node 24. See data/OPENGNC.md for provenance and licensing.
import fs from "node:fs";
import assert from "node:assert/strict";
const revision = "d839b002484f4de9b3c3ead060df2bf12bc1e072";
const types = new Set("G GPair GTrpl GGroup OCl GCl Cl+N RfN EmN DrkN HII PN Neb SNR *Ass ** *".split(" "));
const rows = [];
const messier = new Set();
function sexagesimal(value) {
  const [degrees, minutes, seconds] = value.replace(/^[-+]/,"").split(":").map(Number);
  assert(minutes >= 0 && minutes < 60 && seconds >= 0 && seconds <= 60, value);
  return +((value.startsWith("-") ? -1 : 1) * (degrees + minutes/60 + seconds/3600)).toFixed(6);
}
for (const name of ["NGC","addendum"]) {
  const src = `https://raw.githubusercontent.com/mattiaverga/OpenNGC/${revision}/database_files/${name}.csv`;
  const csv = process.argv[2] ? fs.readFileSync(process.argv[2] + "/adc-" + name + ".csv","utf8")
    : await fetch(src).then(r => { assert(r.ok); return r.text(); });
  for (const line of csv.trim().split(/\r?\n/).slice(1)) {
    const fields = line.split(";");
    const [raw,type,a,d] = fields;
    if ((!types.has(type) && raw !== "NGC6994") || !a || !d) continue;
    const id = raw.replace(/^([A-Za-z]+)0*(\d)/,"$1 $2");
    const ra = sexagesimal(a), dec = sexagesimal(d);
    assert(ra >= 0 && ra < 24 && Math.abs(dec) <= 90, id);
    // NASA's Hubble catalogue uses NGC 5866 for the disputed M102.
    const m = raw === "NGC5866" ? 102 : Number(fields[23]);
    if (m) { assert(!messier.has(m), id); messier.add(m); }
    const names = raw === "NGC5866" ? "Spindle Galaxy" : fields[28].replaceAll('"',"").trim();
    const aliases = fields[27].split(",").map(x=>x.trim()).filter(x=>/^(C |Mel |Cr |Sh2-|B |LDN |LBN |UGC |Abell |PGC |ESO |VdB |Arp |HCG |PK |RCW |MCG |Mrk |PN G|VV |UGCA )/i.test(x))
      .map(x=>x.replace(/ 0+(\d)/," $1")).join(",");
    rows.push([id,ra,dec,m,type,names,aliases]);
  }
}
assert.equal(messier.size,110);
assert.equal(new Set(rows.map(row=>row[0])).size, rows.length);
assert(rows.length > 12000);
fs.writeFileSync(new URL("../data/openngc.json",import.meta.url), "[\n"+rows.map(row=>JSON.stringify(row)).join(",\n")+"\n]\n");
console.log(rows.length, "catalogue entries including all 110 Messier numbers");
