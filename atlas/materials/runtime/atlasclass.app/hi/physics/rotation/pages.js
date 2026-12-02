// Chapter 7, page by page (after the AP Physics 1 organizer, Unit 8, with the AP Physics C additions). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, V_SCALE, A_SCALE, F_LIGHT, F_HEAVY, F_SHAPES, RACE_V, F_PAX, F_WRENCH, F_SLIP, P_SCALE, LP_SCALE } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const dg = r => (r * 180 / Math.PI).toFixed(1);
const cm = s => `${(s * 100).toFixed(s * 100 < 1 ? 1 : 0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
const sx = (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false }) {
  const X = x => sx(x, x0, x1), Y = y => sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${X(s.tag[0]) + 4}" y="${Y(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${X(x)}" cy="${Y(y)}" r="3.5"/><text class="ax" x="${X(x) + dx}" y="${Y(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${Y(0)}" y2="${Y(0)}"/>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${Y(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${Y(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
export const CH = { sx, sy };
const curvePts = (fn, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// race: where the energy goes, a stacked bar per racer
function energyBars() {
  const bw = W - 150 - P.r, rowH = 30, top = 22, mgh = M.RACE.m * M.G * M.RACE.h;
  const rows = M.RACE.list.map((o, i) => {
    const kt = 1 / (1 + o.f), y = top + i * rowH;
    return `<text class="ax" x="${140}" y="${y + 14}" text-anchor="end">${o.name}</text>
      <rect class="bar" x="150" y="${y}" width="${(bw * kt).toFixed(1)}" height="18"/>
      <rect x="${(150 + bw * kt).toFixed(1)}" y="${y}" width="${(bw * (1 - kt)).toFixed(1)}" height="18" fill="${COLOR.mid}"/>
      <text class="ax" x="${155}" y="${y + 13}">${Math.round(kt * 100)}%</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${top + 4 * rowH + 22}" role="img" aria-label="हर रेसर की गतिज ऊर्जा का स्थानांतरीय और घूर्णी अंश">
    <text class="lab" x="150" y="14">mgh = ${f(mgh)} J तल पर →</text>${rows}
    <rect class="bar" x="150" y="${top + 4 * rowH + 4}" width="12" height="10"/><text class="ax" x="168" y="${top + 4 * rowH + 13}">½mv² (आगे बढ़ना)</text>
    <rect x="290" y="${top + 4 * rowH + 4}" width="12" height="10" fill="${COLOR.mid}"/><text class="ax" x="308" y="${top + 4 * rowH + 13}">½Iω² (घूमना)</text>
  </svg>`;
}

const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const R0 = M.ROD, PX = M.PAX.list, WR = M.WRENCH, B = M.BOWL, IM = M.IMP.list, HT = M.HIT;
const D = M.DOOR.cases, [ring, discS, sphere] = M.SHAPES.list, sk0 = M.skater(0.2), sk1 = M.skater(4);

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "घूर्णन", sub: "गति की भाषा में घूमना",
    body: `
      <p class="lede">घूमते पहिये का हर बिंदु एक ही समय में एक ही <b>कोण</b> θ (रेडियन में) से घूमता है। इसलिए हम पूरे पहिये को कोणों से बताते हैं: ${tex.inline(String.raw`\omega = \frac{\Delta\theta}{\Delta t}`)} rad/s में, ${tex.inline(String.raw`\alpha = \frac{\Delta\omega}{\Delta t}`)} rad/s² में।</p>
      <p>वामावर्त दिशा धनात्मक है। यह पहिया ${f(M.WHEEL.alpha, 1)} rad/s² से तेज़ होता है, फिर उसी दर से रुकता है। तेज़ होते समय ω और α के <b>चिह्न समान</b> होते हैं; धीमे होते समय <b>विपरीत</b>। शुद्धगतिकी के समीकरण x → θ, v → ω, a → α रखकर वैसे ही लागू होते हैं:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}</td><td>Δθ नहीं</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta\theta = \omega_0 t + \tfrac12\alpha t^2`)}</td><td>ω नहीं</td></tr>
        <tr><td>${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\Delta\theta`)}</td><td>t नहीं</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 4.8, y0: 0, y1: 4, xlabel: "समय (s)", ylabel: "ω (rad/s)", cursors: ['wheelW'], label: "कोणीय वेग बनाम समय: पहले बढ़ता, फिर घटता",
        series: [{ pts: curvePts(t => M.wheel(t).w, 0, M.WHEEL.run, 48), tag: [0.5, 1.6, "α > 0"] }, { cls: 'trend', pts: [], tag: [3.5, 2.4, "α < 0"] }] })}</div>
      <p class="hintline">पहिये पर क्लिक कीजिए और देखिए कि वह कितने कोण से घूमा है।</p>`,
    cam: { target: [STATIONS.wheel, 1.15, 0], az: -14, el: 6, dist: 7.2 }, lit: 'wheel', scene: 'wheel', look: {},
    fig: "एक पहिया जो तेज़ घूमता है, फिर रुकता है",
  },
  {
    kicker: '7.1', title: "दो सवार", sub: "v = rω",
    body: `
      <p class="lede">मेरी-गो-राउंड पर दोनों सवारों का ω एक ही होता है। किनारे वाली सवार उसी समय में बड़ा वृत्त पूरा करती है, इसलिए वह तेज़ चलती है: त्रिज्या दोगुनी, चाल दोगुनी।</p>
      <table class="data">
        <tr><th></th><th>रैखिक</th><th>कोणीय</th><th>संबंध</th></tr>
        <tr><td>विस्थापन</td><td>Δx</td><td>Δθ</td><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td></tr>
        <tr><td>वेग</td><td>v</td><td>ω</td><td>${tex.inline(String.raw`v = r\omega`)}</td></tr>
        <tr><td>त्वरण</td><td>a<sub>t</sub></td><td>α</td><td>${tex.inline(String.raw`a_t = r\alpha`)}</td></tr>
      </table>
      <p>दिशा बदलने के कारण हर सवार का केंद्र की ओर अभिकेंद्रीय त्वरण a<sub>c</sub> = rω² भी होता है।</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 2.5, xlabel: "समय (s)", ylabel: "चाल v (m/s)", cursors: ['disc1', 'disc2'], label: "दोनों सवारों की चाल बनाम समय",
        series: [{ pts: curvePts(t => M.DISC.r2 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.3, 1.75, `r = ${M.DISC.r2} m`] }, { pts: curvePts(t => M.DISC.r1 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.75, 0.12, `r = ${M.DISC.r1} m`] }] })}</div>
      <p class="hintline">हर सवार का त्वरण अलग-अलग देखने के लिए क्लिक कीजिए। v: ${cm(V_SCALE)} प्रति m/s; a: ${cm(A_SCALE)} प्रति m/s²।</p>`,
    cam: { target: [STATIONS.disc, 0.7, 0], az: -10, el: 42, dist: 10.5 }, lit: 'disc', scene: 'disc', look: {},
    fig: "दो सवार, एक ω",
  },
  {
    kicker: '7.2', title: "बल-आघूर्ण", sub: "जो चीज़ों को घुमाता है",
    body: `
      <p class="lede">धक्का दरवाज़े को तभी घुमाता है जब वह कब्ज़े से दूर लगे, सीधे उसकी ओर नहीं। इसका घुमाने का प्रभाव <b>बल-आघूर्ण</b> है, N·m में:</p>
      <div class="eq">${tex(String.raw`\tau = rF\sin\phi = F \times \text{lever arm}`)}</div>
      <p>r कब्ज़े से धक्के के बिंदु तक है, φ, r और F के बीच का कोण है। केवल F sin φ, यानी दरवाज़े के लंबवत भाग, उसे घुमाता है।</p>
      <table class="data">
        <tr><th>वही ${f(M.DOOR.F, 0)} N का धक्का</th><th>τ (N·m)</th></tr>
        ${D.map(c => `<tr><td>${c.name}</td><td>${f(c.tau)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: 0, y1: 10, xlabel: "r और F के बीच कोण φ (°)", ylabel: "τ (N·m)", label: "दो दूरियों पर बल-आघूर्ण बनाम धक्के का कोण",
        series: [{ pts: curvePts(p => M.torque(0.85, M.DOOR.F, p), 0, 180), tag: [122, 7.6, "r = 0.85 m"] }, { pts: curvePts(p => M.torque(0.425, M.DOOR.F, p), 0, 180), tag: [118, 1.4, "r = 0.425 m"] }],
        marks: [[90, D[0].tau, '', 0, 0], [90, D[1].tau, '', 0, 0], [30, D[2].tau, '30°', -26, -6]] })}</div>
      <p class="hintline">हर बल-भुजा खींचने के लिए दरवाज़ों पर क्लिक कीजिए। तीर ${cm(F_LIGHT)} प्रति न्यूटन।</p>`,
    cam: { target: [STATIONS.doors + 0.05, 0.6, -0.4], az: -14, el: 48, dist: 14.5 }, lit: 'doors', scene: 'doors', look: {},
    fig: "वही धक्का, तीन बल-आघूर्ण",
  },
  {
    kicker: '7.3', title: "साम्यावस्था", sub: "धक्का नहीं, घूर्णन नहीं",
    body: `
      <p class="lede">एक तख़्ते का पुल, और उस पर धीरे-धीरे खिसकाई गई ${M.PLANK.m} kg की पेटी। स्थिर रहने के लिए Σ<i>F</i> = 0 <i>और</i> Στ = 0 होना चाहिए।</p>
      <p>बल-आघूर्ण उस बिंदु के परितः लीजिए जहाँ सबसे अधिक अज्ञात हों: आधार A, जहाँ <i>F</i><sub>A</sub> की कोई बल-भुजा नहीं है। वामावर्त +, दक्षिणावर्त −:</p>
      <div class="eq">${tex(String.raw`L \cdot F_B - \frac{L}{2} \cdot Mg - x \cdot mg = 0`)}</div>
      <p>तब Σ<i>F</i> = 0 से <i>F</i><sub>A</sub> = (M + m)g − <i>F</i><sub>B</sub> मिलता है। पेटी जिस आधार के जितने पास होती है, वह आधार उतना ही अधिक भार सँभालता है।</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 400, xlabel: "A से पेटी की स्थिति x (m)", ylabel: "आधार बल (N)", cursors: ['plankA', 'plankB'], label: "पेटी की स्थिति के साथ आधार बल",
        series: [{ pts: curvePts(x => M.plank(x).FA, 0, 4, 4), tag: [3.55, M.plank(3.55).FA + 4, "F<tspan baseline-shift=\"sub\" font-size=\"8\">A</tspan>"] }, { pts: curvePts(x => M.plank(x).FB, 0, 4, 4), tag: [3.55, M.plank(3.55).FB - 60, "F<tspan baseline-shift=\"sub\" font-size=\"8\">B</tspan>"] }] })}</div>
      <p class="hintline">A के परितः बल-आघूर्ण देखने के लिए तख़्ते पर क्लिक कीजिए। तीर ${cm(F_HEAVY)} प्रति न्यूटन।</p>`,
    cam: { target: [STATIONS.plank, 1.3, 0], az: -14, el: 10, dist: 13 }, lit: 'plank', scene: 'plank', look: {},
    fig: `${M.PLANK.M} kg का तख़्ता, ${M.PLANK.m} kg की पेटी`,
  },
  {
    kicker: '7.4', title: "सीढ़ी", sub: "यह कितनी कम झुकाई जा सकती है?",
    body: `
      <p class="lede">${M.LADDER.m} kg की सीढ़ी खुरदरे फ़र्श पर चिकनी दीवार के सहारे टिकी है, जो केवल सीधे बाहर की ओर धकेल सकती है।</p>
      <p>बल: <i>F</i><sub>N</sub> = mg और <i>f</i><sub>s</sub> = <i>F</i><sub>w</sub>। पाद-बिंदु O के परितः बल-आघूर्ण लेने पर दो बल हट जाते हैं:</p>
      <div class="eq">${tex(String.raw`(L\sin\theta) \cdot F_w = \left(\tfrac12 L\cos\theta\right) \cdot mg`)}</div>
      <p>सीढ़ी जितनी नीची होगी, पाद को उतने ही अधिक घर्षण की ज़रूरत होगी। घर्षण अधिकतम μ<sub>s</sub>mg हो सकता है, इसलिए ${tex.inline(String.raw`\tan\theta_\text{min} = \frac{1}{2\mu_s}`)} से नीचे वह फिसल जाती है: μ<sub>s</sub> = ${f(M.LADDER.muS)} के लिए ${dg(M.LADDER.thMin)}°, चाहे द्रव्यमान या लंबाई कुछ भी हो।</p>
      <div class="charts">${chart({ x0: 40, x1: 85, y0: 0, y1: 120, xlabel: "सीढ़ी का कोण θ (°)", ylabel: "आवश्यक घर्षण (N)", cursors: ['ladder'], label: "सीढ़ी के कोण के साथ आवश्यक घर्षण",
        series: [{ pts: curvePts(d => Math.min(M.ladder(d * Math.PI / 180).f, 120), 41.2, 85) }, { cls: 'trend', pts: [[40, M.LADDER.muS * M.LADDER.W], [85, M.LADDER.muS * M.LADDER.W]], tag: [64, M.LADDER.muS * M.LADDER.W + 4, "घर्षण द्वारा दिया जा सकने वाला अधिकतम बल"] }],
        marks: [[dg(M.LADDER.thMin), M.LADDER.muS * M.LADDER.W, `θ<tspan baseline-shift="sub" font-size="8">min</tspan> = ${dg(M.LADDER.thMin)}°`, -62, 22]] })}</div>
      <p class="hintline">O के परितः बल-भुजाएँ देखने के लिए सीढ़ी पर क्लिक कीजिए। तीर ${cm(F_HEAVY)} प्रति न्यूटन।</p>`,
    cam: { target: [STATIONS.ladder + 0.15, 1.45, 0], az: -18, el: 8, dist: 11.5 }, lit: 'ladder', scene: 'ladder', look: {},
    fig: "खुरदरे फर्श पर एक सीढ़ी",
  },
  {
    kicker: '7.5', title: "जड़त्व आघूर्ण", sub: "Στ = Iα",
    body: `
      <p class="lede">घूर्णन के लिए न्यूटन का दूसरा नियम Στ = Iα है। <b>जड़त्व आघूर्ण</b> ${tex.inline(String.raw`I = \sum mr^2`)} द्रव्यमान की भूमिका निभाता है, और अक्ष से दूर का द्रव्यमान सबसे अधिक मायने रखता है।</p>
      <p>हर आकार का द्रव्यमान ${f(M.SHAPES.M, 1)} kg, त्रिज्या ${f(M.SHAPES.R, 1)} m है और उसके किनारे लिपटी डोरी पर वही ${f(M.SHAPES.F, 1)} N का खिंचाव है: τ = ${f(M.SHAPES.tau)} N·m।</p>
      <table class="data">
        <tr><th></th><th>${tex.inline(String.raw`I = fMR^2`)}</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${M.SHAPES.list.map(s => `<tr><td>${s.key}</td><td>${tex.inline(String.raw`${{ '½': String.raw`\tfrac12`, '⅖': String.raw`\tfrac25` }[s.frac] ?? ''}MR^2`)}</td><td>${f(s.alpha)} rad/s²</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 8, xlabel: "समय (s)", ylabel: "ω (rad/s)", cursors: ['sh0', 'sh1', 'sh2'], label: "छल्ले, चकती और गोले का कोणीय वेग",
        series: M.SHAPES.list.map(s => ({ pts: [[0, 0], [2.4, s.alpha * 2.4]], tag: [1.75, s.alpha * 1.75 + (s.key === 'sphere' ? 0.5 : s.key === 'disc' ? -0.3 : 0), s.key] })) })}</div>
      <p class="hintline">चकती को छल्लों में काटने के लिए आकारों पर क्लिक कीजिए। तीर ${cm(F_SHAPES)} प्रति न्यूटन।</p>`,
    cam: { target: [STATIONS.inertia, 1.15, 0], az: -10, el: 22, dist: 10.2 }, lit: 'inertia', scene: 'inertia', look: {},
    fig: "वही बल-आघूर्ण, तीन आकार",
  },
  {
    kicker: "7.6 · AP Physics C", title: "I का योग करना", sub: "I = ∫ r² dm",
    body: `
      <p class="lede">किसी पिंड को छोटे टुकड़ों dm में काटिए और हर एक के लिए r² dm जोड़िए: ${tex.inline(String.raw`I = \int r^2\,dm`)}। उत्तर इस पर निर्भर करता है कि अक्ष कहाँ है।</p>
      <p>एक एकसमान छड़ (${f(R0.M, 1)} kg, ${f(R0.L, 1)} m) का ${tex.inline(String.raw`\lambda = \frac{M}{L}`)} होता है, इसलिए एक टुकड़े dx का dm = λ dx है। चकती पतले छल्लों से बनी है, हर एक का dm = σ·2πr dr (${tex.inline(String.raw`\sigma = \frac{M}{\pi R^2}`)}):</p>
      <table class="data">
        <tr><td>छड़, अक्ष केंद्र पर</td><td>${tex.inline(String.raw`\int_{-L/2}^{L/2} \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac{1}{12}ML^2`)}</td></tr>
        <tr><td>छड़, अक्ष सिरे पर</td><td>${tex.inline(String.raw`\int_0^L \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac13 ML^2`)}</td></tr>
        <tr><td>चकती, अक्ष केंद्र पर</td><td>${tex.inline(String.raw`\int_0^R r^2 \cdot \sigma 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`\tfrac12 MR^2`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 1.8, xlabel: "अक्ष से दूरी r (m)", ylabel: "dI/dr = λr² (kg·m)", cursors: ['integE', 'integC'], label: "अक्ष से दूरी के साथ छड़ की प्रति मीटर लंबाई का I में योगदान",
        series: [{ cls: 'bar', pts: [[0, 0], ...curvePts(r => R0.lam * r * r, 0, 1.2, 40), [1.2, 0]] }, { pts: curvePts(r => R0.lam * r * r, 0, 1.2, 40), tag: [0.25, 1.0, `सिरा: क्षेत्रफल 0→L = ${f(R0.Iend, 2)}`] }, { cls: 'trend', pts: [[0.6, 0], [0.6, 1.8]], tag: [0.62, 0.15, `केंद्र: 2 × (0→L/2) = ${f(R0.Icm, 2)}`] }] })}</div>
      <p class="hintline">टुकड़ों और छल्लों को अलग करने और योग की समाकल से तुलना करने के लिए क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.integ - 0.3, 1.0, 0], az: -10, el: 22, dist: 14.5 }, lit: 'integ', scene: 'integ', look: {},
    fig: "टुकड़े और वलय",
  },
  {
    kicker: "7.7 · AP Physics C", title: "समांतर अक्ष", sub: "I = I<sub>cm</sub> + Md²",
    body: `
      <p class="lede">अक्ष को द्रव्यमान केंद्र से दूरी d पर ले जाइए और I में Md² की वृद्धि हो जाती है:</p>
      <div class="eq">${tex(String.raw`I = I_\text{cm} + Md^2`)}</div>
      <p>सिरे पर कीलित होने पर ${tex.inline(String.raw`d = \frac{L}{2}`)}: ${tex.inline(String.raw`\tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2`)} (कब्ज़ों पर लगा दरवाज़ा: ⅓MW²)। इसलिए वही τ = ${f(M.PAX.tau)} N·m इसे चार गुना धीरे घुमाता है।</p>
      <table class="data">
        <tr><th>कीलित बिंदु</th><th>I<sub>cm</sub></th><th>${tex.inline(String.raw`Md^2`)}</th><th>I</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${PX.map(p => `<tr><td>${p.key}</td><td>${f(R0.Icm)}</td><td>${f(R0.M * p.d * p.d)}</td><td>${f(p.I)}</td><td>${f(p.alpha)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 4.5, xlabel: "समय (s)", ylabel: "ω (rad/s)", cursors: ['pax0', 'pax1'], label: "दोनों छड़ों का कोणीय वेग बनाम समय",
        series: PX.map((p, i) => ({ pts: [[0, 0], [2.4, p.alpha * 2.4]], tag: i ? [1.25, p.alpha * 1.25 + 0.15, "सिरे पर कीलित"] : [0.75, 2.2, "केंद्र पर"] })) })}</div>
      <p class="hintline">दूरी d देखने के लिए छड़ों पर क्लिक कीजिए। तीर ${cm(F_PAX)} प्रति न्यूटन।</p>`,
    cam: { target: [STATIONS.parallel - 0.45, 0.8, 0.15], az: -10, el: 55, dist: 11 }, lit: 'parallel', scene: 'parallel', look: {},
    fig: "वही धक्का, दो अक्ष",
  },
  {
    kicker: '7.8', title: "कार्य और शक्ति", sub: "W = τΔθ, P = τω",
    body: `
      <p class="lede">एक ${f(WR.r, 2)} m लंबे स्पैनर पर ${f(WR.F, 0)} N का बल लगाने से एक नट घूमता है। हाथ चाप s = rΔθ के अनुदिश चलता है, इसलिए उसके द्वारा किया गया कार्य है</p>
      <div class="eq">${tex(String.raw`W = F \cdot s = F \cdot r\Delta\theta = \tau\Delta\theta`)}</div>
      <p>यह W = Fd का घूर्णी समरूप है। कार्य करने की दर शक्ति है, जो P = Fv का समरूप है:</p>
      <div class="eq">${tex(String.raw`P = \tau\omega`)}</div>
      <p>यहाँ τ = ${f(WR.tau, 0)} N·m है और ω स्थिर ${f(WR.w, 1)} rad/s है: P = ${f(WR.P, 0)} W, और 120° का एक झटका ${f(M.wrench(9).W, 1)} J लेता है। धागों का घर्षण ω को स्थिर रखता है, इसलिए यह कार्य ऊष्मा बन जाता है, घूर्णन नहीं। घर्षण न होता तो यह ½Iω² में चला जाता।</p>
      <div class="charts">${chart({ x0: 0, x1: 2.2, y0: 0, y1: 45, xlabel: "घूर्णन कोण Δθ (rad)", ylabel: "कार्य W (J)", cursors: ['wrench'], label: "घूमे गए कोण के साथ कार्य: ढाल τ वाली एक सीधी रेखा",
        series: [{ pts: [[0, 0], [WR.stroke, WR.tau * WR.stroke]], tag: [0.95, WR.tau * 0.95 + 2, `ढाल = τ = ${f(WR.tau, 0)} N·m`] }],
        marks: [[WR.stroke, WR.tau * WR.stroke, '120°', -36, 4]] })}</div>
      <p class="hintline">त्रिज्या और चाप देखने के लिए स्पैनर पर क्लिक कीजिए। तीर ${cm(F_WRENCH)} प्रति न्यूटन।</p>`,
    cam: { target: [STATIONS.wrench + 0.08, 0.15, 0.12], az: -14, el: 48, dist: 3.6 }, lit: 'wrench', scene: 'wrench', look: {},
    fig: "नट पर एक रिंच",
  },
  {
    kicker: '7.9', title: "लोटनी गति", sub: "ढलान पर दौड़",
    body: `
      <p class="lede">एक गोला, एक चकती और एक छल्ला विराम से ${dg(M.RACE.theta)}° के आनत तल पर लुढ़कते हैं, और बर्फ़ पर एक बक्सा फिसलता है। लुढ़कती वस्तुओं को कुछ ऊर्जा घूर्णन पर खर्च करनी पड़ती है:</p>
      <div class="eq">${tex(String.raw`mgh = \tfrac12 mv^2 + \tfrac12 I\omega^2`)}</div>
      <p>I = fmR² के साथ, ${tex.inline(String.raw`\omega = \frac{v}{R}`)}, ${tex.inline(String.raw`v^2 = \frac{2gh}{1 + f}`)}। द्रव्यमान और त्रिज्या कट जाते हैं; आकार गुणांक f जितना छोटा, चाल उतनी अधिक। बक्सा जीतता है, फिर गोला, चकती, छल्ला। पहाड़ी पर <i>ऊपर</i> लुढ़कते समय घूर्णन ऊर्जा अतिरिक्त ऊँचाई दिलाती है।</p>
      <div class="charts">${energyBars()}</div>
      <p class="hintline">लुढ़कती चकती की गति देखने के लिए रेसरों पर क्लिक कीजिए। तीर ${cm(RACE_V)} प्रति m/s।</p>`,
    cam: { target: [STATIONS.race + 0.15, 0.6, 0], az: -14, el: 36, dist: 12.5 }, lit: 'race', scene: 'race', look: {},
    fig: "बक्सा, गोला, चकती, वलय",
  },
  {
    kicker: "7.10 · AP Physics C", title: "फिसलना, फिर लुढ़कना", sub: "एक बॉलिंग बॉल",
    body: `
      <p class="lede">एक बॉलिंग गेंद हाथ से बिना घूर्णन के ${f(B.v0, 1)} m/s पर छूटती है। उसका निचला भाग फिसलता है, इसलिए गतिज घर्षण μ<sub>k</sub>mg पीछे की ओर लगता है: यह गेंद को धीमा करता है और R पर लगकर उसे घुमाता है।</p>
      <table class="data cols">
        <tr><th>आगे की गति: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>घूर्णन: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ I = \tfrac25 mR^2`)}</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 - \mu_k g t`)}</td><td>${tex.inline(String.raw`\omega = \frac{5\mu_k g}{2R}\,t`)}</td></tr>
      </table>
      <p>v = Rω होते ही यह लुढ़कने लगती है:</p>
      <div class="eq">${tex(String.raw`t^* = \frac{2v_0}{7\mu_k g}, \quad v = \tfrac57 v_0`)}</div>
      <p>μ<sub>k</sub> = ${f(B.muK, 1)} के साथ: t* = ${f(B.tStar)} s और ${f(B.xStar)} m, फिर यह ${f(B.vf)} m/s से लुढ़कती है। ${f(0.5 * B.m * B.v0 ** 2 - M.bowl(9).K, 1)} J ऊष्मा में बदल गया।</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 2.6, xlabel: "समय (s)", ylabel: "चाल (m/s)", cursors: ['slipV', 'slipW'], label: "समय के साथ गेंद की चाल v और रिम की चाल R omega, जो t star पर मिलती हैं",
        series: [{ pts: curvePts(t => M.bowl(t).v, 0, 1.1, 50), tag: [0.22, 2.0, 'v'] }, { pts: curvePts(t => B.R * M.bowl(t).w, 0, 1.1, 50), tag: [0.24, 0.15, "Rω"] }],
        marks: [[B.tStar, B.vf, 't*', 4, 18]] })}</div>
      <p class="hintline">उसका निचला भाग कितनी तेज़ी से फिसलता है, यह देखने के लिए गेंद पर क्लिक कीजिए। v: ${cm(RACE_V)} प्रति m/s; f: ${cm(F_SLIP)} प्रति न्यूटन।</p>`,
    cam: { target: [STATIONS.slip, 0.15, 0], az: -8, el: 18, dist: 7.2 }, lit: 'slip', scene: 'slip', look: {},
    fig: "फिसलते हुए प्रक्षेपित",
  },
  {
    kicker: '7.11', title: "कुआँ", sub: "बल और बल-आघूर्ण साथ-साथ",
    body: `
      <p class="lede">${f(M.WELL.m, 1)} kg की एक बाल्टी एक रस्सी पर है, जो ${f(M.WELL.M, 1)} kg के ड्रम (ठोस बेलन) पर लिपटी है। छोड़िए: बाल्टी गिरती है और ड्रम घूमने लगता है।</p>
      <table class="data cols">
        <tr><th>बाल्टी: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>ड्रम: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ a = r\alpha`)}</th></tr>
        <tr><td>${tex.inline(String.raw`mg - T = ma`)}</td><td>${tex.inline(String.raw`rT = \tfrac12 Mr^2 \cdot \frac{a}{r}`)}, इसलिए ${tex.inline(String.raw`T = \tfrac12 Ma`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`a = \frac{mg}{m + \tfrac12 M} = ${f(M.WELL.a)}\ \text{m/s}^2`)}</div>
      <p>T = ${f(M.WELL.T)} N है, जो भार से कम है। ड्रम जितना भारी, गिरना उतना धीमा।</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 8, xlabel: "समय (s)", ylabel: "बाल्टी की चाल (m/s)", cursors: ['well'], label: "समय के साथ बाल्टी की चाल, मुक्त पतन से तुलना सहित",
        series: [{ pts: [[0, 0], [M.WELL.run, M.WELL.a * M.WELL.run]], tag: [0.78, M.WELL.a * 0.78 - 1.6, "ड्रम पर"] }, { cls: 'trend', pts: [[0, 0], [0.64, M.G * 0.64]], tag: [0.5, M.G * 0.5 + 0.6, "मुक्त पतन"] }] })}</div>
      <p class="hintline">मुक्त पतन से तुलना के लिए कुएँ पर क्लिक कीजिए। तीर ${cm(F_LIGHT)} प्रति न्यूटन।</p>`,
    cam: { target: [STATIONS.well + 0.25, 2.05, 0], az: 22, el: 8, dist: 14 }, lit: 'well', scene: 'well', look: {},
    fig: "एक बाल्टी और लिपटता हुआ ड्रम",
  },
  {
    kicker: '7.12', title: "कोणीय आवेग", sub: "τΔt = ΔL",
    body: `
      <p class="lede">घूमती हुई वस्तु में <b>कोणीय संवेग</b> L = Iω होता है। बल-आघूर्ण इसे बदलता है, ठीक वैसे जैसे बल p को बदलता है:</p>
      <div class="eq">${tex(String.raw`\Sigma\tau = \frac{\Delta L}{\Delta t}, \quad \text{so} \quad \tau\Delta t = \Delta L`)}</div>
      <p>τΔt <b>कोणीय आवेग</b> है, यानी τ–t ग्राफ़ के नीचे का क्षेत्रफल। दो एक जैसी चकरियाँ (I = ½MR² = ${f(M.IMP.I, 0)} kg·m²) किनारे पर दो धक्के पाती हैं: A में तेज़ और छोटा, B में हल्का और लंबा। क्षेत्रफल बराबर हैं, इसलिए दोनों का अंतिम L समान होता है और ω = ${f(IM[0].wf)} rad/s भी समान होता है।</p>
      <div class="charts">${chart({ x0: 0, x1: 3, y0: 0, y1: 300, xlabel: "समय (s)", ylabel: "बल-आघूर्ण τ (N·m)", cursors: ['impT0', 'impT1'], label: "दो धक्कों के लिए समय के साथ बल-आघूर्ण: बराबर क्षेत्रफल",
        series: [{ cls: 'bar', pts: [[0, 0], [0, IM[1].tau], [IM[1].dt, IM[1].tau], [IM[1].dt, 0]], tag: [1.55, IM[1].tau - 30, `B: ${IM[1].tau} × ${IM[1].dt} = ${IM[1].J}`] }, { pts: [[0, 0], [0, IM[0].tau], [IM[0].dt, IM[0].tau], [IM[0].dt, 0], [3, 0]], tag: [0.65, IM[0].tau - 50, `A: ${IM[0].tau} × ${IM[0].dt} = ${IM[0].J}`] }] })}</div>
      <p class="hintline">उसकी बल-भुजा देखने के लिए किसी चकरी पर क्लिक कीजिए। तीर ${cm(F_HEAVY)} प्रति न्यूटन।</p>`,
    cam: { target: [STATIONS.impulse, 0.5, 0.2], az: -10, el: 36, dist: 16.5 }, lit: 'impulse', scene: 'impulse', look: {},
    fig: "तेज़ और छोटा, हल्का और लंबा",
  },
  {
    kicker: '7.13', title: "घूर्णन", sub: "कोणीय संवेग, L = Iω",
    body: `
      <p class="lede">बाहरी बल-आघूर्ण न होने पर <b>कोणीय संवेग</b> L = Iω नहीं बदल सकता: I<sub>0</sub>ω<sub>0</sub> = I<sub>f</sub>ω<sub>f</sub>।</p>
      <p>एक स्केटर ${f(M.SKATE.m, 1)} kg के भार बाहर फैलाकर घूमती है, फिर उन्हें सिर के ऊपर उठा लेती है। बर्फ़ लगभग कोई बल-आघूर्ण नहीं देती। द्रव्यमान को अंदर खींचने से I घटता है, इसलिए ω बढ़ता है। L स्थिर रहता है, पर K<sub>r</sub> बढ़ता है: उसकी बाँहें कार्य करती हैं।</p>
      <table class="data">
        <tr><th></th><th>बाँहें बाहर</th><th>बाँहें ऊपर</th></tr>
        <tr><td>I (kg·m²)</td><td>${f(sk0.I)}</td><td>${f(sk1.I)}</td></tr>
        <tr><td>ω (rad/s)</td><td>${f(sk0.w)}</td><td>${f(sk1.w)}</td></tr>
        <tr><td>${tex.inline(String.raw`L = I\omega`)}</td><td>${f(sk0.L)}</td><td>${f(sk1.L)}</td></tr>
        <tr><td>${tex.inline(String.raw`K_\text{r} = \tfrac12 I\omega^2`)} (J)</td><td>${f(sk0.K)}</td><td>${f(sk1.K)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: +M.SKATE.run.toFixed(1), y0: 0, y1: 5, xlabel: "समय (s)", ylabel: "ω (rad/s)", cursors: ['skater'], label: "स्केटर का कोणीय वेग बनाम समय",
        series: [{ pts: curvePts(t => M.skater(t).w, 0, M.SKATE.run, 120) }] })}</div>
      <p class="hintline">भार कहाँ से शुरू हुए थे, यह देखने के लिए स्केटर पर क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.skater, 1.3, 0], az: -16, el: 16, dist: 9.6 }, lit: 'skater', scene: 'skater', look: {},
    fig: "बाँहें अंदर, घूर्णन तेज़",
  },
  {
    kicker: "7.14 · AP Physics C", title: "एक कण का L", sub: "L = r × p",
    body: `
      <p class="lede">सीधी रेखा में फिसलती गेंद का बिंदु O के परितः कोणीय संवेग होता है:</p>
      <div class="eq">${tex(String.raw`\vec{L} = \vec{r} \times \vec{p}, \quad |\vec{L}| = mvr\sin\phi = mvr_\perp`)}</div>
      <p>r<sub>⊥</sub> = d, O से गति की रेखा तक की दूरी है। गेंद के फिसलने पर r और φ बदलते हैं, पर r sin φ = d बना रहता है: सीधी रेखा में <b>L स्थिर रहता है</b>। फिर वह O पर कीलित ${f(HT.M, 1)} kg की छड़ से टकराती है। कील O के परितः कोई बल-आघूर्ण नहीं देती, इसलिए O के परितः L संरक्षित रहता है:</p>
      <div class="eq">${tex(String.raw`mv_0 d = -mv_f d + \tfrac13 ML^2\omega`)}</div>
      <p>प्रत्यास्थ टक्कर: ${f(HT.m, 1)} kg की गेंद ${f(-HT.v1)} m/s से लौटती है; छड़ ${f(HT.w)} rad/s से घूमती है।</p>
      <div class="charts">${chart({ x0: 0, x1: 2.1, y0: -0.4, y1: 1.4, zero: true, xlabel: "समय (s)", ylabel: "O के परितः L (kg·m²/s)", cursors: ['hitB', 'hitR', 'hitL'], label: "समय के साथ गेंद, छड़ और कुल का कोणीय संवेग",
        series: [{ pts: [[0, M.hit(0).Lb], [HT.tHit, M.hit(0).Lb], [HT.tHit, M.hit(9).Lb], [2.1, M.hit(9).Lb]], tag: [1.5, M.hit(9).Lb + 0.01, 'ball'] }, { cls: 'trend', pts: [[0, 0], [HT.tHit, 0], [HT.tHit, HT.I * HT.w], [2.1, HT.I * HT.w]], tag: [1.3, HT.I * HT.w + 0.02, 'rod'] }, { cls: 'curve total', pts: [[0, M.hit(0).L], [2.1, M.hit(0).L]], tag: [0.15, M.hit(0).L - 0.22, 'total'] }] })}</div>
      <p class="hintline">L को सदिशों के रूप में खींचने के लिए क्लिक कीजिए। p: ${cm(P_SCALE)} प्रति kg·m/s।</p>`,
    cam: { target: [STATIONS.particle - 0.4, 0.15, 0.15], az: -14, el: 52, dist: 8.5 }, lit: 'particle', scene: 'particle', look: {},
    fig: "एक गेंद, एक कील और एक छड़",
  },
];

// ---------- click a scene: what it breaks into ----------
const turns = th => (th / (2 * Math.PI));
export const PLATES = {
  wheel: { text: `बिंदीदार रेखा वह है जहाँ चिह्नित तीली से शुरू हुई थी; धूसर चाप वह कोण है जो वह तब से घूम चुकी है, θ, रेडियन में। वाल्व रिम के अनुदिश चाप s = rθ चला है। पहिये का हर बिंदु समान θ से घूमता है, पर बाहर के बिंदु अधिक दूरी तय करते हैं। एक पूरा चक्कर 2π rad का कोणीय विस्थापन है, भले ही वाल्व वहीं लौट आया हो जहाँ से चला था (रैखिक विस्थापन शून्य)।`,
    facts: s => { const q = M.wheel(s.wheel.t); return [['θ', `${f(q.th)} rad = ${f(turns(q.th))} चक्कर`], ["चाप की लंबाई s = rθ", `${f(M.WHEEL.R * q.th)} m`], ['ω', `${f(q.w)} rad/s`], ['α', `${f(q.a)} rad/s²`], ["रिम की चाल v = rω", `${f(M.WHEEL.R * q.w)} m/s`]]; } },
  disc: { text: `हर सवार का त्वरण दो भागों में बँटता है। a<sub>t</sub> (पथ के अनुदिश) उसकी चाल बदलता है; जब झूला तेज़ होता है तो यह आगे की ओर होता है और धीमा होने पर पीछे की ओर। a<sub>c</sub> (केंद्र की ओर) उसे वृत्त में घुमाता है और ω² के साथ बढ़ता है। लाल तीर इनका योग है, ${tex.inline(String.raw`a = r\sqrt{\omega^4 + \alpha^2}`)}। त्रिज्या दुगुनी होने पर दोनों दुगुने हो जाते हैं।`,
    facts: s => { const q = M.disc(s.disc.t), p1 = M.pointAt(M.DISC.r1, q), p2 = M.pointAt(M.DISC.r2, q); return [["ω, α (उभयनिष्ठ)", `${f(q.w)} rad/s, ${f(q.a)} rad/s²`], [`r = ${M.DISC.r1} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p1.v)}, ${f(p1.at)}, ${f(p1.ac)}`], [`r = ${M.DISC.r2} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p2.v)}, ${f(p2.at)}, ${f(p2.ac)}`]]; } },
  doors: { text: `हर बल को उसकी <b>क्रिया रेखा</b> (बिंदीदार) के अनुदिश बढ़ाइए। <b>बल-भुजा</b> r<sub>⊥</sub> कब्ज़े से उस रेखा तक की सबसे छोटी दूरी है, जो रेखा से लंबवत मिलती है। τ = F·r<sub>⊥</sub>। दाईं ओर के दरवाज़े पर धक्का F<sub>⊥</sub> में बँटता है, जो दरवाज़े को घुमाता है, और F<sub>∥</sub> में, जो दरवाज़े के अनुदिश कब्ज़े की ओर धकेलता है और घूमने में कोई योगदान नहीं देता। r को आधा कीजिए, या धक्के को 30° झुकाइए (sin 30° = ½), तो बल-आघूर्ण आधा हो जाता है।`,
    facts: () => D.map(c => [c.name, `r⊥ = ${f(c.arm, 3)} m → τ = ${f(c.tau)} N·m`]) },
  plank: { text: `A के परितः बल-आघूर्ण। हर बल तख़्ते को (A से उसकी दूरी) × (बल) से घुमाता है। तख़्ते का भार उसके मध्य, L/2 पर लगता है; संदूक का x पर; F<sub>B</sub> L पर। F<sub>A</sub> कीलक पर लगता है, इसलिए उसका बल-आघूर्ण नहीं है। भार इसे दक्षिणावर्त (−) घुमाते हैं, F<sub>B</sub> वामावर्त (+), और वे संतुलित हो जाते हैं।`,
    facts: s => { const x = M.crateX(s.clock * M.SLOW), q = M.plank(x); return [["F<sub>B</sub> का τ (+)", `${f(M.PLANK.L)} × ${f(q.FB, 1)} = ${f(M.PLANK.L * q.FB, 0)} N·m`], ["तख़्ते का τ, Mg (−)", `${f(M.PLANK.L / 2)} × ${f(M.PLANK.Wp, 1)} = ${f(M.PLANK.L / 2 * M.PLANK.Wp, 0)} N·m`], ["पेटी का τ, mg (−)", `${f(x)} × ${f(M.PLANK.Wc, 1)} = ${f(x * M.PLANK.Wc, 0)} N·m`], ["A के परितः Στ", "0 N·m"], ["F<sub>A</sub>, F<sub>B</sub>", `${f(q.FA, 1)} N, ${f(q.FB, 1)} N`]]; } },
  ladder: { text: `पाँव O के परितः केवल दो बलों का बल-आघूर्ण है। दीवार का बल क्षैतिज है, इसलिए उसे बगल की ओर बढ़ाइए: उसकी बल-भुजा शीर्ष की ऊँचाई L sin θ है। भार ऊर्ध्वाधर है, इसलिए उसे नीचे की ओर बढ़ाइए: उसकी बल-भुजा मध्य तक की क्षैतिज दूरी ½L cos θ है। F<sub>N</sub> और f<sub>s</sub> स्वयं O पर लगते हैं और हट जाते हैं।`,
    facts: s => { const th = M.ladderAngle(s.clock * M.SLOW), q = M.ladder(th); return [['θ', `${dg(th)}°`], ["F<sub>w</sub> × L sin θ", `${f(q.Fw * M.LADDER.L * Math.sin(th), 1)} N·m`], ["mg × ½L cos θ", `${f(M.LADDER.W * M.LADDER.L / 2 * Math.cos(th), 1)} N·m`], ["आवश्यक घर्षण", `${f(q.f, 1)} N`], ["अधिकतम उपलब्ध μ<sub>s</sub>F<sub>N</sub>", `${f(q.fMax, 1)} N`]]; } },
  inertia: { text: `चकती अलग होकर समान चौड़ाई के चार पतले छल्लों में बँट जाती है। हर छल्ले का पूरा द्रव्यमान लगभग एक त्रिज्या पर होता है, इसलिए उसका I लगभग mr² है। बाहरी छल्लों में द्रव्यमान अधिक है <i>और</i> वे दूर भी हैं, इसलिए वे हावी रहते हैं। इन्हें जोड़ने पर ½MR² मिलता है, यानी रिम पर पूरा द्रव्यमान रखने वाले छल्ले का आधा। ठोस गोले का और भी अधिक द्रव्यमान अक्ष के पास होता है: ⅖MR²।`,
    facts: () => M.discAsRings(4).map((r, k) => [`छल्ला ${k + 1}: ${f(r.r0, 1)}–${f(r.r1, 1)} m, ${f(r.m, 3)} kg`, `I = ${f(r.I, 4)} kg·m²`]).concat([['sum', `${f(M.discAsRings(4).reduce((a, r) => a + r.I, 0), 4)} = ½MR²`]]) },
  race: { text: `बिना फिसले लुढ़कते समय, आनत तल को छूने वाला बिंदु क्षण भर के लिए विराम में होता है। केंद्र v से चलता है और शीर्ष 2v से: पूरी चकती संपर्क बिंदु के परितः घूम रही है। इसीलिए ${tex.inline(String.raw`\omega = \frac{v}{R}`)}। बर्फ़ पर फिसलते बक्से को घूर्णन पर कुछ खर्च नहीं करना पड़ता, इसलिए वह पहले पहुँचता है। ऊर्जा का यह बँटवारा किसी भी द्रव्यमान या आकार के लिए समान है: गोला ½mv² के रूप में ${tex.inline(String.raw`\frac{1}{1 + \frac25}`)} = 71% रखता है।`,
    facts: s => M.RACE.list.map(o => { const q = M.race(o, s.race.t), e = M.energy(o, q.v); return [o.name, `½mv² ${f(e.Kt)} J + ½Iω² ${f(e.Kr)} J`]; }) },
  well: { text: `छायाचित्र वाली आकृति मुक्त पतन में गिरती बाल्टी है: घूमाने को कुछ न हो तो वह g से गिरती। रस्सी ड्रम के किनारे पर, धुरी से दूरी r पर और उसके लंबवत खिंचती है, इसलिए उसका बल-आघूर्ण rT है। यही बल-आघूर्ण ड्रम को घुमाता है, इसलिए T, mg से कम रहता है और बाल्टी केवल ${f(M.WELL.a)} m/s² से गिरती है। भारी घिरनी पर दो द्रव्यमान (एटवुड मशीन) भी इसी तरह काम करते हैं: ${tex.inline(String.raw`a = \frac{(m_1 - m_2)g}{m_1 + m_2 + \frac12 M}`)}।`,
    facts: s => { const q = M.well(s.well.t); return [["बाल्टी गिरती है", `${f(q.y)} m पर ${f(q.v)} m/s`], ["मुक्त पतन में होता", `${f(Math.min(0.5 * M.G * s.well.t ** 2, M.WELL.h))} m`], ["बल-आघूर्ण rT", `${f(M.WELL.R * M.WELL.T)} N·m`], ["ड्रम का ω", `${f(q.w)} rad/s`]]; } },
  skater: { text: `छायाचित्र वाले गोले वे जगहें दिखाते हैं जहाँ बाँहें बाहर होने पर भार थे। उन्हें r = ${f(M.SKATE.rOut)} m से अंदर लाने पर I में से 2mr² घटता है, ${f(2 * M.SKATE.m * M.SKATE.rOut ** 2)} से ${f(2 * M.SKATE.m * M.SKATE.rIn ** 2, 3)} kg·m² हो जाता है। L = Iω नहीं बदलता, इसलिए ω उसी गुणक से बढ़ता है जिससे I घटता है।`,
    facts: s => { const q = M.skater(s.skater.t); return [['r', `${f(q.r)} m`], ['I', `${f(q.I)} kg·m²`], ['ω', `${f(q.w)} rad/s`], ["L = Iω", `${f(q.L, 3)} kg·m²/s`], ["K<sub>r</sub>", `${f(q.K)} J`]]; } },
  integ: { text: `टुकड़े फिसलकर अलग हो जाते हैं और छल्ले उठ जाते हैं। हर टुकड़े का द्रव्यमान समान dm = λΔx है, पर I में उसका हिस्सा r²dm है, इसलिए दूर के टुकड़े सबसे ज़्यादा मायने रखते हैं: सिरे पर कीलित छड़ में आख़िरी टुकड़ा पहले से 19 गुना दूर है, इसलिए वह 19² = 361 गुना मायने रखता है। टुकड़ों को जोड़िए, ${tex.inline(String.raw`\sum r^2\Delta m`)}, और टुकड़े जितने पतले होते हैं, योग समाकल के उतना ही निकट आता है। छल्ले भी इसी तरह काम करते हैं, पर हर छल्ले का द्रव्यमान भी r के साथ बढ़ता है (dm = σ2πr dr), इसलिए ${tex.inline(String.raw`I = \int \sigma 2\pi r^3\,dr`)}।`,
    facts: () => [[`${R0.N} टुकड़े, अक्ष केंद्र पर`, `Σr²Δm = ${f(M.rodSum(R0.N, 0), 4)} kg·m²`], ["समाकल ML²/12", `${f(R0.Icm, 4)} kg·m²`], [`${R0.N} टुकड़े, अक्ष सिरे पर`, `Σr²Δm = ${f(M.rodSum(R0.N, -R0.L / 2), 4)} kg·m²`], ["समाकल ML²/3", `${f(R0.Iend, 4)} kg·m²`], ["100 टुकड़े, केंद्र", `${f(M.rodSum(100, 0), 5)} kg·m²`]] },
  parallel: { text: `बिंदु-रेखा छड़ के द्रव्यमान केंद्र से होकर जाने वाली दूसरी अक्ष है, जो कील के समांतर है और छड़ का एक सिरा कील पर टिका है। इस अक्ष के परितः छड़ का जड़त्व आघूर्ण ${tex.inline(String.raw`I_\text{cm} = \frac{ML^2}{12}`)} है, जो दूसरी छड़ के बराबर है। कील से मापने पर हर टुकड़ा द्रव्यमान केंद्र से अपनी स्थिति और ${tex.inline(String.raw`d = \frac{L}{2}`)} के योग पर होता है। वर्ग करके जोड़िए: क्रॉस पद कट जाते हैं (द्रव्यमान केंद्र के परितः टुकड़े संतुलित रहते हैं), और बचता है I<sub>cm</sub> + Md²। यह प्रमेय केवल द्रव्यमान केंद्र वाली अक्ष से ही लागू होता है: वहीं I सबसे कम होता है।`,
    facts: s => PX.map(p => [`${p.key} पर कीलित: I<sub>cm</sub> + Md²`, `${f(R0.Icm)} + ${f(R0.M * p.d * p.d)} = ${f(p.I)} kg·m²`]).concat(PX.map(p => [`${p.key}: ω`, `${f(M.paxSpin(p, s.parallel.t).w)} rad/s`])) },
  wrench: { text: `धूसर रेखाचित्र वह स्थिति है जहाँ से स्ट्रोक शुरू हुआ था। हाथ का पथ धूसर चाप है, s = rΔθ, और धक्का हमेशा उसी के अनुदिश, हैंडल के लंबवत रहता है। इसलिए W = Fs = F·rΔθ = τΔθ: कार्य = बल आघूर्ण × कोण (रेडियन में)। दोगुने लंबे रेंच में उसी τ के लिए आधा बल लगता है, पर हाथ दोगुनी दूरी चलता है: कार्य वही रहता है।`,
    facts: s => { const q = M.wrench(s.wrench.t); return [["Δθ", `${f(q.th)} rad = ${dg(q.th)}°`], ["चाप s = rΔθ", `${f(q.s, 3)} m`], ['F·s', `${f(WR.F * q.s, 1)} J`], ['τΔθ', `${f(q.W, 1)} J`], ["P = τω", `${f(q.P, 0)} W`]]; } },
  slip: { text: `गेंद का निचला बिंदु v − Rω की चाल से चलता है (धूसर, फर्श पर)। जब तक यह शून्य नहीं होता, गेंद फिसलती है और गतिज घर्षण इसके विरुद्ध लगता है। v घटता है और Rω बढ़ता है (ऊपर का धूसर तीर) जब तक दोनों बराबर न हो जाएँ; तब निचला बिंदु विराम में होता है, घर्षण रुक जाता है और गेंद लुढ़कने लगती है। संपर्क रेखा के परितः घर्षण का कोई बल आघूर्ण नहीं है, इसलिए mvR + Iω नहीं बदलता: ${tex.inline(String.raw`mv_0R = mvR + \tfrac25 mR^2\left(\frac{v}{R}\right)`)} फिर से ${tex.inline(String.raw`v = \frac{5v_0}{7}`)} देता है।`,
    facts: s => { const q = M.bowl(s.slip.t); return [['v', `${f(q.v)} m/s`], ['ω', `${f(q.w, 1)} rad/s`], ["निचला बिंदु v − Rω से फिसलता है", `${f(q.vSlip)} m/s`], ['friction', q.slip ? `${f(B.f, 1)} N पीछे की ओर` : "कोई नहीं: शुद्ध लुढ़कना"], ['K', `${f(0.5 * B.m * B.v0 ** 2, 1)} J में से ${f(q.K, 1)} J`]]; } },
  impulse: { text: `हर धक्का रिम पर, त्रिज्या के लंबवत लगता है, इसलिए बल की भुजा पूरी त्रिज्या R = ${f(M.IMP.R, 1)} m है और τ = FR। ज़ोरदार धक्के से थोड़ी देर के लिए बड़ा τ मिलता है, हल्के धक्के से अधिक देर तक छोटा τ। अंतिम घूर्णन के लिए τΔt मायने रखता है, यानी क्षेत्रफल। धक्के के बाद कोई बल आघूर्ण नहीं है (बेयरिंग चिकनी है), इसलिए L स्थिर रहता है।`,
    facts: s => IM.map(p => { const q = M.imp(p, s.impulse.t); return [`${p.key}: τΔt = ${p.tau} × ${p.dt}`, `${p.J} kg·m²/s → अब L ${f(q.L, 0)}, ω ${f(q.w)} rad/s`]; }) },
  particle: { text: `O के परितः L को सदिशों के रूप में दिखाया गया है, ऊपर से देखने पर वामावर्त के लिए ऊपर की ओर (दाएँ हाथ का नियम)। टक्कर से पहले केवल गेंद का L है, mv<sub>0</sub>d। टक्कर के बाद गेंद का L नीचे की ओर है (वह उलटी दिशा में चलती है) और छड़ का L ऊपर की ओर। नीला कुल L नहीं बदलता: कील छड़ पर O पर ही बल लगाती है, इसलिए O के परितः उसका कोई बल आघूर्ण नहीं है। यहाँ रेखीय संवेग संरक्षित <i>नहीं</i> है: कील बल लगाती है।`,
    facts: s => { const q = M.hit(s.particle.t); return [["r (O से गेंद तक)", `${f(q.r)} m`], ["r sin φ = r<sub>⊥</sub>", `${f(HT.d)} m`], ["गेंद का L = mv r<sub>⊥</sub>", `${f(q.Lb, 3)} kg·m²/s`], ["छड़ का L = Iω", `${f(q.Lr, 3)} kg·m²/s`], ['total', `${f(q.L, 3)} kg·m²/s`]]; } },
};
