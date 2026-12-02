// Chapter 4, page by page (after the AP Physics 1 organizer, Unit 5). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC, BAR_COLORS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const ST = STATIONS;
const INK = COLOR.ink, BLUE = COLOR.blue, AMBER = COLOR.amberDark, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1, h = H) => P.t + (1 - (y - y0) / (y1 - y0)) * (h - P.t - P.b) };   // h: a chart may be shorter
function chart({ x0, x1, y0, y1, h: H = 170, series, xlabel, ylabel, marks = [], cursors = [], label, under = '', zero = false }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1, H);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// live energy bars on the left page (the pendulum): heights set in main.js
export const BARS = { x: 70, w: 64, gap: 46, base: 150, top: 20 };
const barChart = (key, items, Emax) => `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="ऊर्जा बार चार्ट, लाइव">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.top}" y2="${BARS.top}"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${f(Emax)} J</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  pull: { x0: 0, x1: 3.2, y0: 0, y1: 70 },
  toss: { x0: 0, x1: 1.25, y0: -10, y1: 10 },
  car: { x0: 0, x1: 8, y0: 0, y1: 25 },
  drop: { x0: 0, x1: 3, y0: 0, y1: 16 },
  spring: { x0: 0, x1: 0.5, y0: 0, y1: 25 },
  slide: { x0: 0, x1: 2.2, y0: 0, y1: 18 },
  lift: { x0: 0, x1: 4.2, y0: 0, y1: 250 },
  push: { x0: 0, x1: 4, y0: 0, y1: 20, h: 140 },
  beadU: { x0: 0, x1: 6, y0: 0, y1: 4, h: 125 },
  beadF: { x0: 0, x1: 6, y0: -2, y1: 2, h: 110 },
  bondU: { x0: 0.13, x1: 0.34, y0: -1.2, y1: 0.4, h: 135 },
};
const P0 = M.pull(M.PULL.run), XS = M.SPRING.xmax;

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "कार्य", sub: "दूरी पर लगा बल",
    body: `
      <p class="lede"><b>कार्य</b> वह ऊर्जा है जो किसी बल द्वारा किसी वस्तु में स्थानांतरित होती है या उससे बाहर जाती है। बल तभी कार्य करता है जब बल लगते समय वस्तु गति करे।</p>
      <div class="eq">${tex(String.raw`W = |F|\,|\Delta x| \cos\theta`)}</div>
      <p>θ बल और विस्थापन के बीच का कोण है। कार्य जूल में मापा जाता है: 1 J वह कार्य है जब 1 N का बल 1 m की दूरी तक लगे।</p>
      <p>एक रस्सी इस ${f(M.PULL.m, 1)} kg के डिब्बे को घर्षणरहित फ़र्श पर ${M.PULL.deg}° पर ${f(M.PULL.F, 0)} N के बल से खींचती है। गति की दिशा में केवल <i>F</i> cos θ = ${f(M.PULL.Fx, 1)} N है। <i>F</i> sin θ = ${f(M.PULL.Fy, 1)} N गति के लंबवत खींचता है और कोई कार्य नहीं करता। ${f(P0.x)} m में रस्सी ${f(P0.W, 1)} J कार्य करती है, जो क्षैतिज खिंचाव के ${f(M.PULL.F * P0.x, 1)} J से कम है।</p>
      <div class="charts">${chart({ ...R.pull, xlabel: "विस्थापन Δx (m)", ylabel: "रस्सी द्वारा किया गया कार्य (J)", cursors: [['pull']], label: "कार्य बनाम विस्थापन",
        series: [{ cls: 'trend', pts: [[0, 0], [3.2, M.PULL.F * 3.2]], tag: [1.7, M.PULL.F * 1.7 + 3, "θ = 0°"] }, { pts: [[0, 0], [3.2, M.PULL.Fx * 3.2]], tag: [2.45, M.PULL.Fx * 2.45 - 13, "θ = 30°"] }] })}</div>
      <p class="hintline">खिंचाव को बाँटने के लिए डिब्बे पर क्लिक कीजिए। तीर: ${SC.pull.F * 100} cm प्रति न्यूटन।</p>`,
    cam: { target: [ST.pull + 0.75, 0.6, 0], az: -20, el: 12, dist: 17 }, lit: 'pull', scene: 'pull', look: {},
    fig: "30° पर खिंचाव",
  },
  {
    kicker: '4.1', title: "धनात्मक और ऋणात्मक कार्य", sub: "गति की दिशा में या उसके विपरीत",
    body: `
      <p class="lede">गति की दिशा में लगा बल (θ &lt; 90°) <b>धनात्मक</b> कार्य करता है: वस्तु की गतिज ऊर्जा बढ़ती है। गति के विपरीत लगा बल (θ &gt; 90°) <b>ऋणात्मक</b> कार्य करता है: वस्तु की गतिज ऊर्जा घटती है।</p>
      <p>${f(M.TOSS.m)} kg की गेंद को ${f(M.TOSS.v0, 1)} m/s से ऊपर फेंका गया: ऊपर जाते समय गुरुत्व गति के विपरीत है (θ = 180°) और शीर्ष तक, जहाँ गेंद रुक जाती है, ${f(-M.TOSS.m * M.G * M.TOSS.h, 1)} J कार्य करता है। नीचे गिरते समय (θ = 0°) गुरुत्व वे ${f(M.TOSS.m * M.G * M.TOSS.h, 1)} J लौटा देता है। बार जुड़कर बराबर होते हैं: <i>K</i><sub>0</sub> + <i>W</i><sub>g</sub> = <i>K</i>।</p>
      <div class="charts">${chart({ ...R.toss, zero: true, xlabel: "समय (s)", ylabel: "ऊर्जा (J)", cursors: [['tossK', BLUE], ['tossW']], label: "समय के साथ गतिज ऊर्जा और गुरुत्व द्वारा किया गया कार्य",
        series: [{ color: BLUE, pts: samples(40, 0, M.TOSS.run, t => M.toss(t).K), tag: [0.02, 7.2, 'K'] }, { pts: samples(40, 0, M.TOSS.run, t => M.toss(t).Wg), tag: [0.5, -9.6, "गुरुत्वाकर्षण द्वारा किया गया कार्य"] }] })}</div>
      <p class="hintline">तीर: <b>v</b> ${SC.toss.v * 100} cm प्रति m/s, <i>F</i><sub>g</sub> ${SC.toss.F * 100} cm/N। बार: ${SC.toss.E * 100} cm/J।</p>`,
    cam: { target: [ST.toss + 0.8, 1.25, 0], az: -16, el: 7, dist: 12 }, lit: 'toss', scene: 'toss', look: {},
    fig: "गुरुत्व के विरुद्ध ऊपर, गुरुत्व की दिशा में नीचे",
  },
  {
    kicker: '4.2', title: "वे बल जो कार्य नहीं करते", sub: "गति के लंबवत",
    body: `
      <p class="lede">विस्थापन से 90° पर लगा बल कोई कार्य नहीं करता, क्योंकि cos 90° = 0। यह गति की दिशा बदल सकता है, पर चाल कभी नहीं।</p>
      <p>${f(M.WHIRL.m)} kg की गेंद ${f(M.WHIRL.r, 1)} m की डोरी से बँधी चिकनी मेज़ पर ${f(M.WHIRL.v, 1)} m/s से वृत्त में घूमती है। डोरी उसे केंद्र की ओर <i>T</i> = ${f(M.WHIRL.T, 1)} N से खींचती है, जो हमेशा वेग के लंबवत है। उसकी गतिज ऊर्जा ${f(M.WHIRL.K)} J ही रहती है।</p>
      <p>वृत्तीय कक्षा में उपग्रह भी ऐसा ही है: गुरुत्व ग्रह की ओर है, वेग के लंबवत, इसलिए गुरुत्व उस पर कोई कार्य नहीं करता। समतल फ़र्श पर अभिलंब बल भी ऐसा ही है।</p>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: -10, y1: 10, zero: true, xlabel: "कोण θ (°)", ylabel: "1 m पर 10 N द्वारा किया गया कार्य (J)", label: "कार्य बनाम कोण",
        series: [{ pts: samples(60, 0, 180, d => M.work(10, 1, d)) }, { cls: 'trend', pts: [], tag: [20, 2.5, 'positive'] }, { cls: 'trend', pts: [], tag: [120, -8, 'negative'] }], marks: [[90, 0, "90° पर शून्य", 8, -8]] })}</div>
      <p class="hintline">पहले के क्षण देखने के लिए गेंद पर क्लिक कीजिए। <b>v</b>: ${SC.whirl.v * 100} cm प्रति m/s; <i>T</i>: ${SC.whirl.F * 100} cm/N।</p>`,
    cam: { target: [ST.whirl, 0.1, 0], az: -14, el: 36, dist: 8.8 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "वेग के लंबवत तनाव",
  },
  {
    kicker: '4.3', title: "गतिज ऊर्जा", sub: "कार्य-ऊर्जा प्रमेय",
    body: `
      <p class="lede"><b>गतिज ऊर्जा</b> गति की ऊर्जा है, ${tex.inline(String.raw`K = \tfrac12 mv^2`)}। यह अदिश है, जूल में मापी जाती है और कभी ऋणात्मक नहीं होती।</p>
      <p><b>कार्य–ऊर्जा प्रमेय</b>: नेट कार्य गतिज ऊर्जा में परिवर्तन के बराबर होता है।</p>
      <div class="eq">${tex(String.raw`W_\text{net} = \Delta K = \tfrac12 mv_f^2 - \tfrac12 mv_0^2`)}</div>
      <p>सड़क इस ${M.CAR.m} kg की कार को ${f(M.CAR.F / 1000, 1)} kN के बल से आगे धकेलती है (अवरोध की उपेक्षा)। ${f(M.car(M.CAR.run).x)} m के बाद यह ${f(M.car(M.CAR.run).Wnet / 1000)} kJ कार्य कर चुकी होती है, और कार ${f(M.car(M.CAR.run).v, 1)} m/s से चलती है: ${tex.inline(String.raw`\tfrac12 \times ${M.CAR.m} \times ${f(M.car(M.CAR.run).v, 1)}^2 = ${f(M.car(M.CAR.run).K / 1000)}\ \text{kJ}`)}। दोनों बार साथ-साथ बढ़ते हैं।</p>
      <div class="charts">${chart({ ...R.car, xlabel: "दूरी (m)", ylabel: "K = W_net (kJ)", cursors: [['car', BLUE]], label: "गतिज ऊर्जा बनाम दूरी",
        series: [{ color: BLUE, pts: [[0, 0], [8, M.CAR.F * 8 / 1000]], tag: [3.2, M.CAR.F * 3.2 / 1000 + 3, "ढाल = F = 3.0 kN"] }] })}</div>
      <p class="hintline">कार पर क्लिक कीजिए: भार और अभिलंब बल कोई कार्य नहीं करते। तीर: 25 cm प्रति kN। बार: 7.5 cm प्रति kJ।</p>`,
    cam: { target: [ST.car + 4.6, 1.0, 0], az: -16, el: 12, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "नेट कार्य अंदर, गतिज ऊर्जा बाहर",
  },
  {
    kicker: '4.4', title: "गुरुत्वीय स्थितिज ऊर्जा", sub: "ऊँचाई की ऊर्जा",
    body: `
      <p class="lede"><b>स्थितिज ऊर्जा</b> संचित ऊर्जा है जो स्थिति पर निर्भर करती है। पृथ्वी की सतह के पास</p>
      <div class="eq">${tex(String.raw`U_g = mg\Delta y`)}</div>
      <p>जहाँ Δ<i>y</i> उस स्थान से मापा जाता है जिसे आप <i>U</i><sub>g</sub> = 0 चुनते हैं। यह वस्तु को गुरुत्व के विरुद्ध वहाँ उठाने के लिए आवश्यक न्यूनतम कार्य के बराबर है।</p>
      <p>इस ${f(M.DROP.m)} kg की गेंद को ${f(M.DROP.h, 1)} m से छोड़ा गया: <i>U</i><sub>g</sub> = ${f(M.DROP.E, 1)} J, <i>K</i> = 0। गिरते समय <i>U</i><sub>g</sub> बदलकर <i>K</i> बनती है; धरती पर पहुँचने से ठीक पहले <i>K</i> = ${f(M.DROP.E, 1)} J, इसलिए <i>v</i> = ${f(Math.sqrt(2 * M.G * M.DROP.h))} m/s। ऊँचाई से छोड़ने पर <i>U</i><sub>g0</sub> = <i>K</i><sub>f</sub>।</p>
      <div class="charts">${chart({ ...R.drop, xlabel: "भूमि से ऊँचाई (m)", ylabel: "ऊर्जा (J)", cursors: [['dropU', AMBER], ['dropK', BLUE]], label: "ऊँचाई के साथ स्थितिज और गतिज ऊर्जा",
        series: [{ cls: 'trend', pts: [[0, M.DROP.E], [3, M.DROP.E]], tag: [1.25, M.DROP.E - 1, 'E'] }, { color: AMBER, pts: [[0, 0], [3, M.DROP.E]], tag: [2.2, 8.5, "U<tspan dy=\"3\" font-size=\"8\">g</tspan>"] }, { color: BLUE, pts: [[0, M.DROP.E], [3, 0]], tag: [0.35, 10.0, 'K'] }] })}</div>
      <p class="hintline">शून्य स्तर खिसकाने के लिए गेंद पर क्लिक कीजिए। बार: ${SC.drop.E * 100} cm प्रति जूल।</p>`,
    cam: { target: [ST.drop + 0.7, 1.5, 0], az: -14, el: 6, dist: 14 }, lit: 'drop', scene: 'drop', look: {},
    fig: "ऊँचाई से चाल बनती है",
  },
  {
    kicker: '4.5', title: "स्प्रिंग की स्थितिज ऊर्जा", sub: "हुक का नियम",
    body: `
      <p class="lede">स्प्रिंग अपनी प्राकृतिक लंबाई की ओर वापस धकेलती है, जितनी अधिक दबाई या खींची जाए उतने अधिक बल से।</p>
      <table class="data eqs"><tr><td>${tex.inline(String.raw`F_s = -k\Delta x`)}</td><td>Δx के विपरीत; <i>k</i> N/m में</td></tr><tr><td>${tex.inline(String.raw`U_s = \tfrac12 k\Delta x^2`)}</td><td>संचित ऊर्जा</td></tr></table>
      <p><i>k</i> = ${M.SPRING.k} N/m के साथ, ${f(M.SPRING.m, 1)} kg का गुटका (<i>K</i> = ${f(M.SPRING.E, 1)} J) Δ<i>x</i> = ${f(XS)} m पर रुकता है: सारी ${f(M.SPRING.E, 1)} J संचित होती है, फिर लौटा दी जाती है। कार्य <b>बल–विस्थापन ग्राफ़ के नीचे का क्षेत्रफल</b> है; <i>kx</i> के नीचे यह एक त्रिभुज है, ${tex.inline(String.raw`\tfrac12 \cdot \Delta x \cdot k\Delta x`)}।</p>
      <div class="charts">${chart({ ...R.spring, xlabel: "संपीडन Δx (m)", ylabel: "स्प्रिंग बल (N)", cursors: [['spring']], label: "संपीडन के साथ स्प्रिंग बल, जहाँ छायांकित क्षेत्रफल संचित ऊर्जा के बराबर है",
        under: `<path data-area="spring" style="fill:${BAR_COLORS.U};opacity:.45" d=""/>`, series: [{ pts: [[0, 0], [0.5, M.SPRING.k * 0.5]] }] })}</div>
      <p class="live" id="springlive"></p>
      <p class="hintline">घर्षणरहित। तीर: ${SC.spring.F * 100} cm/N। बार: ${SC.spring.E * 100} cm/J।</p>`,
    cam: { target: [ST.spring - 0.05, 0.6, 0], az: -14, el: 20, dist: 14 }, lit: 'spring', scene: 'spring', look: {},
    fig: "स्प्रिंग को दबाना",
  },
  {
    kicker: "4.6 · AP Physics C", title: "परिवर्ती बल द्वारा किया गया कार्य", sub: "F(x) के नीचे का क्षेत्रफल",
    body: `
      <p class="lede">जब बल रास्ते में बदलता है, तो पथ को पतली पट्टियों में काटिए, हर एक के लिए <i>F</i>Δ<i>x</i> जोड़िए, और पट्टियों को छोटा करते जाइए। यह योग <b>F(x) ग्राफ़ के नीचे का क्षेत्रफल</b> बन जाता है:</p>
      <div class="eq">${tex(String.raw`W = \lim \sum F(x_i)\,\Delta x = \int F(x)\,dx`)}</div>
      <p>चिकने फर्श पर रखे ${f(M.PUSH.m, 1)} kg के crate को ${tex.inline(String.raw`F = F_0\left(1 - \frac{x}{L}\right)\left(1 + \frac{2x}{L}\right)`)} मिलता है, ${M.PUSH.F0} N जो <i>L</i> = ${f(M.PUSH.L, 1)} m पर घटकर 0 हो जाता है। समाकलन करने पर ${tex.inline(String.raw`W = \tfrac56 F_0 L = ${f(M.PUSH.W, 1)}\ \text{J}`)}, जो पूरा गतिज ऊर्जा है।</p>
      <div class="charts">${chart({ ...R.push, xlabel: "स्थिति x (m)", ylabel: "धक्का F(x) (N)", cursors: [['push']], label: "स्थिति के साथ धक्का, संदूक तक का क्षेत्रफल छायांकित और छह पट्टियाँ रेखांकित",
        under: `<path data-area="push" style="fill:${COLOR.mid};opacity:.35" d=""/>` + Array.from({ length: 6 }, (_, i) => { const dx = M.PUSH.L / 6, x = i * dx, F = M.pushF(x + dx / 2), X = v => CH.sx(v, R.push.x0, R.push.x1), Y = v => CH.sy(v, R.push.y0, R.push.y1, R.push.h); return `<rect class="trend" x="${X(x)}" y="${Y(F)}" width="${X(dx) - X(0)}" height="${Y(0) - Y(F)}"/>`; }).join(''),
        series: [{ pts: [...samples(60, 0, M.PUSH.L, M.pushF), [R.push.x1, 0]] }] })}</div>
      <p class="hintline">6 पट्टियाँ (बिंदीदार) ${f(M.pushStrips(6))} J; 64 पट्टियाँ ${f(M.pushStrips(64), 3)} J। ${SC.push.F * 100} cm/N।</p>`,
    cam: { target: [ST.push + 0.1, 0.8, 0], az: -12, el: 9, dist: 14.5 }, lit: 'push', scene: 'push', look: {},
    fig: "कार्य F(x) के नीचे का क्षेत्रफल है",
  },
  {
    kicker: '4.7', title: "ऊर्जा संरक्षण", sub: "यांत्रिक ऊर्जा स्थिर रहती है",
    body: `
      <p class="lede">यांत्रिक ऊर्जा, <i>E</i> = <i>K</i> + <i>U</i><sub>g</sub> + <i>U</i><sub>s</sub>, तब स्थिर रहती है जब घर्षण या अवरोध न हो।</p>
      <div class="eq">${tex(String.raw`U_{g0} + U_{s0} + K_0 = U_{gf} + U_{sf} + K_f`)}</div>
      <p>${f(M.PEND.L, 1)} m की डोरी पर ${f(M.PEND.m, 1)} kg का गोलक ${M.PEND.deg0}° से छोड़ा गया। सिरों पर यह पूरी तरह <i>U</i><sub>g</sub> है, ${f(M.PEND.E)} J। तल पर यह पूरी तरह <i>K</i> है, ${f(Math.sqrt(2 * M.PEND.E / M.PEND.m))} m/s की चाल से। डोरी गति के लंबवत खींचती है और कोई कार्य नहीं करती। सुझाव: पहले शून्य वाले पद खोजिए (सिरों पर <i>v</i> = 0, तल पर Δ<i>y</i> = 0)।</p>
            <div class="charts">${barChart('pend', [['K', 'K', BAR_COLORS.K], ['U', "U<tspan dy=\"3\" font-size=\"8\">g</tspan>", BAR_COLORS.U], ['E', 'E', BAR_COLORS.E]], M.PEND.E)}</div>
      <p class="hintline">भार को बाँटने के लिए गोलक पर क्लिक कीजिए। तीर: ${SC.pendulum.F * 100} cm/N। बार: ${SC.pendulum.E * 100} cm/J।</p>`,
    cam: { target: [ST.pendulum + 0.7, 1.8, 0], az: -10, el: 6, dist: 14 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: "K और U आपस में बदलते हैं",
  },
  {
    kicker: "4.8 · AP Physics C", title: "स्थितिज ऊर्जा से बल", sub: "U की ढाल का ऋणात्मक",
    body: `
      <p class="lede">चूँकि ${tex.inline(String.raw`dW = F\,dx = -dU`)}, संरक्षी बल <i>U</i>(<i>x</i>) की <b>ढाल का ऋण</b> होता है: यह ढलान के नीचे की ओर होता है, और जहाँ <i>U</i> समतल है वहाँ शून्य होता है।</p>
      <div class="eq">${tex(String.raw`F_x = -\frac{dU}{dx}`)}</div>
      <p>चिकने तार पर ${f(M.BEAD.m)} kg का मनका, <i>x</i> तार के अनुदिश मापा गया: <i>U</i> = <i>mgh</i>(<i>x</i>)।</p>
      <div class="charts">${chart({ ...R.beadU, xlabel: "तार के अनुदिश x (m)", ylabel: "U (J) और उसकी स्पर्श रेखा", cursors: [['beadU']], label: "तार के अनुदिश स्थितिज ऊर्जा, मनके पर स्पर्श रेखा के साथ",
        under: `<line data-tangent="bead" class="curve" style="stroke:${COLOR.red};stroke-width:1.3"/>`,
        series: [{ cls: 'trend', pts: [[0, M.BEAD.E], [R.beadU.x1, M.BEAD.E]], tag: [5.3, M.BEAD.E - 0.55, 'E'] }, { pts: samples(120, 0, M.BEAD.len, M.beadU) }] })}
        ${chart({ ...R.beadF, zero: true, xlabel: "तार के अनुदिश x (m)", ylabel: "F = −dU/dx (N)", cursors: [['beadF']], label: "तार के अनुदिश बल",
        series: [{ pts: samples(120, 0, M.BEAD.len, M.beadF) }], marks: [[M.BEAD.stable, 0, 'stable', -16, 14], [M.BEAD.unstable, 0, 'unstable', 6, -6]] })}</div>
      <p class="hintline">स्पर्श रेखा के लिए मनके पर क्लिक कीजिए। ${SC.bead.F * 100} cm/N।</p>`,
    cam: { target: [ST.bead - 0.1, 0.85, 0], az: -10, el: 8, dist: 14.5 }, lit: 'bead', scene: 'bead', look: {},
    fig: "U ग्राफ़ पर नीचे की ओर",
  },
  {
    kicker: "4.9 · AP Physics C", title: "ऊर्जा आरेख", sub: "वर्तन बिंदु और साम्यावस्था",
    body: `
      <p class="lede">कुल ऊर्जा <i>E</i> पर एक रेखा खींचिए: <i>U</i>(<i>x</i>) के ऊपर का अंतर <i>K</i> है। कण <b>वर्तन बिंदुओं</b> पर लौट जाता है, जहाँ <i>U</i> = <i>E</i>।</p>
      <table class="data eqs"><tr><td>स्थायी</td><td>U न्यूनतम, ${tex.inline(String.raw`U'' > 0`)}: F वापस धकेलता है</td></tr><tr><td>अस्थायी</td><td>U अधिकतम, ${tex.inline(String.raw`U'' < 0`)}: F दूर धकेलता है (उभार)</td></tr><tr><td>उदासीन</td><td>U समतल: कोई बल नहीं (तार का दायाँ सिरा)</td></tr></table>
      <p>एक हल्का परमाणु भारी परमाणु से बँधा है, <i>E</i> = ${f(M.BOND.E / M.EV, 1)} eV पर। तल के पास गर्त स्प्रिंग की तरह काम करता है, <i>k</i> = <i>U</i>″:</p>
      <div class="eq">${tex(String.raw`\omega^2 = \frac{U''(x_0)}{m} \;\rightarrow\; T = ${f(2 * Math.PI / M.BOND.w * 1e15, 1)}\ \text{fs}`)}</div>
      <div class="charts">${chart({ ...R.bondU, xlabel: "पृथक्करण r (nm)", ylabel: "U (eV)", cursors: [['bondU']], zero: true, label: "कुल ऊर्जा रेखा और वर्तन बिंदुओं के साथ आबंध की स्थितिज ऊर्जा",
        series: [{ cls: 'trend', pts: [[R.bondU.x0, M.BOND.E / M.EV], [R.bondU.x1, M.BOND.E / M.EV]], tag: [0.315, M.BOND.E / M.EV + 0.06, 'E'] }, { pts: samples(120, 0.1355, R.bondU.x1, r => M.bondU(r * 1e-9) / M.EV) }],
        marks: [[M.BOND.r1 * 1e9, M.BOND.E / M.EV, 'turn', -32, 4], [M.BOND.r2 * 1e9, M.BOND.E / M.EV, 'turn', 6, 14]] })}</div>
      <p class="hintline">0.1 nm = 1 m खींचा गया, <i>F</i> ${SC.bond.F * 100} cm/nN, ${(() => { const [a, e] = (1 / (M.SLOW * M.BOND.tscale)).toExponential(1).split('e+'); return `${a}×10<sup>${e}</sup>`; })()}× धीमा।</p>`,
    cam: { target: [ST.bond - 0.45, 1.25, 0], az: -10, el: 6, dist: 12.5 }, lit: 'bond', scene: 'bond', look: {},
    fig: "कूप में एक कण",
  },
  {
    kicker: '4.10', title: "जब ऊर्जा संरक्षित नहीं होती", sub: "घर्षण ऊर्जा को ऊष्मा में बदलता है",
    body: `
      <p class="lede">घर्षण और अवरोध <b>प्रतिरोधी</b> बल हैं। ये गति के विपरीत लगते हैं, इसलिए इनका कार्य हमेशा ऋणात्मक होता है। जो यांत्रिक ऊर्जा ये हटाते हैं वह ऊष्मीय ऊर्जा बन जाती है।</p>
      <div class="eq">${tex(String.raw`E_\text{mech,i} = E_\text{mech,f} + |W_\text{resistive}|`)}</div>
      <p>${f(M.SLIDE.m, 1)} kg का गुटका खुरदरे फ़र्श पर ${f(M.SLIDE.v0, 1)} m/s से फिसलता है। μ<sub>k</sub> = ${f(M.SLIDE.mu)} के साथ घर्षण <i>f</i> = μ<sub>k</sub><i>mg</i> = ${f(M.SLIDE.f)} N है। यह ${f(M.SLIDE.d)} m के बाद रुकता है: |<i>W</i><sub>f</sub>| = <i>f</i>·<i>d</i> = ${f(M.SLIDE.E, 1)} J, यानी इसकी पूरी <i>K</i>। <i>E</i><sub>mech</sub> घटकर शून्य हो जाती है; ऊष्मा सहित कुल ऊर्जा कभी नहीं बदलती।</p>
      <div class="charts">${chart({ ...R.slide, xlabel: "फिसलने की दूरी (m)", ylabel: "ऊर्जा (J)", cursors: [['slideK', BLUE], ['slideT', GREY]], label: "दूरी के साथ गतिज और ऊष्मीय ऊर्जा",
        series: [{ cls: 'trend', pts: [[0, M.SLIDE.E], [M.SLIDE.d, M.SLIDE.E]], tag: [0.85, M.SLIDE.E - 0.2, 'total'] }, { color: BLUE, pts: [[0, M.SLIDE.E], [M.SLIDE.d, 0]], tag: [0.2, 11.5, 'K'] }, { color: GREY, pts: [[0, 0], [M.SLIDE.d, M.SLIDE.E]], tag: [1.45, 8.0, 'thermal'] }] })}</div>
      <p class="hintline">गुटके पर क्लिक कीजिए। तीर: ${SC.slide.F * 100} cm/N। बार: ${SC.slide.E * 100} cm/J।</p>`,
    cam: { target: [ST.slide + 0.3, 0.55, 0], az: -16, el: 12, dist: 14 }, lit: 'slide', scene: 'slide', look: {},
    fig: "गतिज ऊर्जा ऊष्मा बन जाती है",
  },
  {
    kicker: '4.11', title: "शक्ति", sub: "कार्य कितनी तेज़ी से होता है",
    body: `
      <p class="lede"><b>शक्ति</b> कार्य करने की दर है, या ऊर्जा को एक रूप से दूसरे रूप में बदलने की दर। यह वाट में मापी जाती है: 1 W = 1 J/s, और 1 अश्वशक्ति = ${M.HP} W।</p>
      <div class="eq">${tex(String.raw`P = \frac{W}{t} = \frac{F\Delta x}{t} = Fv`)}</div>
      <p>दोनों ${M.LIFT.m} kg के संदूक ${f(M.LIFT.h, 1)} m स्थिर चाल से ऊपर उठते हैं, इसलिए प्रत्येक रस्सी <i>T</i> = <i>mg</i> = ${f(M.LIFT.W, 0)} N से खींचती है और ${f(M.LIFT.work, 0)} J कार्य करती है। तेज़ वाला ${f(M.LIFT.tFast, 1)} s लेता है: ${f(M.LIFT.Pfast, 0)} W। धीमा वाला ${f(M.LIFT.tSlow, 1)} s लेता है: ${f(M.LIFT.Pslow, 0)} W। कार्य समान, शक्ति दोगुनी। चाल और समय दिए हों तो ${tex.inline(String.raw`P = \frac{\Delta E}{t}`)} अक्सर सबसे तेज़ तरीका है।</p>
            <div class="charts">${chart({ ...R.lift, xlabel: "समय (s)", ylabel: "किया गया कार्य (J)", cursors: [['liftF'], ['liftS']], label: "कार्य बनाम समय, तेज़ और धीमा",
        series: [{ pts: [[0, 0], [M.LIFT.tFast, M.LIFT.work], [4.2, M.LIFT.work]], tag: [0.25, 160, "तेज़: ढाल 98 W"] }, { cls: 'trend', pts: [[0, 0], [M.LIFT.tSlow, M.LIFT.work]], tag: [2.45, 95, "धीमा: 49 W"] }] })}</div>
      <p class="hintline">छोटा-सा आरंभ और रुकना अनदेखा किया गया है। तीर: ${SC.lift.F * 100} cm प्रति न्यूटन।</p>`,
    cam: { target: [ST.lift, 1.7, 0], az: -12, el: 6, dist: 14 }, lit: 'lift', scene: 'lift', look: {},
    fig: "समान कार्य, आधा समय",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  pull: { text: `खिंचाव दो भागों में बँट जाता है (धूसर)। <i>F</i> cos θ विस्थापन की दिशा में है और पूरा कार्य करता है। <i>F</i> sin θ सीधे ऊपर की ओर है, गति से 90° पर, और कोई कार्य नहीं करता: यह केवल फ़र्श के ऊपर की ओर बल को कम करता है। रस्सी का कार्य डिब्बे की गतिज ऊर्जा के बराबर है, क्योंकि और कोई बल कार्य नहीं करता।`,
    facts: s => { const r = M.pull(s.pull.t); return [["F cos θ (Δx के अनुदिश)", `${f(M.PULL.Fx)} N`], ["F sin θ (लंबवत)", `${f(M.PULL.Fy)} N, कोई कार्य नहीं`], ["Δx", `${f(r.x)} m`], ["W = F Δx cos θ", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`]]; } },
  toss: { text: `भार और वेग के बीच के कोण को देखिए। ऊपर जाते समय वे विपरीत होते हैं (180°): गुरुत्व का कार्य ऋणात्मक होता है और K पट्टी घटती है। नीचे आते समय वे एक ही दिशा में होते हैं (0°): कार्य धनात्मक होता है और K फिर बढ़ता है। हर क्षण K = K<sub>0</sub> + W<sub>g</sub>।`,
    facts: s => { const r = M.toss(s.toss.t); return [['height', `${f(r.y)} m`], ['velocity', `${f(r.v)} m/s`], ["अब तक गुरुत्व द्वारा W", `${f(r.Wg)} J`], ["K = K₀ + W_g", `${f(M.toss(0).K)} + (${f(r.Wg)}) = ${f(r.K)} J`]]; } },
  whirl: { text: `पहले के क्षण, एक चौथाई चक्कर के अंतर पर: हर क्षण तनाव (खूँटी की ओर) और वेग (वृत्त के अनुदिश) 90° पर मिलते हैं। किसी भी छोटे चरण में विस्थापन <b>v</b> के अनुदिश होता है, इसलिए T·Δx·cos 90° = 0। भार और मेज़ का आरोपित बल ऊर्ध्वाधर हैं और वे भी कोई कार्य नहीं करते।`,
    facts: () => [["तनाव T", `${f(M.WHIRL.T)} N`], ["T और v के बीच का कोण", '90°'], ["T द्वारा किया गया कार्य", "0 J"], ['speed', `${f(M.WHIRL.v)} m/s, स्थिर`], ['K', `${f(M.WHIRL.K)} J, स्थिर`]] },
  car: { text: `भार और अभिलंब बल ऊर्ध्वाधर हैं, गति से 90° पर, इसलिए वे कोई कार्य नहीं करते और अलग रख दिए गए हैं। Δx के अनुदिश केवल सड़क का धक्का लगता है, और वही नेट बल (लाल) भी है। उसका कार्य F·Δx ही गतिज ऊर्जा में पूरा परिवर्तन है।`,
    facts: s => { const r = M.car(s.car.t); return [["F (सड़क, आगे की ओर)", `${f(M.CAR.F / 1000)} kN`], ["Δx", `${f(r.x)} m`], ["W_net = F Δx", `${f(r.Wnet / 1000)} kJ`], ['v', `${f(r.v)} m/s`], ["K = ½mv²", `${f(r.K / 1000)} kJ`]]; } },
  drop: { text: `शून्य को ${f(M.DROP.ref2, 1)} m ऊपर ले जाइए, तो U<sub>g</sub> का हर मान mg × ${f(M.DROP.ref2, 1)} = ${f(M.DROP.m * M.G * M.DROP.ref2)} J घट जाता है। नए शून्य के नीचे U<sub>g</sub> ऋणात्मक होती है। पर गिरने के दौरान U<sub>g</sub> का <i>परिवर्तन</i> वही रहता है, इसलिए अनुमानित चाल भी वही रहती है। जिस शून्य से गणना सबसे आसान हो, उसे चुनिए।`,
    facts: s => { const r = M.drop(s.drop.t), m = M.DROP.m * M.G; return [['height', `${f(r.y)} m`], ["U_g, भूमि पर शून्य", `${f(r.U)} J`], [`U_g, शून्य ${f(M.DROP.ref2, 1)} m पर`, `${f(m * (r.y - M.DROP.ref2))} J`], ["छोड़ने के बाद से ΔU_g", `दोनों तरह ${f(r.U - M.DROP.E)} J`], ['K', `${f(r.K)} J`]]; } },
  spring: { text: `धूसर तीर संपीडन Δx है, जो स्प्रिंग की प्राकृतिक लंबाई से नापा गया है। स्प्रिंग बल F<sub>s</sub> = −kΔx विपरीत दिशा में लगता है। जैसे-जैसे गुटका धीमा होता है, उसकी K पट्टी खाली होकर U<sub>s</sub> पट्टी में भरती जाती है; पूर्ण संपीडन पर सब कुछ U<sub>s</sub> होता है। कुल ऊर्जा कभी नहीं बदलती।`,
    facts: s => { const r = M.spring(s.spring.t); return [["संपीडन Δx", `${f(r.x, 3)} m`], ["F_s = −kΔx", `${f(r.F)} N`], ["U_s = ½kΔx²", `${f(r.U)} J`], ["K = ½mv²", `${f(r.K)} J`], ["K + U_s", `${f(r.K + r.U)} J`]]; } },
  push: { text: `F(x) के नीचे का क्षेत्रफल ${6} पट्टियों में बँटता है। हर पट्टी F(x<sub>i</sub>)·Δx है, यानी एक छोटे चरण का कार्य जिसमें धक्का लगभग नहीं बदलता। उनका योग, ${f(M.pushStrips(6))} J, समाकल ${f(M.PUSH.W)} J के पहले से ही पास है; पतली पट्टियाँ यह अंतर घटा देती हैं। फ़र्श समतल और चिकना है, इसलिए भार और अभिलंब बल कोई कार्य नहीं करते और पूरा क्षेत्रफल गतिज ऊर्जा है।`,
    facts: s => { const r = M.push(s.push.t); return [['x', `${f(r.x)} m`], ['F(x)', `${f(r.F)} N`], ["अब तक W = ∫F dx", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`], ["6 पट्टियों का योग, पूरा धक्का", `${f(M.pushStrips(6))} J`], ["∫₀ᴸ F dx", `${f(M.PUSH.W)} J`]]; } },
  bead: { text: `बिंदुदार रेखा तार की स्पर्श रेखा है। गुरुत्व दो भागों में बँटता है: तार के अनुदिश mg sin θ, और उसके आर-पार का भाग, जिसे तार का बल सँभाल लेता है। चूँकि U = mgh और तार के अनुदिश dh/dx = sin θ है, इसलिए अनुदिश भाग ठीक −dU/dx है। घाटी के तल और टीले के शीर्ष पर स्पर्श रेखा समतल होती है: कोई बल नहीं, साम्यावस्था।`,
    facts: s => { const r = M.bead(s.bead.t); return [["तार के अनुदिश x", `${f(r.x)} m`], ["U = mgh", `${f(r.U)} J`], ["dU/dx (ढाल)", `${f(r.slope)} J/m`], ["F = −dU/dx", `${f(r.F)} N`], ["K + U", `${f(r.K + r.U, 3)} J`]]; } },
  bond: { text: `बंध एक लेनार्ड-जोन्स मॉडल है, U = ε[(r<sub>0</sub>/r)¹² − 2(r<sub>0</sub>/r)⁶], r<sub>0</sub> = ${f(M.BOND.r0 * 1e9)} nm; भारी परमाणु लगभग नहीं हिलता। भूतिया चित्र वर्तन बिंदुओं को दर्शाते हैं, जहाँ U = E और परमाणु रुक जाता है। नीला बिंदुदार परवलय ½k(r − r<sub>0</sub>)² है, जहाँ k = U″(r<sub>0</sub>) = ${f(M.BOND.k, 0)} N/m: यह कूप के तल पर ठीक बैठता है, इसीलिए छोटे कंपन सरल आवर्त होते हैं, ω² = U″/m के साथ। ऊपर वास्तविक कूप असममित है, भीतर खड़ी ढाल और बाहर कोमल, इसलिए यह दोलन धीमा है और अधिक समय खिंचा रहता है।`,
    facts: s => { const r = M.bond(s.bond.t); return [['r', `${f(r.r * 1e9, 4)} nm`], ['U', `${f(r.U / M.EV, 3)} eV`], ["K = E − U", `${f(r.K / M.EV, 3)} eV`], ["F = −dU/dr", `${f(r.F * 1e9)} nN`], ["k = U″(r₀)", `${f(M.BOND.k, 0)} N/m`], ["T छोटा / यह दोलन", `${f(2 * Math.PI / M.BOND.w * 1e15)} / ${f(M.BOND.period * 1e15)} fs`]]; } },
  pendulum: { text: `भार mg sin θ में बँटता है, पथ के अनुदिश, और mg cos θ, डोरी के अनुदिश। केवल mg sin θ कार्य करता है: ऊपर जाते समय गोलक को धीमा और नीचे आते समय तेज़ करता है। तनाव और mg cos θ गति के आर-पार हैं और कोई कार्य नहीं करते, इसीलिए K + U<sub>g</sub> स्थिर रहता है।`,
    facts: s => { const r = M.pendulum(s.pendulum.t); return [["कोण θ", `${f(r.th * 180 / Math.PI, 1)}°`], ["mg sin θ (पथ के अनुदिश)", `${f(r.Ftan)} N`], ["तनाव T", `${f(r.T)} N, कोई कार्य नहीं`], ['K', `${f(r.K)} J`], ['U_g', `${f(r.U)} J`], ["K + U_g", `${f(r.K + r.U)} J`]]; } },
  slide: { text: `भार और अभिलंब बल कोई कार्य नहीं करते और अलग रखे गए हैं। घर्षण गति के अनुदिश एकमात्र बल है और वह पीछे की ओर लगता है: θ = 180°, इसलिए उसका कार्य −f·Δx है। यही ऋणात्मक कार्य खोई हुई गतिज ऊर्जा के बराबर है, और वह गुटके और फ़र्श में ऊष्मा के रूप में प्रकट होती है।`,
    facts: s => { const r = M.slide(s.slide.t); return [["घर्षण f = μk mg", `${f(M.SLIDE.f)} N`], ["Δx", `${f(r.x)} m`], ["W_f = −f Δx", `${f(r.Wf)} J`], ['K', `${f(r.K)} J`], ["ऊष्मीय ऊर्जा", `${f(r.Eth)} J`], ["K + ऊष्मीय", `${f(r.K + r.Eth)} J`]]; } },
  lift: { text: `धूसर तीर हर क्रेट की ऊँचाई Δy में वृद्धि हैं। स्थिर चाल पर रस्सी का खिंचाव भार के बराबर होता है, इसलिए हर रस्सी W = mgΔy कार्य करती है। बराबर ऊँचाई का अर्थ बराबर कार्य; तेज़ क्रेट आधे समय में पहुँचता है, इसलिए उसकी रस्सी दोगुनी शक्ति देती है।`,
    facts: s => { const a = M.lift(s.lift.t, M.LIFT.vFast), b = M.lift(s.lift.t, M.LIFT.vSlow); return [["T = mg", `${f(M.LIFT.W, 1)} N`], ["तेज़: अब तक का कार्य", `${f(a.W, 0)} J, P ${f(a.P, 0)} W`], ["धीमा: अब तक का कार्य", `${f(b.W, 0)} J, P ${f(b.P, 0)} W`], ["P = Fv (तेज़)", `${f(M.LIFT.W, 0)} × ${f(M.LIFT.vFast, 1)} = ${f(M.LIFT.Pfast, 0)} W`]]; } },
};
