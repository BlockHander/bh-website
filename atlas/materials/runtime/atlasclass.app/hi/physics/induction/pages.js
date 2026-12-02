// Chapter 15, page by page (after the AP Physics C E&M organizer, Unit 8). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS as ST } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const GREY = COLOR.mid;

// ---------- small SVG charts for the left page: two quantities, one axis each side ----------
const W = 420, HH = 160, P = { l: 44, r: 44, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (HH - P.t - P.b) };
function chart({ L, Rt, series, xlabel, ylabel, rlabel, marks = [], cursors = [], label, under = '' }) {
  const { x0, x1 } = L, sx = x => CH.sx(x, x0, x1), sy = (y, a = L) => CH.sy(y, a.y0, a.y1);
  const paths = series.map(s => { const a = s.r ? Rt : L, c = s.r ? GREY : null;
    return `<path class="curve"${c ? ` style="stroke:${c}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y, a).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1], a) - 6}"${c ? ` style="fill:${c}"` : ''}>${s.tag[2]}</text>` : ''); }).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = L.y0 < 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${HH}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${HH - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(L.y1) + 4}" text-anchor="end">${L.y1}</text><text class="ax" x="${P.l - 6}" y="${sy(L.y0) + 4}" text-anchor="end">${L.y0}</text>
    <text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y1, Rt) + 4}" style="fill:${GREY}">${Rt.y1}</text><text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y0, Rt) + 4}" style="fill:${GREY}">${Rt.y0}</text>
    <text class="ax" x="${P.l}" y="${HH - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${HH - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="lab" x="${W - P.r - 6}" y="${P.t + 13}" text-anchor="end" style="fill:${GREY}">${rlabel}</text>
    <text class="ax" x="${(P.l + W - P.r) / 2}" y="${HH - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, r]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${r ? ` style="fill:${GREY}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges (left and right axes), shared with the live cursors in main.js
export const R = {
  phi0: { x0: 0, x1: 6, y0: -40, y1: 40 }, emf0: { x0: 0, x1: 6, y0: -45, y1: 45 },
  i1: { x0: 0, x1: 6, y0: -2, y1: 2 }, emf2: { x0: 0, x1: 6, y0: -0.3, y1: 0.3 },
  phiW: { x0: 0, x1: 3, y0: 0, y1: 1.5 }, emfW: { x0: 0, x1: 3, y0: 0, y1: 2 },
  phiX: { x0: 0, x1: 2, y0: -40, y1: 40 }, emfX: { x0: 0, x1: 2, y0: -60, y1: 60 },
  v: { x0: 0, x1: 5, y0: 0, y1: 1 }, pw: { x0: 0, x1: 5, y0: 0, y1: 0.2 },
  iS: { x0: 0, x1: 4, y0: -2, y1: 2 }, eS: { x0: 0, x1: 4, y0: -6, y1: 6 },
  iRL: { x0: 0, x1: 8, y0: -3, y1: 3 }, vRL: { x0: 0, x1: 8, y0: -12, y1: 12 },
  qLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 }, iLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 },
};
// live energy bars (the LC circuit): heights set in main.js, full height = the total Q²/2C
export const BARS = { x: 90, w: 56, gap: 50, base: 112, top: 16 };
const barChart = (key, items, top) => `<svg class="chart" viewBox="0 0 ${W} ${BARS.base + 26}" role="img" aria-label="Energy bar chart, live">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.top}" y2="${BARS.top}" style="stroke:${COLOR.faint};stroke-dasharray:3 3"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${top}</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;
const sq = k => `ग्रिड का एक वर्ग = ${k}`;
const two = (l, r, o) => `<div class="charts">${chart({ L: R[l], Rt: R[r], cursors: [[l], [r, 1]], ...o })}</div>`;

// Lenz's four cases, from the model at mid-run
const lenzRows = M.CASES.map(c => {
  const r = M.lenzCase(c, M.LENZ.run * 0.6), Bdir = r.Bx < 0 ? '←' : '→', grows = c.move === 'in';
  return `<tr><td>${c.name}</td><td>${Bdir} ${grows ? 'growing' : 'shrinking'}</td><td>${f(r.emf * 1e6, 1)} µV</td><td>${r.emf > 0 ? '←' : '→'}</td></tr>`;
}).join('');
const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 15", title: "प्रेरण", sub: "बदलता फ्लक्स विद्युत वाहक बल उत्पन्न करता है",
    body: `
      <p class="lede">धाराएँ चुंबकीय क्षेत्र बनाती हैं। फैराडे ने इसका उलटा पाया: किसी लूप से गुजरने वाला <b>परिवर्तित</b> चुंबकीय फ्लक्स उसमें धारा चलाता है।</p>
      <div class="eq">${tex(String.raw`\Phi_B = \int \vec{B}\cdot d\vec{A}\qquad \mathcal{E} = -\frac{d\Phi_B}{dt}`)}</div>
      <p>फ्लक्स लूप पर टिके पृष्ठ पर क्षेत्र का योग है, इकाई वेबर (T·m²); <i>N</i> फेरों के लिए यह ${tex.inline(String.raw`\mathcal{E} = -N\frac{d\Phi}{dt}`)} है। विद्युत वाहक बल एक <b>प्रेरित विद्युत क्षेत्र</b> का ${tex.inline(String.raw`\oint \vec{E}\cdot d\vec{s}`)} है, जिसका न आदि है न अंत: वह संरक्षी नहीं है। यहाँ एक चुंबक लूप के पास आता है और चला जाता है; ε, Φ के ढाल का ऋणात्मक है।</p>
      ${two('phi0', 'emf0', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "लूप से फ्लक्स और विद्युत वाहक बल, समय के साथ",
        series: [{ pts: samples(160, 0, 6, t => M.fluxScene(t).Phi * 1e6) }, { r: 1, pts: samples(160, 0, 6, t => M.fluxScene(t).emf * 1e6) }] })}
      <p class="hintline">B·dA को टुकड़े-टुकड़े देखने के लिए लूप पर क्लिक कीजिए। 1 m = 10 वर्ग; ${sq("5 mA")}।</p>`,
    cam: { target: [ST.flux + 1.0, 1.7, 0], az: 30, el: 12, dist: 13 }, lit: 'flux', scene: 'flux', look: {},
    fig: "किसी पाश के अंदर और बाहर चुंबक",
  },
  {
    kicker: '15.1', title: "लेन्ज़ का नियम", sub: "धारा परिवर्तन का विरोध करती है",
    body: `
      <p class="lede">ऋण चिह्न: प्रेरित धारा एक क्षेत्र <i>B</i><sub>ind</sub> बनाती है जो फ्लक्स में <b>परिवर्तन का विरोध</b> करता है, फ्लक्स का नहीं।</p>
      <table class="data"><tr><th>स्थिति</th><th>लूप पर B</th><th>ε</th><th>B<sub>ind</sub></th></tr>${lenzRows}</table>
      <ul class="rules">
        <li>फ्लक्स बढ़ रहा है: <i>B</i><sub>ind</sub> की दिशा <i>B</i> के विपरीत है;</li>
        <li>फ्लक्स घट रहा है: <i>B</i><sub>ind</sub> की दिशा <i>B</i> के अनुदिश है;</li>
        <li>दाएँ हाथ का नियम <i>B</i><sub>ind</sub> से <i>I</i> की दिशा बताता है।</li>
      </ul>
      <p>यह ऊर्जा संरक्षण है: लूप पास आते ध्रुव को प्रतिकर्षित करता है और जाते ध्रुव को वापस खींचता है, इसलिए धारा बनाने में कार्य करना पड़ता है। ठोस धातु में यही अवरोध <b>भँवर धाराएँ</b> बनाता है, जो उसे गर्म करती हैं। क्षेत्रफल सदिश बाईं ओर: <i>B</i> बाईं ओर हो तो Φ > 0।</p>
      <p class="hintline">किसी लूप का अपना क्षेत्र (बिंदीदार) देखने के लिए उस पर क्लिक कीजिए। <i>I</i> और बिंदीदार तीर केवल दिशा दिखाते हैं; ${sq("10 mT")}।</p>`,
    cam: { target: [ST.lenz - 0.35, 2.1, 0], az: 26, el: 8, dist: 21 }, lit: 'nIn', scene: 'lenz', look: {},
    fig: "N या S, पास आता या दूर जाता",
  },
  {
    kicker: '15.2', title: "अन्योन्य प्रेरण", sub: "एक की धारा, दूसरे का विद्युत वाहक बल",
    body: `
      <p class="lede">कुंडली 1 में बदलती धारा कुंडली 2 से गुजरने वाले उसके क्षेत्र को बदलती है। वह फ्लक्स <i>I</i><sub>1</sub> के समानुपाती है, इसलिए</p>
      <div class="eq">${tex(String.raw`\mathcal{E}_2 = -N_2\frac{d\Phi_2}{dt} = -M\frac{dI_1}{dt}`)}</div>
      <p><b>अन्योन्य प्रेरकत्व</b> <i>M</i> ज्यामिति पर निर्भर है: इन 100 फेरों वाली कुंडलियों के लिए ${f(M.COILS.M * 1e6, 0)} µH। <b>लोहे के कोर</b> पर लोहा दोनों कुंडलियों में फ्लक्स ले जाता है, μ<sub>r</sub> ≈ ${M.CORE.muR} गुना अधिक: <i>M</i> = ${f(M.CORE.M * 1e3, 0)} mH। जैसे-जैसे <i>I</i>(<i>t</i>) बढ़ती है, <i>B</i>(<i>t</i>) बाईं ओर बढ़ता है और <i>B</i><sub>ind</sub> दाईं ओर होता है।</p>
      ${two('i1', 'emf2', { xlabel: "t (s)", ylabel: "I₁ (A)", rlabel: "ε₂ (mV)", label: "कुंडली 1 में धारा और कुंडली 2 में विद्युत वाहक बल, समय के साथ",
        series: [{ pts: samples(120, 0, 6, t => M.coilsScene(t).I1) }, { r: 1, pts: samples(120, 0, 6, t => M.coilsScene(t).emf * 1e3) }] })}
      <p class="hintline">किसी पर भी क्लिक कीजिए। कुंडली 1 में ${sq("4 A")}, कुंडली 2 में 0.5 mA, लोहे में 0.25 T।</p>`,
    cam: { target: [ST.mutual, 1.95, 0], az: 26, el: 10, dist: 13.5 }, lit: 'mutual', scene: 'mutual', look: {},
    fig: "दो कुंडलियाँ; एक लोहे की क्रोड",
  },
  {
    kicker: '15.3', title: "तार से बाहर निकलना", sub: "दुर्बल क्षेत्र में",
    body: `
      <p class="lede">${M.WIRE.b * 100} × ${M.WIRE.a * 100} cm का एक लूप, ${M.WIRE.I} A वाले तार से ${M.WIRE.v * 100} cm/s की चाल से दूर जा रहा है। ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)} बदलता है, इसलिए पट्टियों में जोड़िए:</p>
      ${steps([
        [tex.inline(String.raw`\Phi = \int_r^{r+a} \frac{\mu_0 I}{2\pi s}\,b\,ds`), 'strips'],
        [tex.inline(String.raw`\quad = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{r + a}{r}\right)`), ''],
        [tex.inline(String.raw`\mathcal{E} = \frac{\mu_0 Iabv}{2\pi r(r + a)}`), tex.inline(String.raw`-\frac{d\Phi}{dt}`)],
      ])}
      <p>तार के नीचे <i>B</i> पृष्ठ के अंदर है और घटता है, इसलिए धारा दक्षिणावर्त चलती है और पृष्ठ के अंदर क्षेत्र जोड़ती है।</p>
      ${two('phiW', 'emfW', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "फ्लक्स और विद्युत वाहक बल बनाम समय",
        series: [{ pts: samples(90, 0, 3, t => M.wireScene(t).Phi * 1e6) }, { r: 1, pts: samples(90, 0, 2.999, t => M.wireScene(t).emf * 1e6) }] })}
      <p class="hintline">पट्टियाँ देखने के लिए लूप पर क्लिक कीजिए। ⊗ क्षेत्रफल ∝ <i>B</i>। ${sq("0.4 mA")}।</p>`,
    cam: { target: [ST.wire - 0.3, 2.2, 0], az: 6, el: 6, dist: 17 }, lit: 'wire', scene: 'wire', look: {},
    fig: "लंबा तार, दूर जाता पाश",
  },
  {
    kicker: '15.4', title: "गतिज विद्युत वाहक बल", sub: "क्षेत्र में गतिमान एक छड़",
    body: `
      <p class="lede">एक धातु की छड़ <i>B</i> में <i>v</i> चाल से चलती है। उसका हर आवेश भी चलता है और उस पर छड़ के अनुदिश <i>F</i> = <i>qv</i>×<i>B</i> लगता है।</p>
      <p>मुक्त आवेश तब तक खिसकता है जब तक + एक सिरे पर और − दूसरे सिरे पर जमा न हो जाए। उनका क्षेत्र <i>E</i> उलटा धक्का देता है; आवेश का गति करना तब रुकता है जब</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad \mathcal{E} = EL = BLv`)}</div>
      <table class="data">
        <tr><td><i>B</i>, <i>L</i>, <i>v</i></td><td>${M.BAR.B} T, ${M.BAR.L * 100} cm, ${M.BAR.v} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`E = vB`)}</td><td>${f(M.BAR.E, 2)} V/m</td></tr>
        <tr><td>${tex.inline(String.raw`\mathcal{E} = BLv`)}</td><td>${f(M.BAR.emf, 2)} V</td></tr>
      </table>
      <p>कुछ भी परिपथ पूरा नहीं करता, इसलिए आवेश अलग होने के बाद <b>कोई धारा नहीं बहती</b>। छड़ को रोकिए और वे फिर फैल जाते हैं।</p>
      <p class="hintline">एक आवेश पर लगने वाले दो बल देखने के लिए छड़ पर क्लिक कीजिए। 1 m = 4 वर्ग; ${sq("0.25 V/m")}।</p>`,
    cam: { target: [ST.bar, 1.75, 0], az: 8, el: 6, dist: 15 }, lit: 'bar', scene: 'bar', look: {},
    fig: "0.4 T के क्षेत्र में 0.5 m/s से चलती एक छड़",
  },
  {
    kicker: '15.5', title: "क्षेत्र के आर-पार", sub: "केवल किनारे मायने रखते हैं",
    body: `
      <p class="lede">${M.CROSS.w * 100} × ${M.CROSS.h * 100} cm का एक लूप ${M.CROSS.B} T वाले ${M.CROSS.W * 100} cm चौड़े क्षेत्र को ${M.CROSS.v} m/s से पार करता है।</p>
      <table class="data">
        <tr><th>चरण</th><th>Φ</th><th>ε</th></tr>
        <tr><td>प्रवेश करते समय</td><td>बढ़ता है</td><td>${tex.inline(String.raw`-Bhv = -${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)}\ \text{mV}`)}</td></tr>
        <tr><td>पूरा अंदर</td><td>स्थिर ${tex.inline(String.raw`Bhw`)}</td><td>0</td></tr>
        <tr><td>बाहर जाते समय</td><td>घटता है</td><td>+${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)} mV</td></tr>
      </table>
      <p>एकसमान क्षेत्र में दोनों खड़ी भुजाओं में <i>BLv</i> होता है और वे एक ही ओर धक्का देती हैं; लूप के चारों ओर वे कट जाते हैं। धारा केवल तभी बहती है जब एक भुजा अंदर और दूसरी बाहर हो: ${M.CROSS.R} Ω से ${f(M.CROSS.B * M.CROSS.h * M.CROSS.v / M.CROSS.R * 1e3, 0)} mA।</p>
      ${two('phiX', 'emfX', { xlabel: "t (s)", ylabel: "Φ (mWb)", rlabel: "ε (mV)", label: "फ्लक्स और विद्युत वाहक बल बनाम समय",
        series: [{ pts: samples(200, 0, 2, t => M.crossScene(t).Phi * 1e3) }, { r: 1, pts: samples(400, 0, 1.999, t => M.crossScene(t).emf * 1e3) }] })}
      <p class="hintline">प्रत्येक भुजा का धक्का देखने के लिए लूप पर क्लिक कीजिए। ${sq("0.2 A")}।</p>`,
    cam: { target: [ST.crossing, 1.75, 0], az: 6, el: 6, dist: 15 }, lit: 'crossing', scene: 'crossing', look: {},
    fig: "अंदर, आर-पार, बाहर",
  },
  {
    kicker: '15.6', title: "पटरियों पर एक छड़", sub: "परिपथ सहित गतिज विद्युत वाहक बल",
    body: `
      <p class="lede">प्रतिरोधक से जुड़ी पटरियाँ परिपथ पूरा करती हैं। छड़ को ${M.RAIL.v0} m/s दिया जाता है और छोड़ दिया जाता है।</p>
      ${steps([
        [tex.inline(String.raw`\Phi = BLx,\quad \mathcal{E} = BLv,\quad I = \frac{BLv}{R}`), 'counterclockwise'],
        [tex.inline(String.raw`F = ILB = \frac{B^2L^2v}{R}`), 'backward'],
        [tex.inline(String.raw`v = v_0e^{-t/\tau},\quad \tau = \frac{mR}{B^2L^2}`), `${f(M.RAIL.tau, 1)} s`],
      ])}
      <p>रोकने वाला बल चाल के साथ बढ़ता है, इसलिए छड़ चरघातांकी रूप से धीमी होती है और ${f(M.RAIL.v0 * M.RAIL.tau * 100, 0)} cm चलती है। उसके लिए आवश्यक शक्ति <i>Fv</i>, ठीक <i>I</i><sup>2</sup><i>R</i> है: ${f(0.5 * M.RAIL.m * M.RAIL.v0 ** 2 * 1e3, 0)} mJ की पूरी गतिज ऊर्जा ऊष्मा बन जाती है।</p>
      ${two('v', 'pw', { xlabel: "t (s)", ylabel: "v (m/s)", rlabel: "P = I²R (W)", label: "छड़ की चाल और क्षयित शक्ति, समय के साथ; छायांकित क्षेत्रफल ऊष्मा है",
        under: `<path data-area="pw" style="fill:${COLOR.grid}"/>`, series: [{ pts: samples(100, 0, 5, t => M.railScene(t).v) }, { r: 1, pts: samples(100, 0, 5, t => M.railScene(t).P) }], marks: [[M.RAIL.tau, M.RAIL.v0 / Math.E, "τ पर v₀/e"]] })}
      <p class="live" id="raillive"></p>
      <p class="hintline">परिपथ पर क्लिक कीजिए। ${sq("2 A")}, यानी 0.25 N।</p>`,
    cam: { target: [ST.rails, 1.7, 0], az: 6, el: 7, dist: 15.5 }, lit: 'rails', scene: 'rails', look: {},
    fig: "अपनी ही धारा से अवमंदित",
  },
  {
    kicker: '15.7', title: "प्रेरकत्व", sub: "कुंडली अपने ही परिवर्तन का विरोध करती है",
    body: `
      <p class="lede">कुंडली की धारा उसके अपने फेरों से फ्लक्स बनाती है। धारा बदलिए तो फ्लक्स बदलता है, जिससे <b>पश्च विद्युत वाहक बल</b> प्रेरित होता है जो परिवर्तन का विरोध करता है।</p>
      ${steps([
        [tex.inline(String.raw`L = \frac{N\Phi}{I},\quad \mathcal{E}_L = -L\frac{dI}{dt}`), "हेनरी, H"],
        [tex.inline(String.raw`B = \mu_0 nI\quad\Rightarrow\quad L = \frac{\mu_0 N^2 A}{\ell}`), `${f(M.SOL.L * 1e3, 2)} mH`],
        [tex.inline(String.raw`U = \tfrac12 LI^2,\quad u = \frac{B^2}{2\mu_0}`), 'stored'],
      ])}
      <p>${M.SOL.len * 100} cm पर ${M.SOL.N} फेरे, त्रिज्या ${M.SOL.r * 100} cm (इतनी छोटी कुंडली के लिए μ<sub>0</sub><i>nI</i> ${f((1 - M.solCentreB(1) / (M.MU0 * M.SOL.n)) * 100, 0)} % अधिक है)। ${M.SOL.ramp} s में 0 → ${M.SOL.Imax} A बढ़ाने पर ε<sub><i>L</i></sub> = ${f(-M.SOL.L * M.SOL.Imax / M.SOL.ramp * 1e3, 2)} mV मिलता है; स्थिर धारा में कुछ नहीं। प्रेरक अचानक छलाँगों को सहज बना देते हैं।</p>
      ${two('iS', 'eS', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ε_L (mV)", label: "समय के साथ धारा और प्रतिप्रेरित विद्युत वाहक बल",
        series: [{ pts: samples(200, 0, 4, t => M.solCurrent(t).I) }, { r: 1, pts: samples(400, 0, 3.999, t => M.solScene(t).emfL * 1e3) }] })}
      <p class="hintline">400 में से 25 फेरे दिखाए गए हैं। एक फेरे का फ्लक्स देखने के लिए क्लिक कीजिए। ${sq("5 mT")}।</p>`,
    cam: { target: [ST.solenoid, 1.85, 0], az: 22, el: 12, dist: 11.5 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: "परिनालिका, धारा को क्रमशः बढ़ाया गया",
  },
  {
    kicker: '15.8', title: "RL परिपथ", sub: "वृद्धि और क्षय, τ = L/R",
    body: `
      <p class="lede">${M.RL.E} V, ${M.RL.R} Ω, ${M.RL.L} H। लूप के चारों ओर ${tex.inline(String.raw`\mathcal{E} - IR - L\frac{dI}{dt} = 0`)}, इसलिए</p>
      <div class="eq">${tex(String.raw`I = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right),\quad \tau = \frac{L}{R}`)}</div>
      <p>शुरू में प्रेरक एक <b>खुले स्विच</b> जैसा है: <i>I</i> = 0, पूरे ${M.RL.E} V उसी पर। बाद में वह <b>सादे तार</b> जैसा हो जाता है: ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R} = ${f(M.RL.Imax, 0)}\ \text{A}`)}। बैटरी हटा दीजिए तो वह धारा को <i>I</i><sub>0</sub><i>e</i><sup>−<i>t</i>/τ</sup> के रूप में बनाए रखता है, जबकि ${tex.inline(String.raw`\tfrac12 LI^2 = ${f(0.5 * M.RL.L * M.RL.Imax ** 2, 0)}\ \text{J}`)} ऊष्मा बनता है। τ = ${f(M.RL.tau, 1)} s।</p>
      ${two('iRL', 'vRL', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ΔV (V)", label: "धारा और प्रेरक वोल्टता, समय के साथ: वृद्धि, फिर क्षय",
        series: [{ pts: samples(320, 0, 7.999, t => M.rlScene(t).I) }, { r: 1, pts: samples(320, 0, 7.999, t => M.rlScene(t).VL), tag: [4.6, -8.5, "L dI/dt"] }],
        marks: [[M.RL.tau, M.rlScene(M.RL.tau).I, '63 %'], [M.RL.phase + M.RL.tau, M.rlScene(M.RL.phase + M.RL.tau).I, '37 %']] })}
      <p class="hintline">काला: <i>I</i>, और दाएँ पैमाने पर <i>IR</i>। प्रत्येक ΔV के लिए परिपथ पर क्लिक कीजिए। ${sq("4 A")}।</p>`,
    cam: { target: [ST.rl - 0.15, 1.75, 0], az: 8, el: 8, dist: 14 }, lit: 'rl', scene: 'rl', look: {},
    fig: "12 V, 4 Ω, 2 H",
  },
  {
    kicker: '15.9', title: "LC दोलन", sub: "कुंडली में आवेश का आगे-पीछे बहना",
    body: `      <p class="lede">${f(M.LC.C * 1e6, 0)} µF के एक संधारित्र को ${f(M.LC.Q * 1e6, 0)} µC तक आवेशित कीजिए और उसे ${f(M.LC.L * 1e3, 0)} mH की कुंडली से जोड़ दीजिए। आवेश कुंडली से होकर बहता है, आगे निकल जाता है, प्लेटों को उल्टी दिशा में आवेशित करता है और फिर वापस बहता है।</p>
      ${steps([
        [tex.inline(String.raw`\frac{q}{C} + L\frac{dI}{dt} = 0`), "लूप नियम"],
        [tex.inline(String.raw`L\frac{d^2q}{dt^2} + \frac{q}{C} = 0`), tex.inline(String.raw`I = \frac{dq}{dt}`)],
        [tex.inline(String.raw`q = Q\cos\omega t,\quad I = -\omega Q\sin\omega t`), tex.inline(String.raw`\omega = \frac{1}{\sqrt{LC}} = ${f(M.LC.w, 0)}\ \text{rad/s}`)],
      ])}
      <p>आवर्तकाल ${tex.inline(String.raw`T = 2\pi\sqrt{LC} = ${f(M.LC.T * 1e3, 2)}\ \text{ms}`)} है (${f(M.LC.f, 0)} Hz); आकृति ${Math.round(M.LC.slow / 10) * 10}× धीमी चलती है। धारा का शिखर मान ω<i>Q</i> = ${f(M.LC.Imax * 1e3, 0)} mA तब होता है जब <i>q</i> का मान 0 से गुज़रता है, और प्लेटें पूरी भरी होने पर धारा शून्य होती है: दोनों में एक चौथाई आवर्तकाल का अंतर है। कुंडली का पश्च विद्युत वाहक बल ही धारा को <i>q</i> = 0 के आगे ले जाता है।</p>
      ${two('qLC', 'iLC', { xlabel: "t (ms)", ylabel: "q (µC)", rlabel: "I (mA)", label: "ऊपरी प्लेट पर आवेश और धारा, समय के साथ",
        series: [{ pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).q * 1e6) }, { r: 1, pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).I * 1e3) }],
        marks: [[M.LC.T * 1e3, 100, 'T', 6, 14]] })}
      <div class="eq">${tex(String.raw`\frac{q^2}{2C} + \tfrac12 LI^2 = \frac{Q^2}{2C} = ${f(M.LC.U * 1e3, 2)}\ \text{mJ}`)}</div>
      <div class="charts">${barChart('lc', [['UE', "U_E = q²/2C", COLOR.blueLo], ['UB', "U_B = ½LI²", COLOR.lo], ['U', 'total', COLOR.board]], `${f(M.LC.U * 1e3, 2)} mJ`)}</div>
      <table class="data"><tr><th>स्प्रिंग पर लगा द्रव्यमान</th><th>LC परिपथ</th></tr>
        <tr><td>${tex.inline(String.raw`x,\quad v`)}</td><td>${tex.inline(String.raw`q,\quad I`)}</td></tr>
        <tr><td>${tex.inline(String.raw`m,\quad k`)}</td><td>${tex.inline(String.raw`L,\quad 1/C`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kx^2,\quad \tfrac12 mv^2`)}</td><td>${tex.inline(String.raw`q^2/2C,\quad \tfrac12 LI^2`)}</td></tr></table>
      <p class="hintline">प्लेटों या कुंडली में संचित ऊर्जा देखने के लिए उन पर क्लिक कीजिए। ${sq("10 kV/m (E), 2 mT (B), 100 mA (I)")}.</p>`,
    cam: { target: [ST.lc + 0.3, 1.8, 0], az: 8, el: 8, dist: 12.5 }, lit: 'lcCap', scene: 'lc', look: {},
    fig: "25 µF, 40 mH, 100 µC",
  },
];

// ---------- click a scene: what it breaks into ----------
const lenzPlate = c => ({
  text: c.move === 'in'
    ? `${c.pole} ध्रुव पास आता है, इसलिए उसका अधिक क्षेत्र पाश से होकर गुज़रता है। पाश ऐसी धारा से उत्तर देता है जिसका अपना क्षेत्र (बिंदुकित) पाश से उलटी दिशा में जाता है, और उसका निकटतम फलक भी ${c.pole} ध्रुव बन जाता है: सजातीय ध्रुव, इसलिए चुंबक पीछे धकेला जाता है।`
    : `${c.pole} ध्रुव दूर जाता है, इसलिए उसका कम क्षेत्र पाश से होकर गुज़रता है। अब धारा ऐसा क्षेत्र (बिंदुकित) बनाती है जो पाश से उसी दिशा में जाता है, ताकि कमी की पूर्ति हो; उसका निकटतम फलक ${c.pole === 'N' ? 'S' : 'N'} ध्रुव बन जाता है और चुंबक को पीछे खींचता है।`,
  facts: s => { const r = M.lenzCase(c, s.lenz.t); return [['distance', `${f(r.d * 100, 1)} cm`], ["केंद्र पर B", `${f(Math.abs(r.Bx) * 1e3, 2)} mT ${r.Bx < 0 ? '←' : '→'}`], ["Φ (क्षेत्रफल सदिश ←)", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 2)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; },
});
export const PLATES = {
  flux: { text: `पाश पर एक समतल पृष्ठ फैलाइए और उसे छोटे-छोटे टुकड़ों dA में बाँट दीजिए। प्रत्येक पर B·dA, सीधे आर-पार जाने वाले क्षेत्र और टुकड़े के क्षेत्रफल का गुणनफल है (धूसर तीर: पाश के अक्ष के अनुदिश घटक)। इन सबको जोड़िए तो Φ मिलता है। चुंबक के पास तीर लंबे हैं; जैसे-जैसे वह दूर जाता है, वे लगभग शून्य तक छोटे हो जाते हैं।`,
    facts: s => { const r = M.fluxScene(s.flux.t); return [["चुंबक की दूरी", `${f(r.d * 100, 1)} cm`], ["केंद्र पर B", `${f(r.Bc * 1e3, 2)} mT`], ["Φ = ∫B·dA", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 1)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; } },
  ...Object.fromEntries(M.CASES.map(c => [c.key, lenzPlate(c)])),
  mutual: { text: `कुंडली 1 की क्षेत्र रेखाएँ (वे उसकी धारा के साथ धुँधली होती हैं) कुंडली 2 से होकर गुज़रती हैं। कुंडली 2 के प्रत्येक फेरे से गुज़रने वाला फ्लक्स ${tex.inline(String.raw`\frac{MI_1}{N_2}`)} है। जब I₁ बढ़ती है, तो कुंडली 2 की धारा उसके विरुद्ध क्षेत्र (बिंदुकित) बनाती है; जब I₁ घटती है, तो उसी दिशा में।`,
    facts: s => { const r = M.coilsScene(s.coil.t); return [['I₁', `${f(r.I1, 2)} A`], ['dI₁/dt', `${f(r.dI1, 2)} A/s`], ['M', `${f(M.COILS.M * 1e6, 0)} µH`], ["ε₂ = −M dI₁/dt", `${f(r.emf * 1e3, 3)} mV`], ["I₂ (R = 1 Ω)", `${f(r.I2 * 1e3, 3)} mA`]]; } },
  core: { text: `द्वितीयक को हटाने पर: लोहा फ्लक्स को निर्देशित करता है, इसलिए दोनों कुंडलियों के हर फेरे से वही Φ = BA गुज़रता है। द्वितीयक का विद्युत वाहक बल एक फेरे के विद्युत वाहक बल का N₂ गुना है, और ${tex.inline(String.raw`\frac{\mathcal{E}_2}{\mathcal{E}_1} = \frac{N_2}{N_1}`)}, इसी प्रकार ट्रांसफ़ॉर्मर वोल्टता को घटाता-बढ़ाता है।`,
    facts: s => { const r = M.coreScene(s.coil.t); return [['I₁', `${f(r.I1, 3)} A`], ["B = μᵣμ₀N₁I₁/ℓ", `${f(r.B, 3)} T`], ["लोहे के बिना", `${f(r.Bair * 1e3, 3)} mT`], ["प्रति फेरा Φ", `${f(r.Phi * 1e6, 1)} µWb`], ["ε₂ = −N₂ dΦ/dt", `${f(r.emf2 * 1e3, 2)} mV`], ['ε₂/ε₁', `${f(r.emf2 / (r.emf1 || 1e-30), 2)}`]]; } },
  wire: { text: `B पाश के आर-पार बदलता है पर तार के अनुदिश नहीं, इसलिए पाश को तार के समांतर पट्टियों में काटिए, प्रत्येक की चौड़ाई b और ऊँचाई dr है (अपने क्षेत्र के अनुसार छायांकित)। हर पट्टी में B(r)·b dr फ्लक्स है; समाकलन से लघुगणक मिलता है। समतुल्य रूप से, निकट की भुजा B_near bv पर क्षेत्र काटती है, दूर की भुजा B_far bv पर, और अंतर ε है।`,
    facts: s => { const r = M.wireScene(s.wire.t); return [["r (निकटतम भुजा)", `${f(r.r * 100, 1)} cm`], ["निकट B", `${f(r.Bnear * 1e6, 0)} µT`], ["दूर B", `${f(r.Bfar * 1e6, 0)} µT`], ['Φ', `${f(r.Phi * 1e6, 3)} µWb`], ["ε = (B_near − B_far)bv", `${f(r.emf * 1e6, 3)} µV`], ["I (R = 10 mΩ)", `${f(r.I * 1e3, 3)} mA`]]; } },
  bar: { text: `छड़ में एक + आवेश। चुंबकीय बल qv×B उसे छड़ के ऊपर की ओर धकेलता है; सिरों पर पहले से जमा आवेशों का क्षेत्र E उसे qE से नीचे धकेलता है। संतुलन में वह केवल छड़ के साथ गति करता है। छड़ के अनुदिश प्रति आवेश कार्य vB·L = ε है।`,
    facts: s => { const r = M.barScene(s.bar.t, s.bar.resting); return [['v', `${f(r.v, 2)} m/s`], ["qvB (एक प्रोटॉन का आवेश)", `${(r.Fmag).toExponential(2)} N`], ['qE', `${(M.E_CHARGE * r.E).toExponential(2)} N`], ["E = vB", `${f(r.E, 2)} V/m`], ["ε = BLv", `${f(r.emf, 3)} V`], ['current', '0']]; } },
  crossing: { text: `क्षेत्र में स्थित प्रत्येक ऊर्ध्वाधर भुजा पर v×B आवेश को भुजा के ऊपर धकेलता है, जिससे विद्युत वाहक बल BLv बनता है। जब केवल एक भुजा क्षेत्र में होती है, तो वही धक्का धारा को पाश में चलाता है। दोनों के क्षेत्र में होने पर धक्के पाश में आमने-सामने टकराकर कट जाते हैं: ε = 0, भले ही पाश क्षेत्र में गतिमान हो।`,
    facts: s => { const r = M.crossScene(s.cross.t); return [["अग्र भुजा", r.inLead ? "क्षेत्र में" : 'outside'], ["पश्च भुजा", r.inTrail ? "क्षेत्र में" : 'outside'], ["प्रत्येक भुजा BLv", `${f(r.sideEmf * 1e3, 0)} mV`], ['Φ', `${f(r.Phi * 1e3, 1)} mWb`], ["लूप में ε", `${f(r.emf * 1e3, 0)} mV`], ["I = ε/R", `${f(r.I * 1e3, 0)} mA`]]; } },
  rails: { text: `छायांकित क्षेत्रफल Lx वह पाश है जिससे फ्लक्स गुज़रता है, जो छड़ के चलने पर बढ़ता है। इससे प्रेरित धारा छड़ के ऊपर की ओर बहती है, और उस धारा पर ILB पीछे की ओर लगता है (लाल: एकमात्र क्षैतिज बल, यानी नेट बल)। अवरोधक शक्ति Fv ही प्रतिरोधक को गरम करती है।`,
    facts: s => { const r = M.railScene(s.rail.t); return [['v', `${f(r.v, 3)} m/s`], ["ε = BLv", `${f(r.emf, 3)} V`], ["I = ε/R", `${f(r.I, 3)} A`], ["F = ILB", `${f(r.F, 3)} N`], ["Fv", `${f(r.F * r.v, 4)} W`], ['I²R', `${f(r.P, 4)} W`], ["अब तक उत्पन्न ऊष्मा", `${f(r.heat * 1e3, 1)} mJ`]]; } },
  solenoid: { text: `लंबी कुंडली के भीतर B = μ₀nI एकसमान है, इसलिए प्रत्येक फेरे में Φ = BA है (छायांकित फेरा)। सभी N फेरों में कुल NΦ है, और ${tex.inline(String.raw`\frac{N\Phi}{I}`)} प्रेरकत्व है। जब I बदलती है, तो NΦ बदलता है, और पश्च विद्युत वाहक बल ${tex.inline(String.raw`-L\frac{dI}{dt}`)} उसका विरोध करने की दिशा में होता है: धारा बढ़ते समय जहाँ धारा प्रवेश करती है वहाँ +।`,
    facts: s => { const r = M.solScene(s.sol.t); return [['I', `${f(r.I, 2)} A`], ["B = μ₀nI", `${f(r.B * 1e3, 2)} mT`], ["प्रति फेरा Φ = BA", `${f(r.Phi * 1e6, 2)} µWb`], ["NΦ = LI", `${f(r.NPhi * 1e3, 3)} mWb`], ["ε_L = −L dI/dt", `${f(r.emfL * 1e3, 2)} mV`], ["U = ½LI²", `${f(r.U * 1e3, 2)} mJ`]]; } },
  rl: { text: `धारा के साथ पाश में चलिए: बैटरी से ऊपर (+ε, जब तक वह जुड़ी है), प्रतिरोधक से नीचे (−IR), प्रेरक से नीचे (${tex.inline(String.raw`-L\frac{dI}{dt}`)})। इनका योग सदैव शून्य होता है। बढ़ते समय प्रेरक वह लेता है जो प्रतिरोधक नहीं लेता; क्षय होते समय वह स्रोत बन जाता है।`,
    facts: s => { const r = M.rlScene(s.rl.t); return [[r.growing ? "वृद्धि, t" : "क्षय, t", `${f(r.s, 2)} s`], ['I', `${f(r.I, 3)} A`], ["ε (बैटरी)", `${f(r.emfBat, 1)} V`], ['IR', `${f(r.VR, 2)} V`], ["L dI/dt", `${f(r.VL, 2)} V`], ["U = ½LI²", `${f(r.U, 2)} J`], ["ऊष्मा दर I²R", `${f(r.P, 2)} W`]]; } },
  lcCap: { text: `ऊर्जा प्लेटों के बीच के क्षेत्र में है (छायांकित: अधिक ऊर्जा पर गहरा)। ${tex.inline(String.raw`\Delta V = \frac{q}{C}`)}, और ${tex.inline(String.raw`U_E = \frac{q^2}{2C} = \tfrac12 C\,\Delta V^2`)}। जैसे-जैसे प्लेटें कुंडली से होकर खाली होती हैं, छायांकन फीका पड़ता है; प्लेटों के उलटी दिशा में आवेशित होने पर वह लौट आता है, E उलटा होकर।`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["t (वास्तविक)", `${f(s.lc.t * 1e3, 2)} ms`], ["q (ऊपरी प्लेट)", `${f(r.q * 1e6, 1)} µC`], ["ΔV = q/C", `${f(r.V, 2)} V`], ["E = ΔV/d (d = 1 mm)", `${f(r.E / 1e3, 2)} kV/m`], ["U_E = q²/2C", `${f(r.UE * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
  lcCoil: { text: `ऊर्जा कुंडली के चुंबकीय क्षेत्र में है (छायांकित)। जब q का मान 0 से गुज़रता है तब ${tex.inline(String.raw`U_B = \tfrac12 LI^2`)} सबसे अधिक होती है। कुंडली का पश्च विद्युत वाहक बल हर क्षण संधारित्र के ΔV के बराबर होता है, इसलिए ${tex.inline(String.raw`L\frac{dI}{dt} = -\frac{q}{C}`)}: प्लेटें भरते समय वह धारा को धीमा करता है, और खाली होते समय उसे चलाता रहता है।`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["I = dq/dt", `${f(r.I * 1e3, 1)} mA`], ["dI/dt = −q/LC", `${f(r.dI, 0)} A/s`], ["L dI/dt", `${f(M.LC.L * r.dI, 2)} V`], ["B = LI/NA (1600 फेरे)", `${f(r.B * 1e3, 3)} mT`], ["U_B = ½LI²", `${f(r.UB * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
};
