// Chapter 14, page by page (after the AP Physics C E&M organizer, Unit 7). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${f(m, n)}×10${String(e).split('').map(c => SUP[c]).join('')}`; };
const uT = x => f(x * 1e6, 1);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x) + 4}" y="${H - P.b - 6}">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  magnet: { x0: -40, x1: 40, y0: 0, y1: 300 },
  rhr: { x0: 0, x1: 180, y0: 0, y1: 2 },
  cyclo: { x0: 0, x1: 2.5, y0: 0, y1: 3 },
  selector: { x0: 0, x1: 2, y0: -2, y1: 2 },
  loop: { x0: 0, x1: 180, y0: -0.08, y1: 0.08 },
  ampere: { x0: 0, x1: 15, y0: 0, y1: 400 },
  ring: { x0: 0, x1: 36, y0: 0, y1: 45 },
  wires: { x0: 0, x1: 40, y0: 0, y1: 2 },
  solenoid: { x0: -40, x1: 40, y0: 0, y1: 300 },
};

// the closed surface round the magnet's N end, summed once
export const MAGFLUX = M.boxFlux(M.magnetB, M.MAG_BOX.c, M.MAG_BOX.h, 60);
const BC = M.magnetB([0, 0, 0])[0], SOLC = M.solB([0, 0, 0])[0];
const slow = c => sci(c, 1);

export const PAGES = [
  {
    kicker: "第 14 章", title: "磁場", sub: "由運動中的電荷產生",
    body: `
      <p class="lede"><b>磁場</b> <b>B</b> 由運動的電荷產生:可以是電流,也可以是磁鐵內部自旋的電子。單位是特斯拉(1 T = 10<sup>4</sup> 高斯)。</p>
      <p>在磁鐵外部,磁力線從 N 極指向 S 極;在內部,則從 S 極回到 N 極,所以每條磁力線都自成封閉曲線。不存在磁單極(把磁鐵切開會得到兩個磁鐵),因此通過任何封閉曲面的磁通量為</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{A} = 0`)}</div>
      <p>這塊 ${f(M.MAG.L * 100, 0)} cm 長的磁鐵,是依安培的想像來畫:側面有一層環繞的電流。每條磁力線都由該電流的畢奧–薩伐爾總和描繪而成。</p>
      <div class="charts">${chart({ ...R.magnet, xlabel: "沿軸線的位置 x(cm)", ylabel: "B(mT)", label: "沿磁鐵軸線的磁場", vlines: [[-10, 'S'], [10, 'N']],
        series: [{ pts: curve(x => M.magnetB([x / 100, 0, 0])[0] * 1000, -40, 40, 120) }] })}</div>
      <p class="hintline">點擊磁鐵,會在 N 極周圍出現一個封閉的方盒。一格為 10 cm。</p>`,
    cam: { target: [STATIONS.magnet, 2.0, 0], az: -18, el: 20, dist: 20 }, lit: 'magnet', scene: 'magnet', look: {},
    fig: "磁力線從 N 極出來,回到 S 極",
  },
  {
    kicker: '14.1', title: "磁力", sub: "F = qv × B",
    body: `
      <p class="lede">磁場只對<b>運動中</b>的電荷施力,而且是側向的:垂直於 <b>v</b> 和 <b>B</b>。</p>
      <div class="eq">${tex(String.raw`\vec{F} = q\,\vec{v}\times\vec{B},\quad F = qvB\sin\theta`)}</div>
      <p><b>右手定則:</b>拇指指向 <b>v</b>,食指指向 <b>B</b>;中指指向正電荷所受的 <b>F</b>,負電荷則相反。沿著 <b>B</b> 運動時,不受力。</p>
      <p><b>F</b> ⊥ <b>v</b> 恆成立,所以 <b>B</b> <b>不做功</b>:它能使電荷轉向,卻不能使它加速。若同時有 <b>E</b>,則 <b>F</b> = <i>q</i><b>E</b> + <i>q</i><b>v</b> × <b>B</b>(勞倫茲力)。</p>
      <div class="charts">${chart({ ...R.rhr, xlabel: "v 與 B 的夾角 θ(°)", ylabel: "F(10⁻¹⁴ N)", cursor: 'rhr', label: "力與角度的關係", series: [{ pts: curve(d => M.RHR.Fmax * Math.sin(d * Math.PI / 180) / 1e-14, 0, 180) }] })}</div>
      <p class="hintline">點選可把 <b>v</b> 分解為沿著與垂直於 <b>B</b> 的分量。<i>v</i> = ${sci(M.RHR.v, 1)} m/s,<i>B</i> = ${f(M.RHR.B)} T;<b>F</b> 在 ${sci(M.RHR.Fmax, 1)} N 時為 1.5 格。</p>`,
    cam: { target: [STATIONS.rhr, 1.9, 0], az: -36, el: 22, dist: 17 }, lit: 'rhr', scene: 'rhr', look: {},
    fig: "質子與電子,速度相同",
  },
  {
    kicker: '14.2', title: "在磁場中做圓周運動", sub: "r = mv/qB",
    body: `
      <p class="lede">在均勻的 <b>B</b> 中,力始終與速度垂直。它是向心力:電荷以等速率做圓周運動。</p>
      <div class="eq">${tex(String.raw`qvB = \frac{mv^2}{r}\quad\Rightarrow\quad r = \frac{mv}{qB},\quad \omega = \frac{qB}{m}`)}</div>
      <p>兩個質子從靜止開始,分別經過 50 V 與 200 V 加速(50 eV 與 200 eV,${tex.inline(String.raw`q\,\Delta V = \tfrac12 mv^2`)})。能量是 4 倍,速率是 2 倍,半徑也是 2 倍:${f(M.CYC.r[0] * 100)} 與 ${f(M.CYC.r[1] * 100)} cm。</p>
      <p>但兩者的 ${tex.inline(String.raw`T = \frac{2\pi m}{qB} = ${f(M.CYC.T * 1e6, 3)}\ \mu\text{s}`)} 相同,所以每繞一圈都會在起點會合。<b>迴旋加速器</b>就利用這點,以 ${f(M.CYC.f / 1e6)} MHz 的頻率在間隙中推動它們。</p>
      <div class="charts">${chart({ ...R.cyclo, xlabel: "v(10⁵ m/s)", ylabel: "r (cm)", label: "半徑與速率的關係", series: [{ pts: curve(v => M.MP * v * 1e5 / (M.QE * M.CYC.B) * 100, 0, 2.5) }],
        marks: M.CYC.v.map((v, i) => [v / 1e5, M.CYC.r[i] * 100, `${M.CYC.dV[i]} V`]) })}</div>
      <p class="hintline">點擊可查看力與半徑。<i>B</i> = ${f(M.CYC.B)} T,向下。一格為 1 cm;時間放慢為 ${slow(M.CYC.show / M.CYC.T)} 倍。</p>`,
    cam: { target: [STATIONS.cyclo, 0.8, 0], az: -14, el: 40, dist: 17 }, lit: 'cyclo', scene: 'cyclo', look: {},
    fig: "速率為 2 倍,半徑為 2 倍,週期相同",
  },
  {
    kicker: '14.3', title: "互相垂直的 E 與 B", sub: "速度選擇器",
    body: `
      <p class="lede">兩板之間的 <b>E</b> 以 <i>qE</i> 將質子推向 − 板。指入紙面的 <b>B</b> 以 <i>qvB</i> 將它推回。兩力在某一個速率下互相抵消:</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad v = \frac{E}{B}`)}</div>
      <p>這裡 <i>E</i> = ${f(M.SEL.E, 0)} V/m,<i>B</i> = ${f(M.SEL.B, 3)} T,所以速率 ${sci(M.SEL.v0, 1)} m/s 的質子會直線通過。較慢時,<i>qE</i> 較大,質子向下偏;較快時,<i>qvB</i> 較大,質子向上偏。</p>
      <p><b>霍爾效應</b>是導線中的同樣平衡:電荷堆積在一側邊緣,直到 <i>qE</i> = <i>qv</i><sub>d</sub><i>B</i>,留下 ${tex.inline(String.raw`\Delta V_H = v_dBd = \frac{IBd}{nqA}`)}。</p>
      <div class="charts">${chart({ ...R.selector, zero: true, xlabel: "v(10⁵ m/s)", ylabel: "qvB − qE,向上(10⁻¹⁶ N)", label: "淨力與速率的關係",
        series: [{ pts: curve(v => M.QE * (v * 1e5 * M.SEL.B - M.SEL.E) / 1e-16, 0, 2) }], marks: M.SEL.k.map((k, i) => [k, M.QE * M.SEL.E * (k - 1) / 1e-16, ['0.8', 'E/B', '1.25'][i], i === 1 ? -26 : 6, i === 1 ? -8 : 14]) })}</div>
      <p class="hintline">點擊可查看每個質子所受的 <i>q</i><b>E</b> 與 <i>q</i><b>v</b> × <b>B</b>。一格為 1 cm。</p>`,
    cam: { target: [STATIONS.selector + 0.4, 2.5, 0], az: -22, el: 13, dist: 31 }, lit: 'selector', scene: 'selector', look: {},
    fig: "只有 v = E/B 的粒子能直線通過",
  },
  {
    kicker: '14.4', title: "電流所受的力", sub: "以及線圈所受的力矩",
    body: `      <p class="lede">電流是許多運動中的電荷。利用 <i>I</i> = <i>nqAv</i><sub>d</sub>,導線中電荷 <i>nqAL</i> 所受的力成為</p>
      <div class="eq">${tex(String.raw`\vec{F} = I\,\vec{L}\times\vec{B}`)}</div>
      <p>在均勻磁場中的線圈上,兩側邊的力相加為零,但兩條垂直邊沿著不同的直線,推向相反方向。它們使線圈扭轉:</p>
      <div class="eq">${tex(String.raw`\vec{\tau} = \vec{\mu}\times\vec{B},\quad \vec{\mu} = I\vec{A}`)}</div>
      <p>如同電荷偶極的 <i>U</i> = −<b>p</b> · <b>E</b>,這裡 <i>U</i> = −<b>μ</b> · <b>B</b>:沿著 <b>B</b> 時最低(穩定),逆著它時最高(不穩定)。此處 μ = ${f(M.LOOP.mu, 2)} A·m²。</p>
      <div class="charts">${chart({ ...R.loop, zero: true, xlabel: "μ 與 B 的夾角 θ(°)", ylabel: "τ(N·m),U(J)", cursor: 'loop', label: "力矩與能量對角度的關係",
        series: [{ pts: curve(d => M.LOOP.tmax * Math.sin(d * Math.PI / 180), 0, 180), tag: [80, M.LOOP.tmax, 'τ'] }, { cls: 'trend', pts: curve(M.loopU, 0, 180), tag: [150, M.loopU(150), 'U'] }] })}</div>
      <p class="hintline">線圈緩慢轉過每一個角度。點擊它,可看各邊所受的力(每 N 4 格)。</p>`,
    cam: { target: [STATIONS.loop, 2.3, 0], az: -32, el: 16, dist: 20 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.a * 100, 0)} × ${f(M.LOOP.b * 100, 0)} cm,${f(M.LOOP.I, 1)} A,B = ${f(M.LOOP.B)} T`,
  },
  {
    kicker: '14.5', title: "安培定律", sub: "長直導線周圍的 B",
    body: `
      <p class="lede">長直導線周圍的磁力線是圓:拇指指向 <i>I</i>,四指彎曲的方向就是 <b>B</b>。</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{s} = \mu_0 I_\text{enc}`)}</div>
      <p>在圓上,<b>B</b> ∥ d<b>s</b>,且 <i>B</i> 為定值:<i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>I</i>,所以 ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)}。在粗導線內部,${tex.inline(String.raw`B = \frac{\mu_0 Ir}{2\pi a^2}`)}。</p>
      <p>通過矩形時,把各細條相加:${tex.inline(String.raw`\int_a^{a+c} \frac{\mu_0 I}{2\pi r}\,b\,dr`)},或</p>
      <div class="eq">${tex(String.raw`\Phi = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{a + c}{a}\right)`)}</div>
      <div class="charts">${chart({ ...R.ampere, xlabel: "r (cm)", ylabel: "B(μT)", cursor: 'ampere', label: "粗導線的磁場與距離的關係", vlines: [[1, 'a']],
        series: [{ pts: curve(r => M.ampereB(r / 100) * 1e6, 0, 15, 150) }] })}</div>
      <p class="hintline">點擊導線可看 d<b>s</b>,點擊矩形可看細條。<b>B</b>:每 100 μT 為 0.8 格。</p>`,
    cam: { target: [STATIONS.ampere + 0.7, 3.3, 0], az: 34, el: 21, dist: 24 }, lit: 'ampere', scene: 'ampere', look: {},
    fig: `長直導線中向上的 ${f(M.AMP.I, 0)} A 電流`,
  },
  {
    kicker: '14.6', title: "必歐—沙伐定律", sub: "把每一小段加起來",
    body: `
      <p class="lede">沒有對稱性時,就把導線上每一小段 d<b>l</b> 產生的磁場加總起來,就像庫侖定律把一小份一小份的電荷加總一樣。<b>r̂</b> 由 d<b>l</b> 指向 P:</p>
      <div class="eq">${tex(String.raw`d\vec{B} = \frac{\mu_0 I}{4\pi}\,\frac{d\vec{l}\times\hat{r}}{r^2}`)}</div>
      <p>在圓形線圈的軸線上,每一段 d<b>l</b> ⊥ <b>r</b>。d<b>B</b> 的側向分量在整個線圈上互相抵消;沿軸線的分量(${tex.inline(String.raw`\cos\theta = \frac{R}{r}`)})則相加:</p>
      <div class="eq">${tex(String.raw`B = \frac{\mu_0 IR^2}{2(R^2 + z^2)^{3/2}}`)}</div>
      <p>在圓心處,${tex.inline(String.raw`\frac{\mu_0 I}{2R} = ${uT(M.RING.Bc)}\ \mu\text{T}`)}。在遠處,${tex.inline(String.raw`\frac{\mu_0 IR^2}{2z^3}`)}:這是偶極的 ${tex.inline(String.raw`\frac{1}{z^3}`)}。</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "沿軸線的位置 z(cm)", ylabel: "B(μT)", cursor: 'ring', label: "沿圓形線圈軸線的磁場",
        series: [{ cls: 'trend', pts: curve(z => M.ringFar(z / 100) * 1e6, 12, 36), tag: [24, 13, 'μ₀IR²/2z³'] }, { pts: curve(z => M.ringAxis(z / 100) * 1e6, 0, 36) }] })}</div>
      <p class="hintline">點擊線圈,可看到 ${M.RING.pieces} 小段 d<b>l</b> 及其 d<b>B</b>(畫成 5 倍長)。<b>B</b>:每 1 格代表 20 μT。</p>`,
    cam: { target: [STATIONS.ring + 1.0, 2.5, 0], az: -38, el: 14, dist: 22 }, lit: 'ring', scene: 'ring', look: {},
    fig: `R = ${f(M.RING.R * 100, 0)} cm,I = ${f(M.RING.I, 0)} A`,
  },
  {
    kicker: '14.7', title: "平行導線", sub: "同向電流相吸",
    body: `
      <p class="lede">每條導線都處在另一條導線的磁場中,所以各受力 <b>F</b> = <i>I</i> <b>L</b> × <b>B</b>。</p>
      <div class="eq">${tex(String.raw`B_1 = \frac{\mu_0 I_1}{2\pi d}\quad\Rightarrow\quad \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}`)}</div>
      <p>每條通 ${f(M.WIRES.I, 0)} A,相距 ${f(M.WIRES.d * 100, 0)} cm,每公尺受力 ${f(M.WIRES.FL * 1000)} mN。電流<b>同向</b>相吸,<b>反向</b>相斥,與電荷的情形相反。</p>
      <p>磁力線也顯示了這點。同向電流在兩線之間互相抵消(正中間 <i>B</i> = 0),外側的磁力線則包住兩條線。反向電流使磁場在兩線之間變密。</p>
      <div class="charts">${chart({ ...R.wires, xlabel: "d(cm)", ylabel: "F/L(mN/m)", label: "單位長度的力與間距的關係",
        series: [{ pts: curve(d => M.MU0 * M.WIRES.I ** 2 / (2 * Math.PI * d / 100) * 1000, 2, 40) }], marks: [[M.WIRES.d * 100, M.WIRES.FL * 1000, `${f(M.WIRES.FL * 1000)} mN/m`]] })}</div>
      <p class="hintline">點擊一對導線,可看每條導線受到另一條的磁場所產生的力。力:每 mN/m 為 2 格。</p>`,
    cam: { target: [(STATIONS.same + STATIONS.opposite) / 2, 2.0, 0], az: -10, el: 30, dist: 34 }, lit: 'same', scene: 'wires', look: {},
    fig: "電流同向,然後反向",
  },
  {
    kicker: '14.8', title: "螺線管", sub: "與環形線圈:均勻的磁場",
    body: `
      <p class="lede">把許多線圈疊在一起:它們的磁場在內部相加,在外部幾乎抵消。這就是<b>螺線管</b>。</p>
      <p>取一個一半在內部的矩形。只有在內部的那一邊有貢獻(兩端 <b>B</b> ⊥ d<b>s</b>,外部 <i>B</i> ≈ 0),所以 <i>BL</i> = μ<sub>0</sub><i>NI</i>。若每公尺有 ${tex.inline(String.raw`n = \frac{N}{L}`)} 匝:</p>
      <div class="eq">${tex(String.raw`B = \mu_0 nI\qquad\text{toroid: } B = \frac{\mu_0 NI}{2\pi r}`)}</div>
      <p>這裡 μ<sub>0</sub><i>nI</i> = ${uT(M.SOL.B)} μT;以必歐–沙伐定律加總得到 ${uT(SOLC)} μT,因為這個線圈只有 ${f(M.SOL.L / M.SOL.R, 1)} 個半徑長。把它彎成環狀就是<b>環形線圈</b>:內部 <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>NI</i>,中央的孔內與外部則為 0。</p>
      <div class="charts">${chart({ ...R.solenoid, xlabel: "沿軸線的位置 x(cm)", ylabel: "B(μT)", label: "沿螺線管軸線的磁場", vlines: [[-20, 'end'], [20, 'end']],
        series: [{ cls: 'trend', pts: [[-20, M.SOL.B * 1e6], [20, M.SOL.B * 1e6]], tag: [-6, M.SOL.B * 1e6 + 6, 'μ₀nI'] }, { pts: curve(x => M.solB([x / 100, 0, 0])[0] * 1e6, -40, 40, 100) }] })}</div>
      <p class="hintline">點擊螺線管可看安培環路矩形,點擊環形線圈可看內部。<b>B</b>:每 1 格代表 100 μT。</p>`,
    cam: { target: [(STATIONS.solenoid + STATIONS.toroid) / 2 - 0.4, 1.8, 0], az: -10, el: 30, dist: 31 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: `${M.SOL.N} 匝與 ${M.TOR.N} 匝,${f(M.SOL.I, 1)} A`,
  },
];

// ---------- click a scene: what it breaks into ----------
const deg = Math.PI / 180;
export const PLATES = {
  magnet: { text: `磁鐵變淡,使內部的磁力線顯現,並在 N 極周圍放一個封閉的方盒。磁力線從方盒的外側面穿出,同樣數量的磁力線又從切過磁鐵的那一面穿入。穿出與穿入相互抵消:不存在單獨的磁極。`,
    facts: () => [["穿出的磁通量", `${sci(MAGFLUX.out)} Wb`], ["穿入的磁通量", `${sci(MAGFLUX.in)} Wb`], ["總和 ∮B·dA", `穿出磁通量的 ${f(Math.abs(MAGFLUX.total / MAGFLUX.out) * 100, 3)}%:0`], ["中心的 B", `${f(BC * 1000, 0)} mT`]] },
  rhr: { text: `<b>v</b> 分解為沿 <b>B</b> 的分量與垂直於它的分量(灰色)。只有垂直的分量會受力:<i>F</i> = <i>qv</i><sub>⊥</sub><i>B</i> = <i>qvB</i> sin θ。<b>F</b> 同時垂直於 <b>v</b> 和 <b>B</b>。電子帶負電,所受的力方向相反。`,
    facts: s => { const d = M.rhrAngle(s.clock), v = M.RHR.v; return [['θ', `${f(d, 0)}°`], ["v 沿 B 方向", `${sci(Math.max(Math.abs(v * Math.cos(d * deg)), 1), 2)} m/s`], ["v 垂直 B", `${sci(Math.max(v * Math.sin(d * deg), 1), 2)} m/s`], ["F = qv⊥B", `${sci(Math.max(M.RHR.Fmax * Math.sin(d * deg), 1e-30), 2)} N`], ["F 所做的功", '0']]; } },
  cyclo: { text: `力(紅色)指向每個圓的圓心,與 <b>v</b> 垂直(⊥),所以速率不會改變。較快的質子需要較大的圓,但繞一圈所需的時間相同。`,
    facts: s => { const t = M.cycTime(s.clock) % M.CYC.T; return [["這一圈所需的時間 t", `${f(t * 1e6, 3)} μs / ${f(M.CYC.T * 1e6, 3)} μs`], ["50 V 質子所受的 F", `${sci(M.QE * M.CYC.v[0] * M.CYC.B)} N`], ["200 V 質子所受的 F", `${sci(M.QE * M.CYC.v[1] * M.CYC.B)} N`], ["ω = qB/m", `${sci(M.CYC.omega)} rad/s`]]; } },
  selector: { text: `兩板之間每個質子受力:<i>q</i><b>E</b> 向下,對所有質子都相同;<i>q</i><b>v</b> × <b>B</b> 向上,隨速率增大。兩者之和(紅色)只有在 ${tex.inline(String.raw`v = \frac{E}{B}`)} 時才為零。只有 <b>E</b> 會做功,所以慢的質子朝 − 板落下時會加速。`,
    facts: () => [["qE(三者相同)", `${sci(M.QE * M.SEL.E)} N`], ["0.8 E/B 時的 qvB", `${sci(0.8 * M.QE * M.SEL.E)} N`], ["E/B 時的 qvB", `${sci(M.QE * M.SEL.E)} N`], ["1.25 E/B 時的 qvB", `${sci(1.25 * M.QE * M.SEL.E)} N`]] },
  loop: { text: `每一邊都受 <b>F</b> = <i>I</i> <b>L</b> × <b>B</b>。垂直兩邊的 <b>F</b><sub>1</sub> 與 <b>F</b><sub>3</sub> 大小恆為 <i>IbB</i>,但作用在不同的直線上,所以會產生扭轉。上下兩邊的 <b>F</b><sub>2</sub> 與 <b>F</b><sub>4</sub> 大小相等、方向相反,且在同一直線上:它們只會拉伸或擠壓線圈。彎曲的導線也沒有差別:半徑為 <i>R</i> 的半圓受力 ∫<i>I</i> d<b>s</b> × <b>B</b> = 2<i>IRB</i>,與它的直線弦相同。`,
    facts: s => { const d = M.loopAngle(s.clock), S = M.loopSides(d); return [['θ', `${f(d, 0)}°`], ["F₁、F₃(鉛直邊)", `各 ${f(M.len(S[0].F), 3)} N`], ["F₂、F₄(上、下邊)", `各 ${f(M.len(S[1].F), 3)} N`], ['ΣF', "0 N"], ["τ = μB sin θ", `${f(M.len(M.loopTorque(d)), 4)} N·m`]]; } },
  ampere: { text: `安培環路被切成許多小段 d<b>s</b>。在每一小段上,<b>B</b> 與 d<b>s</b> 同方向且大小相同,所以 ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)} 就是 <i>B</i> × 2π<i>r</i>。圓變大時,<i>B</i> 會相應變小:總和維持 μ<sub>0</sub><i>I</i>。`,
    facts: s => { const r = M.ampR(s.clock), B = M.ampereB(r); return [['r', `${f(r * 100, 1)} cm`], ['B', `${uT(B)} μT`], ['2πr', `${f(2 * Math.PI * r * 100, 1)} cm`], ["B · 2πr", `${sci(B * 2 * Math.PI * r)} T·m`], ['μ₀I', `${sci(M.MU0 * M.AMP.I)} T·m`]]; } },
  flux: { text: `長方形被切成 ${M.FLUX.strips} 條寬為 d<i>r</i> 的細條。每一條上的 <i>B</i> 幾乎是定值,所以每條的通量是 <i>B</i>(<i>r</i>) <i>b</i> d<i>r</i>。近處的細條貢獻最大。把它們全部加起來就是積分。`,
    facts: () => { const s = M.fluxStrips(); return [...s.map((x, i) => [`第 ${i + 1} 條(r ${f((M.FLUX.a + (i + 0.5) * M.FLUX.c / M.FLUX.strips) * 100, 1)} cm)`, `${f(x * 1e9, 0)} nWb`]), ['sum', `${f(s.reduce((a, b) => a + b, 0) * 1e9, 0)} nWb`], ["(μ₀Ib/2π) ln((a+c)/a)", `${f(M.FLUX.phi * 1e9, 0)} nWb`]]; } },
  ring: { text: `線圈上的十二小段 d<b>l</b>,各自在 P 點產生 d<b>B</b>(灰色)。每個 d<b>B</b> 都與 d<b>l</b> 和 <b>r</b> 垂直,所以合起來形成一個圓錐。繞線圈一圈,側向的分量成對抵消,沿軸線的分量相加成為 <b>B</b>。`,
    facts: s => { const z = M.ringZ(s.clock), p = M.ringPieces(z), one = M.len(p[0].dB); return [['z', `${f(z * 100, 1)} cm`], ["各自的 |dB|", `${f(one * 1e6, 2)} μT`], ["各自沿軸線方向", `${f(p[0].dB[0] * 1e6, 2)} μT`], [`${p.length} 的總和`, `${uT(p.reduce((a, q) => a + q.dB[0], 0))} μT`], ['μ₀IR²/2(R²+z²)^{3/2}', `${uT(M.ringAxis(z))} μT`]]; } },
  same: { text: `在導線 2 處,導線 1 的磁場 <b>B</b><sub>1</sub> 與導線垂直。<i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> 指向導線 1。反過來也一樣,兩者是一對大小相等、方向相反的力。`,
    facts: () => [["導線 2 處的 B₁", `${uT(M.ampereB(M.WIRES.d))} μT`], ["每條導線的 F/L", `${f(M.WIRES.FL * 1000)} mN/m`], ["中點處的 B", '0'], ['direction', "朝向彼此"]] },
  opposite: { text: `把 <i>I</i><sub>2</sub> 反向,<i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> 也跟著反向:兩導線互相排斥。兩者之間的兩個磁場此時相加。`,
    facts: () => [["導線 2 處的 B₁", `${uT(M.ampereB(M.WIRES.d))} μT`], ["每條導線的 F/L", `${f(M.WIRES.FL * 1000)} mN/m`], ["中點處的 B", `${uT(2 * M.ampereB(M.WIRES.d / 2))} μT`], ['direction', 'apart']] },
  solenoid: { text: `線圈漸漸淡出,顯示內部的磁場:近乎均勻、近乎平行。虛線的安培長方形圍住 ${M.rectTurns()} 匝。只有它沿軸線的那一邊對 ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)} 有貢獻。`,
    facts: () => { const L = 2 * M.SOL_RECT.h, N = M.rectTurns(); return [["包圍的匝數 N", `${N}`], ["內側邊長 L", `${f(L * 100, 0)} cm`], ["μ₀NI / L", `${uT(M.MU0 * N * M.SOL.I / L)} μT`], ["∮B·ds,由模型加總", `${sci(M.lineIntegral(M.solB, M.rectPath(M.SOL_RECT.h, M.SOL_RECT.Y, 200)))} T·m`], ['μ₀NI', `${sci(M.MU0 * N * M.SOL.I)} T·m`]]; } },
  toroid: { text: `線圈漸漸淡出。虛線圓從中空處,經過鐵芯,擴展到外部,像呼吸一樣。只有當它在繞組內部時才會出現 <b>B</b> 的箭頭,此時它恰好包圍全部 ${M.TOR.N} 匝一次。`,
    facts: s => { const r = M.torR(s.clock); return [['r', `${f(r * 100, 1)} cm`], ["包圍的電流", r > M.TOR.R0 - M.TOR.a && r < M.TOR.R0 + M.TOR.a ? `NI = ${f(M.TOR.N * M.TOR.I, 0)} A` : '0'], ['μ₀NI/2πr', `${uT(M.torIdeal(r))} μT`], ["由模型得出", `${uT(M.len(M.torB([r, 0, 0])))} μT`]]; } },
};
