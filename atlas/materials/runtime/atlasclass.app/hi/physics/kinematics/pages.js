// The chapter, page by page: text on the left, and for the figure on the right the camera,
// the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, RAIN_V, RIV, PULLS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const tau = M.STROBE;
const deg = r => (r * 180 / Math.PI).toFixed(1);

// ---------- small SVG charts for pages 1.7–1.10 (live parts are updated in main.js) ----------
const CW = 420, CH = 86, CP = { l: 40, r: 12, t: 9, b: 19 };
export const KR = {
  rain: { x0: 0, x1: 30, y0: 0, y1: 90 },
  map: { x0: -2, x1: 16, y0: 0, y1: 24 },
  pa: { x0: 0, x1: 5, y0: 0, y1: 6 }, pv: { x0: 0, x1: 5, y0: 0, y1: 12 }, px: { x0: 0, x1: 5, y0: 0, y1: 45 },
  cx: { x0: 0, x1: 2, y0: -3, y1: 3 }, cv: { x0: 0, x1: 2, y0: -3, y1: 9 }, ca: { x0: 0, x1: 2, y0: 0, y1: 12 },
};
export const KC = {
  sx: (x, R) => CP.l + (x - R.x0) / (R.x1 - R.x0) * (CW - CP.l - CP.r),
  sy: (y, R) => CP.t + (1 - (y - R.y0) / (R.y1 - R.y0)) * (CH - CP.t - CP.b),
};
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
function kchart(R, { series, xlabel, ylabel, label, live = '', marks = [] }) {
  const sx = x => KC.sx(x, R), sy = y => KC.sy(y, R);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = R.y0 < 0 ? `<line class="zero" x1="${CP.l}" x2="${CW - CP.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const fmt = v => (v < 0 ? '−' : '') + Math.abs(v);
  return `<svg class="chart" viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${label}">
    <rect class="frame" x="${CP.l}" y="${CP.t}" width="${CW - CP.l - CP.r}" height="${CH - CP.t - CP.b}"/>${zero}${live}${paths}${mk}
    <text class="ax" x="${CP.l - 6}" y="${sy(R.y1) + 4}" text-anchor="end">${fmt(R.y1)}</text><text class="ax" x="${CP.l - 6}" y="${sy(R.y0) + 4}" text-anchor="end">${fmt(R.y0)}</text>
    <text class="ax" x="${CP.l}" y="${CH - 7}">${R.x0}</text><text class="ax" x="${CW - CP.r}" y="${CH - 7}" text-anchor="end">${R.x1}</text>
    <text class="lab" x="${CP.l + 6}" y="${CP.t + 13}">${ylabel}</text><text class="ax" x="${(CP.l + CW - CP.r) / 2}" y="${CH - 7}" text-anchor="middle">${xlabel}</text>
  </svg>`;
}
// live pieces: a shaded area (filled by main.js), a red tangent, a cursor
const AREA = k => `<path data-area="${k}" style="fill:rgba(229,72,77,.18);stroke:none"/>`;
const TAN = k => `<line data-tan="${k}" style="stroke:${COLOR.red};stroke-width:1.4"/>`;
const CUR = k => `<circle class="cursor" r="4.5" data-cursor="${k}"/>`;

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "शुद्धगतिकी", sub: "गति का वर्णन",
    body: `
      <p class="lede">शुद्धगतिकी गति को तीन राशियों से बताती है: कोई वस्तु कहाँ है, कितनी तेज़ चल रही है, और यह कैसे बदल रहा है। यह नहीं पूछती कि क्यों।</p>
      <p>इस अध्याय की हर बात एक ही गेंद से आती है, जिसे ${f(M.VY0)} m/s से सीधे ऊपर फेंका गया है। हाथ से छूटने के बाद उस पर केवल गुरुत्व लगता है, इसलिए वह <b>मुक्त पतन</b> में है। यह ऊपर जाते समय भी सच है और नीचे आते समय भी।</p>
      <p>वह ${f(M.T / 2)} s तक ऊपर उठती है, ${f(M.H)} m ऊपर रुकती है, और प्रक्षेपण के ${f(M.T)} s बाद ज़मीन पर आती है। आकृति आधी चाल से चलती है।</p>`,
    cam: { target: [-1.0, 2.7, 0], az: 22, el: 7, dist: 21 }, lit: 'ball', look: { strobe: 1, level: 1 },
    fig: "सीधे ऊपर फेंकी गई गेंद",
  },
  {
    kicker: '1.1', title: "स्थिति", sub: "विस्थापन और दूरी",
    body: `
      <p class="lede"><b>स्थिति</b> <i>y</i> वह है जहाँ गेंद है, किसी मूल बिंदु से नापी हुई। यहाँ मूल बिंदु प्रक्षेपण बिंदु है, और ऊपर की दिशा धनात्मक है।</p>
      <p><b>विस्थापन</b> Δ<i>y</i> = <i>y</i><sub>f</sub> − <i>y</i><sub>0</sub> स्थिति में कुल परिवर्तन है। यह एक सदिश है: इसका परिमाण और दिशा होती है (अक्ष के पास काला तीर)।</p>
      <p><b>दूरी</b> पथ की कुल लंबाई है। यह अदिश है और कभी ऋणात्मक नहीं होती।</p>
      <table class="data">
        <tr><th></th><th>विस्थापन</th><th>दूरी</th></tr>
        <tr><td>प्रक्षेपण → शीर्ष</td><td>+${f(M.H)} m</td><td>${f(M.H)} m</td></tr>
        <tr><td>प्रक्षेपण → वापसी</td><td>0.00 m</td><td>${f(2 * M.H)} m</td></tr>
      </table>`,
    cam: { target: [-0.3, 2.9, 0], az: -16, el: 6, dist: 15 }, lit: 'staff', look: { disp: 1 },
    fig: "स्थिति अक्ष",
  },
  {
    kicker: '1.2', title: "वेग", sub: "और चाल, जो एक ही बात नहीं है",
    body: `
      <p class="lede"><b>वेग</b> ${tex.inline(String.raw`v = \frac{\Delta y}{\Delta t}`)} वह है जिस दर से स्थिति बदलती है, दिशा सहित। <b>चाल</b> उसका परिमाण है, दिशा के बिना।</p>
      <p>तीर वेग है। वह +${f(M.VY0)} m/s से शुरू होता है, शीर्ष पर शून्य हो जाता है, फिर नीचे की ओर बढ़ता हुआ ज़मीन पर −${f(M.VY0)} m/s तक पहुँचता है। प्रक्षेपण और वापसी पर चाल समान है; वेग समान नहीं हैं।</p>
      <p>यही अंतर पूरी उड़ान के औसत पर भी लागू होता है:</p>
      <table class="data">
        <tr><td>औसत वेग</td><td>${tex.inline(String.raw`\Delta y/\Delta t = 0 / ${f(M.T)} = 0\ \text{m/s}`)}</td></tr>
        <tr><td>औसत चाल</td><td>${tex.inline(String.raw`\text{distance}/\Delta t = ${f(2 * M.H)} / ${f(M.T)} = ${f(2 * M.H / M.T)}\ \text{m/s}`)}</td></tr>
      </table>`,
    cam: { target: [0.1, 3.0, 0.2], az: 24, el: 8, dist: 18 }, lit: 'vArrow', look: {},
    fig: "वेग",
  },
  {
    kicker: '1.3', title: "त्वरण", sub: "वेग के बदलने की दर",
    body: `
      <p class="lede"><b>त्वरण</b> ${tex.inline(String.raw`a = \frac{\Delta v}{\Delta t}`)}। इस गेंद के लिए यह पूरे समय −${f(M.G)} m/s² है: ऊपर जाते समय, शीर्ष पर और नीचे आते समय। लाल तीर कभी नहीं बदलता।</p>
      <p>धुँधली गेंदें स्ट्रोब फ़ोटो हैं, हर ${f(tau, 1)} s पर एक। ऊपर जाते समय हर बार अंतराल <i>g</i>τ² = ${f(M.G * tau * tau)} m घटता है। नीचे आते समय प्रतिबिंब ठीक उन्हीं ऊँचाइयों पर आते हैं।</p>
      <p><b>तेज़ हो रही है या मंद?</b> चिह्न मिलाइए। जब <i>v</i> और <i>a</i> के चिह्न विपरीत हों तो गेंद मंद होती है (ऊपर जाते समय)। जब चिह्न समान हों तो तेज़ होती है (नीचे आते समय)। दोनों त्वरण हैं। अलग से कोई “मंदन” नहीं होता।</p>
      <p class="live" id="live-sign"></p>`,
    cam: { target: [0.1, 2.75, 0], az: -6, el: 5, dist: 15.5 }, lit: 'aArrow', look: { strobe: 1 },
    fig: "स्ट्रोब, हर " + tau.toFixed(1) + ' s',
  },
  {
    kicker: '1.4', title: "गति के ग्राफ़", sub: "ढाल और क्षेत्रफल",
    body: `
      <p class="lede">तीनों ग्राफ़ एक ही उड़ान को दर्शाते हैं। स्थिति ग्राफ़ पैमाने के अनुसार बना है: इसकी ऊँचाइयाँ गेंद की वास्तविक ऊँचाइयाँ हैं।</p>
      <ul class="rules">
        <li><i>x</i>–<i>t</i> की ढाल = वेग</li>
        <li><i>v</i>–<i>t</i> की ढाल = त्वरण</li>
        <li><i>v</i>–<i>t</i> के नीचे का क्षेत्रफल = विस्थापन</li>
        <li><i>a</i>–<i>t</i> के नीचे का क्षेत्रफल = वेग में परिवर्तन</li>
      </ul>
      <p>नियत त्वरण में <i>a</i>–<i>t</i> रेखा क्षैतिज होती है, <i>v</i>–<i>t</i> रेखा सरल रेखा होती है और <i>x</i>–<i>t</i> परवलय होता है। हर ग्राफ़ अपने ऊपर वाले ग्राफ़ से एक "घात" कम होता है।</p>
      <p class="hintline">किसी ग्राफ़ की ढाल और क्षेत्रफल देखने के लिए उस पर क्लिक कीजिए।</p>`,
    cam: { target: [-7.6, 3.0, -1.0], az: 0, el: 3, dist: 40 }, lit: 'boardX', look: { level: 1 },
    fig: "समय के साथ स्थिति, वेग और त्वरण",
  },
  {
    kicker: '1.5', title: "शुद्धगतिकी के समीकरण", sub: "केवल अचर त्वरण के लिए",
    body: `
      <p class="lede">इस गति को पाँच राशियाँ बताती हैं: Δ<i>y</i>, <i>v</i><sub>0</sub>, <i>v</i>, <i>a</i>, <i>t</i>। हर समीकरण में एक राशि नहीं होती, इसलिए वह समीकरण चुनिए जिसमें वह राशि न हो जो आपको न ज्ञात है और न चाहिए।</p>
      <table class="data eqs">
        <tr><th>समीकरण</th><th>जिसमें नहीं है</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 + at`)}</td><td>Δ<i>y</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = v_0 t + \tfrac12 at^2`)}</td><td><i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`v^2 = v_0^2 + 2a\Delta y`)}</td><td><i>t</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = \tfrac12(v_0 + v)t`)}</td><td><i>a</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = vt - \tfrac12 at^2`)}</td><td><i>v</i><sub>0</sub></td></tr>
      </table>
      <p>यह कितनी ऊँचाई तक जाती है? शीर्ष पर <i>v</i> = 0 है और <i>t</i> की ज़रूरत नहीं: 0 = ${f(M.VY0)}² + 2(−${f(M.G)})Δ<i>y</i>, इसलिए Δ<i>y</i> = ${f(M.H)} m।</p>`,
    cam: { target: [-3.2, 3.1, -0.4], az: 20, el: 15, dist: 34 }, lit: 'ball', look: { level: 1 },
    fig: "एक उड़ान, पाँच राशियाँ",
  },
  {
    kicker: '1.6', title: "प्रक्षेप्य गति", sub: "एक साथ दो गतियाँ",
    body: `
      <p class="lede">एक दूसरी गेंद उसी समय उसी ऊपर की ओर ${f(M.VY0)} m/s चाल से फेंकी जाती है, साथ में ${f(M.VX)} m/s पार्श्व चाल भी है।</p>
      <p>यह पूरे समय पहली गेंद के बराबर ऊँचाई पर रहती है और उसी क्षण धरती पर गिरती है। ऊर्ध्वाधर गति मुक्त पतन है और पार्श्व चाल उसे नहीं बदलती। फ़र्श पर इसकी छाया बराबर ${f(M.VX * tau)} m के पदों में चलती है: क्षैतिज गति एकसमान है।</p>
      <table class="data cols">
        <tr><th>क्षैतिज · एकसमान</th><th>ऊर्ध्वाधर · मुक्त पतन</th></tr>
        <tr><td><i>v</i><sub>x</sub> = ${f(M.VX)} m/s</td><td><i>v</i><sub>0</sub> = ${f(M.VY0)} m/s, <i>v</i> = −${f(M.VY0)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta x = v_x t = ${f(M.RANGE, 1)}\ \text{m}`)}</td><td><i>a</i> = −${f(M.G)} m/s², Δ<i>y</i> = 0</td></tr>
        <tr><td><i>t</i> = ${f(M.T)} s</td><td><i>t</i> = ${f(M.T)} s</td></tr>
      </table>
      <p>शीर्ष पर केवल ऊर्ध्वाधर भाग <i>v</i><sub>y</sub> शून्य होता है। गेंद फिर भी ${f(M.VX)} m/s से पार्श्व में चलती रहती है।</p>`,
    cam: { target: [4.6, 2.7, 0.6], az: -16, el: 13, dist: 33 }, lit: 'projV', look: { proj: 1, comp: 1 },
    fig: "हर क्षण समान ऊँचाई",
  },
  {
    kicker: '1.7', title: "निर्देश तंत्र", sub: "वेग इस पर निर्भर है कि देखने वाला कौन है",
    body: `
      <p class="lede">हर वेग किसी चीज़ के सापेक्ष मापा जाता है। बारिश सड़क के सापेक्ष ${f(M.RAIN.vr, 1)} m/s से सीधी नीचे गिरती है; ${f(M.RAIN.vc, 1)} m/s से चलती कार से वह ${f(M.vlen(M.V_RC))} m/s से तिरछी दिखती है।</p>
      <p><i>v</i><sub>AB</sub> को "A का B के सापेक्ष वेग" लिखिए (R बारिश, C कार, G ज़मीन)। वेग इस तरह जुड़ते हैं, भीतरी अक्षर मेल खाते हुए:</p>
      <div class="eq">${tex(String.raw`v_\text{AC} = v_\text{AB} + v_\text{BC}`)}</div>
      <p>तो <i>v</i><sub>RC</sub> = <i>v</i><sub>RG</sub> + <i>v</i><sub>GC</sub>, सिरे से पूँछ जोड़कर। अक्षर बदलने पर तीर उलट जाता है: कार से सड़क पीछे की ओर जाती दिखती है, <i>v</i><sub>GC</sub> = −<i>v</i><sub>CG</sub>। दोनों भाग समकोण पर हैं, इसलिए ${tex.inline(String.raw`|v_\text{RC}| = \sqrt{${f(M.RAIN.vc, 1)}^2 + ${f(M.RAIN.vr, 1)}^2} = ${f(M.vlen(M.V_RC))}\ \text{m/s}`)}, ${tex.inline(String.raw`\tan\theta = \frac{${f(M.RAIN.vc, 1)}}{${f(M.RAIN.vr, 1)}}`)} पर, ऊर्ध्वाधर से θ = ${f(M.RAIN_ANGLE, 1)}°। कार जितनी तेज़, तिरछापन उतना अधिक:</p>
      <div class="charts">${kchart(KR.rain, { xlabel: "कार की चाल (m/s)", ylabel: "ऊर्ध्वाधर से झुकाव θ (°)", label: "कार से दिखता बारिश का तिरछापन, कार की चाल के साथ",
        series: [{ pts: samples(60, 0, 30, M.rainAngleAt) }], marks: [[M.RAIN.vc, M.RAIN_ANGLE, `${f(M.RAIN_ANGLE, 1)}°`, 8, 16]] })}</div>
      <p class="hintline">1:1 पैमाने पर बना। तीर ${(RAIN_V * 100).toFixed(0)} cm प्रति m/s। ¼ चाल। कोण देखने के लिए त्रिभुज पर क्लिक कीजिए।</p>`,
    cam: { target: [ST.rain + 11, 2.3, 0], az: -8, el: 10, dist: 60 }, lit: 'rainSum', look: {}, scene: 'rain',
    fig: "वही वर्षा, दो निर्देश तंत्र",
  },
  {
    kicker: '1.8', title: "नदी पार करना", sub: "दो वेग, शीर्ष से पुच्छ विधि द्वारा जोड़े गए",
    body: `
      <p class="lede">किनारे के सापेक्ष नाव का वेग = पानी के सापेक्ष उसका वेग + किनारे के सापेक्ष पानी का वेग:</p>
      <div class="eq">${tex(String.raw`v_\text{BS} = v_\text{BW} + v_\text{WS}`)}</div>
      <p>दोनों नावें ${f(M.RIVER.vb, 1)} m/s की चाल से चलती हैं, पानी ${f(M.RIVER.vw, 1)} m/s से बह रहा है, और पाट ${M.RIVER.w} m चौड़ा है।</p>
      <table class="data">
        <tr><th>m/s, s, m</th><th>सीधे आर-पार साधी गई</th><th>${deg(M.AIM_UP)}° धारा के ऊपर की ओर साधी गई</th></tr>
        <tr><td>चाल</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 + ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(0)))}`)}</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 - ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(M.AIM_UP)))}`)}</td></tr>
        <tr><td>समय</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.RIVER.vb, 1)} = ${f(M.crossTime(0), 1)}\ \text{s}`)}</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.vBS(M.AIM_UP)[1], 1)} = ${f(M.crossTime(M.AIM_UP), 1)}\ \text{s}`)}</td></tr>
        <tr><td>बहाव</td><td>${tex.inline(String.raw`${f(M.RIVER.vw, 1)} \times ${f(M.crossTime(0), 1)} = ${f(M.drift(0), 1)}\ \text{m}`)}</td><td>0 m</td></tr>
      </table>
      <p>नाव को पार केवल आर-पार वाला भाग ले जाता है, इसलिए सीधे आर-पार साधना सबसे तेज़ है; धारा बस उसे नीचे की ओर बहा ले जाती है। ठीक सामने उतरने के लिए तब तक ऊपर की ओर मुड़िए जब तक ${tex.inline(String.raw`\sin\theta = \frac{${f(M.RIVER.vw, 1)}}{${f(M.RIVER.vb, 1)}}`)}।</p>
      <div class="charts">${kchart(KR.map, { xlabel: "धारा की दिशा में (m)", ylabel: "आर-पार (m)", label: "दोनों नावों के पथ, ऊपर से देखने पर",
        live: CUR('boatA') + CUR('boatB'), series: [{ pts: [[0, 0], [M.drift(0), M.RIVER.w]], tag: [8.6, 12.5, "सीधे आर-पार"] }, { pts: [[0, 0], [0, M.RIVER.w]], tag: [0.3, 3, 'upstream'] }] })}</div>
      <p class="hintline">1 m = ${(RIV.s * 100).toFixed(0)} cm पर बना। तीर ${(RIV.v * 100).toFixed(0)} cm प्रति m/s। ${M.RIVER.rate}× चाल पर दिखाया गया।</p>`,
    cam: { target: [ST.river - 1.7, 0, 0.3], az: -4, el: 44, dist: 40 }, lit: 'boatA', look: {}, scene: 'river',
    fig: "मुख एक ओर, बहाव दूसरी ओर",
  },
  {
    kicker: "1.9 · AP Physics C", title: "कलन आधारित शुद्धगतिकी", sub: "जब त्वरण बदलता है",
    body: `
      <p class="lede">1.5 के समीकरणों के लिए <i>a</i> नियत होना चाहिए। इस कार का <i>a</i> = ${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i> m/s² है, जो <i>t</i><sub>1</sub> = ${f(M.T1)} s पर शून्य हो जाता है, इसलिए समाकलन कीजिए। यह रेखा पर विरामावस्था से शुरू होती है: <i>v</i><sub>0</sub> = 0, <i>x</i><sub>0</sub> = 0।</p>
      <div class="eq">${tex(String.raw`v = v_0 + \int a\,dt = ${f(M.PULL.a0, 1)}t - ${f(M.PULL.k / 2)}t^2 \quad\rightarrow\quad ${f(M.V1, 1)}\ \text{m/s}`)}</div>
      <div class="eq">${tex(String.raw`x = x_0 + \int v\,dt = ${f(M.PULL.a0 / 2, 1)}t^2 - ${f(M.PULL.k / 6)}t^3 \quad\rightarrow\quad ${f(M.X1, 1)}\ \text{m}`)}</div>
      <div class="charts">
        ${kchart(KR.pa, { xlabel: "t (s)", ylabel: "a (m/s²) · क्षेत्रफल = Δv", label: "त्वरण बनाम समय, क्षेत्रफल छायांकित", live: AREA('pa') + CUR('pa'), series: [{ pts: samples(100, 0, 5, M.pa) }] })}
        ${kchart(KR.pv, { xlabel: "t (s)", ylabel: "v (m/s) · क्षेत्रफल = Δx, ढाल = a", label: "वेग बनाम समय, क्षेत्रफल छायांकित", live: AREA('pv') + TAN('pv') + CUR('pv'), series: [{ pts: samples(100, 0, 5, M.pv) }] })}
        ${kchart(KR.px, { xlabel: "t (s)", ylabel: "x (m) · ढाल = v", label: "स्थिति बनाम समय, स्पर्श रेखा सहित", live: TAN('px') + CUR('px'), series: [{ pts: samples(100, 0, 5, M.px) }] })}
      </div>
      <p class="hintline">छायांकित = समाकल, लाल = अवकलज। 1 m को ${(PULLS.s * 100).toFixed(0)} cm से दर्शाया गया है।</p>`,
    cam: { target: [ST.pull + 4.4, 0.3, 0], az: -8, el: 24, dist: 22 }, lit: 'pull', look: {}, scene: 'pull',
    fig: "a = " + M.PULL.a0.toFixed(1) + ' − ' + M.PULL.k.toFixed(1) + 't',
  },
  {
    kicker: "1.10 · AP Physics C", title: "x(t) से गति", sub: "अवकलन से नीचे, समाकलन से ऊपर",
    body: `
      <p class="lede"><i>x</i>(<i>t</i>) दिया हो तो अवकलन कीजिए। <i>x</i> = <i>t</i>³ − 3<i>t</i> के लिए:</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 3 \qquad a = 6t`)}</div>
      <p>यह बाईं ओर ${f(-M.cv(0))} m/s से शुरू होता है और <i>t</i> = ${f(M.T_TURN)} s, <i>x</i> = ${f(M.cx(M.T_TURN))} m पर मुड़ता है। 2 s में: विस्थापन ${f(M.cx(2))} m, दूरी ${f(M.cdist(2))} m।</p>
      <p><b>उलटी दिशा में लौटने</b> के लिए प्रारंभिक प्रतिबंध चाहिए: <i>a</i> = 6<i>t</i> से <i>v</i> = 3<i>t</i>² + <i>C</i><sub>1</sub> और <i>x</i> = <i>t</i>³ + <i>C</i><sub>1</sub><i>t</i> + <i>C</i><sub>2</sub>; <i>v</i>(0) = −3 और <i>x</i>(0) = 0 से <i>C</i><sub>1</sub> = −3, <i>C</i><sub>2</sub> = 0 मिलता है।</p>
      <div class="charts">
        ${kchart(KR.cx, { xlabel: "t (s)", ylabel: "x (m) · ढाल = v", label: "स्थिति बनाम समय", live: TAN('cx') + CUR('cx'), series: [{ pts: samples(100, 0, 2, M.cx) }] })}
        ${kchart(KR.cv, { xlabel: "t (s)", ylabel: "v (m/s) · क्षेत्रफल = Δx", label: "समय के साथ वेग, चिह्न सहित क्षेत्रफल छायांकित", live: AREA('cv') + CUR('cv'), series: [{ pts: samples(100, 0, 2, M.cv) }] })}
        ${kchart(KR.ca, { xlabel: "t (s)", ylabel: "a (m/s²) · क्षेत्रफल = Δv", label: "त्वरण बनाम समय, क्षेत्रफल छायांकित", live: AREA('ca') + CUR('ca'), series: [{ pts: samples(100, 0, 2, M.ca) }] })}
      </div>
      <p class="hintline">हर 0.2 s पर; वापसी की यात्रा आगे दिखाई गई है।</p>`,
    cam: { target: [ST.cube + 0.25, 0.25, 0], az: -6, el: 28, dist: 19.5 }, lit: 'bead', look: {}, scene: 'cube',
    fig: "x = t³ − 3t",
  },
];

// ---------- click a concept: what it breaks into ----------
const sign = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '';
export const PLATES = {
  ball: { text: `मुक्त पतन में एक गेंद। प्रक्षेपण के बाद इसे कोई ऊपर नहीं धकेलता; यह इसलिए ऊपर उठती है कि यह अब भी ऊपर की ओर गतिमान है, और गुरुत्व हर सेकंड इस वेग को ${M.G.toFixed(2)} m/s बदल देता है।`,
    facts: t => [['time', `${t.toFixed(2)} s`], ["स्थिति y", `${M.y(t).toFixed(2)} m`], ["वेग v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["त्वरण a", `−${M.G.toFixed(2)} m/s²`]] },
  staff: { text: `ऊर्ध्वाधर रेखा स्थिति अक्ष है। इसका शून्य प्रक्षेपण बिंदु है। छोटा चिह्न गेंद की ऊँचाई पर चलता है; काला तीर शून्य से विस्थापन है, और गेंद के गिरने पर यह शून्य हो जाता है, जबकि गेंद ${(2 * M.H).toFixed(2)} m चल चुकी होती है।`,
    facts: t => [["स्थिति y", `${M.y(t).toFixed(2)} m`], ['displacement', `${sign(M.y(t))}${Math.abs(M.y(t)).toFixed(2)} m`], ["अब तक तय दूरी", `${M.distance(t).toFixed(2)} m`]] },
  vArrow: { text: `तीर की लंबाई चाल है और उसकी दिशा वेग का चिह्न है। यह निश्चित पैमाने पर बना है, इसलिए दोगुनी चाल पर लंबाई दोगुनी होती है।`,
    facts: t => [['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['speed', `${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['direction', M.vy(t) > 1e-9 ? 'up' : M.vy(t) < -1e-9 ? 'down' : "एक क्षण के लिए शून्य"]] },
  aArrow: { text: `त्वरण हर क्षण समान है, इसलिए यह तीर कभी नहीं बदलता। गेंद तेज़ होगी या धीमी, यह इस पर निर्भर है कि वेग का चिह्न इसके चिह्न से कैसे मेल खाता है।`,
    facts: t => [['acceleration', `−${M.G.toFixed(2)} m/s²`], ['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["अतः गेंद", M.vy(t) > 1e-9 ? "मंद हो रही है" : M.vy(t) < -1e-9 ? "तेज़ हो रही है" : "शीर्ष पर"]] },
  boardX: { text: `लाल रेखा इस क्षण की स्पर्श रेखा है। इसकी ढाल (शीर्ष बटा आधार) वेग है: प्रक्षेपण पर तीखी, शीर्ष पर समतल, और गिरते समय दूसरी ओर तीखी।`,
    facts: t => [["ढाल = v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  boardV: { text: `सरल रेखा, इसलिए ढाल (त्वरण) नियत है। रेखा और शून्य के बीच का छायांकित क्षेत्रफल अब तक का विस्थापन है। शून्य से नीचे का क्षेत्रफल ऋणात्मक गिना जाता है, इसलिए गिरने तक दोनों भाग कट जाते हैं।`,
    facts: t => [["ढाल = a", `−${M.G.toFixed(2)} m/s²`], ["क्षेत्रफल = Δy", `${sign(M.areaUnderV(t))}${Math.abs(M.areaUnderV(t)).toFixed(2)} m`]] },
  boardA: { text: `समतल रेखा: नियत त्वरण। छायांकित क्षेत्रफल अब तक का वेग में परिवर्तन है, a·t।`,
    facts: t => [["क्षेत्रफल = Δv", `${t > 0 ? '−' : ''}${(M.G * t).toFixed(2)} m/s`], ["v = v₀ + Δv", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  proj: { text: `एक साथ दो स्वतंत्र गतियाँ: पार्श्व में एकसमान, और ऊपर-नीचे मुक्त पतन। हर एक अपने समीकरणों वाली एकविमीय समस्या है। वे केवल समय साझा करती हैं।`,
    facts: t => [['x', `${M.x(t).toFixed(2)} m`], ['y', `${M.y(t).toFixed(2)} m`], ['time', `${t.toFixed(2)} s`]] },
  projV: { text: `वेग का तीर एक क्षैतिज भाग में बँटता है जो कभी नहीं बदलता, और एक ऊर्ध्वाधर भाग में जो ठीक पहली गेंद के वेग जैसा व्यवहार करता है। इन्हें सिरे से पूँछ जोड़िए तो मूल तीर वापस मिल जाता है।`,
    facts: t => [['vₓ', `${M.VX.toFixed(2)} m/s`], ['v_y', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["चाल √(vₓ² + v_y²)", `${Math.hypot(M.VX, M.vy(t)).toFixed(2)} m/s`]] },
  shadow: { text: `ठीक ऊपर से आती रोशनी गति को फ़र्श पर समतल कर देती है। जो बचता है वह क्षैतिज गति है: बराबर समय में बराबर पद, क्योंकि पार्श्व में कुछ कार्य नहीं करता।`,
    facts: t => [["अब तक Δx", `${M.x(t).toFixed(2)} m`], ["प्रत्येक चरण " + M.STROBE.toFixed(1) + ' s', `${(M.VX * M.STROBE).toFixed(2)} m`]] },
  rainRoad: { text: `सड़क से देखें तो हर बूँद ${M.RAIN.vr.toFixed(1)} m/s से सीधी नीचे गिरती है और कार ${M.RAIN.vc.toFixed(1)} m/s से उसके नीचे से निकलती है। यहाँ कुछ भी तिरछा नहीं है।`,
    facts: () => [["कार, v_CG", `${M.RAIN.vc.toFixed(2)} m/s आगे`], ["वर्षा, v_RG", `${M.RAIN.vr.toFixed(2)} m/s नीचे`], ["एक बूँद का पथ", 'vertical']] },
  rainCar: { text: `कार से देखें तो कार विराम में है। सड़क ${M.RAIN.vc.toFixed(1)} m/s से पीछे की ओर बहती है, और हर बूँद अपनी नीचे की गति बनाए रखते हुए सड़क के साथ पीछे भी चलती है, इसलिए उसकी लकीर तिरछी दिखती है।`,
    facts: () => [["वर्षा, v_RC", `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["ऊर्ध्वाधर से झुकाव", `${M.RAIN_ANGLE.toFixed(1)}°`], ["सड़क, v_GC", `${M.RAIN.vc.toFixed(2)} m/s पीछे`], ['car', "0 m/s"]] },
  rainSum: { text: `सिरे से पूँछ: पहले ज़मीन के सापेक्ष बारिश का वेग लीजिए, फिर कार के सापेक्ष ज़मीन का वेग जोड़िए। पहली पूँछ से अंतिम सिरे तक का तीर कार से देखी गई बारिश है।`,
    facts: () => [["आगे वाला घटक", `${M.V_RC[0].toFixed(2).replace('-', '−')} m/s`], ["ऊपर वाला घटक", `${M.V_RC[1].toFixed(2).replace('-', '−')} m/s`], ['|v_RC|', `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["tan θ = 10.0 / 7.0", `θ = ${M.RAIN_ANGLE.toFixed(1)}°`]] },
  river: { text: `पानी किनारे के सापेक्ष ${M.RIVER.vw.toFixed(1)} m/s से चलता है। तैरती हर चीज़, जैसे ये पत्ते या नाव, पानी में अपनी गति के ऊपर उसी चाल से बहा ली जाती है।`,
    facts: (t, s) => [["धारा, v_WS", `${M.RIVER.vw.toFixed(2)} m/s धारा की दिशा में`], ['width', `${M.RIVER.w} m`], ['time', `${s.river.t.toFixed(1)} s`]] },
  boatA: { text: `सीधे आर-पार साधने पर यह w/v_b = ${M.crossTime(0).toFixed(1)} s में दूसरे किनारे पहुँचती है, जो सबसे कम संभव समय है, पर धारा इसे ${M.drift(0).toFixed(1)} m नीचे बहा ले जाती है। नाव एक ओर साधी जाती है और चलती दूसरी ओर है।`,
    facts: (t, s) => boatFacts(0, s.river.t) },
  boatB: { text: `${deg(M.AIM_UP)}° धारा के ऊपर की ओर मोड़ने पर इसका ऊपर की ओर वाला भाग (${M.RIVER.vb.toFixed(1)} sin θ = ${M.RIVER.vw.toFixed(1)} m/s) धारा को काट देता है। यह सीधे सामने उतरती है, पर पार जाने के लिए केवल ${M.vBS(M.AIM_UP)[1].toFixed(1)} m/s बचता है, इसलिए ${M.crossTime(M.AIM_UP).toFixed(1)} s लगते हैं।`,
    facts: (t, s) => boatFacts(M.AIM_UP, s.river.t) },
  pull: { text: `इसका त्वरण नियत नहीं है, इसलिए 1.5 के शुद्धगतिकी समीकरण लागू नहीं होते। इसका वेग अब तक a–t के नीचे का क्षेत्रफल है, और इसकी स्थिति v–t के नीचे का क्षेत्रफल। रेखाचित्रों के बीच की दूरियाँ बढ़ती रहती हैं, पर हर बार कम बढ़ती हैं, और a = 0 होने पर बराबर हो जाती हैं।`,
    facts: (t, s) => { const u = s.pull.t; return [['time', `${u.toFixed(2)} s`], ["x = ∫v dt", `${M.px(u).toFixed(2)} m`], ["v = ∫a dt", `${M.pv(u).toFixed(2)} m/s`], ['a', `${M.pa(u).toFixed(2)} m/s²`]]; } },
  pullA: { text: `a = ${M.PULL.a0.toFixed(1)} − ${M.PULL.k.toFixed(1)}t: v–t ग्राफ़ की ढाल, जो t₁ = ${M.T1.toFixed(2)} s पर लगातार घटकर शून्य हो जाती है। इसकी परिवर्तन दर, da/dt = −${M.PULL.k.toFixed(1)} m/s³, झटका (जर्क) कहलाती है।`,
    facts: (t, s) => { const u = s.pull.t; return [["a = dv/dt", `${M.pa(u).toFixed(2)} m/s²`], ['da/dt', u < M.T1 ? `−${M.PULL.k.toFixed(2)} m/s³` : '0'], ["अब तक का क्षेत्रफल = v", `${M.pv(u).toFixed(2)} m/s`]]; } },
  bead: { text: `x = t³ − 3t। वेग के लिए एक बार अवकलन कीजिए, त्वरण के लिए दो बार। मोड़ पर v = 0 है पर a = ${M.ca(M.T_TURN).toFixed(1)} m/s²: शून्य वेग का अर्थ शून्य त्वरण नहीं है।`,
    facts: (t, s) => { const u = s.cube.t, v = M.cv(u), a = M.ca(u); return [['time', `${u.toFixed(2)} s`], ['x', `${f(M.cx(u))} m`], ["v = 3t² − 3", `${f(v)} m/s`], ["a = 6t", `${f(a)} m/s²`], ["अतः यह", Math.abs(v) < 0.02 ? "पलट रहा है" : v * a > 0 ? "तेज़ हो रही है" : a === 0 ? "a = 0, एक क्षण के लिए" : "मंद हो रही है"]]; } },
  cubeLine: { text: `काला तीर आरंभ से विस्थापन है। कण 2 m बाएँ जाता है और फिर 4 m दाएँ: 2 s पर विस्थापन +2 m है, पर तय की गई दूरी 6 m है।`,
    facts: (t, s) => { const u = s.cube.t; return [["स्थिति x", `${f(M.cx(u))} m`], ['displacement', `${f(M.cx(u))} m`], ["अब तक तय दूरी", `${M.cdist(u).toFixed(2)} m`]]; } },
};
function boatFacts(phi, t) {
  const tt = Math.min(t, M.crossTime(phi)), [dx, dy] = M.boatPos(phi, t);
  return [['time', `${tt.toFixed(1)} s`], ['across', `${dy.toFixed(1)} में से ${M.RIVER.w} m`], ['downstream', `${Math.abs(dx) < 0.05 ? '0.0' : dx.toFixed(1)} m`], ["चाल |v_BS|", `${M.vlen(M.vBS(phi)).toFixed(2)} m/s`], ['lands', `${M.crossTime(phi).toFixed(1)} s, ${Math.abs(M.drift(phi)) < 0.05 ? '0.0' : M.drift(phi).toFixed(1)} m नीचे`]];
}

