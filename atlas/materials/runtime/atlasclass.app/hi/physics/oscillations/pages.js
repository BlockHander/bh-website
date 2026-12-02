// Chapter 6, page by page (after the AP Physics 1 organizer, Unit 7). Text and charts on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, PAPER, TQ_ARC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = r => (r / M.DEG).toFixed(0);

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
export const LIVE = {};          // key → (t) → path d, for a series that is redrawn every frame
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const toD = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  for (const s of series) if (s.live) { LIVE[s.live] = t => toD(s.fn(t)); s.pts = s.fn(0); }
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.live ? ` data-live="${s.live}"` : ''} d="${toD(s.pts)}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const T2 = 2 * M.T0;

const at = (k, dx = 0, dy = 0.35) => [STATIONS[k] + dx, dy, 0];

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "दोलन", sub: "आगे-पीछे, और फिर वापस",
    body: `
      <p class="lede"><b>दोलन</b> किसी <b>साम्यावस्था</b> स्थिति के दोनों ओर आगे-पीछे होने वाली गति है। जब कोई <b>प्रत्यानयन बल</b> इसे साम्यावस्था की ओर, इसके विस्थापन के अनुक्रमानुपाती रूप से, खींचता है, तो यह <b>सरल आवर्त गति</b> (SHM) होती है। तब आवर्तकाल कभी नहीं बदलता।</p>
      <table class="data">
        <tr><td>आयाम <i>A</i>: साम्यावस्था से सबसे अधिक दूरी</td><td>${f(M.A)} m</td></tr>
        <tr><td>आवर्तकाल <i>T</i>: एक पूरे चक्र का समय</td><td>${f(M.T0, 3)} s</td></tr>
        <tr><td>आवृत्ति ${tex.inline(String.raw`f = \frac{1}{T}`)}: प्रति सेकंड चक्र</td><td>${f(M.F0, 3)} Hz</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -M.A, y1: M.A, ylabels: ['+A', '−A'], xlabel: 'time', ylabel: "स्थिति x", cursors: ['x0'], label: "स्थिति बनाम समय: एक कोज्या फलन", h: 140,
        series: [{ pts: sample(u => M.spring(u * T2).x, 0, 1) }], marks: [[0.5, M.A, 'T', -3, 16]] })}</div>
      <p class="hintline">रेखाचित्र बराबर समय पर लिए गए स्ट्रोब चित्र हैं: सिरों पर पास-पास, जहाँ गुटका धीमा होता है। v और a देखने के लिए गुटके पर क्लिक कीजिए।</p>`,
    cam: { target: at('spring', -0.25, 0.3), az: -20, el: 20, dist: 7.6 }, lit: 'spring', scene: 'spring', look: {},
    fig: "स्प्रिंग से जुड़ा गुटका, घर्षण रहित फर्श",
  },
  {
    kicker: '6.1', title: "हुक का नियम", sub: "प्रत्यानयन बल",
    body: `
      <p class="lede">किसी स्प्रिंग को खींचिए या दबाइए, तो वह उसके सिरे के विस्थापन के अनुपात में वापस धक्का देती है:</p>
      <div class="eq">${tex(String.raw`F_s = -k\Delta x`)}</div>
      <p><i>k</i> = ${M.K} N/m <b>स्प्रिंग नियतांक</b> है, यानी कठोरता। ऋण चिह्न का अर्थ है: बल हमेशा विस्थापन की <b>विपरीत</b> दिशा में होता है। भार और अभिलंब बल एक-दूसरे को निरस्त कर देते हैं, इसलिए <i>F</i><sub>s</sub> ही नेट बल है और ${tex.inline(String.raw`a = -\frac{k}{m}x`)} (लाल)।</p>
      <table class="data">
        <tr><th>स्थान</th><th>बल, त्वरण</th><th>चाल</th></tr>
        <tr><td>${tex.inline(String.raw`x = \pm A`)}</td><td>${f(M.FMAX, 1)} N, ${f(M.AMAX, 1)} m/s²: अधिकतम</td><td>0</td></tr>
        <tr><td>${tex.inline(String.raw`x = 0`)}</td><td>0</td><td>${f(M.VMAX, 1)} m/s: अधिकतम</td></tr>
      </table>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: -M.FMAX, y1: M.FMAX, xlabel: "विस्थापन x (m)", ylabel: "F (N)", cursors: ["Fx"], label: "विस्थापन के साथ स्प्रिंग बल: ढाल −k वाली रेखा", h: 130,
        series: [{ pts: [[-M.A, M.FMAX], [M.A, -M.FMAX]], tag: [0.12, -2.4, "ढाल −k"] }] })}</div>
      <p class="hintline">मुक्त-पिंड आरेख के लिए गुटके पर क्लिक कीजिए।</p>`,
    cam: { target: at('hooke', -0.2, 0.3), az: -16, el: 14, dist: 7.8 }, lit: 'hooke', scene: 'hooke', look: {},
    fig: "बल सदैव x = 0 की ओर",
  },
  {
    kicker: '6.2', title: "x, v और a", sub: "एक कोज्या फलन और उसके ढाल",
    body: `
      <p class="lede">कागज़ की एक पट्टी गुटके के नीचे से सरकती है, इसलिए गुटका समय के साथ अपनी स्थिति स्वयं खींचता है: एक कोज्या वक्र।</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`x = A\cos 2\pi ft`)}</td><td>सिरों पर ±<i>A</i></td></tr>
        <tr><td>${tex.inline(String.raw`v = -2\pi fA\sin 2\pi ft`)}</td><td><i>x</i> = 0 पर अधिकतम ${f(M.VMAX)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`a = -4\pi^2 f^2 A\cos 2\pi ft`)}</td><td>±<i>A</i> पर अधिकतम ${f(M.AMAX)} m/s²</td></tr>
      </table>
      <p>हर ग्राफ़ ऊपर वाले ग्राफ़ का ढाल है: cos → −sin → −cos। और <i>a</i>, <i>x</i> को उलटकर और गुणा करके मिलता है।</p>
      <div class="charts">
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+A', '−A'], xlabel: '', ylabel: 'x', cursors: ['tx'], label: "स्थिति: कोज्या", h: 78, series: [{ pts: sample(u => Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: '', ylabel: 'v', cursors: ['tv'], label: "वेग: ऋणात्मक ज्या", h: 78, series: [{ pts: sample(u => -Math.sin(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: 'time', ylabel: 'a', cursors: ['ta'], label: "त्वरण: ऋणात्मक कोज्या", h: 88, series: [{ pts: sample(u => -Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
      </div>
      <p class="hintline">कलम पर रेखा का ढाल, यानी वेग, देखने के लिए रेखा पर क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.trace - 0.1, 0, 1.45], az: -10, el: 52, dist: 11 }, lit: 'trace', scene: 'trace', look: {},
    fig: "गुटका t के सापेक्ष x का आलेख बनाता है",
  },
  {
    kicker: '6.3', title: "ऊर्जा", sub: "आपस में बदलती है, कभी नष्ट नहीं होती",
    body: `
      <p class="lede">घर्षण न हो तो कुल ऊर्जा स्थिर रहती है। वह बस गुटके की गति और स्प्रिंग के बीच आती-जाती रहती है:</p>
      <div class="eq">${tex(String.raw`\tfrac12 kA^2 = \tfrac12 mv^2 + \tfrac12 kx^2`)}</div>
      <p>±<i>A</i> पर सारी ऊर्जा स्प्रिंग में होती है, ${tex.inline(String.raw`\tfrac12 kA^2 = ${f(M.E)}\ \text{J}`)}। <i>x</i> = 0 पर सारी ऊर्जा गतिज होती है, इसलिए ${tex.inline(String.raw`\tfrac12 mv_\text{max}^2 = \tfrac12 kA^2`)} और ${tex.inline(String.raw`v_\text{max} = \sqrt{\frac{k}{m}}\cdot A = ${f(M.VMAX)}\ \text{m/s}`)}। दोनों भाग ${tex.inline(String.raw`x = \frac{A\sqrt2}{2} = ${f(M.X_HALF, 3)}\ \text{m}`)} पर बराबर होते हैं, आधी दूरी पर नहीं।</p>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: 0, y1: M.E, xlabel: "स्थिति x (m)", ylabel: "ऊर्जा (J)", cursors: ['U', 'K'], label: "स्थिति के साथ गतिज और स्प्रिंग ऊर्जा", h: 140,
        series: [{ pts: sample(x => 0.5 * M.K * x * x, -M.A, M.A), tag: [0.27, 0.32, 'U'] }, { pts: sample(x => M.E - 0.5 * M.K * x * x, -M.A, M.A), tag: [-0.06, 1.72, 'K'] }],
        marks: [[M.X_HALF, M.E / 2, "K = U", 8, 4]] })}</div>
      <p>स्प्रिंग की ऊर्जा उसे खींचने में किया गया कार्य है: <i>F</i> = <i>kx</i> के नीचे का त्रिभुज, ${tex.inline(String.raw`\tfrac12(kx)x`)}।</p>
      <p class="hintline">गतिज भाग को स्टैक से अलग करने के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('energy', 0.95, 0.6), az: -10, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "गतिज और स्प्रिंग ऊर्जा",
  },
  {
    kicker: '6.4', title: "लटकी हुई स्प्रिंग", sub: "गुरुत्व मध्य स्थिति बदलता है, लय नहीं",
    body: `
      <p class="lede">उसी गुटके को उसी स्प्रिंग से लटकाइए। वह तब तक नीचे झुकता है जब तक स्प्रिंग उसका भार न सँभाल ले, <i>kd</i> = <i>mg</i>:</p>
      <div class="eq">${tex(String.raw`d = \frac{mg}{k} = ${f(M.D, 3)}\ \text{m}`)}</div>
      <p>यही नई साम्यावस्था है। <i>y</i> को वहीं से नापिए, तो गुरुत्व बाहर हो जाता है: <i>k</i>(<i>d</i> − <i>y</i>) − <i>mg</i> = −<i>ky</i>। फिर वही हुक का नियम है, इसलिए यह फ़र्श वाले आवर्तकाल के बराबर, ${f(M.T0, 3)} s, में ऊपर-नीचे दोलन करता है।</p>
      <table class="data">
        <tr><th>स्थान</th><th>स्प्रिंग</th><th>भार</th><th>नेट (लाल)</th></tr>
        <tr><td>शीर्ष</td><td>${f(M.K * (M.D - M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↓</td></tr>
        <tr><td>साम्यावस्था</td><td>${f(M.WEIGHT)} N</td><td>${f(M.WEIGHT)} N</td><td>0</td></tr>
        <tr><td>तल</td><td>${f(M.K * (M.D + M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↑</td></tr>
      </table>
      <p class="hintline">मुक्त-पिंड आरेख के लिए गुटके पर क्लिक कीजिए।</p>`,
    cam: { target: at('hang', 0.1, 1.9), az: -14, el: 6, dist: 9 }, lit: 'hang', scene: 'hang', look: {},
    fig: "ऊर्ध्वाधर स्प्रिंग पर गुटका",
  },
  {
    kicker: '6.5', title: "सरल लोलक", sub: "छोटे दोलन में SHM",
    body: `
      <p class="lede">डोरी अपनी ही लंबाई के अनुदिश खींचती है, इसलिए बॉब को चाप के अनुदिश केवल गुरुत्व वापस खींचता है:</p>
      <div class="eq">${tex(String.raw`F = -mg\sin\theta`)}</div>
      <p>यह θ के ठीक अनुक्रमानुपाती नहीं है। लेकिन लगभग 10° से कम पर sin θ ≈ θ (रेडियन में), इसलिए <i>F</i> ≈ −<i>mg</i>θ और यह सरल आवर्त गति है, जिसमें</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.P_T, 3)}\ \text{s}`)}</div>
      <p>±${deg(M.PEND.th0)}° पर वास्तविक आवर्तकाल केवल ${f(100 * (M.periodExact(M.PEND.L, M.PEND.th0) / M.P_T - 1), 2)}% अधिक होता है। तल पर प्रत्यानयन बल नहीं होता और बॉब सबसे तेज़ होता है: ${tex.inline(String.raw`\tfrac12 mv^2 = mg\Delta y`)} से ${f(M.vmaxPendulum(M.PEND.L, M.PEND.th0), 3)} m/s मिलता है।</p>
      <div class="charts">${chart({ x0: 0, x1: 60, y0: 0, y1: 1.05, ylabels: ['mg', '0'], xlabel: "कोण θ (°)", ylabel: "प्रत्यानयन बल", cursors: ['th'], label: "mg sin theta बनाम mg theta", h: 120,
        series: [{ pts: sample(d => Math.sin(d * M.DEG), 0, 60), tag: [46, Math.sin(46 * M.DEG) - 0.24, "mg sin θ"] }, { cls: 'trend', pts: sample(d => d * M.DEG, 0, 60), tag: [40, 40 * M.DEG + 0.04, 'mgθ'] }, { cls: 'grid', pts: [[10, 0], [10, 1.05]] }],
        marks: [[10, Math.sin(10 * M.DEG), '10°', 6, 16]] })}</div>
      <p class="hintline">तीर: प्रति न्यूटन ${(P_SCALE * 100).toFixed(0)} cm। बॉब का भार वियोजित करने के लिए उस पर क्लिक कीजिए।</p>`,
    cam: { target: at('pendulum', 0, 2.05), az: -12, el: 5, dist: 9.5 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: `${M.PEND.L.toFixed(1)} m का एक लोलक, ±${deg(M.PEND.th0)}°`,
  },
  {
    kicker: '6.6', title: "आवर्तकाल दोगुना", sub: "वर्गमूल का ध्यान रखें",
    body: `
      <p class="lede">आवर्तकाल <i>m</i>, ${tex.inline(String.raw`\frac{1}{k}`)} या <i>L</i> के <i>वर्गमूल</i> के अनुसार बदलता है। इसे दोगुना करने के लिए इन्हें चौगुना कीजिए।</p>
      <table class="data cols">
        <tr><th>स्प्रिंग पर द्रव्यमान</th><th>लोलक</th></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}}`)}</td><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4m`)} या ${tex.inline(String.raw`\tfrac14 k`)}</td><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4L`)}</td></tr>
        <tr><td>${f(M.periodSpring(M.DOUBLE.m, M.K))} s → ${f(M.periodSpring(M.DOUBLE.m4, M.K))} s</td><td>${f(M.periodPendulum(M.DOUBLE.L))} s → ${f(M.periodPendulum(M.DOUBLE.L4))} s</td></tr>
      </table>
      <p><b>संख्याओं से।</b> 2 N/m पर 8 kg: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{8}{2}} = 4\pi\ \text{s}`)}। 8π s के लिए ${tex.inline(String.raw`8\pi = 2\pi\sqrt{\frac{m}{2}}`)} से <i>m</i> = 32 kg मिलता है: चार गुना।</p>
      <p><b>अनुपातों से।</b> ${tex.inline(String.raw`T \propto \sqrt{m}`)}, इसलिए ${tex.inline(String.raw`2T \propto \sqrt{\underline{\;?\;}\,m}`)}: किसका वर्गमूल 2 है? चार का। <i>k</i> हर में होने पर ${tex.inline(String.raw`2 = \sqrt{\frac{1}{x}}`)} से ¼ मिलता है। केवल उसी को गुणा कीजिए जो आप बदलते हैं; 2π और ½ साथ चलते रहते हैं।</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 3.5, xlabel: "16 N/m की स्प्रिंग पर द्रव्यमान (kg)", ylabel: "आवर्तकाल (s)", label: "आवर्तकाल बनाम द्रव्यमान: एक वर्गमूल", h: 120,
        series: [{ pts: sample(m => M.periodSpring(m, M.K), 0, 4) }], marks: [[1, M.periodSpring(1, M.K), "m: 1.57 s", 6, 14], [4, M.periodSpring(4, M.K), "4m: 3.14 s", -64, 16]] })}</div>
      <p class="hintline">उनके चक्र गिनने के लिए किसी भी जोड़ी पर क्लिक कीजिए।</p>`,
    cam: { target: at('double', -0.45, 1.6), az: -12, el: 10, dist: 16.5 }, lit: 'springs4', scene: 'double', look: {},
    fig: "द्रव्यमान 4×, लंबाई 4×: आवर्तकाल 2×",
  },
  {
    kicker: '6.7', title: "यह किन पर निर्भर नहीं करता", sub: "आयाम, और लोलक का द्रव्यमान",
    body: `
      <p class="lede">आयाम आवर्तकाल को <b>नहीं</b> बदलता। वह किसी भी सूत्र में नहीं है।</p>
      <p>दूर वाला गुटका दोगुनी दूरी से शुरू होता है। बल दोगुना, त्वरण दोगुना, और उतने ही समय में दूरी दोगुनी: दोनों साथ-साथ चलते हैं।</p>
      <p>लोलक का <b>द्रव्यमान</b> भी नहीं: <i>ma</i> = −<i>mg</i> sin θ, और <i>m</i> कट जाता है, जैसे मुक्त पतन में। ${f(M.IGNORE.m2, 0)} kg का बॉब ${f(M.IGNORE.m1, 0)} kg वाले के साथ ताल मिलाए रखता है।</p>
      <table class="data">
        <tr><th>बदलाव</th><th>आवर्तकाल</th></tr>
        <tr><td>स्प्रिंग पर द्रव्यमान <i>m</i></td><td>${tex.inline(String.raw`T \propto \sqrt{m}`)}</td></tr>
        <tr><td>स्प्रिंग नियतांक <i>k</i></td><td>${tex.inline(String.raw`T \propto \frac{1}{\sqrt{k}}`)}</td></tr>
        <tr><td>लोलक की लंबाई <i>L</i></td><td>${tex.inline(String.raw`T \propto \sqrt{L}`)}</td></tr>
        <tr><td>लोलक का द्रव्यमान</td><td>कोई बदलाव नहीं</td></tr>
        <tr><td>आयाम (छोटा, लोलक के लिए)</td><td>कोई बदलाव नहीं</td></tr>
      </table>`,
    cam: { target: at('ignore', -0.6, 1.2), az: -12, el: 11, dist: 13.5 }, lit: 'amp', scene: 'ignore', look: {},
    fig: "दो आयाम, दो द्रव्यमान, हर एक का एक आवर्तकाल",
  },

  {
    kicker: "6.8 · AP Physics C", title: "SHM समीकरण", sub: "उत्तर कोज्या फलन क्यों होता है",
    body: `
      <p class="lede">हुक के नियम को ${tex.inline(String.raw`\sum F = ma`)} में रखिए, तो <i>x</i>(<i>t</i>) के लिए एक समीकरण मिलता है:</p>
      <div class="eq">${tex(String.raw`\frac{d^2x}{dt^2} = -\frac{k}{m}\,x`)}</div>
      <p><i>x</i> = <i>A</i> cos(ω<i>t</i> + φ) आज़माइए: दो बार अवकलन करने पर यह −<i>A</i>ω² cos(ω<i>t</i> + φ) = −ω²<i>x</i> हो जाता है। यह किसी भी <i>A</i> और φ के लिए ठीक बैठता है, यदि ${tex.inline(String.raw`\omega = \sqrt{\frac{k}{m}} = ${f(M.W, 1)}\ \text{rad/s}`)}। <i>A</i> और φ शुरुआत से मिलते हैं, <i>x</i><sub>0</sub> = <i>A</i> cos φ और <i>v</i><sub>0</sub> = −<i>A</i>ω sin φ:</p>
      <div class="eq">${tex(String.raw`A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2} \quad \tan\varphi = -\frac{v_0}{\omega x_0}`)}</div>
      <table class="data">
        <tr><th>शुरुआत</th><th><i>x</i><sub>0</sub>, <i>v</i><sub>0</sub></th><th><i>A</i></th><th>φ</th></tr>
        ${M.STARTS.map((st, i) => `<tr><td>${i ? 'pushed' : "छोड़ दें"}</td><td>${f(st.x0)} m, ${f(st.v0, 1)} m/s</td><td>${f(st.A)} m</td><td>${f(st.phi / M.DEG, 1)}°</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -0.55, y1: 0.55, ylabels: ["0.5 m", '−0.5'], xlabel: 'time', ylabel: 'x', cursors: ['st0', 'st1'], label: "दोनों शुरुआतों के लिए समय के साथ स्थिति: आवर्तकाल वही, आयाम और कला अलग", h: 112,
        series: [{ cls: 'trend', pts: sample(u => M.start(0, u * T2).x, 0, 1, 160) }, { pts: sample(u => M.start(1, u * T2).x, 0, 1, 160) }] })}</div>
      <p class="hintline">बिंदुकित: छोड़ दिया। ठोस: धक्का दिया। किसी भी गुटके पर क्लिक कीजिए।</p>`,
    cam: { target: at('ode', 0.05, 0.45), az: -8, el: 16, dist: 16.5 }, lit: 'starts', scene: 'ode', look: {},
    fig: "एक समीकरण, दो आरंभ",
  },
  {
    kicker: "6.9 · AP Physics C", title: "भौतिक लोलक", sub: "कीलक पर टिका दृढ़ पिंड",
    body: `
      <p class="lede">किसी दृढ़ पिंड का भार उसके द्रव्यमान केंद्र पर लगता है, जो कीलक से <i>d</i> दूरी नीचे होता है, और उसे वापस मोड़ता है:</p>
      <div class="eq">${tex(String.raw`\tau = -mgd\sin\theta \approx -mgd\,\theta`)}</div>
      <p><i>I</i>α = τ से ${tex.inline(String.raw`\frac{d^2\theta}{dt^2} = -\frac{mgd}{I}\,\theta`)} मिलता है: सरल आवर्त गति, जिसमें ${tex.inline(String.raw`\omega = \sqrt{\frac{mgd}{I}}`)} और</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{I}{mgd}}`)}</div>
      <p><i>I</i> कीलक के परितः है: <i>I</i> = <i>I</i><sub>cm</sub> + <i>md</i>² (समांतर अक्ष प्रमेय)।</p>
      <table class="data">
        <tr><th></th><th><i>I</i></th><th><i>d</i></th><th><i>T</i></th></tr>
        <tr><td>बॉब, डोरी <i>L</i></td><td>${tex.inline(String.raw`mL^2`)}</td><td><i>L</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{L}{g}} = ${f(M.periodPendulum(M.ROD.L))}\ \text{s}`)}</td></tr>
        <tr><td>छड़ <i>L</i>, सिरे से</td><td>${tex.inline(String.raw`\tfrac13 mL^2`)}</td><td>${tex.inline(String.raw`\frac{L}{2}`)}</td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2L}{3g}} = ${f(M.ROD.T)}\ \text{s}`)}</td></tr>
        <tr><td>कील पर छल्ला</td><td>${tex.inline(String.raw`2mR^2`)}</td><td><i>R</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2R}{g}} = ${f(M.HOOP.T)}\ \text{s}`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: -5, x1: 0, xlabels: ["5 s पहले", 'now'], y0: -9, y1: 9, ylabels: ['+8°', '−8°'], xlabel: 'time', ylabel: 'θ', cursors: ['rodNow', 'strNow'], label: "छड़ और उतनी ही लंबाई के सरल लोलक के लिए समय के साथ कोण: छड़ का आवर्तकाल छोटा है", h: 104,
        series: [{ cls: 'trend', live: 'strTh', fn: t => sample(u => M.pendulum(t + u, M.ROD.L, M.ROD.th0).th / M.DEG, -5, 0, 160) }, { live: 'rodTh', fn: t => sample(u => M.physical(M.ROD, t + u).th / M.DEG, -5, 0, 160) }] })}</div>
      <p class="hintline">ठोस: छड़। बिंदुकित: डोरी। छड़ पर क्लिक कीजिए।</p>`,
    cam: { target: at('physical', 0.1, 2.1), az: -8, el: 6, dist: 11.5 }, lit: 'rod', scene: 'physical', look: {},
    fig: "एक डोरी, एक छड़ और एक छल्ला, हर एक कीलक पर",
  },
  {
    kicker: "6.10 · AP Physics C", title: "मरोड़ी लोलक", sub: "एक मरोड़, और वापस मरोड़",
    body: `
      <p class="lede">एक तार से चकती को लटकाइए और उसे घुमाइए। तार कोण के अनुपात में वापस मुड़ता है, घूर्णन के लिए हुक का नियम:</p>
      <div class="eq">${tex(String.raw`\tau = -\kappa\theta \quad\Rightarrow\quad T = 2\pi\sqrt{\frac{I}{\kappa}}`)}</div>
      <p>क्योंकि <i>I</i>α = −κθ स्प्रिंग का ही समीकरण है, जिसमें <i>m</i> → <i>I</i> और <i>k</i> → κ है, यानी तार का <b>मरोड़ नियतांक</b>, ${M.TORS.kappa} N·m/rad। ${f(M.TORS.R)} m त्रिज्या वाली ${f(M.TORS.M, 1)} kg की चकती का ${tex.inline(String.raw`I = \tfrac12 MR^2 = ${f(M.TORS.I, 3)}\ \text{kg}\cdot\text{m}^2`)} है, इसलिए <i>T</i> = ${f(M.TORS.T, 2)} s।</p>
      <p>इस बार छोटे कोण वाला कोई सन्निकटन नहीं: तार को चाहे जितना भी मरोड़ें (उसकी सीमा के भीतर), बल आघूर्ण θ के अनुक्रमानुपाती रहता है। ${(M.TORS.th0 / M.DEG).toFixed(0)}° पर या 5° पर, आवर्तकाल वही रहता है।</p>
      <div class="charts">${chart({ x0: -60, x1: 60, y0: -0.3, y1: 0.3, ylabels: ["0.3 N·m", '−0.3'], xlabels: ['−60°', '60°'], xlabel: "मरोड़ θ", ylabel: 'τ', cursors: ['tq'], label: "मरोड़ कोण के साथ बल आघूर्ण: ढाल ऋण कप्पा वाली सीधी रेखा", h: 120,
        series: [{ pts: [[-60, M.TORS.kappa * 60 * M.DEG], [60, -M.TORS.kappa * 60 * M.DEG]], tag: [12, -0.08, "ढाल −κ"] }] })}</div>
      <p class="hintline">चकती पर तार का बल आघूर्ण देखने के लिए उस पर क्लिक कीजिए।</p>`,
    cam: { target: at('torsion', 0.1, 1.9), az: -14, el: 22, dist: 5.9 }, lit: 'disc', scene: 'torsion', look: {},
    fig: "तार पर मुड़ती चकती",
  },
  {
    kicker: '6.11', title: "रोज़मर्रा के दोलक", sub: "कार, झूला",
    body: `
      <p class="lede">जिस चीज़ में विस्थापन के साथ बढ़ने वाला प्रत्यानयन बल हो, वह दोलन करती है।</p>
      <p><b>स्प्रिंगों पर एक कार।</b> चार स्प्रिंगों पर ${M.CAR.m} kg, कुल मिलाकर ${(M.CAR.k / 1000).toFixed(0)} kN/m। अपने भार से वह ${f(100 * M.CAR.d, 1)} cm झुकती है; उसे नीचे दबाइए तो वह ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}} = ${f(M.CAR.T)}\ \text{s}`)} के साथ उछलती है। (असली शॉक एब्ज़ॉर्बर इसे एक-दो चक्रों में अवमंदित कर देते हैं; यहाँ वे बंद हैं।)</p>
      <p><b>एक झूला।</b> ${f(M.SWING.L, 1)} m के झूले पर बैठा बच्चा एक लोलक है: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.SWING.T)}\ \text{s}`)}, धक्के छोटे हों या बड़े, बच्चा हल्का हो या भारी। इसीलिए आप ताल में धक्का देते हैं।</p>
      <table class="data cols">
        <tr><th>स्प्रिंग पर द्रव्यमान</th><th>लोलक</th></tr>
        <tr><td>प्रत्यानयन ${tex.inline(String.raw`-kx`)}</td><td>प्रत्यानयन ${tex.inline(String.raw`-mg\sin\theta`)}</td></tr>
        <tr><td>हमेशा सरल आवर्त गति</td><td>छोटे θ के लिए सरल आवर्त गति</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kA^2 = \tfrac12 mv_\text{max}^2`)}</td><td>${tex.inline(String.raw`mg\Delta y = \tfrac12 mv_\text{max}^2`)}</td></tr>
      </table>`,
    cam: { target: at('life', -1.4, 1.4), az: -12, el: 8, dist: 19.5 }, lit: 'car', scene: 'life', look: {},
    fig: "उछलती कार, झूलता बच्चा",
  },
];

// ---------- click a scene: what it breaks into ----------
const phase = t => { const s = M.spring(t); return Math.abs(s.x) > 0.97 * M.A ? "सिरे पर: रुका हुआ, बल और त्वरण सबसे अधिक" : Math.abs(s.x) < 0.03 * M.A ? "साम्यावस्था पर: सबसे तेज़, कोई बल नहीं" : s.x * s.v < 0 ? "अंदर की ओर आते हुए: चाल बढ़ती है" : "बाहर की ओर जाते हुए: चाल घटती है"; };
export const PLATES = {
  spring: { text: `पुनःस्थापक बल के ऊपर वेग (काला) और त्वरण (लाल)। त्वरण हमेशा बल की तरह मध्य की ओर होता है। वेग उस दिशा में होता है जिधर गुटका जा रहा है। अंदर आते समय दोनों की दिशा एक होती है और गुटका तेज़ होता है; बाहर जाते समय दिशाएँ उलटी होती हैं और वह धीमा होता है।`,
    facts: s => { const r = M.spring(s.t); return [["स्थिति x", `${f(r.x)} m`], ["वेग v", `${f(r.v)} m/s`], ["त्वरण a", `${f(r.a)} m/s²`], ['now', phase(s.t)]]; } },
  hooke: { text: `गुटका एक बिंदु में सिमट जाता है: यह उसका मुक्त-पिंड आरेख है। भार और अभिलंब बल एक-दूसरे को निरस्त कर देते हैं। केवल कमानी बल बचता है, इसलिए वही नेट बल है, और वह हमेशा x = 0 की ओर लौटने की दिशा में होता है।`,
    facts: s => { const r = M.spring(s.t); return [["विस्थापन x", `${f(r.x)} m`], ["F<sub>s</sub> = −kx", `${f(r.F)} N`], ["a = F<sub>s</sub>/m", `${f(r.a)} m/s²`], ["भार, अभिलंब बल", `प्रत्येक ${f(M.WEIGHT)} N, एक-दूसरे को निरस्त करते हुए`]]; } },
  trace: { text: `लाल रेखा पेन पर आलेख की स्पर्श रेखा है। कागज़ हर सेकंड ${PAPER} m चलता है, इसलिए पेन प्रति सेकंड कितना बगल में खिसकता है, यानी ढाल, वही गुटके का वेग है। पेन के मध्य से गुज़रते समय यह सबसे तीव्र होती है और किनारों पर समतल।`,
    facts: s => { const r = M.spring(s.t); return [['x', `${f(r.x)} m`], ["ढाल = v", `${f(r.v)} m/s`], ['a', `${f(r.a)} m/s²`], ['t', `${f(M.T0, 3)} s में से ${f(s.t % M.T0)} s`]]; } },
  energy: { text: `ढेर अपने दो भागों में बँट जाता है। उनकी ऊँचाइयाँ हर क्षण बदलती हैं, पर साथ मिलकर वे हमेशा बिंदुदार रेखा तक पहुँचती हैं: ½kA²।`,
    facts: s => { const r = M.spring(s.t); return [["गतिज ½mv²", `${f(r.KE)} J`], ["स्प्रिंग ½kx²", `${f(r.U)} J`], ['total', `${f(r.KE + r.U)} J`], ['x', `${f(r.x)} m`]]; } },
  hang: { text: `मुक्त-पिंड आरेख। कमानी हमेशा ऊपर की ओर खींचती है (यहाँ वह हमेशा खिंची रहती है); भार नीचे की ओर खींचता है। इनका अंतर, यानी लाल नेट बल, −ky है: साम्यावस्था पर शून्य, सबसे ऊपर और सबसे नीचे अधिकतम।`,
    facts: s => { const r = M.hang(s.t); return [["साम्यावस्था से y", `${f(r.y)} m`], ["स्प्रिंग k(d − y)", `${f(r.Fs)} N ऊपर`], ["भार mg", `${f(M.WEIGHT)} N नीचे`], ["नेट = −ky", `${f(r.net)} N`]]; } },
  pendulum: { text: `भार को उसके दो घटकों (स्लेटी) से बदल दिया गया है: डोरी के अनुदिश और चाप के अनुदिश। डोरी के अनुदिश mg cos θ पर तनाव भारी पड़ता है, जो पथ को वृत्त में मोड़ता भी है। चाप के अनुदिश mg sin θ पुनःस्थापक बल है: यह नीचे के बिंदु की ओर लौटाता है।`,
    facts: s => { const p = M.pendulum(s.t); return [["कोण θ", `${f(p.th / M.DEG, 1)}°`], ["mg sin θ (प्रत्यानयन)", `${f(Math.abs(p.restoring), 3)} N`], ["mg cos θ", `${f(p.along, 3)} N`], ["तनाव T", `${f(p.tension, 3)} N`], ['speed', `${f(Math.abs(p.v), 3)} m/s`]]; } },
  springs4: { text: `4.0 kg के गुटके का द्रव्यमान उसी 16 N/m की कमानी पर चार गुना है। जितनी देर में वह एक चक्र पूरा करता है, 1.0 kg का गुटका दो चक्र पूरे कर लेता है।`,
    facts: s => [["1.0 kg: T", `${f(M.periodSpring(1, M.K), 3)} s`], ["4.0 kg: T", `${f(M.periodSpring(4, M.K), 3)} s`], ["अब तक के चक्कर", `${f(s.t / M.periodSpring(1, M.K), 1)} and ${f(s.t / M.periodSpring(4, M.K), 1)}`]] },
  pend4: { text: `लंबा लोलक छोटे लोलक से चार गुना लंबा है। छोटे के दो झूलों में यह एक बार झूलता है।`,
    facts: s => [[`${f(M.DOUBLE.L)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L), 3)} s`], [`${f(M.DOUBLE.L4, 1)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L4), 3)} s`], ["अब तक के दोलन", `${f(s.t / M.periodPendulum(M.DOUBLE.L), 1)} and ${f(s.t / M.periodPendulum(M.DOUBLE.L4), 1)}`]] },
  amp: { text: `वही गुटका, वही कमानी, एक को दोगुना दूर तक खींचा गया। हर क्षण दूर वाले का विस्थापन, बल और चाल दोगुनी होती है, इसलिए दोनों सिरों पर और मध्य में एक साथ पहुँचते हैं।`,
    facts: s => [["छोटा: x", `${f(M.spring(s.t, M.IGNORE.A1).x)} m`], ["बड़ा: x", `${f(M.spring(s.t, M.IGNORE.A2).x)} m`], ['ratio', "2, सदैव"], ["दोनों: T", `${f(M.T0, 3)} s`]] },
  bobs: { text: `चार गुना द्रव्यमान का अर्थ है चार गुना पुनःस्थापक बल और चार गुना जड़त्व। ये कट जाते हैं, और दोनों गोलक साथ-साथ झूलते हैं।`,
    facts: s => [["1 kg: mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 1).restoring), 3)} N`], ["4 kg: mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 4).restoring), 3)} N`], ["दोनों: T", `${f(M.periodPendulum(M.IGNORE.L), 3)} s`]] },

  starts: { text: `प्रत्येक गुटका त्रिज्या A के वृत्त पर ω = √(k/m) से घूमते लाल बिंदु की छाया है। दोनों बिंदु एक ही दर से घूमते हैं; वे अलग-अलग आकार के वृत्तों पर अलग-अलग कोणों φ से शुरू होते हैं। धक्का दिए गए गुटके का बिंदु 53° आगे से शुरू होता है, इसलिए उसका गुटका पहले से अंदर की ओर जा रहा है।`,
    facts: s => [0, 1].map(i => { const r = M.start(i, s.t), st = M.STARTS[i]; return [i ? 'pushed' : "छोड़ दें", `x ${f(r.x)} m, A ${f(st.A)} m, φ ${f(st.phi / M.DEG, 0)}°`]; }).concat([["ω, दोनों", `${f(M.W, 1)} rad/s`], ["T, दोनों", `${f(M.T0, 3)} s`]]) },
  string: { text: `सरल लोलक एक भौतिक लोलक है जिसका पूरा द्रव्यमान एक बिंदु पर है: I = mL² और d = L, इसलिए 2π√(I/mgd) = 2π√(L/g)।`,
    facts: s => { const p = M.pendulum(s.t, M.ROD.L, M.ROD.th0); return [['angle', `${f(p.th / M.DEG, 1)}°`], ["I = mL²", `${f(M.ROD.m * M.ROD.L ** 2, 2)} kg·m²`], ['d', `${f(M.ROD.L, 2)} m`], ['T', `${f(M.periodPendulum(M.ROD.L), 3)} s`]]; } },
  rod: { text: `भार द्रव्यमान केंद्र पर लगता है, जो कीलक से d = L/2 नीचे है। छड़ के लंबवत उसका घटक (लाल) बल-भुजा d वाला है, इसलिए τ = −mgd sin θ। 2L/3 पर लाल चिह्न दोलन केंद्र है: उतनी लंबी डोरी पर लटका गोलक छड़ के साथ तालमेल में झूलेगा।`,
    facts: s => { const r = M.physical(M.ROD, s.t); return [['angle', `${f(r.th / M.DEG, 1)}°`], ["τ = −mgd sin θ", `${f(r.torque, 3)} N·m`], ["I = ⅓mL²", `${f(M.ROD.I, 3)} kg·m²`], ["α = τ/I", `${f(r.torque / M.ROD.I, 3)} rad/s²`], ['T', `${f(M.ROD.T, 3)} s`]]; } },
  hoop: { text: `छल्ले का पूरा द्रव्यमान उसके केंद्र से R दूरी पर है, इसलिए I_cm = mR²। कील भी केंद्र से R दूर है, इसलिए समांतर अक्ष प्रमेय एक और mR² जोड़ती है: I = 2mR²। d = R के साथ T = 2π√(2R/g), यानी छल्ले की चौड़ाई जितना लंबा सरल लोलक।`,
    facts: s => { const h = M.physical(M.HOOP, s.t); return [['angle', `${f(h.th / M.DEG, 1)}°`], ["I = 2mR²", `${f(M.HOOP.I, 3)} kg·m²`], ["d = R", `${f(M.HOOP.d)} m`], ['τ', `${f(h.torque, 3)} N·m`], ['T', `${f(M.HOOP.T, 3)} s`]]; } },
  disc: { text: `लाल तीर तार द्वारा चकती पर लगाया गया बल-आघूर्ण है: हमेशा θ = 0 की ओर, और जितना अधिक मरोड़ा गया उतना बड़ा (${TQ_ARC} rad चाप प्रति N·m)। θ = 0 पर यह शून्य होता है और चकती सबसे तेज़ घूमती है।`,
    facts: s => { const r = M.torsion(s.t); return [["मरोड़ θ", `${f(r.th / M.DEG, 1)}°`], ["τ = −κθ", `${f(r.torque, 3)} N·m`], ["α = τ/I", `${f(r.alpha, 2)} rad/s²`], ["कोणीय चाल", `${f(Math.abs(r.om), 2)} rad/s`], ['T', `${f(M.TORS.T, 3)} s`]]; } },
  car: { text: `पिंड चारों कमानियों पर ऊपर-नीचे ऐसे चलता है जैसे उनके संयुक्त कठोरता वाली एक कमानी पर एक द्रव्यमान हो। उसका त्वरण (लाल) विरामावस्था की ऊँचाई की ओर होता है, और हर उछाल के सबसे ऊपर और सबसे नीचे अधिकतम होता है।`,
    facts: s => { const r = M.shm(M.CAR.A, Math.sqrt(M.CAR.k / M.CAR.m), s.t); return [["विराम से ऊँचाई", `${f(100 * r.x, 1)} cm`], ['acceleration', `${f(r.a)} m/s²`], ['period', `${f(M.CAR.T, 3)} s`], ['frequency', `${f(1 / M.CAR.T, 2)} Hz`]]; } },
  swing: { text: `झूला एक लोलक है जिसकी लंबाई डाल से बच्चे के द्रव्यमान केंद्र तक होती है। उसका आवर्तकाल केवल इसी लंबाई और g पर निर्भर करता है।`,
    facts: s => { const p = M.pendulum(s.t, M.SWING.L, M.SWING.th0, M.SWING.m); return [['angle', `${f(p.th / M.DEG, 1)}°`], ['speed', `${f(Math.abs(p.v))} m/s`], ['period', `${f(M.SWING.T, 2)} s`], ["प्रत्यानयन बल", `${f(Math.abs(p.restoring), 1)} N`]]; } },
};
