// Chapter 10, page by page (after the AP Physics C E&M organizer, Unit 2). Text and an E(r) chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, Y0 } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const nC = q => f(q * 1e9, 2);
const arrowNote = s => `तीर: प्रति kN/C ${f(s, 1)} वर्ग${s === 1 ? '' : 's'}। एक ग्रिड वर्ग 10 cm का है।`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const cs = [cursor, ...cursors].filter(Boolean).map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  flux: { x0: 0, x1: 180, y0: -80, y1: 80 },
  point: { x0: 0, x1: 26, y0: 0, y1: 2 },
  line: { x0: 0, x1: 22, y0: 0, y1: 0.8 },
  sheet: { x0: -15, x1: 15, y0: -0.5, y1: 0.5 },
  sphere: { x0: 0, x1: 26, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 17, y0: 0, y1: 0.8 },
  cage: { x0: -40, x1: 40, y0: 0, y1: 3.2 },
};
const kE = fn => r => fn(r / 100) / 1000;     // r in cm → E in kN/C
const sphereChart = (fn, cursor, extra = []) => chart({ ...R.sphere, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor, label: "केंद्र से दूरी के साथ क्षेत्र की तीव्रता",
  vlines: [[10, 'R']], series: [...extra, { pts: curve(kE(fn), 0.001, 26, 120) }] });

export const PAGES = [
  {
    kicker: "अध्याय 10", title: "वैद्युत फ्लक्स", sub: "कितना क्षेत्र आर-पार जाता है",
    body: `
      <p class="lede">किसी पृष्ठ से गुज़रने वाले क्षेत्र का <b>फ्लक्स</b> Φ बताता है कि कितना क्षेत्र उससे होकर गुज़रता है। पृष्ठ को भेदने वाली क्षेत्र रेखाएँ गिनिए।</p>
      <div class="eq">${tex(String.raw`\Phi = \vec{E}\cdot\vec{A} = EA\cos\theta`)}</div>
      <p>क्षेत्रफल सदिश <b>A</b> पृष्ठ के लंबवत होता है और उसका परिमाण पृष्ठ के क्षेत्रफल के बराबर होता है; θ, <b>E</b> और <b>A</b> के बीच का कोण है। क्षेत्र अधिक, क्षेत्रफल अधिक, या पृष्ठ सामने की ओर अधिक: फ्लक्स अधिक। मात्रक: N·m²/C।</p>
      <p>यह ${f(M.FLUX.side * 100, 0)} cm का वर्ग एकसमान ${f(M.FLUX.E / 1000, 1)} kN/C क्षेत्र में घूमता है। सामने से: Φ = ${f(M.FLUX.max, 0)} N·m²/C; किनारे से: 0; 90° से आगे घुमाने पर ऋणात्मक। एकसमान क्षेत्र का किसी <i>बंद</i> पृष्ठ से फ्लक्स 0 होता है।</p>
      <div class="charts">${chart({ ...R.flux, zero: true, xlabel: "θ (°)", ylabel: "Φ (N·m²/C)", cursor: 'flux', label: "कोण के साथ फ्लक्स", series: [{ pts: curve(M.flux, 0, 180) }] })}</div>
      <p class="hintline"><b>E</b> को विभाजित करने के लिए वर्ग पर क्लिक कीजिए। ${arrowNote(SC.flux)}</p>`,
    cam: { target: [STATIONS.flux + 0.3, Y0 - 0.2, 0], az: -16, el: 26, dist: 17 }, lit: 'flux', scene: 'flux', look: {},
    fig: "एकसमान क्षेत्र में घूमता वर्ग",
  },
  {
    kicker: '10.1', title: "गauss का नियम", sub: "बाहर जाता फ्लक्स = भीतर का आवेश",
    body: `
      <p class="lede">किसी <b>बंद</b> पृष्ठ से बाहर जाने वाला कुल फ्लक्स, परिबद्ध आवेश को ε<sub>0</sub> से भाग देने पर मिलता है।</p>
      <div class="eq">${tex(String.raw`\oint \vec{E}\cdot d\vec{A} = \frac{q_\text{enc}}{\varepsilon_0}`)}</div>
      <p>d<b>A</b> बाहर की ओर होता है। गोला फैलता-सिकुड़ता है, पर Φ = ${f(M.POINT.flux, 0)} N·m²/C बना रहता है: <i>E</i> ${tex.inline(String.raw`1/r^2`)} के अनुसार घटता है, और क्षेत्रफल 4π<i>r</i>² , <i>r</i>² के अनुसार बढ़ता है। इस पर <b>E</b> ∥ d<b>A</b> है और <i>E</i> अचर है, इसलिए</p>
      <div class="eq">${tex(String.raw`E \cdot 4\pi r^2 = \frac{q}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{kq}{r^2}`)}</div>
      <p>जो कूलॉम का नियम है। बक्से में कोई आवेश नहीं है: जो भी रेखा उसमें प्रवेश करती है वह बाहर निकल जाती है, इसलिए उसका फ्लक्स शून्य है।</p>
      <div class="charts">${chart({ ...R.point, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'point', label: "दूरी के साथ बिंदु आवेश का क्षेत्र", series: [{ pts: curve(kE(M.pointE), 6.5, 26) }] })}</div>
      <p class="hintline">d<b>A</b> देखने के लिए गोले पर, और हर फलक देखने के लिए बक्से पर क्लिक कीजिए। ${arrowNote(SC.point)}</p>`,
    cam: { target: [STATIONS.gauss + 1.2, Y0, 0], az: -10, el: 14, dist: 29 }, lit: 'gauss', scene: 'gauss', look: {},
    fig: `q = ${nC(M.POINT.q)} nC, दो बंद पृष्ठ`,
  },
  {
    kicker: '10.2', title: "आवेश की एक रेखा", sub: "उसके चारों ओर एक बेलन",
    body: `
      <p class="lede">प्रति मीटर आवेश λ वाली अनंत रेखा। सममिति के कारण <b>E</b> रेखा से सीधा बाहर की ओर होता है, इसलिए उसे त्रिज्या <i>r</i> और लंबाई <i>L</i> के समाक्षीय बेलन से घेर लीजिए।</p>
      <p>पृष्ठ को दो सिरों और एक वक्र पार्श्व सतह में बाँटिए। सिरों पर <b>E</b> ⊥ d<b>A</b> है: कोई फ्लक्स नहीं। पार्श्व सतह पर <b>E</b> ∥ d<b>A</b> है और <i>E</i> अचर है:</p>
      <div class="eq">${tex(String.raw`E \cdot 2\pi rL = \frac{\lambda L}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{2k\lambda}{r}`)}</div>
      <p><i>L</i> कट जाता है, और क्षेत्र ${tex.inline(String.raw`1/r`)} के अनुसार घटता है, जो बिंदु आवेश के क्षेत्र से धीमा है। यहाँ λ = ${nC(M.LINE.lam)} nC/m है, इसलिए 10 cm पर <i>E</i> = ${f(M.lineE(0.1), 0)} N/C है।</p>
      <div class="charts">${chart({ ...R.line, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'line', label: "दूरी के साथ रेखीय आवेश का क्षेत्र", series: [{ pts: curve(kE(M.lineE), 4.5, 22) }] })}</div>
      <p class="hintline">बेलन के सिरे हटाने के लिए उस पर क्लिक कीजिए। ${arrowNote(SC.line)}</p>`,
    cam: { target: [STATIONS.line, Y0, 0], az: -32, el: 18, dist: 23 }, lit: 'line', scene: 'line', look: {},
    fig: "ढक्कन और पार्श्व सतह",
  },
  {
    kicker: '10.3', title: "चादरें और पट्टिकाएँ", sub: "सतह के आर-पार एक डिबिया-आकार पृष्ठ",
    body: `
      <p class="lede">हर पृष्ठ पर एक पिलबॉक्स आर-पार रखा है। उसकी पार्श्व सतह <b>E</b> के समांतर है, इसलिए केवल सिरों से फ्लक्स गुज़रता है, और परिबद्ध आवेश σ<i>A</i> है।</p>
      <table class="data">
        <tr><th></th><th>अचालक चादर</th><th>धातु की प्लेट</th></tr>
        <tr><td>बाहर जाने वाला फ्लक्स</td><td>दोनों सिरे: ${tex.inline(String.raw`2EA`)}</td><td>एक सिरा: ${tex.inline(String.raw`EA`)}</td></tr>
        <tr><td>इसलिए <i>E</i> =</td><td>${tex.inline(String.raw`\sigma/2\varepsilon_0`)} = ${f(M.SHEET.E, 0)} N/C</td><td>${tex.inline(String.raw`\sigma/\varepsilon_0`)} = ${f(M.PLATE.E, 0)} N/C</td></tr>
      </table>
      <p>धातु के भीतर <i>E</i> = 0 है, इसलिए प्लेट का भीतरी सिरा कोई फ्लक्स नहीं देता। यहाँ σ = ${nC(M.SHEET.sigma)} nC/m² चादर पर और प्लेट के <i>प्रत्येक फलक</i> पर प्रति इकाई क्षेत्रफल आवेश है। दोनों में से कोई भी क्षेत्र दूरी पर निर्भर नहीं करता: वह एकसमान है।</p>
      <div class="charts">${chart({ ...R.sheet, zero: true, xlabel: "मध्य से ऊपर की ऊँचाई (cm)", ylabel: "E (kN/C, ऊपर की ओर)", label: "चादर और प्लेट के लिए ऊँचाई के साथ क्षेत्र",
        series: [{ cls: 'trend', pts: [[-15, -M.SHEET.E / 1000], [0, -M.SHEET.E / 1000], [0, M.SHEET.E / 1000], [15, M.SHEET.E / 1000]], tag: [-14, -M.SHEET.E / 1000 + 0.1, 'sheet'] },
          { pts: [[-15, -M.PLATE.E / 1000], [-3, -M.PLATE.E / 1000], [-3, 0], [3, 0], [3, M.PLATE.E / 1000], [15, M.PLATE.E / 1000]], tag: [5, M.PLATE.E / 1000 - 0.16, 'plate'] }] })}</div>
      <p class="hintline">पिलबॉक्स खोलने के लिए किसी एक पर क्लिक कीजिए। ${arrowNote(SC.sheet)}</p>`,
    cam: { target: [(STATIONS.sheet + STATIONS.plate) / 2, Y0, 0], az: -10, el: 24, dist: 30 }, lit: 'sheet', scene: 'sheet', look: {},
    fig: "एक चादर और एक धातु की पट्टिका",
  },
  {
    kicker: '10.4', title: "एक धातु का गोला", sub: "भीतर और बाहर",
    body: `
      <p class="lede">चालक पर आवेश <b>सतह</b> पर फैल जाता है। धातु के भीतर का गाउसीय गोला इसमें से कुछ भी परिबद्ध नहीं करता।</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = 0`)}</td><td>${tex.inline(String.raw`E = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = Q`)}</td><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = Q/\varepsilon_0`)} → ${tex.inline(String.raw`E = kQ/r^2`)}</td></tr>
      </table>
      <p>बाहर, गोला अपने केंद्र पर रखे बिंदु आवेश की तरह व्यवहार करता है। सतह पर क्षेत्र 0 से बढ़कर ${tex.inline(String.raw`kQ/R^2`)} = ${f(M.cSphere.E(M.SPH.R), 0)} N/C हो जाता है। यहाँ <i>Q</i> = ${nC(M.SPH.Q)} nC और <i>R</i> = ${f(M.SPH.R * 100, 0)} cm है। भीतर देखने के लिए एक फाँक काट दी गई है।</p>
      <div class="charts">${sphereChart(M.cSphere.E, 'csphere')}</div>
      <p class="hintline">गाउसीय गोला क्या परिबद्ध करता है, यह देखने के लिए गोले पर क्लिक कीजिए। ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.csphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'csphere', scene: 'csphere', look: {},
    fig: "आवेश केवल सतह पर",
  },
  {
    kicker: '10.5', title: "विद्युतरोधी गोला", sub: "आवेश पूरे आयतन में",
    body: `
      <p class="lede">विद्युतरोधी में आवेश अपनी जगह रहता है: यहाँ वह आयतन में समान रूप से फैला है, ${tex.inline(String.raw`\rho = Q/(\tfrac43 \pi R^3)`)} = ${f(M.SPH.rho * 1e6, 3)} μC/m³।</p>
      <p>भीतर, <i>q</i><sub>enc</sub> = ρ⁴⁄₃π<i>r</i>³: भीतर छोटा <i>r</i> और बाहर बड़ा <i>R</i> लीजिए।</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi r^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = \rho r/3\varepsilon_0`)}, भीतर</td></tr>
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi R^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = kQ/r^2`)}, बाहर</td></tr>
      </table>
      <p><i>E</i> सतह पर शिखर तक रैखिक रूप से बढ़ता है, फिर ${tex.inline(String.raw`1/r^2`)} के अनुसार घटता है। बाहर यह धातु के गोले जैसा ही है (वही <i>Q</i>, <i>R</i>)। यदि गोला खोखला हो, तो खोखले में <i>E</i> = 0 होता है।</p>
      <div class="charts">${sphereChart(M.iSphere.E, 'isphere')}</div>
      <p class="hintline">परिबद्ध आवेश देखने के लिए गोले पर क्लिक कीजिए। ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.isphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'isphere', scene: 'isphere', look: {},
    fig: "भीतर E ∝ r, बाहर 1/r²",
  },
  {
    kicker: '10.6', title: "आवेशित छड़ें", sub: "धातु और विद्युतरोधी",
    body: `
      <p class="lede">त्रिज्या <i>R</i> = ${f(M.ROD.R * 100, 0)} cm की दो लंबी छड़ें, प्रत्येक पर प्रति मीटर λ = ${nC(M.ROD.lam)} nC आवेश। प्रत्येक को एक समाक्षीय बेलन से घेरा गया है; उसके सिरों से कोई फ्लक्स नहीं गुज़रता।</p>
      <table class="data">
        <tr><th></th><th>धातु (σ सतह पर)</th><th>विद्युतरोधी (ρ भीतर)</th></tr>
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`E = 0`)}</td><td>${tex.inline(String.raw`E = \rho r/2\varepsilon_0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`E = \sigma R/\varepsilon_0r`)}</td><td>${tex.inline(String.raw`E = \rho R^2/2\varepsilon_0r`)}</td></tr>
      </table>
      <p>विद्युतरोधी के भीतर, <i>q</i><sub>enc</sub> = ρπ<i>r</i>²<i>L</i> और ${tex.inline(String.raw`E \cdot 2\pi rL = q_\text{enc}/\varepsilon_0`)}। बाहर, दोनों केवल ${tex.inline(String.raw`2k\lambda/r`)} हैं, यानी फिर से आवेश की रेखा। खोखली विद्युतरोधी छड़ या गोले के खोखले में <i>E</i> = 0 होता है।</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "r (cm)", ylabel: "E (kN/C)", cursors: ['crod', 'irod'], label: "छड़ के क्षेत्र और दूरी का संबंध", vlines: [[5, 'R']],
        series: [{ cls: 'trend', pts: curve(kE(M.cRod.E), 0.001, 17, 120), tag: [1.2, 0.07, 'metal'] }, { pts: curve(kE(M.iRod.E), 0.001, 17, 120), tag: [1.6, 0.36, 'insulator'] }] })}</div>
      <p class="hintline">उसका बेलन क्या परिबद्ध करता है, यह देखने के लिए किसी छड़ पर क्लिक कीजिए। ${arrowNote(SC.rod)}</p>`,
    cam: { target: [(STATIONS.crod + STATIONS.irod) / 2, Y0 + 0.3, 0], az: -12, el: 14, dist: 19 }, lit: 'irod', scene: 'rods', look: {},
    fig: "बाएँ धातु, दाएँ विद्युतरोधी",
  },
  {
    kicker: '10.7', title: "असमान आवेश", sub: "ρ(r) = br",
    body: `      <p class="lede">जब ρ, <i>r</i> के साथ बदलता है, तो पतले कोशों को जोड़िए, जिनमें से प्रत्येक में ρ(<i>r</i>) · 4π<i>r</i>² d<i>r</i> आवेश होता है।</p>
      <div class="eq">${tex(String.raw`q_\text{enc} = \int_0^r br' \cdot 4\pi r'^2\,dr' = \pi b r^4`)}</div>
      <p>अंदर, ${tex.inline(String.raw`E \cdot 4\pi r^2 = \pi br^4/\varepsilon_0`)} → ${tex.inline(String.raw`E = br^2/4\varepsilon_0`)}। बाहर, ${tex.inline(String.raw`E = bR^4/4\varepsilon_0r^2`)}। यहाँ <i>b</i> = ${f(M.SPH.b * 1e6, 2)} μC/m⁴ है: वही ${nC(M.SPH.Q)} nC।</p>
      <table class="data"><tr><th>${tex.inline(String.raw`\rho(r)`)}</th><td>${tex.inline(String.raw`C`)}</td><td>${tex.inline(String.raw`br`)}</td><td>${tex.inline(String.raw`br^2`)}</td><td>${tex.inline(String.raw`br^3`)}</td></tr><tr><th>अंदर E ∝</th><td>${tex.inline(String.raw`r`)}</td><td>${tex.inline(String.raw`r^2`)}</td><td>${tex.inline(String.raw`r^3`)}</td><td>${tex.inline(String.raw`r^4`)}</td></tr></table>
      <div class="charts">${sphereChart(M.nSphere.E, 'nsphere', [{ cls: 'trend', pts: curve(kE(M.iSphere.E), 0.001, 10, 40), tag: [3.5, 0.95, 'uniform'] }])}</div>
      <p class="hintline">आवेश के बिंदु केंद्र की ओर विरल होते जाते हैं। ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.nsphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'nsphere', scene: 'nsphere', look: {},
    fig: "सतह की ओर अधिक घना",
  },
  {
    kicker: '10.8', title: "चालक", sub: "साम्यावस्था में: फैराडे पिंजरा",
    body: `      <p class="lede">जब चालक में आवेश गति करना बंद कर देते हैं:</p>
      <ol class="rules">
        <li>धातु के भीतर हर जगह <i>E</i> = 0 होता है।</li>
        <li>कोई भी अतिरिक्त आवेश सतह पर रहता है।</li>
        <li>सतह के ठीक बाहर, <b>E</b> सतह के लंबवत होता है, जिसका मान ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)} है।</li>
        <li>चालक के भीतर का खोखला भाग, जिसमें कोई आवेश नहीं है, क्षेत्र-मुक्त होता है: यह <b>फैराडे पिंजरा</b> है।</li>
      </ol>
      <p>यह अनावेशित कोश ${f(M.CAGE.E0 / 1000, 1)} kN/C के एकसमान क्षेत्र में रखा है। इलेक्ट्रॉन बाईं ओर जमा हो जाते हैं और दाईं ओर धनात्मक आवेश बचता है; उनका क्षेत्र भीतर <b>E</b><sub>0</sub> को निरस्त कर देता है और रेखाओं को मोड़कर सतह पर लंबवत मिलाता है। (जब धारा बह रही हो, तब तार में <i>E</i> शून्य नहीं होता।)</p>
      <div class="charts">${chart({ ...R.cage, xlabel: "x (cm)", ylabel: "E (kN/C)", label: "कोश से होकर जाने वाली अक्ष के अनुदिश क्षेत्र", vlines: [[-14, '−R'], [14, 'R']],
        series: [{ pts: curve(x => M.len(M.cageField([x / 100, 0, 0])) / 1000, -40, 40, 400) }] })}</div>
      <p class="hintline">धातु में गाउसीय पृष्ठ देखने के लिए कोश पर क्लिक कीजिए। ${arrowNote(SC.cage)}</p>`,
    cam: { target: [STATIONS.cage, Y0, 0], az: -18, el: 14, dist: 21 }, lit: 'cage', scene: 'cage', look: {},
    fig: "कोश के अंदर कोई क्षेत्र नहीं",
  },
];

// ---------- click a scene: what it breaks into ----------
const rNow = (s, sc) => M.breathe(s.clock, sc.rMin, sc.rMax, sc.T);
const sphereFacts = model => s => { const r = rNow(s, M.SPH); return [["गाउसीय त्रिज्या r", `${f(r * 100, 1)} cm (R = ${f(M.SPH.R * 100, 0)} cm)`], ["q<sub>enc</sub>", `${nC(model.qenc(r))} nC`], ["फ्लक्स q<sub>enc</sub>/ε<sub>0</sub>", `${f(model.qenc(r) / M.EPS0, 1)} N·m²/C`], ["E = फ्लक्स / 4πr²", `${f(model.E(r), 0)} N/C`]]; };
const rodFacts = model => s => { const r = rNow(s, M.ROD); return [["गाउसीय त्रिज्या r", `${f(r * 100, 1)} cm (R = ${f(M.ROD.R * 100, 0)} cm)`], ["बेलन की लंबाई L", `${f(M.ROD.L * 100, 0)} cm`], ["q<sub>enc</sub>", `${f(model.qenc(r) * 1e12, 0)} pC`], ["E = q<sub>enc</sub>/(ε<sub>0</sub> 2πrL)", `${f(model.E(r), 0)} N/C`]]; };
export const PLATES = {
  flux: { text: `<b>E</b> दो भागों में बँटता है: एक <b>A</b> के अनुदिश, <i>E</i> cos θ, और दूसरा सतह में स्थित, <i>E</i> sin θ, जो बिना आर-पार गए सतह के साथ-साथ निकल जाता है। फ्लक्स केवल पहले भाग से होता है। इसी तरह: क्षेत्र की दिशा में वर्ग की छाया का क्षेत्रफल <i>A</i> cos θ है (बिंदीदार)।`,
    facts: s => { const d = M.fluxAngle(s.clock); return [['θ', `${f(d, 1)}°`], ["E cos θ", `${f(M.FLUX.E * Math.cos(d * Math.PI / 180), 0)} N/C`], ['A', `${f(M.FLUX.A, 3)} m²`], ["Φ = EA cos θ", `${f(M.flux(d), 1)} N·m²/C`]]; } },
  gauss: { text: `प्रत्येक छोटा अंश d<b>A</b> (काला) सीधे बाहर की ओर, <b>E</b> (नीला) के अनुदिश है। इसलिए हर अंश पर <b>E</b> · d<b>A</b> = <i>E</i> d<i>A</i> है, और गोले पर हर जगह <i>E</i> समान होने से ${tex.inline(String.raw`\oint E\,dA = E\cdot 4\pi r^2`)}।`,
    facts: s => { const r = rNow(s, M.POINT); return [['r', `${f(r * 100, 1)} cm`], ["E = kq/r²", `${f(M.pointE(r), 0)} N/C`], ['4πr²', `${f(4 * Math.PI * r * r, 4)} m²`], ["Φ = E · 4πr²", `${f(M.pointE(r) * 4 * Math.PI * r * r, 1)} N·m²/C`], ["q/ε<sub>0</sub>", `${f(M.POINT.flux, 1)} N·m²/C`]]; } },
  box: { text: `अलग किए गए छह फलक, प्रत्येक पर उसका अपना फ्लक्स N·m²/C में लिखा है, जो आवेश के क्षेत्र से संख्यात्मक रूप से जोड़कर निकाला गया है। आवेश के सबसे निकट वाले फलक से फ्लक्स अंदर (−) जाता है, और बाकी पाँच से बाहर (+) आता है। इनका योग शून्य है: डिब्बे में कोई आवेश नहीं है।`,
    facts: () => { const b = M.boxFaces(); return [["निकट का फलक (अंदर)", `${f(b[1], 1)} N·m²/C`], ["दूर का फलक", `${f(b[0], 1)} N·m²/C`], ["चारों पार्श्व फलक", `${f(b[2] + b[3] + b[4] + b[5], 1)} N·m²/C`], ['total', `${f(Math.abs(b.reduce((a, c) => a + c)) < 0.05 ? 0 : b.reduce((a, c) => a + c), 1)} N·m²/C`]]; } },
  line: { text: `ढक्कन हट जाते हैं। ढक्कन पर क्षेत्र उसी के तल में है (धूसर तीर), इसलिए <b>E</b> ⊥ d<b>A</b> है और कोई फ्लक्स पार नहीं करता। सारा फ्लक्स वक्र पार्श्व सतह से निकलता है, जहाँ <b>E</b> ∥ d<b>A</b> है।`,
    facts: s => { const r = rNow(s, M.LINE); return [['r', `${f(r * 100, 1)} cm`], ["पार्श्व क्षेत्रफल 2πrL", `${f(2 * Math.PI * r * M.LINE.L, 4)} m²`], ["E = 2kλ/r", `${f(M.lineE(r), 0)} N/C`], ["पार्श्व पृष्ठ से फ्लक्स", `${f(M.lineE(r) * 2 * Math.PI * r * M.LINE.L, 2)} N·m²/C`], ["λL/ε<sub>0</sub>", `${f(M.LINE.lam * M.LINE.L / M.EPS0, 2)} N·m²/C`]]; } },
  sheet: { text: `ढक्कन उठ जाते हैं। प्रत्येक से <i>EA</i> फ्लक्स बाहर जाता है; पार्श्व सतह से कुछ नहीं। ${tex.inline(String.raw`2EA = \sigma A/\varepsilon_0`)}, इसलिए ${tex.inline(String.raw`E = \sigma/2\varepsilon_0`)}, पिलबॉक्स की ऊँचाई चाहे जो हो।`,
    facts: () => [['σ', `${nC(M.SHEET.sigma)} nC/m²`], ["ढक्कन का क्षेत्रफल A", `${f(M.SHEET.Abox * 1e4, 1)} cm²`], ["q<sub>enc</sub> = σA", `${f(M.SHEET.sigma * M.SHEET.Abox * 1e12, 1)} pC`], ["E = σ/2ε<sub>0</sub>", `${f(M.SHEET.E, 0)} N/C`]] },
  plate: { text: `भीतरी ढक्कन धातु में है, जहाँ <i>E</i> = 0 है, इसलिए फ्लक्स केवल बाहरी ढक्कन से जाता है: ${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}। σ वही है जो चादर में था, पर क्षेत्र दोगुना है।`,
    facts: () => [["प्रत्येक फलक पर σ", `${nC(M.PLATE.sigma)} nC/m²`], ["धातु में E", '0'], ["बाहर E = σ/ε<sub>0</sub>", `${f(M.PLATE.E, 0)} N/C`]] },
  csphere: { text: `धातु धुँधली हो जाती है। अंदर, गाउसीय गोले में कुछ भी नहीं है: न फ्लक्स, न क्षेत्र। जब वह धातु से बड़ा हो जाता है, तो उसमें पूरा <i>Q</i> (लाल कोश) आ जाता है और <i>E</i> = <i>kQ</i>/<i>r</i>² होता है।`, facts: sphereFacts(M.cSphere) },
  isphere: { text: `लाल गेंद वह आवेश है जो गाउसीय गोले के भीतर है। अंदर यह <i>r</i>³ के अनुसार बढ़ता है जबकि क्षेत्रफल <i>r</i>² के अनुसार बढ़ता है, इसलिए <i>E</i>, <i>r</i> के अनुसार बढ़ता है। बाहर यह <i>Q</i> पर रुक जाता है।`, facts: sphereFacts(M.iSphere) },
  nsphere: { text: `लाल गेंद भीतरी आवेश है, जो अब π<i>br</i>⁴ है: बाहरी कोशों में अधिक आवेश है, इसलिए यह <i>r</i>⁴ के अनुसार तेज़ी से बढ़ता है, और <i>E</i> = <i>q</i><sub>enc</sub>/(4π<i>r</i>²ε<sub>0</sub>), <i>r</i>² के अनुसार बढ़ता है।`, facts: sphereFacts(M.nSphere) },
  crod: { text: `धातु धुँधली हो जाती है। धातु के भीतर गाउसीय बेलन में कोई आवेश नहीं है। बाहर उसमें σ · 2π<i>RL</i> (लाल) आवेश है, और <i>E</i> · 2π<i>rL</i> = σ2π<i>RL</i>/ε<sub>0</sub> है।`, facts: rodFacts(M.cRod) },
  irod: { text: `लाल क्रोड गाउसीय बेलन के भीतर का आवेश है, जो <i>r</i> &lt; <i>R</i> के लिए ρπ<i>r</i>²<i>L</i> है। ε<sub>0</sub> और पार्श्व क्षेत्रफल 2π<i>rL</i> से भाग दीजिए: <i>E</i> = ρ<i>r</i>/2ε<sub>0</sub>।`, facts: rodFacts(M.iRod) },
  cage: { text: `धातु के भीतर खींचा गया एक गाउसीय गोला (बिंदीदार)। उस पर <i>E</i> = 0 है, इसलिए उसमें कुल आवेश शून्य है: भीतरी दीवार पर कोई आवेश नहीं और खोखले भाग में कोई क्षेत्र नहीं। सतह पर तीर उसके लंबवत हैं: − ओर अंदर की तरफ़, + ओर बाहर की तरफ़।`,
    facts: () => [["E<sub>0</sub>", `${f(M.CAGE.E0, 0)} N/C`], ["+ ध्रुव पर σ", `${f(M.cageSigma(1) * 1e9, 2)} nC/m²`], ["ध्रुव पर E = σ/ε<sub>0</sub>", `${f(M.cageSigma(1) / M.EPS0, 0)} N/C`], ["खोखले भाग में E", '0'], ["कोश पर नेट आवेश", '0']] },
};
