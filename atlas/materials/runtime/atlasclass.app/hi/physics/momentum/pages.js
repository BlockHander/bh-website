// Chapter 5, page by page (after the AP Physics 1 organizer, Unit 6). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, F_WALL, F_EGG, EGG_ZOOM, CRASH_SCALE, W_SCALE, W_PLATE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const k = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const cm = s => `${(s * 100).toFixed(0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 140, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const d = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  const paths = series.map(s => (s.fill ? `<path class="area" d="${d(s.pts)}L${sx(s.pts.at(-1)[0]).toFixed(1)},${sy(0).toFixed(1)}L${sx(s.pts[0][0]).toFixed(1)},${sy(0).toFixed(1)}Z"/>` : '') +
    `<path class="${s.cls || 'curve'}" d="${d(s.pts)}"/>` + (s.tag ? `<text class="lab${s.cls === 'total' ? ' blue' : ''}" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.tag[3] ? ' text-anchor="end"' : ''}>${s.tag[2]}</text>` : '')).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const samples = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// collision pages: momentum of each cart and the total, against time
export const COLL_T = { y0: -3, y1: 7 };
const momChart = (c, key, tags) => chart({
  x0: 0, x1: c.run, ...COLL_T, xlabel: "समय (s)", ylabel: "संवेग (kg·m/s)", cursors: [key], label: "प्रत्येक गाड़ी का संवेग और कुल संवेग, समय के साथ",
  series: [
    { pts: [[0, c.m1 * c.u1], [c.tc, c.m1 * c.u1], [c.tc, c.m1 * c.v1], [c.run, c.m1 * c.v1]], tag: [tags[0][0], tags[0][1], 'p₁'] },
    { pts: [[0, c.m2 * c.u2], [c.tc, c.m2 * c.u2], [c.tc, c.m2 * c.v2], [c.run, c.m2 * c.v2]], tag: [tags[1][0], tags[1][1], 'p₂'] },
    { cls: 'total', pts: [[0, c.m1 * c.u1 + c.m2 * c.u2], [c.run, c.m1 * c.u1 + c.m2 * c.u2]], tag: [c.run - 0.03, c.m1 * c.u1 + c.m2 * c.u2, "P, कुल", 1] },
  ] });
const collTable = c => { const K0 = M.ke(c.m1, c.u1) + M.ke(c.m2, c.u2), K1 = M.ke(c.m1, c.v1) + M.ke(c.m2, c.v2); return `
  <table class="data">
    <tr><th>kg·m/s, J</th><th><i>p</i>₁</th><th><i>p</i>₂</th><th>कुल <i>P</i></th><th><i>KE</i></th></tr>
    <tr><td>पहले</td><td>${f(c.m1 * c.u1, 1)}</td><td>${f(c.m2 * c.u2, 1)}</td><td>${f(c.m1 * c.u1 + c.m2 * c.u2, 1)}</td><td>${f(K0)}</td></tr>
    <tr><td>बाद में</td><td>${f(c.m1 * c.v1, 1)}</td><td>${f(c.m2 * c.v2, 1)}</td><td>${f(c.m1 * c.v1 + c.m2 * c.v2, 1)}</td><td>${f(K1)}</td></tr>
  </table>`; };

const Wl = M.WALL, Eg = M.EGG, S = M.STICK, B = M.BOUNCE, X = M.BURST, Pd = M.PEND, C = M.CRASH, Sh = M.SHELL;
const deg = r => (r * 180 / Math.PI).toFixed(1);
// a real bullet: 10 g into 2.0 kg, swinging to the same angle
export const BULLET = ((0.01 + 2.0) / 0.01) * Math.sqrt(2 * M.G * Pd.L * (1 - Math.cos(Pd.theta)));

// tip-to-tail sketch of the crash momenta, to scale
const vecSketch = (() => {
  const s = 0.0016, ox = 190, oy = 128, ax = ox + C.px * s, ay = oy - C.py * s;
  const head = (x1, y1, x2, y2, cls) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 9; return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}"/><path class="${cls}h" d="M${x2},${y2}L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)}L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)}Z"/>`; };
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="शीर्ष से पुच्छ जोड़कर जोड़े गए संवेग सदिश">
    ${head(ox, oy, ax, oy, 'vk')}${head(ax, oy, ax, ay, 'vk')}${head(ox, oy, ax, ay, 'vb')}
    <text class="lab" x="${ox - 4}" y="${oy + 6}" text-anchor="end">p_कार ${k(C.px)}</text>
    <text class="lab" x="${ax + 8}" y="${(oy + ay) / 2}">p_ट्रक ${k(C.py)}</text>
    <text class="lab blue" x="${(ox + ax) / 2 - 8}" y="${(oy + ay) / 2 - 6}" text-anchor="end">P ${k(C.P)}</text>
    <text class="ax" x="${W - 14}" y="20" text-anchor="end">kg·m/s · पूर्व → उत्तर ↑</text>
  </svg>`;
})();

const shellChart = chart({
  x0: 0, x1: 14, y0: 0, y1: 5, xlabel: "x (m)", ylabel: "ऊँचाई (m)", cursors: ['shell'], label: "कोश, उसके दोनों अर्धभागों और द्रव्यमान केंद्र के पथ",
  series: [
    { cls: 'trend', pts: samples(0, Sh.run, 40, t => 0).map(([t]) => M.shell(t).cm), tag: [Sh.R * 0.62, Sh.H * 0.55, "द्रव्यमान केंद्र"] },
    { pts: samples(0, Sh.ta, 20, t => 0).map(([t]) => M.shell(t).cm) },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).a), tag: [Sh.R / 2 - 0.15, 0.9, "पिछला आधा भाग", 1] },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).b), tag: [10.3, 3.0, "अगला आधा भाग"] },
  ],
  marks: [[Sh.R / 2, 0, 'R/2'], [Sh.R, 0, 'R'], [1.5 * Sh.R, 0, '3R/2']],
});


// continuous bodies: λ(x) with the moment x·λ(x) shaded; strip sums converging
const Rd = M.ROD, Tr = M.TRI, Se = M.SEMI, Ll = M.ELL, Ho = M.HOLE;
const rodChart = chart({
  x0: 0, x1: Rd.L, y0: 0, y1: 3, xlabel: "छड़ के अनुदिश x (m)", ylabel: "λ (kg/m) और x·λ (kg)", cursors: ['rodL', 'rodM'], label: "छड़ के अनुदिश रेखीय घनत्व और उसका आघूर्ण; संतुलन बिंदु अंकित है",
  series: [
    { fill: true, pts: samples(0, Rd.L, 40, x => x * M.lam('N', x)), tag: [0.95, 1.25, "x·λ: क्षेत्रफल = ∫x dm", 1] },
    { pts: samples(0, Rd.L, 2, x => M.lam('N', x)), tag: [1.97, 1.02, "λ: क्षेत्रफल = M", 1] },
    { cls: 'trend', pts: [[Rd.xN, 0], [Rd.xN, 3]] },
  ],
  marks: [[Rd.xN, 2.92, "x_cm = 2L/3"]] });
const NS = Array.from({ length: 12 }, (_, i) => i + 1);
const stripChart = chart({
  x0: 1, x1: 12, y0: 0.95, y1: 1.55, xlabel: "पट्टियों की संख्या n", ylabel: "पट्टियों का योग ÷ यथार्थ मान", label: "द्रव्यमान केंद्र के पट्टी-योग अनुमान, n बढ़ने पर समाकल के निकट पहुँचते हुए",
  series: [
    { pts: NS.map(n => [n, M.stripSum(M.triW, Tr.h, n) / Tr.ucm]), tag: [11.8, 1.44, "ऊपर: त्रिभुज", 1] },
    { pts: NS.map(n => [n, M.stripSum(M.semiW, Se.R, n) / Se.ucm]), tag: [11.8, 1.36, "नीचे: अर्धवृत्त", 1] },
    { cls: 'trend', pts: [[1, 1], [12, 1]], tag: [11.8, 1.0, "समाकल", 1] },
  ],
  });
const xy = c => `(${f(c[0])}, ${f(c[1])})`;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "संवेग", sub: "इसे रोकना कितना कठिन है",
    body: `
      <p class="lede"><b>संवेग</b> बताता है कि किसी गतिमान वस्तु को रोकना कितना कठिन है: उसका द्रव्यमान गुणा वेग, kg·m/s में एक सदिश।</p>
      <div class="eq">${tex(String.raw`p = mv`)}</div>
      <p>एक हल्की, तेज़ गेंद और एक भारी, धीमी गाड़ी का संवेग समान हो सकता है:</p>
      <table class="data">
        <tr><th></th><th>द्रव्यमान</th><th>वेग</th><th>संवेग</th><th>KE</th></tr>
        <tr><td>गेंद</td><td>${f(M.BALL.m, 1)} kg</td><td>${f(M.BALL.v, 1)} m/s</td><td>${f(M.p(M.BALL.m, M.BALL.v), 1)} kg·m/s</td><td>${f(M.ke(M.BALL.m, M.BALL.v), 1)} J</td></tr>
        <tr><td>गाड़ी</td><td>${f(M.CART.m, 1)} kg</td><td>${f(M.CART.v, 1)} m/s</td><td>${f(M.p(M.CART.m, M.CART.v), 1)} kg·m/s</td><td>${f(M.ke(M.CART.m, M.CART.v), 1)} J</td></tr>
      </table>
      <p>पर गतिज ऊर्जा समान नहीं है: ${tex.inline(String.raw`K = \frac{p^2}{2m}`)}, इसलिए हल्की वस्तु में अधिक होती है। संवेग में परिवर्तन Δ<i>p</i> = <i>m</i>Δ<i>v</i> है।</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 4, xlabel: "वेग (m/s)", ylabel: "संवेग (kg·m/s)", label: "0.5 kg और 2 kg के लिए संवेग बनाम वेग",
        series: [{ pts: [[0, 0], [2, 4]], tag: [1.75, 3.0, "2.0 kg", 1] }, { pts: [[0, 0], [5, 2.5]], tag: [4.1, 2.05, "0.5 kg"] }, { cls: 'trend', pts: [[0, 2], [5, 2]] }],
        marks: [[M.CART.v, 2, 'cart'], [M.BALL.v, 2, 'ball']] })}</div>
      <p class="hintline">संवेग तीर: ${cm(P_SCALE)} प्रति kg·m/s। वेग जोड़ने के लिए क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.mom + 0.3, 0.4, 0], az: -14, el: 16, dist: 16 }, lit: 'mom', scene: 'mom', look: {},
    fig: "समान p, अलग m और v",
  },
  {
    kicker: '5.1', title: "आवेग", sub: "एक समय तक लगा बल",
    body: `
      <p class="lede">किसी वस्तु को कुछ समय तक धकेलिए तो उसका संवेग बदलता है। बल गुणा समय <b>आवेग</b> है।</p>
      <div class="eq">${tex(String.raw`J = F\Delta t = \Delta p`)}</div>
      <p>${f(Wl.m, 1)} kg की गेंद +${f(Wl.v, 1)} m/s से आती है और −${f(Wl.v, 1)} m/s से लौटती है: Δ<i>p</i> = −${f(Wl.J, 1)} kg·m/s, उसके संवेग का दोगुना, क्योंकि उसे रुकना <i>और</i> वापस लौटना है।</p>
      <p>दीवार का बल ${f(Wl.tau, 2)} s में बढ़ता-घटता है और ${f(Wl.Fpk, 0)} N पर उच्चतम होता है। <b>बल–समय ग्राफ़ के नीचे का क्षेत्रफल</b> आवेग है, ${f(Wl.J, 1)} N·s: यह ${f(Wl.tau, 2)} s के लिए स्थिर ${f(Wl.Favg, 0)} N के बराबर है। यह बल की दिशा में, यानी दीवार से दूर, होता है।</p>
      <div class="charts">${chart({ x0: 0.15, x1: 0.35, y0: 0, y1: 50, xlabel: "समय (s)", ylabel: "दीवार का धक्का (N)", cursors: ['wall'], label: "गेंद पर बल बनाम समय; छायांकित क्षेत्रफल आवेग है",
        series: [{ fill: true, pts: samples(0.15, 0.35, 80, t => -M.wall(t).F), tag: [0.287, 30, `क्षेत्रफल = ${f(Wl.J, 1)} N·s`] }] })}</div>
      <p>AP Physics C: बदलते बल के लिए आवेग समाकल ${tex.inline(String.raw`J = \int F\,dt`)} है। इस स्पंद के लिए:</p>
      <div class="eq">${tex(String.raw`\int_0^\tau F_\text{pk}\sin\left(\frac{\pi t}{\tau}\right) dt = \frac{2F_\text{pk}\tau}{\pi} = ${f(Wl.J, 1)}\ \text{N}\cdot\text{s}`)}</div>
      <p class="hintline">चाल का ${M.SLOW_HIT}×। बल ${cm(F_WALL)} प्रति न्यूटन। Δp देखने के लिए क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.wall - 0.55, 0.6, 0], az: -14, el: 12, dist: 7.2 }, lit: 'wall', scene: 'wall', look: {},
    fig: "दीवार का धक्का गेंद की दिशा उलट देता है",
  },
  {
    kicker: '5.2', title: "कम बल", sub: "समान Δp, अधिक समय में",
    body: `
      <p class="lede">दो अंडे ${f(Eg.h * 100, 0)} cm गिरते हैं और ${f(Eg.v0, 1)} m/s से टकराते हैं। प्रत्येक का ${f(Eg.J, 2)} kg·m/s संवेग घटना है, इसलिए दोनों को समान आवेग चाहिए।</p>
      <p>तकिया दब जाता है और ${f(Eg.tauSoft, 2)} s लेता है; फ़र्श ${f(Eg.tauHard, 2)} s लेता है। <i>F</i>Δ<i>t</i> स्थिर है, इसलिए छह गुना कम समय का अर्थ है छह गुना बल:</p>
      <table class="data">
        <tr><th></th><th>रुकने का समय</th><th>औसत परिणामी बल</th><th>उच्चतम</th></tr>
        <tr><td>तकिया</td><td>${f(Eg.tauSoft, 2)} s</td><td>${f(Eg.J / Eg.tauSoft)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauSoft))} N</td></tr>
        <tr><td>फ़र्श</td><td>${f(Eg.tauHard, 2)} s</td><td>${f(Eg.J / Eg.tauHard)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauHard))} N</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 0.2, y0: 0, y1: 8, xlabel: "धरती पर आने के बाद का समय (s)", ylabel: "नेट बल (N)", cursors: ['eggS', 'eggH'], label: "समान क्षेत्रफल वाले दो बल स्पंद",
        series: [{ fill: true, pts: samples(0, Eg.tauSoft, 60, t => M.pulse(t, Eg.J, Eg.tauSoft, Eg.m).F).concat([[0.2, 0]]), tag: [0.075, 1.4, 'pillow'] },
                 { fill: true, pts: samples(0, Eg.tauHard, 30, t => M.pulse(t, Eg.J, Eg.tauHard, Eg.m).F).concat([[0.2, 0]]), tag: [0.034, 5.2, "फर्श: समान क्षेत्रफल"] }] })}</div>
      <p>एयरबैग, क्रम्पल ज़ोन और मुड़े घुटने Δ<i>p</i> नहीं बदल सकते; वे Δ<i>t</i> बढ़ाते हैं।</p>
      <p class="hintline">वास्तविक आकार का ${EGG_ZOOM}× और चाल का ${M.SLOW_HIT}×। लाल: परिणामी बल, ${cm(F_EGG * EGG_ZOOM)} प्रति न्यूटन। तुलना के लिए क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.eggs, 1.05, 0], az: -10, el: 10, dist: 10.5 }, lit: 'eggs', scene: 'eggs', look: {},
    fig: "समान Δp, समय में फैला हुआ",
  },
  {
    kicker: '5.3', title: "संरक्षण", sub: "चिपकने वाली गाड़ियाँ",
    body: `
      <p class="lede">दोनों गाड़ियों को एक <b>संवृत निकाय</b> मानिए, जिस पर कोई बाहरी परिणामी बल नहीं है। इसका कुल संवेग नहीं बदल सकता।</p>
      <p>गाड़ियाँ एक-दूसरे को समान और विपरीत आवेग देती हैं: एक जो खोती है, दूसरी वही पाती है।</p>
      <div class="eq">${tex(String.raw`m_1v_1 + m_2v_2 = (m_1 + m_2)v'`)}</div>
      <p>${f(S.m1, 1)} kg, ${f(S.u1, 1)} m/s से, ${f(S.m2, 1)} kg से, ${f(S.u2, 1)} m/s पर, टकराती है। वे ${tex.inline(String.raw`v' = \frac{${f(S.m1 * S.u1 + S.m2 * S.u2, 1)}}{${f(S.m1 + S.m2, 1)}} = ${f(S.v1, 1)}\ \text{m/s}`)} पर चिपक जाती हैं। <b>पूर्णतः अप्रत्यास्थ</b>: KE ऊष्मा, ध्वनि और पिचकने में खो जाती है।</p>
      ${collTable(S)}
      <div class="charts">${momChart(S, 'stick', [[0.05, 6.1], [0.05, -1.5]])}</div>
      <p class="hintline">नीला: कुल <i>P</i>। चकती: द्रव्यमान केंद्र। तुलना के लिए क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.stick - 0.4, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'stick', scene: 'stick', look: {},
    fig: "Δp = 0, ΔKE < 0",
  },
  {
    kicker: '5.4', title: "प्रत्यास्थ टक्कर", sub: "टकराकर लौटने वाली गाड़ियाँ",
    body: `
      <p class="lede">यदि गाड़ियाँ टकराकर अलग हो जाएँ और कोई ऊर्जा नष्ट न हो, तो टक्कर <b>प्रत्यास्थ</b> है: संवेग <i>और</i> गतिज ऊर्जा दोनों संरक्षित रहते हैं।</p>
      <p>${f(B.m1, 1)} kg, ${f(B.u1, 1)} m/s से, विरामावस्था में रखी ${f(B.m2, 1)} kg से टकराती है। दो अज्ञात, दो समीकरण:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'`)}</td><td>${tex.inline(String.raw`\Delta p = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 m_1v_1^2 + \tfrac12 m_2v_2^2 = \tfrac12 m_1v_1'^2 + \tfrac12 m_2v_2'^2`)}</td><td>${tex.inline(String.raw`\Delta KE = 0`)}</td></tr>
      </table>
      <p>इसलिए <i>v</i>₁′ = ${f(B.v1, 1)} m/s और <i>v</i>₂′ = ${f(B.v2, 1)} m/s। समान और विपरीत ${f(B.m2 * B.v2, 1)} N·s आवेग: कम द्रव्यमान का Δ<i>v</i> अधिक होता है।</p>
      ${collTable(B)}
      <div class="charts">${momChart(B, 'bounce', [[0.05, 4.1], [0.05, -1.0]])}</div>`,
    cam: { target: [STATIONS.bounce - 0.5, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'bounce', scene: 'bounce', look: {},
    fig: "Δp = 0, ΔKE = 0",
  },
  {
    kicker: '5.5', title: "विस्फोट", sub: "विरामावस्था से अलग धकेले गए",
    body: `
      <p class="lede">दो गाड़ियाँ साथ-साथ विराम में रखी हैं; उनके बीच की स्प्रिंग को छोड़ा जाता है। कुल संवेग शून्य था, इसलिए शून्य ही रहता है।</p>
      <div class="eq">${tex(String.raw`(m_1 + m_2)v = m_1v_1' + m_2v_2'`)}</div>
      <p><i>v</i> = 0 होने पर दोनों संवेग परिमाण में बराबर और दिशा में विपरीत होते हैं, इसलिए ${f(X.m1, 1)} kg की गाड़ी ${f(X.m2, 1)} kg वाली से तीन गुना तेज़ चलती है। स्प्रिंग की ${f(X.Q, 1)} J ऊर्जा गतिज ऊर्जा बन जाती है: KE <i>बढ़ती</i> है।</p>
      ${collTable(X)}
      <table class="data">
        <tr><th>संघट्ट</th><th>Δ<i>p</i></th><th>Δ<i>KE</i></th><th>संकेत</th></tr>
        <tr><td>अप्रत्यास्थ</td><td>0</td><td>&lt; 0</td><td>KE की हानि; चिपकने पर सबसे अधिक</td></tr>
        <tr><td>प्रत्यास्थ</td><td>0</td><td>0</td><td>वे टकराकर लौटते हैं, कुछ नष्ट नहीं होता</td></tr>
        <tr><td>विस्फोट</td><td>0</td><td>&gt; 0</td><td>साथ शुरू, अलग उड़ते हैं</td></tr>
      </table>
      <p class="hintline">द्रव्यमान केंद्र स्थिर रहता है। पहले और बाद के लिए क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.burst - 0.8, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'burst', scene: 'burst', look: {},
    fig: "Δp = 0, ΔKE > 0",
  },
  {
    kicker: '5.6', title: "बैलिस्टिक लोलक", sub: "पहले संवेग, फिर ऊर्जा",
    body: `
      <p class="lede">${f(Pd.m, 1)} kg की मिट्टी की डली ${f(Pd.u, 0)} m/s से चलकर ${f(Pd.L, 1)} m लंबी डोरी से लटके ${f(Pd.M, 1)} kg के गुटके में धँसकर चिपक जाती है, और गुटका ऊपर झूलता है। दो चरण, दो नियम:</p>
      <table class="data">
        <tr><th>चरण</th><th>नियम</th><th>यहाँ</th></tr>
        <tr><td>टक्कर</td><td>${tex.inline(String.raw`\Delta p = 0`)}: ${tex.inline(String.raw`mv = (m+M)v'`)}</td><td><i>v</i>′ = ${f(Pd.v)} m/s</td></tr>
        <tr><td>झूलना</td><td>${tex.inline(String.raw`\Delta E = 0`)}: ${tex.inline(String.raw`\tfrac12 v'^2 = g\Delta y`)}</td><td>Δ<i>y</i> = ${f(Pd.dy * 100, 1)} cm</td></tr>
      </table>
      <p>टक्कर के दौरान ऊर्जा संरक्षित नहीं रहती (${f(M.ke(Pd.m, Pd.u), 1)} J → ${f(M.ke(Pd.m + Pd.M, Pd.v))} J), और झूलने के दौरान संवेग संरक्षित नहीं रहता (डोरी और गुरुत्व बाहरी बल हैं)। Δ<i>y</i> = <i>L</i>(1 − cos θ) के साथ, θ = ${deg(Pd.theta)}°:</p>
      <div class="eq">${tex(String.raw`v = \frac{m + M}{m}\sqrt{2gL(1 - \cos\theta)}`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 2, xlabel: "टक्कर के बाद का समय (s)", ylabel: "ऊर्जा (J)", cursors: ['pendK', 'pendU'], label: "झूलने के दौरान गतिज और स्थितिज ऊर्जा",
        series: [{ pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).K), tag: [0.1, 1.15, 'KE'] }, { pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).U), tag: [Pd.T / 4 - 0.12, 1.15, "Ug"] }, { cls: 'trend', pts: [[0, M.ke(Pd.m + Pd.M, Pd.v)], [2.4, M.ke(Pd.m + Pd.M, Pd.v)]], tag: [2.36, 1.72, 'total', 1] }] })}</div>
      <p class="hintline">Δy, L और θ तथा v′ ज्ञात करने के अन्य तरीके देखने के लिए क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.pend + 0.2, 1.25, 0], az: -10, el: 8, dist: 7.4 }, lit: 'pend', scene: 'pend', look: {},
    fig: "टक्कर में Δp = 0, झूले में ΔE = 0",
  },
  {
    kicker: '5.7', title: "दो विमाएँ", sub: "चौराहे पर एक टक्कर",
    body: `
      <p class="lede">पूर्व की ओर ${f(C.v1, 0)} m/s से जाती ${k(C.m1)} kg की कार और उत्तर की ओर ${f(C.v2, 0)} m/s से जाता ${k(C.m2)} kg का ट्रक टकराकर आपस में जुड़ जाते हैं। संवेग प्रत्येक दिशा में अलग-अलग संरक्षित रहता है।</p>
      <table class="data">
        <tr><th>पूर्व (<i>x</i>)</th><th>उत्तर (<i>y</i>)</th></tr>
        <tr><td>${tex.inline(String.raw`m_1v_1 = (m_1+m_2)v'_x`)}</td><td>${tex.inline(String.raw`m_2v_2 = (m_1+m_2)v'_y`)}</td></tr>
        <tr><td>${k(C.px)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>x</sub></td><td>${k(C.py)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>y</sub></td></tr>
        <tr><td><i>v</i>′<sub>x</sub> = ${f(C.vx)} m/s</td><td><i>v</i>′<sub>y</sub> = ${f(C.vy)} m/s</td></tr>
      </table>
      <p>संवेगों को शीर्ष से पुच्छ जोड़कर जोड़िए: ${tex.inline(String.raw`P = \sqrt{p_x^2 + p_y^2}`)} = ${k(C.P)} kg·m/s, इसलिए ${tex.inline(String.raw`v' = \frac{P}{m_1 + m_2} = ${f(C.v)}\ \text{m/s}`)}, पूर्व से ${C.angle.toFixed(1)}° उत्तर की ओर। चालों को कभी न जोड़ें।</p>
      <div class="charts">${vecSketch}</div>
      <p class="hintline">यहाँ तीर: प्रति 1000 kg·m/s पर ${cm(CRASH_SCALE)}। उन्हें शीर्ष से पुच्छ जोड़ने के लिए क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.crash + 0.5, 0, -1.5], az: -10, el: 50, dist: 58 }, lit: 'crash', scene: 'crash', look: {},
    fig: "p_car + p_truck = P",
  },
  {
    kicker: '5.8', title: "द्रव्यमान केंद्र", sub: "यह ऐसे आगे बढ़ता है मानो कुछ हुआ ही न हो",
    body: `
      <p class="lede"><b>द्रव्यमान केंद्र</b> किसी निकाय की द्रव्यमान-भारित औसत स्थिति है। आंतरिक धक्के इसकी गति नहीं बदल सकते: गाड़ियों वाले पृष्ठों पर यह हर संघट्ट में सीधा सरकता रहा।</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}`)}</div>
      <p>${f(Sh.m, 1)} kg का एक गोला ${f(Sh.v0, 0)} m/s से, ${Sh.deg}° ऊपर की ओर दागा जाता है और शीर्ष पर बराबर दो भागों में फट जाता है। पिछला भाग विराम में रह जाता है और ${tex.inline(String.raw`\frac{R}{2}`)} पर गिरता है। अगला भाग पूरा संवेग, ${tex.inline(String.raw`v_2' = \frac{m_1 + m_2}{m_2}\,v_x = ${f(Sh.v2, 1)}\ \text{m/s}`)}, ले लेता है और ${tex.inline(String.raw`\frac{3R}{2}`)} पर गिरता है। द्रव्यमान केंद्र <i>R</i> = ${f(Sh.R)} m पर गिरता है, मानो गोला कभी फटा ही न हो।</p>
      <div class="charts">${shellChart}</div>
      <p>सुझाव: दोनों टुकड़ों को सदा बराबर और विपरीत आवेग मिलते हैं, इसलिए हल्के टुकड़े का Δ<i>v</i> बड़ा होता है।</p>`,
    cam: { target: [STATIONS.shell + 0.2, 2.4, 0], az: -6, el: 8, dist: 44 }, lit: 'shell', scene: 'shell', look: {},
    fig: "द्रव्यमान केंद्र R पर गिरता है",
  },
  {
    kicker: "5.9 · AP Physics C", title: "ठोस पिंड", sub: "समाकलन द्वारा द्रव्यमान केंद्र",
    body: `
      <p class="lede">एक ठोस छड़ को ${tex.inline(String.raw`dm = \lambda\,dx`)} टुकड़ों में काटिए (λ: प्रति मीटर द्रव्यमान), प्रत्येक को उसकी स्थिति से भारित कीजिए, और समाकलन कीजिए।</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{1}{M}\int x\,dm`)}</div>
      <table class="data">
        <tr><th>${f(Rd.L, 1)} m की छड़</th><th>${tex.inline(String.raw`M = \int\lambda\,dx`)}</th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>λ = ${f(Rd.lamU, 1)} kg/m</td><td>${tex.inline(String.raw`\lambda L = ${f(Rd.MU, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{L}{2} = ${f(Rd.xU)}\ \text{m}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\lambda = \frac{\lambda_0 x}{L}`)}, λ₀ = ${f(Rd.lam0, 1)}</td><td>${tex.inline(String.raw`\frac{\lambda_0 L}{2} = ${f(Rd.MN, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{2L}{3} = ${f(Rd.xN)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int x\,dm = \int_0^L \frac{\lambda_0 x^2}{L}\,dx = \frac{\lambda_0 L^2}{3}`)}</div>
      <p>${tex.inline(String.raw`M = \frac{\lambda_0 L}{2}`)} से भाग दीजिए: ${tex.inline(String.raw`\frac{2L}{3}`)}, मध्य बिंदु से आगे। प्रत्येक छड़ अपने <i>x</i><sub>cm</sub> पर एक चाकू की धार पर टिकी है, जहाँ नेट बल-आघूर्ण ${tex.inline(String.raw`\int (x - x_\text{cm})\,g\,dm = 0`)} होता है।</p>
      <div class="charts">${rodChart}</div>
      <p class="hintline">गहरा = अधिक घना। काटने के लिए क्लिक कीजिए (प्रति N ${cm(W_SCALE)})।</p>`,
    cam: { target: [STATIONS.rods + 0.1, 0.4, 0], az: -14, el: 22, dist: 9.4 }, lit: 'rods', scene: 'rods', look: {},
    fig: "x_cm पर संतुलित",
  },
  {
    kicker: "5.10 · AP Physics C", title: "प्लेटें", sub: "पट्टी दर पट्टी",
    body: `
      <p class="lede">एक प्लेट (σ = ${f(M.SIGMA, 1)} kg/m²) को किनारे के समांतर पट्टियों में काटिए। किनारे से <i>u</i> दूरी पर स्थित, <i>w</i>(<i>u</i>) चौड़ी पट्टी में ${tex.inline(String.raw`dm = \sigma w\,du`)} होता है।</p>
      <div class="eq">${tex(String.raw`u_\text{cm} = \frac{1}{M}\int u\,\sigma w(u)\,du`)}</div>
      <table class="data">
        <tr><th>प्लेट</th><th><i>w</i>(<i>u</i>)</th><th><i>u</i><sub>cm</sub></th></tr>
        <tr><td>त्रिभुज, <i>h</i> = ${f(Tr.h, 1)} m</td><td>${tex.inline(String.raw`b\left(1 - \frac{u}{h}\right)`)}</td><td>${tex.inline(String.raw`\frac{h}{3} = ${f(Tr.ucm)}\ \text{m}`)}</td></tr>
        <tr><td>अर्धवृत्त, <i>R</i> = ${f(Se.R, 1)} m</td><td>${tex.inline(String.raw`2\sqrt{R^2 - u^2}`)}</td><td>${tex.inline(String.raw`\frac{4R}{3\pi} = ${f(Se.ucm)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int_0^R 2u\sqrt{R^2 - u^2}\,du = \frac{2R^3}{3}`)}</div>
      <p>÷ क्षेत्रफल ${tex.inline(String.raw`\frac{\pi R^2}{2} = \frac{4R}{3\pi}`)}। त्रिभुज पिछले पृष्ठ की छड़ को आड़ा करने जैसा है: शीर्ष से उसकी पट्टियाँ ${tex.inline(String.raw`\frac{\lambda_0 x}{L}`)} की तरह चौड़ी होती जाती हैं। पट्टियों के योग पास आते जाते हैं:</p>
      <div class="charts">${stripChart}</div>
      <p class="hintline">पिन द्रव्यमान केंद्रों पर हैं। पट्टियाँ अलग करने के लिए क्लिक कीजिए (प्रति N ${cm(W_PLATE)})।</p>`,
    cam: { target: [STATIONS.plates + 0.05, 0.3, 0], az: -10, el: 22, dist: 10.6 }, lit: 'plates', scene: 'plates', look: {},
    fig: "u_cm = (1/M)∫u dm",
  },
  {
    kicker: "5.11 · AP Physics C", title: "हिस्से और छेद", sub: "टुकड़े जोड़ें, खाली जगह घटाएँ",
    body: `
      <p class="lede">सरल टुकड़ों से बने पिंड के लिए, प्रत्येक टुकड़े का द्रव्यमान उसके अपने द्रव्यमान केंद्र पर रखिए और जोड़िए। छेद ऋणात्मक द्रव्यमान का टुकड़ा होता है।</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_A x_A + m_B x_B}{m_A + m_B}`)}</div>
      <table class="data">
        <tr><th>L, उसके भीतरी कोने से</th><th>द्रव्यमान</th><th>(<i>x</i>, <i>y</i>), m</th></tr>
        <tr><td>भुजा A, ${f(Ll.A.a1 - Ll.A.a0, 1)} × ${f(Ll.A.b1 - Ll.A.b0, 1)} m</td><td>${f(Ll.pA.m)} kg</td><td>${xy(Ll.pA.c)}</td></tr>
        <tr><td>भुजा B, ${f(Ll.B.a1 - Ll.B.a0, 1)} × ${f(Ll.B.b1 - Ll.B.b0, 1)} m</td><td>${f(Ll.pB.m)} kg</td><td>${xy(Ll.pB.c)}</td></tr>
        <tr><td>पूरा L</td><td>${f(Ll.M)} kg</td><td>${xy(Ll.cm)}</td></tr>
      </table>
      <p>वह बिंदु खाली स्थान में है, L पर नहीं। छल्ले या बूमरैंग की तरह, यह किसी पिन पर संतुलित नहीं हो सकता, पर डोरी से लटकाने पर यह तब तक घूमता है जब तक इसका द्रव्यमान केंद्र गाँठ के ठीक नीचे न आ जाए।</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_\text{full}x_\text{full} - m_\text{plug}x_\text{plug}}{M}`)}</div>
      <p>${f(Ho.s, 1)} m भुजा वाले वर्ग (${f(Ho.mFull)} kg) से ${f(Ho.r, 1)} m त्रिज्या का एक गुट्टा (${f(Ho.mPlug)} kg) ${xy(Ho.c)} पर निकाल लिया जाता है: ${tex.inline(String.raw`x_\text{cm} = y_\text{cm} = -\frac{${f(Ho.mPlug)}\times ${f(Ho.c[0])}}{${f(Ho.M)}} = ${f(Ho.cm[0], 3)}\ \text{m}`)}, केंद्र से ${f(Math.hypot(...Ho.cm) * 100, 1)} cm, छेद से दूर।</p>
      <p class="hintline">L को अलग करने और गुट्टे को बाहर निकालने के लिए क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.parts + 0.05, 1.22, 0], az: -12, el: 14, dist: 10.2 }, lit: 'parts', scene: 'parts', look: {},
    fig: "पदार्थ के बाहर",
  },
];

// ---------- click a scene: what it breaks into ----------
const collFacts = c => s => { const r = M.track(c, s[c === S ? 'stick' : c === B ? 'bounce' : 'burst'].t); return [
  ['p₁', `${f(r.p1)} kg·m/s`], ['p₂', `${f(r.p2)} kg·m/s`], ["कुल P", `${f(r.P)} kg·m/s`], ["गतिज ऊर्जा", `${f(r.K)} J`], ["द्रव्यमान केंद्र का वेग", `${f(r.P / (c.m1 + c.m2))} m/s`]]; };
export const PLATES = {
  mom: { text: `धूसर तीर वेग हैं: गेंद का तीर चार गुना लंबा है। काले संवेग तीर बराबर लंबाई के हैं, क्योंकि गाड़ी का द्रव्यमान चार गुना है। संवेग में द्रव्यमान और वेग दोनों साथ होते हैं।`,
    facts: () => [["गेंद: 0.5 kg × 4.0 m/s", `${f(M.p(M.BALL.m, M.BALL.v))} kg·m/s`], ["गाड़ी: 2.0 kg × 1.0 m/s", `${f(M.p(M.CART.m, M.CART.v))} kg·m/s`], ["गेंद की गतिज ऊर्जा = p²/2m", `${f(M.ke(M.BALL.m, M.BALL.v))} J`], ["गाड़ी की गतिज ऊर्जा = p²/2m", `${f(M.ke(M.CART.m, M.CART.v))} J`]] },
  wall: { text: `पहले (दाएँ) और बाद का (बाएँ) संवेग। परिवर्तन Δp = p<sub>बाद</sub> − p<sub>पहले</sub> दोनों में से प्रत्येक से दोगुना लंबा है और दीवार से दूर की ओर है, यानी दीवार के धक्के की दिशा में। यही परिवर्तन आवेग है।`,
    facts: s => { const w = M.wall(s.wall.t); return [["पहले p", `+${f(Wl.m * Wl.v)} kg·m/s`], ["बाद में p", `−${f(Wl.m * Wl.v)} kg·m/s`], ["Δp = J", `−${f(Wl.J)} N·s`], ["संपर्क समय", `${f(Wl.tau)} s`], ["अब बल", `${f(Math.abs(w.F), 1)} N`]]; } },
  eggs: { text: `धूसर तीर दोनों आवेग हैं: एक जैसे, क्योंकि दोनों अंडे समान संवेग खोते हैं। अंतर इसमें है कि इसमें कितना समय लगता है, और इसलिए धक्का कितना तेज़ होना चाहिए।`,
    facts: () => [["आवेग, प्रत्येक का", `${f(Eg.J, 3)} N·s`], ["तकिया: J / Δt", `${f(Eg.tauSoft)} s के लिए ${f(Eg.J / Eg.tauSoft)} N`], ["फर्श: J / Δt", `${f(Eg.tauHard)} s के लिए ${f(Eg.J / Eg.tauHard)} N`], ["बल का अनुपात", `${f(Eg.tauSoft / Eg.tauHard, 1)}×`]] },
  stick: { text: `ऊपर, पहले और बाद के संवेग शीर्ष से पुच्छ जोड़कर रखे गए हैं। हर पंक्ति का योग उसी नीले कुल के बराबर है। गाड़ी 2 का संवेग तो चिह्न भी बदल देता है; कुल बिल्कुल नहीं बदलता।`, facts: collFacts(S) },
  bounce: { text: `पहले: सारा संवेग गाड़ी 1 में है। बाद में: गाड़ी 1 का ऋणात्मक है और गाड़ी 2 का कुल से बड़ा है। शीर्ष से पुच्छ जोड़ने पर दोनों पंक्तियाँ फिर भी उसी नीले तीर के बराबर हैं।`, facts: collFacts(B) },
  burst: { text: `पहले: कुछ नहीं। बाद में: दो बराबर और विपरीत तीर जिनका योग शून्य है। कुल संवेग हर समय शून्य है, इसलिए द्रव्यमान केंद्र कभी नहीं हिलता।`, facts: collFacts(X) },
  pend: { text: `बिंदुदार रेखाएँ झूले के निचले और ऊपरी बिंदु दर्शाती हैं, जो Δy की दूरी पर हैं। त्रिभुज से cos θ = (L − Δy)/L, इसलिए Δy = L(1 − cos θ)। टक्कर के बाद v′ ज्ञात करने के अन्य तरीके: गुटका खुरदरे फर्श पर फिसलकर रुकता है, v′ = √(2μ<sub>k</sub>gΔx); वह स्प्रिंग को दबाता है, v′ = √(kΔx²/(m+M)); वह मेज़ से उड़ जाता है, v′ = Δx/√(2Δy/g)।`,
    facts: s => { const q = M.pend(s.pend.t); return [["टक्कर के बाद v′", `${f(Pd.v)} m/s`], ["Δy = v′²/2g", `${f(Pd.dy * 100, 1)} cm`], ["θ अधिकतम", `${deg(Pd.theta)}°`], ["अब कोण", `${deg(q.th)}°`], ["अब KE + Ug", `${f(q.K + q.U)} J`], ["10 g की गोली 2.0 kg में, वही θ", `${f(BULLET, 0)} m/s`]]; } },
  crash: { text: `कार का संवेग पूर्व की ओर है, ट्रक का उत्तर की ओर। शीर्ष से पुच्छ रखने पर वे समकोण त्रिभुज बनाते हैं; नीला कर्ण कुल संवेग है, जिसे मलबा पूर्व से ${C.angle.toFixed(1)}° उत्तर की ओर ले जाता है।`,
    facts: () => [["कार का p (पूर्व)", `${k(C.px)} kg·m/s`], ["ट्रक का p (उत्तर)", `${k(C.py)} kg·m/s`], ["कुल P", `${k(C.P)} kg·m/s`], ["v′ = P/(m₁+m₂)", `${f(C.v)} m/s`], ['direction', `पूर्व से ${C.angle.toFixed(1)}° उत्तर की ओर`], ['KE', `${k(C.K0 / 1000)} kJ → ${k(C.K1 / 1000)} kJ`]] },
  shell: { text: `गुरुत्व, एक बाहरी बल, सबके पथ को मोड़ता है, इसलिए ऊर्ध्वाधर संवेग बदलता रहता है। विस्फोट आंतरिक है: उस क्षण कुल संवेग (नीला) पहले और बाद में समान है, और अब सारा अगले भाग में है।`,
    facts: s => { const q = M.shell(s.shell.t); return [["द्रव्यमान केंद्र का x", `${f(q.cm[0])} m`], ["विस्फोट से पहले: m·vx", `${f(Sh.m * Sh.vx)} kg·m/s`], ["बाद में: (m/2)·v₂′", `${f(Sh.m / 2 * Sh.v2)} kg·m/s`], ["यहाँ गिरता है", `${f(Sh.R / 2)} m और ${f(1.5 * Sh.R)} m`]]; } },

  rods: { text: `प्रत्येक टुकड़ा अपने द्रव्यमान केंद्र पर अपने भार d<i>m</i>·<i>g</i> के साथ बनाया गया है (प्रति न्यूटन ${cm(W_SCALE)})। एकसमान छड़ पर दसों भार बराबर हैं; दूसरी पर वे <i>x</i> के साथ बढ़ते हैं, इसलिए दाएँ के कम, भारी टुकड़े बाएँ के अधिक, हल्के टुकड़ों को संतुलित करते हैं। चाकू की धार के परितः दोनों ओर के बल-आघूर्ण बराबर हैं।`,
    facts: () => { const sl = M.rodSlices('N'), g = M.G, L = sl.filter(q => q.x < Rd.xN).reduce((a, q) => a + (Rd.xN - q.x) * q.dm * g, 0), Rr = sl.filter(q => q.x >= Rd.xN).reduce((a, q) => a + (q.x - Rd.xN) * q.dm * g, 0);
      return [["एकसमान: प्रत्येक टुकड़ा", `${f(M.rodSlices('U')[0].dm, 3)} kg`], ["λ₀x/L: पहला और आखिरी टुकड़ा", `${f(sl[0].dm, 3)} kg, ${f(sl.at(-1).dm, 3)} kg`], ["x_cm, एकसमान / λ₀x/L", `${f(Rd.xU)} m / ${f(Rd.xN)} m`], ["बाएँ टुकड़ों का बलाघूर्ण", `${f(L, 3)} N·m`], ["दाएँ टुकड़ों का बलाघूर्ण", `${f(Rr, 3)} N·m`]]; } },
  plates: { text: `प्रत्येक में आठ पट्टियाँ, हर एक अपने द्रव्यमान केंद्र पर अपने भार के साथ बनाई गई (${cm(W_PLATE)} प्रति न्यूटन)। आधार या व्यास के पास की चौड़ी पट्टियाँ सबसे भारी हैं, इसीलिए संतुलन बिंदु दूर वाले सिरे की तुलना में उस किनारे के अधिक पास है।`,
    facts: () => { const t = M.plateStrips(Tr), c = M.plateStrips(Se); return [["त्रिभुज: M = σbh/2", `${f(Tr.M)} kg`], ["त्रिभुज: सबसे भारी / सबसे हल्की पट्टी", `${f(t[0].dm, 3)} / ${f(t.at(-1).dm, 3)} kg`], ["अर्धवृत्त: M = σπR²/2", `${f(Se.M)} kg`], ["अर्धवृत्त: सबसे भारी / सबसे हल्की पट्टी", `${f(c[0].dm, 3)} / ${f(c.at(-1).dm, 3)} kg`], ["8 आयत: त्रिभुज, अर्धवृत्त", `${f(M.stripSum(M.triW, Tr.h, 8), 3)}, ${f(M.stripSum(M.semiW, Se.R, 8), 3)} m`], ["समाकलन: h/3, 4R/3π", `${f(Tr.ucm, 3)}, ${f(Se.ucm, 3)} m`]]; } },
  parts: { text: `अलग करने पर प्रत्येक भुजा अपने केंद्र (छोटी चकतियाँ) पर एक बिंदु द्रव्यमान है। L का द्रव्यमान केंद्र उनके बीच की रेखा पर, भारी भुजा के निकट होता है, और उनके अलग होने पर भी वहीं रहता है। बाहर निकाला गया गुट्टा ऋणात्मक द्रव्यमान है: वर्ग का केंद्र, गुट्टे का केंद्र और प्लेट का द्रव्यमान केंद्र एक रेखा पर हैं, और संतुलन बिंदु छेद से दूसरी ओर है।`,
    facts: () => [["भुजा A", `${xy(Ll.pA.c)} m पर ${f(Ll.pA.m)} kg`], ["भुजा B", `${xy(Ll.pB.c)} m पर ${f(Ll.pB.m)} kg`], ["L आकृति", `${xy(Ll.cm)} m पर ${f(Ll.M)} kg`], ["पूरा वर्ग − टुकड़ा", `${f(Ho.mFull)} − ${f(Ho.mPlug)} = ${f(Ho.M)} kg`], ["छेद वाली प्लेट का x_cm, y_cm", `${f(Ho.cm[0], 3)}, ${f(Ho.cm[1], 3)} m`]] },
};
