// Chapter 12, page by page (after the AP Physics C E&M organizer, Unit 4). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pF = c => f(c * 1e12, 1);
const BLUE = COLOR.blue, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, under = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const area = (R, pts) => `<path d="M${CH.sx(pts[0][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}${pts.map(([x, y]) => `L${CH.sx(x, R.x0, R.x1).toFixed(1)},${CH.sy(y, R.y0, R.y1).toFixed(1)}`).join('')}L${CH.sx(pts[pts.length - 1][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}Z" style="fill:${COLOR.blueLo};stroke:none"/>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  charge: { x0: 0, x1: 100, y0: 0, y1: 800 },
  gap: { x0: 0, x1: 10, y0: 0, y1: 20 },
  sph: { x0: 0, x1: 25, y0: 0, y1: 2500 },
  cyl: { x0: 0, x1: 10, y0: 0, y1: 5000 },
  fill: { x0: 0, x1: 800, y0: 0, y1: 120 },
  slab: { x0: 0, x1: 1, y0: 0, y1: 2500 },
  energy: { x0: 0, x1: 1, y0: 0, y1: 3.5 },
  probe: { x0: -28, x1: 28, y0: 0, y1: 3500 },
};
const RS = R.sph, RC = R.cyl;
const sphCurve = samples(120, 0, 25, r => M.sphE(r / 100)), cylCurve = samples(200, 0, 10, r => M.cylE(r / 100));
const S = M.SER, PA = M.PAR, u = x => (x * 1e6).toFixed(0);

// a bar chart of the charge on each capacitor, series against parallel
const qBars = (() => {
  const bars = [['C₁', S.Q1, 0], ['C₂', S.Q2, 1], ['C₁', PA.Q1, 3], ['C₂', PA.Q2, 4]], base = 140, top = 24, max = 40e-6, bw = 46, x0 = 70;
  return `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="प्रत्येक संधारित्र पर आवेश, श्रेणी और समांतर">
    <line class="zero" x1="${x0 - 20}" x2="${x0 + 5.6 * (bw + 16)}" y1="${base}" y2="${base}"/>
    ${bars.map(([n, q, i]) => { const h = (base - top) * q / max, x = x0 + i * (bw + 16); return `<rect class="bar" x="${x}" y="${base - h}" width="${bw}" height="${h}"/><text class="ax" x="${x + bw / 2}" y="${base - h - 6}" text-anchor="middle">${u(q)} µC</text><text class="lab" x="${x + bw / 2}" y="${base + 16}" text-anchor="middle">${n}</text>`; }).join('')}
    <text class="ax" x="${x0 + (bw + 16) - 8}" y="${base + 32}" text-anchor="middle">श्रेणी: समान Q</text>
    <text class="ax" x="${x0 + 3.5 * (bw + 16) + bw / 2}" y="${base + 32}" text-anchor="middle">समांतर: Q जुड़ता है</text>
  </svg>`;
})();

const dielTable = `<table class="data">${[0, 2, 4, 6].map(i => `<tr><td>${M.DIELECTRICS[i][0]}</td><td>${M.DIELECTRICS[i][1]}</td><td>${M.DIELECTRICS[i + 1][0]}</td><td>${M.DIELECTRICS[i + 1][1]}</td></tr>`).join('')}</table>`;
const full = { iso: M.slab(1, false), con: M.slab(1, true) };

const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 12", title: "संधारित्र", sub: "अलग-अलग रखा गया आवेश",
    body: `
      <p class="lede"><b>संधारित्र</b> अलग-अलग रखे गए दो चालक होते हैं। बैटरी एक से दूसरे तक आवेश ले जाती है, जिससे +<i>Q</i> और −<i>Q</i> बच जाते हैं और उनके बीच एक क्षेत्र बनता है।</p>
      <p>वोल्टता दोगुनी करें तो आवेश भी दोगुना हो जाता है। उनका अनुपात, यानी <b>धारिता</b>, वही रहता है:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\Delta V}`)}</div>
      <p>यह फैरड (1 F = 1 C/V) में मापी जाती है और कभी ऋणात्मक नहीं होती। यह केवल <b>ज्यामिति</b> और अंतराल में मौजूद पदार्थ पर निर्भर करती है। ये प्लेटें 20 cm वर्गाकार हैं और 5 cm की दूरी पर हैं: <i>C</i> = ${pF(M.C0)} pF।</p>
      <div class="charts">${chart({ ...R.charge, xlabel: "ΔV (V)", ylabel: "Q (pC)", cursors: [['charge']], label: "आवेश बनाम वोल्टता: ढाल C वाली एक सरल रेखा",
        series: [{ pts: [[0, 0], [100, M.Q0 * 1e12]], tag: [58, M.C0 * 58e12 - 190, `ढाल = C = ${pF(M.C0)} pF`] }] })}</div>
      <p class="hintline">हर ± जोड़ी के लिए एक क्षेत्र रेखा। प्लेटों पर क्लिक कीजिए। पैमाने के अनुसार बनाया गया।</p>`,
    cam: { target: [ST.plates, 1.4, 0], az: 24, el: 16, dist: 10.5 }, lit: 'plates', scene: 'plates', look: {},
    fig: "बैटरी को घटाना-बढ़ाना",
  },
  {
    kicker: '12.1', title: "समांतर प्लेटें", sub: "गाउस का नियम, फिर ΔV, फिर C",
    body: `
      <p class="lede">हर बार तीन चरण: गाउस के नियम से <i>E</i>, समाकलन से Δ<i>V</i>, ${tex.inline(String.raw`C = Q/\Delta V`)}।</p>
      ${steps([
        [`${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}`, 'pillbox'],
        [`${tex.inline(String.raw`E = \sigma/\varepsilon_0 = Q/\varepsilon_0 A`)}`, 'uniform'],
        [`${tex.inline(String.raw`\Delta V = -\int_d^0 E\,ds = Ed`)}`, "E स्थिर"],
        [`${tex.inline(String.raw`C = Q/\Delta V = \boldsymbol{\varepsilon_0 A/d}`)}`, "Q कट जाता है"],
      ])}
      <p>अंतराल बदलते समय <i>Q</i> स्थिर रहता है: <i>E</i> ${f(M.E0, 0)} V/m ही रहता है, Δ<i>V</i> = <i>Ed</i> बढ़ता है, <i>C</i> ${tex.inline(String.raw`1/d`)} के अनुसार घटता है।</p>
      <div class="charts">${chart({ ...R.gap, xlabel: "अंतराल d (cm)", ylabel: "C (pF)", cursors: [['gap']], label: "अंतराल के साथ धारिता",
        series: [{ pts: samples(80, 1.8, 10, d => M.cPlate(M.PLATE.A, d / 100) * 1e12) }] })}</div>
      <p class="hintline">पिलबॉक्स पर क्लिक करके उसे बाहर खींचिए।</p>`,
    cam: { target: [ST.pillbox, 1.45, 0], az: 24, el: 15, dist: 11 }, lit: 'pillbox', scene: 'gap', look: {},
    fig: "आवेश वही, अंतराल बदलता हुआ",
  },
  {
    kicker: '12.2', title: "दो गोले", sub: "कोश के अंदर एक गेंद",
    body: `
      <p class="lede">एक गेंद (<i>a</i> = ${M.SPH.a * 100} cm, +<i>Q</i>) एक कोश (<i>b</i> = ${M.SPH.b * 100} cm, −<i>Q</i>) के अंदर, आधी कटी हुई।</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 4\pi r^2 = Q/\varepsilon_0`)}`, `Gauss, ${tex.inline(String.raw`a < r < b`)}`],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/4\pi\varepsilon_0 r^2`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= Q(b - a)/4\pi\varepsilon_0 ab`)}`, ''],
        [`${tex.inline(String.raw`C = \boldsymbol{4\pi\varepsilon_0 ab/(b - a)}`)}`, `${pF(M.SPH.C)} pF`],
      ])}
      <p>जब <i>b</i> → ∞, तो <i>C</i> → 4πε<sub>0</sub><i>a</i>, यानी एक अकेला गोला। छायांकित: Δ<i>V</i> = ${M.V0} V।</p>
      <div class="charts">${chart({ ...RS, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['sph']], label: "त्रिज्या के साथ क्षेत्र, अंतराल के बाहर शून्य", under: area(RS, sphCurve.filter(([r]) => r >= 10 && r <= 20)), series: [{ pts: sphCurve }] })}</div>
      <p class="hintline">कोश खोलने के लिए क्लिक कीजिए। तीर: 2 cm प्रति kV/m।</p>`,
    cam: { target: [ST.sphere, 2.2, 0], az: 14, el: 12, dist: 17 }, lit: 'sphere', scene: 'sphere', look: {},
    fig: "कोशों के बीच E ∝ 1/r²",
  },
  {
    kicker: '12.3', title: "दो बेलन", sub: "नली के अंदर एक छड़",
    body: `
      <p class="lede">एक छड़ (<i>a</i> = ${M.CYL.a * 100} cm) एक नली (<i>b</i> = ${M.CYL.b * 100} cm) के अंदर, लंबाई <i>L</i> = ${M.CYL.L * 100} cm: एक छोटी समाक्षीय केबल।</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 2\pi rL = Q/\varepsilon_0`)}`, "गाउस, केवल पार्श्व सतह"],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/2\pi\varepsilon_0 rL`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= (Q/2\pi\varepsilon_0 L)\ln(b/a)`)}`, tex.inline(String.raw`\int dr/r = \ln r`)],
        [`${tex.inline(String.raw`C = \boldsymbol{2\pi\varepsilon_0 L/\ln(b/a)}`)}`, `${pF(M.CYL.C)} pF`],
      ])}
      <p><i>E</i> ∝ ${tex.inline(String.raw`1/r`)}, जो ${tex.inline(String.raw`1/r^{2}`)} से धीमा घटता है, इसीलिए लघुगणक आता है। <i>C</i> ∝ लंबाई: ${f(M.CYL.C / M.CYL.L * 1e12, 0)} pF प्रति मीटर।</p>
      <div class="charts">${chart({ ...RC, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['cyl']], label: "समाक्षीय युग्म के लिए त्रिज्या के साथ क्षेत्र", under: area(RC, cylCurve.filter(([r]) => r >= 2 && r <= 8)), series: [{ pts: cylCurve }] })}</div>
      <p class="hintline">नली को खिसकाकर हटाने के लिए क्लिक कीजिए। तीर: 1 cm प्रति kV/m।</p>`,
    cam: { target: [ST.coax, 1.5, 0], az: 16, el: 14, dist: 14 }, lit: 'coax', scene: 'coax', look: {},
    fig: "नली के अंदर E ∝ 1/r",
  },
  {
    kicker: '12.4', title: "संचित ऊर्जा", sub: "आवेशन में किया गया कार्य",
    body: `
      <p class="lede">आवेश का हर अंश <i>dq</i> वहाँ पहले से मौजूद क्षेत्र के विरुद्ध − से + तक ले जाया जाता है, ${tex.inline(String.raw`\Delta V = q/C`)} के बीच से। पहले अंश बिना कार्य के जाते हैं; आखिरी पर पूरे ${M.V0} V का कार्य लगता है।</p>
      <div class="eq">${tex(String.raw`U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C}`)}</div>
      <p>= ½<i>Q</i>Δ<i>V</i> = ½<i>C</i>Δ<i>V</i><sup>2</sup>: रेखा के नीचे का त्रिभुज, यहाँ ${f(M.U0 * 1e9, 1)} nJ। ऊर्जा क्षेत्र में रहती है, <b>ऊर्जा घनत्व</b> (J/m³) के रूप में</p>
      <div class="eq">${tex(String.raw`u = \tfrac12\varepsilon_0 E^2`)}</div>
      <div class="charts">${chart({ ...R.fill, xlabel: "स्थानांतरित आवेश q (pC)", ylabel: "ΔV (V)", cursors: [['fill']], label: "स्थानांतरित आवेश के साथ वोल्टता; इसके नीचे का क्षेत्रफल संचित ऊर्जा है",
        under: `<path data-area="fill" style="fill:${COLOR.blueLo}"/>`, series: [{ pts: [[0, 0], [800, 800e-12 / M.C0]] }] })}</div>
      <p class="live" id="filllive"></p>
      <p class="hintline">अंतराल में नीला रंग u के साथ गहरा होता है। प्लेटों पर क्लिक कीजिए।</p>`,
    cam: { target: [ST.energy + 0.4, 1.45, 0], az: 24, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "थोड़ा-थोड़ा करके आवेशित करना",
  },
  {
    kicker: '12.5', title: "श्रेणी और समांतर क्रम", sub: "समान Q, या समान ΔV",
    body: `
      <p class="lede">${M.CIRC.C1 * 1e6} µF और ${M.CIRC.C2 * 1e6} µF, ${M.CIRC.V} V पर। प्लेट का क्षेत्रफल ∝ <i>C</i> खींचा गया है; एक निशान 2 µC का है।</p>
      <table class="data cols">
        <tr><th>श्रेणी</th><th>समांतर</th></tr>
        <tr><td>प्रत्येक पर समान <i>Q</i></td><td>प्रत्येक पर समान Δ<i>V</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V = \Delta V_1 + \Delta V_2`)}</td><td>${tex.inline(String.raw`Q = Q_1 + Q_2`)}</td></tr>
        <tr><td>${tex.inline(String.raw`1/C_\text{eq} = 1/C_1 + 1/C_2`)}</td><td>${tex.inline(String.raw`C_\text{eq} = C_1 + C_2`)}</td></tr>
        <tr><td>${f(S.C * 1e6)} µF: ${f(S.V1, 0)} V + ${f(S.V2, 0)} V</td><td>${f(PA.C * 1e6, 0)} µF: ${u(PA.Q1)} + ${u(PA.Q2)} µC</td></tr>
      </table>
      <p>श्रेणी क्रम में उनके बीच का तार एक उदासीन द्वीप है: एक सिरे पर +<i>Q</i> का मतलब दूसरे सिरे पर −<i>Q</i>। छोटा संधारित्र वोल्टता का अधिक भाग लेता है; समांतर क्रम में बड़ा संधारित्र अधिक आवेश लेता है।</p>
      <div class="charts">${qBars}</div>
      <p class="hintline">आवेश और वोल्टता देखने के लिए किसी परिपथ पर क्लिक कीजिए।</p>`,
    cam: { target: [ST.circuits, 1.6, 0], az: 16, el: 9, dist: 19 }, lit: 'series', scene: 'circuits', look: {},
    fig: "9 V पर 2 µF और 4 µF",
  },
  {
    kicker: '12.6', title: "परावैद्युत", sub: "अंतराल में एक विद्युतरोधी",
    body: `
      <p class="lede">अंतराल में रखा विद्युतरोधी <b>ध्रुवित</b> हो जाता है: प्रत्येक अणु-द्विध्रुव पर τ = <i>p</i>×<i>E</i> = <i>pE</i> sin θ का बल-आघूर्ण लगता है और वह <i>U</i> = −<i>p</i>·<i>E</i>, यानी अपनी न्यूनतम ऊर्जा, की ओर घूम जाता है।</p>
      <p>पंक्तिबद्ध सिरे फलकों पर <b>बद्ध आवेश</b> छोड़ते हैं; उसका क्षेत्र <i>E</i><sub>ind</sub> प्लेटों के क्षेत्र का विरोध करता है:</p>
      <div class="eq">${tex(String.raw`E = E_0 - E_\text{ind} = \frac{E_0}{\kappa}`)}</div>
      <p><i>Q</i> स्थिर रहने पर Δ<i>V</i> κ गुना घटता है और ${tex.inline(String.raw`C = \kappa\varepsilon_0A/d`)} κ गुना बढ़ता है, κ ≥ 1।</p>
      ${dielTable}
      <div class="charts">${chart({ ...R.slab, xlabel: "अंतराल का भरा हुआ भाग", ylabel: "E (V/m)", cursors: [['slab']], label: "पट्टिका कितनी अंदर है, उसके साथ क्षेत्र",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, false).E) }], marks: [[1, full.iso.E, `E₀/κ`, -46, -8]] })}</div>`,
    cam: { target: [ST.slab, 1.85, 0], az: 26, el: 13, dist: 11.5 }, lit: 'slab', scene: 'slab', look: {},
    fig: "κ = 3 की पट्टिका, प्लेटें विलगित",
  },
  {
    kicker: '12.7', title: "जुड़ा हुआ या नहीं", sub: "बैटरी क्या स्थिर रखती है",
    body: `
      <p class="lede">आंशिक रूप से अंदर होने पर पट्टिका और उसके बगल की हवा दो समांतर संधारित्र हैं: <i>C</i> = <i>C</i><sub>0</sub>(1 + (κ − 1)<i>x</i>); आधी अंदर होने पर ${tex.inline(String.raw`C_0/2 \cdot (1 + \kappa)`)}।</p>
      <table class="data">
        <tr><th>पट्टिका पूरी अंदर</th><th>जुड़ा हुआ</th><th>हटाया हुआ</th></tr>
        <tr><td>स्थिर रखा गया</td><td>Δ<i>V</i> = ${M.V0} V</td><td><i>Q</i> = ${f(M.Q0 * 1e12, 0)} pC</td></tr>
        <tr><td><i>Q</i></td><td>${tex.inline(String.raw`\kappa Q_0 = ${f(full.con.Q * 1e12, 0)}\ \text{pC}`)}</td><td><i>Q</i><sub>0</sub></td></tr>
        <tr><td>Δ<i>V</i>, <i>E</i></td><td>अपरिवर्तित</td><td>÷ κ (${f(full.iso.V, 1)} V)</td></tr>
        <tr><td><i>U</i></td><td>× κ (${f(full.con.U * 1e9, 1)} nJ)</td><td>÷ κ (${f(full.iso.U * 1e9, 1)} nJ)</td></tr>
      </table>
      <p>जुड़े होने पर, जहाँ पट्टिका है वहाँ और आवेश प्रवाहित होता है; बैटरी Δ<i>V</i>·Δ<i>Q</i> कार्य करती है, जो संचित ऊर्जा की वृद्धि का दोगुना है। दोनों स्थितियों में प्लेटें पट्टिका को अंदर खींचती हैं।</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "अंतराल का भरा हुआ भाग", ylabel: "U / U₀", cursors: [['enA'], ['enB', GREY]], label: "भरे हुए भाग के साथ संचित ऊर्जा, बैटरी जुड़ी और हटी हुई",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, true).U / M.U0), tag: [0.3, 1.75, 'connected'] }, { pts: samples(60, 0, 1, x => M.slab(x, false).U / M.U0), color: GREY, tag: [0.6, 0.55, 'disconnected'] }] })}</div>
      <p class="hintline">किसी भी संधारित्र पर क्लिक कीजिए।</p>`,
    cam: { target: [ST.compare, 1.75, 0], az: 24, el: 11, dist: 16.5 }, lit: 'battery', scene: 'compare', look: {},
    fig: "बैटरी चालू (बाएँ), बंद (दाएँ)",
  },
  {
    kicker: '12.8', title: "चालक", sub: "स्थिर वैद्युत साम्यावस्था में",
    body: `
      <p class="lede">${M.COND.E0} V/m के क्षेत्र में एक उदासीन धातु का गोला। इसके मुक्त इलेक्ट्रॉन तब तक अपवाहित होते हैं जब तक उनका अपना क्षेत्र भीतर बाहरी क्षेत्र को निरस्त न कर दे। तब:</p>
      <ul class="rules">
        <li>धातु के भीतर हर जगह <i>E</i> = 0;</li>
        <li>कोई भी आवेश सतह पर रहता है;</li>
        <li>सतह के ठीक बाहर, <i>E</i> ⊥ सतह और ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)};</li>
        <li>पूरा चालक एक ही विभव पर होता है।</li>
      </ul>
      <p>यहाँ σ = 3ε<sub>0</sub><i>E</i><sub>0</sub> cos θ, जिसका योग शून्य है; ध्रुवों पर <i>E</i> = 3<i>E</i><sub>0</sub>। संधारित्र में मोटाई <i>t</i> की धातु की पट्टिका श्रेणी क्रम में दो अंतराल छोड़ती है: ${tex.inline(String.raw`C = \varepsilon_0A/(d - t)`)}।</p>
      <div class="charts">${chart({ ...R.probe, xlabel: "अक्ष के अनुदिश (cm)", ylabel: "E (V/m)", cursors: [['probe']], label: "गोले से होकर जाने वाले अक्ष के अनुदिश क्षेत्र",
        series: [{ pts: samples(160, -28, -10.0001, x => M.condAxisE(x / 100)) }, { pts: [[-10, 0], [10, 0]] }, { pts: samples(160, 10.0001, 28, x => M.condAxisE(x / 100)) }] })}</div>
      <p class="hintline">गोले को काटने के लिए उस पर क्लिक कीजिए। क्षेत्र रेखाएँ मॉडल से खींची गई हैं।</p>`,
    cam: { target: [ST.conductor, 1.8, 0], az: 40, el: 10, dist: 19 }, lit: 'conductor', scene: 'conductor', look: {},
    fig: "क्षेत्र में एक उदासीन धातु का गोला",
  },
];

// ---------- click a scene: what it breaks into ----------
const sph = r => [["गाउसीय त्रिज्या r", `${f(r * 100, 1)} cm`], ["E(r) = Q/4πε₀r²", `${f(M.sphE(r), 0)} V/m`], ["फ्लक्स E·4πr²", `${f(M.sphE(r) * 4 * Math.PI * r * r, 1)} V·m`], ['Q/ε₀', `${f(M.SPH.Q / M.EPS0, 1)} V·m`]];
export const PLATES = {
  plates: { text: `प्रत्येक प्लेट अकेले σ/2ε₀ का क्षेत्र बनाती है, जो + से दूर और − की ओर होता है (धूसर)। प्लेटों के बीच दोनों एक ही दिशा में होते हैं और जुड़कर σ/ε₀ हो जाते हैं। बाहर वे विपरीत दिशाओं में होते हैं और कट जाते हैं। इसीलिए पूरा क्षेत्र अंतराल में ही है।`,
    facts: s => { const r = M.charging(s.charge.t); return [['ΔV', `${f(r.V, 1)} V`], ["Q = CΔV", `${f(r.Q * 1e12, 0)} pC`], ["प्रत्येक प्लेट σ/2ε₀", `${f(r.E / 2, 0)} V/m`], ["बीच में: योग", `${f(r.E, 0)} V/m`], ["बाहर: अंतर", "0 V/m"]]; } },
  pillbox: { text: `पिलबॉक्स + प्लेट को दोनों ओर से घेरता है। इसका बाहरी फलक शून्य क्षेत्र में है और पार्श्व सतह क्षेत्र के अनुदिश है, इसलिए फ्लक्स केवल अंतराल वाले फलक से गुजरता है: E·A। भीतर आवेश σA है। गाउस: EA = σA/ε₀।`,
    facts: s => { const r = M.gapScene(s.gap.t), A = M.PILLBOX.A; return [["फलक का क्षेत्रफल A", `${f(A * 1e4, 1)} cm²`], ["फ्लक्स E·A", `${f(r.E * A, 3)} V·m`], ['q_enc/ε₀', `${f(M.Q0 / M.PLATE.A * A / M.EPS0, 3)} V·m`], ["अंतराल d", `${f(r.d * 100, 1)} cm`], ["ΔV = Ed", `${f(r.V, 0)} V`], ["C = ε₀A/d", `${pF(r.C)} pF`]]; } },
  sphere: { text: `खोलने पर कोश में गेंद और उनके बीच का गाउसीय गोला दिखता है। त्रिज्या कुछ भी हो, उससे गुजरने वाला फ्लक्स वही Q/ε₀ रहता है, इसलिए E, 1/r² की तरह घटता है।`,
    facts: s => sph(M.gaussR(s.sweep.t, M.SPH.a, M.SPH.b)) },
  coax: { text: `नली हटाने पर छड़ और गाउसीय बेलन दिखते हैं। फ्लक्स केवल वक्र पार्श्व सतह से निकलता है, जिसका क्षेत्रफल 2πrL है, इसलिए E = Q/2πε₀rL, 1/r की तरह घटता है।`,
    facts: s => { const r = M.gaussR(s.sweep.t, M.CYL.a, M.CYL.b); return [["गाउसीय त्रिज्या r", `${f(r * 100, 1)} cm`], ['E(r)', `${f(M.cylE(r), 0)} V/m`], ["फ्लक्स E·2πrL", `${f(M.cylE(r) * 2 * Math.PI * r * M.CYL.L, 1)} V·m`], ['Q/ε₀', `${f(M.CYL.Q / M.EPS0, 1)} V·m`], ['C', `${pF(M.CYL.C)} pF`]]; } },
  energy: { text: `ऊर्जा अंतराल के आयतन A × d में घनत्व u = ½ε₀E² पर फैली है। इन्हें गुणा करने पर ½CΔV² वापस मिल जाता है।`,
    facts: s => { const r = M.filling(s.fill.t), vol = M.PLATE.A * M.PLATE.d; return [['E', `${f(r.E, 0)} V/m`], ["u = ½ε₀E²", `${f(r.u * 1e6, 2)} µJ/m³`], ["आयतन Ad", `${f(vol * 1e6, 0)} cm³`], ['u·Ad', `${f(r.u * vol * 1e9, 2)} nJ`], ['Q²/2C', `${f(r.U * 1e9, 2)} nJ`]]; } },
  series: { text: `बैटरी लूप में ${u(S.Q)} µC घुमाती है। दोनों भीतरी प्लेटें और उनके बीच का तार एक उदासीन द्वीप हैं: एक ओर −${u(S.Q)} µC, दूसरी ओर +${u(S.Q)} µC। प्रत्येक संधारित्र की वोल्टता Q/C है, और ये जुड़कर ${M.CIRC.V} V होती हैं।`,
    facts: () => [['C_eq', `${f(S.C * 1e6)} µF`], ["प्रत्येक पर Q", `${u(S.Q)} µC`], ["ΔV₁ = Q/C₁", `${f(S.V1, 1)} V`], ["ΔV₂ = Q/C₂", `${f(S.V2, 1)} V`], ["ऊर्जा ½C_eqV²", `${f(S.U * 1e6, 0)} µJ`]] },
  parallel: { text: `दोनों संधारित्र सीधे बैटरी से जुड़े हैं, इसलिए प्रत्येक पर पूरी ${M.CIRC.V} V है। प्रत्येक Q = CΔV लेता है, और बैटरी इनका योग देती है।`,
    facts: () => [['C_eq', `${f(PA.C * 1e6, 0)} µF`], ["प्रत्येक पर ΔV", `${M.CIRC.V} V`], ["Q₁ = C₁ΔV", `${u(PA.Q1)} µC`], ["Q₂ = C₂ΔV", `${u(PA.Q2)} µC`], ["ऊर्जा ½C_eqV²", `${f(PA.U * 1e6, 0)} µJ`]] },
  slab: { text: `पट्टिका में: केवल प्लेटों का मुक्त आवेश E₀ बनाता (धूसर, दाएँ)। पट्टिका के फलकों का बद्ध आवेश E_ind बनाता है (धूसर, बाएँ)। जो बचता है वह E (नीला) है, जो पट्टिका में और उसके बगल की हवा में समान है, क्योंकि दोनों पर वही ΔV है।`,
    facts: s => { const x = M.fillOf(s.slide.t), r = M.slab(x, false); return [["पट्टिका अंदर", `${f(x * 100, 0)} %`], ["E₀ = σ_free/ε₀ (पट्टिका वाला भाग)", `${f(r.Efree, 0)} V/m`], ["E_ind = σ_bound/ε₀", `${f(r.Eind, 0)} V/m`], ["E = E₀ − E_ind", `${f(r.E, 0)} V/m`], ['ΔV', `${f(r.V, 1)} V`], ['C', `${pF(r.C)} pF`]]; } },
  battery: { text: `बैटरी ΔV को ${M.V0} V पर स्थिर रखती है, इसलिए E = ΔV/d नहीं बदल सकता। पट्टिका के अंदर आने पर, उसके सामने वाली प्लेटों पर तब तक और आवेश प्रवाहित होता है जब तक वहाँ κ गुना आवेश न हो जाए।`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), true); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  isolated: { text: `कुछ भी आ या जा नहीं सकता, इसलिए Q स्थिर रहता है। आवेश पट्टिका की ओर खिसकता है, अंतराल में हर जगह क्षेत्र घटता है, और ΔV भी घटता है।`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), false); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  conductor: { text: `काटकर देखें: भीतर न आवेश है न क्षेत्र, केवल सतह पर है। धातु में कहीं भी गाउसीय पृष्ठ पर E = 0 है, इसलिए वह कोई आवेश नहीं घेरता। यही खोखले कोश पर भी लागू होता है, इसीलिए धातु का डिब्बा अंदर की चीज़ों को परिरक्षित करता है।`,
    facts: s => { const x = M.probeX(s.clock); return [["जाँच बिंदु", `${f(x * 100, 1)} cm`], ["वहाँ E", `${f(M.condAxisE(x), 0)} V/m`], ["अंदर E", "0 V/m"], ["ध्रुवों पर σ", `±${f(M.condSigma(0) * 1e9, 1)} nC/m²`], ["ध्रुवों पर E = σ/ε₀", `${f(M.condSigma(0) / M.EPS0, 0)} V/m`]]; } },
};
