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
    kicker: "第11章", title: "电势能", sub: "储存在一对电荷中的功",
    body: `
      <p class="lede">把一个电荷推向另一个同号电荷,你要克服斥力做功。这份功以<b>电势能</b>的形式储存起来。</p>
      <div class="eq">${tex(String.raw`U = \frac{kq_1q_2}{r}`)}</div>
      <p>两电荷相距无穷远时 <i>U</i> = 0。把 +2 nC 从 ${M.PAIR.r0 * 100} cm 移到距 +4 nC 为 ${M.PAIR.r1 * 100} cm 处,需要做功 ${uJ(Ulike.W)} μJ。异号电荷相互吸引,所以它们的 <i>U</i> 为<b>负</b>,并随靠近而减小。<i>U</i> 是标量:电荷的正负决定它的符号。</p>
      <div class="charts">${chart({ ...R.pair, zero: true, xlabel: "间距 r (cm)", ylabel: "U (μJ)", cursors: [['pairL'], ['pairU', BLUE]], label: "同号与异号电荷对的势能随间距的变化",
        series: [{ pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, M.PAIR.q2, r / 100) * 1e6), tag: [24, 0.38, "同号:U > 0"] }, { color: BLUE, pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, -M.PAIR.q2, r / 100) * 1e6), tag: [24, -0.18, "异号:U < 0"] }] })}</div>
      <p class="hintline">点击可将路径分成若干步,每一步加上 <i>F</i>Δ<i>r</i>。1 格 = 10 cm;力:每 μN ${(SC.F * 10).toFixed(1)} cm。</p>`,
    cam: { target: [ST.pair + 0.2, 0.3, 0], az: -12, el: 32, dist: 16 }, lit: 'pair', scene: 'pair', look: {},
    fig: "同号和异号电荷对相互靠近",
  },
  {
    kicker: '11.1', title: "组装电荷", sub: "把每一对的能量相加",
    body: `
      <p class="lede">一组电荷的能量,等于把它们逐个从无穷远处移入所做的功。</p>
      <table class="data">
        <tr><td><i>q</i><sub>1</sub></td><td>此前什么都没有</td><td>0</td></tr>
        <tr><td><i>q</i><sub>2</sub></td><td>${tex.inline(String.raw`kq^2/a`)}</td><td>${uJ(steps[1])} μJ</td></tr>
        <tr><td><i>q</i><sub>3</sub></td><td>${tex.inline(String.raw`kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[2])} μJ</td></tr>
        <tr><td><i>q</i><sub>4</sub></td><td>${tex.inline(String.raw`2kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[3])} μJ</td></tr>
      </table>
      <div class="eq">${tex(String.raw`U = \frac{4kq^2}{a} + \frac{2kq^2}{\sqrt2\,a} = ${uJ(M.SQ.U)}\ \mu\text{J}`)}</div>
      <p>四个 +2 nC 的电荷,<i>a</i> = ${M.SQ.a * 100} cm。共六对,顺序任意。</p>
      <div class="charts">${chart({ ...R.square, xlabel: "时间 (s)", ylabel: "电荷组的 U (μJ)", cursors: [['square']], label: "电荷逐个到位时这组电荷的能量",
        series: [{ pts: samples(240, 0, M.SQ.run, t => M.square(t).U * 1e6) }] })}</div>
      <p class="hintline">点击正方形可查看它的六对电荷。</p>`,
    cam: { target: [ST.square, 0.3, 0], az: -12, el: 40, dist: 15 }, lit: 'square', scene: 'square', look: {},
    fig: "四个电荷,六对",
  },
  {
    kicker: '11.2', title: "电势", sub: "单位电荷的能量",
    body: `
      <p class="lede"><b>电势</b> <i>V</i> 是单位电荷的势能，单位为伏特（J/C）。放在那里的电荷 <i>q</i> 具有 <i>U</i> = <i>qV</i>。</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int_A^B \vec{E}\cdot d\vec{s}`)}</div>
      <p>每一小步 d<b><i>s</i></b> 中，只有沿 <b><i>E</i></b> 的部分起作用。<i>E</i> = ${M.UNI.E} N/C 时：A → B 垂直于 <b><i>E</i></b>，增加 0；B → C 沿它走 0.2 m，为 −${M.UNI.E} × 0.2 = <b>−10 V</b>。A → C 直接走，结果相同。<b>顺着</b> <b><i>E</i></b> 移动，<i>V</i> 下降。淡色的面是<b>等势面</b>，与 <b><i>E</i></b> 垂直。对于 <i>E</i> = 4<i>x</i>：${tex.inline(String.raw`-\int_0^4 4x\,dx`)} = ${M.VARY.dV} V。</p>
      <div class="charts">${chart({ ...R.uniform, xlabel: "沿 E 方向的距离 (cm)", ylabel: "V (伏)", cursors: [['uni']], label: "电势随沿电场方向距离的变化", series: [{ pts: [[0, 0], [20, -10]] }] })}</div>
      <p class="hintline">点击，把 A → C 分成许多小步 d<b><i>s</i></b>。<b><i>E</i></b>：每格 25 N/C。</p>`,
    cam: { target: [ST.uniform, 0.4, 0.2], az: -18, el: 34, dist: 19 }, lit: 'uniform', scene: 'uniform', look: {},
    fig: "E = 50 N/C;从 A 到 C 下降 10 V",
  },
  {
    kicker: '11.3', title: "电势山丘", sub: "V = kq/r,且 E = −∇V",
    body: `
      <p class="lede">在点电荷周围,每一小步只有径向部分起作用,<b>r̂</b> · d<b><i>s</i></b> = d<i>r</i>:</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int \frac{kq}{r^2}\,dr = kq\left(\frac{1}{r_B} - \frac{1}{r_A}\right)`)}</div>
      <p>从无穷远算起,${tex.inline(String.raw`V = kq/r`)},对 +1 nC 用高度表示。圆圈是每隔 30 V 的等势线;山坡越陡,它们越密。<b><i>E</i></b> 指向正下坡方向,大小等于坡度:<b><i>E</i></b> = −∇<i>V</i>,即 <i>E</i> = ${tex.inline(String.raw`-dV/dr`)}。</p>
      <div class="charts">${chart({ ...R.hill, xlabel: "距离 r (m)", ylabel: "V (伏)", cursors: [['hill']], label: "电势随距离的变化,以及探测点处的切线",
        series: [{ pts: samples(80, 0.045, 0.4, r => M.Vpoint(M.HILL.Q, r)) }], extra: `<path class="trend" style="fill:none" data-tangent="hill" d=""/>` })}</div>
      <p class="live" id="hilllive"></p>
      <p class="hintline">点击可把山丘从平面图上抬起。高度:每格 60 V(150 V 以上取整);<b><i>E</i></b>:每格 kN/C。</p>`,
    cam: { target: [ST.hill, 0.9, 0], az: -18, el: 30, dist: 25 }, lit: 'hill', scene: 'hill', look: {},
    fig: "高度 = 电势;箭头沿下坡方向",
  },
  {
    kicker: '11.4', title: "电偶极子", sub: "电势按标量相加",
    body: `
      <p class="lede">电势是标量:对于多个电荷,把每个 ${tex.inline(String.raw`kq/r`)} 连同符号相加即可。不用分解成分量。</p>
      <div class="eq">${tex(String.raw`V_\text{axis} = -\frac{2akq}{x^2 - a^2}`)}</div>
      <p>这就是 ±1 nC、相距 ${2 * M.DIP.a * 100} cm 时的 ${tex.inline(String.raw`kq/(x + a) - kq/(x - a)`)}:一座山丘旁边一口井。在 P 点,距离 ${M.DIP.axisX * 100} cm 处,<i>V</i> = ${f(dipAxis, 1)} V。中垂线上每一点到两个电荷的距离相等,所以那里 <i>V</i> = <b>0</b>,但 <b><i>E</i></b> 不为 0。对于两个同号电荷,中垂线上的 <i>V</i> 不为 0:它在中点处最大。</p>
      <div class="charts">${chart({ x0: -0.36, x1: 0.36, y0: -200, y1: 200, zero: true, xlabel: "沿轴的位置 (m)", ylabel: "轴上的 V (伏)", label: "沿偶极子轴的电势",
        series: runs(samples(720, -0.36, 0.36, x => M.Vdip([x, 0, 0])), 200).map(pts => ({ pts })),
        marks: [[M.DIP.axisX, dipAxis, `P:${f(dipAxis, 0)} V`, 6, 16]] })}</div>
      <p class="hintline">点击可查看每个电荷在 P 和 P′ 处的贡献。高度:每格 60 V。蓝色:由模型绘出的电场线。</p>`,
    cam: { target: [ST.dipole, 0, 0], az: -14, el: 30, dist: 24 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: "一座山丘,一口深井,中间 V = 0",
  },
  {
    kicker: '11.5', title: "带电棒", sub: "把每个 dq 的贡献相加",
    body: `
      <p class="lede">把分布开的电荷切成许多小块 d<i>q</i>,每一块贡献 ${tex.inline(String.raw`k \,dq/r`)},然后积分。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\lambda = Q/L`)},${tex.inline(String.raw`dq = \lambda\,dx`)}</td><td>${f(M.ROD.lam * 1e9, 0)} nC/m</td></tr>
        <tr><td>P,在轴线上:${tex.inline(String.raw`k\lambda \ln((a + L)/a)`)}</td><td>${f(rodA, 1)} V</td></tr>
        <tr><td>P′,在中垂线上:${tex.inline(String.raw`k\lambda \ln[(L + s)/(-L + s)]`)}</td><td>${f(rodB, 1)} V</td></tr>
      </table>
      <p>+3 nC 分布在 ${M.ROD.L * 100} cm 上,数值取自 <i>a</i> = 10 cm 处,其中 ${tex.inline(String.raw`s = \sqrt{L^2 + 4a^2}`)} 来自 ${tex.inline(String.raw`\int \,dx/\sqrt{x^2 + a^2} = \ln(x + \sqrt{x^2 + a^2})`)}。在远处,这根杆就像点电荷(虚线)。</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "距端点的距离 a (m)", ylabel: "P 点的 V (伏)", cursors: [['rod']], label: "杆轴线上的电势随距离的变化",
        series: [{ pts: samples(60, 0.04, 0.4, M.VrodAxis), tag: [0.09, 175, 'rod'] }, { cls: 'trend', pts: samples(60, 0.04, 0.4, a => M.K * M.ROD.Q / (a + M.ROD.L / 2)), tag: [0.2, 95, "kQ/(a + L/2)"] }] })}</div>
      <p class="hintline">点击杆,把它切成 12 块 d<i>q</i>。</p>`,
    cam: { target: [ST.rod - 0.5, 1.6, 0], az: -12, el: 14, dist: 15 }, lit: 'rod', scene: 'rod', look: {},
    fig: "λ = 10 nC/m;P 沿轴滑动",
  },
  {
    kicker: '11.6', title: "圆环、圆弧和圆盘", sub: "当每个 dq 到该点的距离都相同时",
    body: `
      <p class="lede">在圆环或圆弧的圆心处,每一小块 d<i>q</i> 到圆心的距离都是 <i>R</i>,所以 ${tex.inline(String.raw`V_c = (k/R)\int dq = kQ/R`)}。</p>
      <table class="data eqs">
        <tr><td>圆环,在其轴线上</td><td>${tex.inline(String.raw`kQ/\sqrt{R^2 + z^2}`)}</td></tr>
        <tr><td>圆盘,${tex.inline(String.raw`dq = \sigma\cdot 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`2\pi k\sigma(\sqrt{R^2 + z^2} - z)`)}</td></tr>
        <tr><td>圆盘中心,${tex.inline(String.raw`\sigma = Q/\pi R^2`)}</td><td>${tex.inline(String.raw`2kQ/R`)}</td></tr>
      </table>
      <p>每个带 +2 nC,<i>R</i> = ${M.RING.R * 100} cm。圆环和半圆环的圆心:${f(M.Varc0, 1)} V。圆盘中心:${f(M.Vdisc(0), 1)} V,是前者的两倍,因为同样多的电荷离得更近。</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "沿轴的距离 z (m)", ylabel: "V (伏)", cursors: [['ring'], ['disc', BLUE]], label: "圆环和圆盘轴线上的电势",
        series: [{ color: BLUE, pts: samples(60, 0, 0.25, M.Vdisc), tag: [0.1, 160, 'disc'] }, { pts: samples(60, 0, 0.25, M.Vring), tag: [0.1, 70, 'ring'] }, { cls: 'trend', pts: samples(40, 0.075, 0.25, z => M.K * M.RING.Q / z), tag: [0.17, 112, 'kQ/z'] }] })}</div>
      <p class="hintline">点击圆环、圆弧或圆盘,把它分成许多小块 d<i>q</i>。</p>`,
    cam: { target: [ST.ring - 1.4, 1.8, 0], az: -32, el: 12, dist: 29 }, lit: 'ring', scene: 'ring', look: {},
    fig: "圆心处为 kQ/R;P 在轴上较远处",
  },
  {
    kicker: '11.7', title: "带电球体", sub: "导体和绝缘体",
    body: `
      <p class="lede">用高斯定律求出各区域的 <b><i>E</i></b>,然后从无穷远走进来:在外部从 ∞ → <i>R</i>,在内部从 <i>R</i> → <i>r</i>。</p>
      <p>在外部,两者都像点电荷,${tex.inline(String.raw`V = kQ/r`)}。在<b>导体</b>内部 <i>E</i> = 0,所以 <i>V</i> 保持 ${tex.inline(String.raw`kQ/R`)} = ${f(M.Vcond(0), 1)} V。在<b>绝缘体</b>内部,${tex.inline(String.raw`E = kQr/R^3`)} 继续累加:</p>
      <div class="eq">${tex(String.raw`V = \frac{kQ}{R}\left(\frac32 - \frac{r^2}{2R^2}\right)`)}</div>
      <p>球心处 ${tex.inline(String.raw`3kQ/2R`)} = ${f(M.Vins(0), 1)} V(+2 nC,<i>R</i> = ${M.SPH.R * 100} cm)。<i>V</i> 从不跳变。</p>
      <div class="charts">${chart({ ...R.sphV, xlabel: "r (m)", ylabel: "V (伏)", cursors: [['sphVc'], ['sphVi', BLUE]], label: "两个球体的电势随 r 的变化",
        series: [{ color: BLUE, pts: samples(120, 0, 0.4, M.Vins), tag: [0.11, 215, 'insulator'] }, { pts: samples(120, 0, 0.4, M.Vcond), tag: [0.13, 150, 'conductor'] }] })}</div>
      <p class="hintline">点击球可查看路径上的 <b><i>E</i></b>。短棒:每格 150 V;<b><i>E</i></b>:每格 2.5 kN/C。</p>`,
    cam: { target: [ST.spheres, 1.8, 0], az: -8, el: 10, dist: 27 }, lit: 'conductor', scene: 'spheres', look: {},
    fig: "从 40 cm 处走近",
  },
  {
    kicker: '11.8', title: "电子伏特", sub: "由电势差得到的能量",
    body: `      <p class="lede">放开一个电荷:电势能转化为动能,机械能守恒。</p>
      <div class="eq">${tex(String.raw`qV_0 = qV_\text{f} + \tfrac12 mv^2 \quad\Rightarrow\quad v = \sqrt{\frac{2q\,\Delta V}{m}}`)}</div>
      <p>质子沿“下坡”方向运动,<b><i>E</i></b> 使电势从 7 V 降到 1 V;电子则反方向运动。二者各获得 ${M.ACC.dV} <b>eV</b> 的能量(1 eV = ${M.E_CH.toExponential(2).replace('e-', ' × 10⁻')} J,即一个 <i>e</i> 经过 1 V),但电子的质量小 ${Math.round(M.M_P / M.M_E)} 倍:</p>
      <table class="data">
        <tr><th></th><th>质子</th><th>电子</th></tr>
        <tr><td>末速度</td><td>${f(M.ACC.vp / 1000, 1)} km/s</td><td>${f(M.ACC.ve / 1e6, 2)} × 10⁶ m/s</td></tr>
        <tr><td>穿过 6 cm 的时间</td><td>${f(M.ACC.Tp * 1e6, 2)} μs</td><td>${f(M.ACC.Te * 1e9, 0)} ns</td></tr>
      </table>
      <div class="charts">${chart({ ...R.accel, xlabel: "到 7 V 极板的距离 (cm)", ylabel: "K (eV)", cursors: [['accP'], ['accE', BLUE]], label: "质子和电子的动能随位置的变化",
        series: [{ pts: [[0, 0], [6, 6]], tag: [3.6, 3.0, "质子 →"] }, { color: BLUE, pts: [[6, 0], [0, 6]], tag: [0.5, 3.4, "← 电子"] }] })}</div>
      <p class="hintline">各自放慢后,穿过所需时间为 ${M.ACC.run} s。点击查看受力与频闪。1 格 = 1 cm;<b><i>E</i></b>:每格 50 V/m。</p>`,
    cam: { target: [ST.accel, 2.3, 0], az: -16, el: 10, dist: 21 }, lit: 'accel', scene: 'accel', look: {},
    fig: "下降 6 V 和上升 6 V:各为 6 eV",
  },
];

// ---------- click a scene: what it breaks into ----------
const pairFacts = s => { const a = M.pair(s.pair.t, 1), b = M.pair(s.pair.t, -1);
  return [["间距 r", `${f(a.r * 100, 1)} cm`], ["同号:+2 nC 上的 F", `${f(a.F * 1e6)} μN,方向向外`], ["同号:U", `${uJ(a.U)} μJ`], ["同号:到目前为止做的功", `${uJ(a.W)} μJ`], ["异号:U", `${uJ(b.U)} μJ`], ["异号:到目前为止做的功", `${uJ(b.W)} μJ`]]; };
export const PLATES = {
  pair: { text: `虚影标出以 5 cm 为一步的路径,以及每处的电场力。电场力按 1/<i>r</i>² 增大,所以每一步都比前一步做功更多;总和 ${tex.inline(String.raw`-\int F\,dr`)} 就是 <i>U</i> 的变化量。对于同号电荷,你要克服电场力做功(正功);对于异号电荷,电场力在拉着,你要向后拉住(负功)。`, facts: pairFacts },
  square: { text: `六条连线对应六对电荷。每对储存 ${tex.inline(String.raw`kq^2/r`)}:四条边在 <i>r</i> = <i>a</i> 处,两条对角线在 ${tex.inline(String.raw`\sqrt{2}\,a`)} 处。它们的总和就是这组电荷的能量。`,
    facts: s => { const st = M.square(s.square.t); return [["已就位的电荷", `${st.n} / 4`], ["当前的 U", `${uJ(st.U)} μJ`], ["每条边 kq²/a", `${uJ(M.K * M.SQ.q ** 2 / M.SQ.a)} μJ`], ["每条对角线 kq²/√2a", `${uJ(M.K * M.SQ.q ** 2 / (Math.SQRT2 * M.SQ.a))} μJ`], ["全部六对", `${uJ(M.SQ.U)} μJ`]]; } },
  uniform: { text: `A → C 被分成四小步 d<b><i>s</i></b>(黑色)。只有沿 <b><i>E</i></b> 方向的灰色部分 d<i>x</i> 起作用:<b><i>E</i></b> · d<b><i>s</i></b> = <i>E</i> d<i>x</i>。每步 5 cm,共四步,电势下降 2.5 V。每一步的横向部分沿等势线,不起作用,所以路径无关。`,
    facts: s => { const r = M.uniPath(s.uniform.t); return [["每一步:−E dx", `−${M.UNI.E} × 0.05 = −2.5 V`], ["A → C,四步", "−10.00 V"], ["电荷位于", `x = ${f(r.p[0] * 100, 1)} cm`], ["该处的 V", `${f(r.V)} V`], ["U = qV (q = +1 nC)", `${f(r.U * 1e9)} nJ`]]; } },
  hill: { text: `曲面从地面图上升起。每条等高线圆环落到对应的等势圆上:等势线就是绕山丘的水平路径。蓝色的 <b><i>E</i></b> 箭头与圆垂直相交,指向下坡,圆越密处箭头越长。`,
    facts: s => { const r = M.hillProbe(s.clock); return [["r 处的探测电荷", `${f(r * 100, 1)} cm`], ["V = kq/r", `${f(M.Vpoint(M.HILL.Q, r), 1)} V`], ["E = kq/r²", `${f(M.Epoint(M.HILL.Q, r), 0)} N/C`], ["斜率 −dV/dr", `${f(M.Epoint(M.HILL.Q, r), 0)} V/m`]]; } },
  dipole: { text: `在每个点,红色短杆表示 +1 nC 的${tex.inline(String.raw`kq/r`)},蓝色短杆表示 −1 nC 的,黑色短杆是二者之和。在轴线上,较近的 −q 占优。在中垂线上的 P′ 处,二者恰好抵消:<i>V</i> = 0,黑色短杆消失。`,
    facts: () => { const a = M.DIP.axisX, z = M.DIP.bisZ, v1 = M.Vpoint(M.DIP.q, a + M.DIP.a), v2 = M.Vpoint(-M.DIP.q, a - M.DIP.a), w = M.Vpoint(M.DIP.q, Math.hypot(M.DIP.a, z));
      return [["P:来自 +q", `${f(v1, 1)} V`], ["P:来自 −q", `${f(v2, 1)} V`], ["P:总和", `${f(v1 + v2, 1)} V`], ["P′:各为 ±q", `±${f(w, 1)} V`], ["P′:总和", "0 V"]]; } },
  rod: { text: `把杆分成 ${12} 个小段,每段 d<i>q</i> = λΔ<i>x</i> = 0.25 nC,都当作点电荷。每一段到 P 和 P′ 的距离为 ${tex.inline(String.raw`k \,dq/r`)};图中的线就是这些距离 <i>r</i>。十二段已经很接近积分的结果。`,
    facts: s => { const a = M.rodProbe(s.clock); return [["P:距离 a", `${f(a * 100, 1)} cm`], ["P:kλ ln((a+L)/a)", `${f(M.VrodAxis(a), 1)} V`], ["P:12 个小段之和", `${f(M.rodSum(12, [-a, 0, 0]), 1)} V`], ["P′:解析式", `${f(rodB, 1)} V`], ["P′:12 个小段之和", `${f(M.rodSum(12, [M.ROD.L / 2, 0, -M.ROD.bisA]), 1)} V`]]; } },
  ring: { text: `十六段,每段 0.125 nC,每一段到 P 的距离都是 ${tex.inline(String.raw`\sqrt{R^2 + z^2}`)},所以总和就是 <i>kQ</i> 除以该距离。`,
    facts: s => { const z = M.axisProbe(s.clock); return [["z 处的 P 点", `${f(z * 100, 1)} cm`], ["每一小块为", `距离 ${f(Math.hypot(M.RING.R, z) * 100, 1)} cm`], ["kQ/√(R² + z²)", `${f(M.Vring(z), 1)} V`], ["16 小块之和", `${f(M.ringSum(16, z), 1)} V`]]; } },
  arc: { text: `半圆环,八段,每段 0.25 nC,到圆心 C 的距离都是 ${M.ARC.R * 100} cm。圆弧的张角无关紧要,只与总电荷有关:${tex.inline(String.raw`V_c = kQ/R`)}。(它在 C 处的电场取决于形状;电势则不然。)`,
    facts: () => [["每一小块", `k(0.25 nC)/0.15 m = ${f(M.Varc0 / 8, 2)} V`], ["八小块", `${f(M.arcSum(8), 1)} V`], ['kQ/R', `${f(M.Varc0, 1)} V`]] },
  disc: { text: `五个圆环,被拉开摆放。每个环的电荷为 d<i>q</i> = σ · 2π<i>r</i> d<i>r</i>,到 P 的距离为 ${tex.inline(String.raw`\sqrt{r^2 + z^2}`)};外圈的环电荷更多,但距离更远。把它们加起来就是对 <i>r</i> 的积分。`,
    facts: s => { const z = M.axisProbe(s.clock); return [["z 处的 P 点", `${f(z * 100, 1)} cm`], ['σ', `${f(M.DISC.sigma * 1e9, 1)} nC/m²`], ["2πkσ(√(R² + z²) − z)", `${f(M.Vdisc(z), 1)} V`], ["5 个圆环之和", `${f(M.discSum(5, z), 1)} V`]]; } },
  conductor: { text: `分两段走进去。从 ∞ 到 <i>R</i>,电场为 ${tex.inline(String.raw`kQ/r^2`)}(蓝色),<i>V</i> 升到 ${tex.inline(String.raw`kQ/R`)}。内部 <i>E</i> = 0:没有箭头,没有可加的量,所以 <i>V</i> 保持不变。整个导体是一个等势体。`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["r 处的探测电荷", `${f(r * 100, 1)} cm`], ["该处的 E", `${f(M.Econd(r), 0)} N/C`], ["该处的 V", `${f(M.Vcond(r), 1)} V`], ["∞ → R 累加", `${f(M.Vcond(M.SPH.R), 1)} V`], ["R → 0 累加", "0 V"]]; } },
  insulator: { text: `同样走进去。外部的电场同样是 ${tex.inline(String.raw`kQ/r^2`)}。内部的电场向中心按 ${tex.inline(String.raw`kQr/R^3`)} 减小(只有半径 <i>r</i> 以内的电荷起作用),但并不为零,所以 <i>V</i> 继续升高,到中心处又升高 ${tex.inline(String.raw`kQ/2R`)}。`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["r 处的探测电荷", `${f(r * 100, 1)} cm`], ["该处的 E", `${f(M.Eins(r), 0)} N/C`], ["该处的 V", `${f(M.Vins(r), 1)} V`], ["∞ → R 累加", `${f(M.Vins(M.SPH.R), 1)} V`], ["R → 0 累加", `${f(M.Vins(0) - M.Vins(M.SPH.R), 1)} V`]]; } },
  accel: { text: `每个粒子所受的力 <i>eE</i> 相同,方向相反:正电荷沿 <b><i>E</i></b> 方向被推动,负电荷逆着它。频闪图像的时间间隔相等,随着粒子加速而逐渐拉开。力相等、距离相等:做功相等,各为 6 eV。`,
    facts: s => { const u = s.accel.t / M.ACC.run, p = M.accel(u, 'p'), e = M.accel(u, 'e');
      return [["每个电荷受力 eE", `${(M.E_CH * M.ACC.E).toExponential(2)} N`], ["质子:V、K", `${f(p.V)} V,${f(M.eV(p.K))} eV`], ["质子:v", `${f(p.v / 1000, 1)} km/s`], ["电子:V、K", `${f(e.V)} V,${f(M.eV(e.K))} eV`], ["电子:v", `${f(e.v / 1e6, 3)} × 10⁶ m/s`]]; } },
};
