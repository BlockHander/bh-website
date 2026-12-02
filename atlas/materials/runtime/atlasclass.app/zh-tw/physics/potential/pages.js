// Chapter 11, page by page (after the AP Physics C E&M organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST, SC } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const BLUE = COLOR.blue;
const uJ = J => f(J * 1e6, 3);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false, extra = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" style="fill:none${s.color ? `;stroke:${s.color}` : ''}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}${extra}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges, shared with the live cursors in main.js
export const R = {
  pair: { x0: 10, x1: 40, y0: -1, y1: 1 },
  square: { x0: 0, x1: 4.8, y0: 0, y1: 1.2 },
  uniform: { x0: 0, x1: 20, y0: -12, y1: 0 },
  hill: { x0: 0, x1: 0.4, y0: 0, y1: 200 },
  rod: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  ring: { x0: 0, x1: 0.25, y0: 0, y1: 250 },
  sphV: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  sphE: { x0: 0, x1: 0.4, y0: 0, y1: 2 },
  accel: { x0: 0, x1: 6, y0: 0, y1: 6 },
};

const Ulike = M.pair(M.PAIR.run, 1), Uunl = M.pair(M.PAIR.run, -1);
const steps = [0, 1, 2, 3].map(M.sqStep);
const dipAxis = M.VdipAxis(M.DIP.axisX), rodA = M.VrodAxis(0.1), rodB = M.VrodBis(M.ROD.bisA);
// split a sampled curve into the runs that stay inside ±lim (it blows up at each charge)
const runs = (pts, lim) => pts.reduce((out, p, i) => { if (Math.abs(p[1]) > lim || !isFinite(p[1])) return out; if (i && Math.abs(pts[i - 1][1]) <= lim && out.length) out.at(-1).push(p); else out.push([p]); return out; }, []);

export const PAGES = [
  {
    kicker: "第 11 章", title: "電位能", sub: "儲存在一對電荷中的功",
    body: `
      <p class="lede">把一個電荷推向另一個同號電荷,你要對抗排斥力作功。這份功以<b>電位能</b>的形式儲存起來。</p>
      <div class="eq">${tex(String.raw`U = \frac{kq_1q_2}{r}`)}</div>
      <p>兩電荷相距無限遠時 <i>U</i> = 0。把 +2 nC 從 ${M.PAIR.r0 * 100} cm 移到 ${M.PAIR.r1 * 100} cm 靠近 +4 nC,需要 ${uJ(Ulike.W)} μJ。異號電荷互相吸引,所以它們的 <i>U</i> 是<b>負值</b>,且靠近時會減小。<i>U</i> 是純量:正負號由電荷的正負決定。</p>
      <div class="charts">${chart({ ...R.pair, zero: true, xlabel: "間距 r (cm)", ylabel: "U (μJ)", cursors: [['pairL'], ['pairU', BLUE]], label: "同號與異號電荷對的電位能與距離的關係",
        series: [{ pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, M.PAIR.q2, r / 100) * 1e6), tag: [24, 0.38, "同號:U > 0"] }, { color: BLUE, pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, -M.PAIR.q2, r / 100) * 1e6), tag: [24, -0.18, "異號:U < 0"] }] })}</div>
      <p class="hintline">點擊可分段查看路徑,每段加上 <i>F</i>Δ<i>r</i>。1 格 = 10 cm;力:每 μN ${(SC.F * 10).toFixed(1)} cm。</p>`,
    cam: { target: [ST.pair + 0.2, 0.3, 0], az: -12, el: 32, dist: 16 }, lit: 'pair', scene: 'pair', look: {},
    fig: "同號與異號電荷對互相靠近",
  },
  {
    kicker: '11.1', title: "組裝電荷", sub: "把每一對的能量加起來",
    body: `
      <p class="lede">一群電荷的能量,等於把電荷一個一個從無限遠處搬進來所做的功。</p>
      <table class="data">
        <tr><td><i>q</i><sub>1</sub></td><td>此處還沒有電荷</td><td>0</td></tr>
        <tr><td><i>q</i><sub>2</sub></td><td>${tex.inline(String.raw`kq^2/a`)}</td><td>${uJ(steps[1])} μJ</td></tr>
        <tr><td><i>q</i><sub>3</sub></td><td>${tex.inline(String.raw`kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[2])} μJ</td></tr>
        <tr><td><i>q</i><sub>4</sub></td><td>${tex.inline(String.raw`2kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[3])} μJ</td></tr>
      </table>
      <div class="eq">${tex(String.raw`U = \frac{4kq^2}{a} + \frac{2kq^2}{\sqrt2\,a} = ${uJ(M.SQ.U)}\ \mu\text{J}`)}</div>
      <p>四個 +2 nC 的電荷,<i>a</i> = ${M.SQ.a * 100} cm。共六對,順序任意。</p>
      <div class="charts">${chart({ ...R.square, xlabel: "時間 (s)", ylabel: "整組的 U (μJ)", cursors: [['square']], label: "電荷陸續到位時整組電荷的能量",
        series: [{ pts: samples(240, 0, M.SQ.run, t => M.square(t).U * 1e6) }] })}</div>
      <p class="hintline">點擊正方形查看它的六對電荷。</p>`,
    cam: { target: [ST.square, 0.3, 0], az: -12, el: 40, dist: 15 }, lit: 'square', scene: 'square', look: {},
    fig: "四個電荷,六對",
  },
  {
    kicker: '11.2', title: "電位", sub: "每單位電荷的能量",
    body: `      <p class="lede"><b>電位</b> <i>V</i> 是單位電荷的位能,單位為伏特 (J/C)。放在該處的電荷 <i>q</i> 具有 <i>U</i> = <i>qV</i>。</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int_A^B \vec{E}\cdot d\vec{s}`)}</div>
      <p>每一小步 d<b><i>s</i></b> 只有沿著 <b><i>E</i></b> 的部分才算。當 <i>E</i> = ${M.UNI.E} N/C:A → B 垂直於 <b><i>E</i></b> 前進,增加 0;B → C 沿著電場 0.2 m,−${M.UNI.E} × 0.2 = <b>−10 V</b>。A → C 直接走也得到相同結果。<b>順著</b> <b><i>E</i></b> 移動時,<i>V</i> 下降。淡色的面是<b>等位面</b>,與 <b><i>E</i></b> 互相垂直。若 <i>E</i> = 4<i>x</i>:${tex.inline(String.raw`-\int_0^4 4x\,dx`)} = ${M.VARY.dV} V。</p>
      <div class="charts">${chart({ ...R.uniform, xlabel: "沿 E 方向的距離 (cm)", ylabel: "V (伏特)", cursors: [['uni']], label: "電位與沿電場方向距離的關係", series: [{ pts: [[0, 0], [20, -10]] }] })}</div>
      <p class="hintline">點擊,將 A → C 分成許多小步 d<b><i>s</i></b>。<b><i>E</i></b>:每格 25 N/C。</p>`,
    cam: { target: [ST.uniform, 0.4, 0.2], az: -18, el: 34, dist: 19 }, lit: 'uniform', scene: 'uniform', look: {},
    fig: "E = 50 N/C;從 A 到 C 下降 10 V",
  },
  {
    kicker: '11.3', title: "電位山丘", sub: "V = kq/r,且 E = −∇V",
    body: `
      <p class="lede">在點電荷周圍,每一小步只有徑向部分有貢獻,<b>r̂</b> · d<b><i>s</i></b> = d<i>r</i>:</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int \frac{kq}{r^2}\,dr = kq\left(\frac{1}{r_B} - \frac{1}{r_A}\right)`)}</div>
      <p>從無限遠算起,${tex.inline(String.raw`V = kq/r`)},以 +1 nC 的高度畫出。圓圈是每隔 30 V 的等電位線,山坡越陡,圓圈越密。<b><i>E</i></b> 指向正下坡方向,大小等於坡度:<b><i>E</i></b> = −∇<i>V</i>,即 <i>E</i> = ${tex.inline(String.raw`-dV/dr`)}。</p>
      <div class="charts">${chart({ ...R.hill, xlabel: "距離 r (m)", ylabel: "V (伏特)", cursors: [['hill']], label: "電位與距離的關係,並畫出探針處的切線",
        series: [{ pts: samples(80, 0.045, 0.4, r => M.Vpoint(M.HILL.Q, r)) }], extra: `<path class="trend" style="fill:none" data-tangent="hill" d=""/>` })}</div>
      <p class="live" id="hilllive"></p>
      <p class="hintline">點擊可把山丘從地圖上抬起。高度:每格 60 V(150 V 以上取近似值);<b><i>E</i></b>:每格 kN/C。</p>`,
    cam: { target: [ST.hill, 0.9, 0], az: -18, el: 30, dist: 25 }, lit: 'hill', scene: 'hill', look: {},
    fig: "高度代表電位;箭頭順著山坡向下",
  },
  {
    kicker: '11.4', title: "電偶極", sub: "電位以純量相加",
    body: `
      <p class="lede">電位是純量:多個電荷時,把各個 ${tex.inline(String.raw`kq/r`)} 連同正負號相加即可,不必分解成分量。</p>
      <div class="eq">${tex(String.raw`V_\text{axis} = -\frac{2akq}{x^2 - a^2}`)}</div>
      <p>這就是 ±1 nC、相距 ${2 * M.DIP.a * 100} cm 的 ${tex.inline(String.raw`kq/(x + a) - kq/(x - a)`)}:一座山丘旁邊有一口井。在距離 ${M.DIP.axisX * 100} cm 的 P 點,<i>V</i> = ${f(dipAxis, 1)} V。中垂線上每一點到兩個電荷的距離相等,所以那裡 <i>V</i> = <b>0</b>,但 <b><i>E</i></b> 不是 0。兩個同號電荷時,中垂線上的 <i>V</i> 不是 0:在中點達到最大。</p>
      <div class="charts">${chart({ x0: -0.36, x1: 0.36, y0: -200, y1: 200, zero: true, xlabel: "沿軸線的位置 (m)", ylabel: "軸線上的 V (伏特)", label: "沿電偶極軸線的電位",
        series: runs(samples(720, -0.36, 0.36, x => M.Vdip([x, 0, 0])), 200).map(pts => ({ pts })),
        marks: [[M.DIP.axisX, dipAxis, `P:${f(dipAxis, 0)} V`, 6, 16]] })}</div>
      <p class="hintline">點擊可看各電荷在 P 與 P′ 的貢獻。高度:每格 60 V。藍色:由模型描出的電場線。</p>`,
    cam: { target: [ST.dipole, 0, 0], az: -14, el: 30, dist: 24 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: "一座山丘、一個谷底,中間 V = 0",
  },
  {
    kicker: '11.5', title: "帶電棒", sub: "把每一個 dq 的貢獻加起來",
    body: `
      <p class="lede">把分散的電荷切成許多小份 d<i>q</i>,每一份貢獻 ${tex.inline(String.raw`k \,dq/r`)},再積分。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\lambda = Q/L`)},${tex.inline(String.raw`dq = \lambda\,dx`)}</td><td>${f(M.ROD.lam * 1e9, 0)} nC/m</td></tr>
        <tr><td>P,在軸線上:${tex.inline(String.raw`k\lambda \ln((a + L)/a)`)}</td><td>${f(rodA, 1)} V</td></tr>
        <tr><td>P′,在中垂線上:${tex.inline(String.raw`k\lambda \ln[(L + s)/(-L + s)]`)}</td><td>${f(rodB, 1)} V</td></tr>
      </table>
      <p>+3 nC 分布在 ${M.ROD.L * 100} cm 上,數值取在 <i>a</i> = 10 cm 處,其中 ${tex.inline(String.raw`s = \sqrt{L^2 + 4a^2}`)} 來自 ${tex.inline(String.raw`\int \,dx/\sqrt{x^2 + a^2} = \ln(x + \sqrt{x^2 + a^2})`)}。遠離時,這根棒子就像點電荷(虛線)。</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "距離端點 a (m)", ylabel: "P 點的 V (伏特)", cursors: [['rod']], label: "棒子軸線上電位與距離的關係",
        series: [{ pts: samples(60, 0.04, 0.4, M.VrodAxis), tag: [0.09, 175, 'rod'] }, { cls: 'trend', pts: samples(60, 0.04, 0.4, a => M.K * M.ROD.Q / (a + M.ROD.L / 2)), tag: [0.2, 95, "kQ/(a + L/2)"] }] })}</div>
      <p class="hintline">點擊棒子,把它切成 12 份 d<i>q</i>。</p>`,
    cam: { target: [ST.rod - 0.5, 1.6, 0], az: -12, el: 14, dist: 15 }, lit: 'rod', scene: 'rod', look: {},
    fig: "λ = 10 nC/m;P 點沿軸線滑動",
  },
  {
    kicker: '11.6', title: "圓環、圓弧與圓盤", sub: "當每個 dq 與場點距離都相同時",
    body: `
      <p class="lede">在圓環或圓弧的圓心,每一小份 d<i>q</i> 到圓心的距離都是 <i>R</i>,所以 ${tex.inline(String.raw`V_c = (k/R)\int dq = kQ/R`)}。</p>
      <table class="data eqs">
        <tr><td>圓環,在其軸線上</td><td>${tex.inline(String.raw`kQ/\sqrt{R^2 + z^2}`)}</td></tr>
        <tr><td>圓盤,${tex.inline(String.raw`dq = \sigma\cdot 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`2\pi k\sigma(\sqrt{R^2 + z^2} - z)`)}</td></tr>
        <tr><td>圓盤中心,${tex.inline(String.raw`\sigma = Q/\pi R^2`)}</td><td>${tex.inline(String.raw`2kQ/R`)}</td></tr>
      </table>
      <p>各帶 +2 nC,<i>R</i> = ${M.RING.R * 100} cm。圓環與半圓環的圓心:${f(M.Varc0, 1)} V。圓盤中心:${f(M.Vdisc(0), 1)} V,是兩倍,因為同樣的電荷離得更近。</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "沿軸線的距離 z (m)", ylabel: "V (伏特)", cursors: [['ring'], ['disc', BLUE]], label: "圓環與圓盤軸線上的電位",
        series: [{ color: BLUE, pts: samples(60, 0, 0.25, M.Vdisc), tag: [0.1, 160, 'disc'] }, { pts: samples(60, 0, 0.25, M.Vring), tag: [0.1, 70, 'ring'] }, { cls: 'trend', pts: samples(40, 0.075, 0.25, z => M.K * M.RING.Q / z), tag: [0.17, 112, 'kQ/z'] }] })}</div>
      <p class="hintline">點擊圓環、圓弧或圓盤,把它拆成許多小份 d<i>q</i>。</p>`,
    cam: { target: [ST.ring - 1.4, 1.8, 0], az: -32, el: 12, dist: 29 }, lit: 'ring', scene: 'ring', look: {},
    fig: "圓心處為 kQ/R;P 在軸線上遠處",
  },
  {
    kicker: '11.7', title: "帶電球體", sub: "導體與絕緣體",
    body: `
      <p class="lede">用高斯定律求出各區域的 <b><i>E</i></b>,再從無限遠走進來:在外部是 ∞ → <i>R</i>,在內部是 <i>R</i> → <i>r</i>。</p>
      <p>在外部,兩者都像點電荷,${tex.inline(String.raw`V = kQ/r`)}。在<b>導體</b>內部 <i>E</i> = 0,所以 <i>V</i> 保持 ${tex.inline(String.raw`kQ/R`)} = ${f(M.Vcond(0), 1)} V。在<b>絕緣體</b>內部,${tex.inline(String.raw`E = kQr/R^3`)} 會持續累加:</p>
      <div class="eq">${tex(String.raw`V = \frac{kQ}{R}\left(\frac32 - \frac{r^2}{2R^2}\right)`)}</div>
      <p>圓心處 ${tex.inline(String.raw`3kQ/2R`)} = ${f(M.Vins(0), 1)} V(+2 nC,<i>R</i> = ${M.SPH.R * 100} cm)。<i>V</i> 不會突然跳變。</p>
      <div class="charts">${chart({ ...R.sphV, xlabel: "r (m)", ylabel: "V (伏特)", cursors: [['sphVc'], ['sphVi', BLUE]], label: "兩個球體的電位對 r 作圖",
        series: [{ color: BLUE, pts: samples(120, 0, 0.4, M.Vins), tag: [0.11, 215, 'insulator'] }, { pts: samples(120, 0, 0.4, M.Vcond), tag: [0.13, 150, 'conductor'] }] })}</div>
      <p class="hintline">點擊球體可看路徑上的 <b><i>E</i></b>。短棒:每格 150 V;<b><i>E</i></b>:每格 2.5 kN/C。</p>`,
    cam: { target: [ST.spheres, 1.8, 0], az: -8, el: 10, dist: 27 }, lit: 'conductor', scene: 'spheres', look: {},
    fig: "從 40 cm 處走進來",
  },
  {
    kicker: '11.8', title: "電子伏特", sub: "由電位差得到的能量",
    body: `<p class="lede">讓電荷自由運動:電位能轉變為動能,力學能守恆。</p>
      <div class="eq">${tex(String.raw`qV_0 = qV_\text{f} + \tfrac12 mv^2 \quad\Rightarrow\quad v = \sqrt{\frac{2q\,\Delta V}{m}}`)}</div>
      <p>質子沿著「下坡」運動,<b><i>E</i></b> 從 7 V 到 1 V;電子則朝相反方向。兩者各獲得 ${M.ACC.dV} <b>eV</b>(1 eV = ${M.E_CH.toExponential(2).replace('e-', ' × 10⁻')} J,即一個 <i>e</i> 經過 1 V),但電子輕了 ${Math.round(M.M_P / M.M_E)} 倍:</p>
      <table class="data">
        <tr><th></th><th>質子</th><th>電子</th></tr>
        <tr><td>末速率</td><td>${f(M.ACC.vp / 1000, 1)} km/s</td><td>${f(M.ACC.ve / 1e6, 2)} × 10⁶ m/s</td></tr>
        <tr><td>通過 6 cm 的時間</td><td>${f(M.ACC.Tp * 1e6, 2)} μs</td><td>${f(M.ACC.Te * 1e9, 0)} ns</td></tr>
      </table>
      <div class="charts">${chart({ ...R.accel, xlabel: "距離 7 V 極板 (cm)", ylabel: "K (eV)", cursors: [['accP'], ['accE', BLUE]], label: "質子與電子的動能與位置關係圖",
        series: [{ pts: [[0, 0], [6, 6]], tag: [3.6, 3.0, "質子 →"] }, { color: BLUE, pts: [[6, 0], [0, 6]], tag: [0.5, 3.4, "← 電子"] }] })}</div>
      <p class="hintline">各自放慢到 ${M.ACC.run} s 才通過。點擊可查看受力與頻閃圖。1 格 = 1 cm;<b><i>E</i></b>:每格 50 V/m。</p>`,
    cam: { target: [ST.accel, 2.3, 0], az: -16, el: 10, dist: 21 }, lit: 'accel', scene: 'accel', look: {},
    fig: "降 6 V 與升 6 V:各為 6 eV",
  },
];

// ---------- click a scene: what it breaks into ----------
const pairFacts = s => { const a = M.pair(s.pair.t, 1), b = M.pair(s.pair.t, -1);
  return [["間距 r", `${f(a.r * 100, 1)} cm`], ["同號:作用在 +2 nC 上的 F", `${f(a.F * 1e6)} μN,方向向外`], ["同號:U", `${uJ(a.U)} μJ`], ["同號:至今所做的功", `${uJ(a.W)} μJ`], ["異號:U", `${uJ(b.U)} μJ`], ["異號:至今所做的功", `${uJ(b.W)} μJ`]]; };
export const PLATES = {
  pair: { text: `殘影標示路徑,每隔 5 cm 一格,並顯示該處的電力。電力與 1/<i>r</i>² 成正比,所以每一步都比前一步多做功;總和 ${tex.inline(String.raw`-\int F\,dr`)} 就是 <i>U</i> 的變化量。同號電荷對,你要逆著力推(做正功);異號電荷對,則由電力拉動,你得向後拉住(做負功)。`, facts: pairFacts },
  square: { text: `六條連線就是六個電荷對。每對儲存 ${tex.inline(String.raw`kq^2/r`)}:四條邊在 <i>r</i> = <i>a</i>,兩條對角線在 ${tex.inline(String.raw`\sqrt{2}\,a`)}。全部相加就是這組電荷的能量。`,
    facts: s => { const st = M.square(s.square.t); return [["已就位的電荷", `4 個中的 ${st.n} 個`], ["目前的 U", `${uJ(st.U)} μJ`], ["每條邊 kq²/a", `${uJ(M.K * M.SQ.q ** 2 / M.SQ.a)} μJ`], ["每條對角線 kq²/√2a", `${uJ(M.K * M.SQ.q ** 2 / (Math.SQRT2 * M.SQ.a))} μJ`], ["全部六對", `${uJ(M.SQ.U)} μJ`]]; } },
  uniform: { text: `A → C 切成四小段 d<b><i>s</i></b>(黑色)。只有沿 <b><i>E</i></b> 方向的灰色部分 d<i>x</i> 有貢獻:<b><i>E</i></b> · d<b><i>s</i></b> = <i>E</i> d<i>x</i>。四段各 5 cm,電位共降低 2.5 V。每一段的側向部分沿著等位線,不會增加任何貢獻,所以路徑不影響結果。`,
    facts: s => { const r = M.uniPath(s.uniform.t); return [["每一步:−E dx", `−${M.UNI.E} × 0.05 = −2.5 V`], ["A → C,共四步", "−10.00 V"], ["電荷位於", `x = ${f(r.p[0] * 100, 1)} cm`], ["該處的 V", `${f(r.V)} V`], ["U = qV (q = +1 nC)", `${f(r.U * 1e9)} nJ`]]; } },
  hill: { text: `曲面從地面圖上升起。每條等高線落在各自的等位圓上:等位線就是繞著山丘的水平路徑。藍色的 <b><i>E</i></b> 箭頭與圓垂直相交,指向下坡,圓越密處箭頭越長。`,
    facts: s => { const r = M.hillProbe(s.clock); return [["探測點位於 r 處", `${f(r * 100, 1)} cm`], ["V = kq/r", `${f(M.Vpoint(M.HILL.Q, r), 1)} V`], ["E = kq/r²", `${f(M.Epoint(M.HILL.Q, r), 0)} N/C`], ["斜率 −dV/dr", `${f(M.Epoint(M.HILL.Q, r), 0)} V/m`]]; } },
  dipole: { text: `在每個點上,紅色線段是 +1 nC 的${tex.inline(String.raw`kq/r`)},藍色線段是 −1 nC 的,黑色線段是兩者之和。在軸線上,較近的 −q 佔優勢。在中垂線上的 P′,兩者恰好抵消:<i>V</i> = 0,黑色線段消失。`,
    facts: () => { const a = M.DIP.axisX, z = M.DIP.bisZ, v1 = M.Vpoint(M.DIP.q, a + M.DIP.a), v2 = M.Vpoint(-M.DIP.q, a - M.DIP.a), w = M.Vpoint(M.DIP.q, Math.hypot(M.DIP.a, z));
      return [["P:來自 +q", `${f(v1, 1)} V`], ["P:來自 −q", `${f(v2, 1)} V`], ["P:總和", `${f(v1 + v2, 1)} V`], ["P′:各為 ±q", `±${f(w, 1)} V`], ["P′:總和", "0 V"]]; } },
  rod: { text: `把棒子分成 ${12} 片,每片 d<i>q</i> = λΔ<i>x</i> = 0.25 nC,各視為點電荷。每片到 P 與 P′ 都有${tex.inline(String.raw`k \,dq/r`)};圖中的線就是這些距離 <i>r</i>。十二片就已經很接近積分的結果。`,
    facts: s => { const a = M.rodProbe(s.clock); return [["P:距離 a", `${f(a * 100, 1)} cm`], ["P:kλ ln((a+L)/a)", `${f(M.VrodAxis(a), 1)} V`], ["P:12 個小段之和", `${f(M.rodSum(12, [-a, 0, 0]), 1)} V`], ["P′:解析式", `${f(rodB, 1)} V`], ["P′:12 個小段之和", `${f(M.rodSum(12, [M.ROD.L / 2, 0, -M.ROD.bisA]), 1)} V`]]; } },
  ring: { text: `十六片各 0.125 nC,每片到 P 的距離都是 ${tex.inline(String.raw`\sqrt{R^2 + z^2}`)},所以總和就是 <i>kQ</i> 除以該距離。`,
    facts: s => { const z = M.axisProbe(s.clock); return [["z 處的 P", `${f(z * 100, 1)} cm`], ["每一小段為", `距離 ${f(Math.hypot(M.RING.R, z) * 100, 1)} cm`], ["kQ/√(R² + z²)", `${f(M.Vring(z), 1)} V`], ["16 個小段之和", `${f(M.ringSum(16, z), 1)} V`]]; } },
  arc: { text: `半圓環,八片各 0.25 nC,到圓心 C 都是 ${M.ARC.R * 100} cm。弧的張角無關緊要,只看總電荷:${tex.inline(String.raw`V_c = kQ/R`)}。(它在 C 的電場會隨形狀而變,電位則不會。)`,
    facts: () => [["每一小段", `k(0.25 nC)/0.15 m = ${f(M.Varc0 / 8, 2)} V`], ["八個小段", `${f(M.arcSum(8), 1)} V`], ['kQ/R', `${f(M.Varc0, 1)} V`]] },
  disc: { text: `五個圓環,被拉開排列。每個圓環帶電 d<i>q</i> = σ · 2π<i>r</i> d<i>r</i>,到 P 的距離為 ${tex.inline(String.raw`\sqrt{r^2 + z^2}`)};外圈電荷較多,但距離較遠。把它們相加就是對 <i>r</i> 的積分。`,
    facts: s => { const z = M.axisProbe(s.clock); return [["z 處的 P", `${f(z * 100, 1)} cm`], ['σ', `${f(M.DISC.sigma * 1e9, 1)} nC/m²`], ["2πkσ(√(R² + z²) − z)", `${f(M.Vdisc(z), 1)} V`], ["5 個圓環之和", `${f(M.discSum(5, z), 1)} V`]]; } },
  conductor: { text: `分兩段走進去。從 ∞ 到 <i>R</i>,電場為 ${tex.inline(String.raw`kQ/r^2`)}(藍色),<i>V</i> 升到 ${tex.inline(String.raw`kQ/R`)}。在內部 <i>E</i> = 0:沒有箭頭,沒有可加的量,所以 <i>V</i> 保持不變。整個導體是一個等位體。`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["探測點位於 r 處", `${f(r * 100, 1)} cm`], ["該處的 E", `${f(M.Econd(r), 0)} N/C`], ["該處的 V", `${f(M.Vcond(r), 1)} V`], ["∞ → R 累加", `${f(M.Vcond(M.SPH.R), 1)} V`], ["R → 0 累加", "0 V"]]; } },
  insulator: { text: `同樣的路徑。在外部,電場同樣是 ${tex.inline(String.raw`kQ/r^2`)}。在內部,電場往中心按 ${tex.inline(String.raw`kQr/R^3`)} 縮小(只有 <i>r</i> 以內的電荷有貢獻),但並不為零,所以 <i>V</i> 持續上升,到中心再增加 ${tex.inline(String.raw`kQ/2R`)}。`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["探測點位於 r 處", `${f(r * 100, 1)} cm`], ["該處的 E", `${f(M.Eins(r), 0)} N/C`], ["該處的 V", `${f(M.Vins(r), 1)} V`], ["∞ → R 累加", `${f(M.Vins(M.SPH.R), 1)} V`], ["R → 0 累加", `${f(M.Vins(0) - M.Vins(M.SPH.R), 1)} V`]]; } },
  accel: { text: `每個粒子所受的力 <i>eE</i> 大小相同,方向相反:正電荷被推向 <b><i>E</i></b> 的方向,負電荷則逆著它。頻閃影像的時間間隔相等,隨著粒子加速而越拉越開。力相等、距離相等:做功相等,各為 6 eV。`,
    facts: s => { const u = s.accel.t / M.ACC.run, p = M.accel(u, 'p'), e = M.accel(u, 'e');
      return [["每個粒子受力 eE", `${(M.E_CH * M.ACC.E).toExponential(2)} N`], ["質子:V、K", `${f(p.V)} V,${f(M.eV(p.K))} eV`], ["質子:v", `${f(p.v / 1000, 1)} km/s`], ["電子:V、K", `${f(e.V)} V,${f(M.eV(e.K))} eV`], ["電子:v", `${f(e.v / 1e6, 3)} × 10⁶ m/s`]]; } },
};
