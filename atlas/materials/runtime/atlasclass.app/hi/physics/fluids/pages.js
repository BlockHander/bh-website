// Chapter 8, page by page (AP Physics 1, Unit 8: fluids). Text and charts on the left page; on the
// right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, PY6, PY7 } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// Bernoulli's energy per volume at the three points, as stacked bars
function bernBars() {
  const H = 150, top = 85, sy = v => P.t + (1 - v / top) * (H - P.t - P.b), bw = 60;
  const cols = M.BERN.pts.map((p, k) => {
    const x = P.l + 40 + k * 120; let y0 = 0, out = '';
    for (const [val, fill] of [[p.P, COLOR.grid], [p.K / 1000 * 1000, COLOR.blueLo], [p.U, COLOR.mid]]) {
      const v = val / 1000; if (v > 0.01) out += `<rect x="${x}" y="${sy(y0 + v)}" width="${bw}" height="${sy(y0) - sy(y0 + v)}" fill="${fill}" stroke="${COLOR.mid}" stroke-width=".8"/>`; y0 += v;
    }
    return out + `<text class="lab" x="${x + bw / 2}" y="${H - 9}" text-anchor="middle">बिंदु ${k + 1}</text>`;
  }).join('');
  const tot = sy(M.BERN.E / 1000);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="तीन बिंदुओं पर प्रति आयतन ऊर्जा: दाब, गतिज और स्थितिज भाग हमेशा जुड़कर वही कुल देते हैं">
    <line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>${cols}
    <line class="trend" x1="${P.l}" x2="${W - P.r}" y1="${tot}" y2="${tot}"/><text class="lab" x="${W - P.r}" y="${tot - 6}" text-anchor="end">कुल ${f(M.BERN.E / 1000, 0)} kPa</text>
    <text class="ax" x="${P.l - 6}" y="${sy(top) + 4}" text-anchor="end">${top}</text><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">kPa = kJ/m³: P (हल्का) + ½ρv² (नीला) + ρgy (धूसर)</text>
  </svg>`;
}

const at = (k, dx = 0, dy = 0.5, dz = 0) => [STATIONS[k] + dx, dy, dz];
const Bp = M.BERN.pts;

export const PAGES = [
  {
    kicker: "अध्याय 8", title: "तरल", sub: 'density',
    body: `
      <p class="lede"><b>तरल</b> वह है जो बह सकता है: द्रव या गैस। इसके अणु अपनी जगह बँधे नहीं होते, इसलिए यह अपने पात्र का आकार ले लेता है। हम इसे इसके <b>घनत्व</b> से बताते हैं, यानी प्रति आयतन द्रव्यमान:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V}`)}</div>
      <p>ये पाँचों घन 10 cm भुजा के हैं, प्रत्येक 1.0 L: आयतन समान, पर द्रव्यमान बहुत अलग, कॉर्क के ${f(M.MATERIALS[0].mass)} kg से लोहे के ${f(M.MATERIALS[4].mass)} kg तक। द्रव्यमान–आयतन ग्राफ़ पर हर पदार्थ एक सीधी रेखा है, जिसकी ढाल उसका घनत्व है।</p>
      <p>घनत्व पदार्थ का गुण है, वस्तु का नहीं: घन को आधा काटिए तो <i>m</i> और <i>V</i> दोनों आधे हो जाते हैं। <b>आदर्श तरल</b> असंपीड्य होता है (उसका घनत्व कभी नहीं बदलता) और बिना घर्षण के बहता है। पानी लगभग ऐसा ही है।</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "आयतन (L)", ylabel: "द्रव्यमान (kg): ढाल = ρ", label: "पाँच पदार्थों के लिए द्रव्यमान बनाम आयतन: सीधी रेखाएँ, जिनकी ढाल घनत्व है", h: 150,
        series: M.MATERIALS.map(m => ({ pts: [[0, 0], [Math.min(1, 3 / m.mass), Math.min(m.mass, 3)]], tag: { cork: [0.78, 0.24, 'cork'], ice: [0.62, 0.95, "बर्फ़, पानी"], water: null, al: [0.66, 1.8, 'aluminium'], iron: [0.4, 2.3, 'iron'] }[m.key] })) })}</div>
      <p class="hintline">हर घन को आठ टुकड़ों में काटने के लिए घनों पर क्लिक कीजिए।</p>`,
    cam: { target: at('density', 0, 0.06), az: -14, el: 16, dist: 3.4 }, lit: 'blocks', scene: 'density', look: {},
    fig: "पाँच 1-लीटर के घन",
  },
  {
    kicker: '8.1', title: "दाब", sub: "क्षेत्रफल पर फैला बल",
    body: `
      <p class="lede"><b>दाब</b> किसी सतह पर सीधे लगने वाला बल है, प्रति क्षेत्रफल:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>यह अदिश है और पास्कल में मापा जाता है: 1 Pa = 1 N/m²। वही ${M.PERSON.m} kg का व्यक्ति (${f(M.PERSON.W, 0)} N) बर्फ़ पर दो बार खड़ा होता है:</p>
      <table class="data">
        <tr><th></th><th>क्षेत्रफल</th><th>दाब</th></tr>
        <tr><td>जूते</td><td>${f(M.SHOE.A, 3)} m²</td><td>${kPa(M.P_SHOE)}</td></tr>
        <tr><td>स्नोशू</td><td>${f(M.SNOWSHOE.A, 2)} m²</td><td>${kPa(M.P_SNOW, 2)}</td></tr>
      </table>
      <p>क्षेत्रफल आठ गुना, दाब आठवाँ भाग, इसलिए बर्फ़ टिकी रहती है। कील उलटा काम करती है: उसके 1 cm² के सिर को ${M.NAIL.F} N से दबाइए तो उसकी 0.5 mm² की नोक लकड़ी पर ${f(M.NAIL.F / M.NAIL.tip / 1e6, 0)} MPa का दाब डालती है।</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 30, xlabel: "संपर्क क्षेत्रफल (m²)", ylabel: "P = W/A (kPa)", label: "समान भार के लिए दाब बनाम संपर्क क्षेत्रफल: P, 1/A के अनुसार घटता है", h: 118,
        series: [{ pts: sample(A => Math.min(M.PERSON.W / A / 1000, 30), 0.0229, 0.5) }], marks: [[M.SHOE.A, M.P_SHOE / 1000, 'shoes'], [M.SNOWSHOE.A, M.P_SNOW / 1000, 'snowshoes', -40, -10]] })}</div>
      <p class="hintline">तीर: बर्फ़ पर लगा धक्का, प्रति 125 cm² एक, ${f(SC.shoeP * 1e5, 1)} cm प्रति kPa। लोगों को उठाने के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('pressure', 0, 0.9), az: -18, el: 12, dist: 10.5 }, lit: 'feet', scene: 'pressure', look: {},
    fig: "वही भार, अधिक क्षेत्रफल",
  },
  {
    kicker: '8.2', title: "दाब और गहराई", sub: "ऊपर के पानी का भार",
    body: `
      <p class="lede">पानी के नीचे दाब ऊपर के पानी के भार से आता है। <i>h</i> ऊँचाई और <i>A</i> क्षेत्रफल वाले स्तंभ का भार ρ<i>Ah g</i> है, इसलिए वह ऊपर के दाब में ρ<i>gh</i> जोड़ता है:</p>
      <div class="eq">${tex(String.raw`P = P_0 + \rho g h`)}</div>
      <p><i>P</i><sub>0</sub> = ${kPa(M.P0)} सतह पर दबाव डालता वायुमंडल है। <i>P</i> <b>परम</b> दाब है; अकेला ρ<i>gh</i> <b>गेज</b> दाब है, यानी वायुमंडलीय से ऊपर का भाग। पानी की हर ${f(M.P0 / (M.RHO * M.G), 1)} m गहराई लगभग एक और वायुमंडल जोड़ती है: 10 m पर गोताखोर ${kPa(M.pAt(10), 0)} महसूस करता है।</p>
      <p>एक गहराई पर दाब हर दिशा में समान होता है, चाहे आसपास के पानी का आकार कैसा भी हो।</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 240, xlabel: "गहराई h (m)", ylabel: "दाब (kPa)", cursors: ['depth', 'gauge'], label: "गहराई के साथ परम और गेज दाब: समांतर सीधी रेखाएँ", h: 150,
        series: [{ pts: [[0, M.P0 / 1000], [12, M.pAt(12) / 1000]], tag: [7.4, M.pAt(7.4) / 1000 + 4, 'absolute'] }, { cls: 'trend', pts: [[0, 0], [12, M.gauge(12) / 1000]], tag: [8.6, M.gauge(8.6) / 1000 - 32, "गेज दाब ρgh"] }] })}</div>
      <p class="hintline">तीर ${f(SC.lakeP * 1e5, 1)} cm प्रति kPa। ऊपर के पानी का स्तंभ देखने के लिए गोताखोर पर क्लिक कीजिए।</p>`,
    cam: { target: at('depth', 0.2, 6.4), az: -12, el: 6, dist: 44 }, lit: 'diver', scene: 'depth', look: {},
    fig: "एक गोताखोर, 1 m से 10 m नीचे",
  },
  {
    kicker: '8.3', title: "पास्कल का नियम", sub: "हर जगह महसूस होने वाला धक्का",
    body: `
      <p class="lede">बंद पात्र में भरे द्रव पर धक्का दीजिए तो अतिरिक्त दाब उसके हर भाग और हर दीवार तक बिना घटे पहुँचता है। यही <b>पास्कल का नियम</b> है।</p>
      <p>छोटे पिस्टन पर ${M.PASCAL.F1} N का धक्का हर जगह ${tex.inline(String.raw`\Delta P = \frac{F_1}{A_1}`)} = ${kPa(M.PASCAL.dP, 2)} जोड़ता है। बड़े पिस्टन के नीचे, जिसका क्षेत्रफल ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} गुना है, वही Δ<i>P</i> ${f(M.PASCAL.F2, 0)} N देता है, जो ${f(M.PASCAL.load, 1)} kg को थामने के लिए काफ़ी है:</p>
      <div class="eq">${tex(String.raw`\frac{F_1}{A_1} = \frac{F_2}{A_2}`)}</div>
      <p>कुछ भी मुफ़्त नहीं है। पानी को दबाया नहीं जा सकता, इसलिए बाईं ओर नीचे धकेला गया आयतन दाईं ओर ऊपर आता है: <i>A</i><sub>1</sub><i>d</i><sub>1</sub> = <i>A</i><sub>2</sub><i>d</i><sub>2</sub>। बड़ा पिस्टन ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} गुना कम चलता है, इसलिए दिया गया कार्य निकले कार्य के बराबर है, <i>F</i><sub>1</sub><i>d</i><sub>1</sub> = <i>F</i><sub>2</sub><i>d</i><sub>2</sub>।</p>
      <table class="data">
        <tr><th></th><th>क्षेत्रफल</th><th>बल</th><th>चलता है</th></tr>
        <tr><td>छोटा पिस्टन</td><td>${f(M.PASCAL.A1 * 1e4, 0)} cm²</td><td>${M.PASCAL.F1} N</td><td>${f(M.PASCAL.stroke * 100, 0)} cm</td></tr>
        <tr><td>बड़ा पिस्टन</td><td>${f(M.PASCAL.A2 * 1e4, 0)} cm²</td><td>${f(M.PASCAL.F2, 0)} N</td><td>${f(M.PASCAL.stroke * 100 * M.PASCAL.A1 / M.PASCAL.A2, 0)} cm</td></tr>
      </table>
      <p class="hintline">हर छोटा तीर ${f(M.PASCAL.A1 * 1e4, 0)} cm² के एक टुकड़े पर Δ<i>P</i> है: छोटे पिस्टन के नीचे एक, बड़े के नीचे सोलह। हर दीवार पर Δ<i>P</i> देखने के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('pascal', -0.15, 0.8), az: -18, el: 14, dist: 7.2 }, lit: 'pascal', scene: 'pascal', look: {},
    fig: "वही ΔP, सोलह गुना क्षेत्रफल",
  },
  {
    kicker: '8.4', title: "उत्प्लावन", sub: "आर्किमिडीज़ का सिद्धांत",
    body: `
      <p class="lede">पानी डूबी हुई वस्तु की हर सतह पर दबाव डालता है, और नीचे की ओर अधिक ज़ोर से। बगल के धक्के कट जाते हैं; नीचे की सतह पर ऊपर का धक्का ऊपर की सतह पर नीचे के धक्के से अधिक होता है। यही अंतर <b>उत्प्लावन बल</b> है।</p>
      <p>भुजा <i>s</i> के घन के लिए: (<i>P</i><sub>bottom</sub> − <i>P</i><sub>top</sub>)<i>s</i>² = ρ<i>gs</i>·<i>s</i>² = ρ<i>Vg</i>, यानी उसके द्वारा हटाए गए पानी का भार:</p>
      <div class="eq">${tex(String.raw`F_b = \rho_\text{fluid} V_\text{displaced}\, g`)}</div>
      <p>घन के अंदर जाने के साथ यह बढ़ता है, फिर चाहे जितना गहरा हो, ${f(M.BUOY.Fb, 0)} N पर स्थिर रहता है। डोरी शेष भार सँभालती है, यानी <b>आभासी भार</b> <i>T</i> = <i>W</i> − <i>F</i><sub>b</sub> = ${f(M.BUOY.W - M.BUOY.Fb, 0)} N, ${f(M.BUOY.W, 0)} N के बजाय।</p>
      <div class="charts">${chart({ x0: -0.35, x1: 0.75, y0: 0, y1: 900, xlabel: "निचले फलक की गहराई (m)", ylabel: "बल (N)", cursors: ['fb', 'T'], label: "उत्प्लावन बल और डोरी में तनाव, घन की गहराई के साथ", h: 140, xlabels: ['−0.35', '0.75'],
        series: [{ pts: sample(d => M.buoy(M.BUOY.L0 - d).Fb, -0.35, 0.75), tag: [0.45, M.BUOY.Fb + 10, 'F_b'] }, { pts: sample(d => M.buoy(M.BUOY.L0 - d).T, -0.35, 0.75), tag: [0.45, M.BUOY.W - M.BUOY.Fb + 10, "T = W − F_b"] }, { cls: 'trend', pts: [[-0.35, M.BUOY.W], [0.75, M.BUOY.W]], tag: [0.6, M.BUOY.W + 10, 'W'] }] })}</div>
      <p class="hintline">गेज दाब, ${f(SC.buoyP * 1e5, 1)} cm प्रति kPa; बल ${f(SC.buoyF * 1000, 1)} mm प्रति N। हर फलक का कुल धक्का देखने के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('buoy', 0, 0.95), az: -20, el: 8, dist: 6.8 }, lit: 'cube', scene: 'buoy', look: {},
    fig: `डोरी से लटका ${f(M.BUOY.s * 100, 0)} cm का ऐलुमिनियम घन`,
  },
  {
    kicker: '8.5', title: "तैरना या डूबना", sub: "घनत्वों की तुलना करें",
    body: `
      <p class="lede">यदि कोई वस्तु पानी से कम घनत्व की है, तो वह तब तक ही डूबती है जब तक उसके द्वारा हटाए गए पानी का भार उसके अपने भार के बराबर न हो जाए: ρ<sub>द्रव</sub><i>V</i><sub>नीचे</sub><i>g</i> = ρ<sub>वस्तु</sub><i>Vg</i>, अतः</p>
      <div class="eq">${tex(String.raw`\frac{V_\text{under}}{V} = \frac{\rho_\text{obj}}{\rho_\text{fluid}}`)}</div>
      <table class="data">
        <tr><th></th><th>ρ (kg/m³)</th><th>परिणाम</th></tr>
        <tr><td>लकड़ी का गुटका</td><td>${M.WOOD.rho}</td><td>तैरता है, ${f(100 * M.WOOD.draft / M.WOOD.s, 0)}% डूबा</td></tr>
        <tr><td>बर्फ़</td><td>${M.ICE.rho}</td><td>तैरती है, ${f(100 * M.ICE.draft / M.ICE.s, 1)}% डूबी</td></tr>
        <tr><td>इस्पात की गेंद</td><td>${M.BALL.rho}</td><td>डूबती है</td></tr>
        <tr><td>इस्पात का जहाज़, औसत</td><td>${f(M.SHIP.avg, 0)}</td><td>तैरता है, ${f(M.SHIP.draft * 100, 1)} cm गहरा</td></tr>
      </table>
      <p>समुद्री जल में हिमशैल ${f(100 * M.fractionUnder(917, M.RHO_SEA), 0)}% डूबा होता है। गेंद का <i>F</i><sub>b</sub> = ${f(M.BALL.Fb, 0)} N उसके ${f(M.BALL.W, 0)} N भार के बराबर नहीं हो पाता; बाकी बल फ़र्श ऊपर की ओर लगाता है। जहाज़ वायु को घेरने के आकार में ढला इस्पात है।</p>
      <div class="charts">${chart({ x0: 0, x1: 1.5, y0: 0, y1: 1.15, xlabel: "ρ_वस्तु / ρ_पानी", ylabel: "पानी में डूबा भाग", label: "डूबा हुआ भाग, घनत्व अनुपात के साथ: अनुपात के बराबर, 1 तक, जहाँ वस्तुएँ डूब जाती हैं", h: 104, ylabels: ['', '0'],
        series: [{ pts: [[0, 0], [1, 1], [1.5, 1]], tag: [1.02, 1.0, "डूबती है →"] }], marks: [[M.SHIP.avg / 1000, M.SHIP.avg / 1000, 'ship'], [0.6, 0.6, 'wood'], [0.917, 0.917, 'ice', -26, -8]] })}</div>
      <p class="hintline">बल, प्रति N ${f(SC.floatF * 1000, 1)} mm। हटाए गए पानी को ऊपर उठाने के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('float', 0.15, 0.55), az: -10, el: 9, dist: 12.5 }, lit: 'float', scene: 'float', look: {},
    fig: "लकड़ी, बर्फ़, इस्पात की गेंद, इस्पात का जहाज़",
  },
  {
    kicker: '8.6', title: "सांतत्य", sub: "जो अंदर जाता है, वही बाहर आता है",
    body: `
      <p class="lede">पानी को दबाया नहीं जा सकता और पाइप से रिसाव नहीं होता, इसलिए हर सेकंड हर अनुप्रस्थ काट से समान आयतन गुज़रता है। यही <b>आयतन प्रवाह दर</b> है, <i>Q</i> = <i>Av</i>:</p>
      <div class="eq">${tex(String.raw`A_1 v_1 = A_2 v_2`)}</div>
      <p>पाइप की त्रिज्या आधी हो जाती है, क्षेत्रफल एक चौथाई, इसलिए पानी की चाल चार गुनी हो जाती है: ${f(M.FLOW.v1, 1)} m/s से ${f(M.FLOW.v2, 1)} m/s। हर जगह <i>Q</i> = ${f(M.FLOW.Q * 1000, 0)} L/s है।</p>
      <p>पानी के गहरे टुकड़े को देखिए: चौड़े भाग में वह छोटा और मोटा है; संकरे भाग में वही आयतन लंबा और पतला है। नली पर अँगूठा रखने से भी यही होता है।</p>
      <div class="charts">${chart({ x0: 0, x1: 0.3, y0: 0, y1: 3, xlabel: "अनुप्रस्थ काट क्षेत्रफल A (m²)", ylabel: "चाल v = Q/A (m/s)", cursors: ['flow'], label: "चाल, अनुप्रस्थ काट के क्षेत्रफल के साथ: v, 1/A की तरह घटती है", h: 150,
        series: [{ pts: sample(A => Math.min(M.FLOW.Q / A, 3), M.FLOW.Q / 3, 0.3) }], marks: [[M.FLOW.A1, M.FLOW.v1, 'A₁', -6, -10], [M.FLOW.A2, M.FLOW.v2, 'A₂']] })}</div>
      <p class="hintline">वेग, प्रति m/s ${f(SC.flowV * 100, 0)} cm। पाइप के दोनों अनुप्रस्थ काट बाहर निकालने के लिए पाइप पर क्लिक कीजिए।</p>`,
    cam: { target: at('continuity', 0, PY6 + 0.1), az: -12, el: 14, dist: 14 }, lit: 'pipe', scene: 'continuity', look: {},
    fig: "चौथाई क्षेत्रफल, चार गुनी चाल",
  },
  {
    kicker: '8.7', title: "बरनूली", sub: "तरल के लिए ऊर्जा संरक्षण",
    body: `
      <p class="lede">पाइप में पानी के एक अंश के साथ चलिए। जहाँ वह तेज़ होता है, वहाँ उसे आगे कोई धकेलता है: उसके पीछे दाब आगे से अधिक होना चाहिए। इसलिए <b>तेज़ प्रवाह का अर्थ कम दाब</b> है।</p>
      <p>प्रवाह के अनुदिश प्रति आयतन ऊर्जा संरक्षित रहती है (आदर्श द्रव, स्थिर प्रवाह):</p>
      <div class="eq">${tex(String.raw`P + \tfrac12\rho v^2 + \rho g y = \text{constant}`)}</div>
      <table class="data">
        <tr><th></th><th><i>v</i></th><th><i>y</i></th><th><i>P</i> (गेज)</th></tr>
        ${Bp.map((p, k) => `<tr><td>${k + 1} ${["चौड़ा, नीचा", "संकरा, नीचा", "चौड़ा, ऊँचा"][k]}</td><td>${f(p.v, 1)} m/s</td><td>${f(p.y, 1)} m</td><td>${kPa(p.P)}</td></tr>`).join('')}
      </table>
      <div class="charts">${bernBars()}</div>
      <p class="hintline">आधी चाल। दाब, प्रति kPa ${f(SC.bernP * 1e5, 1)} cm। पट्टियों को पाइप के बगल में खड़ा करने के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('bernoulli', 0.8, PY7 + 0.6), az: -12, el: 10, dist: 24.5 }, lit: 'bernoulli', scene: 'bernoulli', look: {},
    fig: "संकरी जगह पर तेज़, ऊँचाई पर धीमा",
  },
  {
    kicker: '8.8', title: "टॉरिसेली का नियम", sub: "छेद से निकलती धार",
    body: `
      <p class="lede">पानी सतह से <i>h</i> नीचे बने छेद से निकलता है। खुली सतह (वायुमंडलीय, लगभग स्थिर) से धारा (फिर वायुमंडलीय) तक बर्नूली लगाइए: दाब वाले पद कट जाते हैं, और ρ<i>gh</i> = ½ρ<i>v</i>² बचता है, अतः</p>
      <div class="eq">${tex(String.raw`v = \sqrt{2gh}`)}</div>
      <p>यह चाल उतनी ही है जितनी <i>h</i> ऊँचाई से मुक्त रूप से गिरती बूँद की होती है। यहाँ <i>h</i> शुरू में ${f(M.TANK.h0, 1)} m है, इसलिए <i>v</i> = ${f(M.torricelli(M.TANK.h0))} m/s। टंकी खाली होने पर <i>h</i> और <i>v</i> साथ-साथ घटते हैं।</p>
      <p>बाहर निकलते ही हर बूँद प्रक्षेप्य है: आड़े <i>v</i> से चलती है और ${f(M.jetFlight, 3)} s में ${f(M.TANK.yh, 2)} m गिरती है। इसका परास ${tex.inline(String.raw`vt = 2\sqrt{h\,y_\text{hole}}`)} है, भरी टंकी में ${f(M.jetRange(M.TANK.h0))} m।</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 5, xlabel: "छेद के ऊपर पानी की ऊँचाई h (m)", ylabel: "धार की चाल v (m/s)", cursors: ['tank'], label: "धारा की चाल, पानी की ऊँचाई के साथ: 2gh का वर्गमूल", h: 150,
        series: [{ pts: sample(h => M.torricelli(h), 0, 1.2) }] })}</div>
      <p class="hintline">वेग, प्रति m/s ${f(SC.jetV * 100, 0)} cm। बूँद के वेग को घटकों में बाँटने के लिए टंकी पर क्लिक कीजिए।</p>`,
    cam: { target: at('torricelli', -0.05, 1.15), az: -14, el: 10, dist: 10 }, lit: 'tank', scene: 'torricelli', look: {},
    fig: "छेद से खाली होती टंकी",
  },
];

// ---------- click a scene: what it breaks into ----------
const b4 = s => s.st4;
export const PLATES = {
  blocks: { text: `हर घन आठ छोटे घनों में बँट जाता है। हर टुकड़े का द्रव्यमान आठवाँ भाग और आयतन भी आठवाँ भाग होता है, इसलिए घनत्व वही रहता है। घनत्व पदार्थ का गुण है, मात्रा का नहीं।`,
    facts: () => M.MATERIALS.map(m => [`${m.name}: ${f(m.mass / 8, 3)} kg / 0.125 L`, `${m.rho} kg/m³`]) },
  feet: { text: `लोग ऊपर उठ जाते हैं और बर्फ़ पर उनके संपर्क क्षेत्र रह जाते हैं। दोनों के लिए कुल बल समान ${f(M.PERSON.W, 0)} N है; स्नोशू इसे आठ गुने क्षेत्रफल पर फैलाते हैं, इसलिए हर क्षेत्र पर दाब आठ गुना कम है।`,
    facts: () => [["भार W", `${f(M.PERSON.W, 0)} N`], ["जूते: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SHOE.A, 3)} = ${kPa(M.P_SHOE)}`], ["स्नोशू: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SNOWSHOE.A, 2)} = ${kPa(M.P_SNOW, 2)}`], ['ratio', `${f(M.P_SHOE / M.P_SNOW, 0)}×`]] },
  diver: { text: `गहरा स्तंभ गोताखोर के ठीक ऊपर का पानी है, जिसका अनुप्रस्थ काट 1 m² है। 1 m² पर फैला इसका भार गेज दाब ρgh है। ऊपर वायुमंडल जोड़ दीजिए तो निरपेक्ष दाब मिलता है। नीचे से आने वाले तीर ऊपर से आने वालों से थोड़े लंबे हैं: गोताखोर के पैर सिर से अधिक गहरे हैं।`,
    facts: s => { const d = M.diveDepth(s.clock); return [["गहराई h", `${f(d, 2)} m`], ["स्तंभ का भार ρ(1 m²)h g", `${f(M.gauge(d) / 1000, 1)} kN`], ["गेज दाब ρgh", kPa(M.gauge(d))], ["निरपेक्ष P₀ + ρgh", kPa(M.pAt(d))], ["वायुमंडल में", `${f(M.pAt(d) / M.P0, 2)} atm`]]; } },
  pascal: { text: `धक्के से बना अतिरिक्त दाब हर दीवार और दोनों पिस्टनों पर समान है। अंतर उस क्षेत्रफल का है जिस पर वह लगता है: बड़े पिस्टन के नीचे क्षेत्रफल सोलह गुना है, इसलिए बल भी सोलह गुना है।`,
    facts: s => { const p = M.pascal(s.clock); return [["हर जगह ΔP", kPa(M.PASCAL.dP, 2)], ["F₁ = ΔP·A₁", `${M.PASCAL.F1} N`], ["F₂ = ΔP·A₂", `${f(M.PASCAL.F2, 0)} N`], ["छोटा पिस्टन नीचे d₁", `${f(p.d1 * 100, 1)} cm`], ["बड़ा पिस्टन ऊपर d₂", `${f(p.d2 * 100, 2)} cm`], ["कार्य F₁d₁ = F₂d₂", `${f(M.PASCAL.F1 * p.d1, 2)} J`]]; } },
  cube: { text: `हर फलक के तीर उस फलक के कुल बल से बदल जाते हैं, जो फलक के केंद्र पर <i>P</i>·<i>A</i> है। चारों बगल के फलक जोड़ों में कट जाते हैं। तल में से शीर्ष घटाने पर उत्प्लावन बल मिलता है, जो घन द्वारा हटाए गए पानी के भार के बराबर है।`,
    facts: s => { const b = b4(s), A = M.BUOY.s ** 2, top = M.gaugeAtY(b.yb + M.BUOY.s, b.L) * A, bot = M.gaugeAtY(b.yb, b.L) * A;
      return [["तली पर ऊपर की ओर", `${f(bot, 1)} N`], ["ऊपरी सतह पर नीचे की ओर", `${f(top, 1)} N`], ["F_b = तली − ऊपरी सतह", `${f(bot - top, 1)} N`], ["ρ V_under g", `${f(b.Fb, 1)} N`], ["तनाव T = W − F_b", `${f(b.T, 1)} N`], ["जल-स्तर में वृद्धि", `${f((b.L - M.BUOY.L0) * 1000, 1)} mm`]]; } },
  float: { text: `हर नीला खंड वह पानी है जिसे वह वस्तु हटाती है, ऊपर उठाया हुआ। तैरने वालों के लिए इसका भार ठीक वस्तु के भार के बराबर है। इस्पात की गेंद अपना पूरा आयतन हटाती है, फिर भी वह पर्याप्त नहीं है।`,
    facts: () => [["लकड़ी: W = F_b", `${f(M.WOOD.W, 0)} N`], ["बर्फ़: W = F_b", `${f(M.ICE.W, 0)} N`], ["स्टील की गेंद: W, F_b", `${f(M.BALL.W, 0)} N, ${f(M.BALL.Fb, 0)} N`], ["जहाज़: W = F_b", `${f(M.SHIP.W, 0)} N (${f(M.SHIP.m, 1)} kg इस्पात)`]] },
  pipe: { text: `दोनों अनुप्रस्थ काट बाहर खिसक आते हैं। हर सेकंड दोनों से ${f(M.FLOW.Q * 1000, 0)} L गुज़रता है: ${f(M.FLOW.A1, 3)} m² से ${f(M.FLOW.v1, 1)} m/s पर, और ${f(M.FLOW.A2, 3)} m² से ${f(M.FLOW.v2, 1)} m/s पर।`,
    facts: s => { const A = M.PIPE1.area(s.slab6); return [['A₁v₁', `${f(M.FLOW.A1, 4)} × ${f(M.FLOW.v1, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ['A₂v₂', `${f(M.FLOW.A2, 4)} × ${f(M.FLOW.v2, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ["गहरा खंड: A", `${f(A, 4)} m²`], ["इसकी चाल Q/A", `${f(M.FLOW.Q / A, 2)} m/s`]]; } },
  bernoulli: { text: `हर बिंदु के पीछे उसकी प्रति आयतन ऊर्जा खड़ी है: दाब (हल्का), गतिज ½ρv² (नीला) और स्थितिज ρgy (धूसर)। ये भाग आपस में अदला-बदली करते हैं, पर स्तंभों की ऊँचाई हमेशा समान रहती है। यही अदला-बदली पंख को ऊपर उठाती है: उसके वक्र ऊपरी सतह पर हवा तेज़ चलती है, इसलिए वह ऊपर से नीचे की अपेक्षा कम दाब डालती है।`,
    facts: () => Bp.map((p, k) => [`बिंदु ${k + 1}: P + ½ρv² + ρgy`, `${f(p.P / 1000, 1)} + ${f(p.K / 1000, 1)} + ${f(p.U / 1000, 1)} = ${f((p.P + p.K + p.U) / 1000, 1)} kPa`]) },
  tank: { text: `बिंदीदार रेखा वर्तमान चाल का पथ है। निकलने के 0.25 s बाद दिखाई गई बूँद की क्षैतिज चाल वही v है जो निकलते समय थी (धूसर, आड़ा), और नीचे की ओर उसने g·t पा लिया है (धूसर, नीचे)।`,
    facts: s => { const h = s.h8, v = M.torricelli(h); return [['h', `${f(h)} m`], ["v = √(2gh)", `${f(v)} m/s`], ["½v² = gh", `${f(0.5 * v * v, 2)} = ${f(M.G * h, 2)} J/kg`], ["गिरने में लगा समय", `${f(M.jetFlight, 3)} s`], ['range', `${f(M.jetRange(h))} m`]]; } },
};
