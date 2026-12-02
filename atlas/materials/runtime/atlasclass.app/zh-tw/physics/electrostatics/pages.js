// Chapter 9, page by page (after the AP Physics C: E&M organizer, Unit 1). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, S, E_SCALE, F_SCALE, PL } from './world.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} × 10<sup>${p < 0 ? '−' + -p : p}</sup>`; };
const sciT = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} \\times 10^{${p < 0 ? '−' + -p : p}}`; };   // sci() as LaTeX
const cm = x => (x * 100).toFixed(0);
const kNC = x => (x / 1000).toFixed(2);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 150, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
const curve = (x0, x1, fn, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });
const clip = (y, y1) => Math.min(y, y1);
// chart ranges shared with main.js (live cursors)
export const RANGE = {
  induce: { x0: 0, x1: Math.ceil(M.INDUCE.run), y0: -1, y1: 4 },
  coulomb: { x0: 15, x1: 50, y0: 0, y1: 4 },
  line: { x0: 10, x1: 40, y0: -0.4, y1: 0.3 },
  field: { x0: 5, x1: 35, y0: 0, y1: 4 },
  dipole: { x0: 10, x1: 50, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 40, y0: 0, y1: 4 },
  ring: { x0: 0, x1: 60, y0: 0, y1: 1.5 },
  plates: { x0: 0, x1: 12, y0: 0, y1: 14 },
};
const at = (k, x = 0, y = 0.4) => [STATIONS[k] + x, y, 0];
const R = RANGE;

const pairF = r => M.coulomb(M.PAIR.q1, M.PAIR.q2, r);
const inducedSeries = () => curve(0, M.INDUCE.run, t => M.induce(t).Qnet / M.nC, 200);

export const PAGES = [
  {
    kicker: "第 9 章", title: "電荷", sub: "以電子數計量",
    body: `
      <p class="lede">原子由帶電的部分組成:原子核中的<b>質子</b>(+)、環繞在外的<b>電子</b>(−),以及不帶電的中子。同性電荷相斥,異性電荷相吸。</p>
      <table class="data">
        <tr><th>粒子</th><th>電荷</th><th>質量</th></tr>
        <tr><td>質子</td><td>+<i>e</i></td><td>${sci(M.MP)} kg</td></tr>
        <tr><td>電子</td><td>−<i>e</i></td><td>${sci(M.ME)} kg</td></tr>
        <tr><td>中子</td><td>0</td><td>≈ <i>m</i><sub>p</sub></td></tr>
      </table>
      <div class="eq">${tex(String.raw`1\ e = ${sciT(M.QE)}\ \text{C}`)}</div>
      <p>數目相等:<b>電中性</b>。電子多了:<b>帶負電</b>。電子少了:<b>帶正電</b>。固體帶電時只有電子會移動,而且每個電荷都是 <i>e</i> 的整數倍。</p>
      <p><b>電荷守恆:</b>電荷不會被創造或消滅,只會被轉移。用毛皮摩擦一根棒子,一個得到 +<i>q</i>,另一個得到 −<i>q</i>。</p>
      <p class="hintline">點擊原子,找出多出的電子與缺少的電子。</p>`,
    cam: { target: at('charge', 0, 0.3), az: -14, el: 10, dist: 25 }, lit: 'atoms', scene: 'atoms', look: {},
    fig: "電中性、帶負電、帶正電",
  },
  {
    kicker: '9.1', title: "物體的起電", sub: "四種移動電子的方式",
    body: `
      <p class="lede">帶電過程不會產生電荷,只是讓電子移到物體上、離開物體,或在物體上移動。</p>
      <table class="data">
        <tr><td><b>摩擦</b></td><td>用毛皮摩擦 PVC:電子轉移過去</td></tr>
        <tr><td><b>傳導</b></td><td>接觸:在金屬上會散開,在絕緣體上則停留原處</td></tr>
        <tr><td><b>感應</b></td><td>不接觸:推開金屬中的電子,再接地</td></tr>
        <tr><td><b>極化</b></td><td>絕緣體的分子被拉長成偶極</td></tr>
      </table>
      <p>${f(M.ROD.Q / M.nC, 0)} nC 的棒子靠近到 ${cm(M.ROD.near)} cm 以內。球上的自由電子擠到遠側;接地讓它們得以逸出。球最後帶有 <b>+${f(M.QG / M.nC)} nC</b>,與棒子的電性相反。</p>
      <div class="charts">${chart({ ...R.induce, xlabel: "時間 (s)", ylabel: "球的淨電荷 (nC)", cursor: 'induce', label: "感應過程中球上的淨電荷",
        series: [{ pts: inducedSeries() }] })}</div>
      <p class="hintline">珠子的大小代表表面電荷 σ。點擊球或氣球。</p>`,
    cam: { target: at('charging', -0.3, 0.4), az: -8, el: 8, dist: 32 }, lit: 'induce', scene: 'induce', look: {},
    fig: "感應與極化",
  },
  {
    kicker: '9.2', title: "庫侖定律", sub: "平方反比",
    body: `
      <p class="lede">兩個點電荷之間的作用力,與電荷乘積成正比,與距離的平方成反比。</p>
      <div class="eq">${tex(String.raw`F = \frac{k|q_1 q_2|}{r^2}`)}</div>
      <p>${tex.inline(String.raw`k = \frac{1}{4\pi\varepsilon_0}`)} = ${sci(M.K)} N·m²/C²。計算時使用大小 |<i>q</i>|;正負號只決定是吸引還是排斥。這兩個力是第三定律的作用力與反作用力對:大小相等,即使其中一個電荷是另一個的兩倍。</p>
      <div class="charts">${chart({ ...R.coulomb, xlabel: "間距 r (cm)", ylabel: "各電荷所受的力 (N)", cursor: 'coulomb', label: "力與距離的關係,隨 r 的平方反比下降",
        series: [{ pts: curve(15, 50, x => clip(pairF(x / 100), 4)) }], marks: [[20, pairF(0.2), `${f(pairF(0.2))} N`], [40, pairF(0.4), `${f(pairF(0.4))} N`, -46, -8]] })}</div>
      <p><b>有多強?</b>讓兩個質量 ${M.PEOPLE.m} kg 的人相距 1 m,各多出 1% 的質子(比電子多):每人帶 ${sci(M.PEOPLE.q)} C,<i>F</i> = ${sci(M.PEOPLE.F)} N,足以讓地球產生 ${f(M.PEOPLE.a, 1)} m/s² 的加速度。</p>
      <p class="hintline">${S}× 實際大小;力的比例為每 N ${cm(F_SCALE.coulomb)} cm。點擊可看同性電荷對。</p>`,
    cam: { target: at('coulomb', 0, 0.1), az: -12, el: 8, dist: 13 }, lit: 'coulomb', scene: 'coulomb', look: {},
    fig: `+${M.PAIR.q1 / M.uC} μC 與 −${-M.PAIR.q2 / M.uC} μC`,
  },
  {
    kicker: '9.3', title: "淨力", sub: "與平衡點",
    body: `
      <p class="lede">有多個電荷時,先求出各電荷對你的電荷的力,再以向量相加:<b>疊加原理</b>。</p>
      <p>一個 +${f(M.LINE.q0 / M.uC, 1)} μC 的測試電荷位於 A(+${M.LINE.qA / M.uC} μC)與 B(+${M.LINE.qB / M.uC} μC)之間,兩者相距 ${cm(M.LINE.D)} cm。兩者都推它。推力平衡的位置滿足</p>
      <div class="eq sm">${tex(String.raw`\frac{kq_A}{x^2} = \frac{kq_B}{(d - x)^2} \quad\Rightarrow\quad x = ${cm(M.LINE.xEq)}\ \text{cm}`)}</div>
      <p>平衡點總是<b>靠近較小的電荷</b>。它不一定在兩者之間:若 B 為負,平衡點會移到 B 之外,位於 ${cm(M.LINE.xEqUnlike)} cm 處。</p>
      <div class="charts">${chart({ ...R.line, xlabel: "位置 x (cm)", ylabel: "q₀ 所受的淨力 (N)", cursor: 'line', label: "測試電荷所受合力與位置的關係,在平衡點處通過零",
        series: [{ pts: curve(10, 40, x => Math.max(Math.min(M.lineForces(x / 100).net[0], 0.3), -0.4)) }], marks: [[M.LINE.xEq * 100, 0, `${cm(M.LINE.xEq)} cm`, 6, -8]] })}</div>
      <p class="hintline">力的比例為每 0.01 N ${f(F_SCALE.line, 0)} cm。點擊可把測試電荷放到平衡點。</p>`,
    cam: { target: at('line', 0, 0.3), az: -10, el: 8, dist: 15.5 }, lit: 'line', scene: 'line', look: {},
    fig: "A 與 B 之間的試探電荷",
  },
  {
    kicker: '9.4', title: "電場", sub: "單位電荷所受的力",
    body: `
      <p class="lede">電荷會改變它周圍的空間。把一個帶正電的小<b>測試電荷</b> <i>q</i><sub>0</sub> 放在任何位置都會受力;電場就是每庫侖所受的力。</p>
      <div class="eq">${tex(String.raw`\vec{E} = \frac{\vec{F}}{q_0} = \frac{kQ}{r^2}\,\hat{r}`)}</div>
      <p><b>r̂</b> 指向遠離 <i>Q</i> 的方向。+<i>Q</i> 的電場向外,−<i>Q</i> 的電場向內。單位為 N/C。</p>
      <table class="data">
        <tr><td><b>電場線</b></td><td>表示方向,線越密則場越強;從 + 出發,終止於 −</td></tr>
        <tr><td><b>電場向量</b></td><td>也表示大小:在 10、20、30 cm 處分別為 ${f(M.pointMag(M.POINT.Q, 0.1), 0)}、${f(M.pointMag(M.POINT.Q, 0.2), 0)}、${f(M.pointMag(M.POINT.Q, 0.3), 0)} N/C</td></tr>
      </table>
      <div class="charts">${chart({ ...R.field, xlabel: "距離 r (cm)", ylabel: "E (kN/C)", cursor: 'field', label: "電場強度與距離的關係,隨 r 的平方反比下降",
        series: [{ cls: 'curve total', pts: curve(5, 35, x => clip(M.pointMag(M.POINT.Q, x / 100) / 1000, 4)) }] })}</div>
      <p class="hintline">每個電荷單獨繪出,${S}× 實際大小;E 的比例為每 100 N/C ${cm(E_SCALE.field * 100)} cm。+${f(M.POINT.q0 / M.nC, 1)} nC 測試電荷所受的力畫得與 E 一樣長。點擊可看 r̂。</p>`,
    cam: { target: at('field', 0, 0.4), az: -8, el: 8, dist: 35 }, lit: 'point', scene: 'point', look: {},
    fig: `+${M.POINT.Q / M.nC} nC 與 −${M.POINT.Q / M.nC} nC`,
  },
  {
    kicker: '9.5', title: "電偶極", sub: "電場以向量相加",
    body: `
      <p class="lede">兩個相反的電荷 ±<i>q</i>,相距 2<i>a</i>。P 點的 <b>E</b> 是兩個電荷各自電場的向量和。</p>
      <p><b>在軸線上</b>,兩個電場都沿著這條線,較近的電荷占優勢:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{kq}{(x-a)^2} - \frac{kq}{(x+a)^2} = \frac{4kqax}{(x^2-a^2)^2}`)}</div>
      <p><b>在中垂線上</b>,<i>y</i> 分量相消,<i>x</i> 分量相加:</p>
      <div class="eq sm">${tex(String.raw`E = 2 \cdot \frac{kq}{a^2+y^2} \cdot \cos\theta = \frac{2kqa}{(a^2+y^2)^{3/2}}`)}</div>
      <p>在遠處,它們變成 ${tex.inline(String.raw`4kqa/x^3`)} 與 ${tex.inline(String.raw`2kqa/y^3`)}:兩個電場幾乎相消,所以 E 隨 <b>${tex.inline(String.raw`1/r^3`)}</b> 下降。</p>
      <div class="charts">${chart({ ...R.dipole, xlabel: "距中心的距離 (cm)", ylabel: "E (kN/C)", cursor: 'dipole', label: "偶極在軸線上與中垂線上的電場與距離的關係,以及它們的遠場近似",
        series: [{ cls: 'curve total', pts: curve(20, 50, x => clip(M.dipoleAxis(x / 100) / 1000, 2)), tag: [27, 1.0, 'axis'] }, { cls: 'curve trend', pts: curve(20, 50, x => clip(4 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) },
          { cls: 'curve total', pts: curve(10, 50, x => clip(M.dipoleBisector(x / 100) / 1000, 2)), tag: [15.5, 0.75, 'bisector'] }, { cls: 'curve trend', pts: curve(14, 50, x => clip(2 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) }] })}</div>
      <p class="hintline">虛線:1/r³。${S}× 實際大小;E 的比例為每 100 N/C ${cm(E_SCALE.dipole * 100)} cm。點擊可把 E 分成 E₊ 與 E₋。</p>`,
    cam: { target: at('dipole', -0.6, 0.2), az: -10, el: 8, dist: 19 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: `±${M.DIPOLE.q / M.nC} nC,相距 ${cm(2 * M.DIPOLE.a)} cm`,
  },
  {
    kicker: '9.6', title: "帶電棒", sub: "把各小段加起來",
    body: `
      <p class="lede">把棒切成許多小段 d<i>x</i>,每段帶電 d<i>q</i> = λ d<i>x</i>(${tex.inline(String.raw`\lambda = Q/L`)} = ${f(M.RODE.lambda / M.nC, 0)} nC/m)。每一小段都是點電荷;再積分。</p>
      <p><b>在軸線上</b>,離棒端 <i>a</i> 處:</p>
      <div class="eq sm">${tex(String.raw`E = \int_a^{a+L} \frac{k\lambda\,dx}{x^2} = k\lambda\left[\frac{1}{a} - \frac{1}{a+L}\right] = \frac{kQ}{a(a+L)}`)}</div>
      <p><b>在中垂線上</b>,中點上方 <i>a</i> 處,<i>x</i> 分量相消:</p>
      <div class="eq sm">${tex(String.raw`E = \int \frac{k\lambda a\,dx}{(x^2+a^2)^{3/2}} = \frac{kQ}{a\sqrt{L^2/4 + a^2}}`)}</div>
      <p>在遠處(<i>a</i> ≫ <i>L</i>),兩者都變成 ${tex.inline(String.raw`kQ/a^2`)},如同點電荷。靠近中央時(<i>a</i> ≪ <i>L</i>),則為 ${tex.inline(String.raw`2k\lambda/a`)}。</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "距離 a (cm)", ylabel: "E (kN/C)", cursor: 'rod', label: "棒在軸線上與中垂線上的電場與距離的關係,並與點電荷的電場比較",
        series: [{ cls: 'curve total', pts: curve(2, 40, x => clip(M.rodAxis(x / 100) / 1000, 4)), tag: [3.5, 1.5, 'axis'] }, { cls: 'curve total', pts: curve(3, 40, x => clip(M.rodBisector(x / 100) / 1000, 4)), tag: [13, 2.0, 'bisector'] },
          { cls: 'curve trend', pts: curve(10, 40, x => clip(M.K * M.RODE.Q / (x / 100) ** 2 / 1000, 4)), tag: [24, 0.75, 'kQ/a²'] }] })}</div>
      <p class="hintline">${S}× 實際大小;E 的比例為每 100 N/C ${cm(E_SCALE.rod * 100)} cm。點擊可把棒切成 ${M.RODE.slices} 段。</p>`,
    cam: { target: at('rod', 0, 1.0), az: -10, el: 8, dist: 21 }, lit: 'rod', scene: 'rod', look: {},
    fig: `+${M.RODE.Q / M.nC} nC 分布在 ${cm(M.RODE.L)} cm 長的棒上`,
  },
  {
    kicker: '9.7', title: "帶電圓環", sub: "與圓盤",
    body: `
      <p class="lede">圓環上的每一小段到軸線上 P 點的距離都相同。橫向分量相消;每段只有 ${tex.inline(String.raw`\cos\varphi = z/\sqrt{z^2+R^2}`)} 的部分保留下來。</p>
      <div class="eq sm">${tex(String.raw`E = \int_0^{2\pi} k\lambda R\,d\theta \cdot \frac{z}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}</div>
      <p>在圓心為零,遠處為 ${tex.inline(String.raw`kQ/z^2`)},中間有一個峰值,位於 ${tex.inline(String.raw`z = R/\sqrt{2}`)} = ${f(M.RING_ZMAX * 100, 1)} cm。</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "沿軸線的距離 z (cm)", ylabel: "E (kN/C)", cursor: 'ring', label: "圓環軸線上的電場:圓心為零,接著出現峰值,然後下降",
        series: [{ cls: 'curve total', pts: curve(0, 60, x => M.ringAxis(x / 100) / 1000) }, { cls: 'curve trend', pts: curve(31, 60, x => clip(M.K * M.RING.Q / (x / 100) ** 2 / 1000, 1.5)), tag: [44, 0.55, 'kQ/z²'] }], marks: [[M.RING_ZMAX * 100, M.ringAxis(M.RING_ZMAX) / 1000, 'R/√2', 6, -6]] })}</div>
      <p><b>圓盤</b>是由許多圓環疊成的,d<i>q</i> = σ 2π<i>r</i> d<i>r</i>:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)`)}</div>
      <p>在圓盤中心的正上方,它是 ${tex.inline(String.raw`\sigma/2\varepsilon_0`)},而不是零:圓盤在 P 正下方也有電荷。</p>
      <p class="hintline">${S}× 實際大小;E 的比例為每 100 N/C ${cm(E_SCALE.ring * 100)} cm,d<i>E</i> ×2。點擊可看各小段。</p>`,
    cam: { target: at('ring', -0.4, 0.5), az: -30, el: 12, dist: 20 }, lit: 'ring', scene: 'ring', look: {},
    fig: `+${(M.RING.Q / M.nC).toFixed(0)} nC 在圓環上,R = ${cm(M.RING.R)} cm`,
  },
  {
    kicker: '9.8', title: "均勻電場", sub: "再談拋體運動",
    body: `
      <p class="lede">在兩塊帶相反電荷的大平板之間,電場處處相同,方向從 + 指向 −。放在其中的電荷受到定值的力,運動就像拋出的球。</p>
      <div class="eq">${tex(String.raw`F = qE = ma`)}</div>
      <p>一個電子以 ${sci(M.PLATES.v0, 1)} m/s 進入;<i>E</i> = ${M.PLATES.E} N/C。它所受的力與 <b>E</b> <i>相反</i>,指向 + 板。</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`a = eE/m_e`)}</td><td>${sci(M.PLATES.a)} m/s²,向上</td></tr>
        <tr><td>${tex.inline(String.raw`t = L/v_0`)}</td><td>通過 ${cm(M.PLATES.L)} cm 長的極板需 ${f(M.PLATES.tCross * 1e9, 1)} ns</td></tr>
        <tr><td>${tex.inline(String.raw`y = \tfrac12 at^2`)}</td><td>${f(M.PLATES.yExit * 1000, 2)} mm;離開時與水平夾 ${f(M.PLATES.angle, 1)}°</td></tr>
      </table>
      <p>質子會向另一邊偏轉,偏轉量小 ${f(M.MP / M.ME, 0)}×:${f(M.PLATES.yProton * 1e6, 1)} μm。</p>
      <div class="charts">${chart({ ...R.plates, xlabel: "x (cm)", ylabel: "y (mm)", cursor: 'plates', label: "電子的路徑:在極板之間是拋物線,之後是直線",
        series: [{ pts: curve(0, M.PLATES.run, t => [M.electron(t).x * 100, M.electron(t).y * 1000]).map(p => p[1]) }, { cls: 'curve trend', pts: [[M.PLATES.L * 100, 0], [M.PLATES.L * 100, 14]], tag: [M.PLATES.L * 100 - 3.6, 12, "極板末端"] }] })}</div>
      <p class="hintline">慢動作約 10⁹×;${PL.S}× 實際大小;E 的比例為每 kN/C ${f(PL.E * 100 * 1000, 0)} cm。點擊可看 v<sub>x</sub>、v<sub>y</sub>。</p>`,
    cam: { target: at('plates', -0.1, 0.5), az: -10, el: 5, dist: 17 }, lit: 'plates', scene: 'plates', look: {},
    fig: "帶電極板間的電子",
  },
];

// ---------- click a scene: what it breaks into ----------
const ind = s => s.induce;
export const PLATES = {
  atoms: { text: `三者的原子核相同:6 個質子,+6<i>e</i>。負離子多得到一個電子,在此被拉了出來。正離子少了一個電子;輪廓標示出它空缺的位置。淨電荷永遠是(質子數 − 電子數)× <i>e</i>。(這只是示意圖:真實的原子寬約 10⁻¹⁰ m,原子核小約 100 000 倍,而且電子並不像行星那樣繞行。)`,
    facts: () => M.ATOMS.map(a => [a.name, `${a.p} − ${a.e} = ${a.p - a.e >= 0 ? (a.p - a.e ? '+' : '') : '−'}${Math.abs(a.p - a.e)} e = ${a.p === a.e ? '0' : (a.p > a.e ? '+' : '−') + sci(M.QE)} C`]) },
  induce: { text: `珠子的大小代表球面上的表面電荷密度 σ。棒靠近且沒有接任何東西時,近側的 σ 為 +,遠側為 −,但總和仍為零:電子只是移動了位置。接地讓遠側的電子離開。留下的電荷被棒吸住,棒移開後會均勻散開。`,
    facts: s => { const st = ind(s); return [['stage', st.stage], ["棒端到球心", st.rod ? `${cm(st.dTip)} cm` : 'gone'], ["球的淨電荷", `${f(st.Qnet / M.nC)} nC`], ["接地後", `−Σ q R/d = +${f(M.QG / M.nC)} nC`]]; } },
  balloon: { text: `牆是絕緣體,所以其中的電子無法離開分子。每個分子只是被拉長,− 端朝向 + 氣球。− 端比較近,所以它們的吸引力勝過 + 端的排斥力,氣球因此被拉向牆。這裡的拉伸量隨氣球的電場增大。`,
    facts: s => { const g = s.balloonGap, r = g + M.BALLOON.r; return [["氣球的電荷", `+${M.BALLOON.q / M.nC} nC`], ["與牆的間距", `${f(g * 100, 1)} cm`], ["氣球在牆處的電場", `${kNC(M.K * M.BALLOON.q / (r * r))} kN/C`]]; } },
  coulomb: { text: `下方是相同距離的一對同性電荷:它們互相排斥。在兩對電荷中,+4 μC 的電荷所受的力,大小都與較小的那個電荷相同。乘積 q₁q₂ 決定力的大小,正負號決定是吸引還是排斥。`,
    facts: s => { const r = s.pairR; return [['r', `${f(r * 100, 1)} cm`], ["F = k|q₁q₂|/r²", `${f(pairF(r))} N`], ["2r 處的 F", `${f(pairF(2 * r))} N(¼)`], ["異性電荷對", 'attract'], ["同性電荷對", 'repel']]; } },
  line: { text: `停在 x<sub>eq</sub> 時,兩個推力大小相等、方向相反,紅色的合力消失。向任一邊稍微推動,較近的電荷就會把它推回來:沿這條線,這一點是穩定的。方法:(1)由各力的方向,判斷它可能在哪裡平衡;(2)令兩力相等,解出距離;(3)檢查它是否靠近較小的電荷。`,
    facts: () => { const r = M.lineForces(M.LINE.xEq); return [["x<sub>eq</sub>", `距 A ${cm(M.LINE.xEq)} cm`], ["該處的 F<sub>A</sub>", `${f(r.FA[0], 3)} N →`], ["該處的 F<sub>B</sub>", `${f(-r.FB[0], 3)} N ←`], ['net', `${f(Math.abs(r.net[0]), 3)} N`]]; } },
  point: { text: `測試電荷停在 20 cm 處。r̂(灰色)是單位向量,長度為 1,從電荷出發穿過測試電荷向外。電場是 ${tex.inline(String.raw`kQ/r^2`)} 乘以 r̂。對 −Q,同一公式給出 −r̂,所以正測試電荷所受的力指向內。`,
    facts: () => { const r = 0.2, E = M.pointMag(M.POINT.Q, r); return [['r', `${f(r * 100, 1)} cm`], ["E = kQ/r²", `${f(E, 0)} N/C`], ["F = q₀E", `${sci(M.POINT.q0 * E)} N`], ['r̂', `(cos 22.5°, sin 22.5°) = (${f(Math.cos(M.POINT.ang))}, ${f(Math.sin(M.POINT.ang))})`]]; } },
  dipole: { text: `在每個 P 點,細箭頭是 E₊(來自 +q,指向遠離)與 E₋(指向 −q)。在軸線上,它們方向相反,較近的占優勢。在中垂線上,它們大小相等:灰色的 y 分量相消,x 分量相加。適用於任何電荷組合的方法:(1)求出各電荷在 P 的電場;(2)由對稱性判斷哪些分量相消;(3)用邊長求 sin 與 cos,計算其餘分量;(4)相加。`,
    facts: s => { const x = s.dipoleX, y = s.dipoleY, a = M.DIPOLE.a, k = M.K * M.DIPOLE.q; return [["軸線上:E₊ − E₋", `${f(k / (x - a) ** 2, 0)} − ${f(k / (x + a) ** 2, 0)} = ${f(M.dipoleAxis(x), 0)} N/C`], ["中垂線上:各自", `${f(k / (a * a + y * y), 0)} N/C`], ["中垂線上:2 E cos θ", `${f(M.dipoleBisector(y), 0)} N/C`]]; } },
  rod: { text: `兩個 P 點都靠近了。棒被拆成 ${M.RODE.slices} 段,每段是電荷 Q/${M.RODE.slices} 的點電荷。它們在上方 P 點的 dE 箭頭對稱地散開,所以橫向分量相消。它們的向量和已經很接近積分值;切成更多更細的段,就會變得精確。在中垂線上,積分使用 ${tex.inline(String.raw`\int \frac{x\,dx}{(x^2+a^2)^{3/2}} = -\frac{1}{(x^2+a^2)^{1/2}}`)},在對稱的上下限之間,這使 E<sub>x</sub> = 0,並用 ${tex.inline(String.raw`\int \frac{dx}{(x^2+a^2)^{3/2}} = \frac{x}{a^2(x^2+a^2)^{1/2}}`)} 求 E<sub>y</sub>。`,
    facts: () => { const b = M.RODE.b0, sum = M.sumE(M.rodSlices(M.RODE.slices), [0, b, 0])[1]; return [["a(中垂線)", `${f(b * 100, 1)} cm`], [`${M.RODE.slices} 段之和`, `${f(sum, 0)} N/C`], ['integral', `${f(M.rodBisector(b), 0)} N/C`], ['sideways', "0,互相抵消"]]; } },
  ring: { text: `P 停在峰值處,${tex.inline(String.raw`z = R/\sqrt{2}`)}。${M.RING.beads} 段中的每一段,沿著它到圓環的連線(虛線)給出一個 dE。繞圓環一圈,橫向分量指向各個方向而相消;沿軸線的分量則全部相加。每一段的 <i>r</i> 與 cos φ 都相同,所以對 θ 的積分就是 2π:${tex.inline(String.raw`E = \frac{2\pi k\lambda Rz}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}。對圓盤,則用 ${tex.inline(String.raw`\int \frac{r\,dr}{(z^2+r^2)^{3/2}} = -\frac{1}{(z^2+r^2)^{1/2}}`)} 把這些圓環從 <i>r</i> = 0 積分到 <i>R</i>。`,

    facts: () => { const z = M.RING_ZMAX, dEm = M.K * M.RING.Q / M.RING.beads / (z * z + M.RING.R ** 2); return [['z', `${f(z * 100, 1)} cm`], ["各自的 dE", `${f(dEm, 0)} N/C`], ["cos φ", f(z / Math.hypot(z, M.RING.R), 3)], ["E = Σ dE cos φ", `${f(M.ringAxis(z), 0)} N/C`]]; } },
  plates: { text: `兩個速度分量,以灰色表示。v<sub>x</sub> 始終不變;電子在兩板之間時,v<sub>y</sub> 穩定增加,離開後兩者都保持不變。這就是拋體運動,只是以電場取代重力。頻閃輪廓之間的時間間隔相等。`,
    facts: s => { const e = M.electron(s.plates.t); return [['t', `${f(s.plates.t * 1e9, 2)} ns`], ["v<sub>x</sub>", `${sci(e.vx)} m/s`], ["v<sub>y</sub>", `${sci(Math.max(e.vy, 1))} m/s`], ['y', `${f(e.y * 1000, 2)} mm`]]; } },
};
