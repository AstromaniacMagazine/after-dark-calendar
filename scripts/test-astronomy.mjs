import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
const fixture=JSON.parse(read('./fixtures/astronomy-reference.json'));
const root={querySelector:()=>null,dataset:{}};
const sandbox={console,Date,Intl,URL,URLSearchParams,document:{getElementById:()=>root},matchMedia:()=>({matches:false})};
sandbox.window=sandbox;
vm.createContext(sandbox);
vm.runInContext(read('../assets/astronomy.browser.js'),sandbox);
vm.runInContext(read('../assets/after-dark-calendar.js').replace('  boot();','  window.testApi={state,calculateDailySky,horizon,zonedDate,riseSetOnLocalDay,formatTime,chartCatalogue,targetSegments,visibleSegments,holidayClass,moonAltitudeSvg,chartSeries};'),sandbox);
const {state,calculateDailySky,horizon,zonedDate,riseSetOnLocalDay,formatTime}=sandbox.testApi;
const A=sandbox.Astronomy;
const results=[];
for(const item of fixture.riseSet){
 const d=item.reference;
 Object.assign(state,{lat:item.lat,lon:item.lon,timeZone:item.timeZone,month:{year:d.year,monthIndex:d.month-1}});
 const sky=calculateDailySky(d.day);
 assert.equal(sky.positionTime,'21:00');
 for(const [events,body] of [[d.sundata,'Sun'],[d.moondata,'Moon']])for(const event of events.filter(e=>['Rise','Set'].includes(e.phen))){
  const [h,m]=event.time.split(':').map(Number);
  const epoch=Date.UTC(d.year,d.month-1,d.day,h,m)-d.tz*3600000;
  const expected=formatTime(new Date(epoch));
  const key=`${body.toLowerCase()}${event.phen.toLowerCase()}Label`;
  const actual=sky[key];
  const mins=t=>Number(t.split(':')[0])*60+Number(t.split(':')[1]);
  assert(Number.isFinite(mins(actual)),`${item.label} ${key}: ${actual}`);
  const delta=Math.min(Math.abs(mins(actual)-mins(expected)),1440-Math.abs(mins(actual)-mins(expected)));
  assert(delta<=1,`${item.label} ${key}: ${actual} vs USNO ${expected}`);
  results.push({location:item.label,event:key,actual,USNO:expected,minutesDifference:delta});
 }
}
const p=fixture.moonPosition;
const moon=horizon(A.Body.Moon,new Date(p.time),new A.Observer(p.lat,p.lon,0));
assert(Math.abs(moon.altitude-p.altitude)<.05,`Altitude vs JPL: ${moon.altitude} / ${p.altitude}`);
assert(Math.abs(moon.azimuth-p.azimuth)<.05,`Azimuth vs JPL: ${moon.azimuth} / ${p.azimuth}`);
state.timeZone='Europe/London';
const springStart=zonedDate(2027,2,28),springEnd=zonedDate(2027,2,29);
const autumnStart=zonedDate(2027,9,31),autumnEnd=zonedDate(2027,10,1);
assert.equal((springEnd-springStart)/3600000,23);
assert.equal((autumnEnd-autumnStart)/3600000,25);
// A polar summer day must never display a following date's sunrise.
const polar=new A.Observer(78.2232,15.6469,0);
assert.equal(riseSetOnLocalDay(A.Body.Sun,polar,1,new Date('2027-06-21T00:00Z'),new Date('2027-06-22T00:00Z')),null);
console.log(JSON.stringify({riseSet:results,JPL:{altitude:moon.altitude,azimuth:moon.azimuth},DST:[23,25],polarDay:true},null,2));

// Project every fixed target through a second calculation using spherical astronomy.
// Meeus precession from J2000 followed by GMST, without refraction or nutation.
function geometricAltitude(target, date, lat, lon) {
  const rad = Math.PI / 180;
  const days = (date.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
  const T = days / 36525;
  const zeta = (2306.2181 + .30188*T + .017998*T*T)*T*rad/3600;
  const z = (2306.2181 + 1.09468*T + .018203*T*T)*T*rad/3600;
  const theta = (2004.3109 - .42665*T - .041833*T*T)*T*rad/3600;
  const r = target.ra*15*rad + zeta, d = target.dec*rad;
  const { sin, cos, asin, atan2 } = Math;
  const ra = atan2(cos(d)*sin(r), cos(theta)*cos(d)*cos(r)-sin(theta)*sin(d)) + z;
  const dec = asin(sin(theta)*cos(d)*cos(r)+cos(theta)*sin(d));
  const ha = (280.46061837 + 360.98564736629*days + .000387933*T*T + lon)*rad - ra;
  return asin(sin(lat*rad)*sin(dec) + cos(lat*rad)*cos(dec)*cos(ha))/rad;
}

const {chartCatalogue, targetSegments, visibleSegments, holidayClass, moonAltitudeSvg, chartSeries} = sandbox.testApi;
assert.equal(chartCatalogue.length, 46);
assert.equal(new Set(chartCatalogue.map(t => t.name)).size, 46);
const segments = visibleSegments([{hour:0,altitude:-2},{hour:1,altitude:2},{hour:2,altitude:-2}]);
assert.equal(segments[0][0].hour, .5);
assert.equal(segments[0].at(-1).hour, 1.5);
let checked = 0;
for (const [lat,lon,timeZone,monthIndex,day,hours] of [
  [51.51,-0.13,"Europe/London",2,27,15],
  [51.51,-0.13,"Europe/London",9,30,17],
  [-33.87,151.21,"Australia/Sydney",11,25,16],
  [27.72,85.32,"Asia/Kathmandu",0,1,16],
  [69.65,18.96,"Europe/Oslo",5,21,16]
]) {
  Object.assign(state,{lat,lon,timeZone,month:{year:2027,monthIndex}});
  const {timeline} = calculateDailySky(day);
  const span = timeline.endMs - timeline.startMs;
  assert.equal(span/3600000, hours);
  assert.equal(formatTime(new Date(timeline.startMs)), "16:00");
  assert.equal(formatTime(new Date(timeline.endMs)), "08:00");
  const svg = moonAltitudeSvg(timeline, true, chartSeries(timeline));
  assert(svg.includes(">08</text>") && svg.includes(">90°</text>") && !svg.includes("NaN"));
  for (const target of chartCatalogue) {
    const tracks = targetSegments(timeline, target);
    assert.equal(tracks, targetSegments(timeline, target));
    const samples = tracks.flat();
    for (let step=0;step<=64;step++) {
      const date = new Date(timeline.startMs + step/64*span);
      if (target.body) {
        assert(samples.every(p => Number.isFinite(p.altitude) && p.altitude >= 0 && p.altitude <= 90));
        break;
      }
      const geo = geometricAltitude(target,date,lat,lon);
      const point = samples.find(p => p.hour === step/4);
      if (geo < -1) assert(!point);
      if (geo > 10) {
        assert(point && Math.abs(point.altitude - geo)<.12, target.name+" at "+date.toISOString());
        checked++;
      }
    }
  }
}
assert(checked>3500);
for (const monthId of ["2026-11","2026-12","2027-01","2027-12"]) {
  state.monthId = monthId;
  for(let day=1; day<=31; day++) {
    const expected = day===25 && monthId.endsWith("-12") ? " amc-christmas" :
      day===1 && monthId==="2027-01" ? " amc-new-year" : "";
    assert.equal(holidayClass(day),expected);
  }
}
console.log("Independent target altitude comparisons above 10 degrees:",checked);
